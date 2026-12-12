// The landing reads only Monitor's public API. No cookies, storage or analytics.
// Missing, stale, future-dated or malformed evidence never becomes a number.
(function () {
  'use strict';
  const ORIGIN = 'https://monitor.backbar.run';
  const MISSING = 'Not yet measured';
  const UNAVAILABLE = 'Unavailable';
  const missing = value => value === MISSING || value === UNAVAILABLE;
  const LIMIT = 8000;
  function fresh(answer, now) {
    if (!answer || answer.schema !== 'backbar.monitor.api/1' || !answer.snapshot) return false;
    const f = answer.snapshot.freshness;
    const at = f && Date.parse(f.generated_at);
    const served = Date.parse(answer.served_at);
    return f && f.state === 'fresh' && Number.isFinite(at) && Number.isFinite(served) &&
      Number.isFinite(f.stale_after_seconds) && f.stale_after_seconds > 0 &&
      served >= at && served - at <= f.stale_after_seconds * 1000 &&
      served <= now + 5000 && now >= at && now - at <= f.stale_after_seconds * 1000;
  }
  function measurement(m, unit, integer) {
    return m && m.status === 'measured' && m.unit === unit &&
      Number.isFinite(m.value) && m.value >= 0 && (!integer || Number.isInteger(m.value));
  }
  function summary(answer, now) {
    if (!fresh(answer, now) || !answer.data || typeof answer.data !== 'object' ||
        Array.isArray(answer.data) || answer.data.schema !== 'backbar.monitor.run/1' ||
        answer.data.kind !== 'live measurement') return null;
    const d = answer.data;
    return {
      latency: measurement(d.latency_p95_ms, 'ms') ? Math.round(d.latency_p95_ms.value) + ' ms' : MISSING,
      memory: measurement(d.memory_available_mib, 'MiB') ? Math.round(d.memory_available_mib.value) + ' MiB' : MISSING,
      apps: measurement(d.apps_running, 'apps', true) ? String(d.apps_running.value) : MISSING
    };
  }
  function drill(answer, now) {
    // The refusal count covers every topic. A missing record could be a later attempt.
    if (!fresh(answer, now) || !answer.data || answer.data.status !== 'collected' ||
        answer.data.refused !== 0 || !Array.isArray(answer.data.records)) return UNAVAILABLE;
    // Last recovery drill means the last recorded attempt, not a claim it passed.
    const served = Date.parse(answer.served_at);
    const dates = answer.data.records.filter(r => r && r.schema === 'backbar.evidence/1' &&
      r.topic === 'drill' && (r.category === undefined || r.category === 'recovery') &&
      ['pass', 'fail'].includes(r.outcome))
      .map(r => Date.parse(r.observed_at)).filter(d => Number.isFinite(d) && d <= served);
    if (!dates.length) return MISSING;
    const days = Math.floor((served - Math.max(...dates)) / 86400000);
    return days + (days === 1 ? ' day' : ' days');
  }
  function display(summaryAnswer, recordsAnswer, now) {
    const values = summary(summaryAnswer, now);
    if (!values) return null;
    values.drill = drill(recordsAnswer, now);
    // The cutoff itself is fresh. Expire on the first millisecond after it.
    const deadline = answer => Date.parse(answer.snapshot.freshness.generated_at) +
      answer.snapshot.freshness.stale_after_seconds * 1000 + 1;
    let expiresAt = deadline(summaryAnswer);
    // Requests can straddle a collector snapshot rollover. Every displayed
    // measurement must expire with its own evidence, even if refreshes fail.
    if (!missing(values.drill)) expiresAt = Math.min(expiresAt, deadline(recordsAnswer));
    // An empty index can only explain the missing age while it is fresh.
    const emptyUntil = values.drill === MISSING ? deadline(recordsAnswer) : null;
    return { values, expiresAt, emptyUntil };
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { fresh, summary, drill, display };
    return;
  }
  const panel = document.getElementById('live-panel');
  const fallback = document.getElementById('live-fallback');
  if (!panel || !fallback) return;
  let timer, expiry, validUntil = 0, emptyUntil = null, running = false;
  function hide() {
    clearTimeout(expiry);
    validUntil = 0;
    emptyUntil = null;
    panel.hidden = true;
    fallback.hidden = false;
  }
  function checkExpiry() {
    const now = Date.now();
    if (now >= validUntil) { hide(); return; }
    clearTimeout(expiry);
    if (emptyUntil !== null && now >= emptyUntil) {
      panel.querySelector('[data-metric="drill"]').textContent = UNAVAILABLE;
      emptyUntil = null;
    }
    const next = Math.min(validUntil, emptyUntil ?? validUntil);
    expiry = setTimeout(checkExpiry, next - now);
  }
  function reveal() {
    checkExpiry();
    if (!validUntil || fallback.matches(':focus-within')) return;
    panel.hidden = false;
    fallback.hidden = true;
  }
  // Let the browser finish moving focus before replacing the link.
  fallback.addEventListener('focusout', () => setTimeout(reveal, 0));
  async function read(path) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), LIMIT);
    try {
      const response = await fetch(ORIGIN + '/api/monitor/v1/' + path, {
        mode: 'cors', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
        cache: 'no-store', signal: controller.signal, headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error('API unavailable');
      return await response.json();
    } finally { clearTimeout(timeout); }
  }
  async function refresh() {
    if (document.hidden || running) return;
    running = true;
    try {
      const [s, r] = await Promise.all([read('summary'), read('records').catch(() => null)]);
      const state = display(s, r, Date.now());
      if (!state) { hide(); return; }
      const values = state.values;
      for (const [name, value] of Object.entries(values)) {
        const el = panel.querySelector('[data-metric="' + name + '"]');
        el.textContent = value;
        el.toggleAttribute('data-missing', missing(value));
      }
      // Keep each period/source available without changing the approved visible copy.
      for (const [name, key] of [['latency','latency_p95_ms'],['memory','memory_available_mib'],['apps','apps_running']]) {
        const m = s.data[key];
        const el = panel.querySelector('[data-metric="' + name + '"]');
        el.title = m && m.measured_at ? m.source + ' · ' + m.measured_at + (m.window_seconds ? ' · ' + m.window_seconds + ' s window' : '') : '';
      }
      validUntil = state.expiresAt;
      emptyUntil = state.emptyUntil;
      reveal();
    } catch (_) { hide(); }
    finally { running = false; }
  }
  function visibility() {
    clearInterval(timer);
    if (!document.hidden) {
      // Background timers may be throttled; never reveal an expired panel
      // while waiting for the first response after the tab returns.
      checkExpiry();
      refresh();
      timer = setInterval(refresh, 30000);
    }
  }
  document.addEventListener('visibilitychange', visibility);
  visibility();
})();
