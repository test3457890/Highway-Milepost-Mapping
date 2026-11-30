# Release readiness and licensing

Reviewed November 29, 2026. This is a release candidate, not a navigation or dispatch product. No physical sign completeness or location accuracy certification is implied.

## Research and coverage

48 agency-related point configurations and 3 community point configurations remain. The three community jurisdictions now have a separate supplemental agency road option: MaineDOT primary-route ranges ([metadata](https://gis.maine.gov/mapservices/rest/services/dot/MaineDOT_OpenData/MapServer/52)), Mississippi DOT county-relative interstate ranges ([November 2025 network](https://gis.mississippi.edu/server/rest/services/Transportation/MS_MDOTLRM_Nov25/MapServer)), and DDOT interstate geometry ([catalog and CC BY 4.0 license](https://catalog.data.gov/dataset/interstate-highways)). No physical points are inferred. Massachusetts official sign dataset ([2016 MassGIS publication](https://www.mass.gov/info-details/massgis-data-highway-mile-markers)) remains the preferred download source; the configured mirror remains unverified. Delaware production layer unresolved ([test layer](https://enterprise.firstmaptest.delaware.gov/arcgis/rest/services/Transportation/DE_Assets/MapServer/6)); Oklahoma only covers turnpikes. State feeds are not presumed authoritative or complete merely because their publisher is a government agency.

## License review

- [OSM copyright and ODbL](https://www.openstreetmap.org/copyright): attribution and share-alike obligations apply to redistribution of adapted databases. Do not bundle OSM records until those obligations are met. [OSM tile policy](https://operations.osmfoundation.org/policies/tiles/): explicitly prohibits bulk/offline tile downloading. No such downloads are implemented.
- [Census boundary provenance](map-design.md): generalized government cartography; retain attribution. [Census 2025 national boundary catalog](https://catalog.data.gov/dataset/2025-cartographic-boundary-file-shp-united-states-1-5000000) identifies CC0. This catalog is not the vintage of the existing generalized boundary snapshot; no claim is made that the two are identical.
- [MassGIS public-record data and source credit](https://www.mass.gov/info-details/learn-about-massgis-data): use the official download and credit Bureau of Geographic Information (MassGIS), Commonwealth of Massachusetts, Executive Office of Technology and Security Services. Do not redistribute the unverified mirror.
- DDOT interstate geometry: CC BY 4.0; attribution and changes required. Other agencies: assess individual dataset terms and publisher before offline redistribution. No automatic bulk distribution of state datasets.

## Security review

Leaflet 1.9.4 is version-pinned with SRI. [CVE-2025-69993](https://github.com/advisories/GHSA-h5cx-hfj5-x8v3) describes HTML injection when untrusted popup strings are supplied; advisory unreviewed, no patched version listed. This app does not use bindPopup, and reference labels are textContent in DOM elements, not HTML strings. No claim that Leaflet or the whole project is vulnerability-free. Added abort timeouts, redirect rejection for data queries, viewport checking of point records, GPS stale-result guard, persistent OSM attribution. Existing offline file size/feature/coordinate limits retained. No authentication, credentials, analytics, or telemetry service added. Third-party endpoints receive normal browser requests and may log IP/viewport. Further dependency scanning and real browser checks remain required.

## Validation and release gates

Run npm test, npm run validate:live, and python scripts/capture-ui.py. Sample connectivity is not proof of physical sign accuracy. Cross-check original record ID, sign text, direction, reference system and coordinate against official inventory and independent field evidence; record date and discrepancy, do not silently correct. Record confirmed / mismatch / inconclusive in docs/field-validation-template.csv. Do not mark v1.0 complete until outstanding data gaps, browser and security tests, deployment, redistribution rights and accuracy review are addressed. A preview release may carry explicit limitations. No successful live queries or current Chromium captures are claimed here; environment DNS prevents direct access.

## GitHub workflows

The verification workflow runs fixtures, Chromium and offline packaging on main; the independent live-data job records sample outcomes in an artifact even if some feeds fail. See Actions for actual run status. Browser captures are from actual application execution with remote requests blocked; they validate the overview, not live map tiles. The Pages workflow requires a repository administrator to select GitHub Actions as the Pages source, then manually dispatch Publish validated research preview. It gates on browser and fixture tests but publishes a research preview only. No production release is created automatically. After live checks, field review and license gates, use the verified-candidate workflow and create a clearly labeled prerelease from its artifacts; do not claim v1.0 readiness based on sample queries alone.
