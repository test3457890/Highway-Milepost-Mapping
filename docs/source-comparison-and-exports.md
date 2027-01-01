# Source Comparison, Coverage Audit, and Research Exports

`source-comparison.js` provides deterministic, zero-network utilities for distinguishing transportation reference types across all 51 jurisdictions (50 states and D.C.).

## Reference type tiers

| Tier | Reference Type | Source | Meaning and Caveats |
| --- | --- | --- | --- |
| `federal-measured-lrs` | `measured-lrs` | FHWA/BTS 2024 HPMS (plus 12 state-specific 2024 feeds) | Measured roadway linear-referencing ranges, not physical milepost signs. |
| `agency-point-inventory` | `physical-or-reference-post` or `agency-reference-point` | 48 state DOT / agency adapters in `data.js` | Live response, update cadence, and physical sign accuracy remain unverified. |
| `community-milestone` | `community-milestone` | OpenStreetMap (`highway=milestone`) for DC, ME, MS | Community-contributed (ODbL); incomplete coverage, route tags, and units may vary. |
| `supplemental-agency-roadway` | `supplemental-centerline` | Agency road geometry (DC, ME, MS) | Roadway lines or measured segments; never treated as sign coordinates. |

## Functions

- `compareJurisdictionSources(stateCode)` returns all configured tiers, dataset years/review dates, and uncertainty caveats for a jurisdiction.
- `auditJurisdictionCoverage()` performs a reproducible offline configuration check across all 51 jurisdictions (`51` federal, `12` dedicated federal feeds, `48` agency point adapters, `3` community-only jurisdictions, `3` supplemental agency road feeds).
- `buildOfflineSampleExport(stateCode)` creates a synthetic schema/provenance sample (`syntheticSample: true`, `notForNavigationOrDispatch: true`) with placeholder coordinates derived from the jurisdiction centroid; no live agency records are fetched or cached.
- `formatResearchRouteReport(route, meta)` converts a normalized `routing.js` route into JSON and plain text explicitly stamped `RESEARCH-ONLY ROUTE REPORT (NOT FOR DRIVING, NAVIGATION, OR DISPATCH)`.

## Non-operational boundaries

- Offline samples contain synthetic placeholder coordinates only.
- Research exports do not establish physical sign accuracy, legal redistribution rights, emergency dispatch readiness, or driving guidance.
