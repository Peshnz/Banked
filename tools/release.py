"""Stamp a new version into index.html, sw.js and version.json.
Run before every push:  python3 tools/release.py
Open apps see the new version.json, then reload (or show 'tap to refresh' mid-workout)."""
import re, json, datetime, pathlib
root=pathlib.Path(__file__).resolve().parent.parent
v=datetime.datetime.now(datetime.timezone.utc).strftime('%Y.%m.%d.%H%M%S')
for f in ['index.html','sw.js']:
    p=root/f; t=p.read_text(encoding='utf-8')
    t2,n=re.subn(r"(APP_VERSION=')[^']*(')",r"\g<1>"+v+r"\g<2>",t)
    assert n>=1, f'no APP_VERSION in {f}'
    p.write_text(t2,encoding='utf-8')
(root/'version.json').write_text(json.dumps({'v':v})+'\n')
print('version',v)
