# Highway Milepost Mapping

Development preview 0.4.2. Independent transportation GIS research application; not affiliated with transportation agencies. Not for operational navigation or emergency dispatch.

## Run

The startup view shows geographic boundaries of all 51 jurisdictions with Alaska and Hawaii insets. Select a state and use Detailed road map to view roads. [Design and boundary sources](docs/map-design.md).

`python -m http.server 8000`, then open http://localhost:8000/. The national overview loads entirely from local repository assets. Internet is needed only when opening the detailed road map or querying agencies. Select a jurisdiction and layer, zoom in, and load the viewport. Click a result to inspect its source and original attributes. Federal route search supports all 51 jurisdictions, route type/number and optional measured milepoint. The optional GPS comparison uses only already loaded point records and straight-line distance; it does not identify your road or share your location with an agency.

## Coverage

- 51/51 federal HPMS query configurations; 42/51 distinct state point adapters configured; remaining state adapters not integrated.
- [All 51 jurisdiction sources and research gaps](docs/national-source-registry.md). Federal ranges are measured planning data, not roadside sign locations. State sources vary in date, coverage and sign status.
- `npm test`: deterministic fixtures. `npm run validate:live`: real metadata and sample queries, writes live-validation.json and fails on errors. A passing sample is not complete coverage or field accuracy validation. Local DNS blocked live checks during this update.
- [Offline viewer](offline.html): open the standalone HTML file locally and import permitted WGS84 GeoJSON points or road lines with source and date. No external requests, basemap, or routing. [Browser verification](docs/offline-verification.md). Nationwide downloadable government-data and tile packs are not supplied; agency terms and offline tile provider must be reviewed first. No automatic uploads of GPS or emergency dispatch. Copy reference information only after checking the displayed data.
- To publish: in GitHub Settings > Pages, choose Deploy from a branch, main, / (root), then verify the deployment and test all layers. Pages has not been enabled or verified by this update.

[Original feature proposal](docs/feature-proposal.txt).
