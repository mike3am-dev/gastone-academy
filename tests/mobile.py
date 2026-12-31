"""Run with Playwright for Python. Launch from project root, no network APIs."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import tempfile, http.server, threading, json, os, sys
os.chdir(Path(__file__).resolve().parents[1])
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=srv.serve_forever,daemon=True).start()
base='http://127.0.0.1:'+str(srv.server_port)+'/'
with sync_playwright() as pw, tempfile.TemporaryDirectory() as output:
    engine=sys.argv[1] if len(sys.argv)>1 else 'webkit'
    browser=getattr(pw,engine).launch(executable_path=os.getenv('TEST_BROWSER') or None)
    ctx=browser.new_context(is_mobile=True,has_touch=True,locale='it-IT',timezone_id='Europe/Rome')
    b=ctx.new_page()
    errors=[]
    b.on('pageerror',lambda e: errors.append(str(e)))
    b.set_default_timeout(6000)
    b.goto(base)
    def tap(a): b.locator('[data-action="'+a+'"]').first.tap()
    def has(s): return s.lower() in b.locator('main').inner_text().lower()
    def begin():
        tap('setup')
        b.check('#well')
        b.locator('button[type=submit]').tap()
    def finish():
        b.select_option('#mood','calm')
        tap('save')
        tap('home')
    def snap(name):
        if os.getenv('QA_DIR'): b.screenshot(path=os.getenv('QA_DIR')+'/'+name+'.png')
    sizes=[(320,640),(360,740),(390,844),(430,932),(680,700),(740,710),(860,390),(1024,768)]
    for w,h in sizes:
        b.set_viewport_size(dict(width=w,height=h))
        for a in ('journal','walk','journal','path','shield','home','settings','home','setup','home'):
            tap(a)
            assert b.evaluate("document.body.scrollWidth <= innerWidth"),(a,w)
        snap(engine+str(w))
    print('Layout',len(sizes),flush=True)
    b.set_viewport_size(dict(width=390,height=844))
    tap('setup')
    b.locator('button[type=submit]').tap()
    assert has('Prima di iniziare')
    b.check('#well')
    b.locator('button[type=submit]').tap()
    tap('yes')
    tap('undo')
    tap('yes')
    b.reload()
    assert has('1 prova')
    tap('resume')
    assert has('2 di 5')
    for x in '1011':
        tap('yes' if x=='1' else 'no')
        tap('next')
    finish()
    assert has('Livello 1 di 13')
    begin()
    for x in '11101':
        tap('yes' if x=='1' else 'no')
        tap('next')
    finish()
    assert has('Livello 2 di 13')
    begin()
    tap('no');tap('next');tap('no');tap('next');finish()
    assert has('ripasso facile')
    tap('walk')
    b.fill('#duration','20')
    b.fill('#notes','Esempio <b>test</b>')
    b.select_option('#ingestion','Possibile')
    assert b.is_visible('#vet')
    b.locator('button[type=submit]').tap()
    tap('export')
    assert 'Esempio <b>test</b>' in b.input_value('#report')
    tap('journal');tap('home');tap('settings')
    with b.expect_download() as dl: tap('backup')
    path=Path(output)/'copy.json'
    dl.value.save_as(path)
    backup=json.loads(path.read_text())
    assert len(backup['sessions'])==3 and len(backup['walks'])==1
    b.set_input_files('#file',dict(name='x.json',mimeType='application/json',buffer=b'{}'))
    b.wait_for_function("document.getElementById('status').textContent.includes('non valida')")
    b.evaluate("localStorage.clear()")
    b.reload()
    assert has('Livello 1 di 13')
    tap('settings')
    b.set_input_files('#file',path)
    tap('replace')
    b.reload()
    assert has('Livello 2 di 13')
    tap('journal');assert has('20 min')
    tap('shield');tap('step-0');tap('step-1');b.reload()
    tap('shield');assert has('2/5')
    tap('home');tap('settings');tap('recover');tap('replace')
    tap('shield');assert has('1/5')
    print('Training, diario, JSON, recupero OK',flush=True)
    b.evaluate("navigator.serviceWorker.ready.then(()=>true)")
    b.reload()
    b.wait_for_function('!!navigator.serviceWorker.controller')
    # Shut down the origin. WebKit's network emulation can abort before dispatching to the worker.
    srv.shutdown()
    srv.server_close()
    if engine=="chromium": ctx.set_offline(True)
    b.goto(base+'?cold=1')
    assert has('Livello 2 di 13')
    begin()
    assert has('1 di 5')
    tap('yes');tap('stop');finish()
    assert not errors,errors
    print(engine,'offline OK')
    browser.close()
srv.shutdown()
