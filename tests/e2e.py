#!/usr/bin/env python3
"""Browser tests: serves public/ locally and drives it in headless Chrome.
Usage: python3 tests/e2e.py [screenshot_dir]"""
import functools, http.server, json, shutil, sys, tempfile, threading, traceback
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent / 'public'
SHOTS = Path(sys.argv[1]) if len(sys.argv) > 1 else None
CHROME = shutil.which('google-chrome') or shutil.which('chromium')

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
threading.Thread(target=server.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{server.server_address[1]}/'

results = []
def test(fn):
    results.append(fn); return fn

class App:
    def __init__(self, browser, init=None, width=390, height=844, stub_native=False, **kw):
        self.ctx = browser.new_context(viewport={'width': width, 'height': height}, accept_downloads=True, **kw)
        if init: self.ctx.add_init_script(init)
        if stub_native: self.ctx.route('**/nss393-capacitor-native.bundle.js', lambda r: r.fulfill(body='', content_type='text/javascript'))
        self.page = self.ctx.new_page()
        self.errors, self.dialogs, self.answer = [], [], True
        self.page.on('pageerror', lambda e: self.errors.append(f'pageerror: {e}'))
        self.page.on('console', lambda m: m.type == 'error' and self.errors.append(f'console: {m.text}'))
        def dialog(d):
            self.dialogs.append(d.message)
            d.accept() if self.answer else d.dismiss()
        self.page.on('dialog', dialog)
        self.page.goto(BASE, wait_until='load')
        self.page.wait_for_function('() => !!window.NSS393_UI && !!document.getElementById("discover")')
    def go(self, view):
        self.page.locator(f'#nav [data-v="{view}"]').click()
        self.page.wait_for_timeout(120)
    def disc(self, tab):
        self.go('discover'); self.page.locator(f'[data-disc-tab="{tab}"]').click()
    def open_folds(self):
        self.page.evaluate('document.querySelectorAll("#settings details").forEach(d=>d.open=true)')
    def js(self, code, arg=None): return self.page.evaluate(code, arg)
    def shot(self, name):
        if SHOTS: self.page.screenshot(path=str(SHOTS / f'{name}.png'))
    def close(self, clean=True):
        errors = self.errors; self.ctx.close()
        if clean: assert not errors, errors

@test
def first_launch_and_every_screen(b):
    a = App(b)
    for view in ['home', 'nss', 'year', 'plan', 'studio', 'records', 'discover', 'settings']:
        a.go(view)
        assert a.page.locator(f'#{view}').is_visible(), view
        wide = a.js('document.documentElement.scrollWidth - innerWidth')
        a.shot(view)
        assert wide <= 1, f'{view} scrolls sideways by {wide}px'
    for width in (320, 1280):
        a.page.set_viewport_size({'width': width, 'height': 800})
        for view in ['home', 'settings', 'discover']:
            a.go(view); wide = a.js('document.documentElement.scrollWidth - innerWidth')
            assert wide <= 1, f'{view} at {width}px scrolls sideways by {wide}px'
        a.shot(f'wide-{width}')
    a.close()

@test
def languages_keep_settings_usable(b):
    a = App(b); a.go('settings'); a.open_folds()
    for code in ['ml', 'hi', 'en']:
        a.page.locator('#appLanguage').select_option(code)
        a.page.locator('#saveSettings').click(); a.page.wait_for_timeout(150)
        a.open_folds(); a.shot(f'settings-{code}')
        assert a.js('S.settings.lang') == code
        assert a.page.locator('#appTheme').count() == 1
        assert a.js('document.querySelectorAll("#settings summary").length') >= 5
        for view in ['home', 'nss', 'year', 'plan', 'records']: a.go(view)
        a.go('settings')
    a.close()

@test
def built_in_test_centre_has_no_failures(b):
    a = App(b); a.go('settings'); a.open_folds()
    a.page.locator('#settings button[onclick*="testcentre"]').click()
    a.page.get_by_role('button', name='Run all checks').click()
    report = a.js('NSS_TEST_REPORT')
    assert report['failed'] == 0, [t for t in report['tests'] if t['status'] == 'FAIL']
    a.close()

OLD = {'settings': {'unit': 'NSS UNIT 393', 'theme': 'red-dark', 'colorTheme': 'serviceGreen'},
       'tasks': [{'id': 't1', 'title': 'Old task survives', 'date': '2026-12-30', 'done': False}],
       'diary': [{'id': 'd1', 'date': '2026-12-01', 'title': 'Old diary', 'text': 'kept'}]}
@test
def upgrade_keeps_existing_records_and_look(b):
    seed = f'''if(!localStorage.getItem('seeded')){{localStorage.setItem('seeded','1');
      localStorage.setItem('nss393-unit-v1', {json.dumps(json.dumps(OLD))});
      localStorage.setItem('nss393-discovery-progress-v1', '{{"points":55,"bestQuiz":3}}');}}'''
    a = App(b, init=seed)
    assert a.js('S.tasks[0].title') == 'Old task survives', a.js('S.tasks')
    assert a.js('[S.settings.palette, S.settings.mode]') == ['green', 'dark'], a.js('S.settings')
    assert a.js('document.documentElement.dataset.theme') == 'dark', 'theme'
    assert a.js('NSS393_LEARN.load().points') == 55, a.js('NSS393_LEARN.load()')
    assert a.page.locator('#backupReminder').is_visible(), 'no reminder'
    a.shot('upgrade-home-dark'); a.close()

def answer_round(a, wrong_first=0):
    n = 0
    while a.page.locator('#discPanel [data-answer]').count():
        question = a.page.locator('#discPanel h3').inner_text()
        right = a.js('q=>Object.values(NSS393_CONTENT.quiz).flatMap(c=>c.q).find(r=>r[0]===q)[1]', question)
        options = a.page.locator('#discPanel [data-answer]')
        texts = options.all_inner_texts()
        index = next(i for i, t in enumerate(texts) if (t.strip() == right) != (n < wrong_first))
        options.nth(index).click()
        a.page.locator('#discPanel [data-next]').click()
        n += 1
    return n

@test
def quiz_points_and_fixing_mistakes(b):
    a = App(b); a.disc('quiz'); a.shot('quiz-menu')
    a.page.locator('[data-set="nss"]').click(); a.shot('quiz-question')
    total = answer_round(a, wrong_first=3)
    assert a.js('NSS393_LEARN.load().points') == (total - 3) * 10
    a.shot('quiz-result')
    a.page.get_by_role('button', name='Fix my mistakes').click()
    assert answer_round(a) == 3
    assert a.js('NSS393_LEARN.load().points') == total * 10
    rows = a.js('NSS393_CONTENT.quiz.nss.q.length')
    for _ in range(2):  # the next round brings the unseen questions, the one after that only old ones
        a.page.get_by_role('button', name='Choose another quiz').click()
        a.page.locator('[data-set="nss"]').click(); answer_round(a)
    assert a.js('NSS393_LEARN.load().points') == rows * 10, 'a replay must not pay twice'
    a.close()

@test
def reward_shop_unlock_is_permanent(b):
    a = App(b)
    a.js('localStorage.setItem("nss393-discovery-progress-v1", JSON.stringify({points:200}))')
    a.disc('rewards')
    a.page.locator('[data-item="theme-monsoon"]').click()
    a.page.locator('[data-item="theme-monsoon"]').click()
    a.page.locator('[data-item="title-listener"]').click()
    a.page.locator('[data-item="title-listener"]').click()
    a.shot('rewards')
    a.page.reload(); a.page.wait_for_function('() => !!window.NSS393_UI')
    assert a.js('document.documentElement.dataset.accent') == 'monsoon'
    state = a.js('NSS393_LEARN.load()')
    assert state['owned'] == ['theme-monsoon', 'title-listener'] and state['title'] == 'Good Listener', state
    a.close()

@test
def story_resumes_and_finishes(b):
    a = App(b); a.disc('story'); a.shot('story-library')
    assert a.page.locator('#discPanel [data-story]').count() == 5
    a.page.locator('[data-story="camp"]').click(); a.shot('story')
    for step in range(20):
        if not a.page.locator('#discPanel [data-choice]').count(): break
        a.page.locator('#discPanel [data-choice]').first.click()
        a.page.locator('#discPanel [data-continue]').click()
        if step == 2:
            day = a.page.locator('#discPanel .muted').first.inner_text()
            a.page.reload(); a.page.wait_for_function('() => !!window.NSS393_UI'); a.disc('story')
            a.page.locator('[data-story="camp"]').click()
            assert a.page.locator('#discPanel .muted').first.inner_text() == day
    assert a.js('NSS393_LEARN.load().story.finished') is True
    assert a.js('NSS393_LEARN.load().points') == 30
    a.shot('story-ending'); a.close()

@test
def games_knowledge_directory_and_folder_panels_open(b):
    a = App(b); a.disc('games')
    for game in ['tree', 'sort', 'service']:
        a.disc('games'); a.page.locator(f'[data-game="{game}"]').click()
    for tab in ['know', 'directory', 'backup', 'alerts']:
        a.disc(tab); assert a.page.locator('#discPanel').inner_text().strip(), tab
    a.close()

def seed_records(a):
    a.js('''S.tasks.push({id:'t9',title:'മലയാളം task',date:'2026-12-31',done:false});
      S.diary.push({id:'d9',date:'2026-12-29',title:'Camp',text:'kept'}); save()''')

def import_file(a, path):
    a.go('records'); a.page.locator('#importInput').set_input_files(str(path))

@test
def backup_round_trip_plain_and_protected(b):
    a = App(b); seed_records(a); tmp = Path(tempfile.mkdtemp())
    a.go('records')
    with a.page.expect_download() as d: a.page.locator('#exportData').click()
    plain = tmp / 'plain.json'; d.value.save_as(plain)
    assert 'മലയാളം task' in plain.read_text()
    a.go('settings'); a.open_folds(); a.page.locator('#protectedExport').click()
    a.page.locator('.modal input[name=p1]').fill('correct horse'); a.page.locator('.modal input[name=p2]').fill('correct horse'); a.shot('password')
    with a.page.expect_download() as d: a.page.get_by_role('button', name='Continue').click()
    sealed = tmp / 'sealed.json'; d.value.save_as(sealed)
    assert 'task' not in sealed.read_text()
    for source, password in ((plain, None), (sealed, 'correct horse')):
        a.js('S.tasks.length=0; S.diary.length=0; save()')
        import_file(a, source)
        if password:
            a.page.locator('.modal input[name=p1]').fill(password)
        with a.page.expect_navigation():
            if password: a.page.get_by_role('button', name='Continue').click()
            else: pass
        a.page.wait_for_function('() => !!window.NSS393_UI')
        assert a.js('[S.tasks.map(t=>t.title), S.diary.length]') == [['മലയാളം task'], 1], source.name
    a.close()

@test
def bad_and_hostile_imports_are_safe(b):
    a = App(b); seed_records(a); tmp = Path(tempfile.mkdtemp())
    before = a.js('localStorage.getItem("nss393-unit-v1")')
    for name, body in {'junk': 'not json', 'other': '{"hello":1}', 'broken': '{"tasks":"x"}', 'nulls': '{"tasks":[null]}'}.items():
        f = tmp / f'{name}.json'; f.write_text(body); seen = len(a.dialogs)
        import_file(a, f); a.page.wait_for_timeout(400)
        assert len(a.dialogs) > seen, f'{name}: no message shown'
        assert a.js('localStorage.getItem("nss393-unit-v1")') == before, name
    evil = '<img src=x onerror="window.pwned=1">'
    f = tmp / 'evil.json'; f.write_text(json.dumps({'settings': {'unit': evil, 'tagline': evil},
        'tasks': [{'id': "a');window.pwned=1;//", 'title': evil, 'date': '2026-12-30'}],
        'diary': [{'id': evil, 'date': '2026-12-30', 'title': evil, 'text': evil}],
        'volunteers': [{'id': evil, 'name': evil, 'photo': 'javascript:window.pwned=1'}]}))
    with a.page.expect_navigation(): import_file(a, f)
    a.page.wait_for_function('() => !!window.NSS393_UI')
    for view in ['home', 'nss', 'year', 'plan', 'studio', 'records', 'settings']:
        a.go(view); a.page.wait_for_timeout(100)
    assert a.js('window.pwned') is None
    a.close()

@test
def quiz_and_stories_follow_the_app_language(b):
    a = App(b)
    for lang in ('ml', 'hi'):
        a.js('l=>{S.settings.lang=l; applyLanguage()}', lang)
        a.disc('story')
        want = a.js('l=>NSS393_TEXT[l].stories.flood.title', lang)
        assert want in a.page.locator('[data-story="flood"]').inner_text()
        a.page.locator('[data-story="flood"]').click(); a.shot('story-' + lang)
        assert a.page.locator('#discPanel h3').inner_text() == a.js('l=>NSS393_TEXT[l].stories.flood.scenes.f1[0]', lang)
        assert a.js('NSS393_BACK()') is True and a.page.locator('[data-story]').count() == 5, 'back to the story list'
        a.disc('quiz'); a.page.locator('[data-set="calendar"]').click(); a.shot('quiz-' + lang)
        shown = a.page.locator('#discPanel h3').inner_text()
        assert shown in a.js('l=>NSS393_TEXT[l].quiz.calendar.q.map(r=>r[0])', lang), shown
        assert a.js('NSS393_BACK()') is True and a.page.locator('[data-set]').count() >= 9, 'back to the quiz list'
    a.js('S.settings.lang="en"; applyLanguage()')
    assert 'Quiz library' in a.page.locator('#discPanel h3').inner_text(), 'redrawn in English'
    a.close()

@test
def works_offline_after_first_visit(b):
    a = App(b)
    a.js('navigator.serviceWorker.ready.then(()=>1)'); a.page.reload()
    a.page.wait_for_function('() => !!navigator.serviceWorker.controller')
    a.ctx.set_offline(True); a.page.reload(); a.page.wait_for_function('() => !!window.NSS393_UI')
    a.disc('quiz'); assert a.page.locator('[data-set]').count() >= 9
    a.close()

@test
def web_test_notification(b):
    a = App(b, permissions=['notifications'])
    a.js('navigator.serviceWorker.ready.then(()=>1)')
    a.disc('alerts'); a.page.locator('#discNotifyTest').click()
    a.page.wait_for_function('() => document.getElementById("notifyState").textContent.startsWith("Test sent")', timeout=8000)
    shown = a.js('navigator.serviceWorker.ready.then(r=>r.getNotifications()).then(n=>n.map(x=>x.title))')
    assert shown == ['NSS Unit 393'], shown
    a.shot('notifications'); a.close()

@test
def android_notification_flow_with_stand_in_bridge(b):
    # Stands in for the phone: checks the screen logic only, not Android itself.
    fake = """window.Capacitor={isNativePlatform:()=>true}; window.calls=[]; window.perm='prompt'; window.reply='denied';
      window.NSSNative={permissionStatus:async()=>({display:window.perm}),
        requestNotificationPermission:async()=>{calls.push('request');window.perm=window.reply;return {display:window.perm}},
        sendTestNotification:async t=>calls.push('send:'+t)};"""
    a = App(b, init=fake, stub_native=True, service_workers='block')
    a.disc('alerts'); a.page.locator('#discNotifyTest').click()
    a.page.wait_for_function('() => document.getElementById("notifyState").textContent.includes("blocked")')
    assert a.js('calls') == ['request']
    a.js("window.perm='prompt'; window.reply='granted'; calls.length=0")
    a.page.locator('#discNotifyTest').click()
    a.page.wait_for_function('() => document.getElementById("notifyState").textContent.startsWith("Test sent")')
    assert a.js('calls[1]').startswith('send:')
    assert a.js('[...document.querySelectorAll(".webOnly")].every(e=>e.hidden)')
    a.close()

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=CHROME, args=['--no-sandbox'])
    failed = 0
    for fn in results:
        try: fn(browser); print('PASS', fn.__name__, flush=True)
        except Exception as e:
            failed += 1; print('FAIL', fn.__name__, '->', str(e)[:900], flush=True)
    browser.close()
print(f'{len(results) - failed}/{len(results)} passed')
server.shutdown()
sys.exit(1 if failed else 0)
