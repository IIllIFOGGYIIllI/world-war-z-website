/* Shared, presentation-only evidence helpers. No network, storage or write actions. */
(() => {
  'use strict';
  const count = (value) => {
    if (value == null || value === '' || typeof value === 'boolean') return null;
    const n = Number(value);
    return Number.isSafeInteger(n) && n >= 0 ? n : null;
  };
  const recordedTime = (value) => {
    if (!value) return null;
    const timestamp = new Date(value);
    return Number.isFinite(timestamp.getTime()) ? timestamp : null;
  };
  const formatTime = (value) => {
    const timestamp = recordedTime(value);
    return timestamp ? timestamp.toLocaleString('en-AU', {dateStyle:'medium',timeStyle:'short'}) : 'Not recorded';
  };
  const ageLabel = (value, now = Date.now()) => {
    const date = recordedTime(value);
    if (!date) return 'No position recorded in this range';
    const minutes = Math.floor((now - date.getTime()) / 60000);
    if (!Number.isFinite(minutes) || minutes < 0) return 'Timestamp cannot be verified';
    if (minutes < 1) return 'Recorded less than a minute ago';
    if (minutes < 60) return 'Recorded ' + minutes + ' min ago';
    if (minutes < 1440) return 'Recorded ' + Math.floor(minutes / 60) + 'h ' + (minutes % 60) + 'm ago';
    return 'Recorded ' + Math.floor(minutes / 1440) + 'd ago';
  };
  const questEvidence = (tracking = {}) => {
    const parts = [];
    const inside = count(tracking.samples_inside), total = count(tracking.samples_total), segments = count(tracking.verified_segments);
    if (inside !== null && total !== null) parts.push(inside.toLocaleString('en-AU') + ' / ' + total.toLocaleString('en-AU') + ' in-area readings');
    if (segments !== null) parts.push(segments.toLocaleString('en-AU') + ' verified interval' + (segments === 1 ? '' : 's'));
    if (recordedTime(tracking.last_inside_at)) parts.push('Last in-area reading: ' + formatTime(tracking.last_inside_at));
    return parts;
  };
  const gpsEvidence = (payload = {}, now = Date.now()) => {
    const latest = Array.isArray(payload.samples) ? payload.samples[payload.samples.length - 1] : null;
    const hasCoordinate = value => value != null && value !== '' && Number.isFinite(Number(value));
    const stamp = payload.last_observed_at;
    const coordinates = latest && hasCoordinate(latest.x) && hasCoordinate(latest.z) && recordedTime(stamp) &&
      recordedTime(latest.observed_at)?.getTime() === recordedTime(stamp)?.getTime()
      ? 'X ' + Number(latest.x).toFixed(1) + ' · Z ' + Number(latest.z).toFixed(1) : 'Coordinates unavailable for latest reading';
    return { age: ageLabel(stamp, now), coordinates, detail:'Historical snapshot only. Not proof of your current location or online status.' };
  };
  const rentalEvidence = (order = {}) => {
    const purchased = count(order.delivery?.purchased_restarts ?? order.event_restarts);
    const remaining = count(order.delivery?.remaining_restarts);
    const valid = purchased !== null && purchased > 0 && remaining !== null && remaining <= purchased;
    return { purchased, remaining:valid ? remaining : null, used:valid ? purchased - remaining : null,
      percent:valid ? Math.round((purchased-remaining)/purchased*100) : null };
  };
  const orderEvidence = (order = {}) => {
    const status = String(order.status || '').toLowerCase(), delivery = String(order.delivery?.status || '').toLowerCase();
    const rental = order.delivery_type === 'event';
    if (status === 'refunded') return {label:'Refunded',detail:'This order is closed.',tone:'neutral'};
    if (status === 'cancelled' || ['cancelled','cancelled_cleaned','rolled_back'].includes(delivery)) return {label:'Order closed',detail:'The recorded delivery is cancelled or rolled back. Review the order status for any refund.',tone:'neutral'};
    if (status === 'fulfilled' || delivery === 'fulfilled') return {label:'Order complete',detail:'The delivery record is marked complete.',tone:'ready'};
    if (delivery === 'failed' || status === 'failed') {
      const err = String(order.delivery?.last_error || '');
      const network = /temporary network failure|timed out|timeout|connection (?:reset|aborted|closed)|remote end closed|rate.limit|HTTP (?:429|5\d\d)/i.test(err);
      return {label:network?'Temporary delivery connection issue':'Delivery requires attention',
        detail:network?'The last attempt encountered a connection or service error. Check the existing order for updates rather than buying again.':'A delivery failure was recorded. Check this order for updates or contact staff with its order number; do not place a duplicate purchase.',tone:'attention'};
    }
    if (delivery === 'restart_pending') return {label:'Waiting for DayZ restart',detail:'Prepared for a restart. Spawn confirmation is a separate step.',tone:'waiting'};
    if (delivery === 'verification') return {label:'Spawn verification',detail:'A restart was observed; the delivery still requires confirmation.',tone:'waiting'};
    if (rental && delivery === 'active') return {label:'Rental active',detail:'Remaining credits are based on recorded restarts, not a calendar countdown. Active status is not proof the vehicle is still physically present.',tone:'ready'};
    if (delivery === 'cleanup_due') return {label:rental?'Rental term ended · cleanup pending':'Finalising delivery',detail:'The recorded delivery is awaiting cleanup or finalisation.',tone:'waiting'};
    if (!order.delivery) return {label:'Order received',detail:'No automatic delivery record is available yet. Check the order before purchasing again.',tone:'neutral'};
    return {label:'Preparing delivery',detail:'The order is recorded; the next delivery checkpoint has not been confirmed.',tone:'waiting'};
  };
  window.WWZPlayerEvidence = Object.freeze({ count, formatTime, ageLabel, questEvidence, gpsEvidence, rentalEvidence, orderEvidence });
})();
