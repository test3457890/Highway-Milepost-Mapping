# Data sources and national expansion

Initial adapter registry: `data.js`. All sources are public agency GIS services; public accessibility does not establish unrestricted redistribution rights.

- Arizona: [Arizona DOT metadata](https://azgeo.az.gov/arcgis/rest/services/adot/Mileposts/MapServer/0) — DOT reference markers (may include virtual markers).
- Utah: [Utah DOT metadata](https://roads.udot.utah.gov/server/rest/services/Public/Physical_Location_of_Reference_Post_RP_Open_Data/MapServer/3) — Physical reference post signs.
- Colorado: [Colorado DOT metadata](https://dtdapps.codot.gov/server/rest/services/Webapps/open_data_sde/FeatureServer/19) — LRS milepoint (not necessarily a sign).
- California: [Caltrans metadata](https://caltrans-gis.dot.ca.gov/arcgis/rest/services/HQMaint/CEPS/MapServer/10) — County-based postmile (2020 dataset, not necessarily a sign).

Federal planning reference: [FHWA HPMS data model](https://www.fhwa.dot.gov/Policyinformation/hpms/fieldmanual/page03.cfm) and [BTS national HPMS full join](https://services.arcgis.com/xOi1kZaI0eWDREZv/ArcGIS/rest/services/HPMS_National_2024_FullJoin_FHWA/FeatureServer). The latter is a planning snapshot, not operational routing data.

Texas reference marker data: [TxDOT reference marker maps](https://www.txdot.gov/data-maps/reference-maps/reference-marker-maps.html). Review source terms before adding or redistributing.

Expansion: source inventory for every state and DC; record authority, retrieval date, version, terms, source type, route identifier, marker unit, direction, county/section, geometry, accuracy, and coverage. Preserve duplicate route numbers and mileage resets. Never synthesize physical sign positions from measured distances. Label estimated or derived markers separately. Review terms before offline packs or redistribution. Validate against authoritative sources and field references before any navigation use.
