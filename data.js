export const sources = [
  {
    "state": "AK",
    "name": "Alaska",
    "authority": "Alaska DOT&PF",
    "url": "https://services.arcgis.com/r4A0V7UzH9fcLVvv/ArcGIS/rest/services/AKDOTPF_Route_Data/FeatureServer/8",
    "route": "Milepost_Route",
    "marker": "Milepost_Number",
    "fields": "OBJECTID,Milepost_Route,Milepost_Number,MPT,Route_ID,Side,Collection_Year",
    "where": "1=1",
    "center": [
      61.2,
      -149.9
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Inventory reference points; sign status varies",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "AL",
    "name": "Alabama",
    "authority": "Alabama DOT",
    "url": "https://aldotgis.dot.state.al.us/pubgis2/rest/services/Roads/Milemarker/MapServer/0",
    "route": "RouteId",
    "marker": "Milepost",
    "fields": "OBJECTID,RouteId,Milepost,Measure,FromDate,ToDate",
    "where": "1=1",
    "center": [
      32.4,
      -86.3
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "State milemarker events; physical status and dates require review",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "AR",
    "name": "Arkansas",
    "authority": "Arkansas DOT",
    "url": "https://gis.ardot.gov/referenced/rest/services/TPP_GISMapping/CORE_BASE_LAYERS/FeatureServer/8",
    "route": "AH_RoadID",
    "marker": "Mile",
    "fields": "OBJECTID,AH_RoadID,Mile",
    "where": "1=1",
    "center": [
      34.75,
      -92.3
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Roadway milepoints; not confirmed physical signs",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "AZ",
    "name": "Arizona",
    "authority": "Arizona DOT",
    "kind": "DOT reference markers (may include virtual markers)",
    "url": "https://azgeo.az.gov/arcgis/rest/services/adot/Mileposts/MapServer/0",
    "route": "ROUTE",
    "marker": "MPnum",
    "fields": "OBJECTID,ROUTE,MPnum,STATION,CARD,MPTYPE,RTE_TYPE,RETIRED",
    "where": "RETIRED = 0",
    "center": [
      34.65,
      -112.15
    ],
    "zoom": 10,
    "minZoom": 9,
    "color": "#12634d"
  },
  {
    "state": "CA",
    "name": "California",
    "authority": "Caltrans",
    "kind": "County-based postmile (2020 dataset, not necessarily a sign)",
    "url": "https://caltrans-gis.dot.ca.gov/arcgis/rest/services/HQMaint/CEPS/MapServer/10",
    "route": "RouteS",
    "marker": "PMc",
    "fields": "OBJECTID,Route,RouteS,PMc,PM,County,PMPrefix,PMSuffix,Direction,AlignCode",
    "where": "1=1",
    "center": [
      34.08,
      -118.25
    ],
    "zoom": 13,
    "minZoom": 13,
    "color": "#a65a16"
  },
  {
    "state": "CO",
    "name": "Colorado",
    "authority": "Colorado DOT",
    "kind": "LRS milepoint (not necessarily a sign)",
    "url": "https://dtdapps.codot.gov/server/rest/services/Webapps/open_data_sde/FeatureServer/19",
    "route": "ROUTE",
    "marker": "REFPT",
    "fields": "OBJECTID,ROUTE,REFPT",
    "where": "1=1",
    "center": [
      39.7,
      -105.1
    ],
    "zoom": 10,
    "minZoom": 9,
    "color": "#a65a16"
  },
  {
    "state": "CT",
    "name": "Connecticut",
    "authority": "Connecticut DOT",
    "url": "https://gisportal.dot.ct.gov/server/rest/services/OpenData/CTDOT_LRS_Mileage_Guide/FeatureServer/0",
    "route": "ROUTE_ID",
    "marker": "BEGIN_POINT",
    "fields": "OBJECTID,ROUTE_ID,BEGIN_POINT,DATM_TOWN,YEAR,PRI_SEC_STATUS",
    "where": "1=1",
    "center": [
      41.76,
      -72.68
    ],
    "zoom": 12,
    "minZoom": 14,
    "color": "#a65a16",
    "kind": "LRS calculated milepoints (0.01 mile intervals)",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "DE",
    "name": "Delaware",
    "authority": "DelDOT / FirstMap",
    "url": "https://enterprise.firstmaptest.delaware.gov/arcgis/rest/services/Transportation/DE_Assets/MapServer/6",
    "route": "ROUTE",
    "marker": "LEGEND_TEXT",
    "fields": "OBJECTID,ROUTE,LEGEND_TEXT,ROAD,MUTCD,MUTCD_DESC,SIGN_FACING,UPDT",
    "where": "1=1",
    "kind": "Experimental test-environment milemarker sign layer; production endpoint and currency not verified",
    "oid": "OBJECTID",
    "review": "https://enterprise.firstmaptest.delaware.gov/arcgis/rest/services/Transportation/DE_Assets/MapServer/layers",
    "geometry": "point",
    "center": [
      39.16,
      -75.52
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "FL",
    "name": "Florida",
    "authority": "Florida DOT",
    "url": "https://services1.arcgis.com/O1JpcwDW8sjYuddV/ArcGIS/rest/services/Mile_Markers_TDA/FeatureServer/0",
    "route": "ROADWAY",
    "marker": "MILEPOINT",
    "fields": "OBJECTID,ROADWAY,MILEPOINT,ROAD_SIDE,BEGIN_POST,COUNTY,EFFDATE",
    "where": "1=1",
    "center": [
      28.54,
      -81.38
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Mapped inventory events representing signs",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "GA",
    "name": "Georgia",
    "authority": "Georgia DOT",
    "url": "https://rnhp.dot.ga.gov/hosting/rest/services/FCRS/MapServer/7",
    "route": "ROUTE_ID",
    "marker": "REFPOSTNUM",
    "fields": "OBJECTID,ROUTE_ID,REFPOSTNUM,MILEPOINT,COUNTY,FIELD_ESTABLISH_DATE,LRS_RETIRE_DATE",
    "where": "REFPOSTNUM IS NOT NULL",
    "center": [
      33.75,
      -84.39
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Reference post numbers; measured milepoint retained separately",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "HI",
    "name": "Hawaii",
    "authority": "Hawaii DOT / State GIS",
    "url": "https://geodata.hawaii.gov/arcgis/rest/services/Transportation/MapServer/14",
    "route": "route",
    "marker": "mp",
    "fields": "objectid,route,mp,island,direction,legend,surveyed",
    "where": "1=1",
    "center": [
      21.31,
      -157.86
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "2023 sign inventory; route mileage can differ from sign text",
    "oid": "objectid",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "IA",
    "name": "Iowa",
    "authority": "Iowa DOT",
    "url": "https://gis.iowadot.gov/rams/rest/services/PMIS/PMIS/MapServer/98",
    "route": "ROUTE_ID",
    "marker": "REFERENCE_POST_VALUE",
    "fields": "OBJECTID,ROUTE_ID,REFERENCE_POST_VALUE,REFERENCE_POST_NAME,MEASURE,OPPOSITE_SIDE,VIRTUAL,EFFECTIVE_END_DATE",
    "where": "1=1",
    "center": [
      41.59,
      -93.62
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Reference posts including virtual points; not accumulated distance",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "ID",
    "name": "Idaho",
    "authority": "Idaho Transportation Department",
    "url": "https://gisp.itd.idaho.gov/server/rest/services/GDWarehouse/MilePostLayers/FeatureServer/1",
    "route": "RouteName",
    "marker": "MilePostSigns",
    "fields": "OBJECTID,RouteName,MilePostSigns,RID,MEAS,TravelDirection,MilePostType,EquationAhead,EquationBehind",
    "where": "1=1",
    "center": [
      43.62,
      -116.2
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "LRS sign events; preserve equation markers",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "IL",
    "name": "Illinois",
    "authority": "Illinois DOT",
    "url": "https://gis1.dot.illinois.gov/arcgis/rest/services/TrafficSafety/cis_LocationTool2026/MapServer/1",
    "route": "FullRoute",
    "marker": "MILE_STATI",
    "fields": "OBJECTID,FullRoute,MILE_STATI,COUNTY,ROUTE,DYN_M_STAT",
    "where": "1=1",
    "center": [
      39.8,
      -89.65
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Mile-station points; county and route codes, not verified signs",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "IN",
    "name": "Indiana",
    "authority": "Indiana DOT",
    "url": "https://gis.indot.in.gov/ro/rest/services/DOT/ReferencePosts/FeatureServer/0",
    "route": "ROUTE_ID",
    "marker": "POST_NAME",
    "fields": "OBJECTID,ROUTE_ID,POST_NAME,MEASURE,RECORD_STATUS,TO_DATE",
    "where": "1=1",
    "center": [
      39.77,
      -86.16
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Interstate reference post names; historical inventory",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "KS",
    "name": "Kansas",
    "authority": "Kansas DOT",
    "url": "https://kanplan.ksdot.gov/arcgis_web_adaptor/rest/services/Layers/KDOT_reference_post_markers/MapServer/0",
    "route": "ReferencePostRoute",
    "marker": "ReferencePost",
    "fields": "OBJECTID,ReferencePostRoute,ReferencePost,RouteID,Measure,ReferenceDirection,ReferenceMarkerType,LRSToDate",
    "where": "ReferencePostRoute IS NOT NULL AND ReferencePost IS NOT NULL",
    "center": [
      39.05,
      -95.67
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Reference posts may differ from measured mileage",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "KY",
    "name": "Kentucky",
    "authority": "Kentucky Transportation Cabinet",
    "url": "https://kygisserver.ky.gov/arcgis/rest/services/WGS84WM_Services/Ky_State_Road_Mileposts_WGS84WM/MapServer/0",
    "route": "LRS_ID",
    "marker": "MILEPOINT",
    "fields": "OBJECTID,LRS_ID,MILEPOINT,RTNAME,CO_NUMBER,EXTRACT_DT",
    "where": "1=1",
    "center": [
      38.2,
      -84.87
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Calculated tenth-mile points, not physical signs",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "LA",
    "name": "Louisiana",
    "authority": "Louisiana DOTD",
    "url": "https://maps.dotd.la.gov/road/rest/services/MilePoints/FeatureServer/0",
    "route": "RouteID",
    "marker": "POINT_M",
    "fields": "OBJECTID,RouteID,POINT_M,FromDate,ToDate",
    "where": "1=1",
    "center": [
      30.45,
      -91.14
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Derived LRS milepoints, explicitly not sign locations",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "MA",
    "name": "Massachusetts",
    "authority": "MassDOT / MassGIS (public republished copy)",
    "url": "https://services7.arcgis.com/uFAr0LUPy14bDaLg/ArcGIS/rest/services/Agawam_Mileposts_070826/FeatureServer/0",
    "route": "ROUTE_ID",
    "marker": "MILE_POINT",
    "fields": "FID,ROUTE_ID,MILE_POINT,MEASURE,TOWN,ZIP,LABEL",
    "where": "1=1",
    "kind": "Public mirror with statewide extent of official sign dataset (2016); completeness and authorization of mirror not independently established",
    "oid": "FID",
    "review": "https://www.mass.gov/info-details/massgis-data-highway-mile-markers",
    "geometry": "point",
    "center": [
      42.36,
      -71.06
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "MD",
    "name": "Maryland",
    "authority": "Maryland DOT SHA",
    "url": "https://maps.roads.maryland.gov/arcgis/rest/services/Milepoints/MilepointsVW_Maryland_MDOTSHA/FeatureServer/0",
    "route": "ROUTE_ID",
    "marker": "STATE_MP",
    "fields": "OBJECTID,ROUTE_ID,STATE_MP,COUNTY,ID_MP,ROAD_NAME,MP_DIRECTION,LATITUDE,LONGITUDE",
    "where": "ROUTE_ID IS NOT NULL AND STATE_MP IS NOT NULL AND LATITUDE IS NOT NULL AND LONGITUDE IS NOT NULL",
    "center": [
      38.98,
      -76.49
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Official 2018 calibrated tenth-mile reference points, using published WGS84 latitude/longitude attributes; not physical signs",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29",
    "attributeCoordinates": true,
    "coordinateBounds": {
      "south": 37.8,
      "north": 39.8,
      "west": -79.6,
      "east": -74.9
    }
  },
  {
    "state": "MI",
    "name": "Michigan",
    "authority": "Michigan DOT",
    "url": "https://gisagomdot.state.mi.us/arcgis/rest/services/MDOT/MdotMileMarker/FeatureServer/0",
    "route": "Route",
    "marker": "MileNumber",
    "fields": "OBJECTID,Route,MileNumber,Direction,PR,PRMP,Name",
    "where": "1=1",
    "center": [
      42.73,
      -84.55
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Mapped mile marker inventory",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "MN",
    "name": "Minnesota",
    "authority": "Minnesota DOT",
    "url": "https://dotapp9.dot.state.mn.us/egis12/rest/services/BASEMAP/mndot_commonlayers2/MapServer/8",
    "route": "ROUTE_ID",
    "marker": "REFERENCE_POST",
    "fields": "OBJECTID,ROUTE_ID,REFERENCE_POST,STATUS,MEASURE,OFFSET,STATUS_DESC",
    "where": "1=1",
    "center": [
      44.95,
      -93.1
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "MnDOT BaseMap reference posts, physical or theoretical; status retained; live service unverified",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "MO",
    "name": "Missouri",
    "authority": "Missouri DOT",
    "url": "https://mapsonline.modot.mo.gov/arcgis/rest/services/BaseMap/EmergRefMkr/MapServer/6",
    "route": "TRAVELWAY_NAME",
    "marker": "SIGN_NUM_LOG",
    "fields": "OBJECT_ID,TRAVELWAY_NAME,SIGN_NUM_LOG,SIGN_TEXT_LOG,LOG,CNTY_LOG,DIRECTION,COUNTY_NAME,LAST_CHANGED_DATE,DEACTIVATION_DATE",
    "where": "SIGN_NUM_LOG IS NOT NULL",
    "center": [
      38.58,
      -92.17
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Emergency reference marker layer; numeric sign log distinct from measured mileage; scope and active status require live review",
    "oid": "OBJECT_ID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "MT",
    "name": "Montana",
    "authority": "Montana DOT",
    "url": "https://gis.mtmdt.us/server/rest/services/MDTGIS/Reference_Marker/FeatureServer/0",
    "route": "ROUTE_ID",
    "marker": "REFERENCE_MARKER",
    "fields": "OBJECTID,ROUTE_ID,REFERENCE_MARKER,MEASURE,DATA_SOURCE,DATA_YEAR",
    "where": "1=1",
    "center": [
      46.59,
      -112.04
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Physical or virtual reference markers; not all are signs",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "NC",
    "name": "North Carolina",
    "authority": "North Carolina DOT",
    "url": "https://services.arcgis.com/NuWFvHYDMVmmxMeM/ArcGIS/rest/services/NCDOT_Mile_Markers_Published_View/FeatureServer/0",
    "route": "RouteName",
    "marker": "SignMP",
    "fields": "OBJECTID,RouteName,SignMP,RouteID,RouteMP,RouteDirection,County,Location,EditDate",
    "where": "1=1",
    "center": [
      35.78,
      -78.64
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Published sign inventory",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "ND",
    "name": "North Dakota",
    "authority": "North Dakota GIS Hub / DOT",
    "url": "https://services1.arcgis.com/GOcSXpzwBHyk2nog/ArcGIS/rest/services/NDGISHUB_Road_Mile_Markers/FeatureServer/0",
    "route": "ROUTEID",
    "marker": "REF_PT_NUM",
    "fields": "OBJECTID,ROUTEID,REF_PT_NUM,MEASURE,HWY_DIR,DIRECTION,FROMDATE,TODATE",
    "where": "1=1",
    "center": [
      46.81,
      -100.78
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Road reference points including fractional and reassigned references",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "NE",
    "name": "Nebraska",
    "authority": "Nebraska DOT / State GIS",
    "url": "https://giscat.ne.gov/Enterprise/rest/services/Highway_Mile_Markers/FeatureServer/0",
    "route": "RouteID",
    "marker": "RefPost",
    "fields": "OBJECTID,RouteID,RefPost,LogMile",
    "where": "1=1",
    "kind": "State reference posts; log mileage is a separate field; direct layer request timed out during research",
    "oid": "OBJECTID",
    "review": "https://giscat.ne.gov/Enterprise/rest/services/Highway_Mile_Markers/FeatureServer/layers",
    "geometry": "point",
    "center": [
      40.81,
      -96.68
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "NH",
    "name": "New Hampshire",
    "authority": "New Hampshire DOT",
    "url": "https://maps.dot.nh.gov/arcgis_server/rest/services/Highways/NHDOT_HIGHWAYS_Routes/FeatureServer/1",
    "route": "ROUTE",
    "marker": "MARKER_TEXT",
    "fields": "OBJECTID,ROUTE,MARKER_TEXT,MARKER_NUM,MEAS,SRI,TOWN,COUNTY",
    "where": "1=1",
    "center": [
      43.21,
      -71.54
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Published marker inventory",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "NJ",
    "name": "New Jersey",
    "authority": "New Jersey DOT",
    "url": "https://services.arcgis.com/HggmsDF7UJsNN1FK/arcgis/rest/services/New_Jersey_Standard_Route_Id_And_Milepost/FeatureServer/0",
    "route": "SRI",
    "marker": "MP",
    "fields": "OBJECTID,SRI,MP,SLD_NAME,ROUTE_SUBT",
    "where": "1=1",
    "center": [
      40.22,
      -74.75
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Calculated tenth-mile points; description references 2015 network",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "NM",
    "name": "New Mexico",
    "authority": "New Mexico DOT",
    "url": "https://services.arcgis.com/hOpd7wfnKm16p9D9/ArcGIS/rest/services/Mileposts/FeatureServer/0",
    "route": "RouteID",
    "marker": "Milepost",
    "fields": "OBJECTID,RouteID,Milepost,Measure,Route_Milepost",
    "where": "1=1",
    "center": [
      35.08,
      -106.65
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "2013 sign collection; geometry and posted mileage may be stale",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "NV",
    "name": "Nevada",
    "authority": "Nevada DOT",
    "url": "https://gis.dot.nv.gov/arcgis/rest/services/AgileAssets/MilePost_Panels/MapServer/0",
    "route": "ROUTE_NAME",
    "marker": "LEGEND",
    "fields": "OBJECTID,ROUTE_NAME,LEGEND,POSTED_ROUTE,POSTED_COUNTY,POSTED_MILEAGE,DIRECTION,COLLECTION_DATE,Date_Retired",
    "where": "1=1",
    "center": [
      39.16,
      -119.77
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Milepost panel inventory; original 2013 collection, updates as needed",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "NY",
    "name": "New York",
    "authority": "New York State DOT",
    "url": "https://gis.dot.ny.gov/hostingny/rest/services/Roadways/Roadway/FeatureServer/0",
    "route": "ROUTE_ID",
    "marker": "REFERENCE_MARKER_PANEL",
    "fields": "OBJECTID,ROUTE_ID,REFERENCE_MARKER_PANEL,MEASURE,ROUTE_SEQUENCE_NUMBER,TO_DATE,Panel",
    "where": "1=1",
    "center": [
      42.65,
      -73.75
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Reference panel code; not ordinary mile number; agency terms apply",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "OH",
    "name": "Ohio",
    "authority": "Ohio DOT",
    "url": "https://tims.dot.state.oh.us/ags/rest/services/Roadway_Information/State_Milepost/MapServer/0",
    "route": "NLF_ID",
    "marker": "MILEPOST",
    "fields": "OBJECTID,NLF_ID,MILEPOST,ROUTE_CODE,COUNTY,PERP_YEAR",
    "where": "1=1",
    "center": [
      39.96,
      -83
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Calculated state milepost multipoints; not signs",
    "oid": "OBJECTID",
    "geometry": "multipoint",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "OK",
    "name": "Oklahoma",
    "authority": "Oklahoma Turnpike Authority / PIKEPASS",
    "url": "https://map.pikepass.com/arcgis/rest/services/Mile_Markers/FeatureServer/1",
    "route": "NLF_ID",
    "marker": "MileMarker",
    "fields": "OBJECTID,NLF_ID,MileMarker,TURNPIKE_ID,Source,Latitude,Longitude,Mile_10",
    "where": "1=1",
    "kind": "Partial turnpike network only; use published latitude and longitude attributes because source CRS is unspecified",
    "oid": "OBJECTID",
    "review": "https://map.pikepass.com/arcgis/rest/services/Mile_Markers/FeatureServer/1",
    "geometry": "point",
    "center": [
      35.47,
      -97.52
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "metadataReviewed": "2026-11-29",
    "attributeCoordinates": true
  },
  {
    "state": "OR",
    "name": "Oregon",
    "authority": "Oregon Department of Forestry GIS",
    "kind": "Published highway milepost points (sign status and vintage unverified)",
    "url": "https://gis.odf.oregon.gov/ags1/rest/services/WebMercator/Transportation/MapServer/0",
    "route": "HWY_NO",
    "marker": "MP_MARKER",
    "fields": "OBJECTID,HWY_NO,MP_MARKER,ODOTNAME,LRS,RT_NUM,HWY_RTE",
    "where": "1=1",
    "center": [
      44.94,
      -123.03
    ],
    "zoom": 13,
    "minZoom": 12,
    "color": "#a65a16"
  },
  {
    "state": "PA",
    "name": "Pennsylvania",
    "authority": "Pennsylvania DOT via PASDA",
    "url": "https://mapservices.pasda.psu.edu/server/rest/services/pasda/PennDOT/MapServer/0",
    "route": "ST_RT_NO",
    "marker": "MILE_MARKE",
    "fields": "OBJECTID,ST_RT_NO,MILE_MARKE,TY_CODE,SEG_NO,JURIS,GIS_UPDATE",
    "where": "1=1",
    "center": [
      40.27,
      -76.88
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "July 2026 interstate mile marker point dataset",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "RI",
    "name": "Rhode Island",
    "authority": "Rhode Island DOT",
    "url": "https://risegis.ri.gov/hosting/rest/services/RIDOT/Rhodeways/MapServer/2",
    "route": "ROUTE",
    "marker": "MILES",
    "fields": "OBJECTID,ROUTE,MILES,DIRECTION,HIIS,MILEWHOLE,MILEOFFSET,FEET,MOUNTING,ID",
    "where": "1=1",
    "kind": "Published mile marker points with direction and mounting; sign status and currency not verified",
    "oid": "OBJECTID",
    "review": "https://risegis.ri.gov/hosting/rest/services/RIDOT/Rhodeways/MapServer/2",
    "geometry": "point",
    "center": [
      41.82,
      -71.41
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "SC",
    "name": "South Carolina",
    "authority": "South Carolina DOT",
    "url": "https://gis.scdot.org/hosting/rest/services/Hosted/Mile_Markers/FeatureServer/0",
    "route": "route",
    "marker": "milepoint",
    "fields": "objectid,route,milepoint,sign_text,road_direc,countyname,instal_dat",
    "where": "1=1",
    "center": [
      34,
      -81.03
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Sign inventory multipoints; sign text and measured milepoint retained separately",
    "oid": "objectid",
    "geometry": "multipoint",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "SD",
    "name": "South Dakota",
    "authority": "South Dakota DOT",
    "url": "https://sdgis.sd.gov/dot/rest/services/TIM/DOT_MileageReferenceMarkers/FeatureServer/0",
    "route": "hwy_join",
    "marker": "mrm",
    "fields": "OBJECTID,hwy_join,mrm,highway_mileage,direction,mrm_type_desc,county,date_updated",
    "where": "1=1",
    "center": [
      44.37,
      -100.35
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Reference identifiers are not highway mileages; separate highway_mileage retained",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "TN",
    "name": "Tennessee",
    "authority": "Tennessee DOT",
    "url": "https://services2.arcgis.com/nf3p7v7Zy4fTOh6M/ArcGIS/rest/services/Mile_Marker/FeatureServer/0",
    "route": "ROUTE_NAME",
    "marker": "MARKER",
    "fields": "OBJECTID,ROUTE_NAME,MARKER,REF_NO,LOG_MILE,COUNTY,DATE_COLL,FEAT_DESC",
    "where": "MARKER IS NOT NULL",
    "center": [
      36.16,
      -86.78
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "TDOT flat-sheet sign layer; only records with marker values displayed; agency describes data as intended for TDOT use, terms require review",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "TX",
    "name": "Texas",
    "authority": "Texas DOT",
    "url": "https://services.arcgis.com/KTcxiTD9dsQw4r7Z/ArcGIS/rest/services/TxDOT_Mile_Markers/FeatureServer/0",
    "route": "RTE_NM",
    "marker": "MARKER",
    "fields": "OBJECTID,RTE_NM,MARKER,RTE_PRFX,RTE_NBR,RTE_SFX",
    "where": "1=1",
    "center": [
      30.27,
      -97.74
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "2019 generated milepoints; not physical reference marker inventory",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "UT",
    "name": "Utah",
    "authority": "Utah DOT",
    "kind": "Physical reference post signs",
    "url": "https://roads.udot.utah.gov/server/rest/services/Public/Physical_Location_of_Reference_Post_RP_Open_Data/MapServer/3",
    "route": "ROUTE_ID",
    "marker": "LEGEND_NUM",
    "fields": "OBJECTID,ROUTE_ID,LEGEND_NUM,MEASURE,MUTCD_DESC",
    "where": "1=1",
    "center": [
      40.4,
      -111.8
    ],
    "zoom": 10,
    "minZoom": 9,
    "color": "#12634d"
  },
  {
    "state": "VA",
    "name": "Virginia",
    "authority": "Virginia DOT",
    "url": "https://services.arcgis.com/p5v98VHDX9Atv3l7/arcgis/rest/services/Mile_Marker_Signs/FeatureServer/0",
    "route": "HTRIS_DEF",
    "marker": "SG_TEXT",
    "fields": "OBJECTID,HTRIS_DEF,SG_TEXT,DIR,NUM_SG_VAL,CNTY_MP,D_DATE,RD_FUNCTIO",
    "where": "1=1",
    "center": [
      37.54,
      -77.44
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Physical sign inventory on interstates and primary routes",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "VT",
    "name": "Vermont",
    "authority": "Vermont Agency of Transportation",
    "url": "https://maps.vtrans.vermont.gov/arcgis/rest/services/AMP/AMP_ReferenceLayers/FeatureServer/0",
    "route": "TWN_LR",
    "marker": "TWN_MM_Text",
    "fields": "OBJECTID,TWN_LR,TWN_MM_Text",
    "where": "1=1",
    "center": [
      44.26,
      -72.58
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Town-based milepoint references; not confirmed physical signs",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "WA",
    "name": "Washington",
    "authority": "WSDOT",
    "kind": "LRS-derived one-mile reference points, increasing direction (not physical signs)",
    "url": "https://data.wsdot.wa.gov/arcgis/rest/services/Shared/MilepostOneMileIncreasing/MapServer/0",
    "route": "RouteID",
    "marker": "SRMP",
    "fields": "OBJECTID,RouteID,SRMP,ARM,Direction,StateRouteNumber,AheadBackInd,LRS_Date",
    "where": "1=1",
    "center": [
      47.04,
      -122.9
    ],
    "zoom": 11,
    "minZoom": 10,
    "color": "#a65a16"
  },
  {
    "state": "WI",
    "name": "Wisconsin",
    "authority": "Wisconsin DOT",
    "url": "https://www.arcgis.com/home/item.html?id=a23132039c054ac8b8f334184ce6d6fc",
    "route": "SIGN_RTE",
    "marker": "MILE_MRKR_DSPL",
    "fields": "OBJECTID,SIGN_RTE,MILE_MRKR_DSPL",
    "where": "1=1",
    "kind": "Official sign inventory; resolve service via item ID and validate point schema at runtime",
    "oid": "OBJECTID",
    "review": "https://www.arcgis.com/sharing/rest/content/items/a23132039c054ac8b8f334184ce6d6fc/info/metadata/metadata.xml?format=default&output=html",
    "geometry": "point",
    "center": [
      43.07,
      -89.4
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "metadataReviewed": "2026-11-29",
    "itemId": "a23132039c054ac8b8f334184ce6d6fc"
  },
  {
    "state": "WV",
    "name": "West Virginia",
    "authority": "West Virginia DOT",
    "url": "https://services2.arcgis.com/xLpB90lOmCXYDAWo/arcgis/rest/services/WVDOT_Mile_Markers/FeatureServer/0",
    "route": "ROUTE_ID",
    "marker": "TEXT_",
    "fields": "OBJECTID,ROUTE_ID,TEXT_,BEG_MP,DIRECTION,COUNTY,MUTCDNAME",
    "where": "1=1",
    "center": [
      38.35,
      -81.63
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "Historical sign inventory, described as 2015 and updated as needed; interstates and Appalachian corridors",
    "oid": "OBJECTID",
    "geometry": "point",
    "metadataReviewed": "2026-11-29"
  },
  {
    "state": "WY",
    "name": "Wyoming",
    "authority": "Wyoming DOT via Wyoming DEQ",
    "url": "https://gis.deq.wyo.gov/arcgis/rest/services/SPILLSVIEW/MapServer/1",
    "route": "ROUTE",
    "marker": "MP",
    "fields": "OBJECTID,ROUTE,MP,MP_ID",
    "where": "1=1",
    "center": [
      41.14,
      -104.82
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#a65a16",
    "kind": "WYDOT multipoint layer; date and sign status undocumented",
    "oid": "OBJECTID",
    "geometry": "multipoint",
    "metadataReviewed": "2026-11-29"
  }
];
export const jurisdictions = [["AL","Alabama"],["AK","Alaska"],["AZ","Arizona"],["AR","Arkansas"],["CA","California"],["CO","Colorado"],["CT","Connecticut"],["DE","Delaware"],["DC","District of Columbia"],["FL","Florida"],["GA","Georgia"],["HI","Hawaii"],["ID","Idaho"],["IL","Illinois"],["IN","Indiana"],["IA","Iowa"],["KS","Kansas"],["KY","Kentucky"],["LA","Louisiana"],["ME","Maine"],["MD","Maryland"],["MA","Massachusetts"],["MI","Michigan"],["MN","Minnesota"],["MS","Mississippi"],["MO","Missouri"],["MT","Montana"],["NE","Nebraska"],["NV","Nevada"],["NH","New Hampshire"],["NJ","New Jersey"],["NM","New Mexico"],["NY","New York"],["NC","North Carolina"],["ND","North Dakota"],["OH","Ohio"],["OK","Oklahoma"],["OR","Oregon"],["PA","Pennsylvania"],["RI","Rhode Island"],["SC","South Carolina"],["SD","South Dakota"],["TN","Tennessee"],["TX","Texas"],["UT","Utah"],["VT","Vermont"],["VA","Virginia"],["WA","Washington"],["WV","West Virginia"],["WI","Wisconsin"],["WY","Wyoming"]];
export function queryParams(s,b,offset=0){
  return new URLSearchParams({f:'json',where:s.where,geometry:JSON.stringify({xmin:b.west,ymin:b.south,xmax:b.east,ymax:b.north,spatialReference:{wkid:4326}}),geometryType:'esriGeometryEnvelope',inSR:'4326',outSR:'4326',spatialRel:'esriSpatialRelIntersects',outFields:s.fields,returnGeometry:'true',returnZ:'false',returnM:'false',orderByFields:(s.oid||'OBJECTID')+' ASC',resultOffset:String(offset),resultRecordCount:'500'});
}
export function normalizePoints(s,f){
  const a=f.attributes||{},g=f.geometry||{},oid=s.oid||'OBJECTID';
  if(a[s.marker]==null||String(a[s.marker]).trim()===''||a[s.route]==null||String(a[s.route]).trim()===''||a[oid]==null)return [];
  const coords=s.geometry==='multipoint'&&Array.isArray(g.points)?g.points:[[g.x,g.y]];
  const extra={};for(const key of s.fields.split(','))if(![oid,s.marker,s.route].includes(key))extra[key]=a[key]??null;
  extra['Record ID']=a[oid];extra['Publisher']=s.authority;
  return coords.flatMap((v,i)=>{const [lon,lat]=Array.isArray(v)?v:[];if(!Number.isFinite(lon)||!Number.isFinite(lat)||Math.abs(lon)>180||Math.abs(lat)>90)return [];return [{id:s.state+':'+a[oid]+':'+i,state:s.state,route:String(a[s.route]),marker:String(a[s.marker]),lon,lat,kind:s.kind,source:s.url,color:s.color,extra}];});
}
export function normalizePoint(s,f){return normalizePoints(s,f)[0]||null;}
export function matches(p,q){
  return [p.route,p.marker,...Object.values(p.extra)].join(' ').toLowerCase().includes(q.trim().toLowerCase());
}
