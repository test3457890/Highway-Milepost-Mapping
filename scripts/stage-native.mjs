import {mkdir,rm,readFile,writeFile,copyFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve,dirname} from 'node:path';
const dir=resolve('dist-native');
const files=['index.html','offline.html','navigation.html','style.css','app.js','data.js','national.js','agency-roads.js','research.js','point-adapters.js','search.js','routing.js','route-progress.js','navigation.js','map-assets.js','README.md','docs/national-source-registry.md','docs/map-design.md','docs/platforms-and-routing.md','docs/release-readiness.md','docs/government-dataset-status.json','docs/live-validation-results.md'];
await rm(dir,{recursive:true,force:true});await mkdir(dir,{recursive:true});
for(const f of files){const dst=resolve(dir,f);await mkdir(dirname(dst),{recursive:true});if(f.endsWith('.html')){const html=await readFile(f,'utf8');await writeFile(dst,html.replace('<html lang="en"','<html data-packaged="true" lang="en"'));}else await copyFile(f,dst);}
const vendor=resolve(dir,'vendor/leaflet');await mkdir(vendor,{recursive:true});
const assets={'leaflet.js':'20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=','leaflet.css':'p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY='};
for(const [name,expected] of Object.entries(assets)){const r=await fetch('https://unpkg.com/leaflet@1.9.4/dist/'+name,{signal:AbortSignal.timeout(30000),redirect:'error'});if(!r.ok)throw Error('Leaflet asset HTTP '+r.status);const b=Buffer.from(await r.arrayBuffer());if(createHash('sha256').update(b).digest('base64')!==expected)throw Error('Asset integrity failure: '+name);await writeFile(resolve(vendor,name),b);}
await copyFile('docs/leaflet-LICENSE.txt',resolve(vendor,'LICENSE.txt'));
console.log('Native assets staged from allowlisted files; Leaflet SRI verified.');
