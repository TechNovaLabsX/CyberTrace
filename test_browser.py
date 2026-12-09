from pathlib import Path
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect
app_root=Path(__file__).resolve().parent
chromium=os.environ.get('CHROMIUM_PATH')
types={'index.html':'text/html','style.css':'text/css','script.js':'text/javascript'}
import json
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=chromium,headless=True)
 for name in ['CyberTrace']:
  for width in [390,1280]:
   p=b.new_page(viewport={'width':width,'height':840});errors=[];extraneous=[]
   p.on('pageerror',lambda e:errors.append(str(e)))
   def route(r):
    u=urlsplit(r.request.url); filename=u.path.strip('/') or 'index.html'
    if u.hostname!='localhost' or filename not in types:
     extraneous.append(r.request.url);return r.abort()
    r.fulfill(status=200,content_type=types[filename]+'; charset=utf-8',body=(app_root/filename).read_bytes())
   p.route('**/*',route)
   p.goto('http://localhost:8014/')
   assert p.evaluate('document.documentElement.scrollWidth===innerWidth')
   if name=='CyberTrace':
    p.get_by_role('button',name='Load fictional example').click()
    expect(p.locator('#result')).to_contain_text('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')
    with p.expect_download() as d:p.get_by_role('button',name='Download journal').click()
    j=json.loads(d.value.path().read_text())
    assert j['records'][0]['filename'] is None and j['records'][0]['size']==3
   assert not errors and not extraneous,(errors,extraneous)
   print(name,width,'passed',flush=True);p.close()
 b.close()
