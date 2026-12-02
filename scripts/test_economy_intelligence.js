'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8');
const html=read('dashboard.html');
assert.ok(html.includes('data-nav-label="Economy Intelligence" data-section="economy-intelligence" data-owner-only=""'));
assert.ok(html.includes('data-economy-intelligence-root'));
assert.ok(read('sw.js').includes('economy-intelligence.js?v=1.22.93'));
class Node{
 constructor(){this.children=[];this.textContent='';this.hidden=false;this.disabled=false;this.value='30';this.events={};}
 append(x){this.children.push(x);}
 replaceChildren(){this.children=[];}
 addEventListener(k,v){this.events[k]=v;}
}
const nodes=new Map(),events={},requests=[];
const q=s=>{if(!nodes.has(s))nodes.set(s,new Node());return nodes.get(s);};
let key='pve';
const context={window:{WWZDedicatedWorkspace:{current:'staff/economy-intelligence'},WWZServerContext:{getSelectedServer:()=>({key})},addEventListener:(k,v)=>events[k]=v},document:{querySelector:()=>({querySelector:q}),createElement:()=>new Node()},location:{hash:''},storageGet:()=> 'session',AUTH_SESSION_KEY:'key',dashboardAccessLevel:'member',DASHBOARD_API_BASE:'',authFetch:()=>new Promise(resolve=>requests.push(resolve))};
vm.runInNewContext(read('assets/js/dashboard/economy-intelligence.js'),context);
const tick=()=>new Promise(resolve=>setImmediate(resolve));
(async()=>{
 assert.equal(requests.length,0,'Members cannot request aggregates');
 context.dashboardAccessLevel='owner';events['wwz:accesschange']();assert.equal(requests.length,1);
 key='pvp';events['wwz:serverchange']();assert.equal(requests.length,2);
 requests[0]({ok:true,json:async()=>({status:'ok',server_key:'pve',report:{days:30,balances:{available:true,wallet_total:999}}})});await tick();
 assert.equal(q('[data-ei-report]').hidden,true);
 requests[1]({ok:true,json:async()=>({status:'ok',server_key:'pvp',server_name:'Nasdara PvP',report:{days:30,balances:{available:true,wallet_total:0,bank_total:42,wallet_rows:1,bank_rows:1},shop:{available:false}}})});await tick();
 assert.equal(q('[data-ei-wallet]').textContent,'$0');assert.equal(q('[data-ei-bank]').textContent,'$42');assert.equal(q('[data-ei-charged]').textContent,'—');assert.equal(q('[data-ei-report]').hidden,false);
 context.dashboardAccessLevel='staff';events['wwz:accesschange']();assert.equal(q('[data-ei-report]').hidden,true);assert.equal(q('[data-ei-bank]').textContent,'—');
 console.log('PASS: owner-only economy report, missing data, zero balances and stale scope rejection');
})().catch(e=>{console.error(e);process.exitCode=1});
