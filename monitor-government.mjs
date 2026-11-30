import {createHash} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import {sources} from './data.js';
import {agencyRoadSources} from './agency-roads.js';
import {nationalUrl,federalSource,preferredFederalSource,dedicatedFederalStates} from './national.js';
import {resolveSource,readJSON} from './point-adapters.js';
const file='docs/government-dataset-status.json';
const previous=await readFile(file,'utf8').then(JSON.parse).catch(()=>({sources:[]}));
const configs=[...dedicatedFederalStates.map(code=>({...preferredFederalSource(code,'all'),type:'federal-state'})),...sources.map(s=>({...s,type:'point'})),...agencyRoadSources.map(s=>({...s,type:'road'})),{...federalSource('AZ','all'),state:'US',authority:'FHWA / BTS',url:nationalUrl,type:'federal',line:true}];
const checkedAt=new Date().toISOString(),results=[];
for(const s of configs){
 const key=s.state+':'+s.type,old=previous.sources.find(x=>x.key===key);
 let result={key,state:s.state,type:s.type,publisher:s.authority,configuredSource:s.url,checkedAt,status:'unavailable',lastSuccessfulCheck:old?.lastSuccessfulCheck??null,lastKnown:old?.lastKnown??null,reviewPending:!!old?.reviewPending};
 try{
  const resolved=await resolveSource(s,AbortSignal.timeout(25000));
  const m=await readJSON(resolved.url+'?f=json',AbortSignal.timeout(25000));
  if(!Array.isArray(m.fields)||!String(m.capabilities||'').toLowerCase().includes('query'))throw Error('No queryable layer schema');
  const fields=m.fields.map(f=>[String(f.name),String(f.type)]).sort((a,b)=>a[0].localeCompare(b[0]));
  const required=(resolved.fields||'').split(',').filter(Boolean),names=new Set(fields.map(x=>x[0].toLowerCase()));
  const missing=required.filter(n=>!names.has(n.toLowerCase()));
  const expected=resolved.line?'esriGeometryPolyline':resolved.geometry==='multipoint'?'esriGeometryMultipoint':'esriGeometryPoint';
  const edit=m.editingInfo?.lastEditDate??m.editingInfo?.dataLastEditDate??null;
  const snapshot={endpoint:resolved.url,layerName:String(m.name||'').slice(0,200),geometryType:m.geometryType??null,fieldHash:createHash('sha256').update(JSON.stringify(fields)).digest('hex'),providerEditDate:Number.isFinite(edit)?new Date(edit).toISOString():null};
  const schemaChanged=old?.lastKnown&&(old.lastKnown.fieldHash!==snapshot.fieldHash||old.lastKnown.geometryType!==snapshot.geometryType||old.lastKnown.endpoint!==snapshot.endpoint);
  const providerChanged=!!(old?.lastKnown?.providerEditDate&&snapshot.providerEditDate&&old.lastKnown.providerEditDate!==snapshot.providerEditDate);
  const reviewPending=!!(old?.reviewPending||missing.length||m.geometryType!==expected||schemaChanged);
  result={...result,reviewPending,status:reviewPending?'review-required':'metadata-reachable',lastSuccessfulCheck:checkedAt,lastKnown:snapshot,missingFields:missing,providerEditDateChanged:providerChanged,metadataChanged:!!schemaChanged,reason:missing.length?'Required fields missing':m.geometryType!==expected?'Geometry differs from expected':schemaChanged?'Schema or endpoint changed; review adapter':reviewPending?'Prior review remains unresolved':null};
 }catch(e){result.reason=String(e.message||e).slice(0,250);}
 results.push(result);console.log(key,result.status,result.reason||'');
 await new Promise(r=>setTimeout(r,500));
}
await writeFile(file,JSON.stringify({checkedAt,scope:'Government metadata only; not sign validation, not an offline dataset, no automatic schema changes',sources:results},null,2)+'\n');
if(results.some(r=>r.status!=='metadata-reachable'))process.exitCode=1;
