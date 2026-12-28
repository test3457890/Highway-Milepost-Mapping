# Changelog

Development milestones; published releases and operational reliability are separate.

This record summarizes verified repository development milestones, not necessarily published software releases. Dates follow GitHub commit records. Future entries should distinguish released versions from unreleased work and describe features, fixes, security and known limitations as applicable.

## Unreleased (2026-12-28)

- Added `Start-Here.html`, a one-button page that opens the offline viewer from an extracted ZIP.

## Unreleased (2026-12-26)

- Added `source-comparison.js` (offline, zero network calls) distinguishing federal measured HPMS 2024 ranges, state/agency point or road inventories, and community OpenStreetMap milestones with dates/uncertainty, plus a reproducible 51-jurisdiction coverage audit, offline synthetic sample JSON export, and research-only route report formatter.
- Wired live source tier comparison and local synthetic sample export into `index.html`/`app.js`, and wired research-only route report export into `navigation.html`/`navigation.js`.
- Added `test-source-comparison.mjs` (registered in `npm test`), `docs/source-comparison-and-exports.md`, and `docs/AI-HANDOFF.md`.

## 2026-11-30

- Improved government GIS queries and source metadata, connected twelve state-specific federal HPMS feeds and recorded national-source validation of 51 out of 51 checks.

## 2026-11-30

- Added opt-in local route progression, uncertainty and off-route checks, optional government viewport refresh and browser route-planning verification; published updated browser screenshots.

[Full commit history](https://github.com/test3457890/Highway-Milepost-Mapping/commits/main) | [Published releases](https://github.com/test3457890/Highway-Milepost-Mapping/releases)
