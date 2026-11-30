export const agencyRoadSources=[
  {
    "state": "ME",
    "authority": "MaineDOT",
    "url": "https://gis.maine.gov/mapservices/rest/services/dot/MaineDOT_OpenData/MapServer/52",
    "oid": "OBJECTID",
    "route": "prirtecode",
    "begin": "prim_bmp",
    "end": "prim_emp",
    "fields": "OBJECTID,prirtecode,prirtename,prim_bmp,prim_emp,cntyname,townname",
    "where": "prim_bmp IS NOT NULL AND prim_emp IS NOT NULL",
    "kind": "Official primary route measured segment; not a sign",
    "center": [
      44.31,
      -69.78
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#527a93",
    "line": true,
    "supplemental": true
  },
  {
    "state": "MS",
    "authority": "Mississippi DOT / MARIS",
    "url": "https://gis.mississippi.edu/server/rest/services/Transportation/MS_MDOTLRM_Nov25/MapServer/4",
    "oid": "FID",
    "route": "SRI",
    "begin": "MP_START",
    "end": "MP_END",
    "fields": "FID,SRI,MP_START,MP_END,ROAD_NAME,COUNTY,ROUTE_ID,PASS_DIR",
    "where": "1=1",
    "kind": "Official county-relative interstate measured segment, November 2025; not a sign",
    "noPage": true,
    "center": [
      32.3,
      -90.18
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#527a93",
    "line": true,
    "supplemental": true
  },
  {
    "state": "DC",
    "authority": "District Department of Transportation",
    "url": "https://maps2.dcgis.dc.gov/dcgis/rest/services/DCGIS_DATA/Transportation_WebMercator/MapServer/37",
    "oid": "OBJECTID",
    "route": "ROUTEID",
    "fields": "OBJECTID,ROUTEID,ROUTENAME,BLOCKKEY,LENGTH,SUMMARYDIRECTION",
    "where": "1=1",
    "kind": "Official interstate roadway geometry; no published milepost measure field; not a sign",
    "center": [
      38.9,
      -77.03
    ],
    "zoom": 12,
    "minZoom": 11,
    "color": "#527a93",
    "line": true,
    "supplemental": true
  }
];
export function agencyRoadSource(code){return agencyRoadSources.find(s=>s.state===code);}
export function normalizeAgencyRoad(s,f){const a=f.attributes||{},g=f.geometry||{};if(a[s.oid]==null||!a[s.route]||!Array.isArray(g.paths))return null;const paths=g.paths.filter(p=>Array.isArray(p)&&p.length>=2&&p.every(v=>Array.isArray(v)&&Number.isFinite(v[0])&&Number.isFinite(v[1])&&Math.abs(v[0])<=180&&Math.abs(v[1])<=90)).map(p=>p.map(v=>[v[1],v[0]]));if(!paths.length)return null;if(s.begin&&(!Number.isFinite(a[s.begin])||!Number.isFinite(a[s.end])))return null;return {id:s.state+':agency-road:'+a[s.oid],state:s.state,route:String(a[s.route]),marker:s.begin?a[s.begin]+' to '+a[s.end]:'No milepoint published',kind:s.kind,source:s.url,color:s.color,paths,supplemental:true,extra:Object.fromEntries(s.fields.split(',').map(k=>[k,a[k]??null]))};}
