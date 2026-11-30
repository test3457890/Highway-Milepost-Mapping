import { federalSource, preferredFederalSource, stateRegistry } from './national.js';
export function routeQuery(state,signing,route,mile,useDedicated=false){
  if(!['2','3','4'].includes(String(signing)))throw Error('Select a supported route signing system');
  if(!/^\d{1,5}$/.test(String(route))||Number(route)<1)throw Error('Enter a numeric route number');
  if(mile!==''&&(!/^\d{1,5}(\.\d{1,3})?$/.test(String(mile))||!Number.isFinite(Number(mile))))throw Error('Enter a nonnegative milepoint (up to three decimals)');
  const s=state==='ALL'?federalSource('AZ','all'):useDedicated?preferredFederalSource(state,'all'):federalSource(state,'all');
  const conditions=[state==='ALL'?'STATE_ID IN ('+stateRegistry.map(r=>r.fips).join(',')+')':s.where,'RouteSigning = '+Number(signing),'RouteNumber = '+Number(route),'BEGIN_POINT IS NOT NULL','END_POINT IS NOT NULL'];
  if(mile!==''){const m=Number(mile);conditions.push('((BEGIN_POINT <= '+m+' AND END_POINT >= '+m+') OR (END_POINT <= '+m+' AND BEGIN_POINT >= '+m+'))');}
  return new URLSearchParams({f:'json',where:s.dedicated?conditions.join(' AND ').replace(/\b(RouteSigning|RouteNumber|BEGIN_POINT|END_POINT)\b/g,k=>k.toLowerCase()):conditions.join(' AND '),outFields:s.fields,returnGeometry:'true',outSR:'4326',returnZ:'false',returnM:'false',orderByFields:(s.oid||'OBJECTID')+' ASC',resultRecordCount:'500'});
}
export function shareText(p){
  if(!p||!p.route||!p.source)throw Error('Select a reference');
  const coords=Number.isFinite(p.lat)&&Number.isFinite(p.lon)?'\nMapped reference coordinates: '+p.lat.toFixed(6)+', '+p.lon.toFixed(6):'';
  return 'Highway reference (informational; not my verified location)\n'+p.state+' | '+p.route+' | '+p.marker+'\n'+p.kind+coords+'\nSource: '+p.source+'\nConfirm current location separately.';
}
export function nearestLoaded(records,lat,lon){
 if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return null;
 const rad=x=>x*Math.PI/180;
 let best=null;for(const p of records){if(!Number.isFinite(p.lat)||!Number.isFinite(p.lon))continue;const a=Math.sin(rad(p.lat-lat)/2)**2+Math.cos(rad(lat))*Math.cos(rad(p.lat))*Math.sin(rad(p.lon-lon)/2)**2;const meters=6371000*2*Math.asin(Math.sqrt(Math.min(1,Math.max(0,a))));if(!best||meters<best.meters)best={point:p,meters};}return best;
}
