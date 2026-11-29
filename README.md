# Highway Milepost Mapping

National highway reference explorer, development preview 0.1.0. This is an independent prototype, not affiliated with a navigation provider or transportation agency.

## Run the map

Clone this repository and run `python -m http.server 8000` in its root, then open http://localhost:8000/ in a browser. Requires internet for Leaflet, OpenStreetMap tiles and agency GIS feeds. Select a pilot state, zoom in, and click Load visible area. Click a marker for the original route/marker attributes and coordinates.

`node test.mjs` runs fixture tests (Node 22+ recommended). A successful fixture test does not validate a live feed or real sign location.

## Coverage and limitations

- National basemap; selector for all 50 states and DC.
- Four initial source adapters: Arizona, Utah, Colorado, California. Other jurisdictions explicitly pending.
- Live, viewport-limited queries; no bulk data downloads or redistribution. At most 1,500 records per request cycle; truncation is disclosed.
- Arizona includes multiple reference marker types, Utah publishes physical reference post signs, Colorado milepoints are LRS references, and California postmiles are county-based and the selected feed dates to 2020.
- No nearest-road inference, turn-by-turn navigation, emergency dispatch certification, offline packs or nationwide marker inventory yet.
- Source schema inspected from public metadata; live browser access, service CORS, completeness and license terms require further verification before wider deployment.

See [source registry](docs/data-sources.md) and [original proposal](docs/feature-proposal.txt).
