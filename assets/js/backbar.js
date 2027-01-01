// Backbar: the live strip, copy buttons, setup guide and recorded update.
//
// The live strip reads Monitor's public API from Monitor's own address
// (data-monitor-origin), without credentials, and writes every value with
// textContent. Monitor allows this site's origin, and no other, to read it.
// It never shows a figure the API did not give: a value whose status is not
// "measured" reads "Not yet measured", a snapshot past its freshness limit
// is labelled out of date, and an API that cannot be reached leaves every
// cell reading "Unavailable". It polls every 30 seconds while the page is
// visible, and stops when the page is hidden.
(function () {
  'use strict';

  var POLL_MS = 30000;
  var TIMEOUT_MS = 8000;

  // ---- Formatting ----

  function ok(m) {
    return m && m.status === 'measured' && typeof m.value === 'number' && isFinite(m.value);
  }

  function missingText(m) {
    if (m && m.status === 'not published') return 'Not published';
    if (m && m.status === 'unavailable') return 'Unavailable';
    return 'Not yet measured';
  }

  function mib(v) {
    return v >= 1024 ? (v / 1024).toFixed(1) + ' GiB' : Math.round(v) + ' MiB';
  }

  function share(v) {
    var p = v * 100;
    return p > 0 && p < 1 ? 'under 1%' : Math.round(p) + '%';
  }

  function ago(seconds) {
    if (typeof seconds !== 'number') return '';
    if (seconds < 60) return 'less than a minute ago';
    if (seconds < 120) return '1 minute ago';
    if (seconds < 3600) return Math.floor(seconds / 60) + ' minutes ago';
    if (seconds < 7200) return '1 hour ago';
    if (seconds < 172800) return Math.floor(seconds / 3600) + ' hours ago';
    return Math.floor(seconds / 86400) + ' days ago';
  }

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];

  function when(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var hh = String(d.getUTCHours()).padStart(2, '0');
    var mm = String(d.getUTCMinutes()).padStart(2, '0');
    return d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCFullYear() + ', ' + hh + ':' + mm + ' UTC';
  }

  // ---- The strip ----

  function cell(strip, name) {
    return strip.querySelector('[data-cell="' + name + '"]');
  }

  function setCell(strip, name, text, missing) {
    var c = cell(strip, name);
    if (!c) return;
    c.querySelector('[data-value]').textContent = text;
    c.classList.toggle('is-missing', !!missing);
  }

  function setMetric(strip, name, m, format, of) {
    if (ok(m)) {
      setCell(strip, name, format(m.value) + (of || ''), false);
    } else {
      setCell(strip, name, missingText(m), true);
    }
  }

  function setAllCells(strip, text) {
    strip.querySelectorAll('[data-cell]').forEach(function (c) {
      c.querySelector('[data-value]').textContent = text;
      c.classList.add('is-missing');
    });
  }

  function setStatus(strip, text, state) {
    var s = strip.querySelector('[data-strip-status]');
    s.textContent = text;
    strip.dataset.state = state;
  }

  // A recent snapshot can still carry a failure for the newest collection.
  function usableData(ans) {
    return ans && ans.snapshot && !ans.snapshot.problem ? ans.data : null;
  }

  function showSummary(strip, ans) {
    var snap = ans && ans.snapshot;
    var fresh = snap && snap.freshness;
    var d = usableData(ans);
    if (!fresh || fresh.state === 'unavailable' || !d) {
      setAllCells(strip, 'Not yet measured');
      setStatus(strip, 'Monitor has no evidence to show at the moment, so no figures are shown.', 'unavailable');
      return;
    }
    if (fresh.state === 'stale') {
      setStatus(strip, 'These figures are out of date. Monitor last received them ' + ago(fresh.age_seconds) +
        ', at ' + when(fresh.generated_at) + '.', 'stale');
    } else {
      setStatus(strip, 'Measured ' + ago(fresh.age_seconds) + ', at ' + when(fresh.generated_at) + '.', 'fresh');
    }
    var of = ok(d.memory_total_mib) ? ' of ' + mib(d.memory_total_mib.value) : '';
    setMetric(strip, 'memory', d.memory_available_mib, mib, of);
    setMetric(strip, 'cpu', d.cpu_busy_share, share);
    setMetric(strip, 'load', d.load_1m_per_core, function (v) { return v.toFixed(2); });
    setMetric(strip, 'containers', d.containers_running, function (v) { return String(Math.round(v)); });
    setMetric(strip, 'requests', d.request_rate, function (v) { return v.toFixed(1); });
    setMetric(strip, 'latency', d.latency_p95_ms, function (v) { return Math.round(v) + ' ms'; });
  }

  var STATES = { 'current': 'Current', 'stale': 'Out of date', 'not yet checked': 'Not yet checked' };
  var COUNTS = [['pass', 'Pass'], ['fail', 'Fail'], ['error', 'Error'], ['not_checked', 'Not checked'],
    ['not_applicable', 'Not applicable'], ['accepted_exception', 'Accepted exception']];

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  // One card per check, each with the same six count cells in the same
  // order; a check with no run shows its cells as missing.
  function showAssurance(strip, ans) {
    var list = strip.querySelector('[data-assurance]');
    var empty = strip.querySelector('[data-assurance-empty]');
    var d = usableData(ans);
    var suites = d && Array.isArray(d.suites) ? d.suites : null;
    if (!suites || suites.length === 0) {
      list.hidden = true;
      empty.hidden = false;
      empty.textContent = 'Monitor has no check results to show at the moment.';
      return;
    }
    var pages = strip.dataset.monitorOrigin + '/monitor/';
    var cards = [];
    suites.slice(0, 20).forEach(function (s) {
      var last = s.last_success;
      var li = el('li', 'bb-suite' + (last ? '' : ' is-missing'));
      var title = el('p', 'bb-suite-title');
      if (last && /^[a-z0-9-]+$/.test(s.suite) && /^[A-Za-z0-9-]+$/.test(last.run_id)) {
        var a = el('a', '', s.title);
        a.href = pages + 'assurance/' + s.suite + '/' + last.run_id + '/';
        title.appendChild(a);
      } else {
        title.textContent = s.title;
      }
      li.appendChild(title);
      var state = el('p', 'bb-suite-state');
      state.appendChild(el('span', 'bb-state bb-state--' + String(s.state || '').replace(/[^a-z]/g, ''), STATES[s.state] || 'Not yet checked'));
      state.appendChild(document.createTextNode(last ? '. Completed ' + ago(s.age_seconds) + '.' : '. No run yet.'));
      li.appendChild(state);
      var dl = el('dl', 'bb-suite-counts');
      COUNTS.forEach(function (c) {
        var cell = el('div', 'bb-count bb-count--' + c[0]);
        var n = last && last.counts && typeof last.counts[c[0]] === 'number' ? last.counts[c[0]] : null;
        if (n === 0 || n === null) cell.classList.add('is-zero');
        cell.appendChild(el('dt', '', c[1]));
        cell.appendChild(el('dd', '', n === null ? '–' : String(n)));
        dl.appendChild(cell);
      });
      li.appendChild(dl);
      cards.push(li);
    });
    list.replaceChildren.apply(list, cards);
    list.hidden = false;
    empty.hidden = true;
  }

  function fetchJSON(url) {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, TIMEOUT_MS);
    // Monitor can change the verification warning without changing the ETag.
    return fetch(url, { mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', signal: ctrl.signal, headers: { 'Accept': 'application/json' } })
      .then(function (r) {
        clearTimeout(timer);
        if (!r.ok) throw new Error('status ' + r.status);
        return r.json();
      }, function (e) { clearTimeout(timer); throw e; });
  }

  // Monitor's origin: https and a plain host name, with an optional port,
  // and nothing else.
  var ORIGIN_RE = /^https:\/\/[a-z0-9.-]+(?::[0-9]{1,5})?$/;

  function refresh(strip) {
    var origin = strip.dataset.monitorOrigin;
    if (!ORIGIN_RE.test(origin)) return;
    var api = origin + '/api/monitor/v1';
    Promise.all([fetchJSON(api + '/summary'), fetchJSON(api + '/assurance')]).then(function (res) {
      showSummary(strip, res[0]);
      showAssurance(strip, res[1]);
    }).catch(function () {
      setAllCells(strip, 'Unavailable');
      setStatus(strip, 'Monitor could not be reached, so no figures are shown. If this lasts, Monitor may be stopped; this page works without it.', 'error');
      var list = strip.querySelector('[data-assurance]');
      var empty = strip.querySelector('[data-assurance-empty]');
      list.hidden = true;
      empty.hidden = false;
      empty.textContent = 'The check results could not be loaded from Monitor.';
    });
  }

  function startStrip(strip) {
    var timer = null;
    setStatus(strip, 'Loading the latest figures from Monitor.', 'loading');
    function tick() {
      if (document.visibilityState === 'visible') refresh(strip);
    }
    tick();
    timer = setInterval(tick, POLL_MS);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') tick();
    });
    window.addEventListener('pagehide', function () { clearInterval(timer); });
  }

  // ---- Copy buttons ----

  function startCopy(button) {
    var target = document.getElementById(button.dataset.copy);
    if (!target || !navigator.clipboard) return;
    var status = button.closest('.bb-agent').querySelector('.bb-copied');
    button.hidden = false;
    button.addEventListener('click', function () {
      navigator.clipboard.writeText(target.textContent).then(function () {
        status.textContent = 'The instructions have been copied. Paste them into your agent.';
      }, function () {
        status.textContent = 'The instructions could not be copied. Select the text and copy it instead.';
      });
    });
  }

  // Only the names of completed items are kept, for the lifetime of this tab.
  function startGuide(guide) {
    var print = guide.querySelector('.print');
    print.hidden = false;
    print.addEventListener('click', function () { window.print(); });

    var key = 'backbar.prepare.1';
    var inputs = guide.querySelectorAll('[data-item]');
    var items = Array.from(guide.querySelectorAll('.contents input'), function (item) { return item.dataset.item; });
    var output = guide.querySelector('output');
    function render() {
      var saved = (sessionStorage.getItem(key) || '').split(' ');
      var checked = items.filter(function (name) { return saved.includes(name); });
      output.value = checked.length + ' / ' + items.length;
      output.setAttribute('aria-label', checked.length + ' of ' + items.length + ' items marked ready');
      inputs.forEach(function (input) { input.checked = checked.includes(input.dataset.item); });
    }
    try {
      sessionStorage.setItem(key, sessionStorage.getItem(key) || '');
      render();
    } catch (_) {
      // The guide and print button also work when the browser blocks storage.
      return;
    }
    inputs.forEach(function (input) {
      input.addEventListener('change', function () {
        var name = input.dataset.item;
        inputs.forEach(function (other) { if (other.dataset.item === name) other.checked = input.checked; });
        var selected = guide.querySelectorAll('.contents input:checked');
        sessionStorage.setItem(key, Array.from(selected, function (item) { return item.dataset.item; }).join(' '));
        render();
      });
    });
    guide.querySelectorAll('.mark, .finish [hidden], .privacy, output').forEach(function (el) { el.hidden = false; });
    window.addEventListener('pageshow', render);
  }

  // The trial is a local recording. Only the clock advances, at twice
  // the speed of the recorded events. Manual steps always pause playback.
  function startReplay(player) {
    const frames = Array.from(player.querySelectorAll('[data-at]'));
    if (frames.length < 2) return;
    const marks = frames.map(frame => Number(frame.dataset.at));
    const end = marks[marks.length - 1];
    const play = player.querySelector('[data-play]');
    const back = player.querySelector('[data-back]');
    const next = player.querySelector('[data-next]');
    const clock = player.querySelector('[data-clock]');
    const track = player.querySelector('progress');
    let elapsed = 0, index = -1, timer = null;
    track.max = end;

    function pause() {
      clearInterval(timer);
      timer = null;
      play.textContent = elapsed === end ? 'Replay' : 'Play';
    }

    function show(ms) {
      elapsed = Math.min(ms, end);
      const step = marks.filter(at => at <= elapsed).length - 1;
      if (step !== index) {
        index = step;
        player.dataset.state = frames[index].dataset.state;
        frames.forEach((frame, i) => frame.toggleAttribute('data-current', i === index));
        back.setAttribute('aria-disabled', String(index === 0));
        next.setAttribute('aria-disabled', String(index === frames.length - 1));
      }
      const seconds = Math.round(elapsed / 1000);
      track.value = Math.min(seconds * 1000, end);
      clock.textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
      if (timer === null || elapsed === end) pause();
    }

    function move(delta) {
      const target = marks[index + delta];
      if (target === undefined) return;
      pause();
      show(target);
    }
    back.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    play.addEventListener('click', () => {
      if (timer !== null) return pause();
      if (elapsed === end) show(0);
      const start = performance.now(), offset = elapsed;
      play.textContent = 'Pause';
      timer = setInterval(() => show(offset + (performance.now() - start) * 2), 100);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pause();
    });
    window.addEventListener('pagehide', pause);
    show(0);
    player.querySelector('.frames').setAttribute('aria-live', 'polite');
    player.querySelector('.frames').setAttribute('aria-atomic', 'true');
    player.querySelector('.controls').hidden = false;
  }

  function start() {
    document.querySelectorAll('[data-replay]').forEach(startReplay);
    document.querySelectorAll('body.prepare').forEach(startGuide);
    document.querySelectorAll('.bb-strip[data-monitor-origin]').forEach(startStrip);
    document.querySelectorAll('button.bb-copy[data-copy]').forEach(startCopy);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
