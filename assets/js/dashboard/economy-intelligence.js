(() => {
  'use strict';
  const root = document.querySelector('[data-economy-intelligence-root]');
  if(!root) return;
  const q = s => root.querySelector(s);
  const report = q('[data-ei-report]'), status = q('[data-ei-status]'), range = q('[data-ei-range]'), refresh = q('[data-ei-refresh]');
  const token = () => storageGet(AUTH_SESSION_KEY);
  const serverKey = () => String(window.WWZServerContext?.getSelectedServer?.()?.key || '');
  const owner = () => typeof dashboardAccessLevel !== 'undefined' && dashboardAccessLevel === 'owner';
  const active = () => window.WWZDedicatedWorkspace?.current === 'staff/economy-intelligence' || location.hash === '#staff/economy-intelligence';
  const number = v => v == null || !Number.isFinite(Number(v)) ? '—' : Number(v).toLocaleString('en-AU');
  const dollars = v => v == null || !Number.isFinite(Number(v)) ? '—' : (Number(v)<0?'−':'')+'$'+Math.abs(Number(v)).toLocaleString('en-AU');
  const title = v => String(v || 'Unknown').replaceAll('_',' ').replace(/\b\w/g,c=>c.toUpperCase());
  const time = v => {const d=new Date(v);return v&&Number.isFinite(d.getTime())?d.toLocaleString('en-AU',{dateStyle:'medium',timeStyle:'short',timeZone:'Australia/Sydney'}):'Unavailable';};
  let epoch=0;
  const put=(key,value)=>{const el=q('[data-ei-'+key+']');if(el)el.textContent=String(value??'—');};
  const rows=(key,data,columns,empty)=>{
    const body=q('[data-ei-'+key+']');
    if(!body)return;
    body.replaceChildren();
    if(!data.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=columns;td.textContent=empty;tr.append(td);body.append(tr);return;}
    for(const values of data){const tr=document.createElement('tr');for(const value of values){const td=document.createElement('td');td.textContent=String(value);tr.append(td);}body.append(tr);}
  };
  const clear=(message)=>{
    epoch++;report.hidden=true;
    status.textContent=message;
    for(const key of ['wallet','wallet-count','bank','bank-count','credits','debits','net','internal','internal-detail','checkouts','lines','charged','payment','refunds','rental-lines','purchased','active','remaining','unknown'])put(key,'—');
    for(const key of ['groups','top','daily','states'])q('[data-ei-'+key+']')?.replaceChildren();
    refresh.disabled=false;
  };
  const render=(data)=>{
    const d=data.report||{}, b=d.balances||{}, m=d.movements||{}, s=d.shop||{}, r=d.rentals||{};
    put('wallet',dollars(b.available?b.wallet_total:null));put('bank',dollars(b.available?b.bank_total:null));
    put('wallet-count',b.available?number(b.wallet_rows)+' stored profiles':'Unavailable');put('bank-count',b.available?number(b.bank_rows)+' stored bank rows':'Unavailable');
    for(const [key,value] of [['credits',m.credits],['debits',m.debits],['net',m.net_recorded]])put(key,dollars(m.available?value:null));
    put('internal',m.available?dollars(m.internal_credits)+' / '+dollars(m.internal_debits):'—');put('internal-detail',m.available?'Credits / Debits':'Unavailable');
    rows('groups',m.available?(m.groups||[]).map(x=>[title(x.ledger),title(x.type)+(x.internal?' (Internal)':''),number(x.entries),dollars(x.credits),dollars(x.debits)]):[],5,m.available?'No recorded movements.':'Ledger unavailable.');
    for(const [key,value] of [['checkouts',s.checkouts],['lines',s.lines],['rental-lines',s.rental_lines],['purchased',s.rental_restarts]])put(key,number(s.available?value:null));
    put('charged',dollars(s.available?s.charged:null));put('refunds',dollars(s.available?s.refunds_recorded:null));
    put('payment',s.available?'Cash '+dollars(s.cash_charged)+' · Bank '+dollars(s.bank_charged):'Unavailable');
    rows('top',s.available?(s.top||[]).map(x=>[String(x.name||x.sku),number(x.lines),number(x.units)+(x.delivery_type==='event'?' Credits':' Items'),dollars(x.charged)]):[],4,s.available?'No purchases recorded.':'Shop ledger unavailable.');
    rows('daily',s.available?[...(s.daily||[])].reverse().map(x=>[String(x.day),number(x.lines),dollars(x.charged)]):[],3,s.available?'No purchases recorded.':'Shop ledger unavailable.');
    put('active',number(r.available?r.active:null));put('remaining',number(r.available?r.known_remaining:null));
    put('unknown',r.available?number(r.unknown_balances)+' active rental balances unconfirmed':'Unavailable');
    rows('states',r.available?Object.entries(r.states||{}).map(([k,v])=>[title(k),number(v)]):[],2,r.available?'No rental records.':'Rental ledger unavailable.');
    status.textContent=String(data.server_name||'Selected server')+' · '+time(d.period_start)+' – '+time(d.period_end)+' (Sydney time). Current balances and rental states as of report generation.';
    report.hidden=false;
  };
  const load=async()=>{
    clear('Loading selected server report…');
    const key=serverKey(), session=token(), days=Number(range.value), requestEpoch=epoch;
    if(!owner()||!active()||!key||!session){status.textContent='Select a server and sign in with owner access.';return;}
    if(![7,14,30,90].includes(days)){status.textContent='Select a valid report period.';return;}
    refresh.disabled=true;
    const current=()=>epoch===requestEpoch&&owner()&&active()&&serverKey()===key&&token()===session;
    try{
      const response=await authFetch(DASHBOARD_API_BASE+'/api/admin/economy-intelligence?days='+days,{method:'GET',cache:'no-store',headers:{Accept:'application/json',Authorization:'Bearer '+session}});
      const data=await response.json().catch(()=>({}));
      if(!current())return;
      if(!response.ok||data.status!=='ok')throw new Error(data.message||'Economy intelligence is unavailable.');
      if(String(data.server_key||'')!==key||Number(data.report?.days)!==days)throw new Error('Report does not match the selected server or period.');
      render(data);
    }catch(error){if(current())status.textContent=error.message||'Unable to load economy report.';}
    finally{if(current())refresh.disabled=false;}
  };
  refresh.addEventListener('click',load);range.addEventListener('change',load);
  const activate=()=>{if(active()&&owner())void load();else clear('Owner access required.');};
  window.addEventListener('wwz:viewchange',activate);
  window.addEventListener('wwz:serverchange',activate);
  window.addEventListener('wwz:authchange',activate);
  window.addEventListener('wwz:accesschange',activate);
  activate();
})();
