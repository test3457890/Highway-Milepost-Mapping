export const researchLeads = {
  "DE": [
    "https://enterprise.firstmaptest.delaware.gov/arcgis/rest/services/Transportation/DE_Assets/MapServer/layers",
    "Test-server milemarker layer; production endpoint unresolved."
  ],
  "MA": [
    "https://www.mass.gov/info-details/massgis-data-highway-mile-markers",
    "Official statewide point download; production query endpoint unresolved."
  ],
  "NE": [
    "https://giscat.ne.gov/enterprise/rest/services/Highway_Mile_Markers/FeatureServer/0",
    "Point layer listed but full metadata request timed out."
  ],
  "RI": [
    "https://risegis.ri.gov/gpserver/rest/services/RIDOT/MilePoint_ALRS_Public/MapServer/0",
    "Service found; marker measure field not exposed in layer metadata."
  ],
  "WI": [
    "https://www.arcgis.com/home/item.html?id=a23132039c054ac8b8f334184ce6d6fc&sublayer=0",
    "WisDOT inventory item; service endpoint/schema pending."
  ],
  "ME": [
    "https://gis.maine.gov/mapservices/rest/services/dot/MaineDOT_OpenData/MapServer",
    "Official roads; no statewide point inventory confirmed."
  ],
  "MS": [
    "https://arcsrv.mfc.ms.gov/server/rest/services/Hosted/MS_MDOT_Centerlines/FeatureServer",
    "Official county-referenced road lines, not a sign point inventory."
  ],
  "DC": [
    "https://opendata.dc.gov/pages/roadway-centerlines",
    "Official roadway data; no citywide milepost point inventory confirmed."
  ],
  "OK": [
    "https://www.odot.org/maps/shp/index.htm",
    "Official data catalog; no statewide point inventory confirmed."
  ]
};
