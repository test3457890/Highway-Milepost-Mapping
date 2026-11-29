import assert from 'node:assert/strict';
import {sources,jurisdictions,queryParams,normalizePoint,matches} from './data.js';
assert.equal(jurisdictions.length,51);
assert.equal(new Set(jurisdictions.map(x=>x[0])).size,51);
assert.equal(sources.length,6);
for(const s of sources){
 const p=normalizePoint(s,{attributes:{OBJECTID:1,[s.route]:'I-17',[s.marker]:0},geometry:{x:-112,y:34}});
 assert.equal(p.marker,'0');assert.equal(p.route,'I-17');assert.ok(matches(p,'i-17'));assert.ok(!matches(p,'US-99'));
 assert.equal(normalizePoint(s,{attributes:{OBJECTID:1},geometry:{x:-112,y:34}}),null);
 assert.equal(normalizePoint(s,{attributes:{OBJECTID:1,[s.route]:'I-17',[s.marker]:1},geometry:{x:999,y:34}}),null);
 const q=queryParams(s,{west:-113,south:33,east:-111,north:35},500);
 assert.equal(q.get('outSR'),'4326');assert.equal(q.get('resultOffset'),'500');assert.equal(q.get('where'),s.where);
}
console.log('Fixture tests passed for six adapters; no live service requests were made.');

import {stateRegistry,federalSource,normalizeSegment} from './national.js';
assert.equal(stateRegistry.length,51);assert.equal(new Set(stateRegistry.map(s=>s.fips)).size,51);
for(const s of stateRegistry){const f=federalSource(s.code);assert.ok(f.where.startsWith('STATE_ID = '+s.fips+' '));assert.ok(s.portal.startsWith('https://'));const record={attributes:{OBJECTID:1,STATE_ID:s.fips,ROUTE_ID:'test',BEGIN_POINT:0,END_POINT:1},geometry:{paths:[[[-100,40],[-100.1,40.1]]]}};const p=normalizeSegment(f,record);assert.equal(p.marker,'0 to 1');assert.deepEqual(p.paths[0][0],[40,-100]);assert.equal(normalizeSegment(f,{...record,attributes:{...record.attributes,STATE_ID:99}}),null);}
assert.throws(()=>federalSource('ZZ'));assert.throws(()=>federalSource('AZ','invalid'));console.log('51 federal configuration fixtures passed. No live service requests performed.');
