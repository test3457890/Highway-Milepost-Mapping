import {sources} from './data.js';
import {stateRegistry,federalSource,preferredFederalSource,dedicatedFederalStates,normalizeSegment} from './national.js';
import {resolveSource,pointRecords,loadCommunity,referenceSource,communityJurisdictions} from './point-adapters.js';
import {agencyRoadSources,normalizeAgencyRoad} from './agency-roads.js';
import {sampleBounds,sampleParams,summarize} from './live-validation-core.js';
import {writeFile} from 'node:fs/promises';
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const read=async(url,timeout=25000)=>{const res=await fetch(url,{signal:AbortSignal.timeout(timeout),redirect:'error',headers:{Accept:'application/json','User-Agent':'HighwayMilepostMapping/0.7 (https://github.com/test3457890/Highway-Milepost-Mapping)'}});if(!res.ok)throw Error('HTTP '+res.status);const j=await res.json();if(j.error)throw Error([j.error.message,...(j.error.details||[])].join(' ').slice(0,400));return j;};
const targeted=process.argv.includes('--federal-targeted');
const allJobs=[...agencyRoadSources.map(s=>({s,type:'agency-road'})),...sources.map(s=>({s,type:'state'})),...stateRegistry.map(r=>({s:targeted?preferredFederalSource(r.code,'all'):federalSource(r.code,'all'),type:'federal'}))];const jobs=targeted?allJobs.filter(j=>j.type==='federal'&&dedicatedFederalStates.includes(j.s.state)):allJobs,metadata=new Map(),results=[];
for(const {s:config,type} of jobs){
 let s=config,result={state:s.state,type,source:s.url,status:'failed',attempts:[]};
 try{
  s=await resolveSource(s,AbortSignal.timeout(25000));result.source=s.url;
  let meta=metadata.get(s.url);if(!meta){meta=await read(s.url+'?f=json');metadata.set(s.url,meta);}
  const fields=new Set((meta.fields||[]).map(f=>f.name.toLowerCase())),missing=s.fields.split(',').filter(f=>!fields.has(f.toLowerCase()));
  if(missing.length)throw Error('Missing fields '+missing.join(','));
  if(!String(meta.capabilities||'').toLowerCase().includes('query'))throw Error('Query capability not advertised');
  const geometry=s.line?'esriGeometryPolyline':s.geometry==='multipoint'?'esriGeometryMultipoint':'esriGeometryPoint';
  if(meta.geometryType!==geometry)throw Error('Unexpected geometry '+meta.geometryType);
  for(const b of [sampleBounds(s),sampleBounds(s,.35),null]){
   try{
    const q=sampleParams(s,b,12);const url=s.url+'/query?'+q;
    const body=await read(url,b?25000:40000);
    if(!Array.isArray(body.features))throw Error('Missing feature array');
    if(!s.attributeCoordinates&&body.spatialReference&&![4326].includes(body.spatialReference.latestWkid??body.spatialReference.wkid))throw Error('Response coordinate system is not WGS84');
    const valid=body.features.flatMap(f=>s.line?[s.supplemental?normalizeAgencyRoad(s,f):normalizeSegment(s,f)].filter(Boolean):pointRecords(s,f,b??undefined));
    result.attempts.push({bounds:b,sampleCount:body.features.length,validCount:valid.length,query:url});
    result.status=valid.length?'sample-passed':'no-valid-sample';result.sampleCount=body.features.length;result.validCount=valid.length;
    if(valid.length){result.evidence=valid.slice(0,2).map(p=>({id:p.id,route:p.route,marker:p.marker,coordinate:p.paths?p.paths[0][0].slice().reverse():[p.lon,p.lat],source:p.source}));delete result.error;break;}
   }catch(e){result.attempts.push({bounds:b,error:e.message});result.error=e.message;if(/HTTP (401|403|406|429)/.test(e.message))break;}
   await delay(1000);
  }
 }catch(e){result.error=e.message;}
 result.checkedAt=new Date().toISOString();results.push(result);console.log(result.state,result.type,result.status,result.error||'');await delay(300);
}
// Small, identified Overpass queries only. Do not bypass rejection/rate limiting.
let refused=false;
for(const code of targeted?[]:communityJurisdictions){
 const s=referenceSource(code),b=sampleBounds(s,.4),result={state:code,type:'community',source:s.url,checkedAt:new Date().toISOString(),status:'failed'};
 try{if(refused)throw Error('Skipped after provider refused earlier request; no bypass attempted');const q=await loadCommunity(s,b,AbortSignal.timeout(25000));result.status=q.records.length?'sample-passed':'no-valid-sample';result.validCount=q.records.length;result.bounds=b;result.evidence=q.records.slice(0,2).map(p=>({id:p.id,route:p.route,marker:p.marker,coordinate:[p.lon,p.lat],source:p.source}));}
 catch(e){result.error=e.message;if(/HTTP (401|403|406|429)/.test(e.message))refused=true;}results.push(result);console.log(code,result.type,result.status,result.error||'');await delay(1500);
}
const summary=summarize(results);await writeFile(targeted?'federal-targeted-validation.json':'live-validation.json',JSON.stringify({checkedAt:new Date().toISOString(),summary,scope:'Live sample evidence only; not complete coverage or field verified coordinates',results},null,2)+'\n');console.log('RESULT_SUMMARY '+JSON.stringify(summary));if(summary.passed!==summary.total)process.exitCode=1;
