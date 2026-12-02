'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {Script}=require('node:vm');
const read=path=>fs.readFileSync(path,'utf8');
const html=read('dashboard.html'),css=read('assets/css/dashboard/mobile-v324.css');
const pwa=read('assets/js/pwa.js'),sw=read('sw.js');
const pages=read('scripts/build_dashboard_pages.py'),tests=read('scripts/test_dedicated_workspaces.py');
const sheet='assets/css/dashboard/mobile-v324.css?v=3.24.0&amp;rev=mobile-pages-pwa-1';
assert.equal(html.split(sheet).length-1,1,'Mobile sheet must load once');
assert.ok(html.indexOf(sheet)>html.indexOf('getting-started-v323.css'),'Mobile sheet must load last');
assert.ok(sw.includes("./assets/css/dashboard/mobile-v324.css?v=3.24.0&rev=mobile-pages-pwa-1"));
assert.match(sw, /const WWZ_PWA_UPDATE_REVISION = '\d{4}-\d{2}-\d{2}-[a-z0-9-]+';/);
assert.ok(sw.includes("url.pathname.endsWith('/assets/js/pwa.js')"),'PWA code must be network first');
for(const token of ['.dashboard-main','.view-heading','.panel-heading','.responsive-table','.wwz-automation-history-grid','env(safe-area-inset-bottom','@media(max-width:420px)']){
  assert.ok(css.includes(token),'Missing mobile layout: '+token);
}
assert.ok(pwa.includes('sessionStorage.setItem(UPDATE_CHECK_SESSION_KEY'),'PWA check cadence persists across pages');
assert.ok(pwa.includes('lastSessionAutoCheck()'),'PWA cadence is used');
assert.ok(pwa.includes("document.querySelector('.dashboard-sidebar')"),'All dashboard pages expose update check');
assert.ok(pwa.includes("panel.className = 'wwz-pwa-sidebar-check'"));
assert.ok(pwa.includes("registration.waiting.postMessage({ type: 'SKIP_WAITING' })"));
assert.ok(pwa.includes('if (!await confirmUpdate()) return;'),'Update must remain opt-in');
assert.ok(pages.includes('"[data-automation-history-owner]"'),'History restricted to Events');
assert.ok(tests.includes('assert not panel.select("[data-automation-history-owner]")'));
new Script(pwa,{filename:'pwa.js'});
console.log('PASS: mobile layout, dedicated workspace isolation and PWA update lifecycle');
