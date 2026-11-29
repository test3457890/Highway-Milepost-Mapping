# Highway Milepost Mapping

Development preview 0.3.0. Independent transportation GIS research application; not affiliated with transportation agencies. Not for operational navigation or emergency dispatch.

## Run

`python -m http.server 8000`, then open http://localhost:8000/. Internet is needed for Leaflet, the basemap, and remote GIS services. Select a jurisdiction and layer, zoom in, and load the viewport. Click a result to inspect its source and original attributes. Federal route search supports all 51 jurisdictions, route type/number and optional measured milepoint. The optional GPS comparison uses only already loaded point records and straight-line distance; it does not identify your road or share your location with an agency.

## Coverage

- 51/51 federal HPMS query configurations; 27/51 distinct state point adapters configured; remaining state adapters not integrated.
- [All 51 jurisdiction sources and research gaps](docs/national-source-registry.md). Federal ranges are measured planning data, not roadside sign locations. State sources vary in date, coverage and sign status.
- `npm test`: deterministic fixtures. `npm run validate:live`: real metadata and sample queries, writes live-validation.json and fails on errors. A passing sample is not complete coverage or field accuracy validation. Local DNS blocked live checks during this update.
- No offline nationwide basemap or bulk redistribution: agency terms and an offline-capable tile provider must be reviewed first. No automatic uploads of GPS or emergency dispatch. Copy reference information only after checking the displayed data.
- To publish: in GitHub Settings > Pages, choose Deploy from a branch, main, / (root), then verify the deployment and test all layers. Pages has not been enabled or verified by this update.

[Original feature proposal](docs/feature-proposal.txt).
