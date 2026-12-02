'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(read('assets/js/core/player-evidence.js'),ctx);
const ev=ctx.window.WWZPlayerEvidence;
const plain=x=>JSON.parse(JSON.stringify(x));
assert.deepEqual(plain(ev.rentalEvidence({event_restarts:30,delivery:{remaining_restarts:20}})),{purchased:30,remaining:20,used:10,percent:33});
assert.equal(ev.rentalEvidence({event_restarts:30000}).remaining,null,'Do not invent unused credits');
assert.equal(ev.rentalEvidence({event_restarts:1,delivery:{remaining_restarts:2}}).percent,null);
assert.equal(ev.rentalEvidence({event_restarts:1,delivery:{remaining_restarts:0}}).used,1);
assert.equal(ev.rentalEvidence({event_restarts:1,delivery:{remaining_restarts:''}}).remaining,null);
const stamp='2026-12-02T13:00:00Z',now=Date.parse('2026-12-02T13:06:00Z');
assert.equal(ev.ageLabel(stamp,now),'Recorded 6 min ago');
assert.equal(ev.ageLabel(null,now),'No position recorded in this range');
assert.equal(ev.ageLabel(stamp,now-600000),'Timestamp cannot be verified');
assert.equal(ev.gpsEvidence({last_observed_at:stamp,samples:[{observed_at:stamp,x:0,z:10}]},now).coordinates,'X 0.0 · Z 10.0');
assert.match(ev.gpsEvidence({last_observed_at:stamp,samples:[{observed_at:'2026-12-01T00:00:00Z',x:1,z:2}]},now).coordinates,/unavailable/);
assert.match(ev.gpsEvidence({last_observed_at:stamp,samples:[{observed_at:stamp,x:null,z:2}]},now).coordinates,/unavailable/);
const q=ev.questEvidence({samples_inside:1,samples_total:3,verified_segments:0,last_inside_at:stamp});
assert.match(q.join(' '),/1 \/ 3 in-area readings/);assert.match(q.join(' '),/0 verified intervals/);
assert.equal(ev.questEvidence({}).length,0);
assert.equal(ev.orderEvidence({status:'processing',delivery:{status:'failed',last_error:'Connection reset by peer /private/path/token'}}).label,'Temporary delivery connection issue');
assert.ok(!ev.orderEvidence({delivery:{status:'failed',last_error:'Connection reset by peer /private/path/token'}}).detail.includes('/private/'));
assert.equal(ev.orderEvidence({status:'refunded',delivery:{status:'active'}}).label,'Refunded');
assert.equal(ev.orderEvidence({delivery:{status:'verification'}}).label,'Spawn verification');
assert.equal(ev.orderEvidence({delivery_type:'event',delivery:{status:'active'}}).label,'Rental active');
for(const path of ['dashboard.html','shop.html']){
const html=read(path);assert.ok(html.includes('assets/js/core/player-evidence.js?v=1.22.93'));assert.ok(html.includes('assets/css/components/player-evidence.css?v=1.22.93'));
}
for(const path of ['assets/js/dashboard/shop.js','assets/js/pages/shop.js']){
const js=read(path);assert.ok(js.includes('WWZPlayerEvidence.rentalEvidence(order)'));assert.ok(js.includes('WWZPlayerEvidence.orderEvidence(order)'));new vm.Script(js);
}
for(const path of ['assets/js/dashboard/my-wwz.js','assets/js/dashboard/objectives.js','assets/js/dashboard/shop-helpers.js'])new vm.Script(read(path));
assert.ok(read('assets/js/dashboard/objectives.js').includes('WWZPlayerEvidence.questEvidence(tracking)'));
assert.ok(read('assets/js/dashboard/my-wwz.js').includes('WWZPlayerEvidence.gpsEvidence(payload)'));
assert.ok(read('assets/js/dashboard/shop-helpers.js').includes('terrain height'));
assert.match(read('sw.js'), /const WWZ_PWA_UPDATE_REVISION = '[^']+';/);
console.log('PASS: confirmed quest samples, last-known GPS, truthful rental balances and safe order guidance');
