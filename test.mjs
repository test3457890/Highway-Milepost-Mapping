import assert from 'node:assert/strict';
import {sources,jurisdictions,queryParams,normalizePoint,matches} from './data.js';
assert.equal(jurisdictions.length,51);
assert.equal(new Set(jurisdictions.map(x=>x[0])).size,51);
assert.equal(sources.length,48);
for(const s of sources){
 const p=normalizePoint(s,{attributes:{[s.oid||'OBJECTID']:1,[s.route]:'I-17',[s.marker]:0},geometry:{x:-112,y:34}});
 assert.equal(p.marker,'0');assert.equal(p.route,'I-17');assert.ok(matches(p,'i-17'));assert.ok(!matches(p,'US-99'));
 assert.equal(normalizePoint(s,{attributes:{[s.oid||'OBJECTID']:1},geometry:{x:-112,y:34}}),null);
 assert.equal(normalizePoint(s,{attributes:{[s.oid||'OBJECTID']:1,[s.route]:'I-17',[s.marker]:1},geometry:{x:999,y:34}}),null);
 const q=queryParams(s,{west:-113,south:33,east:-111,north:35},500);
 assert.equal(q.get('outSR'),'4326');assert.equal(q.get('resultOffset'),'500');assert.equal(q.get('where'),s.where);
}
console.log('Fixture tests passed for 48 agency-source configurations; no live service requests were made.');

import {stateRegistry,federalSource,normalizeSegment} from './national.js';
assert.equal(stateRegistry.length,51);assert.equal(new Set(stateRegistry.map(s=>s.fips)).size,51);
for(const s of stateRegistry){const f=federalSource(s.code);assert.ok(f.where.startsWith('STATE_ID = '+s.fips+' '));assert.ok(s.portal.startsWith('https://'));const record={attributes:{OBJECTID:1,STATE_ID:s.fips,ROUTE_ID:'test',BEGIN_POINT:0,END_POINT:1},geometry:{paths:[[[-100,40],[-100.1,40.1]]]}};const p=normalizeSegment(f,record);assert.equal(p.marker,'0 to 1');assert.deepEqual(p.paths[0][0],[40,-100]);assert.equal(normalizeSegment(f,{...record,attributes:{...record.attributes,STATE_ID:99}}),null);}
assert.throws(()=>federalSource('ZZ'));assert.throws(()=>federalSource('AZ','invalid'));console.log('51 federal configuration fixtures passed. No live service requests performed.');

import {routeQuery,shareText,nearestLoaded} from './search.js';
import {normalizePoints} from './data.js';
assert.equal(new Set(sources.map(s=>s.state)).size,sources.length);
assert.ok(routeQuery('ALL','2','17','270').get('where').includes('RouteNumber = 17'));
assert.ok(routeQuery('AZ','2','17','270').get('where').includes('STATE_ID = 4'));
assert.throws(()=>routeQuery('ALL','2','17 OR 1=1',''));assert.throws(()=>routeQuery('AZ','2','17','-1'));assert.throws(()=>routeQuery('AZ','5','17',''));
const oh=sources.find(s=>s.state==='OH');assert.equal(normalizePoints(oh,{attributes:{OBJECTID:1,NLF_ID:'IR',MILEPOST:0},geometry:{points:[[-81,40],[-82,41],[999,40]]}}).length,2);
const mockPoint={state:'AZ',route:'I-17',marker:'270',kind:'fixture',source:'https://example.test',lat:34,lon:-112};assert.ok(shareText(mockPoint).includes('not my verified location'));assert.equal(nearestLoaded([mockPoint],34,-112).meters,0);assert.equal(nearestLoaded([],34,-112),null);assert.equal(nearestLoaded([mockPoint],99,-112),null);
console.log('Route lookup, multi-point, and local comparison fixtures passed.');

import {referenceSource,pointSourceCount,communityQuery,normalizeCommunity,resolveInventoryMetadata,pointRecords,viewportParams} from './point-adapters.js';
assert.equal(pointSourceCount,51);for(const [code] of jurisdictions)assert.equal(referenceSource(code).state,code);
const bounds={south:38.8,west:-77.1,north:39,east:-76.9},cs=referenceSource('DC');assert.equal(cs.community,true);assert.ok(communityQuery('DC',bounds).includes('US-DC'));assert.throws(()=>communityQuery('AZ',bounds));assert.throws(()=>communityQuery('DC',{...bounds,north:45}));const node={type:'node',id:12,lat:38.9,lon:-77,tags:{highway:'milestone',distance:'2.4 mi',ref:'2.4'}};const cp=normalizeCommunity(cs,node,bounds);assert.equal(cp.marker,'2.4 mi');assert.equal(cp.community,true);assert.equal(cp.source,'https://www.openstreetmap.org/node/12');assert.equal(cp.route,'Route not established');assert.equal(normalizeCommunity(cs,{...node,lat:40},bounds),null);assert.equal(normalizeCommunity(cs,{...node,tags:{}},bounds),null);
const wi=referenceSource('WI'),item={title:'Mile Markers',type:'Feature Service',url:'https://services1.arcgis.com/Example/arcgis/rest/services/Mile_Markers/FeatureServer'};assert.ok(resolveInventoryMetadata(wi,item).endsWith('/0'));assert.throws(()=>resolveInventoryMetadata(wi,{...item,url:'https://example.test/a'}));assert.throws(()=>resolveInventoryMetadata(wi,item,{geometryType:'esriGeometryPolyline'}));const ws=resolveInventoryMetadata(wi,item,{geometryType:'esriGeometryPoint',capabilities:'Query',fields:[{name:'FID',type:'esriFieldTypeOID'},{name:'sign_rte'},{name:'mile_mrkr_dspl'}]});assert.equal(ws.oid,'FID');assert.equal(ws.marker,'mile_mrkr_dspl');assert.equal(ws.route,'sign_rte');
const ok=referenceSource('OK'),ob={west:-98,south:35,east:-97,north:36};assert.equal(viewportParams(ok,ob).get('returnGeometry'),'false');assert.ok(viewportParams(ok,ob).get('where').includes('Latitude >= 35'));assert.equal(pointRecords(ok,{attributes:{OBJECTID:1,NLF_ID:'I-44',MileMarker:2,Latitude:35.5,Longitude:-97.5}},ob).length,1);assert.equal(pointRecords(ok,{attributes:{OBJECTID:1,NLF_ID:'I-44',MileMarker:2,Latitude:0,Longitude:0}},ob).length,0);
console.log('51 jurisdiction point configurations; community, item resolver and turnpike coordinate fixtures passed.');

import {agencyRoadSources,agencyRoadSource,normalizeAgencyRoad} from './agency-roads.js';
assert.equal(agencyRoadSources.length,3);for(const s of agencyRoadSources){assert.equal(agencyRoadSource(s.state),s);const a={[s.oid]:1,[s.route]:'fixture'};if(s.begin){a[s.begin]=0;a[s.end]=1;}const p=normalizeAgencyRoad(s,{attributes:a,geometry:{paths:[[[-77,39],[-77.01,39.01]]]}});assert.equal(p.supplemental,true);assert.equal(p.marker,s.begin?'0 to 1':'No milepoint published');assert.equal(normalizeAgencyRoad(s,{attributes:a,geometry:{paths:[[[999,39],[-77,39]]]}}),null);}assert.equal(agencyRoadSource('AZ'),undefined);
assert.equal(pointRecords(sources.find(s=>s.state==='AZ'),{attributes:{OBJECTID:1,ROUTE:'I-17',MPnum:1},geometry:{x:-112,y:34}},{west:-110,east:-109,south:33,north:35}).length,0);

import {preferredFederalSource,dedicatedFederalStates} from './national.js';
assert.equal(dedicatedFederalStates.length,12);for(const code of dedicatedFederalStates){const s=preferredFederalSource(code,'all'),fips=stateRegistry.find(r=>r.code===code).fips;assert.equal(s.url,'https://geo.dot.gov/server/rest/services/Hosted/HPMS_FULL_'+code+'_2024/FeatureServer/0');assert.ok(s.where.includes('state_id = '+fips));assert.ok(s.fields.includes('begin_point'));assert.equal(s.oid,'objectid');const fixture={attributes:{objectid:1,state_id:fips,route_id:'fixture',begin_point:0,end_point:1,data_year:2024},geometry:{paths:[[[-100,40],[-100.1,40.1]]]}};const p=normalizeSegment(s,fixture);assert.equal(p.source,s.url);assert.equal(p.marker,'0 to 1');assert.equal(normalizeSegment(s,{...fixture,attributes:{...fixture.attributes,data_year:2023}}),null);assert.equal(normalizeSegment(s,{...fixture,attributes:{...fixture.attributes,state_id:99}}),null);assert.ok(routeQuery(code,'2','17','270',true).get('where').includes('routenumber = 17'));assert.equal(routeQuery(code,'2','17','270',true).get('orderByFields'),'objectid ASC');}assert.equal(preferredFederalSource('AZ').url,federalSource('AZ').url);console.log('State-specific federal source fixtures passed (not live data).');
