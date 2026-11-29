export const sources = [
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
  }
,
{"state":"WA","name":"Washington","authority":"WSDOT","kind":"LRS-derived one-mile reference points, increasing direction (not physical signs)","url":"https://data.wsdot.wa.gov/arcgis/rest/services/Shared/MilepostOneMileIncreasing/MapServer/0","route":"RouteID","marker":"SRMP","fields":"OBJECTID,RouteID,SRMP,ARM,Direction,StateRouteNumber,AheadBackInd,LRS_Date","where":"1=1","center":[47.04,-122.9],"zoom":11,"minZoom":10,"color":"#a65a16"},
{"state":"OR","name":"Oregon","authority":"Oregon Department of Forestry GIS","kind":"Published highway milepost points (sign status and vintage unverified)","url":"https://gis.odf.oregon.gov/ags1/rest/services/WebMercator/Transportation/MapServer/0","route":"HWY_NO","marker":"MP_MARKER","fields":"OBJECTID,HWY_NO,MP_MARKER,ODOTNAME,LRS,RT_NUM,HWY_RTE","where":"1=1","center":[44.94,-123.03],"zoom":13,"minZoom":12,"color":"#a65a16"}
];
export const jurisdictions = [["AL","Alabama"],["AK","Alaska"],["AZ","Arizona"],["AR","Arkansas"],["CA","California"],["CO","Colorado"],["CT","Connecticut"],["DE","Delaware"],["DC","District of Columbia"],["FL","Florida"],["GA","Georgia"],["HI","Hawaii"],["ID","Idaho"],["IL","Illinois"],["IN","Indiana"],["IA","Iowa"],["KS","Kansas"],["KY","Kentucky"],["LA","Louisiana"],["ME","Maine"],["MD","Maryland"],["MA","Massachusetts"],["MI","Michigan"],["MN","Minnesota"],["MS","Mississippi"],["MO","Missouri"],["MT","Montana"],["NE","Nebraska"],["NV","Nevada"],["NH","New Hampshire"],["NJ","New Jersey"],["NM","New Mexico"],["NY","New York"],["NC","North Carolina"],["ND","North Dakota"],["OH","Ohio"],["OK","Oklahoma"],["OR","Oregon"],["PA","Pennsylvania"],["RI","Rhode Island"],["SC","South Carolina"],["SD","South Dakota"],["TN","Tennessee"],["TX","Texas"],["UT","Utah"],["VT","Vermont"],["VA","Virginia"],["WA","Washington"],["WV","West Virginia"],["WI","Wisconsin"],["WY","Wyoming"]];
export function queryParams(s,b,offset=0){
  return new URLSearchParams({f:'json',where:s.where,geometry:JSON.stringify({xmin:b.west,ymin:b.south,xmax:b.east,ymax:b.north,spatialReference:{wkid:4326}}),geometryType:'esriGeometryEnvelope',inSR:'4326',outSR:'4326',spatialRel:'esriSpatialRelIntersects',outFields:s.fields,returnGeometry:'true',returnZ:'false',returnM:'false',orderByFields:'OBJECTID ASC',resultOffset:String(offset),resultRecordCount:'500'});
}
export function normalizePoint(s,f){
  const a=f.attributes||{},g=f.geometry||{},lon=g.x,lat=g.y;
  if(!Number.isFinite(lon)||!Number.isFinite(lat)||Math.abs(lon)>180||Math.abs(lat)>90||a[s.marker]==null||a[s.route]==null||a.OBJECTID==null)return null;
  const extra={};for(const key of s.fields.split(','))if(!['OBJECTID',s.marker,s.route].includes(key))extra[key]=a[key]??null;
  return {id:s.state+':'+a.OBJECTID,state:s.state,route:String(a[s.route]),marker:String(a[s.marker]),lon,lat,kind:s.kind,source:s.url,color:s.color,extra};
}
export function matches(p,q){
  return [p.route,p.marker,...Object.values(p.extra)].join(' ').toLowerCase().includes(q.trim().toLowerCase());
}
