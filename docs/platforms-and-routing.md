# Platforms and routing development

Shared local HTML/JavaScript GIS frontend in a Rust Tauri 2 native shell. Development implementation only; not a verified installer or store release. Targets: Windows x64, Linux x64, macOS Apple Silicon and Intel, Android ARM64 and iOS simulator. [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) and [distribution guide](https://v2.tauri.app/distribute/).

## Build
Install Rust, Node 22+, platform SDKs and system dependencies. In repository root run `npm install`, `npm run tauri -- icon src-tauri/icon.svg`, then:
- Windows/macOS/Linux: `npm run tauri -- build --debug`. Build on each target OS; sign and notarize production packages separately.
- Android: install SDK/NDK and JDK, run `npm run tauri -- android init` and `npm run tauri -- android build --debug --target aarch64 --apk`.
- iOS: macOS with Xcode, run `npm run tauri -- ios init` and `npm run tauri -- ios build --debug --target aarch64-sim --no-sign`. Device distribution requires developer signing and provisioning. Manual dispatch runs all native targets; the corrected workflow retries Android on workflow-file changes.

Native staging verifies pinned Leaflet JS/CSS hashes and bundles them locally; no remote JavaScript allowed in native CSP. No custom IPC commands or permissions are exposed. Network access is scoped to HTTPS data and routing hosts. The ArcGIS wildcard accommodates the validated item resolver. Browser and system WebView geolocation, voice and map requests differ; device permissions, CORS, GPS, speech, installation and lifecycle tests remain pending. No signing keys included. Generate and review npm and Cargo transitive lockfiles before a distributable release.

## Routing

The separate Route planning workspace uses [OSRM HTTP API](https://project-osrm.org/docs/v26.6.1/http.html) and [FOSSGIS public service](https://routing.openstreetmap.de/about.html) with explicit consent; the server logs entered start/destination. Manually request a route (one request per 1.5 seconds per page); no bulk queries. Coordinates entered or picked on the map. The response provides route geometry, steps, distance and estimated duration, not live traffic. Manual step selection, optional local speech and GPS distance comparison are experimental. Opt-in route-proximity progression checks freshness/accuracy, segment geometry, forward progress and consecutive fixes, and pauses on ambiguity or off-route positions. It does not perform road-network matching or automatic rerouting. No offline route graph, emergency navigation or production SLA. Do not use while driving. Native geographic permission support is not established. A self-hosted routing service and field-tested guidance engine are necessary for production deployment.

Milepost sources are independent of routing; sign positions are not inferred from route geometry.

## Automatic source updates

Weekly GitHub Actions metadata check (Mondays, 10:23 UTC) compares the published schema fingerprint and provider edit date against the last successful check. It records reachability, changed metadata and review-required states. The app requests current source records when users load the map; no statewide datasets are bulk downloaded or automatically redistributed. No source mappings change automatically. See docs/government-dataset-status.json after the first completed run and [initial live checks](live-validation-results.md). Provider edit date can be missing and does not prove data freshness or completeness. Failed checks retain last-known metadata, clearly marked.

The detailed map offers an opt-in 15-minute agency viewport refresh. It arms only after a successful manual agency query, pauses when hidden, and disarms on source/viewport changes or failed refreshes. Community queries are excluded. Weekly metadata checks retain unresolved review flags rather than silently approving changed schemas. The first scheduled check reached 50 of 52 metadata endpoints; Minnesota and Wisconsin point sources were unavailable. This does not validate point accuracy.
