const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('the strip reads verification failures and recovers even when the snapshot ID stays the same', async () => {
  const memory = {}, suites = {replaceChildren() {}};
  const cell = {querySelector: () => memory, classList: {add() {}, toggle() {}}};
  const strip = {
    dataset: {monitorOrigin: 'https://monitor.example.org'},
    querySelectorAll: () => [cell],
    querySelector: key => ({
      '[data-cell="memory"]': cell, '[data-assurance]': suites,
      '[data-assurance-empty]': {}, '[data-strip-status]': {}
    })[key]
  };
  const document = {
    querySelectorAll: key => key.startsWith('.bb-strip') ? [strip] : [],
    visibilityState: 'visible', addEventListener() {}, createTextNode() {},
    createElement: () => ({appendChild() {}, classList: {add() {}}})
  };
  let poll, problem;
  const modes = [];
  async function fetch(url, options) {
    modes.push(options.cache);
    const snapshot = {id: 'retained', freshness: {state: 'fresh'}, problem};
    const data = url.endsWith('/summary')
      ? {memory_available_mib: {status: 'measured', value: 150}}
      : {suites: [{title: 'Recovery'}]};
    return {ok: true, json: async () => ({snapshot, data})};
  }
  vm.runInNewContext(fs.readFileSync(require.resolve('../assets/js/backbar.js'), 'utf8'), {
    document, window: {addEventListener() {}}, fetch, AbortController,
    setTimeout, clearTimeout, setInterval(fn) { poll = fn; }
  });
  for (const [step, failure] of [false, true, false].entries()) {
    problem = failure ? 'verification failed' : undefined;
    if (step > 0) poll(); // The script starts the first read itself.
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(strip.dataset.state, failure ? 'unavailable' : 'fresh');
    assert.equal(memory.textContent, failure ? 'Not yet measured' : '150 MiB');
    assert.equal(suites.hidden, failure);
  }
  assert.deepEqual(modes, Array(6).fill('no-store'));
});
