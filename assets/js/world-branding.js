/* Registry availability for the single returning Nasdara PvE server. */
(() => {
  'use strict';
  const ENDPOINT = 'https://world-war-z.up.railway.app/api/world/branding';
  let snapshot = null;
  const updateText = (selector, value) => document.querySelectorAll(selector).forEach(el => { el.textContent = value; });
  const update = (data) => {
    const primary = data?.primary;
    if (!primary || primary.primary !== true || primary.map_key !== 'badlands' ||
        String(primary.gameplay_mode || 'pve').toLowerCase() !== 'pve') return false;
    const active = primary.status === 'active';
    snapshot = Object.freeze({ primary: 'Nasdara PvE', mapKey: 'badlands', available: active, serviceStatus: primary.status });
    updateText('[data-wwz-primary-world]', snapshot.primary);
    updateText('[data-wwz-network-worlds]', snapshot.primary);
    updateText('[data-wwz-rules-worlds]', 'Nasdara PvE published rules');
    updateText('[data-wwz-primary-live-copy]', 'World War Z · Nasdara PvE');
    updateText('[data-wwz-network-state]', 'Nasdara PvE');
    updateText('[data-wwz-service-notice]', active
      ? 'Nasdara PvE integrations are enabled. Check Discord for live game status.'
      : 'Nasdara PvE is temporarily suspended pending hosting renewal. Planned return: 31 December 2026, subject to renewal.');
    document.querySelectorAll('[data-wwz-availability-banner]').forEach(el => {
      el.dataset.availabilityState = active ? 'active' : 'paused';
    });
    document.dispatchEvent(new CustomEvent('wwz:worldbranding', { detail: snapshot }));
    return true;
  };
  const refresh = async () => {
    try {
      const response = await fetch(ENDPOINT, { method: 'GET', mode: 'cors', cache: 'no-store', headers: { Accept: 'application/json' } });
      return response.ok && update(await response.json());
    } catch (_) { return false; }
  };
  window.WWZWorldBranding = Object.freeze({ refresh, getSnapshot: () => snapshot });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refresh, { once: true });
  else refresh();
  if (typeof window.setInterval === 'function') window.setInterval(() => {
    if (document.visibilityState !== 'hidden') void refresh();
  }, 180000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void refresh();
  });
})();
