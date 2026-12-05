(() => {
  'use strict';
  if (window.__wwzCommunityReady) return;
  const root = document.querySelector('[data-community-root]');
  if (!root) return;

  const API = {
    overview: `${DASHBOARD_API_BASE}/api/community/overview`,
    accountEvents: `${DASHBOARD_API_BASE}/api/account/events`,
    accountEventAction: `${DASHBOARD_API_BASE}/api/account/events/action`,
    preferences: `${DASHBOARD_API_BASE}/api/account/notifications`,
    preferencesAction: `${DASHBOARD_API_BASE}/api/account/notifications/action`,
    admin: `${DASHBOARD_API_BASE}/api/admin/community`,
    adminDetail: `${DASHBOARD_API_BASE}/api/admin/community/event`,
    adminAction: `${DASHBOARD_API_BASE}/api/admin/community/action`,
  };
  const token = () => { try { return storageGet(AUTH_SESSION_KEY) || ''; } catch { return ''; } };
  const esc = (value) => String(value ?? '').replace(/[&<>'"]/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  const fmtDate = (value) => { const d = new Date(value); return Number.isNaN(d.getTime()) ? '—' : d.toLocaleString([], {dateStyle:'medium',timeStyle:'short'}); };
  const raidFailureLabel = (stage) => ({
    read_settings: 'Read mission file',
    upload_gameplay: 'Upload gameplay settings — remote outcome may be uncertain',
    request_restart: 'Request Nitrado restart — completion unverified',
  }[String(stage || '')] || 'Unclassified operation');
  const raidRestartObservationLabel = (state) => ({
    pending: 'Request recorded; awaiting Nitrado status change',
    saw_restarting: 'Restart/offline observed; awaiting online',
    observed_online: 'Restart cycle observed: offline/restarting → online',
    unverified: 'Not verified within 20 minutes — check the server'
  }[String(state || '')] || 'No restart observation recorded');
  const fmtSydney = (value) => {
    const when = new Date(value);
    return Number.isNaN(when.getTime()) ? '—' : new Intl.DateTimeFormat('en-AU', {
      timeZone: 'Australia/Sydney', dateStyle: 'medium', timeStyle: 'short'
    }).format(when);
  };
  const money = (value) => Number(value || 0).toLocaleString();
  const topicLabels = {
    events:['Event reminders','Scheduled events, reminders, starts, finishes and published results.'],
    server_status:['Server status','Meaningful online, restarting and offline changes.'],
    tickets:['Ticket replies','Updates to your private support tickets.'],
    operations:['Server Operations','Updates about supported server-specific operations and rotations.'],
    shop:['Shop and orders','Order, delivery and fulfilment status changes.'],
    admin_health:['Admin health alerts','Admin-only operational warnings, critical conditions and recoveries.'],
  };
  let active = false, refreshTimer = null, overview = null, preferencePayload = null, adminPayload = null, accountPayload = null, selectedRunId = null, calendarView = new URLSearchParams(location.search).get('view')==='list'?'list':'month', calendarCursor = new Date();

  let contextEpoch = 0;
  const eventFilters = { events: '', results: '' };
  const qs = (sel) => root.querySelector(sel);
  const captureContext = () => ({ epoch: contextEpoch, scope: selectedScope(), session: token() });
  const contextMatches = c => c.epoch === contextEpoch && c.scope === selectedScope() && c.session === token();
  const assertContext = c => { if (!contextMatches(c)) throw new Error('Server or account changed. Reload and try again.'); };
  const mountEventFilter = (container, kind, selector, title) => {
    const cards = [...container.querySelectorAll(selector)];
    if (!cards.length) return;
    const tools = document.createElement('div');
    tools.className = 'community-template-card';
    tools.style.gridColumn = '1 / -1';
    const label = document.createElement('label');
    label.textContent = title;
    const field = document.createElement('input');
    field.type = 'search';
    field.placeholder = 'Search by event name or details';
    field.value = eventFilters[kind];
    field.autocomplete = 'off';
    label.append(field);
    const count = document.createElement('small');
    count.setAttribute('aria-live', 'polite');
    tools.append(label, count);
    container.prepend(tools);
    const apply = () => {
      eventFilters[kind] = field.value;
      const query = field.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach(card => {
        const matches = !query || card.textContent.toLowerCase().includes(query);
        card.hidden = !matches;
        if (matches) visible++;
      });
      count.textContent = visible + ' of ' + cards.length + ' events' + (visible ? '' : ' · No matches');
    };
    field.addEventListener('input', apply);
    apply();
  };
  // Each Community tab now has its own HTML document. Absent sibling panels
  // are not an error, and no ghost/hidden copies are injected into the DOM.
  const setOptionalText = (selector, value) => {
    const element = qs(selector);
    if (element) element.textContent = value;
  };
  // The Event Planner is a physical page. Pass only harmless UI intent in the
  // URL; existing authenticated bot APIs still own all event data and writes.
  const openSeparatePlanner = (options = {}) => {
    const path = window.WWZDedicatedWorkspace?.routes?.['community/planner'];
    if (!path) return false;
    const url = new URL(path, document.baseURI);
    if (options.day) url.searchParams.set('plan_date', String(options.day).slice(0,10));
    if (options.runId) url.searchParams.set('edit_run_id', String(Number(options.runId)));
    if (options.copy) url.searchParams.set('copy_run', '1');
    window.location.assign(url.href);
    return true;
  };
  const status = qs('[data-community-status]');
  const setStatus = (message='', tone='') => { if (!status) return; status.hidden = !message; status.textContent = message; status.dataset.tone = tone; };
  const selectedScope = () => {
    const server = window.WWZServerContext?.getSelectedServer?.();
    return server ? String(server.key || '') + ':' + String(server.map_key || '') : String(window.WWZServerContext?.getMapKey?.() || '');
  };
  const request = async (url, options={}, requireAuth=false) => {
    const headers = {Accept:'application/json', ...(options.body ? {'Content-Type':'application/json'} : {}), ...(options.headers || {})};
    const session = token();
    if (requireAuth && !session) throw new Error('Sign in with Discord to continue.');
    if (session) headers.Authorization = `Bearer ${session}`;
    const context = captureContext();
    const response = await window.WWZHttp.request(url, {cache:'no-store', ...options, headers}, 30_000);
    const payload = await response.json().catch(() => ({}));
    assertContext(context);
    if (!response.ok || payload.status !== 'ok') throw new Error(payload.message || `Request failed (${response.status}).`);
    return payload;
  };

  const rewardsText = (e) => {
    const parts=[];
    for(const reward of (Array.isArray(e.reward_categories)?e.reward_categories:[])){
      const bits=[]; if(Number(reward.money||0))bits.push(`$${money(reward.money)}`); if(Number(reward.xp||0))bits.push(`${money(reward.xp)} XP`);
      if(bits.length)parts.push(`${reward.label||'Reward'}: ${bits.join(' + ')}`);
    }
    if(!parts.length && (Number(e.attendance_xp||0) || Number(e.attendance_money||0))) parts.push(`Attendance: ${Number(e.attendance_xp||0)?`${money(e.attendance_xp)} XP`:''}${Number(e.attendance_xp||0)&&Number(e.attendance_money||0)?' + ':''}${Number(e.attendance_money||0)?`$${money(e.attendance_money)}`:''}`);
    if(!parts.length && (Number(e.winner_xp||0) || Number(e.winner_money||0))) parts.push(`Winner: ${Number(e.winner_xp||0)?`${money(e.winner_xp)} XP`:''}${Number(e.winner_xp||0)&&Number(e.winner_money||0)?' + ':''}${Number(e.winner_money||0)?`$${money(e.winner_money)}`:''}`);
    return parts.join(' · ');
  };
  const eventMapUrl=(e)=>{if(e.x==null||e.z==null)return '';const key=e.map_key||overview?.map_key;if(!key)return '';const map=encodeURIComponent(key);return `map-link.html?map=${map}&x=${encodeURIComponent(e.x)}&z=${encodeURIComponent(e.z)}&marker=${encodeURIComponent(e.location_label||e.title||'WWZ Event')}&source=event-calendar${e.zone_id?`&zone=${encodeURIComponent(e.zone_id)}`:""}`;};
  const sameDay=(a,b)=>a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
  const startOfWeek=(value)=>{const d=new Date(value);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d;};
  const calendarRows=()=>{
    const rows=['staff','owner'].includes(dashboardAccessLevel)&&adminPayload?adminPayload.runs||[]:overview?.events||[];
    return window.WWZRaidWeekends?.mergeEvents?.(rows,window.WWZServerContext?.getSelectedServer?.()) || rows;
  };
  const localInput=(value)=>{const d=new Date(value);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);};
  const calendarEventsForDay=(events,day)=>events.filter(e=>{
    if(sameDay(new Date(e.starts_at),day))return true;
    if(!e.virtual_raid_weekend)return false;
    const start=new Date(e.starts_at),end=new Date(e.ends_at);
    const noon=new Date(day);noon.setHours(12,0,0,0);
    return noon>=new Date(start.getFullYear(),start.getMonth(),start.getDate())
      && noon<=new Date(end.getFullYear(),end.getMonth(),end.getDate(),23,59);
  });
  const renderCalendar=(events=[])=>{
    const el=qs('[data-community-calendar]'), list=qs('[data-community-events]'), title=qs('[data-calendar-title]'); if(!el)return;
    root.querySelectorAll('[data-calendar-view]').forEach(b=>b.classList.toggle('is-active',b.dataset.calendarView===calendarView));
    if(calendarView==='list'){el.hidden=true;if(list)list.hidden=false;if(title)title.textContent='Events / Upcoming';return;}
    el.hidden=false;if(list)list.hidden=true;
    const now=new Date();
    const chip=(e)=>`<button class="community-calendar-event ${esc(e.status||'scheduled')}" data-calendar-event="${Number(e.id)}" type="button"><strong>${esc(new Date(e.starts_at).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}))}</strong><span>${esc(e.title||'Event')}</span></button>`;
    if(calendarView==='week'){
      const start=startOfWeek(calendarCursor); if(title){const end=new Date(start);end.setDate(end.getDate()+6);title.textContent=`${start.toLocaleDateString([], {month:'short',day:'numeric'})} – ${end.toLocaleDateString([], {month:'short',day:'numeric',year:'numeric'})}`;}
      el.innerHTML=`<div class="community-calendar-week">${Array.from({length:7},(_,i)=>{const d=new Date(start);d.setDate(start.getDate()+i);const rows=calendarEventsForDay(events,d);return `<section class="community-calendar-day ${sameDay(d,now)?'is-today':''}"><header><button type="button" data-calendar-date="${localInput(d)}">${esc(d.toLocaleDateString([], {weekday:'short'}))} ${d.getDate()}</button></header><div>${rows.map(chip).join('')||'<small>No events</small>'}</div></section>`;}).join('')}</div>`;
    }else{
      const first=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth(),1);const gridStart=startOfWeek(first);if(title)title.textContent=first.toLocaleDateString([], {month:'long',year:'numeric'});
      const weekdays=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(v=>`<div class="community-calendar-weekday">${v}</div>`).join('');
      const cells=Array.from({length:42},(_,i)=>{const d=new Date(gridStart);d.setDate(gridStart.getDate()+i);const rows=calendarEventsForDay(events,d);return `<section class="community-calendar-cell ${d.getMonth()!==first.getMonth()?'is-outside':''} ${sameDay(d,now)?'is-today':''}"><header><button type="button" data-calendar-date="${localInput(d)}">${d.getDate()}</button></header><div>${rows.slice(0,4).map(chip).join('')}${rows.length>4?`<small>+${rows.length-4} more</small>`:''}</div></section>`;}).join('');
      el.innerHTML=`<div class="community-calendar-month">${weekdays}${cells}</div>`;
    }
    el.querySelectorAll('[data-calendar-event]').forEach(btn=>btn.addEventListener('click',()=>showEvent(events.find(e=>Number(e.id)===Number(btn.dataset.calendarEvent)))));
    el.querySelectorAll('[data-calendar-date]').forEach(btn=>{btn.disabled=!['staff','owner'].includes(dashboardAccessLevel);btn.addEventListener('click',()=>{
      const day = btn.dataset.calendarDate.slice(0,10);
      if (openSeparatePlanner({day})) return;
      location.hash='community/planner';applyPreset('custom');
      if (plannerForm) {
        plannerForm.elements.starts_at.value=day+'T18:00';
        plannerForm.elements.ends_at.value=day+'T19:00';
      }
    });});
  };

  let analyticsDays = 14, overviewEpoch = 0;
  const analyticsRange = qs('[data-community-analytics-range]');
  const clearAnalytics = (message = 'Awaiting selected server data') => {
    for(const selector of ['[data-community-online]','[data-community-profiles]','[data-community-activity]','[data-community-participants]']) setOptionalText(selector,'—');
    for(const selector of ['[data-community-extra-metrics]','[data-community-chart]','[data-community-locations]']) qs(selector)?.replaceChildren();
    setOptionalText('[data-community-analytics-evidence]',message);
  };
  const renderAnalytics = (payload) => {
    const a=payload.analytics||{}, s=a.summary||{}, p=a.players||{}, perf=payload.performance||{};
    setOptionalText('[data-community-map-name]',payload.map_name||'Current server');
    setOptionalText('[data-community-online]',Number(p.online||0).toLocaleString());
    setOptionalText('[data-community-profiles]',Number(p.profiles||0).toLocaleString());
    setOptionalText('[data-community-activity]',Number(s.activity||0).toLocaleString());
    setOptionalText('[data-community-participants]',Number(s.unique_participants||0).toLocaleString());
    const nasdara = payload.map_key === 'badlands';
    const confirmed = a.activity_metric === 'recorded_pvp_kills';
    if(nasdara && !confirmed){
      setOptionalText('[data-community-activity]','—');
      setOptionalText('[data-community-participants]','—');
    }
    setOptionalText('[data-community-activity-label]',nasdara?'Recorded PvP Kills':'Activity');
    setOptionalText('[data-community-participants-label]',nasdara?'Distinct Recorded Killers':'Participants');
    setOptionalText('[data-community-activity-detail]',nasdara?'Non-removed ADM kill records':'Recorded events');
    setOptionalText('[data-community-participants-detail]',nasdara?'Distinct PSNs across the selected period':'Recorded participants');
    setOptionalText('[data-community-analytics-title]',String(a.days || analyticsDays)+'-Day Operational View');
    setOptionalText('[data-community-analytics-evidence]',nasdara && !confirmed?'Nasdara activity totals are unavailable from the current API.':(a.period_start && a.period_end ? 'Rolling period · '+fmtSydney(a.period_start)+' – '+fmtSydney(a.period_end)+' (Sydney time). Daily chart buckets use UTC. Last refreshed '+fmtSydney(payload.checked_at)+'.' : 'Recorded ledger totals · last refreshed '+fmtSydney(payload.checked_at)));

    const extra=qs('[data-community-extra-metrics]');
    if(extra){
      const rows=payload.map_key==='chernarus'
        ? [['Discoveries',s.discoveries||0,'Passport discoveries'],['Operations',s.operations_completed||0,'Completed journeys']]
        : [['Recently Seen Profiles',p.recently_seen_profiles??'—','Last seen within selected period'],['New Profiles',p.new_profiles??'—','First recorded join within selected period'],['Tracked Playtime',`${Number(p.tracked_playtime_hours||0).toLocaleString()}h`,'Lifetime server profile total']];
      extra.innerHTML=rows.map(([label,value,detail])=>`<div class="community-metric"><span>${esc(label)}</span><strong>${esc(value)}</strong><small>${esc(detail)}</small></div>`).join('');
    }
    const perfEl=qs('[data-community-performance]');
    if(perfEl){const avg=perf.average_fps??perf.avg_fps??perf.average??null;const samples=Number(perf.samples||0);perfEl.innerHTML=perf.available===false?'<strong>FPS telemetry unavailable</strong><small>No supported FPS feed for this server.</small>':`<strong>${avg!==null&&Number.isFinite(Number(avg))?`${Number(avg).toFixed(1)} FPS`:'Awaiting samples'}</strong><small>${samples} server performance samples in the last 24 hours</small>`;}
    const timeline=a.timeline||[]; const max=Math.max(1,...timeline.map(r=>Number(r.activity||0))); const chart=qs('[data-community-chart]');
    if(chart) chart.innerHTML=timeline.map(r=>{const n=Math.max(0,Number(r.activity)||0);return `<div class="community-chart-column" tabindex="0" aria-label="${esc(r.day)}: ${n} recorded events" title="${esc(r.day)}: ${n} recorded events"><i class="community-chart-bar" style="height:${Math.round(n/max*100)}%;min-height:${n?3:0}px"></i><small>${esc(String(r.day||'').slice(5))}</small></div>`;}).join('')||'<p class="community-empty">No activity has been recorded in this period yet.</p>';
    const locations=qs('[data-community-locations]');
    if(locations && nasdara && a.location_analytics_available!==true) locations.textContent='Location-level activity is unavailable from the current Nasdara ledger. No locations have been inferred.';
    else if(locations) locations.innerHTML=(a.top_locations||[]).map((r,i)=>`<div class="community-row"><span>${i+1}</span><strong>${esc(r.name||r.location_key||'Location')}</strong><b>${Number(r.activity||0).toLocaleString()}</b><small>${Number(r.participants||0)} participants</small></div>`).join('')||'<p class="community-empty">Location analytics will appear as activity is recorded.</p>';
  };

  const isBadlandsEvent = e => Boolean(e?.ongoing) && e?.end_condition === 'badlands_playstation_release';
  const eventEnding = e => isBadlandsEvent(e) ? (e.status === 'completed' ? 'Ended after Admin confirmed the Badlands PlayStation release' : 'Ends when Badlands officially releases on PlayStation') : (e?.status === 'completed' ? 'Event ended' : '♾️ Ongoing — Admin ends');
  const eventLabel = e => e.ongoing || e.event_type==='campaign' ? 'Ongoing Event'  : String(e.event_type||'custom').replaceAll('_',' ');
  const eventHasRewards = e => {
    if (e.rewards_enabled !== null && e.rewards_enabled !== undefined)
      return e.rewards_enabled === true || e.rewards_enabled === 1 || String(e.rewards_enabled).toLowerCase() === 'true';
    return ['attendance_xp','attendance_money','winner_xp','winner_money'].some(k=>Number(e[k]||0)>0)
      || (e.reward_categories||[]).some(r=>Number(r?.money||0)>0||Number(r?.xp||0)>0);
  };
  const accountSignupMap = () => new Map((accountPayload?.signups||[]).map(s => [Number(s.run_id), s]));
  const renderEvents = (events=[]) => {
    if(['staff','owner'].includes(dashboardAccessLevel)&&adminPayload)events=adminPayload.runs||events;
    events=window.WWZRaidWeekends?.mergeEvents?.(events,window.WWZServerContext?.getSelectedServer?.())||events;
    const el=qs('[data-community-events]'); if(!el)return;
    const signupMap=accountSignupMap();
    el.innerHTML=events.map(e=>{
      const own=signupMap.get(Number(e.id)); const signupEnabled=Boolean(e.signup_enabled); const capacity=Number(e.capacity||0); const registered=Number(e.registered_count||0); const wait=Number(e.waitlist_count||0);
      const signupText=e.event_type==='vehicle_wipe'?'Planned maintenance · No registration':
        signupEnabled?`${registered}${capacity?` / ${capacity}`:''} going${wait?` · ${wait} waitlisted`:''}`:'Signups disabled';
      const reward=eventHasRewards(e)?rewardsText(e):''; const img=e.banner_url?`<img class="community-event-banner" src="${esc(e.banner_url)}" alt="" loading="lazy">`:'';
      let action='';
      if(token() && signupEnabled && ['scheduled','active'].includes(e.status) && (e.visibility!=='hidden'||e.published_at)){
        if(own && ['registered','waitlisted','attended'].includes(String(own.status))) action=`<button class="secondary-action compact-action" data-event-withdraw="${Number(e.id)}" type="button">Withdraw (${esc(String(own.status).replace('_',' '))})</button>`;
        else action=`<button class="primary-action compact-action" data-event-signup="${Number(e.id)}" type="button">${capacity&&registered>=capacity?'Join Waitlist':'Sign Up'}</button>`;
      }
      const mapLink=eventMapUrl(e);
      return `<article class="community-event-card community-event-rich" data-event-id="${Number(e.id)}" data-status="${esc(e.status)}">${img}<div class="community-event-top"><div><span class="community-tag ${esc(e.status)}">${esc(e.lifecycle_state||e.status)}</span><span class="community-tag">${esc(e.map_key||overview?.map_key)}</span>${e.category?`<span class="community-tag community-category">${esc(e.category)}</span>`:''}<h4><button class="secondary-action" data-event-details="${Number(e.id)}" type="button">${esc(e.title)}</button></h4></div><b>${esc(fmtDate(e.starts_at))}</b></div><p>${esc(e.description||'Community event')}</p><div class="community-event-meta"><span>📍 ${esc(e.location_label||'Server-wide')}</span>${e.loadout_label?`<span>🎒 ${esc(e.loadout_label)}</span>`:''}<span>👥 ${esc(signupText)}</span><span>${e.ongoing?esc(eventEnding(e)):`Ends ${esc(fmtDate(e.ends_at))}`}</span></div>${reward?`<div class="community-event-rewards"><strong>Rewards</strong><span>${esc(reward)}</span></div>`:''}${e.setup_text?`<details class="community-event-rules"><summary>Event setup</summary><p>${esc(e.setup_text)}</p></details>`:''}${e.rules_text?`<details class="community-event-rules"><summary>Event rules</summary><p>${esc(e.rules_text)}</p></details>`:''}<div class="community-actions">${mapLink?`<a class="secondary-action compact-action" href="${esc(mapLink)}">View on WWZ Map</a>`:''}${action}</div></article>`;
    }).join('')||'<p class="community-empty">No scheduled community events right now.</p>';
    setOptionalText('[data-community-event-count]',String(events.length));
    mountEventFilter(el, 'events', '[data-event-id]', 'Find Events');
    renderCalendar(events);
    el.querySelectorAll('[data-event-details]').forEach(b=>b.addEventListener('click',()=>showEvent(events.find(e=>Number(e.id)===Number(b.dataset.eventDetails)))));
    el.querySelectorAll('[data-event-signup]').forEach(btn=>btn.addEventListener('click',()=>memberEventAction('signup',Number(btn.dataset.eventSignup))));
    el.querySelectorAll('[data-event-withdraw]').forEach(btn=>btn.addEventListener('click',()=>memberEventAction('withdraw',Number(btn.dataset.eventWithdraw))));
  };

  const partitionSignups = rows => {
    const active = [], history = [];
    for (const row of Array.isArray(rows) ? rows : []) {
      if (!row || typeof row !== 'object') continue;
      if (row.status !== 'withdrawn' && ['scheduled','active'].includes(row.run_status)) active.push(row);
      else history.push(row);
    }
    return {active, history};
  };
  const displaySignupStatus = value => String(value || 'Not Recorded').replaceAll('_',' ').replace(/\b\w/g, c => c.toUpperCase());
  const renderMySignups = () => {
    const el=qs('[data-community-my-signups]'); if(!el)return;
    if(!token()){el.innerHTML='<p class="community-empty">Sign in with Discord to register for community events.</p>';setOptionalText('[data-community-my-count]','0');return;}
    if (!accountPayload) { el.textContent = 'Loading registrations for the selected server…'; setOptionalText('[data-community-my-count]','—'); return; }
    const {active:activeRows, history:historyRows}=partitionSignups(accountPayload.signups);
    setOptionalText('[data-community-my-count]',String(activeRows.length));
    el.innerHTML=activeRows.map(s=>`<article class="community-template-card"><div class="community-event-top"><strong>${esc(s.title||'Event')}</strong><span class="community-tag ${esc(s.status)}">${esc(String(s.status||'registered').replace('_',' '))}</span></div><small>${esc(fmtDate(s.starts_at))} · ${esc(s.location_label||'Server-wide')}</small><div class="community-actions"><button class="secondary-action compact-action" data-my-withdraw="${Number(s.run_id)}" type="button">Withdraw</button></div></article>`).join('')||'<p class="community-empty">You have no active event registrations.</p>';
    el.querySelectorAll('[data-my-withdraw]').forEach(btn=>btn.addEventListener('click',()=>memberEventAction('withdraw',Number(btn.dataset.myWithdraw))));
    const historyPanel = document.createElement('details');
    historyPanel.className = 'community-template-card';
    historyPanel.style.gridColumn = '1 / -1';
    const heading = document.createElement('summary');
    heading.textContent = 'Registration History (' + historyRows.length + ')';
    const note = document.createElement('small');
    note.textContent = 'Records returned for this server and account. Registration does not confirm attendance, victory or payment.';
    historyPanel.append(heading, note);
    if (!historyRows.length) {
      const empty = document.createElement('p');
      empty.className = 'community-empty';
      empty.textContent = 'No historical registrations returned.';
      historyPanel.append(empty);
    }
    historyRows.slice().sort((a,b)=>(Date.parse(b.starts_at)||0)-(Date.parse(a.starts_at)||0)).forEach(row=>{
      const card = document.createElement('div');
      card.className = 'community-history-row';
      const title = document.createElement('strong');
      title.textContent = row.title || 'Event';
      const state = document.createElement('span');
      state.textContent = 'Registration: ' + displaySignupStatus(row.status) + ' · Event: ' + displaySignupStatus(row.run_status);
      const when = document.createElement('small');
      when.textContent = fmtDate(row.starts_at);
      card.append(title, state, when);
      const outcomes = [];
      if (row.attended_at || row.status === 'attended') outcomes.push('Attendance Recorded');
      if (row.published_winner === 1 || row.published_winner === true) outcomes.push('Published Winner');
      if (row.reward_paid_at) outcomes.push('Attendance Reward Marked Paid · ' + fmtDate(row.reward_paid_at));
      if (row.winner_reward_paid_at) outcomes.push('Winner Reward Marked Paid · ' + fmtDate(row.winner_reward_paid_at));
      if (outcomes.length) {
        const result = document.createElement('small');
        result.textContent = outcomes.join(' | ');
        card.append(result);
      }
      historyPanel.append(card);
    });
    el.append(historyPanel);
  };

  const renderResults = (results=[]) => {
    const el=qs('[data-community-results]'); if(!el)return;
    setOptionalText('[data-community-result-count]',String(results.length));
    const podium=(rows)=>Array.isArray(rows)&&rows.length?`<div class="wwz-event-podium">${rows.slice(0,3).map((entry,i)=>`<span><b>#${i+1}</b> ${esc(entry.name||'Unknown')} · ${money(entry.score)} pts</span>`).join('')}</div>`:'';
    el.innerHTML=results.map(r=>`<article class="community-result-card"><div class="community-event-top"><strong>${esc(r.title||'Event')}</strong><span class="community-tag completed">result</span></div>${r.winner_name?`<p><b>Winner:</b> ${esc(r.winner_name)}</p>`:''}<p>${esc(r.result_summary||'Results published.')}</p>${r.standings?.teams?.length?`<h5>Top teams</h5>${podium(r.standings.teams)}`:''}${r.standings?.individuals?.length?`<h5>Top survivors</h5>${podium(r.standings.individuals)}`:''}<small>${esc(fmtDate(r.result_published_at||r.ends_at))}</small></article>`).join('')||'<p class="community-empty">No published event results yet.</p>';
    mountEventFilter(el, 'results', '.community-result-card', 'Find Published Results');
  };

  const renderTopics = (push={}) => {
    const list=qs('[data-community-topics]'); if(!list)return;
    const state=qs('[data-community-push-state]');
    if (!token() || !preferencePayload) {
      list.replaceChildren();
      if (state) state.textContent = token() ? 'Loading notification preferences for the selected server…' : 'Sign in with Discord to manage your notification preferences.';
      for(const selector of ['[data-community-enable-push]','[data-community-save-push]','[data-community-disable-push]']) {
        const control=qs(selector); if(control)control.disabled=true;
      }
      return;
    }
    for(const selector of ['[data-community-enable-push]','[data-community-save-push]','[data-community-disable-push]']) {
      const control=qs(selector); if(control)control.disabled=false;
    }
    const enabled=new Set(push.topics||[]); const available=push.available_topics||Object.keys(topicLabels);
    list.innerHTML=available.map(topic=>{const [label,detail]=topicLabels[topic]||[topic,topic];return `<label class="community-topic"><input type="checkbox" data-community-topic="${esc(topic)}" ${enabled.has(topic)?'checked':''}><span><strong>${esc(label)}</strong><small>${esc(detail)}</small></span></label>`;}).join('');
    if(state) {
      state.textContent=!push.server_enabled?'Web Push is unavailable: Railway VAPID keys are not configured.':push.subscribed?`Account has ${Number(push.devices||0)} registered browser device(s). Current-device delivery is not verified.`:'Available on supported browsers after you opt in.';
      if(push.subscribed && Number.isInteger(push.devices_with_confirmed_delivery) && Number.isInteger(push.devices_with_delivery_errors)) {
        const diagnostics=document.createElement('small');
        diagnostics.style.display='block';
        diagnostics.textContent=`Previous successful delivery: ${push.devices_with_confirmed_delivery} device(s). Recorded delivery errors: ${push.devices_with_delivery_errors} device(s).`;
        state.append(diagnostics);
      }
    }
  };

  const loadOverview = async () => { const epoch=++overviewEpoch; const days=analyticsRange?analyticsDays:14; const result=await request(`${API.overview}?days=${days}`); if(epoch!==overviewEpoch)return; overview=result; renderAnalytics(overview); renderResults(overview.results||[]); renderEvents(overview.events||[]);const id=Number(new URLSearchParams(location.search).get('event'));if(id&&!document.querySelector('[data-event-dialog]')){const e=(overview.events||[]).find(e=>Number(e.id)===id);if(e){showEvent(e);const url=new URL(location);url.searchParams.delete('event');history.replaceState(null,'',url);}} };
  const loadAccountEvents = async () => { if(!token()){accountPayload=null;renderMySignups();renderEvents(overview?.events||[]);return;} accountPayload=await request(API.accountEvents,{},true);renderMySignups();renderEvents(overview?.events||[]); };
  const memberEventAction = async (action, runId) => {
    const context = captureContext();
    try {
      const r=await request(API.accountEventAction,{method:'POST',body:JSON.stringify({action,run_id:runId})},true);
      setStatus(r.message||'Event registration updated.','success');
    } catch(e) { if(contextMatches(context))setStatus(e.message,'error'); return false; }
    const refreshResults=await Promise.allSettled([loadAccountEvents(),loadOverview()]);
    if(contextMatches(context)&&refreshResults.some(r=>r.status==='rejected'))setStatus('Registration saved; refresh the event data to see the latest state.','error');
    return contextMatches(context);
  };

  const loadPreferences = async () => { if(!token()){preferencePayload=null;renderTopics();return;} preferencePayload=await request(API.preferences,{},true);renderTopics(preferencePayload.push||{}); };
  const loadAdmin = async () => {
    if(!['staff','owner'].includes(dashboardAccessLevel)||!token()) return;
    adminPayload=await request(API.admin,{},true);renderPlanner(adminPayload);
    if (!plannerForm || !window.WWZDedicatedWorkspace) return;
    const query = new URLSearchParams(location.search);
    const planDate = query.get('plan_date');
    const runId = Number(query.get('edit_run_id') || 0);
    if (planDate && /^\d{4}-\d{2}-\d{2}$/.test(planDate)) {
      applyPreset('custom');
      plannerForm.elements.starts_at.value = planDate + 'T18:00';
      plannerForm.elements.ends_at.value = planDate + 'T19:00';
    } else if (runId > 0 && Number.isSafeInteger(runId)) {
      editRun(runId, query.get('copy_run') === '1');
    }
    if (planDate || runId) {
      const clean = new URL(location.href);
      for (const key of ['plan_date','edit_run_id','copy_run']) clean.searchParams.delete(key);
      history.replaceState(history.state, '', clean.pathname + clean.search + clean.hash);
    }
  };

  const urlBase64ToUint8Array = (base64String) => {const padding='='.repeat((4-base64String.length%4)%4);const base64=(base64String+padding).replace(/-/g,'+').replace(/_/g,'/');const rawData=atob(base64);return Uint8Array.from([...rawData].map(c=>c.charCodeAt(0)));};
  const selectedTopics = () => [...root.querySelectorAll('[data-community-topic]:checked')].map(el=>el.dataset.communityTopic);
  const ensurePushSubscription = async () => {if(!('serviceWorker'in navigator)||!('PushManager'in window)||!('Notification'in window))throw new Error('This browser does not support Web Push.');if(!preferencePayload?.push?.server_enabled)throw new Error('Web Push is waiting for Railway VAPID configuration.');const context=captureContext();const topics=selectedTopics();const permission=await Notification.requestPermission();if(permission!=='granted')throw new Error('Browser notification permission was not granted.');const registration=await navigator.serviceWorker.ready;assertContext(context);let subscription=await registration.pushManager.getSubscription();assertContext(context);if(!subscription)subscription=await registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:urlBase64ToUint8Array(preferencePayload.push.public_key)});assertContext(context);await request(API.preferencesAction,{method:'POST',body:JSON.stringify({action:'subscribe',subscription:subscription.toJSON(),topics})},true);};
  const savePreferences = async () => request(API.preferencesAction,{method:'POST',body:JSON.stringify({action:'preferences',topics:selectedTopics()})},true);
  const disablePush = async () => {let endpoint='';if('serviceWorker'in navigator){const registration=await navigator.serviceWorker.ready;const sub=await registration.pushManager?.getSubscription();if(sub){endpoint=sub.endpoint;await sub.unsubscribe();}}await request(API.preferencesAction,{method:'POST',body:JSON.stringify({action:'unsubscribe',endpoint})},true);};

  const plannerForm=qs('[data-community-template-form]'); const locationForm=qs('[data-community-location-form]'); const loadoutForm=qs('[data-community-loadout-form]');
  const optionList=(rows,label='name')=>rows.filter(r=>r.enabled).map(r=>`<option value="${Number(r.id)}">${esc(r[label]||r.name)}</option>`).join('');
  const rewardLines=(rows=[])=>(Array.isArray(rows)?rows:[]).map(r=>`${r.label||'Reward'} | ${Number(r.money||0)} | ${Number(r.xp||0)}`).join('\n');
  const parseRewardLines=(value='')=>String(value||'').split(/\r?\n/).map(line=>line.trim()).filter(Boolean).slice(0,12).map(line=>{const [label,moneyValue='0',xpValue='0']=line.split('|').map(v=>v.trim());return {label,money:Number(String(moneyValue).replace(/[$,]/g,''))||0,xp:Number(String(xpValue).replace(/[,]/g,''))||0};}).filter(r=>r.label);
  const EVENT_PRESETS={
    // Nasdara-only event ideas use existing custom Event Planner routes.
    // No automated payouts, fabricated map points or inferred group attendance.
    nasdara_desert_relief:{name:'Desert Relief Run',title:'☣ WORLD WAR Z — DESERT RELIEF RUN',category:'Cooperative PvE',event_type:'custom',duration_minutes:120,location_source:'serverwide',signup_enabled:true,ping_everyone:false,attendance_money:0,attendance_xp:0,winner_money:0,winner_xp:0,description:'Teams transport survival supplies to an Admin-chosen meeting point on Nasdara. Route and supply requirements are announced before the event.',setup_text:'Admins choose and verify a safe starting location, destination and delivery supplies before publication. Survivors may travel together by road or on foot. Admins verify completion in-game; no automatic attendance detection or delivery processing occurs.',rules_text:'Normal PvE rules apply outside military areas. Military areas remain PvP zones. Do not raid, steal another team’s delivery or obstruct other survivors. Admin verdicts determine completion.',reward_categories:[]},
    nasdara_rescue_patrol:{name:'Survivor Rescue Patrol',title:'🩺 WORLD WAR Z — SURVIVOR RESCUE PATROL',category:'Cooperative PvE',event_type:'custom',duration_minutes:90,location_source:'serverwide',signup_enabled:true,ping_everyone:false,attendance_money:0,attendance_xp:0,winner_money:0,winner_xp:0,description:'Search, reach and assist an Admin-designated survivor with medical supplies and transportation.',setup_text:'An Admin designates a real, verified Nasdara meeting area and the rescue objective. Participants bring their own medical kits, communication and transport. Staff verify the rescue and any supplies exchanged; this event does not simulate a player or location automatically.',rules_text:'Protect the rescue team. No non-consensual PvP outside military zones. Respect military-area PvP and ordinary vehicle/base rules. No automatic rewards or system-generated rescue target.',reward_categories:[]},
    nasdara_shelter_challenge:{name:'Shelter & Settlement Challenge',title:'🏕 WORLD WAR Z — SHELTER CHALLENGE',category:'Cooperative PvE',event_type:'custom',duration_minutes:180,location_source:'serverwide',signup_enabled:true,ping_everyone:false,attendance_money:0,attendance_xp:0,winner_money:0,winner_xp:0,description:'Teams demonstrate a practical desert shelter, safe hydration and cooperative building. Staff judge the result.',setup_text:'Admins choose an allowed Nasdara site and announce approved materials. Teams build or demonstrate shelter plans without damaging existing property. Admins inspect the site and record results through the existing Event Desk.',rules_text:'PvE base and property rules remain in force. Use only permitted build locations. No raiding, blocking public access or placing structures within protected zones. All participation is reviewed by staff.',reward_categories:[]},
    nasdara_military_recon:{name:'Military Recon Clash',title:'🎯 WORLD WAR Z — MILITARY RECON CLASH',category:'Military PvP',event_type:'custom',duration_minutes:120,location_source:'killzone',signup_enabled:true,ping_everyone:false,attendance_money:0,attendance_xp:0,winner_money:0,winner_xp:0,description:'Teams compete to scout and hold a specified military objective inside an existing, verified Nasdara PvP KILLZONE.',setup_text:'Admins must select an existing verified Nasdara military PvP KILLZONE, establish start/finish signals, and manually validate reconnaissance checkpoints and event results. No new map coordinates or PvP boundaries are created.',rules_text:'Combat is permitted only inside the selected military PvP zone under current server rules. Do not pursue or attack participants outside the PvP boundary. Admins validate all scores and results. Participation does not trigger automatic XP/cash.',reward_categories:[]},
    campaign:{name:'Ongoing Event',title:'⚔️ ROAD TO BADLANDS: TOTAL CHAOS',category:'Community Event',event_type:'campaign',ongoing:true,end_condition:'badlands_playstation_release',duration_minutes:0,location_source:'serverwide',visibility:'public',signup_enabled:false,announce_on_schedule:true,ping_everyone:false,reminder_minutes:0,second_reminder_minutes:0,description:'Chernarus-wide PvP and 24/7 base raiding until further notice.',rules_text:'Full-map PvP and base/container damage are enabled. Base raiding is allowed 24/7. Cheating and exploits are prohibited. The Trader is protected and off-limits. Livonia remains unchanged.',reward_categories:[]},
    custom:{name:'Custom Event',title:'WORLD WAR Z EVENT',event_type:'custom',duration_minutes:60,location_source:'serverwide',signup_enabled:true},
    demolition_derby:{name:'Demolition Derby',title:'🎉 DEMOLITION DERBY EVENT 🎉',category:'Demolition Derby',event_type:'demolition_derby',duration_minutes:120,restart_minutes_before:5,location_source:'custom',signup_enabled:true,ping_everyone:true,attendance_money:50000,winner_money:750000,setup_text:'Vehicle Provided: Olgas\nObjective: Be the last car standing to claim victory!\nOnce the server is back online, strip your character of all gear and respawn at the event location with the event loadout.\nThe event area may be confined to prevent players bringing weapons or outside equipment into the event.',description:'We’re hosting a Demolition Derby event!',rules_text:'🚫 No guns are allowed!\n👮 Only admins & event security may carry weapons.\n💀 Arriving geared or armed will result in removal from the event.\n📢 Follow all admin instructions at all times.',reward_categories:[{label:'Winner',money:750000,xp:0},{label:'Participation',money:50000,xp:0}]},
    pvp_event:{name:'PvP Event',title:'🎯 WORLD WAR Z PVP EVENT',category:'PvP Event',event_type:'pvp_event',duration_minutes:360,restart_minutes_before:5,location_source:'killzone',signup_enabled:true,ping_everyone:true,attendance_money:50000,winner_money:750000,setup_text:'PvP event inside the selected configured KILLZONE. Follow the event loadout and spawn instructions announced by Admin.',rules_text:'Remain inside the selected PvP KILLZONE.\nFollow all Admin instructions and event-specific loadout rules.',reward_categories:[{label:'Longest Kill',money:1000000,xp:0},{label:'Most Kills 1st Place',money:750000,xp:0},{label:'Most Kills 2nd Place',money:500000,xp:0},{label:'Most Kills 3rd Place',money:250000,xp:0},{label:'Participation',money:50000,xp:0}]},
    fight_night:{name:'Fight Night',title:'🥊 WORLD WAR Z FIGHT NIGHT',category:'Fight Night',event_type:'fight_night',duration_minutes:120,restart_minutes_before:5,location_source:'custom',signup_enabled:true,ping_everyone:true,setup_text:'Tournament-style fights. Admins will organise brackets and call competitors forward.',rules_text:'No outside weapons or gear.\nStay outside the arena until called.\nFollow Admin instructions.',reward_categories:[{label:'Champion',money:750000,xp:0},{label:'Participation',money:50000,xp:0}]},
    capture_the_flag:{name:'Capture The Flag',title:'🚩 WORLD WAR Z CAPTURE THE FLAG',category:'Capture The Flag',event_type:'capture_the_flag',duration_minutes:180,restart_minutes_before:5,location_source:'killzone',signup_enabled:true,ping_everyone:true,setup_text:'Teams compete to capture the opposing flag and return it to their base.',rules_text:'Stay inside the event area.\nUse only the event-approved loadout.\nFollow Admin calls for rounds and resets.',reward_categories:[{label:'Winning Team Member',money:500000,xp:0},{label:'Participation',money:50000,xp:0}]},
    scavenger_hunt:{name:'Scavenger Hunt',title:'🔎 WORLD WAR Z SCAVENGER HUNT',category:'Scavenger Hunt',event_type:'scavenger_hunt',duration_minutes:180,location_source:'custom',signup_enabled:true,ping_everyone:true,setup_text:'Follow the clues, find the required locations/items, and report back as instructed.',rules_text:'No exploiting or sharing answers publicly.\nFollow Admin instructions for proof and completion.',reward_categories:[{label:'Winner',money:750000,xp:0},{label:'Participation',money:50000,xp:0}]},
    hunt_admins:{name:'Hunt The Admins',title:'🧟 HUNT THE ADMIN CANNIBALS',category:'Hunt The Admins',event_type:'hunt_admins',duration_minutes:180,location_source:'custom',signup_enabled:true,ping_everyone:true,setup_text:'Track down the Admin targets and complete the hunt under the announced event conditions.',rules_text:'Follow the event boundary and weapon rules.\nAdmin targets may fight back.\nFollow all event instructions.',reward_categories:[{label:'Successful Hunter',money:750000,xp:0},{label:'Participation',money:50000,xp:0}]},
    raid_weekend:{name:'Fortnightly Nasdara PvE Raid Weekend',title:'💥 WORLD WAR Z RAID WEEKEND',category:'Raid Weekend',event_type:'raid_weekend',duration_minutes:2880,visibility:'public',publish_lead_minutes:0,location_source:'serverwide',signup_enabled:false,announce_on_schedule:false,ping_everyone:false,reminder_minutes:0,second_reminder_minutes:0,description:'Every second Friday 7 PM to Sunday 7 PM Sydney time, starting 6 November 2026. Full-map PvP and base raiding apply on Nasdara PvE only.',setup_text:'Admins separately enable and restore PvP, base and container damage. Calendar entry does not change Nitrado settings.',rules_text:'Follow published raid rules and Admin instructions. Normal PvE rules return after each raid weekend.',reward_categories:[]}
  };
  const setFriendlyValue=(field,value)=>{if(!field)return;const next=String(value??'');if(field.tagName==='SELECT'&&next&&!Array.from(field.options).some(option=>option.value===next)){const timingFields=new Set(['duration_minutes','publish_lead_minutes','restart_minutes_before','reminder_minutes','second_reminder_minutes']);const option=document.createElement('option');option.value=next;option.textContent=timingFields.has(field.name)?`Custom (${next} minutes)`:`Current value (${next})`;option.dataset.dynamicOption='';field.append(option);}field.value=next;};
  const setPresetSelection=(key='')=>root.querySelectorAll('[data-event-preset]').forEach(btn=>btn.classList.toggle('is-selected',btn.dataset.eventPreset===key));
  const nextRoundedHour=()=>{const d=new Date();d.setMinutes(0,0,0);d.setHours(d.getHours()+1);return localInput(d);};
  const syncLocationFields=()=>{if(!plannerForm)return;const source=plannerForm.elements.location_source?.value||'serverwide';root.querySelectorAll('[data-event-location-block]').forEach(el=>{el.hidden=el.dataset.eventLocationBlock!==source;});};
  const syncEventOptionFields = () => {
    if(!plannerForm)return;
    const E=plannerForm.elements;
    const restart=Boolean(E.restart_enabled?.checked);
    const rewards=Boolean(E.rewards_enabled?.checked);
    const restartFields=qs('[data-event-restart-fields]');if(restartFields)restartFields.hidden=!restart;
    const rewardFields=qs('[data-event-reward-fields]');if(rewardFields)rewardFields.hidden=!rewards;
    // Never leave a hidden restart lead that could be accidentally submitted.
    if(!restart&&E.restart_minutes_before)E.restart_minutes_before.value='0';
  };
  const syncEndFromDuration=(force=false)=>{if(!plannerForm)return;const E=plannerForm.elements;const ongoing=Number(E.duration_minutes?.value)===0;const condition=qs('[data-event-end-condition-field]');if(condition)condition.hidden=!ongoing;if(!ongoing&&E.end_condition)E.end_condition.value='manual';const hint=qs('[data-event-duration-help]');if(hint)hint.textContent=ongoing?(E.end_condition?.value==='badlands_playstation_release'?'No automatic end date. After the official PlayStation release, confirm it in the Admin Event Planner.':'No automatic end date. Use End Event in the event list when ready.'):'Timed events finish automatically. Ongoing events stay live until an Admin ends them.';if(E.ends_at)E.ends_at.disabled=ongoing;if(!E.starts_at?.value)return;if(ongoing){E.ends_at.value='';return;}if(!force&&plannerForm.dataset.endManual==='1')return;const duration=Math.max(10,Number(E.duration_minutes?.value||60));const start=new Date(E.starts_at.value);if(Number.isNaN(start.getTime()))return;E.ends_at.value=localInput(new Date(start.getTime()+duration*60000));};
  plannerForm?.elements.restart_enabled?.addEventListener('change',()=>{if(plannerForm.elements.restart_enabled.checked&&Number(plannerForm.elements.restart_minutes_before.value||0)===0)plannerForm.elements.restart_minutes_before.value='5';syncEventOptionFields();});
  plannerForm?.elements.rewards_enabled?.addEventListener('change',syncEventOptionFields);
  const resetAdvancedState=()=>{const advanced=qs('[data-event-advanced]');if(advanced)advanced.open=false;plannerForm?.removeAttribute('data-end-manual');};
  const applyPreset=(key)=>{let preset=EVENT_PRESETS[key];if(!preset||!plannerForm)return;if(key.startsWith('nasdara_')&&String(adminPayload?.map_key||overview?.map_key||window.WWZServerContext?.getMapKey()||'').toLowerCase()!=='badlands'){setStatus('Select the Nasdara server to use this event preset.','error');return;}if(key==='campaign'&&window.WWZServerContext?.getMapKey()!=='chernarus')preset={...preset,end_condition:'manual',title:'WORLD WAR Z — ONGOING EVENT',description:'An ongoing event for the selected WWZ server, ending only when an Admin ends it.',rules_text:'Follow all current server rules and Admin instructions.'};clearTemplate();const E=plannerForm.elements;for(const [k,v] of Object.entries(preset)){if(k==='reward_categories'||k==='ongoing')continue;if(E[k]&&typeof v!=='boolean')setFriendlyValue(E[k],v);}E.signup_enabled.checked=preset.signup_enabled!==false;E.announce_on_schedule.checked=preset.visibility!=='hidden';E.ping_everyone.checked=Boolean(preset.ping_everyone);E.enabled.checked=true;if(E.reward_money)E.reward_money.value=preset.attendance_money||0;if(E.winner_reward_money)E.winner_reward_money.value=preset.winner_money||0;if(E.reward_categories)E.reward_categories.value=rewardLines(preset.reward_categories);
    E.restart_enabled.checked=Number(preset.restart_minutes_before||0)>0;
    E.rewards_enabled.checked=eventHasRewards(preset);
    syncEventOptionFields();if(E.name)E.name.value='';if(!E.starts_at.value)E.starts_at.value=nextRoundedHour();syncEndFromDuration(true);syncLocationFields();setPresetSelection(key);plannerForm.scrollIntoView({behavior:'smooth',block:'start'});setStatus(`${preset.name} loaded. Set the start and location, then preview, save a draft or schedule it.`,'success');};
  const renderRaidPanel = (state = null) => {
    const raid = state || {};
    const owner = dashboardAccessLevel === 'owner';
    const live = Boolean(state && state.eligible === true);
    const fallbackWindow = window.WWZRaidWeekends?.forServer?.(window.WWZServerContext?.getSelectedServer?.(), Date.now(), 1)?.[0];
    const raidControls = qs('[data-raid-damage-controls]');
    const raidServer = window.WWZServerContext?.getSelectedServer?.();
    const raidEligible = raidServer?.map_key === 'badlands' && raidServer?.gameplay_mode === 'pve';
    if (raidControls) raidControls.hidden = !(owner && raidEligible);
    for (const selector of ['[data-raid-preflight-result]', '[data-raid-recovery-result]', '[data-raid-restoration-result]']) {
      const output = qs(selector);
      if (output && output.dataset.serverScope !== selectedScope()) {
        output.hidden = true;
        output.textContent = '';
        output.dataset.serverScope = selectedScope();
      }
    }
    const restorationPanel = qs('[data-raid-restoration-panel]');
    if (restorationPanel) restorationPanel.hidden = !(owner && raidEligible && live && raid.owner_restoration_review_available === true);
    const restorationButton = qs('[data-raid-restoration-confirm]');
    if (restorationButton) {
      restorationButton.hidden = !(owner && raidEligible && live && raid.owner_restoration_review_available === true);
      restorationButton.disabled = !live;
      restorationButton.dataset.windowStart = String(raid.owner_restoration_review_window || '');
    }
    const raidToggle = qs('[data-raid-damage-toggle]');
    if (raidToggle) {
      raidToggle.textContent = !live ? 'Waiting for live status' : raid.enabled ? 'Disable future raid starts' : 'Enable raid damage & restarts';
      raidToggle.dataset.enabled = String(Boolean(raid.enabled));
    }
    const raidFormatPhase = (phase) => ({
      done: 'Nitrado restart accepted (reboot not independently verified)',
      claimed: 'Change started — confirmation pending',
      restart_requested: 'Restart submitted — confirmation pending',
      attention_required: 'Needs manual verification'
    }[phase] || 'Not attempted');
    const raidNext = qs('[data-raid-next-window]');
    if (raidNext) raidNext.textContent = raid.next_start && raid.next_end
      ? fmtSydney(raid.next_start) + ' — ' + fmtSydney(raid.next_end) + ' (Sydney time)'
      : fallbackWindow ? fmtSydney(fallbackWindow.starts_at) + ' — ' + fmtSydney(fallbackWindow.ends_at) + ' (local schedule; live status unavailable)' : 'Schedule temporarily unavailable';
    const raidPhases = qs('[data-raid-phase-readout]');
    if (raidPhases) raidPhases.textContent = 'Recorded actions for the current/latest weekend: opening '
      + raidFormatPhase(raid.start_phase) + ' · restoration ' + raidFormatPhase(raid.end_phase) + '.';
    const observedRestart = qs('[data-raid-restart-observation]');
    if (observedRestart) observedRestart.textContent =
      'Nitrado restart observation — opening: ' + raidRestartObservationLabel(raid.start_restart_observation)
      + ' · restoration: ' + raidRestartObservationLabel(raid.end_restart_observation)
      + '. Online observation does not prove the game loaded configuration changes.';
    const raidFailureStage = raid.blocked_failure_stage || raid.end_failure_stage || raid.start_failure_stage;
    const raidAlert = qs('[data-raid-damage-alert]');
    if (raidAlert) {
      raidAlert.hidden = !raid.attention_required;
      raidAlert.textContent = raid.blocked_weekend
        ? 'ACTION REQUIRED: A previous raid weekend (' + fmtSydney(raid.blocked_weekend) + ') has no confirmed restoration. Later openings are blocked. Check Nitrado damage settings and restart history before assuming PvE protection is restored.'
        : 'ACTION REQUIRED: An opening or restoration was not fully confirmed. Check Nitrado damage settings and restart history. The system will not blindly send duplicate restarts.';
      if (raid.attention_required && raidFailureStage) {
        raidAlert.textContent += ' Failed step: ' + raidFailureLabel(raidFailureStage) + '.';
      }
      if (raid.attention_required &&
          (raid.start_restart_observation === 'unverified' || raid.end_restart_observation === 'unverified')) {
        raidAlert.textContent += ' Nitrado restart cycle was not verified within 20 minutes; do not assume the game loaded the changes.';
      }
    }
    // Replace setup instructions with a concise live overview once the
    // server itself confirms that the Owner has armed future raid openings.
    const armedOverview = qs('[data-raid-armed-overview]');
    const armConfirmed = live && raid.enabled === true;
    if (armedOverview) armedOverview.hidden = !armConfirmed;
    for (const selector of ['[data-raid-introduction]', '[data-raid-setup-guidance]']) {
      const guidance = qs(selector);
      if (guidance) guidance.hidden = armConfirmed;
    }
    const raidStatus = qs('[data-raid-damage-status]');
    if (raidStatus) {
      raidStatus.textContent = !live
        ? 'Live automation status unavailable. Read-only checks remain available; activation requires verified server status.'
        : raid.enabled
        ? 'Raid automation armed · manages base/container damage, the named Full Map PvE player-kill-ban zone, in-game notices and Nitrado restarts. Other zones remain unchanged.'
        : 'Future raid openings disabled · any earlier started raid still completes its protection restoration. The named Full Map PvE zone is otherwise not changed by this screen.';
      raidStatus.dataset.tone = raid.attention_required ? 'attention' : raid.enabled ? 'armed' : 'idle';
    }
    if (raidToggle) {
      // Never arm another weekend while the backend reports an unresolved restore.
      raidToggle.disabled = !live || Boolean(raid.attention_required && !raid.enabled);
      raidToggle.title = !live ? 'Waiting for verified automation status.' : raidToggle.disabled ? 'Resolve the previous raid restoration before enabling new starts.' : '';
    }
  };

  // Owner-only maintenance status. This screen has no activation, restart or
  // upload control; the two REST actions are read-only by server-side contract.
  const renderVehicleWipePanel=(state=null)=>{
    const server=window.WWZServerContext?.getSelectedServer?.();
    const eligible=dashboardAccessLevel==='owner'&&server?.map_key==='badlands'&&
      ['pve','pvp'].includes(server?.gameplay_mode);
    const panel=qs('[data-vehicle-wipe-owner]');
    if(panel)panel.hidden=!eligible;
    if(!eligible)return;
    const next=state?.next_proposed_window||
      window.WWZRaidWeekends?.vehicleWipesForServer?.(server,Date.now(),1)?.[0]?.starts_at;
    const nextOut=qs('[data-vehicle-wipe-next]');
    if(nextOut)nextOut.textContent=next?fmtSydney(next):'Schedule unavailable';
    const phase=String(state?.phase||'idle').replaceAll('_',' ');
    const phaseOut=qs('[data-vehicle-wipe-phase]');
    if(phaseOut)phaseOut.textContent=phase==='idle'?'No Active Cycle':
      phase.replace(/^./,letter=>letter.toUpperCase());
    const stateOut=qs('[data-vehicle-wipe-state]');
    if(stateOut)stateOut.textContent=state?.enabled?'Automatic Wipes Enabled':
      state?.owner_armed?'Owner Armed — Release Gate Locked':'Automation Disabled';
    const summary=qs('[data-vehicle-wipe-summary]');
    if(summary)summary.textContent=state?.attention_required
      ? 'Owner review required: '+String(state.error_reason||'a previous maintenance cycle is unresolved')+
        '. Do not retry the wipe or restart without reviewing the saved file.'
      :state?.paused
        ? 'This server is paused. Live file inspection and maintenance are disabled.'
        :state?.enabled
          ? 'Scheduled maintenance is armed for this server. Both Discord warnings and the verified post-raid safety checks must pass before the first restart.'
          :'Read-only checks are available. Live maintenance remains disabled until Owner approval and the Railway release gate.';
    const release=qs('[data-wipe-release-state]');
    if(release)release.textContent=state?.release_verified?'Release Gate Approved':'Release Gate Not Approved';
    const enable=qs('[data-wipe-enable]'),disable=qs('[data-wipe-disable]');
    const ackVehicles=qs('[data-wipe-ack-vehicles]'),ackRestarts=qs('[data-wipe-ack-restarts]');
    if(enable)enable.disabled=!state?.release_verified||state?.paused||
      state?.owner_armed||state?.attention_required||
      !ackVehicles?.checked||!ackRestarts?.checked;
    if(disable)disable.disabled=!state?.owner_armed;
    const activation=qs('[data-wipe-activation-status]');
    if(activation)activation.textContent=state?.enabled
      ? 'Armed for the selected server. Players will receive 24-hour and one-hour Discord notices.'
      :state?.owner_armed
        ? 'Owner approval is saved but the Railway release gate is disabled. No new wipe can start.'
        :state?.paused
          ? 'This server is paused and cannot be armed.'
          :state?.release_verified
            ? 'Release gate approved. Confirm both acknowledgements to enable scheduled maintenance.'
            :'Live restart automation is locked until the separate Railway release gate is approved.';
    const out=qs('[data-vehicle-wipe-result]');
    if(out&&out.dataset.serverScope!==selectedScope()){
      out.textContent='';out.hidden=true;out.dataset.serverScope=selectedScope();
    }
  };

  // Existing SQLite checkpoints only: no Nitrado requests or scheduler actions.
  // Keep owner and selected-server isolation, including while switching tabs.
  const renderAutomationHistory = (history = null) => {
    const panel = qs('[data-automation-history-owner]');
    if (!panel) return;
    const server = window.WWZServerContext?.getSelectedServer?.();
    const eligible = dashboardAccessLevel === 'owner' &&
      server?.map_key === 'badlands' && ['pve', 'pvp'].includes(server?.gameplay_mode);
    panel.hidden = !eligible;
    if (!eligible) return;
    const raids = server.gameplay_mode === 'pve' && Array.isArray(history?.raid_weekends)
      ? history.raid_weekends : [];
    const wipes = Array.isArray(history?.vehicle_wipes) ? history.vehicle_wipes : [];
    const count = qs('[data-automation-history-count]');
    if (count) count.textContent = `${raids.length + wipes.length} Recorded Cycles`;
    const note = qs('[data-automation-history-note]');
    if (note) note.textContent = String(history?.notice ||
      'Saved automation checkpoints are not independent proof of in-game state.');
    const appendText = (element, tag, value, className = '') => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      node.textContent = String(value || '');
      element.append(node);
      return node;
    };
    const fmtRecorded = (stamp) => {
      if (!stamp || Number.isNaN(new Date(stamp).valueOf())) return 'Time unavailable';
      return fmtSydney(stamp);
    };
    const raidTarget = qs('[data-automation-raid-history]');
    if (raidTarget) {
      raidTarget.replaceChildren();
      if (server.gameplay_mode !== 'pve') {
        appendText(raidTarget, 'p', 'Raid Weekend damage automation applies to Nasdara PvE only.', 'community-inline-note');
      } else if (!raids.length) {
        appendText(raidTarget, 'p', 'No persisted raid transition checkpoints were found.', 'community-inline-note');
      }
      for (const raid of raids) {
        const card = document.createElement('article');
        card.className = 'wwz-automation-history-card';
        appendText(card, 'strong', `Raid ${fmtRecorded(raid.window_start)}`);
        const label = {
          restoration_recorded: 'Restoration actions recorded',
          attention_required: 'Owner review required',
          partial_record: 'Incomplete / partial record'
        }[raid.status] || 'Checkpoint recorded';
        appendText(card, 'span', label, 'wwz-automation-history-status');
        const details = document.createElement('details');
        appendText(details, 'summary', 'View stored checkpoints');
        const list = document.createElement('div');
        list.className = 'wwz-automation-stage-list';
        for (const step of (Array.isArray(raid.stages) ? raid.stages : [])) {
          const row = document.createElement('div');
          appendText(row, 'strong', step.label || step.stage);
          appendText(row, 'span', String(step.status || 'unknown').replaceAll('_', ' '));
          appendText(row, 'small', fmtRecorded(step.recorded_at));
          list.append(row);
        }
        details.append(list);
        card.append(details);
        raidTarget.append(card);
      }
    }
    const wipeTarget = qs('[data-automation-wipe-history]');
    if (wipeTarget) {
      wipeTarget.replaceChildren();
      if (!wipes.length) appendText(wipeTarget, 'p', 'No recorded vehicle-wipe cycles for this server.', 'community-inline-note');
      for (const wipe of wipes) {
        const card = document.createElement('article');
        card.className = 'wwz-automation-history-card';
        appendText(card, 'strong', `Monday ${wipe.cycle_date || 'date unavailable'}`);
        const label = {
          completed: 'Two-restart cycle completed',
          attention_required: 'Owner review required',
          in_progress: 'Recorded phase: ' + String(wipe.phase || 'unknown').replaceAll('_', ' ')
        }[wipe.status] || 'Checkpoint recorded';
        appendText(card, 'span', label, 'wwz-automation-history-status');
        appendText(card, 'small', `Last update: ${fmtRecorded(wipe.updated_at)}`);
        const notices = Array.isArray(wipe.notices) ? wipe.notices : [];
        if (notices.length) {
          const details = document.createElement('details');
          appendText(details, 'summary', 'View Discord notification records');
          const list = document.createElement('div');
          list.className = 'wwz-automation-stage-list';
          for (const notice of notices) {
            const row = document.createElement('div');
            appendText(row, 'strong', String(notice.stage || 'notice').replaceAll('_', ' '));
            appendText(row, 'span', String(notice.status || 'unknown').replaceAll('_', ' '));
            appendText(row, 'small', fmtRecorded(notice.recorded_at));
            list.append(row);
          }
          details.append(list);
          card.append(details);
        }
        wipeTarget.append(card);
      }
    }
  };

  const renderPlanner = (payload={}) => {
    const owner=dashboardAccessLevel==='owner'; const canPlan=['staff','owner'].includes(dashboardAccessLevel);
    const ownerEditor=qs('[data-community-owner-editor]');if(ownerEditor)ownerEditor.hidden=!canPlan;
    const ownerPresets=qs('[data-community-owner-presets]');if(ownerPresets)ownerPresets.hidden=!owner;
    const label=qs('[data-event-server-label]');if(label)label.textContent=`${String(payload.map_key||overview?.map_key||'Current server').replace(/^./,c=>c.toUpperCase())}`;
    root.querySelectorAll('[data-nasdara-event-preset]').forEach(button=>{button.hidden=String(payload.map_key||'').toLowerCase()!=='badlands';});
    const poi=qs('[data-event-poi]');if(poi)poi.innerHTML='<option value="">Choose public POI…</option>'+(payload.public_pois||[]).map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('');
    const templateSelect=qs('[data-community-template-select]');if(templateSelect)templateSelect.innerHTML='<option value="">Choose an event plan…</option>'+optionList(payload.templates||[]);
    const channelOptions=(payload.channels||[]).map(c=>`<option value="${esc(c.id||'')}">${esc(c.category?`${c.category} / ${c.name}`:c.name||'Discord channel')}</option>`).join('');
    const channel=qs('[data-community-channel]');if(channel)channel.innerHTML='<option value="">Use template channel</option>'+channelOptions;
    const templateChannel=qs('[data-community-template-channel]');if(templateChannel)templateChannel.innerHTML='<option value="">No Discord announcement</option>'+channelOptions;
    const calendarChannel=qs('[data-community-calendar-channel]');if(calendarChannel){const selected=String(payload.calendar_panel?.channel_id||'');calendarChannel.innerHTML='<option value="">Choose Discord channel…</option>'+channelOptions;if(selected)calendarChannel.value=selected;}
    renderRaidPanel(payload.raid_damage_automation || null);
    renderVehicleWipePanel(payload.vehicle_wipe_maintenance || null);
    renderAutomationHistory(payload.automation_execution_history || null);
    const panelState=qs('[data-community-calendar-panel-state]');if(panelState)panelState.textContent=payload.calendar_panel?.message_id?`Published · channel ${payload.calendar_panel.channel_id}`:'No panel published yet.';
    const locationSelect=qs('[data-community-template-location]');if(locationSelect)locationSelect.innerHTML='<option value="">Choose reusable location…</option>'+optionList(payload.locations||[],'label');
    const loadoutSelect=qs('[data-community-template-loadout]');if(loadoutSelect)loadoutSelect.innerHTML='<option value="">No preset</option>'+optionList(payload.loadouts||[]);
    const killzone=qs('[data-community-killzone]');if(killzone)killzone.innerHTML='<option value="">Choose configured KILLZONE…</option>'+(payload.killzones||[]).map(z=>`<option value="${Number(z.id)}">${esc(z.name||`KILLZONE ${z.id}`)}</option>`).join('');

    const list=qs('[data-community-templates]');
    if(list)list.innerHTML=(payload.templates||[]).map(t=>`<article class="community-template-card"><div class="community-event-top"><div><span class="community-tag ${t.enabled?'':'completed'}">${t.enabled?'enabled':'disabled'}</span><span class="community-tag community-category">${esc(eventLabel(t))}</span>${t.visibility==='hidden'?'<span class="community-tag community-hidden-tag">hidden</span>':''}<strong>${esc(t.name)}</strong></div><span>${t.ongoing?'Ongoing':`${Number(t.duration_minutes||60)}m`}</span></div><small>${esc(t.title)} · ${esc(t.location_label||'Server-wide')} · ${Number(t.capacity||0)?`${Number(t.capacity)} cap`:'unlimited'}</small>${canPlan?`<div class="community-actions"><button class="secondary-action compact-action" data-edit-template="${Number(t.id)}" type="button">Edit</button><button class="danger-action compact-action" data-delete-template="${Number(t.id)}" type="button">Delete</button></div>`:''}</article>`).join('')||'<p class="community-empty">No reusable event plans yet.</p>';

    const runs=qs('[data-community-admin-runs]');
    if(runs)runs.innerHTML=(payload.runs||[]).map(r=>{const discordPublished=Boolean(r.discord_panel_published);const publicPublished=r.visibility!=='hidden'||Boolean(r.published_at);const phase=String(r.discord_panel_phase||'').replaceAll('_',' ');return `<article class="community-event-card community-admin-run ${Number(r.id)===Number(selectedRunId)?'is-selected':''}" data-status="${esc(r.status)}"><div class="community-event-top"><strong>#${Number(r.id)} · ${esc(r.title)}</strong><div><span class="community-tag ${esc(r.status)}">${esc(r.lifecycle_state||r.status)}</span>${r.visibility==='hidden'?`<span class="community-tag community-hidden-tag">${publicPublished?'announced':'hidden'}</span>`:''}</div></div><small>${esc(fmtDate(r.starts_at))} · ${esc(r.location_label||'Server-wide')} · ${r.ongoing?(isBadlandsEvent(r)?'🏁 Badlands release · ':'♾️ Ongoing · '):''}${Number(r.registered_count||0)} going${Number(r.waitlist_count||0)?` · ${Number(r.waitlist_count)} waitlisted`:''}</small><div class="community-managed-card-state ${discordPublished?'published':'missing'}"><strong>${discordPublished?'Discord card published':'Discord card not published'}</strong><span>${discordPublished?`Managed lifecycle · ${esc(phase||r.status)}`:'The persistent event message will be managed through reminders, start and results.'}</span></div><div class="community-actions"><button class="secondary-action compact-action" data-edit-run="${Number(r.id)}" type="button">Edit / Reschedule</button><button class="secondary-action compact-action" data-copy-run="${Number(r.id)}" type="button">Duplicate</button><button class="secondary-action compact-action" data-update-run="${Number(r.id)}" type="button">Post Update</button>${["scheduled","active"].includes(r.status)?`<button class="secondary-action compact-action" data-complete-run="${Number(r.id)}" type="button">${isBadlandsEvent(r)?'Confirm Badlands Released & End Event':r.ongoing?'End Event':'Complete Event'}</button>`:""}<button class="secondary-action compact-action" data-manage-run="${Number(r.id)}" type="button">Attendance / Results</button>${r.visibility==='hidden'&&!publicPublished?`<button class="primary-action compact-action" data-publish-run="${Number(r.id)}" type="button">Publish Now</button>`:`<button class="secondary-action compact-action" data-announce-run="${Number(r.id)}" type="button">${discordPublished?'Refresh Discord Card':'Publish Discord Card'}</button>`}<button class="danger-action compact-action" data-cancel-run="${Number(r.id)}" type="button">Cancel</button></div></article>`;}).join('')||'<p class="community-empty">No active or scheduled event runs.</p>';

    const locList=qs('[data-community-locations-library]');if(locList)locList.innerHTML=(payload.locations||[]).map(l=>`<article class="community-template-card"><strong>${esc(l.name)}</strong><small>${esc(l.label)}${l.x!=null&&l.z!=null?` · ${esc(l.x)}, ${esc(l.z)}`:''}</small><div class="community-actions"><button class="secondary-action compact-action" data-edit-location="${Number(l.id)}" type="button">Edit</button><button class="danger-action compact-action" data-delete-location="${Number(l.id)}" type="button">Delete</button></div></article>`).join('')||'<p class="community-empty">No reusable locations yet.</p>';
    const loadList=qs('[data-community-loadouts-library]');if(loadList)loadList.innerHTML=(payload.loadouts||[]).map(l=>`<article class="community-template-card"><strong>${esc(l.name)}</strong><small>${esc(l.description||l.config_reference||'Reusable event loadout')}</small><div class="community-actions"><button class="secondary-action compact-action" data-edit-loadout="${Number(l.id)}" type="button">Edit</button><button class="danger-action compact-action" data-delete-loadout="${Number(l.id)}" type="button">Delete</button></div></article>`).join('')||'<p class="community-empty">No reusable loadouts yet.</p>';
    const history=qs('[data-community-history]');if(history)history.innerHTML=(payload.history||[]).map(h=>`<div class="community-history-row"><strong>${esc(String(h.action||'update').replaceAll('_',' '))}</strong><span>${esc(h.actor_name||'Automation')}</span><small>${esc(fmtDate(h.created_at))}${h.detail?` · ${esc(h.detail)}`:''}</small></div>`).join('')||'<p class="community-empty">Event history will appear here.</p>';

    syncLocationFields();
    renderEvents(overview?.events||[]);
    bindRunControls();
    root.querySelectorAll('[data-edit-template]').forEach(btn=>btn.addEventListener('click',()=>fillTemplate(Number(btn.dataset.editTemplate))));
    root.querySelectorAll('[data-delete-template]').forEach(btn=>btn.addEventListener('click',()=>confirm('Delete this reusable event plan?')&&adminAction({action:'template_delete',template_id:Number(btn.dataset.deleteTemplate)})));
    root.querySelectorAll('[data-edit-location]').forEach(btn=>btn.addEventListener('click',()=>fillLocation(Number(btn.dataset.editLocation))));
    root.querySelectorAll('[data-delete-location]').forEach(btn=>btn.addEventListener('click',()=>confirm('Delete this reusable event location?')&&adminAction({action:'location_delete',location_id:Number(btn.dataset.deleteLocation)})));
    root.querySelectorAll('[data-edit-loadout]').forEach(btn=>btn.addEventListener('click',()=>fillLoadout(Number(btn.dataset.editLoadout))));
    root.querySelectorAll('[data-delete-loadout]').forEach(btn=>btn.addEventListener('click',()=>confirm('Delete this reusable event loadout?')&&adminAction({action:'loadout_delete',loadout_id:Number(btn.dataset.deleteLoadout)})));
    root.querySelectorAll('[data-cancel-run]').forEach(btn=>btn.addEventListener('click',()=>confirm('Cancel this event and announce the cancellation?')&&adminAction({action:'cancel_run',run_id:Number(btn.dataset.cancelRun)})));
    root.querySelectorAll('[data-publish-run]').forEach(btn=>btn.addEventListener('click',()=>adminAction({action:'publish_run',run_id:Number(btn.dataset.publishRun)})));
    root.querySelectorAll('[data-announce-run]').forEach(btn=>btn.addEventListener('click',()=>adminAction({action:'announce_run',run_id:Number(btn.dataset.announceRun)})));
    root.querySelectorAll('[data-manage-run]').forEach(btn=>btn.addEventListener('click',()=>loadEventDetail(Number(btn.dataset.manageRun))));
  };

  const fillTemplate=(id)=>{const t=(adminPayload?.templates||[]).find(r=>Number(r.id)===Number(id));if(!t||!plannerForm)return;clearTemplate();const E=plannerForm.elements;E.template_id.value=t.id;['name','title','event_type','end_condition','category','visibility','publish_lead_minutes','restart_minutes_before','location_source','zone_id','poi_id','description','location_label','loadout_label','x','z','duration_minutes','reminder_minutes','second_reminder_minutes','capacity','discord_channel_id','location_id','loadout_id','setup_text','rules_text','announcement_text'].forEach(k=>{if(E[k])setFriendlyValue(E[k],t[k]??'');});if(E.reward_xp)E.reward_xp.value=t.attendance_xp||0;if(E.reward_money)E.reward_money.value=t.attendance_money||0;if(E.winner_reward_xp)E.winner_reward_xp.value=t.winner_xp||0;if(E.winner_reward_money)E.winner_reward_money.value=t.winner_money||0;if(E.reward_categories)E.reward_categories.value=rewardLines(t.reward_categories);
    E.restart_enabled.checked=Number(t.restart_minutes_before||0)>0;
    E.rewards_enabled.checked=eventHasRewards(t);
    syncEventOptionFields();if(E.image_url)E.image_url.value=t.banner_url||'';E.signup_enabled.checked=Boolean(t.signup_enabled);E.announce_on_schedule.checked=Boolean(t.announce_on_schedule);E.ping_everyone.checked=Boolean(t.ping_everyone);E.enabled.checked=Boolean(t.enabled);if(t.ongoing)setFriendlyValue(E.duration_minutes,0);syncEndFromDuration(true);setPresetSelection(t.event_type||'');syncLocationFields();qs('[data-event-editor-title]').textContent=`Edit Reusable Plan: ${t.name}`;qs('[data-event-advanced]').open=true;plannerForm.scrollIntoView({behavior:'smooth',block:'start'});};
  const fillLocation=(id)=>{const l=(adminPayload?.locations||[]).find(r=>Number(r.id)===Number(id));if(!l||!locationForm)return;['location_id','name','label','x','z','notes'].forEach(k=>{if(locationForm.elements[k])locationForm.elements[k].value=l[k]??'';});locationForm.elements.enabled.checked=Boolean(l.enabled);};
  const fillLoadout=(id)=>{const l=(adminPayload?.loadouts||[]).find(r=>Number(r.id)===Number(id));if(!l||!loadoutForm)return;['loadout_id','name','description','config_reference'].forEach(k=>{if(loadoutForm.elements[k])loadoutForm.elements[k].value=l[k]??'';});loadoutForm.elements.enabled.checked=Boolean(l.enabled);};
  const clearTemplate=()=>{plannerForm?.reset();if(plannerForm){const E=plannerForm.elements;E.template_id.value='';E.run_id.value='';E.starts_at.value='';E.ends_at.value='';qs('[data-event-editor-title]').textContent='Create Event';E.signup_enabled.checked=true;E.announce_on_schedule.checked=true;E.ping_everyone.checked=false;E.enabled.checked=true;if(E.visibility)E.visibility.value='public';if(E.event_type)E.event_type.value='custom';if(E.end_condition)E.end_condition.value='manual';if(E.location_source)E.location_source.value='serverwide';setFriendlyValue(E.duration_minutes,60);syncEndFromDuration(true);setFriendlyValue(E.reminder_minutes,30);setFriendlyValue(E.second_reminder_minutes,0);setFriendlyValue(E.publish_lead_minutes,0);setFriendlyValue(E.restart_minutes_before,0);E.restart_enabled.checked=false;E.rewards_enabled.checked=false;syncEventOptionFields();setPresetSelection('');syncLocationFields();resetAdvancedState();}};
  const clearLocation=()=>{locationForm?.reset();if(locationForm){locationForm.elements.location_id.value='';locationForm.elements.enabled.checked=true;}};
  const clearLoadout=()=>{loadoutForm?.reset();if(loadoutForm){loadoutForm.elements.loadout_id.value='';loadoutForm.elements.enabled.checked=true;}};

  const adminAction=async(body)=>{const result=await request(API.adminAction,{method:'POST',body:JSON.stringify(body)},true);setStatus(result.message||'Saved.','success');await Promise.all([loadAdmin(),loadOverview(),loadAccountEvents()]);if(selectedRunId)await loadEventDetail(selectedRunId,true);return result;};
  const loadEventDetail=async(runId,quiet=false)=>{try{selectedRunId=runId;const detail=await request(`${API.adminDetail}?run_id=${encodeURIComponent(runId)}`,{},true);renderAttendance(detail);if(!quiet)qs('[data-community-attendance]')?.scrollIntoView({behavior:'smooth',block:'center'});renderPlanner(adminPayload||{});}catch(e){setStatus(e.message,'error');}};
  // v2.3.0: Live Event Desk. Every mutation is scoped and authorised by the Bot API.
  const renderAttendance=(detail)=>{
    const el=qs('[data-community-attendance]'); if(!el)return;
    const run=detail.run||{}, signups=detail.signups||[], board=detail.standings||{};
    const eligible=signups.filter(s=>s.status!=='withdrawn');
    const editing=!run.result_published_at&&['scheduled','active','completed'].includes(run.status);
    const count=(status)=>eligible.filter(s=>s.status===status).length;
    const standRows=(rows,kind)=>Array.isArray(rows)&&rows.length?rows.slice(0,12).map((s,i)=>`<div class="wwz-event-rank"><b>${i+1}</b><span>${esc(s.name||'Unknown')}${kind==='players'&&s.team?`<small>${esc(s.team)}</small>`:''}</span><strong>${money(s.score)} pts</strong></div>`).join(''):'<p class="community-empty">No scores entered yet.</p>';
    el.innerHTML=`<article class="community-attendance-head"><div class="community-event-top"><strong>#${Number(run.id)} · ${esc(run.title||'Event')}</strong><span class="community-tag ${esc(run.status)}">${esc(run.status)}</span></div><small>${esc(fmtDate(run.starts_at))} · ${esc(run.location_label||'Server-wide')}</small></article>
      <div class="wwz-event-desk-stats" aria-label="Event participation summary"><div><span>Registered</span><strong>${eligible.length}</strong></div><div><span>Checked in</span><strong>${count('attended')}</strong></div><div><span>Waiting</span><strong>${count('waitlisted')}</strong></div><div><span>No-show</span><strong>${count('no_show')}</strong></div></div>
      <div class="wwz-event-desk-intro"><h4>Live Event Desk</h4><p>Check players in, assign teams and record points. <strong>No attendance changes or scores trigger payouts.</strong> Rewards have their own confirmation.</p>${!editing?'<p class="community-inline-note">Scoring is locked for drafts, cancelled events or events with published results.</p>':''}</div>
      ${editing?`<div class="wwz-event-bulk"><label><input type="checkbox" data-event-select-all> Select all participants</label><div class="community-actions"><button class="secondary-action compact-action" data-event-bulk="attended" type="button">Check In Selected</button><button class="secondary-action compact-action" data-event-bulk="no_show" type="button">Mark No-show</button><button class="secondary-action compact-action" data-event-bulk="registered" type="button">Reset to Going</button></div></div>`:''}
      <div class="wwz-event-participant-list">${eligible.map(s=>`<article class="community-attendance-row wwz-event-person" data-event-person="${esc(s.discord_id)}">
        <div class="wwz-event-person-name">${editing?`<input aria-label="Select ${esc(s.display_name||s.discord_id)}" data-event-member-check type="checkbox" value="${esc(s.discord_id)}">`:''}<div><strong>${esc(s.display_name||s.discord_id)}</strong><small>${esc(String(s.status||'registered').replaceAll('_',' '))}${s.reward_paid_at?' · reward credited':''}</small></div></div>
        ${editing?`<div class="wwz-event-person-controls"><label>Team<input data-event-team maxlength="40" type="text" placeholder="Optional team" value="${esc(s.team_name||'')}"></label><label>Points<input data-event-score min="0" max="1000000" step="1" type="number" value="${Number(s.score||0)}"></label><button class="secondary-action compact-action" data-event-save-participant="${esc(s.discord_id)}" type="button">Save Team / Score</button><div class="community-actions"><button class="secondary-action compact-action" data-attendance="attended" data-attendee="${esc(s.discord_id)}" type="button">Check In</button><button class="secondary-action compact-action" data-attendance="no_show" data-attendee="${esc(s.discord_id)}" type="button">No-show</button>${eventHasRewards(run)&&s.status==='attended'&&!s.reward_paid_at&&(Number(run.attendance_money||0)>0||Number(run.attendance_xp||0)>0)?`<button class="primary-action compact-action" data-event-pay-attendance="${esc(s.discord_id)}" type="button">Approve Reward</button>`:''}</div></div>`:`<span class="community-tag">${esc(s.team_name||'Unassigned')}</span><span>${money(s.score||0)} pts</span>`}
      </article>`).join('')||'<p class="community-empty">No event registrations yet.</p>'}</div>
      <div class="wwz-event-scoreboards"><section><h5>Team standings</h5>${standRows(board.teams,'teams')}</section><section><h5>Player leaderboard</h5>${standRows(board.individuals,'players')}</section></div>
      <form class="community-result-editor" data-result-form><div class="wwz-event-desk-intro"><h4>Finish &amp; Publish Results</h4><p>Publishing sends the existing Discord event summary and makes the top leaderboard entries public. It does not pay rewards automatically.</p></div><label class="community-field full"><span>Result summary</span><textarea name="summary" maxlength="1800">${esc(run.result_summary||'')}</textarea></label><label class="community-field"><span>Winner</span><select name="winner_discord_id"><option value="">No winner / not applicable</option>${eligible.map(s=>`<option value="${esc(s.discord_id)}" ${String(run.winner_discord_id||'')===String(s.discord_id)?'selected':''}>${esc(s.display_name||s.discord_id)}</option>`).join('')}</select></label><div class="community-actions"><button class="primary-action" type="submit">${run.result_published_at?'Update Published Results':'Publish Results'}</button>${run.result_published_at?'<button class="secondary-action" data-reannounce-result type="button">Re-announce Results</button>':''}${eventHasRewards(run)&&run.result_published_at&&run.winner_discord_id&&!run.winner_reward_paid_at&&(Number(run.winner_money||0)>0||Number(run.winner_xp||0)>0)?'<button class="primary-action" data-event-pay-winner type="button">Approve Winner Reward</button>':''}${run.winner_reward_paid_at?'<span class="community-tag completed">Winner reward credited</span>':''}</div></form>`;
    const act=(payload)=>adminAction(payload).catch(e=>setStatus(e.message||'Event operation failed.','error'));
    el.querySelector('[data-event-select-all]')?.addEventListener('change',e=>el.querySelectorAll('[data-event-member-check]').forEach(input=>{input.checked=e.currentTarget.checked;}));
    el.querySelectorAll('[data-event-bulk]').forEach(btn=>btn.addEventListener('click',()=>{const ids=[...el.querySelectorAll('[data-event-member-check]:checked')].map(input=>input.value);if(!ids.length){setStatus('Select at least one participant.','error');return;}const next=btn.dataset.eventBulk;if(confirm(`Update ${ids.length} participants to ${next.replace('_',' ')}? No rewards will be issued.`))act({action:'event_desk_check_in',run_id:Number(run.id),discord_ids:ids,attendance_status:next});}));
    el.querySelectorAll('[data-attendance]').forEach(btn=>btn.addEventListener('click',()=>act({action:'attendance',run_id:Number(run.id),discord_id:btn.dataset.attendee,attendance_status:btn.dataset.attendance,confirm_rewards:false})));
    el.querySelectorAll('[data-event-save-participant]').forEach(btn=>btn.addEventListener('click',()=>{const line=btn.closest('[data-event-person]');const score=Number(line?.querySelector('[data-event-score]')?.value);if(!Number.isInteger(score)||score<0||score>1000000){setStatus('Enter a whole-number score from 0 to 1,000,000.','error');return;}act({action:'event_desk_participant',run_id:Number(run.id),discord_id:btn.dataset.eventSaveParticipant,team_name:line.querySelector('[data-event-team]').value.trim(),score});}));
    el.querySelectorAll('[data-event-pay-attendance]').forEach(btn=>btn.addEventListener('click',()=>{if(confirm(`Approve this participant's attendance reward of $${money(run.attendance_money)} and ${money(run.attendance_xp)} XP? This is an actual economy payout.`))act({action:'event_desk_attendance_reward',run_id:Number(run.id),discord_id:btn.dataset.eventPayAttendance,confirm_rewards:true});}));
    el.querySelector('[data-result-form]')?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);if(confirm('Publish these results to Discord and the public event history? This locks the event scores and teams. Rewards will NOT be paid automatically.'))act({action:'publish_result',run_id:Number(run.id),summary:f.get('summary')||'',winner_discord_id:f.get('winner_discord_id')||'',confirm_rewards:false});});
    el.querySelector('[data-event-pay-winner]')?.addEventListener('click',()=>{if(confirm(`Approve the published winner's $${money(run.winner_money)} and ${money(run.winner_xp)} XP reward? This is an actual economy payout.`))act({action:'event_desk_winner_reward',run_id:Number(run.id),confirm_rewards:true});});
    el.querySelector('[data-reannounce-result]')?.addEventListener('click',()=>act({action:'reannounce_result',run_id:Number(run.id)}));
  };

  plannerForm?.addEventListener('submit',async(event)=>{event.preventDefault();if(!['staff','owner'].includes(dashboardAccessLevel))return;syncEndFromDuration();const f=new FormData(plannerForm);const title=String(f.get('title')||'').trim();const template={name:String(f.get('name')||title).trim(),title,event_type:f.get('event_type'),category:f.get('category'),visibility:f.get('visibility'),publish_lead_minutes:f.get('publish_lead_minutes'),restart_minutes_before:plannerForm.elements.restart_enabled.checked?f.get('restart_minutes_before'):'0',rewards_enabled:plannerForm.elements.rewards_enabled.checked,description:f.get('description'),location_source:f.get('location_source'),zone_id:f.get('zone_id')||null,poi_id:f.get('poi_id')||null,location_id:f.get('location_id')||null,loadout_id:f.get('loadout_id')||null,location_label:f.get('location_label'),loadout_label:f.get('loadout_label'),x:f.get('x'),z:f.get('z'),duration_minutes:Number(f.get('duration_minutes'))===0?60:f.get('duration_minutes'),ongoing:Number(f.get('duration_minutes'))===0,end_condition:Number(f.get('duration_minutes'))===0?(f.get('end_condition')||'manual'):'manual',reminder_minutes:f.get('reminder_minutes'),second_reminder_minutes:f.get('second_reminder_minutes'),capacity:f.get('capacity'),attendance_xp:f.get('reward_xp'),attendance_money:f.get('reward_money'),winner_xp:f.get('winner_reward_xp'),winner_money:f.get('winner_reward_money'),discord_channel_id:f.get('discord_channel_id'),setup_text:f.get('setup_text'),reward_categories:parseRewardLines(f.get('reward_categories')),rules_text:f.get('rules_text'),announcement_text:f.get('announcement_text'),banner_url:f.get('image_url'),signup_enabled:plannerForm.elements.signup_enabled.checked,announce_on_schedule:plannerForm.elements.announce_on_schedule.checked,ping_everyone:plannerForm.elements.ping_everyone.checked,enabled:plannerForm.elements.enabled.checked};try{const mode=event.submitter?.value||'schedule';if(!title)throw new Error('Enter an event title.');if(template.location_source==='killzone'&&!template.zone_id)throw new Error('Choose a verified PvP KILLZONE for this event.');if(mode==='template'){await adminAction({action:'template_save',template_id:f.get('template_id')||null,template});clearTemplate();return;}
      if(!f.get('starts_at')||(!template.ongoing&&!f.get('ends_at')))throw new Error('Choose a start time and duration.');
      const data={...template,starts_at:new Date(f.get('starts_at')).toISOString(),ends_at:template.ongoing?null:new Date(f.get('ends_at')).toISOString(),draft:mode==='draft'};
      if(mode==='preview'){const r=await request(API.adminAction,{method:'POST',body:JSON.stringify({action:'preview_event',event:data})},true);showDialog('Discord announcement preview',`<pre class="community-announcement-preview">${esc(r.announcement)}</pre>`);return;}
      const id=Number(f.get('run_id')||0);if(id&&mode==='draft'&&(adminPayload?.runs||[]).find(r=>Number(r.id)===id)?.status!=='draft')throw new Error('Published events cannot be reverted to drafts.');
      await adminAction({action:id?(mode==='schedule'?'schedule_draft':'edit_run'):'create_event',run_id:id||undefined,event:data});clearTemplate();
    }catch(e){setStatus(e.message,'error');}});
  locationForm?.addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(locationForm);try{await adminAction({action:'location_save',location_id:f.get('location_id')||null,location:{name:f.get('name'),label:f.get('label'),x:f.get('x'),z:f.get('z'),notes:f.get('notes'),enabled:locationForm.elements.enabled.checked}});clearLocation();}catch(err){setStatus(err.message,'error');}});
  loadoutForm?.addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(loadoutForm);try{await adminAction({action:'loadout_save',loadout_id:f.get('loadout_id')||null,loadout:{name:f.get('name'),description:f.get('description'),config_reference:f.get('config_reference'),enabled:loadoutForm.elements.enabled.checked}});clearLoadout();}catch(err){setStatus(err.message,'error');}});
  qs('[data-community-schedule]')?.addEventListener('click',async()=>{const id=Number(qs('[data-community-template-select]')?.value||0);const local=qs('[data-community-starts]')?.value;if(!id||!local){setStatus('Choose an event plan and start time.','error');return;}const repeating=Boolean(qs('[data-community-repeat-toggle]')?.checked);const occurrences=repeating?Math.max(2,Number(qs('[data-community-occurrences]')?.value||2)):1;const repeatDays=Math.max(1,Number(qs('[data-community-repeat-days]')?.value||7));try{await adminAction({action:repeating?'schedule_series':'schedule',template_id:id,starts_at:new Date(local).toISOString(),occurrences,repeat_days:repeatDays,overrides:{discord_channel_id:qs('[data-community-channel]')?.value||''}});}catch(e){setStatus(e.message,'error');}});
  qs('[data-community-start-now]')?.addEventListener('click',async()=>{const id=Number(qs('[data-community-template-select]')?.value||0);if(!id){setStatus('Choose an event plan first.','error');return;}try{await adminAction({action:'start_now',template_id:id,overrides:{discord_channel_id:qs('[data-community-channel]')?.value||''}});}catch(e){setStatus(e.message,'error');}});
  root.querySelectorAll('[data-event-preset]').forEach(btn=>btn.addEventListener('click',()=>applyPreset(btn.dataset.eventPreset)));
  const inspectVehicleWipe=async(action,buttonSelector)=>{
    if(dashboardAccessLevel!=='owner')return;
    const server=window.WWZServerContext?.getSelectedServer?.();
    if(server?.map_key!=='badlands'||!['pve','pvp'].includes(server.gameplay_mode))return;
    const scope=selectedScope();
    const button=qs(buttonSelector),output=qs('[data-vehicle-wipe-result]');
    if(button)button.disabled=true;
    if(output){
      output.hidden=false;output.dataset.kind='checking';
      output.dataset.serverScope=scope;
      output.textContent='Inspecting the selected Nasdara server (read only)…';
    }
    try{
      const reply=await request(API.adminAction,{
        method:'POST',body:JSON.stringify({action})
      },true);
      if(scope!==selectedScope())return;
      const report=reply.result||{};
      if(output&&action==='vehicle_wipe_preflight'){
        const issues=Array.isArray(report.blockers)?report.blockers:[];
        const manual=Array.isArray(report.manual_checks)?report.manual_checks:[];
        const status=report.technical_ready===true?'ready':'blocked';
        const checks=[
          ['Vehicle Exclusions',report.comment_block_verified
            ?String(report.vehicle_classes||0)+' Classes Verified':'Not Verified',Boolean(report.comment_block_verified)],
          ['Nasdara Mission File',report.mission_verified?'Verified':'Not Verified',Boolean(report.mission_verified)],
          ['PvE Protection',report.raid_protection?.applicable
            ?report.raid_protection.policy_verified?'Verified':'Not Verified'
            :'Not Applicable (PvP)',report.raid_protection?.applicable?Boolean(report.raid_protection.policy_verified):null]
        ];
        const checkList=checks.map(([label,value,passed])=>
          `<div class="wwz-maintenance-check" data-check="${passed===null?'neutral':passed?'passed':'blocked'}">
             <span>${esc(label)}</span><strong>${esc(value)}</strong>
           </div>`).join('');
        // Server-side manual_checks describe future operator responsibilities,
        // NOT checks verified or acknowledged by the user.
        const pendingOwnerChecks=manual.filter(item=>
          !/live two-restart execution is not installed or armed/i.test(item)
          && !/after each restart/i.test(item));
        const duringMaintenanceChecks=manual.filter(item=>/after each restart/i.test(item));
        const ownerList=pendingOwnerChecks.map(item=>`<li>${esc(item)}</li>`).join('');
        const restartList=duringMaintenanceChecks.map(item=>`<li>${esc(item)}</li>`).join('');
        const blockers=issues.length?`<section class="wwz-maintenance-issues">
          <h4>Items Requiring Attention</h4><ul>${issues.map(item=>`<li>${esc(item)}</li>`).join('')}</ul>
        </section>`:'';
        output.dataset.kind=status;
        output.innerHTML=`<div class="wwz-maintenance-report">
          <header class="wwz-maintenance-report-header"><strong>${report.technical_ready
            ?'Configuration Checks Passed':'Maintenance Is Not Ready'}</strong>
            <small>${report.technical_ready?'Live wipe automation remains disabled.':'Resolve the blockers below before considering maintenance.'}</small>
          </header>
          <div class="wwz-maintenance-checks">${checkList}</div>
          <div class="wwz-maintenance-next"><span>Next Planned Window</span>
            <strong>${esc(report.next_proposed_window?fmtSydney(report.next_proposed_window):'Unavailable')}</strong></div>
          ${blockers}
          ${ownerList?`<section class="wwz-maintenance-owner-checks">
            <h4>Owner Review — Not Yet Confirmed</h4>
            <p class="wwz-maintenance-review-note">These steps require confirmation before a future live maintenance run. None have been marked complete.</p>
            <ul>${ownerList}</ul>
          </section>`:''}
          ${restartList?`<section class="wwz-maintenance-owner-checks wwz-maintenance-during">
            <h4>During Maintenance (When Enabled)</h4>
            <ul>${restartList}</ul>
          </section>`:''}
          <footer>No Files Were Changed. No Restarts Were Requested.</footer>
        </div>`;
      }else if(output){
        output.dataset.kind=report.attention_required?'blocked':'ready';
        output.innerHTML=`<div class="wwz-maintenance-report">
          <header class="wwz-maintenance-report-header">
            <strong>${report.active?'Previous Maintenance Needs Review':'No Unfinished Maintenance'}</strong>
            <small>Read-only recovery inspection</small>
          </header>
          <div class="wwz-maintenance-checks">
            <div class="wwz-maintenance-check"><span>Live File State</span><strong>${esc(String(report.file_state||'Unavailable').replaceAll('_',' '))}</strong></div>
            <div class="wwz-maintenance-check"><span>Saved Operation Phase</span><strong>${esc(String(report.phase||'Idle').replaceAll('_',' '))}</strong></div>
          </div>
          <section class="wwz-maintenance-owner-checks"><h4>Recovery Guidance</h4>
            <p>${esc(String(report.guidance||'Inspect the selected server before attempting maintenance.'))}</p>
          </section>
          <footer>No Upload, Recovery Write Or Restart Was Requested.</footer>
        </div>`;
      }
    }catch(error){
      if(scope!==selectedScope())return;
      if(output){
        output.dataset.kind='blocked';
        output.textContent='Read-only vehicle maintenance inspection failed: '+
          String(error.message||'Unavailable')+'. No server changes were requested.';
      }
    }finally{
      if(button)button.disabled=false;
    }
  };
  const syncWipeAcknowledgements=()=>{
    renderVehicleWipePanel(adminPayload?.vehicle_wipe_maintenance||null);
  };
  qs('[data-wipe-ack-vehicles]')?.addEventListener('change',syncWipeAcknowledgements);
  qs('[data-wipe-ack-restarts]')?.addEventListener('change',syncWipeAcknowledgements);
  const configureVehicleWipe=async(enabled)=>{
    if(dashboardAccessLevel!=='owner')return;
    const server=window.WWZServerContext?.getSelectedServer?.();
    if(server?.map_key!=='badlands'||!['pve','pvp'].includes(server.gameplay_mode))return;
    const scope=selectedScope(),ackVehicles=Boolean(qs('[data-wipe-ack-vehicles]')?.checked),
      ackRestarts=Boolean(qs('[data-wipe-ack-restarts]')?.checked);
    if(enabled&&(!ackVehicles||!ackRestarts)){
      setStatus('Confirm vehicle/cargo loss and the two DayZ restarts.','error');return;
    }
    const prompt=enabled
      ?'Enable automatic full vehicle wipes for this Nasdara server after every fortnightly raid weekend? All vehicles (including rentals) and their cargo will be removed. There will be two DayZ restarts after the scheduled warnings.'
      :'Disable future automatic vehicle wipes for this server? An already started maintenance cycle must still be safely completed.';
    if(!window.confirm(prompt))return;
    const button=qs(enabled?'[data-wipe-enable]':'[data-wipe-disable]');
    if(button)button.disabled=true;
    try{
      await adminAction({
        action:'vehicle_wipe_configure',enabled,
        acknowledged_vehicle_loss:enabled&&ackVehicles,
        acknowledged_two_restarts:enabled&&ackRestarts
      });
      if(scope!==selectedScope())return;
      const first=qs('[data-wipe-ack-vehicles]'),second=qs('[data-wipe-ack-restarts]');
      if(first)first.checked=false;
      if(second)second.checked=false;
      renderVehicleWipePanel(adminPayload?.vehicle_wipe_maintenance||null);
    }catch(error){
      if(scope===selectedScope())setStatus(error.message||'Unable to change vehicle maintenance settings.','error');
      renderVehicleWipePanel(adminPayload?.vehicle_wipe_maintenance||null);
    }
  };
  qs('[data-wipe-enable]')?.addEventListener('click',()=>configureVehicleWipe(true));
  qs('[data-wipe-disable]')?.addEventListener('click',()=>configureVehicleWipe(false));

  qs('[data-vehicle-wipe-preflight]')?.addEventListener('click',()=>
    inspectVehicleWipe('vehicle_wipe_preflight','[data-vehicle-wipe-preflight]'));
  qs('[data-vehicle-wipe-recovery]')?.addEventListener('click',()=>
    inspectVehicleWipe('vehicle_wipe_recovery_check','[data-vehicle-wipe-recovery]'));


  // Shared, escaped, read-only result layout matching the Vehicle Wipe check.
  // These cards report server facts; Owner items remain explicitly unconfirmed.
  const renderRaidPreflightReport = (report) => {
    const checks = [
      ['Nasdara Mission File', report.mission_file_verified === true, 'Verified', 'Not Verified'],
      ['Base Damage', report.base_damage_enabled === false, 'Protected', 'Not Verified'],
      ['Container Damage', report.container_damage_enabled === false, 'Protected', 'Not Verified'],
      ['In-Game Raid Notices', report.messages_file_verified === true, 'Verified', 'Not Verified'],
      ['WWZ Full Map PvE Zone', report.player_kill_ban_verified === true, 'WWZ Full Map PvE zone verified', 'Not Verified']
    ];
    const checksVerified = checks.every(([, passed]) => passed);
    const ready = report.ready === true && checksVerified;
    const tiles = checks.map(([label, passed, successText, failureText]) =>
      '<div class="wwz-maintenance-check" data-check="' + (passed ? 'passed' : 'blocked') + '">' +
      '<span>' + esc(label) + '</span><strong>' + esc(passed ? successText : failureText) + '</strong></div>'
    ).join('');
    const blockers = Array.isArray(report.blockers) ? report.blockers : [];
    const manual = Array.isArray(report.manual_checks)
      ? report.manual_checks.filter(item => !/DayZ\+\+/i.test(String(item))) : [];
    const issues = blockers.length
      ? '<section class="wwz-maintenance-issues"><h4>Items Requiring Attention</h4><ul>' +
        blockers.map(item => '<li>' + esc(item) + '</li>').join('') + '</ul></section>'
      : '';
    const ownerReview = manual.length
      ? '<section class="wwz-maintenance-owner-checks">' +
        '<h4>Owner Review — Not Yet Confirmed</h4>' +
        '<p class="wwz-maintenance-review-note">These settings still need Owner confirmation. This check does not verify them automatically.</p>' +
        '<ul>' + manual.map(item => '<li>' + esc(item) + '</li>').join('') + '</ul></section>'
      : '';
    const checkedAt = report.checked_at ? fmtSydney(report.checked_at) : 'Unavailable';
    return '<div class="wwz-maintenance-report wwz-raid-report">' +
      '<header class="wwz-maintenance-report-header"><strong>' +
      (ready ? 'RAID READINESS PASSED' : 'Raid Readiness Needs Attention') +
      '</strong><small>Checked: ' + esc(checkedAt) +
      ' · Nasdara PvE · Read-only inspection</small></header>' +
      '<div class="wwz-maintenance-checks" role="group" aria-label="Raid readiness checks">' +
      tiles + '</div>' + issues + ownerReview +
      '<footer>No Nitrado Files Were Changed. No Server Restarts Were Requested.</footer>' +
      '</div>';
  };

  qs('[data-raid-preflight]')?.addEventListener('click', async () => {
    if (dashboardAccessLevel !== 'owner') return;
    const server = window.WWZServerContext?.getSelectedServer?.();
    if (server?.map_key !== 'badlands' || server?.gameplay_mode !== 'pve') return;
    const scope = selectedScope();
    const button = qs('[data-raid-preflight]');
    const output = qs('[data-raid-preflight-result]');
    if (button) button.disabled = true;
    if (output) {
      output.hidden = false;
      output.dataset.kind = 'checking';
      output.textContent = 'Checking the active cfggameplay.json and raid history…';
      output.dataset.serverScope = selectedScope();
    }
    try {
      // Deliberately do not use adminAction: a preflight is read-only and does
      // not need to reload every event panel or imply that something was saved.
      const response = await request(API.adminAction, {
        method: 'POST', body: JSON.stringify({action: 'raid_preflight'})
      }, true);
      if (scope !== selectedScope()) return;
      const report = response.result || {};
      if (output) {
        output.dataset.kind = report.ready === true ? 'ready' : 'blocked';
        output.innerHTML = renderRaidPreflightReport(report);
      }
    } catch (error) {
      if (scope !== selectedScope()) return;
      if (output) {
        output.dataset.kind = 'blocked';
        output.textContent = 'Preflight could not complete: ' + (error.message || 'Unknown error') + '. No game settings were changed by this check.';
      }
    } finally {
      if (button) button.disabled = false;
    }
  });
  qs('[data-raid-recovery-check]')?.addEventListener('click', async () => {
    if (dashboardAccessLevel !== 'owner') return;
    const server = window.WWZServerContext?.getSelectedServer?.();
    if (server?.map_key !== 'badlands' || server?.gameplay_mode !== 'pve') return;
    const scope = selectedScope();
    const button = qs('[data-raid-recovery-check]');
    const output = qs('[data-raid-recovery-result]');
    if (button) button.disabled = true;
    if (output) {
      output.hidden = false;
      output.dataset.kind = 'checking';
      output.dataset.serverScope = scope;
      output.textContent = 'Reading current base/container damage and Nitrado restart history…';
    }
    try {
      const response = await request(API.adminAction, {
        method: 'POST', body: JSON.stringify({action: 'raid_recovery_check'})
      }, true);
      if (scope !== selectedScope()) return;
      const report = response.result || {};
      const blockers = Array.isArray(report.blockers) ? report.blockers : [];
      const checks = Array.isArray(report.manual_checks) ? report.manual_checks : [];
      const failedStep = report.blocked_failure_stage || report.end_failure_stage || report.start_failure_stage;
      if (output) {
        output.dataset.kind = report.inspection_ok === true ? 'ready' : 'blocked';
        output.textContent = (report.inspection_ok === true
          ? 'FILE AND WWZ POLICY CHECKS PASSED — actual restart remains unverified.'
          : 'ATTENTION REQUIRED — current policy or raid history is inconsistent.')
          + '\nChecked: ' + fmtSydney(report.checked_at)
          + '\nRaid active in bot: ' + (report.raid_active_in_ledger ? 'Yes' : 'No')
          + ' · Expected damage: ' + (report.expected_damage_enabled ? 'Enabled' : 'Protected')
          + '\nBase damage: ' + (report.base_damage_enabled == null ? 'Unavailable' : report.base_damage_enabled ? 'Enabled' : 'Protected')
          + ' · Containers: ' + (report.container_damage_enabled == null ? 'Unavailable' : report.container_damage_enabled ? 'Enabled' : 'Protected')
          + '\nNitrado opening: ' + raidRestartObservationLabel(report.start_restart_observation)
          + ' · restoration: ' + raidRestartObservationLabel(report.end_restart_observation)
          + (failedStep ? '\nInterrupted step: ' + raidFailureLabel(failedStep) : '')
          + (report.blocked_weekend ? '\nPrevious raid requiring review: ' + fmtSydney(report.blocked_weekend) : '')
          + (blockers.length ? '\nIssues: ' + blockers.join(' | ') : '')
          + '\nManual checks: ' + checks.join(' | ')
          + '\nThis inspection makes no server changes. The separate map-wide kill-ban zone is untouched.';
      }
    } catch (error) {
      if (scope !== selectedScope()) return;
      if (output) {
        output.dataset.kind = 'blocked';
        output.textContent = 'Raid recovery inspection unavailable: ' + (error.message || 'Unknown error') + '. No changes were made.';
      }
    } finally {
      if (button) button.disabled = false;
    }
  });
  qs('[data-raid-restoration-confirm]')?.addEventListener('click', async () => {
    if (dashboardAccessLevel !== 'owner') return;
    const server = window.WWZServerContext?.getSelectedServer?.();
    if (server?.map_key !== 'badlands' || server?.gameplay_mode !== 'pve') return;
    const button = qs('[data-raid-restoration-confirm]');
    if (!button || button.hidden || button.disabled) return;
    const raidWindow = button.dataset.windowStart;
    const confirmation = 'Confirm only after you have observed the Nasdara PvE server restart and verified PvE protection in-game. The bot will independently recheck base/container damage protection and Nitrado online status. This records your verification without changing or restarting the server. Continue?';
    if (!confirm(confirmation)) return;
    const scope = selectedScope();
    const result = qs('[data-raid-restoration-result]');
    button.disabled = true;
    if (result) {
      result.hidden = false;
      result.dataset.kind = 'checking';
      result.dataset.serverScope = scope;
      result.textContent = 'Checking Nitrado and PvE protections before recording Owner verification…';
    }
    try {
      const response = await request(API.adminAction, {
        method: 'POST',
        body: JSON.stringify({action: 'raid_confirm_restoration', owner_verified: true})
      }, true);
      if (scope !== selectedScope()) return;
      const confirmed = response.result || {};
      if (!confirmed.confirmed_by_owner || confirmed.restart_observation !== 'owner_verified') {
        throw new Error('The server did not confirm the Owner review.');
      }
      if (result) {
        result.dataset.kind = 'ready';
        result.textContent = 'Owner verification recorded for ' + fmtSydney(confirmed.raid_window_start)
          + '. No Nitrado settings or restarts were changed.';
      }
      if (confirmed.raid) renderRaidPanel(confirmed.raid);
      setStatus('Raid restoration review recorded after safety checks.', 'success');
      await loadAdmin();
    } catch (error) {
      if (scope !== selectedScope()) return;
      if (result) {
        result.dataset.kind = 'blocked';
        result.textContent = 'Owner verification refused: ' + (error.message || 'The required protection checks did not pass.');
      }
    } finally {
      if (scope === selectedScope() && button) button.disabled = false;
    }
  });
  qs('[data-raid-damage-toggle]')?.addEventListener('click', async () => {
    if (dashboardAccessLevel !== 'owner') return;
    const server = window.WWZServerContext?.getSelectedServer?.();
    if (server?.map_key !== 'badlands' || server?.gameplay_mode !== 'pve') return;
    const toggle = qs('[data-raid-damage-toggle]');
    const turnOn = toggle?.dataset.enabled !== 'true';
    const message = turnOn
      ? 'Enable fortnightly Nasdara PvE raid automation? This manages base/container damage, the named Full Map PvE player-kill-ban zone, in-game notices and Nitrado restarts at raid boundaries. Unrelated zones remain unchanged. This affects live players.'
      : 'Disable NEW automated raid starts? Any previously started raid will still restore normal PvE damage protection at its scheduled end.';
    if (!confirm(message)) return;
    if (toggle) toggle.disabled = true;
    try {
      await adminAction({action: 'raid_damage_automation', enabled: turnOn});
    } catch (error) {
      setStatus(error.message, 'error');
    } finally {
      if (toggle) toggle.disabled = false;
    }
  });
  qs('[data-automation-send-test]')?.addEventListener('click', async () => {
    if (dashboardAccessLevel !== 'owner') return;
    const server = window.WWZServerContext?.getSelectedServer?.();
    if (server?.map_key !== 'badlands' || server?.gameplay_mode !== 'pve') return;
    const scope = selectedScope();
    if (!confirm('Send four TEST-ONLY raid and vehicle-wipe announcement previews to the private test channel? No players will be pinged and no DayZ actions will run.')) return;
    const button = qs('[data-automation-send-test]');
    const output = qs('[data-automation-test-result]');
    if (button) button.disabled = true;
    if (output) { output.hidden = false; output.textContent = 'Sending four test-only Discord previews…'; }
    try {
      // Do not use adminAction: this is a Discord-only delivery, not a saved
      // schedule edit; there is no reason to reload or touch live DayZ data.
      const response = await request(API.adminAction, {
        method: 'POST',
        body: JSON.stringify({action:'automation_notification_test',confirm:'SEND_TEST_ONLY_NO_PINGS'})
      }, true);
      if (scope !== selectedScope()) return;
      if (output) output.textContent = response.message || 'Test previews delivered.';
    } catch (error) {
      if (scope === selectedScope() && output) output.textContent = 'Test delivery failed: ' + (error.message || 'Unknown Discord error');
    } finally { if (button) button.disabled = false; }
  });
  qs('[data-community-calendar-publish]')?.addEventListener('click',async()=>{const channelId=qs('[data-community-calendar-channel]')?.value||'';if(!channelId){setStatus('Choose a Discord channel for the Event Calendar panel.','error');return;}try{await adminAction({action:'calendar_panel_publish',channel_id:channelId});}catch(e){setStatus(e.message,'error');}});
  root.querySelectorAll('[data-calendar-view]').forEach(btn=>btn.addEventListener('click',()=>{calendarView=btn.dataset.calendarView;renderCalendar(calendarRows());}));
  qs('[data-calendar-today]')?.addEventListener('click',()=>{calendarCursor=new Date();renderCalendar(calendarRows());});
  qs('[data-calendar-prev]')?.addEventListener('click',()=>{calendarCursor=new Date(calendarCursor);if(calendarView==='week')calendarCursor.setDate(calendarCursor.getDate()-7);else{calendarCursor.setDate(1);calendarCursor.setMonth(calendarCursor.getMonth()-1);}renderCalendar(calendarRows());});
  qs('[data-calendar-next]')?.addEventListener('click',()=>{calendarCursor=new Date(calendarCursor);if(calendarView==='week')calendarCursor.setDate(calendarCursor.getDate()+7);else{calendarCursor.setDate(1);calendarCursor.setMonth(calendarCursor.getMonth()+1);}renderCalendar(calendarRows());});
  qs('[data-community-clear-template]')?.addEventListener('click',clearTemplate);qs('[data-community-clear-location]')?.addEventListener('click',clearLocation);qs('[data-community-clear-loadout]')?.addEventListener('click',clearLoadout);
  qs('[data-community-test-push]')?.addEventListener('click',async()=>{try{await adminAction({action:'test_push'});}catch(e){setStatus(e.message,'error');}});
  const showDialog=(title,body)=>{document.querySelector('[data-event-dialog]')?.remove();const d=document.createElement('dialog');d.dataset.eventDialog='';d.className='community-detail-dialog';d.innerHTML=`<form method="dialog"><button class="secondary-action">Close</button></form><h3>${esc(title)}</h3>${body}`;document.body.append(d);d.showModal();return d;};
  // Presentation-only calendar details: virtual raid/wipe dates are notices,
  // not editable community runs, registrations or Nitrado operations.
  const showEvent=(e)=>{
    if(!e)return;
    const isWipe=Boolean(e.virtual_vehicle_wipe||e.event_type==='vehicle_wipe');
    const wipeArmed=e.wipe_automation_enabled===true;
    const wipeUnverified=e.wipe_automation_enabled==null;
    const isRaid=Boolean(e.virtual_raid_weekend||e.event_type==='raid_weekend');
    const virtual=Boolean(isWipe||e.virtual_raid_weekend);
    const title=isWipe?'Planned Vehicle Wipe — Post-Raid':isRaid?'Fortnightly Raid Weekend':String(e.title||'Community Event');
    const category=isWipe?'Server Maintenance':isRaid?'Raid Weekend':String(e.category||eventLabel(e)||'Community Event');
    const state=isWipe
      ?(wipeArmed?'Scheduled — Automatic Wipe Armed':
        wipeUnverified?'Planned — Confirm Activation In Discord':'Planned — Not Armed'):
      isRaid?(e.status==='active'?'Live — Verify Server Rules':'Scheduled — Confirm Activation In Discord'):
      String(e.lifecycle_state||e.status||'Scheduled').replaceAll('_',' ');
    const summary=isWipe
      ? (wipeArmed
         ?'Automatic maintenance is armed for this server for the Monday after the raid weekend. All vehicles, including rentals, are included. Player warnings and preflight checks are required.'
         :'Vehicle maintenance is planned for the Monday after each raid weekend. All vehicles, including rentals, are included. Check Discord for current activation status.')
      :isRaid
        ? 'Fortnightly full-map PvP and base raiding on Nasdara PvE. Check Discord to confirm the raid is active and to review the current rules.'
        :String(e.description||'Event details and schedule.');
    const fact=(label,value)=>`<div class='wwz-event-detail-fact'><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`;
    const starts=fmtDate(e.starts_at);
    const ends=e.ongoing?eventEnding(e):fmtDate(e.ends_at);
    const schedule=`<dl class='wwz-event-detail-facts'>${fact(isWipe?'Planned Start':'Starts',starts)}${!isWipe?fact('Ends',ends):''}${fact('Status',state)}</dl>`;
    const alert=isWipe
      ? `<aside class='wwz-event-detail-notice' role='note'><strong>${wipeArmed?'Automatic Maintenance Scheduled':'Planned Maintenance'}</strong><p>${wipeArmed
          ?'Two DayZ restarts will be requested after the required player warnings and preflight checks. Vehicles, stored cargo and rental vehicles are included; rental order records remain.'
          :'Activation is not confirmed for this event. The maintenance procedure removes vehicles, including rentals and their cargo, with two DayZ restarts. Check Discord for the latest status.'}</p></aside>`
      :isRaid?`<aside class='wwz-event-detail-notice' role='note'><strong>Raid Activation Notice</strong><p>The calendar lists published dates only. Verify that PvP, base damage and container damage are active before participating.</p></aside>`:'';
    const rules=String(e.rules_text||'').trim();
    const setup=virtual?'':String(e.setup_text||'').trim();
    const collapsible=(label,content)=>content?`<details class='wwz-event-detail-more'><summary>${esc(label)}</summary><div class='community-preserve-lines'>${esc(content)}</div></details>`:'';
    const customLocation=!virtual&&e.location_label&&!/^(server-wide|nasdara pve — full map|nasdara pvp — server-wide)$/i.test(String(e.location_label).trim())
      ? `<div class='wwz-event-detail-location'><strong>Location</strong><span>${esc(e.location_label)}</span></div>`:'';
    const activity=Array.isArray(e.activity)?e.activity:[];
    const timeline=!virtual&&activity.length
      ? `<details class='wwz-event-detail-more'><summary>Activity Timeline (${activity.length})</summary><div class='wwz-event-detail-timeline'>${activity.map(a=>`<article><strong>${esc(String(a.action||'Update').replaceAll('_',' '))}</strong><small>${esc(fmtDate(a.created_at))}</small><p>${esc(a.detail||'')}</p></article>`).join('')}</div></details>`:'';
    const rewards=eventHasRewards(e)?`<section class='wwz-event-detail-rewards'><strong>Event Rewards</strong><p>${esc(rewardsText(e))}</p></section>`:'';
    const actions=`<div class='wwz-event-detail-actions'>${eventMapUrl(e)?`<a class='secondary-action' href='${esc(eventMapUrl(e))}'>View Event On WWZ Map</a>`:''}${['staff','owner'].includes(dashboardAccessLevel)&&Number(e.id)>0?`<button data-dialog-edit class='secondary-action' type='button'>Edit / Reschedule</button>`:''}${e.signup_enabled&&Number(e.id)>0&&['scheduled','active'].includes(e.status)&&(e.visibility!=='hidden'||e.published_at)?`<button data-dialog-register class='primary-action' type='button'>Register For Event</button>`:''}</div>`;
    const body=`<div class='wwz-event-detail'>
      <div class='wwz-event-detail-eyebrow'>${esc(category)}</div>
      <p class='wwz-event-detail-summary'>${esc(summary)}</p>
      ${schedule}${alert}${customLocation}${rewards}
      ${collapsible('Event Rules',rules)}${collapsible('Additional Information',setup)}${timeline}${actions}
      <p class='wwz-event-detail-timezone'>Event times are shown in your device's local time zone.</p>
    </div>`;
    const d=showDialog(title,body);
    d.classList.add('community-event-detail-modal');
    d.querySelector('[data-dialog-edit]')?.addEventListener('click',()=>{d.close();editRun(e.id);});
    d.querySelector('[data-dialog-register]')?.addEventListener('click',async()=>{const button=d.querySelector('[data-dialog-register]');button.disabled=true;try{if(await memberEventAction('signup',e.id))d.close();}finally{button.disabled=false;}});
  };
  const editRun=(id,copy=false)=>{
    if(!plannerForm && openSeparatePlanner({runId:id,copy})) return;
    const r=(adminPayload?.runs||[]).find(e=>Number(e.id)===Number(id));if(!r||!plannerForm)return;
    clearTemplate();const E=plannerForm.elements;for(const [key,value] of Object.entries(r)){if(E[key]){if(E[key].type==='checkbox')E[key].checked=Boolean(value);else setFriendlyValue(E[key],value??'');}}E.name.value=r.title;E.run_id.value=copy?'':r.id;E.template_id.value='';E.reward_categories.value=rewardLines(r.reward_categories);E.reward_money.value=r.attendance_money||0;E.winner_reward_money.value=r.winner_money||0;E.reward_xp.value=r.attendance_xp||0;E.winner_reward_xp.value=r.winner_xp||0;
    E.restart_enabled.checked=Number(r.restart_minutes_before||0)>0;
    E.rewards_enabled.checked=eventHasRewards(r);
    if(E.end_condition)E.end_condition.value=r.end_condition||'manual';
    syncEventOptionFields();E.starts_at.value=copy?nextRoundedHour():localInput(r.starts_at);E.ends_at.value=copy?'':localInput(r.ends_at);if(r.ongoing)setFriendlyValue(E.duration_minutes,0);syncEndFromDuration(true);setPresetSelection(r.event_type||'');syncLocationFields();qs('[data-event-editor-title]').textContent=copy?'Duplicate Event':`Edit Event #${r.id}`;location.hash='community/planner';plannerForm.scrollIntoView({behavior:'smooth',block:'start'});};
  const bindRunControls=()=>{
    root.querySelectorAll('[data-edit-run]').forEach(b=>b.addEventListener('click',()=>editRun(b.dataset.editRun)));
    root.querySelectorAll('[data-copy-run]').forEach(b=>b.addEventListener('click',()=>editRun(b.dataset.copyRun,true)));
    root.querySelectorAll('[data-complete-run]').forEach(b=>b.addEventListener('click',()=>{const run=(adminPayload?.runs||[]).find(r=>Number(r.id)===Number(b.dataset.completeRun));const release=isBadlandsEvent(run);const message=release?'Confirm that DayZ Badlands has OFFICIALLY RELEASED on PlayStation. This permanently ends Road to Badlands: Total Chaos and updates Discord. Continue?':'End this event? This cannot be undone. No rewards will be paid automatically.';if(confirm(message))adminAction({action:'complete_run',run_id:Number(b.dataset.completeRun),confirm_badlands_release:release});}));
    root.querySelectorAll('[data-update-run]').forEach(b=>b.addEventListener('click',()=>{const d=showDialog('Post event update',`<form data-event-update><label>Update type<select name="kind">${['restart_notice','delay','location_change','spawn_issue','rule_clarification','cancellation','other'].map(v=>`<option value="${v}">${v.replaceAll('_',' ')}</option>`).join('')}</select></label><label>Update<textarea name="text" maxlength="1500" required></textarea></label><button class="primary-action">Post Update</button></form>`);d.querySelector('[data-event-update]').addEventListener('submit',async ev=>{ev.preventDefault();const f=new FormData(ev.currentTarget);try{await adminAction({action:'event_update',run_id:Number(b.dataset.updateRun),kind:f.get('kind'),text:f.get('text')});d.close();}catch(error){setStatus(error.message,'error');}});}));
  };
  qs('[data-event-choose-server]')?.addEventListener('click',()=>window.WWZServerContext?.showServerSelection());
  plannerForm?.elements.starts_at.addEventListener('change',()=>syncEndFromDuration());
  plannerForm?.elements.duration_minutes.addEventListener('change',()=>{plannerForm.removeAttribute('data-end-manual');syncEndFromDuration(true);});
  plannerForm?.elements.end_condition?.addEventListener('change',()=>syncEndFromDuration());
  plannerForm?.elements.ends_at.addEventListener('change',()=>{plannerForm.dataset.endManual='1';});
  plannerForm?.elements.location_source.addEventListener('change',syncLocationFields);
  qs('[data-community-repeat-toggle]')?.addEventListener('change',(event)=>{const fields=qs('[data-community-repeat-fields]');if(fields)fields.hidden=!event.currentTarget.checked;const button=qs('[data-community-schedule]');if(button)button.textContent=event.currentTarget.checked?'Schedule Series':'Schedule Event';});
  qs('[data-community-enable-push]')?.addEventListener('click',async()=>{try{await ensurePushSubscription();setStatus('Browser notifications are enabled.','success');await loadPreferences();}catch(e){setStatus(e.message,'error');}});
  qs('[data-community-save-push]')?.addEventListener('click',async()=>{try{const r=await savePreferences();setStatus(r.message||'Preferences updated.','success');await loadPreferences();}catch(e){setStatus(e.message,'error');}});
  qs('[data-community-disable-push]')?.addEventListener('click',async()=>{try{await disablePush();setStatus('Browser notifications disabled.','success');await loadPreferences();}catch(e){setStatus(e.message,'error');}});
  qs('[data-community-refresh]')?.addEventListener('click',()=>refresh(true));
  analyticsRange?.addEventListener('change',()=>{
    const days=Number(analyticsRange.value);
    if(![7,14,30,90].includes(days))return;
    analyticsDays=days; clearAnalytics('Loading selected date range…');
    void loadOverview().catch(error=>clearAnalytics(error.message||'Analytics unavailable'));
  });

  const refresh=async(loud=false)=>{
    const entries = [
      ['analytics and events', loadOverview()],
      ['registrations', loadAccountEvents()],
      ['notifications', loadPreferences()],
      ['staff event workspace', loadAdmin()]
    ];
    const results = await Promise.allSettled(entries.map(([,task]) => task));
    const errors = results.flatMap((result, i) =>
      result.status === 'rejected' ? [entries[i][0] + ': ' + String(result.reason?.message || 'request failed')] : []);
    if (errors.length) setStatus('Some Events data could not load: ' + errors.join(' · ') + '. Other sections remain usable. Try Refresh Community Data.', 'error');
    else if (loud) setStatus('Community data refreshed.', 'success');
    else setStatus();
  };
  const activate=({section=''}={})=>{active=true;renderRaidPanel(adminPayload?.raid_damage_automation || null);renderVehicleWipePanel(adminPayload?.vehicle_wipe_maintenance || null);renderAutomationHistory(adminPayload?.automation_execution_history || null);refresh();clearInterval(refreshTimer);refreshTimer=setInterval(()=>{if(active&&document.visibilityState==='visible')loadOverview().catch(()=>setOptionalText('[data-community-analytics-evidence]','Refresh failed · showing the last loaded snapshot.'));},60000);if(section==='planner'&&!['staff','owner'].includes(dashboardAccessLevel))setStatus('Staff access is required for Event Planner.','error');};
  window.addEventListener('wwz:viewchange',(event)=>{if(event.detail?.view==='community')activate(event.detail);else active=false;});
  window.addEventListener('wwz:accesschange',()=>{renderRaidPanel(adminPayload?.raid_damage_automation || null);renderVehicleWipePanel(adminPayload?.vehicle_wipe_maintenance || null);renderAutomationHistory(adminPayload?.automation_execution_history || null);});
  const resetCommunityContext = () => {
    contextEpoch++; overviewEpoch++;
    selectedRunId=null; adminPayload=null; accountPayload=null; preferencePayload=null; overview=null;
    eventFilters.events=''; eventFilters.results='';
    setStatus(); clearAnalytics(); clearTemplate(); renderPlanner({});
    document.querySelector('[data-event-dialog]')?.remove();
    renderMySignups(); renderTopics(); renderResults([]); renderEvents([]);
    if(active)refresh();
  };
  window.addEventListener('wwz:serverchange',resetCommunityContext);
  window.addEventListener('wwz:authchange',resetCommunityContext);
  window.__wwzCommunityReady=true;
  window.WWZCommunity=Object.freeze({activate,refresh});
})();
