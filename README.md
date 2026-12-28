# Highway Milepost Mapping

[Update history and changelog](CHANGELOG.md)

Development preview 0.7.0-dev. Independent transportation GIS research application; not affiliated with transportation agencies. Not for operational navigation or emergency dispatch.

## Run

The startup view shows geographic boundaries of all 51 jurisdictions with Alaska and Hawaii insets. Select a state and use Detailed road map to view roads. [Design and boundary sources](docs/map-design.md).

`python -m http.server 8000`, then open http://localhost:8000/. The national overview loads entirely from local repository assets. Internet is needed only when opening the detailed road map or querying agencies. Select a jurisdiction and layer, zoom in, and load the viewport. The point layer identifies community-only sources; community results are not government sign inventories. Click a result to inspect its source and original attributes. Federal route search supports all 51 jurisdictions, route type/number and optional measured milepoint. All 51 national federal sample checks passed. Twelve jurisdictions also offer individual USDOT 2024 HPMS services as selectable alternatives for detailed maps and selected-state search. Nationwide search continues to use the verified national service. The optional GPS comparison uses only already loaded point records and straight-line distance; it does not identify your road or share your location with an agency.

## Application screenshots

[Browse all eight current Chromium captures](docs/screenshots/README.md).

![National overview, Graphite](docs/screenshots/01-national-graphite.png)

![Route planning workspace](docs/screenshots/07-route-planner.png)

## Release preparation

[Authentic browser captures](docs/screenshots/README.md) · [Verification run](https://github.com/test3457890/Highway-Milepost-Mapping/actions/runs/46329564117) · [Offline ZIP and screenshots artifact](https://github.com/test3457890/Highway-Milepost-Mapping/actions/runs/46329564117/artifacts/15337366533). The preview-release API returned 403; a repository owner must publish it manually.

[Release readiness, security, and licensing review](docs/release-readiness.md). Maine, Mississippi and D.C. also have separate official roadway-geometry adapters; these are not sign inventories. Run `python scripts/package-offline.py` to build a checksum-verified boundary-viewer ZIP. No offline street tiles or bulk mileposts are included.

## Native applications

Initial Tauri Rust shell and build configuration for Windows, macOS, Linux, Android and iOS. See [platform setup and routing limitations](docs/platforms-and-routing.md). Development packages built on Windows, Linux, macOS Intel and Apple Silicon, Android ARM64 and the iOS simulator. Builds precede the latest application changes; installation, signing and physical-device validation remain pending.

## Experimental route planning

Open Route planning to request a driving route, inspect turn instructions, optionally compare GPS position locally and read a selected instruction aloud. Explicit consent is required because the FOSSGIS public service logs route coordinates. Manual instructions plus opt-in experimental route-proximity progression and local-voice speech. No live traffic, automatic rerouting or road-network-matched guidance. See [OSRM service policy](https://routing.openstreetmap.de/about.html). Not for use while driving.

## Automatic government source refresh

Weekly metadata checks track government source availability, provider edit dates and schema changes. Map queries retrieve current published records on demand; an opt-in 15-minute refresh can refresh the successfully loaded government viewport while the map is visible. [Status report](docs/government-dataset-status.json) · [Live validation results: 97/105, federal 51/51](docs/live-validation-results.md). No raw dataset redistribution or automatic unreviewed schema changes.

## Coverage

- 51/51 federal HPMS query configurations; 51/51 jurisdiction point configurations: 48 agency-source configurations (including experimental, mirrored, partial-network and runtime-resolved feeds) and 3 community-only OpenStreetMap configurations (DC, ME, MS). No live or physical sign completeness claim.
- [All 51 jurisdiction sources and research gaps](docs/national-source-registry.md). Federal ranges are measured planning data, not roadside sign locations. State sources vary in date, coverage and sign status.
- `npm test`: deterministic fixtures. `npm run validate:live`: real metadata and sample queries, writes live-validation.json and fails on errors. A passing sample is not complete coverage or field accuracy validation. Local DNS blocked live checks during this update.
- [Offline viewer](offline.html): after extracting the ZIP, open `Start-Here.html` and press **Open the offline viewer**, or open the standalone HTML file directly, and import permitted WGS84 GeoJSON points or road lines with source and date. No external requests, basemap, or routing. [Browser verification](docs/offline-verification.md). Nationwide downloadable government-data and tile packs are not supplied; agency terms and offline tile provider must be reviewed first. No automatic uploads of GPS or emergency dispatch. Copy reference information only after checking the displayed data.
- To publish: follow the release workflow instructions in docs/release-readiness.md. The Pages site is not yet verified. Pages has not been enabled or verified by this update.

[Original feature proposal](docs/feature-proposal.txt).
