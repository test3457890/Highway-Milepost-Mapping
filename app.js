import { sources, jurisdictions, queryParams, normalizePoint, normalizePoints, matches } from './data.js';

import { stateRegistry, federalSource, preferredFederalSource, dedicatedFederalStates, normalizeSegment, nationalUrl } from './national.js';

import {agencyRoadSource,normalizeAgencyRoad} from './agency-roads.js';
import {researchLeads} from './research.js';
import {referenceSource,resolveSource,viewportParams,pointRecords,loadCommunity} from './point-adapters.js';
import {routeQuery,shareText,nearestLoaded} from './search.js';

import {loadLeaflet} from './map-assets.js';
import {compareJurisdictionSources,buildOfflineSampleExport} from './source-comparison.js';

const $ = id => document.getElementById(id);
let map=null,markers=null,leafletPromise=null,viewRequest=0;
async function ensureRoadMap(){if(map)return true;if(!leafletPromise){leafletPromise=(async()=>{await loadLeaflet();const instance=L.map('map',{preferCanvas:true}).setView([39.3,-98.4],4);markers=L.layerGroup().addTo(instance);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).on('tileerror',()=>{$('mapConnection').textContent='Road tiles unavailable';}).addTo(instance);instance.on('movestart',()=>{lastAgencyLoad=0;$('refresh-status').textContent='Map moved; load the viewport to arm refresh.';revision++;controller?.abort();});instance.on('moveend',()=>{if(!$('map').hidden)status('Map moved. Use Load visible references to refresh.');});map=instance;return true;})().catch(()=>{leafletPromise=null;return false;});}return leafletPromise;}
function refreshOverview(){for(const el of document.querySelectorAll('[data-state]'))el.classList.toggle('is-selected',el.dataset.state===$('state').value);}
async function showRoadMap(move=true){const request=++viewRequest;if(!map)status('Loading detailed map assets…');const ok=await ensureRoadMap();if(request!==viewRequest)return false;if(!ok){status('Detailed map unavailable. National overview and offline viewer remain usable.');return false;}const hidden=$('map').hidden;$('overview').hidden=true;$('map').hidden=false;$('viewTitle').textContent='Detailed road map';$('mapConnection').textContent='OpenStreetMap / source data on request';$('mapNote').textContent='Zoom or pan, then load visible references. Records are not a verified sign inventory.';map.invalidateSize({pan:false});if(hidden&&move){const s=selected(),r=stateRegistry.find(x=>x.code===$('state').value);map.setView(s?.center??r.center,Math.max(s?.zoom??12,s?.minZoom??11),{animate:false});}return true;}
function showOverview(){lastAgencyLoad=0;$('refresh-status').textContent='National overview; refresh paused.';viewRequest++;revision++;controller?.abort();$('overview').hidden=false;$('map').hidden=true;$('viewTitle').textContent='United States / National overview';$('mapConnection').textContent='Local boundaries · '+records.length+' records retained';$('mapNote').textContent='Select a state to inspect its source. Open the detailed road map to load highway records. Shading indicates configuration, not verified sign coverage.';refreshOverview();status('National overview. Select a jurisdiction to inspect its source.');}
function refreshTable(shown){$('recordCount').textContent=shown.length+' records'+(shown.length>100?' / first 100 listed':'');const body=$('recordRows');body.replaceChildren();if(!shown.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=5;td.textContent='No live records loaded.';tr.append(td);body.append(tr);return;}for(const p of shown.slice(0,100)){const tr=document.createElement('tr');for(const value of [p.state,p.route,p.marker,p.supplemental?'Agency road':p.paths?'Federal range':p.community?'Community point':'Agency-source point']){const td=document.createElement('td');td.textContent=value;tr.append(td);}const td=document.createElement('td'),b=document.createElement('button');b.type='button';b.textContent='Open';b.onclick=()=>showDetail(p);td.append(b);tr.append(td);body.append(tr);}}

let records=[], controller=null, revision=0, selectedRecord=null, lastAgencyLoad=0;
const status = message => { $('status').textContent=message; };
const selected = () => $('mode').value==='federal' ? federalSource($('state').value,$('roadClass').value) : $('mode').value==='federal-state'?preferredFederalSource($('state').value,$('roadClass').value): $('mode').value==='agency-road'?agencyRoadSource($('state').value):referenceSource($('state').value);
for (const [code,name] of jurisdictions) {
  const opt=document.createElement('option'); opt.value=code;
  opt.textContent=name+(sources.some(s=>s.state===code)?' (agency-source configuration)':' (community only)');
  $('state').append(opt);
}
$('state').value='AZ';
function setSource(move=true) {
  lastAgencyLoad=0;$('refresh-status').textContent='Load the selected source to arm refresh.';
  viewRequest++;revision++; controller?.abort(); records=[]; selectedRecord=null; markers?.clearLayers(); $('filter').value=''; refreshTable([]);
  $('detail').textContent='Select a marker on the map.';
  const s=selected();
  const state=stateRegistry.find(x=>x.code===$('state').value);
  $('stateName').textContent=jurisdictions.find(x=>x[0]===state.code)[1]; refreshOverview();
  $('portal').href=state.portal; $('portal').textContent='State GIS catalog';
  const option=$('mode').querySelector('option[value="agency-road"]');option.disabled=!agencyRoadSource(state.code);if($('mode').value==='agency-road'&&option.disabled){$('mode').value='federal';return setSource(move);}
  const federalOption=$('mode').querySelector('option[value="federal-state"]');federalOption.disabled=!dedicatedFederalStates.includes(state.code);if($('mode').value==='federal-state'&&federalOption.disabled){$('mode').value='federal';return setSource(move);}
  $('roadClass').disabled=!['federal','federal-state'].includes($('mode').value);
  $('source').textContent=s ? s.authority+' · '+s.kind : 'State point adapter pending; switch to federal measured road segments.';
  $('sourceLink').textContent=s?(s.community?'Community tagging documentation':'Source metadata'):researchLeads[state.code]?'Research lead (not integrated)':'';
  if(s) $('sourceLink').href=s.url; else if(researchLeads[state.code]) $('sourceLink').href=researchLeads[state.code][0]; else $('sourceLink').removeAttribute('href');
  $('load').disabled=!s;
  renderSourceComparison(state.code);
  if(move&&map&&!$('map').hidden) map.setView(s?s.center:state.center,Math.max(s?.zoom??12,s?.minZoom??11),{animate:false});
  status(s?'Source selected. Open the road map or load visible references.':'State point coverage pending. Federal layer is configured for this jurisdiction.');
}
function renderSourceComparison(code){
  const box=$('sourceComparison'); if(!box) return;
  const info=compareJurisdictionSources(code);
  box.replaceChildren();
  for(const t of info.tiers){
    const p=document.createElement('p');
    const year=t.datasetYear?` (${t.datasetYear})`:'';
    const reviewed=t.metadataReviewed?`, reviewed ${t.metadataReviewed}`:'';
    p.textContent=`${t.referenceType}: ${t.authority}${year}${reviewed}. ${t.uncertaintyNote}`;
    box.append(p);
  }
}
if($('exportSample')) $('exportSample').addEventListener('click',()=>{
  const code=$('state').value;
  const payload=buildOfflineSampleExport(code);
  const blob=new Blob([JSON.stringify(payload,null,2)+'\n'],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;
  a.download=`highway-sample-${code.toLowerCase()}.json`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  status(`Synthetic offline sample exported for ${code} (not live records or navigation data).`);
});
function showDetail(p) {
  selectedRecord=p; if(document.documentElement.dataset.mode==='essential'){$('mode-select').value='professional';document.documentElement.dataset.mode='professional';}document.documentElement.dataset.inspector='visible';
  const box=$('detail');box.replaceChildren();
  for(const [label,value] of Object.entries({Jurisdiction:p.state,Route:p.route,Reference:p.marker,Type:p.kind,...(p.paths?{}:{Latitude:p.lat.toFixed(6),Longitude:p.lon.toFixed(6)}),...p.extra})){
    const row=document.createElement('p');row.textContent=label+': '+String(value??'Not provided');box.append(row);
  }
  const link=document.createElement('a');link.href=p.source;link.textContent='Source metadata';link.target='_blank';link.rel='noopener noreferrer';box.append(link);
  const btn=document.createElement('button');btn.type='button';btn.textContent='Copy reference information';btn.onclick=async()=>{try{await navigator.clipboard.writeText(shareText(p));status('Reference copied; not a verified user location.');}catch{status('Clipboard unavailable. Copy the displayed reference manually.');}};box.append(btn);
}
function draw(){
  markers?.clearLayers();
  const shown=records.filter(p=>matches(p,$('filter').value));refreshTable(shown);if(!markers)return shown.length;
  for(const p of shown){
    const layer=p.paths?L.polyline(p.paths,{color:p.color,weight:4,opacity:.85}):L.circleMarker([p.lat,p.lon],{radius:5,color:p.color,fillColor:p.color,fillOpacity:.82,weight:1});
    const label=document.createElement('span');label.textContent=p.route+' / '+p.marker;
    layer.bindTooltip(label).on('click',()=>showDetail(p)).addTo(markers);
  }
  return shown.length;
}
let resultNote='';
async function load(){
  let s=selected();if(!s||!await showRoadMap())return;
  if(map.getZoom()<s.minZoom){status('Zoom in to at least level '+s.minZoom+' before requesting '+s.name+' data.');return;}
  lastAgencyLoad=0;controller?.abort();controller=new AbortController();const signal=controller.signal;
  const run=++revision;records=[];markers?.clearLayers();refreshTable([]);$('detail').textContent='Select a marker on the map.';
  status('Requesting visible references from '+s.authority+'…');
  const bounds=map.getBounds(), b={west:bounds.getWest(),south:bounds.getSouth(),east:bounds.getEast(),north:bounds.getNorth()};let more=false;
  try{
    if(s.community){const result=await loadCommunity(s,b,signal);if(run!==revision)return;records=result.records;const n=draw();resultNote=' Community-contributed records, not a DOT inventory.'+(result.limited?' Results capped at 500.':'');status(n+' community milestones loaded.'+resultNote+(n?'':' No records returned does not establish absence of signs.'));return;}
    s=await resolveSource(s,signal);if(run!==revision)return;
    const found=new Map();
    for(let page=0;page<3;page++){
      const params=viewportParams(s,b,page*500);if(s.noPage){params.delete('orderByFields');params.delete('resultOffset');params.delete('resultRecordCount');}
      const response=await fetch(s.url+'/query?'+params,{signal:AbortSignal.any([signal,AbortSignal.timeout(25000)]),credentials:'omit',redirect:'error'});
      if(!response.ok)throw Error('HTTP '+response.status);
      const body=await response.json();
      if(body.error)throw Error(body.error.message||'Service returned an error');
      if(!Array.isArray(body.features))throw Error('Unexpected response');
      for(const f of body.features){const points=s.line?[s.supplemental?normalizeAgencyRoad(s,f):normalizeSegment(s,f)].filter(Boolean):pointRecords(s,f,b);for(const p of points)found.set(p.id,p);}
      more=body.exceededTransferLimit===true||body.features.length===500;
      if(s.noPage){more=true;break;}if(!more||body.features.length===0)break;
    }
    if(run!==revision)return;
    records=[...found.values()];const n=draw();lastAgencyLoad=Date.now();$('refresh-status').textContent='Agency response loaded '+new Date(lastAgencyLoad).toLocaleTimeString()+'.';
    resultNote=more?' Results may be truncated; zoom in for more complete coverage.':' Only the requested viewport is represented.';
    status(n+' references loaded.'+resultNote+(s.line?' Road geometry or measured ranges are not sign locations.':' Check the state source definition.'));
  }catch(err){if(run!==revision||signal.aborted)return;status('Source unavailable or query blocked: '+err.message+'. No markers loaded.');}
}
$('state').addEventListener('change',()=>setSource());
$('mode').addEventListener('change',()=>setSource());
$('roadClass').addEventListener('change',()=>setSource(false));
$('load').addEventListener('click',load);
$('national').addEventListener('click',showOverview);
$('street').addEventListener('click',async()=>{if(await showRoadMap())status('Road map open. Load visible references to query the selected agency.');});
$('filter').addEventListener('input',()=>status(draw()+' of '+records.length+' loaded references shown.'+resultNote));
setSource(false);
for(const el of document.querySelectorAll('[data-state]')){const choose=()=>{$('state').value=el.dataset.state;setSource(false);};el.addEventListener('click',choose);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose();}});}
$('routeSearch').addEventListener('submit',async e=>{
 e.preventDefault();const scope=$('searchScope').value==='all'?'ALL':$('state').value;const useDedicated=scope!=='ALL'&&$('mode').value==='federal-state';const searchSource=scope==='ALL'?null:useDedicated?preferredFederalSource(scope,'all'):federalSource(scope,'all');let q;try{q=routeQuery(scope,$('signing').value,$('routeNumber').value,$('milepoint').value,useDedicated);}catch(err){status(err.message);return;}if(!await showRoadMap(false))return;
 controller?.abort();controller=new AbortController();const signal=controller.signal;const run=++revision;records=[];markers?.clearLayers();refreshTable([]);$('detail').textContent='Select a result.';status('Searching national HPMS planning records…');
 try{const res=await fetch((searchSource?.url||nationalUrl)+'/query?'+q,{signal:AbortSignal.any([signal,AbortSignal.timeout(25000)]),credentials:'omit',redirect:'error'});if(!res.ok)throw Error('HTTP '+res.status);const body=await res.json();if(body.error||!Array.isArray(body.features))throw Error(body.error?.message||'Unexpected response');if(run!==revision)return;
 records=body.features.flatMap(f=>{const st=stateRegistry.find(s=>s.fips===f.attributes?.STATE_ID);const p=searchSource?normalizeSegment(searchSource,f):st?normalizeSegment(federalSource(st.code,'all'),f):null;return p?[p]:[];});$('filter').value='';const n=draw();resultNote=' Federal measured ranges, not sign locations.'+(body.exceededTransferLimit||body.features.length>=500?' Results limited to 500; narrow the search.':'');status(n+' road segments found.'+resultNote);
 if(records.length){const group=L.featureGroup(markers.getLayers());const bounds=group.getBounds();if(bounds.isValid())map.fitBounds(bounds,{maxZoom:13,animate:false});status(n+' road segments found.'+resultNote);}
 }catch(err){if(run===revision&&!signal.aborted)status('Search unavailable: '+err.message);}
});
$('nearby').addEventListener('click',()=>{
 if(!navigator.geolocation){status('Device location unavailable.');return;}
 if(!records.some(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon))){status('Load state point records first.');return;}
 const gpsRevision=revision;navigator.geolocation.getCurrentPosition(pos=>{if(gpsRevision!==revision)return;const p=nearestLoaded(records,pos.coords.latitude,pos.coords.longitude);if(!p){status('No loaded point records.');return;}showDetail(p.point);status('Nearest loaded point by straight-line distance: '+Math.round(p.meters)+' m; GPS accuracy '+Math.round(pos.coords.accuracy)+' m. Not route-matched or suitable for emergency navigation.');},err=>status('Location unavailable: '+err.message),{enableHighAccuracy:false,timeout:10000,maximumAge:0});
});

for(const el of document.querySelectorAll('[data-action]'))el.addEventListener('click',()=>{$(el.dataset.action).click();el.closest('details')?.removeAttribute('open');});
$('theme-select').addEventListener('change',()=>{document.documentElement.dataset.theme=$('theme-select').value;});
$('mode-select').addEventListener('change',()=>{document.documentElement.dataset.mode=$('mode-select').value;document.documentElement.dataset.inspector='visible';if(map&&!$('map').hidden)map.invalidateSize({pan:false});});
$('toggle-inspector').addEventListener('click',()=>{const root=document.documentElement;if(root.dataset.mode==='essential'){root.dataset.mode='professional';$('mode-select').value='professional';root.dataset.inspector='visible';}else root.dataset.inspector=root.dataset.inspector==='hidden'?'visible':'hidden';if(map&&!$('map').hidden)map.invalidateSize({pan:false});$('toggle-inspector').closest('details').removeAttribute('open');});
document.addEventListener('click',e=>{for(const m of document.querySelectorAll('.menu[open]'))if(!m.contains(e.target))m.removeAttribute('open');});document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const m of document.querySelectorAll('.menu[open]'))m.removeAttribute('open');});

$('auto-refresh').addEventListener('change',()=>{$('refresh-status').textContent=$('auto-refresh').checked?(lastAgencyLoad?'Auto refresh enabled for loaded agency viewport.':'Load agency data to arm refresh.'):'Automatic refresh disabled.';});
// Explicit opt-in, only a successfully loaded agency viewport, never community queries.
const refreshTimer=setInterval(()=>{if($('auto-refresh').checked&&lastAgencyLoad&&Date.now()-lastAgencyLoad>=900000&&document.visibilityState==='visible'&&!$('map').hidden&&selected()&&!selected().community){lastAgencyLoad=0;load();}},60000);
window.addEventListener('pagehide',()=>clearInterval(refreshTimer));
