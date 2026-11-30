import {sources,jurisdictions,queryParams,normalizePoints} from './data.js';
import {stateRegistry} from './national.js';
export const communityJurisdictions=['DC','ME','MS'];
export const pointSourceCount=sources.length+communityJurisdictions.length;
export function referenceSource(code){
 const s=sources.find(x=>x.state===code);if(s)return s;if(!communityJurisdictions.includes(code))return undefined;
 return {state:code,name:jurisdictions.find(x=>x[0]===code)[1],authority:'OpenStreetMap contributors',kind:'Community-mapped highway milestones; not a state DOT inventory; coverage, route and units may be missing',url:'https://wiki.openstreetmap.org/wiki/Tag:highway%3Dmilestone',community:true,center:stateRegistry.find(x=>x.code===code).center,zoom:12,minZoom:11,color:'#7764a8'};
}
export function validBounds(b){return b&&[b.south,b.west,b.north,b.east].every(Number.isFinite)&&b.south>=-90&&b.north<=90&&b.west>=-180&&b.east<=180&&b.south<b.north&&b.west<b.east;}
export function communityQuery(code,b){
 if(!communityJurisdictions.includes(code)||!validBounds(b)||b.north-b.south>1||b.east-b.west>1)throw Error('Choose a community jurisdiction and zoom to a viewport no larger than one degree.');
 return '[out:json][timeout:20];area["ISO3166-2"="US-'+code+'"]->.region;node["highway"="milestone"](area.region)('+[b.south,b.west,b.north,b.east].map(v=>v.toFixed(6)).join(',')+');out body 501;';
}
export function normalizeCommunity(s,n,b){
 const t=n.tags||{};if(n.type!=='node'||!Number.isSafeInteger(n.id)||n.id<=0||t.highway!=='milestone'||!Number.isFinite(n.lat)||!Number.isFinite(n.lon)||n.lat<b.south||n.lat>b.north||n.lon<b.west||n.lon>b.east)return null;
 const marker=typeof t.distance==='string'&&t.distance.trim()?t.distance:typeof t.ref==='string'&&t.ref.trim()?t.ref:null;if(!marker)return null;
 return {id:s.state+':osm:'+n.id,state:s.state,route:typeof t['road:ref']==='string'?t['road:ref']:'Route not established',marker,lat:n.lat,lon:n.lon,kind:s.kind,source:'https://www.openstreetmap.org/node/'+n.id,color:s.color,community:true,extra:{'Original distance tag':t.distance??null,'Original ref tag':t.ref??null,'Units':t['distance:unit']??'Not established; original tag preserved','Publisher':'OpenStreetMap contributors (ODbL)','OSM node ID':n.id}};
}
export async function readJSON(url,signal,fetcher=fetch){
 const r=await fetcher(url,{signal:signal?AbortSignal.any([signal,AbortSignal.timeout(25000)]):AbortSignal.timeout(25000),credentials:'omit',redirect:'error'});if(!r.ok)throw Error('HTTP '+r.status);const j=await r.json();if(j.error||j.remark)throw Error(j.error?.message||j.remark||'Data service error');return j;
}
export function resolveInventoryMetadata(s,item,meta){
 if(!item||item.type!=='Feature Service'||!/^Mile[ _-]?Markers?$/i.test(String(item.title||'').trim())||(item.id&&item.id!==s.itemId))throw Error('Unexpected inventory item: '+String(item?.type||'unknown').slice(0,80)+' / '+String(item?.title||'unknown').slice(0,100));
 const raw=String(item.url||'').replace(/\/$/,'');if(!/^https:\/\/services\d*\.arcgis\.com\/[A-Za-z0-9]+\/arcgis\/rest\/services\/[A-Za-z0-9_-]+\/FeatureServer(?:\/0)?$/i.test(raw))throw Error('Unexpected inventory service URL');
 const url=raw.endsWith('/0')?raw:raw+'/0';if(!meta)return url;
 if(meta.geometryType!=='esriGeometryPoint'||!String(meta.capabilities||'').toLowerCase().includes('query'))throw Error('Inventory is not a queryable point layer');
 const fs=meta.fields||[],find=n=>fs.find(f=>f.name.toLowerCase()===n.toLowerCase())?.name,route=find(s.route),marker=find(s.marker),oid=fs.find(f=>f.type==='esriFieldTypeOID')?.name;
 if(!route||!marker||!oid)throw Error('Inventory fields differ from documented names; review required');
 return {...s,url,route,marker,oid,fields:[...new Set([oid,route,marker,...['SIGN_CNTY','SIGN_TRVL_DRCTN','SIGN_RGN'].map(find).filter(Boolean)])].join(',')};
}
export async function resolveSource(s,signal,fetcher=fetch){
 if(!s.itemId)return s;const item=await readJSON('https://www.arcgis.com/sharing/rest/content/items/'+s.itemId+'?f=json',signal,fetcher);const url=resolveInventoryMetadata(s,item);return resolveInventoryMetadata(s,item,await readJSON(url+'?f=json',signal,fetcher));
}
export function viewportParams(s,b,offset=0){
 if(!s.attributeCoordinates)return queryParams(s,b,offset);if(!validBounds(b))throw Error('Invalid viewport');
 return new URLSearchParams({f:'json',where:s.where+' AND '+(s.state==='MD'?'LATITUDE':'Latitude')+' >= '+b.south+' AND '+(s.state==='MD'?'LATITUDE':'Latitude')+' <= '+b.north+' AND '+(s.state==='MD'?'LONGITUDE':'Longitude')+' >= '+b.west+' AND '+(s.state==='MD'?'LONGITUDE':'Longitude')+' <= '+b.east,outFields:s.fields,returnGeometry:'false',orderByFields:(s.oid||'OBJECTID')+' ASC',resultOffset:String(offset),resultRecordCount:'500'});
}
export function pointRecords(s,f,b){
 if(s.attributeCoordinates){const a=f.attributes||{},lat=a.LATITUDE??a.Latitude,lon=a.LONGITUDE??a.Longitude;if(!Number.isFinite(lat)||!Number.isFinite(lon)||lat<(s.coordinateBounds?.south??33)||lat>(s.coordinateBounds?.north??37.1)||lon<(s.coordinateBounds?.west??-104)||lon>(s.coordinateBounds?.east??-94)||(b&&(lat<b.south||lat>b.north||lon<b.west||lon>b.east)))return [];f={...f,geometry:{x:lon,y:lat}};}
 return normalizePoints(s,f).filter(p=>!b||(p.lat>=b.south&&p.lat<=b.north&&p.lon>=b.west&&p.lon<=b.east));
}
export async function loadCommunity(s,b,signal,fetcher=fetch){
 const headers={'Accept':'application/json'};if(typeof process!=='undefined'&&process.versions?.node)headers['User-Agent']='HighwayMilepostMapping/0.7 (https://github.com/test3457890/Highway-Milepost-Mapping)';const identifiedFetch=(url,opts)=>fetcher(url,{...opts,headers});
 const j=await readJSON('https://overpass-api.de/api/interpreter?'+new URLSearchParams({data:communityQuery(s.state,b)}),signal,identifiedFetch);if(!Array.isArray(j.elements))throw Error('Unexpected community response');const found=new Map();for(const n of j.elements.slice(0,500)){const p=normalizeCommunity(s,n,b);if(p)found.set(p.id,p);}return {records:[...found.values()],limited:j.elements.length>500};
}
