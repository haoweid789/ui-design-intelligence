#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Uikits pack search - 84 installable design systems (tokens + motion + React templates)

Usage: python pack_search.py "<query>" [--family <prefix>] [--supports <surface>]
                              [--theme light|dark] [--hue <family>] [-n <max>]
       python pack_search.py "<query>" --show <pack-id>
       python pack_search.py --install <pack-id> --to <project-dir> [--force]
       python pack_search.py --list [--family <prefix>]
       python pack_search.py --catalog [--catalog-out <csv-path>]

Each pack under ../packs/<id>/ holds DESIGN.md (token matrix + WCAG pairings),
tokens.css + tokens/{tokens.json,tailwind.css,figma-variables.json}, MOTION.md,
APP_PATTERNS.md, ACCESSIBILITY.md, CONTENT.md, DATA_VIZ.md, CHECKLIST.md and
templates/*.tsx. Search ranks packs against the query with the shared BM25
engine; output is written for agent consumption, one line summary per pack.
"""

import argparse
import csv
import io
import json
import re
import shutil
import sys
from pathlib import Path

from core import BM25

if sys.stdout.encoding and sys.stdout.encoding.lower() != "utf-8":
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")
if sys.stderr.encoding and sys.stderr.encoding.lower() != "utf-8":
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding="utf-8")

PACKS_DIR = Path(__file__).resolve().parent.parent / "packs"
# Surfaces present in nearly every pack carry no ranking signal.
COMMON_SURFACES = {"landing", "docs", "settings", "dashboard", "auth", "forms", "data-viz", "saas-app"}
INSTALL_FILES = [
    "DESIGN.md", "MOTION.md", "APP_PATTERNS.md", "ACCESSIBILITY.md", "CONTENT.md",
    "DATA_VIZ.md", "CHECKLIST.md", "tokens.css", "templates", "tokens",
    "meta.json", "LICENSE.md", "NOTICE.md",
]

HUE_CHOICES = ["red", "orange", "amber", "yellow", "green", "teal", "cyan", "blue", "indigo", "purple", "pink", "neutral"]

HUE_BUCKETS = [
    (15, "red"), (40, "orange"), (65, "amber"), (90, "yellow"), (150, "green"),
    (175, "teal"), (195, "cyan"), (240, "blue"), (260, "indigo"), (290, "purple"),
    (330, "pink"), (345, "red"), (360, "red"),
]


def _hex_rgb(value):
    value = value.lstrip("#")
    if len(value) == 3:
        value = "".join(ch * 2 for ch in value)
    if len(value) not in (6, 8):
        return None
    return tuple(int(value[i:i + 2], 16) / 255 for i in (0, 2, 4))


def _luminance(value):
    rgb = _hex_rgb(value)
    if not rgb:
        return None
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def _contrast(fg, bg):
    lf, lb = _luminance(fg), _luminance(bg)
    if lf is None or lb is None:
        return None
    hi, lo = max(lf, lb), min(lf, lb)
    return round((hi + 0.05) / (lo + 0.05), 1)


def _hue_family(value):
    rgb = _hex_rgb(value)
    if not rgb:
        return "neutral"
    r, g, b = rgb
    if max(rgb) - min(rgb) < 0.08:
        return "neutral"
    maxc, minc = max(rgb), min(rgb)
    delta = maxc - minc
    if maxc == r:
        hue = ((g - b) / delta) % 6
    elif maxc == g:
        hue = (b - r) / delta + 2
    else:
        hue = (r - g) / delta + 4
    deg = (hue * 60) % 360
    for edge, name in HUE_BUCKETS:
        if deg < edge:
            return name
    return "red"


class Pack:
    def __init__(self, path, meta):
        self.path = path
        self.meta = meta
        self.id = meta["id"]
        self.name = meta["name"]
        self.category = meta["category"]
        palette = meta.get("palette", {})
        self.bg = palette.get("background", "")
        self.accent = palette.get("accent", "")
        self.ink = palette.get("ink", palette.get("foreground", ""))
        self.theme = "dark" if (_luminance(self.bg) or 1) < 0.2 else "light"
        self.hue = _hue_family(self.accent)
        self.contrast = _contrast(self.ink, self.bg)
        fonts = meta.get("typography", {})
        self.fonts = " / ".join(
            v for k in ("display", "sans", "mono") if (v := fonts.get(k))
        )

    def search_doc(self):
        m = self.meta
        supports = [s for s in m.get("supports", []) if s not in COMMON_SURFACES]
        parts = [
            self.name, self.name, self.name,
            m.get("tagline", ""), m.get("tagline", ""),
            m.get("category", "").replace("-", " "),
            " ".join(m.get("keywords", [])), " ".join(m.get("keywords", [])),
            " ".join(s for s in m.get("supports", [])),
            " ".join(m.get("recommendedFor", [])),
            " ".join(m.get("motionProfile", [])),
            self.fonts, self.theme, self.hue,
            m.get("compact_summary", "") if isinstance(m.get("compact_summary"), str) else "",
        ]
        return " ".join(parts)

    def summary(self, rank=None):
        head = (f"{rank}. " if rank else "") + f"{self.id} — {self.name}"
        extra = [self.category]
        if self.contrast is not None:
            extra.append(f"contrast {self.contrast}:1")
        extra.append(self.theme)
        if self.hue != "neutral":
            extra.append(self.hue)
        lines = [f"{head}  [{', '.join(extra)}]"]
        lines.append(f"   {self.meta.get('tagline', '')}")
        lines.append(
            f"   bg {self.bg} · accent {self.accent} · fonts {self.fonts or '?'} · "
            f"radius {self.meta.get('radius', '?')}"
        )
        odd = [s for s in self.meta.get("supports", []) if s not in COMMON_SURFACES]
        if odd:
            lines.append(f"   extra surfaces: {', '.join(odd)}")
        return "\n".join(lines)


def load_packs():
    packs = []
    for path in sorted(PACKS_DIR.iterdir()):
        meta_path = path / "meta.json"
        if not meta_path.is_file():
            continue
        try:
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            print(f"warning: skipping {path.name}: {exc}", file=sys.stderr)
            continue
        packs.append(Pack(path, meta))
    return packs


def filter_packs(packs, family=None, supports=None, theme=None, hue=None):
    out = packs
    if family:
        out = [p for p in out if p.category == family or p.category.startswith(family + "-")]
    if supports:
        out = [p for p in out if supports in p.meta.get("supports", [])]
    if theme:
        out = [p for p in out if p.theme == theme]
    if hue:
        out = [p for p in out if p.hue == hue]
    return out


def search_packs(query, packs, max_results=5, **filters):
    pool = filter_packs(packs, **filters)
    if not pool:
        return []
    index = BM25()
    index.fit([p.search_doc() for p in pool])
    hits = [(pool[idx], score) for idx, score in index.score(query) if score > 0]
    return hits[:max_results]


def show_pack(pack):
    m = pack.meta
    print(f"# {pack.id} — {pack.name} (v{m.get('version')}, {m.get('license')})")
    print(f"category: {m.get('category')} · theme: {pack.theme} · accent hue: {pack.hue}")
    print(f"contrast (ink on bg): {pack.contrast}:1 · radius: {m.get('radius')}")
    print(f"compatibility: {m.get('compatibility')}")
    print(f"deps: {', '.join(m.get('dependencies', []))} · icons: {m.get('iconLibrary')}")
    print(f"tagline: {m.get('tagline')}")
    print("recommended for:")
    for item in m.get("recommendedFor", []):
        print(f"  - {item}")
    print(f"motion: {', '.join(m.get('motionProfile', []))}")
    print(f"palette: {', '.join(f'{k}={v}' for k, v in m.get('palette', {}).items())}")
    print(f"typography: {', '.join(f'{k}={v}' for k, v in m.get('typography', {}).items())}")

    design = pack.path / "DESIGN.md"
    if design.is_file():
        headings = [
            line.strip("# ").strip()
            for line in design.read_text(encoding="utf-8", errors="replace").splitlines()
            if line.startswith("## ")
        ]
        print("DESIGN.md sections:")
        for heading in headings[:14]:
            print(f"  § {heading}")
    tokens = pack.path / "tokens.css"
    if tokens.is_file():
        size = tokens.stat().st_size
        var_count = len(re.findall(r"--[\w-]+\s*:", tokens.read_text(encoding="utf-8", errors="replace")))
        print(f"tokens.css: {size} bytes, {var_count} custom properties")
    templates = sorted((pack.path / "templates").glob("*.tsx"))
    if templates:
        print(f"templates ({len(templates)}): {', '.join(t.stem for t in templates)}")
    print(f"\ninstall: python pack_search.py --install {pack.id} --to <project-dir>")


def install_pack(pack, target, force=False):
    dest = Path(target).resolve() / "design-pack" / pack.id
    if dest.exists() and not force:
        print(f"refusing: {dest} already exists (pass --force to overwrite)")
        return 1
    dest.mkdir(parents=True, exist_ok=True)
    copied = []
    for name in INSTALL_FILES:
        src = pack.path / name
        if not src.exists():
            continue
        if src.is_dir():
            shutil.copytree(src, dest / name, dirs_exist_ok=True)
        else:
            shutil.copy2(src, dest / name)
        copied.append(name)
    print(f"installed {pack.id} -> {dest}")
    print(f"copied: {', '.join(copied)}")
    print(f"start with DESIGN.md §1-2 (thesis + token matrix), then tokens.css; license: MIT (see LICENSE.md / NOTICE.md)")
    return 0


def write_catalog(packs, out_path):
    out_path.parent.mkdir(parents=True, exist_ok=True)
    with out_path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow([
            "pack_id", "name", "category", "theme", "accent_hue", "contrast_ink_bg",
            "background", "accent", "fonts", "extra_surfaces", "tagline",
        ])
        for p in packs:
            extra = [s for s in p.meta.get("supports", []) if s not in COMMON_SURFACES]
            writer.writerow([
                p.id, p.name, p.category, p.theme, p.hue,
                p.contrast if p.contrast is not None else "", p.bg, p.accent, p.fonts,
                "|".join(extra), p.meta.get("tagline", ""),
            ])
    print(f"wrote {len(packs)} rows -> {out_path}")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("query", nargs="?", default="")
    parser.add_argument("--family", help="category family or prefix (e.g. devtools, fintech, ai, ecommerce)")
    parser.add_argument("--supports", help="required surface (e.g. ecommerce, pricing, lookbook)")
    parser.add_argument("--theme", choices=["light", "dark"])
    parser.add_argument("--hue", choices=HUE_CHOICES)
    parser.add_argument("-n", "--max-results", type=int, default=5)
    parser.add_argument("--show", metavar="PACK_ID", help="print one pack dossier")
    parser.add_argument("--install", metavar="PACK_ID", help="copy one pack into a project")
    parser.add_argument("--to", metavar="DIR", help="install destination project root")
    parser.add_argument("--force", action="store_true", help="overwrite an existing install")
    parser.add_argument("--list", action="store_true", help="list packs (with filters)")
    parser.add_argument("--catalog", action="store_true", help="write data/uikits-catalog.csv")
    parser.add_argument("--catalog-out", default=str(PACKS_DIR.parent / "data" / "uikits-catalog.csv"))
    args = parser.parse_args()

    packs = load_packs()
    if not packs:
        print(f"No packs found under {PACKS_DIR}. Re-vendor from github.com/vietlinhh02/uikits-md-kits.")
        return 1
    by_id = {p.id: p for p in packs}

    if args.catalog:
        write_catalog(packs, Path(args.catalog_out))
        return 0

    if args.install:
        if args.install not in by_id:
            print(f"unknown pack id: {args.install}")
            return 1
        if not args.to:
            print("--install requires --to <project-dir>")
            return 1
        return install_pack(by_id[args.install], args.to, args.force)

    if args.show:
        if args.show not in by_id:
            print(f"unknown pack id: {args.show}")
            return 1
        show_pack(by_id[args.show])
        return 0

    filters = dict(family=args.family, supports=args.supports, theme=args.theme, hue=args.hue)
    if args.list or not args.query:
        pool = filter_packs(packs, **filters)
        print(f"## Uikits packs ({len(pool)}/{len(packs)})")
        for p in pool:
            print(p.summary())
        return 0

    hits = search_packs(args.query, packs, args.max_results, **filters)
    if not hits:
        print(
            f"No pack matched '{args.query}'. Retry with broader terms or drop filters; "
            "if nothing fits, use --design-system output instead of forcing a pack."
        )
        return 0
    print(f"## Uikits pack matches — query: {args.query}")
    for rank, (pack, _score) in enumerate(hits, 1):
        print(pack.summary(rank))
    print(f"\nnext: python pack_search.py --show <pack-id>")
    return 0


if __name__ == "__main__":
    sys.exit(main())