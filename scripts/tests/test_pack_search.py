"""Contract tests for the vendored uikits packs and pack_search.py."""

import csv
import sys
import tempfile
import unittest
from pathlib import Path

SKILL_DIR = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(SKILL_DIR / "scripts"))

import pack_search  # noqa: E402


class TestPackInventory(unittest.TestCase):
    def test_every_pack_loads_with_unique_id(self):
        packs = pack_search.load_packs()
        self.assertEqual(len(packs), 84)
        self.assertEqual(len({p.id for p in packs}), 84)

    def test_required_files_exist(self):
        for pack in pack_search.load_packs():
            for name in ("DESIGN.md", "tokens.css", "MOTION.md", "APP_PATTERNS.md", "meta.json"):
                self.assertTrue((pack.path / name).is_file(), f"{pack.id}: {name}")

    def test_catalog_csv_matches_inventory(self):
        with (SKILL_DIR / "data" / "uikits-catalog.csv").open(encoding="utf-8") as handle:
            rows = list(csv.DictReader(handle))
        packs = pack_search.load_packs()
        self.assertEqual(len(rows), len(packs))
        self.assertEqual({r["pack_id"] for r in rows}, {p.id for p in packs})
        self.assertTrue({"category", "theme", "contrast_ink_bg", "extra_surfaces"} <= set(rows[0]))


class TestFilters(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.packs = pack_search.load_packs()

    def test_family_uses_category_prefix(self):
        fintech = pack_search.filter_packs(self.packs, family="fintech")
        self.assertTrue(fintech)
        self.assertTrue(all(p.category.startswith("fintech") for p in fintech))

    def test_theme_and_hue_filters(self):
        dark = pack_search.filter_packs(self.packs, theme="dark")
        self.assertTrue(dark)
        self.assertTrue(all(p.theme == "dark" for p in dark))
        purple = pack_search.filter_packs(self.packs, hue="purple")
        self.assertTrue(all(p.hue == "purple" for p in purple))

    def test_impossible_combination_is_empty(self):
        self.assertEqual(pack_search.filter_packs(self.packs, family="travel", theme="dark"), [])


class TestSearch(unittest.TestCase):
    def test_ranking_finds_named_reference(self):
        hits = pack_search.search_packs("fintech payments checkout", pack_search.load_packs(), 3, family="fintech")
        self.assertIn("payflow", [p.id for p, _ in hits])

    def test_no_match_returns_empty(self):
        self.assertEqual(pack_search.search_packs("zzzz-unmatchable-zzzz", pack_search.load_packs()), [])


class TestInstall(unittest.TestCase):
    def test_install_copies_system_and_refuses_overwrite(self):
        pack = {p.id: p for p in pack_search.load_packs()}["canopy"]
        with tempfile.TemporaryDirectory() as tmp:
            self.assertEqual(pack_search.install_pack(pack, tmp), 0)
            dest = Path(tmp) / "design-pack" / "canopy"
            for name in ("DESIGN.md", "tokens.css", "tokens/tokens.json", "templates", "LICENSE.md"):
                self.assertTrue((dest / name).exists(), name)
            self.assertEqual(pack_search.install_pack(pack, tmp), 1)


if __name__ == "__main__":
    unittest.main()