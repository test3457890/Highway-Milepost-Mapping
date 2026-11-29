import { sources, jurisdictions, queryParams, normalizePoint, matches } from './data.js';

import { stateRegistry, federalSource, normalizeSegment, nationalUrl } from './national.js';

const $ = id => document.getElementById(id);
const map = L.map('map', {preferCanvas:true}).setView([39.3,-98.4],4);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
const markers = L.layerGroup().addTo(map);
let records=[], controller=null, revision=0;
const status = message => { $('status').textContent=message; };
const selected = () => $('mode').value==='federal' ? federalSource($('state').value,$('roadClass').value) : sources.find(s=>s.state===$('state').value);
for (const [code,name] of jurisdictions) {
  const opt=document.createElement('option'); opt.value=code;
  opt.textContent=name+(sources.some(s=>s.state===code)?' (state points available)':'');
  $('state').append(opt);
}
$('state').value='AZ';
function setSource(move=true) {
  revision++; controller?.abort(); records=[]; markers.clearLayers(); $('filter').value='';
  $('detail').textContent='Select a marker on the map.';
  const s=selected();
  const state=stateRegistry.find(x=>x.code===$('state').value);
  $('portal').href=state.portal; $('portal').textContent='State GIS catalog';
  $('roadClass').disabled=$('mode').value!=='federal';
  $('source').textContent=s ? s.authority+' · '+s.kind : 'State point adapter pending; switch to federal measured road segments.';
  $('sourceLink').textContent=s?'Official source metadata':'';
  if(s) $('sourceLink').href=s.url; else $('sourceLink').removeAttribute('href');
  $('load').disabled=!s;
  if(move) map.setView(s?s.center:state.center,s?s.zoom:12);
  status(s?'Zoom to an area of interest, then load visible references.':'State point coverage pending. Federal layer is configured for this jurisdiction.');
}
function showDetail(p) {
  const box=$('detail');box.replaceChildren();
  for(const [label,value] of Object.entries({Jurisdiction:p.state,Route:p.route,Reference:p.marker,Type:p.kind,...(p.paths?{}:{Latitude:p.lat.toFixed(6),Longitude:p.lon.toFixed(6)}),...p.extra})){
    const row=document.createElement('p');row.textContent=label+': '+String(value??'Not provided');box.append(row);
  }
  const link=document.createElement('a');link.href=p.source;link.textContent='Source metadata';link.target='_blank';link.rel='noopener noreferrer';box.append(link);
}
function draw(){
  markers.clearLayers();
  const shown=records.filter(p=>matches(p,$('filter').value));
  for(const p of shown){
    const layer=p.paths?L.polyline(p.paths,{color:p.color,weight:4,opacity:.85}):L.circleMarker([p.lat,p.lon],{radius:5,color:p.color,fillColor:p.color,fillOpacity:.82,weight:1});
    const label=document.createElement('span');label.textContent=p.route+' / '+p.marker;
    layer.bindTooltip(label).on('click',()=>showDetail(p)).addTo(markers);
  }
  return shown.length;
}
let resultNote='';
async function load(){
  const s=selected();if(!s)return;
  if(map.getZoom()<s.minZoom){status('Zoom in to at least level '+s.minZoom+' before requesting '+s.name+' data.');return;}
  controller?.abort();controller=new AbortController();const signal=controller.signal;
  const run=++revision;records=[];markers.clearLayers();$('detail').textContent='Select a marker on the map.';
  status('Requesting visible references from '+s.authority+'…');
  const bounds=map.getBounds();let more=false;
  try{
    const found=new Map();
    for(let page=0;page<3;page++){
      const params=queryParams(s,{west:bounds.getWest(),south:bounds.getSouth(),east:bounds.getEast(),north:bounds.getNorth()},page*500);
      const response=await fetch(s.url+'/query?'+params,{signal,credentials:'omit'});
      if(!response.ok)throw Error('HTTP '+response.status);
      const body=await response.json();
      if(body.error)throw Error(body.error.message||'Service returned an error');
      if(!Array.isArray(body.features))throw Error('Unexpected response');
      for(const f of body.features){const p=s.line?normalizeSegment(s,f):normalizePoint(s,f);if(p)found.set(p.id,p);}
      more=body.exceededTransferLimit===true||body.features.length===500;
      if(!more||body.features.length===0)break;
    }
    if(run!==revision)return;
    records=[...found.values()];const n=draw();
    resultNote=more?' Results may be truncated; zoom in for more complete coverage.':' Only the requested viewport is represented.';
    status(n+' references loaded.'+resultNote+' Federal ranges are not sign locations.');
  }catch(err){if(run!==revision||signal.aborted)return;status('Source unavailable or query blocked: '+err.message+'. No markers loaded.');}
}
$('state').addEventListener('change',()=>setSource());
$('mode').addEventListener('change',()=>setSource());
$('roadClass').addEventListener('change',()=>setSource(false));
$('load').addEventListener('click',load);
$('national').addEventListener('click',()=>{revision++;controller?.abort();records=[];markers.clearLayers();$('detail').textContent='Select a marker on the map.';map.setView([39.3,-98.4],4);status('National basemap. Select any jurisdiction and zoom in to load its references.');});
$('filter').addEventListener('input',()=>status(draw()+' of '+records.length+' loaded references shown.'+resultNote));
map.on('movestart',()=>{revision++;controller?.abort();});
map.on('moveend',()=>{status('Map moved. Existing markers represent the last loaded area. Use Load visible area to refresh.');});
setSource();
