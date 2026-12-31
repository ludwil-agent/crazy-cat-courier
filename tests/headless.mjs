// Headless test runner: runs the game's inline script with DOM/Three stubs
// and executes the built-in test suite. Usage: node tests/headless.mjs
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const code = scripts[scripts.length - 1];

/* ---- THREE stub ---- */
class Fake {
  constructor(...a) {
    this.args = a; this.children = []; this.userData = {};
    this.position = { x: a[0] || 0, y: a[1] || 0, z: a[2] || 0, set(x, y, z) { this.x = x; this.y = y; this.z = z; } };
    this.rotation = { x: 0, y: 0, z: 0 };
    this.scale = { x: 1, y: 1, z: 1, set(x, y, z) { this.x = x; this.y = y; this.z = z; }, setScalar(s) { this.x = this.y = this.z = s; } };
    this.material = Array.isArray(a[1]) ? a[1] : (a[1] || {});
    this.geometry = a[0] && a[0].isGeo ? a[0] : { translate() {} };
    this.visible = true; this.opacity = 1; this.aspect = 1; this.fov = 62;
    this.repeat = { x: 1, y: 1, set(x, y) { this.x = x; this.y = y; } };
    this.attributes = { position: { needsUpdate: false } };
    this.shadow = { mapSize: { set() {} }, camera: {}, bias: 0, normalBias: 0 };
    this.target = { position: { x: 0, y: 0, z: 0, set(x, y, z) { this.x = x; this.y = y; this.z = z; } }, updateMatrixWorld() {} };
    return new Proxy(this, {
      get: (o, k) => k in o ? o[k] : (typeof k === "string" ? () => {} : undefined),
      set: (o, k, v) => (o[k] = v, true),
    });
  }
  add(...c) { c.forEach(x => { x.parent = this; this.children.push(x); }); }
  setSize() {} setPixelRatio() {} render() {} lookAt() {} updateProjectionMatrix() {}
  project() { return this; }
}
const THREE = new Proxy({}, {
  get(_, k) {
    if (typeof k !== "string") return undefined;
    if (/^[A-Z]/.test(k)) return class extends Fake { constructor(...a) { super(...a); this.isGeo = /Geometry/.test(k); } };
    return 1;
  }
});

/* ---- DOM stub ---- */
function ctx2d() {
  return new Proxy({}, { get: (o, k) => k in o ? o[k] : () => {}, set: (o, k, v) => (o[k] = v, true) });
}
function makeEl(tag = "div", id = "") {
  return {
    tag, id, children: [], style: {}, dataset: {}, value: "", textContent: "",
    innerHTML: "", width: 520, height: 520, disabled: false,
    href: id === "supportBtn" ? "https://ko-fi.com/ludwilunity" : "",
    classList: { _s: new Set(), add(c) { this._s.add(c); }, remove(c) { this._s.delete(c); },
      toggle(c, f) { f ? this._s.add(c) : this._s.delete(c); }, contains(c) { return this._s.has(c); } },
    addEventListener() {}, appendChild(c) { this.children.push(c); return c; },
    setAttribute(k, v) { (this.attrs ||= {})[k] = v; }, getAttribute(k) { return this.attrs?.[k]; },
    querySelector() { return makeEl("span"); }, querySelectorAll() { return []; },
    getContext: () => ctx2d(), toDataURL: () => "data:image/png;base64,",
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 118, height: 118 }),
    setPointerCapture() {}, focus() {}, click() {},
  };
}
const els = {};
const documentStub = {
  title: "", documentElement: { lang: "en" }, body: makeEl("body"),
  getElementById: id => els[id] || (els[id] = makeEl(id === "c" || id === "mapCanvas" ? "canvas" : "div", id)),
  createElement: tag => makeEl(tag),
  querySelectorAll: () => [],
};
const sandbox = {
  console, TextEncoder, TextDecoder, setTimeout, clearTimeout, setInterval, clearInterval,
  URLSearchParams, THREE, performance,
  document: documentStub,
  localStorage: { getItem: () => null, setItem: () => {} },
  location: { search: "", hash: "", origin: "http://localhost", pathname: "/index.html", reload() {} },
  navigator: {}, innerWidth: 390, innerHeight: 844,
  addEventListener() {}, requestAnimationFrame() {},
};
sandbox.window = sandbox; sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(code, sandbox, { filename: "index-inline.js" });

const results = sandbox.__CCC.runTests();
let fails = 0;
for (const r of results) { console.log((r.ok ? "PASS " : "FAIL ") + r.name); if (!r.ok) fails++; }
console.log(`TESTS ${results.length - fails}/${results.length}`);
process.exit(fails ? 1 : 0);
