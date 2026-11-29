import assert from 'node:assert/strict';
import {sources,jurisdictions,queryParams,normalizePoint,matches} from './data.js';
assert.equal(jurisdictions.length,51);
assert.equal(new Set(jurisdictions.map(x=>x[0])).size,51);
assert.equal(sources.length,4);
for(const s of sources){
 const p=normalizePoint(s,{attributes:{OBJECTID:1,[s.route]:'I-17',[s.marker]:0},geometry:{x:-112,y:34}});
 assert.equal(p.marker,'0');assert.equal(p.route,'I-17');assert.ok(matches(p,'i-17'));assert.ok(!matches(p,'US-99'));
 assert.equal(normalizePoint(s,{attributes:{OBJECTID:1},geometry:{x:-112,y:34}}),null);
 assert.equal(normalizePoint(s,{attributes:{OBJECTID:1,[s.route]:'I-17',[s.marker]:1},geometry:{x:999,y:34}}),null);
 const q=queryParams(s,{west:-113,south:33,east:-111,north:35},500);
 assert.equal(q.get('outSR'),'4326');assert.equal(q.get('resultOffset'),'500');assert.equal(q.get('where'),s.where);
}
console.log('Fixture tests passed for four adapters; no live service requests were made.');
