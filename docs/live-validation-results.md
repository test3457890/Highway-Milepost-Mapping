# First live GIS sample validation
Run [46326855473](https://github.com/test3457890/Highway-Milepost-Mapping/actions/runs/46326855473), [raw report artifact](https://github.com/test3457890/Highway-Milepost-Mapping/actions/runs/46326855473/artifacts/15336304083), November 29, 2026 Arizona time.

| Layer | Valid sample | Failed | No valid sample |
|---|---:|---:|---:|
| Agency-related point | 42 | 5 | 1 |
| Federal measured segments | 39 | 12 | 0 |
| Supplemental agency roads | 3 | 0 | 0 |
| Community points | 0 | 3 | 0 |
| Total | 84 | 20 | 1 |

State point issues: KS no valid sample; MD invalid/missing parameters; MN fetch failed; NV and NY timeout; WI unexpected inventory item. Federal timeouts: MN, MO, NE, NY, NC, OH, OK, OR, PA, TX, VA, WI. All three community calls (DC, ME, MS) returned HTTP 406. This is a connectivity/schema/sample assessment, not coordinate field verification. The successful official road samples for DC, ME, MS are not signs.

The older Pages deployment build passed but deploy returned HTTP 404 because Pages is not enabled; release publication returned HTTP 403. Both need repository-owner action. Neither is reported as live.
