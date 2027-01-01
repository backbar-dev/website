const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('the recorded trial plays only on request, steps in both directions and pauses off screen', () => {
  const node = () => Object.assign(new EventTarget(), {
    dataset: {}, setAttribute(key, value) { this[key] = value; },
    toggleAttribute(key, value) { this[key] = value; }
  });
  const parts = {};
  const get = name => parts[name] ??= node();
  const frames = [0, 21998, 38664, 67604, 76994].map((at, state) => ({
    ...node(), dataset: {at, state}
  }));
  const player = Object.assign(node(), {querySelectorAll: () => frames, querySelector: get});
  const document = Object.assign(node(), {querySelectorAll: s => s === '[data-replay]' ? [player] : []});
  let now = 0, tick;
  vm.runInNewContext(fs.readFileSync('assets/js/backbar.js', 'utf8'), {
    document, window: node(), performance: {now: () => now},
    setInterval(fn) { tick = fn; return 1; }, clearInterval() { tick = null; }
  });
  const click = name => get('[data-' + name + ']').dispatchEvent(new Event('click'));
  assert.equal(player.dataset.state, 0);
  assert.equal(tick, null);
  click('play');
  now = 19332;
  tick();
  assert.equal(player.dataset.state, 2);
  click('next');
  assert.equal(tick, null);
  assert.equal(player.dataset.state, 3);
  click('play');
  now += 4695;
  tick();
  assert.equal(player.dataset.state, 4);
  assert.equal(get('[data-clock]').textContent, '1:17');
  assert.equal(get('[data-play]').textContent, 'Replay');
  click('back');
  assert.equal(get('[data-play]').textContent, 'Play');
  click('next');
  click('play');
  assert.equal(player.dataset.state, 0);
  document.hidden = true;
  document.dispatchEvent(new Event('visibilitychange'));
  assert.equal(tick, null);
});
