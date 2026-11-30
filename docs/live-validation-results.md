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

## Second full live validation (November 29, 2026 Arizona time)

[Run 46329564185](https://github.com/test3457890/Highway-Milepost-Mapping/actions/runs/46329564185) · [Raw evidence artifact](https://github.com/test3457890/Highway-Milepost-Mapping/actions/runs/46329564185/artifacts/15337062959). Tested application commit `fb1b54265b9ac7d49e8fb67f3b16524f8e0ccd38`.

| Layer | Valid samples | Total |
|---|---:|---:|
| Agency-related point | 43 | 48 |
| Federal measured segments | 51 | 51 |
| Supplemental agency roads | 3 | 3 |
| Community points | 0 | 3 |
| Total | 97 | 105 |

All 12 earlier federal timeouts recovered with smaller spatial queries and shared metadata. Remaining state point issues: KS no valid sample, MD invalid layer/table ID, MN fetch failed, NY timeout, WI unexpected inventory service URL. Community DC, ME and MS timed out. A passing sample does not prove comprehensive roadway coverage or physical sign accuracy. New dedicated USDOT state services are optional and are being tested separately; their results do not add to the denominator or replace the verified nationwide run.
