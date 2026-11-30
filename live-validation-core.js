// Small spatially indexed samples instead of expensive statewide sorting.
export function sampleBounds(s,radius=.12){const [lat,lon]=s.center;return {south:lat-radius,north:lat+radius,west:lon-radius,east:lon+radius};}
export function sampleParams(s,b=null,limit=12){
 const where=s.route&&s.marker?s.where+' AND '+s.route+' IS NOT NULL AND '+s.marker+' IS NOT NULL':s.where;
 const p=new URLSearchParams({f:'json',where,outFields:s.fields,returnGeometry:s.attributeCoordinates?'false':'true',resultRecordCount:String(limit)});
 if(!s.attributeCoordinates){p.set('outSR','4326');p.set('returnZ','false');p.set('returnM','false');}
 if(b){if(s.attributeCoordinates){p.set('where',where+' AND Latitude >= '+b.south+' AND Latitude <= '+b.north+' AND Longitude >= '+b.west+' AND Longitude <= '+b.east);}else{p.set('geometry',JSON.stringify({xmin:b.west,ymin:b.south,xmax:b.east,ymax:b.north,spatialReference:{wkid:4326}}));p.set('geometryType','esriGeometryEnvelope');p.set('inSR','4326');p.set('spatialRel','esriSpatialRelIntersects');}}
 if(s.noPage)p.delete('resultRecordCount');return p;
}
export function summarize(results){const groups={state:{total:0,passed:0},federal:{total:0,passed:0},'agency-road':{total:0,passed:0},community:{total:0,passed:0}};for(const r of results){groups[r.type].total++;if(r.status==='sample-passed')groups[r.type].passed++;}return {groups,total:results.length,passed:results.filter(r=>r.status==='sample-passed').length};}
