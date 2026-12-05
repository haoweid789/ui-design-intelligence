# Third-Party Notices

This repository contains work derived from several MIT-licensed open-source
projects, plus metadata from font and icon catalogs. Their copyrights and
notices are preserved below and in the corresponding files.

## 1. Design knowledge database and search tooling

- Source: [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- License: MIT
- Scope: `data/*.csv`, `data/stacks/*.csv`, `references/*.md`, `scripts/core.py`,
  `scripts/search.py`, `scripts/design_system.py`, `scripts/reasoning_contract.py`,
  `scripts/validate_data.py`, `SKILL.md`

## 2. Complete design systems (`packs/`)

- Source: [vietlinhh02/uikits-md-kits](https://github.com/vietlinhh02/uikits-md-kits) v2.2.0
- License: MIT
- Scope: 84 packs under `packs/<id>/`, each shipping its own `LICENSE.md` and
  `NOTICE.md`. Keep those files when redistributing.
- Repository-level license and readme: `packs/LICENSE-uikits.md`, `packs/README-uikits.md`
- Known defect in the upstream metadata: the `arcade` pack's
  `meta.json` `palette.background` holds the `--app-bg` value; the actual
  `--background` token is `#ffffff`. Treat `tokens.css` as authoritative.

## 3. Font metadata

- Source: Google Fonts
- License: SIL Open Font License 1.1, per-family entries in
  `data/google-font-licenses.json`

## 4. Icon metadata

- Source: [Phosphor Icons](https://github.com/phosphor-icons/core)
- License: MIT
- Snapshot: `data/phosphor-icons-upstream.json`, curated set `data/icons.csv`

## Modifications

The combined retrieval workflow (`scripts/pack_search.py`, the pack catalog,
the cross-skill usage protocol in `references/uikits-packs.md`), the test
suite additions, and this repository's documentation are original to this
project. The upstream datasets and design systems are otherwise reproduced
with the notices above.
