// ============================================================
//  BOLONG TENGAH — DONAT 3D
//  Donat besar (dapur racik, beranda, kartu) dan donat kecil (nampan, etalase) dari satu rumus yang sama.
// ============================================================
import { T, acak, tex } from './bentuk.js';
import { ADONAN, GLASIR, urai } from '../bahan.js';
const { sin, cos, PI, abs, max, min, exp } = Math, R = .62, r0 = .385, PIPIH = .86;

// ---------- bahan: adonan yang bisa matang per sisi ----------
export const MATANG = { a: 1, b: 1 };
export function bahanAdonan(a = 'klasik', o = {}) {
  const m = new T.MeshStandardMaterial({ color: '#fff', roughness: .5, envMapIntensity: .75 }), u = { uW: { value: new T.Color(ADONAN[a].warna) }, uA: { value: 1 }, uB: { value: 1 }, uGelap: { value: a === 'cokelat' ? .4 : 0 } };
  m.userData.u = u;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 kulit;varying vec2 vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK=kulit;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec2 vK;uniform vec3 uW;uniform float uA,uB,uGelap;
vec3 masak(float c){vec3 mentah=mix(vec3(.93,.80,.56),uW,.28),pas=uW,tua=uW*vec3(.52,.36,.28),arang=vec3(.035,.02,.016);
 return c<1.?mix(mentah,pas,smoothstep(0.,1.,c)):c<1.5?mix(pas,tua,(c-1.)*2.):mix(tua,arang,min(1.,(c-1.5)*2.));}`).replace('#include <color_fragment>', `#include <color_fragment>
float ck=mix(uB,uA,smoothstep(-.25,.25,vK.y));vec3 wd=masak(ck);
vec3 pucat=mix(mix(vec3(.97,.83,.56),uW,.30+uGelap),uW*.5,clamp((ck-1.)*.9,0.,1.));
diffuseColor.rgb=mix(wd,pucat,vK.x*.92);`);
  };
  m.customProgramCacheKey = () => 'adonan'; return Object.assign(m, o);
}
const warnaG = {
  mentega: { rough: .16, tebal: .012, lebar: .86, op: .62, tetes: .06 }, cokelat: { rough: .13, tebal: .05, lebar: 1, tetes: .42 }, stroberi: { rough: .14, tebal: .05, lebar: 1, tetes: .42 },
  vla: { rough: .2, tebal: .04, lebar: .92, tetes: .16, warna: '#fff0c0' }, matcha: { rough: .22, tebal: .05, lebar: 1, tetes: .26 }, tiramisu: { rough: .5, tebal: .055, lebar: .98, tetes: .14 },
  kinca: { rough: .06, tebal: .034, lebar: 1.02, tetes: .55, op: .9 }, durian: { rough: .3, tebal: .055, lebar: .95, tetes: .18 },
};
export function bahanGlasir(g, besar) {
  const w = warnaG[g], P = besar ? T.MeshPhysicalMaterial : T.MeshStandardMaterial, o = { color: w.warna || GLASIR[g].warna, roughness: w.rough, envMapIntensity: besar ? 1.15 : 1 };
  if (besar) Object.assign(o, { clearcoat: g === 'tiramisu' ? .1 : 1, clearcoatRoughness: .08 }); if (w.op) { o.transparent = true; o.opacity = w.op; }
  if (g === 'tiramisu') { o.map = tex(256, 128, (x, W, H) => { const a = acak('kakao'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${70 + a() * 40},${34 + a() * 20},16,${.25 + a() * .5})`; x.beginPath(); x.arc(a() * W, a() * H, .5 + a() * 1.6, 0, 7); x.fill(); } }, 3, 1); }
  return new P(o);
}
// ---------- permukaan ----------
const goyang = s => { const a = acak(s), f = [2, 3, 5, 7].map(k => [k, a() * 7, a()]); return u => f.reduce((t, [k, p, q]) => t + sin(u * k + p) * (.4 + q * .6) / k, 0); };
function titik(u, v, n, tb = 0) { const rr = r0 * (1 + .035 * n(u)) + tb, c = R + rr * cos(v) * (1 + .02 * n(u + 1.7)); return [c * cos(u), rr * sin(v) * PIPIH * (v > 0 && v < PI ? 1.04 : .92), c * sin(u)]; }
function dariKisi(nu, nv, f, tutupV, kulit) {
  const p = [], uv = [], ix = [], kl = []; const N = tutupV ? nv : nv + 1;
  for (let i = 0; i < nu; i++) for (let j = 0; j < N; j++) { const q = f(i / nu * 2 * PI, j / nv); p.push(...q); uv.push(i / nu, j / nv); if (kulit) kl.push(...kulit(i / nu * 2 * PI, j / nv)); }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * N + j, b = ((i + 1) % nu) * N + j, c = ((i + 1) % nu) * N + (j + 1) % N, d = i * N + (j + 1) % N; ix.push(a, d, b, b, d, c); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); if (kulit) g.setAttribute('kulit', new T.Float32BufferAttribute(kl, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
export function geoAdonan(bj = 0, nu = 72, nv = 36) {
  const n = goyang('ad' + bj), e = goyang('cincin' + bj);
  return dariKisi(nu, nv, (u, w) => titik(u, w * 2 * PI, n), true, (u, w) => { let v = w * 2 * PI; if (v > PI) v -= 2 * PI; const d = abs(v + .02) - .3 - .07 * e(u) - .02 * sin(u * 23); return [max(0, min(1, 1 - (d + .09) / .18)), sin(v)]; });
}
export function geoGlasir(g, bj = 0, nu = 96, nv = 22) {
  const n = goyang('ad' + bj), w = warnaG[g], a = acak('tetes' + bj), tt = [...Array(9)].map((_, i) => [(i + a() * .8) / 9 * 2 * PI, (.35 + a() * .65) * w.tetes * 1.5, .11 + a() * .1]), td = [...Array(6)].map((_, i) => [(i + a() * .8) / 6 * 2 * PI, a() * w.tetes, .2]), h = goyang('tepi' + bj);
  const tb = (u, l) => l.reduce((s, [c, p, q]) => { let d = abs(u - c); d = min(d, 2 * PI - d); return s + p * exp(-d * d / (q * q)); }, 0);
  const geo = dariKisi(nu, nv, (u, q) => {
    const luar = PI / 2 - (1.02 + .1 * h(u) + tb(u, tt)) * w.lebar, dalam = PI / 2 + (.98 + .09 * h(u + 2) + tb(u, td)) * w.lebar, v = luar + (dalam - luar) * q, s = abs(q * 2 - 1), tebal = w.tebal * Math.sqrt(max(0, 1 - s ** 7)) * (1 + (s > .72 ? .45 * sin((s - .72) / .28 * PI) : 0)) + .001;
    return titik(u, v, n, tebal - .002);
  }, false); return geo;
}
const isiLubang = (g, bj) => { const q = acak('isi' + bj), p = [[0, .3], [.1, .315], [.2, .27], [.27, .17], [.3, .02], [.25, -.12]].map(([x, y]) => new T.Vector2(x, y * (.94 + q() * .1))); const c = new T.CatmullRomCurve3(p.map(v => new T.Vector3(v.x, v.y, 0))).getPoints(14).map(v => new T.Vector2(max(0, v.x), v.y)).reverse(); return new T.LatheGeometry(c, 28); };

// ---------- taburan ----------
const WP = ['#ff4d7a', '#ffd02e', '#3fb4ff', '#55c94a', '#ffffff', '#b46bff', '#ff8a2a'];
const geoSuwir = () => { const g = new T.IcosahedronGeometry(.034, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .35 * sin(y * 190 + x * 90) * cos(z * 120); p.setXYZ(i, x * .75 * k + y * y * 5, y * 2.3, z * .62 * k); } g.computeVertexNormals(); return g; };
const JENIS = {
  meses: { n: 150, geo: () => new T.CapsuleGeometry(.0165, .062, 3, 7), w: () => '#3b1b0d', rough: .28 }, pelangi: { n: 120, geo: () => new T.CapsuleGeometry(.0185, .07, 3, 7), w: a => WP[a() * 7 | 0], rough: .3 },
  keju: { n: 95, geo: () => { const g = new T.BoxGeometry(.021, .17, .016, 1, 4, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + (p.getY(i) * 8) ** 2 * .012); g.computeVertexNormals(); return g; }, w: a => ['#ffcb3d', '#ffd968', '#f7b829'][a() * 3 | 0], rough: .5, tegak: .55 },
  kacang: { n: 80, geo: () => new T.DodecahedronGeometry(.036, 0), w: a => ['#c78a48', '#dda662', '#a96b31', '#e8bd80'][a() * 4 | 0], rough: .6, acakUk: .8 },
  biskuit: { n: 130, geo: () => new T.DodecahedronGeometry(.029, 0), w: a => ['#2c1d1a', '#3d2a25', '#1f1412', '#f2e6d4'][a() * 3.3 | 0], rough: .8, acakUk: 1.1 },
  kelapa: { n: 170, geo: () => { const g = new T.BoxGeometry(.017, .12, .011, 1, 3, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + (p.getY(i) * 9) ** 2 * .014); g.computeVertexNormals(); return g; }, w: a => a() < .8 ? '#fffdf6' : '#fbeecb', rough: .65, tegak: .6 },
  rendang: { n: 95, geo: () => geoSuwir(), w: a => ['#5b2b14', '#74391a', '#431d0d', '#8f5026'][a() * 4 | 0], rough: .38, acakUk: 1, tegak: .5 },
  matah: { n: 90, geo: a => new T.TorusGeometry(.034, .0125, 5, 10), w: a => ['#e23327', '#e85a8a', '#f7c3d6', '#4f9e3a', '#e23327', '#fff1f5'][a() * 6 | 0], rough: .22, acakUk: .8 },
  gula: { n: 60, geo: () => new T.IcosahedronGeometry(.011, 0), w: () => '#ffffff', rough: .9 },
};
const _v = new T.Vector3(), _n = new T.Vector3(), _q = new T.Quaternion(), _q2 = new T.Quaternion(), _s = new T.Vector3(), _m = new T.Matrix4(), ATAS = new T.Vector3(0, 1, 0);
export function sebar(jenis, g, bj, jumlah, besarK = 1) { // daftar matriks dan warna taburan di atas glasir
  const J = JENIS[jenis], a = acak(jenis + bj), n = goyang('ad' + bj), tb = warnaG[g].tebal, hasil = [], cakup = jenis === 'gula' ? 1.05 : .82;
  for (let i = 0; i < jumlah; i++) {
    const u = (i * .618034 % 1 + a() * .05) * 2 * PI, v = PI / 2 + (a() + a() - 1) * cakup * 1.05, e = .01; const p = titik(u, v, n, tb), p1 = titik(u + e, v, n, tb), p2 = titik(u, v + e, n, tb);
    _v.set(p1[0] - p[0], p1[1] - p[1], p1[2] - p[2]); _n.set(p2[0] - p[0], p2[1] - p[1], p2[2] - p[2]).cross(_v).normalize(); if (_n.y < 0) _n.negate();
    const arah = a() * 2 * PI; _v.set(cos(arah), 0, sin(arah)); _v.addScaledVector(_n, -_v.dot(_n)).normalize(); if (J.tegak) _v.addScaledVector(_n, (a() - .25) * J.tegak).normalize();
    _q.setFromUnitVectors(ATAS, _v); _q2.setFromAxisAngle(_v, a() * 6); _q.premultiply(_q2); const k = (1 + (J.acakUk || .15) * (a() - .5)) * besarK; _s.set(k, k, k);
    const naik = (jenis === 'kacang' || jenis === 'biskuit' ? .012 : .008) + (J.tegak ? a() * .035 : 0); hasil.push({ m: new T.Matrix4().compose(new T.Vector3(p[0], p[1], p[2]).addScaledVector(_n, naik), _q, _s), c: J.w(a), u, n: _n.clone() });
  } return hasil;
}
let bedak; const bahanBedak = () => bedak || (bedak = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1, transparent: true, envMapIntensity: .5, alphaMap: tex(256, 128, (x, W, H) => { const a = acak('bedak'); x.fillStyle = '#6b6b6b'; x.fillRect(0, 0, W, H); for (let i = 0; i < 1500; i++) { const t = a() * 255 | 0; x.fillStyle = `rgba(${t},${t},${t},.5)`; x.beginPath(); x.arc(a() * W, a() * H, 1 + a() * 5, 0, 7); x.fill(); } const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#000'); g.addColorStop(.2, 'rgba(0,0,0,0)'); g.addColorStop(.8, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, W, H); }, 4, 1) }));

// ---------- donat besar ----------
export function donatBesar(k, bj = 3, halusnya = 1) {
  const { a, g, t } = urai(k), G = new T.Group(), ad = new T.Mesh(geoAdonan(bj, 84 * halusnya | 0, 40 * halusnya | 0), bahanAdonan(a)), gl = new T.Mesh(geoGlasir(g, bj, 128 * halusnya | 0, 26), bahanGlasir(g, true)); ad.castShadow = ad.receiveShadow = gl.castShadow = gl.receiveShadow = true; if (warnaG[g].op) gl.castShadow = false; G.add(ad, gl); G.userData = { k, ad, gl };
  if (GLASIR[g].isi) { const m = new T.Mesh(isiLubang(g, bj), new T.MeshPhysicalMaterial({ color: GLASIR[g].warna, roughness: .22, clearcoat: .8, clearcoatRoughness: .1 })); m.castShadow = m.receiveShadow = true; G.add(m); G.userData.isi = m; }
  if (t === 'gula') { const b = new T.Mesh(geoGlasir('stroberi', bj, 96, 18), bahanBedak()); b.scale.setScalar(1.012); G.add(b); G.userData.bedak = b; }
  if (t !== 'polos') { const J = JENIS[t], l = sebar(t, g, bj, J.n), im = new T.InstancedMesh(J.geo(), new T.MeshStandardMaterial({ color: '#fff', roughness: J.rough }), l.length); l.forEach((x, i) => { im.setMatrixAt(i, x.m); im.setColorAt(i, new T.Color(x.c)); }); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; G.add(im); G.userData.tb = im; G.userData.l = l; }
  const U = G.userData, bt = x => Math.round((x ?? 1) * 5) / 5; U.lapis = { pudar: true, waris: 'donat', tutup: true, bayang: true, skala: 1, maks: 12, kunci: () => bt(U.pS) + ',' + bt(U.pJ), pose: () => { const s = G.scale.x, sy = G.scale.y, r = G.rotation.clone(), a = U.pS, b = U.pJ; G.scale.setScalar(1); G.rotation.set(0, .6, 0); siram(G, bt(a)); jatuhkan(G, bt(b)); return () => { G.scale.set(s, sy, s); G.rotation.copy(r); siram(G, a ?? 1); jatuhkan(G, b ?? 1); }; }, gerak: () => { const t = performance.now() / 1000; return { dy: .035 + sin(t * 1.7) * .03, rot: sin(t * 1.1) * .012 }; } };
  return G;
}
/* taburan jatuh satu-satu: p 0..1 */
export function jatuhkan(G, p, tinggi = 1.6) {
  const { tb: im, l, bedak: b } = G.userData; G.userData.pJ = p; if (b) { b.visible = p > .15; b.material.opacity = min(1, p * 1.3); } if (!im) return;
  for (let i = 0; i < l.length; i++) { const s = (i * .7548777 % 1) * .72, q = max(0, min(1, (p - s) / .28)); _m.copy(l[i].m); const e = _m.elements; if (q <= 0) e[13] = -50; else { const y = q < .8 ? (1 - (q / .8) ** 2) * tinggi : sin((q - .8) / .2 * PI) * .05; e[13] += y; } im.setMatrixAt(i, _m); } im.instanceMatrix.needsUpdate = true;
}
/* glasir turun menutupi donat: p 0..1 */
export function siram(G, p) { G.userData.pS = p; const { gl, isi } = G.userData, q = p * p * (3 - 2 * p); gl.visible = p > .01; gl.scale.set(.55 + .45 * q, .5 + .5 * q, .55 + .45 * q); gl.position.y = (1 - q) * .22; if (isi) { isi.visible = p > .3; const s = max(.01, min(1, (p - .3) / .7)); isi.scale.set(s, s, s); } }

// ---------- donat kecil, banyak sekaligus ----------
const kecil = {};
function bagianKecil(k, ringan) {
  const id = k + (ringan ? 'r' : ''); if (kecil[id]) return kecil[id]; const { a, g, t } = urai(k), o = { ad: geoAdonan(1, ringan ? 16 : 24, ringan ? 9 : 12), adm: bahanAdonan(a), gl: geoGlasir(g, 1, ringan ? 20 : 34, ringan ? 6 : 8), glm: bahanGlasir(g, false) };
  const l = []; if (t !== 'polos') { const n = ringan ? 14 : { kelapa: 34, keju: 26, meses: 32, pelangi: 30, biskuit: 30, gula: 0 }[t] ?? 24; for (const s of sebar(t, g, 1, n, 1.75)) { let q = t === 'meses' || t === 'pelangi' ? new T.CapsuleGeometry(.017, .055, 1, 4) : t === 'rendang' ? new T.DodecahedronGeometry(.04, 0).scale(.7, 1.9, .6) : t === 'matah' ? new T.TorusGeometry(.03, .013, 3, 6) : t === 'keju' ? new T.BoxGeometry(.02, .15, .015) : t === 'kelapa' ? new T.BoxGeometry(.016, .1, .011) : new T.DodecahedronGeometry(.03, 0); q = q.index ? q.toNonIndexed() : q; q.deleteAttribute('uv'); q.applyMatrix4(s.m); const c = new T.Color(s.c), N = q.attributes.position.count, w = new Float32Array(N * 3); for (let i = 0; i < N; i++) { w[i * 3] = c.r; w[i * 3 + 1] = c.g; w[i * 3 + 2] = c.b; } q.setAttribute('color', new T.BufferAttribute(w, 3)); l.push(q); } }
  if (GLASIR[g].isi) { let q = isiLubang(g, 1).toNonIndexed(); q.deleteAttribute('uv'); const c = new T.Color(GLASIR[g].warna), N = q.attributes.position.count, w = new Float32Array(N * 3); for (let i = 0; i < N; i++) w.set([c.r, c.g, c.b], i * 3); q.setAttribute('color', new T.BufferAttribute(w, 3)); l.push(q); }
  if (l.length) { o.tb = T.mergeGeometries(l); o.tbm = new T.MeshStandardMaterial({ vertexColors: true, roughness: .4 }); } if (t === 'gula') { o.bd = geoGlasir('stroberi', 1, 24, 6); o.bdm = bahanBedak(); }
  return kecil[id] = o;
}
export class Tumpukan { // sekelompok donat sama, posisi bebas, bisa diambil satu per satu
  constructor(k, maks, ringan) { const b = bagianKecil(k, ringan); this.k = k; this.g = new T.Group(); this.im = [[b.ad, b.adm], [b.gl, b.glm], [b.tb, b.tbm], [b.bd, b.bdm]].filter(x => x[0]).map(([g, m], i) => { const q = new T.InstancedMesh(g, m, maks); q.castShadow = !ringan && i < 2 && !m.transparent; q.receiveShadow = true; q.count = 0; q.frustumCulled = false; this.g.add(q); return q; }); this.l = []; this.maks = maks; this.kotor = true; this.g.userData.lapis = { tutup: true, maks: 6, kunci: () => { const l = this.l, n = l.length, a = l[0], z = l[n - 1]; return n + (n ? ':' + [a.x, a.y, z.x, z.y, z.z, z.s].map(q => q.toFixed(2)).join() : ''); } }; }
  atur(l) { this.l = l.slice(0, this.maks); this.kotor = true; this.segar(); } // l: {x,y,z,s,ry,rx,rz}
  segar() { const e = new T.Euler(); this.l.forEach((d, i) => { _q.setFromEuler(e.set(d.rx || 0, d.ry || 0, d.rz || 0)); _s.setScalar(d.s ?? .3); _m.compose(_v.set(d.x, d.y, d.z), _q, _s); this.im.forEach(q => q.setMatrixAt(i, _m)); }); this.im.forEach(q => { q.count = this.l.length; q.instanceMatrix.needsUpdate = true; }); }
  buang() { this.im.forEach(q => q.dispose()); this.g.removeFromParent(); }
}
export const satuKecil = (k, s = .3, ringan) => { const b = bagianKecil(k, ringan), g = new T.Group(); [[b.ad, b.adm], [b.gl, b.glm], [b.tb, b.tbm], [b.bd, b.bdm]].forEach(([q, m]) => { if (q) { const x = new T.Mesh(q, m); x.castShadow = !m.transparent; g.add(x); } }); g.scale.setScalar(s); return g; };
