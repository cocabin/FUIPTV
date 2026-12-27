// Playback rules of app.js, run with a stubbed page, network and native player: node tests/test_player.js
var assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm');
var APP = path.join(__dirname, '..', 'app');

function el(id) {
  return { id: id, style: {}, dataset: {}, value: '', className: '', innerHTML: '', textContent: '', clientHeight: 600, offsetParent: null,
    classList: { add: function () {}, remove: function () {}, toggle: function () {}, contains: function () { return false; } },
    addEventListener: function () {}, appendChild: function () {}, insertAdjacentHTML: function () {}, setAttribute: function () {},
    removeAttribute: function () {}, focus: function () {}, blur: function () {}, querySelector: function () { return el(); } };
}
var els = {}, listeners = {}, store = {}, held = [], timers = [], loads = [];
var M3U = '#EXTM3U\n#EXTINF:-1 group-title="G",One\nhttp://h/live/one.ts\n' +
  '#EXTINF:-1 group-title="G",Film\nhttp://h/movie/film.mkv\n';
var document = { activeElement: null, documentElement: el(), body: el(), head: el(),
  getElementById: function (id) { return els[id] || (els[id] = el(id)); },
  querySelectorAll: function () { return []; }, createElement: function () { return el(); },
  createEvent: function () { return { initEvent: function (t) { this.type = t; }, preventDefault: function () {} }; },
  addEventListener: function (n, f) { (listeners[n] = listeners[n] || []).push(f); },
  dispatchEvent: function (e) { (listeners[e.type] || []).forEach(function (f) { f(e); }); } };
function XHR() {}
XHR.prototype = { open: function (m, url) { this.url = url; }, setRequestHeader: function () {}, abort: function () {},
  send: function () {
    var x = this;
    if (x.responseType === 'arraybuffer') return held.push(x); // the film's header read: answered by the test
    x.status = 200; x.responseText = x.url === 'appinfo.json' ? '{}' : M3U;
    Promise.resolve().then(function () { x.onload(); });
  } };
var nothing = function () {};
var window = { AndroidPlayer: { load: function (u) { loads.push(u); }, play: nothing, pause: nothing, stop: nothing,
  seek: nothing, prefs: nothing, aspect: nothing, media: nothing, selectAudio: nothing, exit: nothing } };
var ctx = vm.createContext({ window: window, document: document, XMLHttpRequest: XHR, console: console,
  localStorage: { getItem: function (k) { return k in store ? store[k] : null; }, setItem: function (k, v) { store[k] = String(v); }, removeItem: function (k) { delete store[k]; } },
  setTimeout: function (f, ms) { timers.push({ f: f, ms: ms }); return timers.length; }, clearTimeout: function (i) { if (timers[i - 1]) timers[i - 1].f = null; },
  setInterval: nothing });
window.window = window;
store.profiles = JSON.stringify([{ id: 'p1', name: 'T', cfg: { type: 'm3u', url: 'http://h/list.m3u' } }]);
['i18n.js', 'm3u.js', 'subs.js', 'mkv-tracks.js', 'app.js'].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), ctx, { filename: f });
  Object.keys(window).forEach(function (k) { if (!(k in ctx)) ctx[k] = window[k]; });
});

var OK = 13, BACK = 461, LEFT = 37, RIGHT = 39, DOWN = 40;
function tick() { return new Promise(function (r) { setImmediate(r); }); }
async function key() { for (var i = 0; i < arguments.length; i++) { window.__key(arguments[i]); await tick(); } }
function runTimers(ms) { timers.forEach(function (t) { if (t.f && t.ms === ms) { var f = t.f; t.f = null; f(); } }); }
function nv(type, d) { window.__nv(type, d); }
// category "G" (below Search and Recent), then its only tile
async function openFirst() { await key(DOWN, DOWN); runTimers(350); await tick(); await key(OK, OK); }
function pos() { return JSON.parse(store['p1:pos'] || '[]'); }

(async function () {
  await tick();
  var P = window.__lt.P;
  // film section (second card), its category, its only tile; the header read stays pending
  await key(RIGHT, OK); await openFirst();
  assert.strictEqual(held.length, 1, 'film header read pending');
  // back out to the live section and open the channel
  await key(BACK, BACK, BACK); await key(LEFT, OK); await key(DOWN, DOWN); await key(OK, OK); await key(OK);
  assert.deepStrictEqual(loads, ['http://h/live/one.ts']);
  held[0].status = 404; held[0].onload(); await tick();
  assert.deepStrictEqual(loads, ['http://h/live/one.ts'], 'the late film must not replace the channel');

  // a dropped live stream is reopened, five times at most
  for (var i = 0; i < 5; i++) { nv('playing'); nv('ended'); runTimers(2000); }
  assert.strictEqual(loads.length, 6);
  nv('playing'); nv('ended');
  assert.strictEqual(loads.length, 6, 'gives up after five quick drops');

  // a film cut off midway keeps its resume point; one that reaches the end loses it
  await key(BACK, BACK); await key(RIGHT, OK); await openFirst();
  assert.strictEqual(P.list[P.idx].name, 'Film');
  nv('playing', { t: 2400, d: 6000 }); nv('ended', { t: 2400, d: 6000 });
  assert.deepStrictEqual(pos(), [['http://h/movie/film.mkv', 2400]]);
  await key(OK); nv('playing', { t: 5999, d: 6000 }); nv('ended', { t: 5999, d: 6000 });
  assert.deepStrictEqual(pos(), []);
  console.log('player ok');
})().catch(function (e) { console.error(e.message); process.exit(1); });
