'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8');
const html=read('dashboard.html'),community=read('assets/js/dashboard/community.js'),treasury=read('assets/js/dashboard/treasury.js');
for(const token of ['data-community-analytics-range','data-community-analytics-evidence','data-community-activity-label','data-community-participants-label','data-operations-adm-evidence','data-operations-adm-retry'])assert.ok(html.includes(token),token);
for(const range of [7,14,30,90])assert.ok(html.includes('value="'+range+'"'));
assert.ok(community.includes('recorded_pvp_kills'));
assert.ok(community.includes('if(epoch!==overviewEpoch)return'));
assert.ok(community.includes('Daily chart buckets use UTC'));
assert.ok(community.includes('Location-level activity is unavailable'));
assert.ok(community.includes('document.visibilityState===\'visible\''));
new vm.Script(community);
class Element {
 constructor(){this.textContent='';this.children=[];this.hidden=false;this.dataset={};}
 addEventListener(){}
 replaceChildren(...args){this.children=args;}
}
const nodes=new Map(),events={},requests=[];
const root={querySelector:s=>{if(!nodes.has(s))nodes.set(s,new Element());return nodes.get(s);},querySelectorAll:()=>[]};
let key='pve',session='one';
const window={WWZServerContext:{getSelectedServer:()=>({key})},addEventListener:(event,cb)=>events[event]=cb};
const ctx={window,document:{querySelector:()=>root,createElement:()=>new Element()},location:{hash:'#economy/treasury'},DASHBOARD_API_BASE:'',AUTH_SESSION_KEY:'session',storageGet:()=>session,formatMoney:n=>String(n??0),dashboardAccessLevel:'member',authFetch:()=>new Promise(resolve=>requests.push(resolve))};
vm.runInNewContext(treasury,ctx);
const tick=()=>new Promise(resolve=>setImmediate(resolve));
(async()=>{
 events['wwz:viewchange']({detail:{view:'economy',section:'treasury'}});
 assert.equal(requests.length,1);
 key='pvp';events['wwz:serverchange']();
 assert.equal(requests.length,2);
 requests[0]({ok:true,status:200,json:async()=>({status:'ok',server_key:'pve',treasury:{balance:999}})});
 await tick();assert.equal(nodes.get('[data-treasury-available]').textContent,'—');
 requests[1]({ok:true,status:200,json:async()=>({status:'ok',server_key:'wrong',treasury:{balance:888}})});
 await tick();assert.equal(nodes.get('[data-treasury-available]').textContent,'—');
 assert.match(nodes.get('[data-treasury-message]').textContent,/does not match/);
 console.log('PASS: intelligence date ranges, stale snapshot evidence and treasury scope isolation');
})().catch(e=>{console.error(e);process.exitCode=1});
