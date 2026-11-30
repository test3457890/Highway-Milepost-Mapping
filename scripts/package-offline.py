"""Create a reproducible offline boundary-viewer ZIP. No government or OSM road records or tiles are fetched."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import hashlib, json
root=Path(__file__).resolve().parents[1]
out=root/"dist";out.mkdir(exist_ok=True)
files=["offline.html","docs/map-design.md","docs/release-readiness.md","docs/national-source-registry.md"]
manifest={"type":"offline boundary viewer, not a road tile or milepost inventory","files":{p:hashlib.sha256((root/p).read_bytes()).hexdigest() for p in files}}
target=out/"highway-milepost-offline-preview.zip"
with ZipFile(target,"w",compression=ZIP_DEFLATED) as z:
    for p in files:
        info=ZipInfo(p,date_time=(2026,1,1,0,0,0));info.compress_type=ZIP_DEFLATED
        z.writestr(info,(root/p).read_bytes())
    info=ZipInfo("manifest.json",date_time=(2026,1,1,0,0,0));info.compress_type=ZIP_DEFLATED
    z.writestr(info,json.dumps(manifest,indent=2)+"\n")
with ZipFile(target) as z:
    assert z.testzip() is None
    for p,h in manifest["files"].items(): assert hashlib.sha256(z.read(p)).hexdigest()==h
(out/"SHA256SUMS").write_text(hashlib.sha256(target.read_bytes()).hexdigest()+"  "+target.name+"\n")
print(target)
