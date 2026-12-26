// ============================================================
//  BOLONG TENGAH — PANGGUNG
//  Satu-satunya tempat kanvas 3D dibuat. Kamera tetap, membidik kotak yang harus terlihat di area kosong layar.
//  Kalau 3D tidak tersedia, semua panggilan tetap aman dan permainan jalan tanpa gambar bergerak.
// ============================================================
import { T, tex, acak, jepit, halus } from './bentuk.js';
import { buatEnv } from './cahaya.js';
const { sin, cos, tan, PI, max, min, abs } = Math;
export const P = { ada: false, r: null, tingkat: 1, ringan: false, set: null, t: 0, tepi: { a: 0, b: 0, l: 0, r: 0 }, tiap: new Set(), laju: 1, W: 1, H: 1 };
const WAKTU = {
  subuh: { sun: '#ffcf9a', si: 1.9, p: [5, 6, 7], sky: '#e8e0ff', gr: '#b98a72', hi: 1.75, lg: ['#26306e', '#8a6fb0', '#ffb58a'], env: .5 },
  pagi: { sun: '#fff0d0', si: 2.35, p: [5, 9, 7], sky: '#ffffff', gr: '#dcb48c', hi: 1.75, lg: ['#58bdf4', '#b9e8ff', '#fff2d2'], env: .62 },
  siang: { sun: '#fff6e2', si: 2.5, p: [2.5, 11, 6], sky: '#ffffff', gr: '#dab78e', hi: 1.8, lg: ['#3aa9ee', '#93d8ff', '#e6f7ff'], env: .66 },
  sore: { sun: '#ffbf78', si: 2.6, p: [-7, 6, 6], sky: '#ffeadb', gr: '#c98a62', hi: 1.85, lg: ['#f0825a', '#ffb877', '#ffe3ac'], env: .55 },
  mendung: { sun: '#e9eef5', si: 1.5, p: [3, 10, 6], sky: '#eef3fa', gr: '#a99a90', hi: 2.1, lg: ['#7f93a8', '#a9bac9', '#d5dee5'], env: .5 },
  malam: { sun: '#ffcf94', si: 1.75, p: [3, 8, 7], sky: '#8f98ea', gr: '#8a5f52', hi: 1.2, lg: ['#0f1540', '#27336f', '#4c4f91'], env: .42 },
  studio: { sun: '#fff2dc', si: 2.6, p: [-4, 8, 4], sky: '#ffffff', gr: '#e0b48a', hi: .55, lg: ['#ffd98a', '#ffe7b5', '#fff3d8'], env: 1 },
};
let cam, sceneKini, sun, hemi, latar, env, kini = null, tuju = null, akhir = 0, jalan = false, kotor = true, ukuranLama = '';
const A = { p: new T.Vector3(), t: new T.Vector3(), warna: new T.Color() };
export function mulai(cv, o = {}) {
  P.cv = cv; P.ringan = !!o.ringan;
  try { P.r = new T.WebGLRenderer({ canvas: cv, antialias: !P.ringan, powerPreference: 'default', failIfMajorPerformanceCaveat: false }); } catch (e) { P.ada = false; return false; }
  P.ada = true; const r = P.r; r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.04; r.shadowMap.type = T.PCFShadowMap; r.info.autoReset = true;
  sceneKini = new T.Scene(); env = buatEnv(r); sceneKini.environment = env; cam = new T.PerspectiveCamera(30, 1, .5, 140); P.cam = cam; P.sc = sceneKini;
  sun = new T.DirectionalLight('#fff', 2.5); sun.castShadow = true; const q = sun.shadow.camera; q.left = -9; q.right = 9; q.top = 9; q.bottom = -9; q.near = .5; q.far = 46; sun.shadow.bias = -.0007; sun.shadow.normalBias = .04; hemi = new T.HemisphereLight('#fff', '#d0a274', 2);
  sceneKini.add(sun, sun.target, hemi); aturRingan(P.ringan);
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); jalan = false; P.hilang = true; if (P.saatHilang) P.saatHilang(); }); cv.addEventListener('webglcontextrestored', () => { P.hilang = false; env = buatEnv(P.r); sceneKini.environment = env; hidup(); });
  addEventListener('resize', ukur); ukur(); document.addEventListener('visibilitychange', () => document.hidden ? mati() : hidup()); hidup(); return true;
}
export function aturRingan(v) { P.ringan = v; if (!P.ada) return; P.r.shadowMap.enabled = !v; sun.castShadow = !v; const n = v ? 512 : 1536; if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } sun.shadow.mapSize.set(n, n); sun.shadow.radius = 3; sceneKini.traverse(m => { if (m.material) [].concat(m.material).forEach(x => { x.needsUpdate = true; }); }); ukuranLama = ''; ukur(); }
export function ukur() {
  if (!P.ada) return; const w = P.cv.clientWidth || innerWidth, h = P.cv.clientHeight || innerHeight, d = min(devicePixelRatio || 1, P.ringan ? 1.1 : P.hemat ? 1.35 : 2), k = [w, h, d].join(); if (k === ukuranLama) return; ukuranLama = k; P.W = w; P.H = h; P.r.setPixelRatio(d); P.r.setSize(w, h, false); if (tuju) bidik(tuju, true); }
export function tepi(a, b, l = 0, r = 0) { const t = P.tepi; if (abs(t.a - a) + abs(t.b - b) + abs(t.l - l) + abs(t.r - r) < 1) return; P.tepi = { a, b, l, r }; if (tuju) bidik(tuju); }
/* bidik kotak: pusat [x,y,z], lebar, tinggi, elev & putar (radian) */
export function bidik(o, langsung) {
  if (!P.ada) return; tuju = o; const w = max(60, P.W - P.tepi.l - P.tepi.r), h = max(60, P.H - P.tepi.a - P.tepi.b), f = o.fov || 28, th = tan(f / 2 * PI / 180), kH = P.H / h, jT = (o.tinggi / 2) * kH / th, jL = (o.lebar / 2) * (P.H / w) / th, j = max(jT, jL) + (o.dalam || 0), e = o.elev ?? .32, y = o.putar || 0;
  const n = { t: new T.Vector3(...o.pusat), j, e, y, f, ox: (P.tepi.r - P.tepi.l) / 2, oy: (P.tepi.b - P.tepi.a) / 2 }; if (langsung || !kini) { kini = n; } P.sasaran = n; kotor = true;
}
export function waktu(n, langsung) {
  if (!P.ada) return; const w = WAKTU[n] || WAKTU.pagi; P.waktu = n; sun.color.set(w.sun); sun.intensity = w.si; sun.position.set(...w.p); hemi.color.set(w.sky); hemi.groundColor.set(w.gr); hemi.intensity = w.hi; sceneKini.environmentIntensity = w.env; sun.shadow.intensity = n === 'studio' ? .5 : n === 'malam' || n === 'mendung' ? .7 : .82;
  if (latar) latar.dispose(); latar = tex(8, 256, (x, W, H) => { const g = x.createLinearGradient(0, 0, 0, H); w.lg.forEach((c, i) => g.addColorStop([0, .55, 1][i], c)); x.fillStyle = g; x.fillRect(0, 0, W, H); }); sceneKini.background = latar; if (P.set && P.set.userData.waktu) P.set.userData.waktu(n); kotor = true;
}
export function pasang(set, w, lihat) { if (!P.ada) return; if (P.set && P.set !== set) { if (P.set.userData.lepas) P.set.userData.lepas(); sceneKini.remove(P.set); } P.set = set; sceneKini.add(set); waktu(w || 'pagi'); if (lihat) bidik(lihat, true); }
export function hidup() { if (!P.ada || jalan || P.hilang) return; jalan = true; akhir = performance.now(); requestAnimationFrame(putar); }
export function mati() { jalan = false; }
let lambat = 0, hitung = 0;
function putar(n) {
  if (!jalan) return; requestAnimationFrame(putar); const batas = P.ringan ? 31 : 15; if (n - akhir < batas) return; const dt = min(P.maksDt || .05, (n - akhir) / 1000), asli = n - akhir; akhir = n; if (P.beku) return; maju(dt);
  // pengawas kelancaran: kalau terus tersendat, turunkan mutu gambar sendiri
  if (!P.ringan && !P.tetap && !document.hidden) { hitung++; lambat += asli > 42 ? 1 : asli < 24 ? -1 : 0; if (lambat < 0) lambat = 0; if (lambat > 90 && hitung > 120) { lambat = 0; hitung = 0; if (!P.hemat) { P.hemat = true; ukuranLama = ''; ukur(); } else if (P.saatLambat) { P.saatLambat(); } } }
}
export function maju(dt) {
  P.t += dt; for (const f of [...P.tiap]) f(dt, P.t); const s = P.sasaran; if (s && kini) { const k = 1 - Math.exp(-dt * 5.5); kini.t.lerp(s.t, k); for (const q of ['j', 'e', 'y', 'f', 'ox', 'oy']) kini[q] += (s[q] - kini[q]) * k; }
  gambar();
}
export function gambar() {
  if (!P.ada || P.hilang || !kini) return; const c = kini, g = P.goyang || 0; cam.fov = c.f; cam.aspect = P.W / P.H; cam.position.set(c.t.x + sin(c.y) * cos(c.e) * c.j + (g ? sin(P.t * 60) * g : 0), c.t.y + sin(c.e) * c.j, c.t.z + cos(c.y) * cos(c.e) * c.j); cam.lookAt(c.t); cam.setViewOffset(P.W, P.H, c.ox, c.oy, P.W, P.H); cam.updateProjectionMatrix(); if (P.goyang) P.goyang = g < .003 ? 0 : g * .9;
  P.r.render(sceneKini, cam);
}
const _p = new T.Vector3(); export function keLayar(v) { if (!P.ada) return { x: P.W / 2, y: 100 }; if (v.isObject3D) v.getWorldPosition(_p); else _p.set(v.x ?? v[0], v.y ?? v[1], v.z ?? v[2]); cam.updateMatrixWorld(); _p.project(cam); return { x: (_p.x + 1) / 2 * P.W, y: (1 - _p.y) / 2 * P.H }; }

// ---------- gerak bertahap ----------
const hal = new Set(); P.tiap.add(dt => { for (const h of [...hal]) { h.t += dt; const p = min(1, h.t / h.d); if (h.t < 0) continue; h.f(h.e(p), p); if (p >= 1) { hal.delete(h); h.ok(); } } });
export const LK = { rata: x => x, lembut: x => x * x * (3 - 2 * x), keluar: x => 1 - (1 - x) ** 3, mental: x => { const c = 1.9; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; }, pantul: x => { const n = 7.5625, d = 2.75; return x < 1 / d ? n * x * x : x < 2 / d ? n * (x -= 1.5 / d) * x + .75 : x < 2.5 / d ? n * (x -= 2.25 / d) * x + .9375 : n * (x -= 2.625 / d) * x + .984375; } };
export const gerakkan = (d, f, e = LK.lembut, tunda = 0) => new Promise(ok => { if (!P.ada || P.cepat) { f(1, 1); ok(); return; } hal.add({ t: -tunda, d: max(.001, d), f, e, ok }); });
export const hentikan = () => { for (const h of [...hal]) { hal.delete(h); h.ok(); } };

// ---------- uap, percik, hujan ----------
let bulatTex; const bulat = () => bulatTex || (bulatTex = tex(64, 64, x => { const g = x.createRadialGradient(32, 32, 2, 32, 32, 31); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.5, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }));
export function uap(induk, o = {}) { const n = P.ringan ? 4 : o.n || 9, l = [], g = new T.Group(), a = acak('uap' + (o.x || 0)); for (let i = 0; i < n; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: bulat(), color: o.warna || '#fff', transparent: true, opacity: 0, depthWrite: false })); g.add(s); l.push({ s, f: i / n, x: (a() - .5) * (o.lebar || 1), z: (a() - .5) * (o.lebar || 1), k: .7 + a() * .6 }); } g.position.set(o.x || 0, o.y || 0, o.z || 0); induk.add(g); g.userData.kuat = o.kuat ?? 1; g.userData.maju = dt => { for (const q of l) { q.f = (q.f + dt * (o.laju || .35) * q.k) % 1; const f = q.f; q.s.position.set(q.x + sin(f * 5 + q.k * 9) * .16, f * (o.tinggi || 1.8), q.z); const s = (o.uk || .5) * (.5 + f * 1.4); q.s.scale.set(s, s, s); q.s.material.opacity = sin(f * PI) * (o.op || .28) * g.userData.kuat; } }; return g; }
const bintik = []; export function percik(v, o = {}) { // ledakan kecil: koin, remah, bintang
  if (!P.ada || !P.set) return; const n = P.ringan ? 5 : o.n || 10, w = o.warna || ['#ffd13b']; for (let i = 0; i < n; i++) { const m = new T.Mesh(o.geo || PG.kotak, bahanP(w[i % w.length])); m.position.set(v.x ?? v[0], v.y ?? v[1], v.z ?? v[2]); const a = Math.random() * 7, k = (o.kuat || 2.4) * (.5 + Math.random() * .7); m.scale.setScalar((o.uk || .1) * (.6 + Math.random() * .8)); P.sc.add(m); bintik.push({ m, vx: cos(a) * k * .6, vy: k * (1 + Math.random() * .5), vz: sin(a) * k * .6, u: 0, l: (o.lama || .9) * (.7 + Math.random() * .5), s: m.scale.x }); } }
const PG = { kotak: new T.DodecahedronGeometry(1, 0), koin: new T.CylinderGeometry(1, 1, .28, 14) }, mp = {}; const bahanP = c => mp[c] || (mp[c] = new T.MeshStandardMaterial({ color: c, roughness: .3 })); export const GEO_KOIN = PG.koin;
P.tiap.add(dt => { for (let i = bintik.length - 1; i >= 0; i--) { const b = bintik[i]; b.u += dt; b.vy -= 9 * dt; b.m.position.x += b.vx * dt; b.m.position.y += b.vy * dt; b.m.position.z += b.vz * dt; b.m.rotation.x += dt * 7; b.m.rotation.y += dt * 5; const k = max(0, 1 - b.u / b.l); b.m.scale.setScalar(b.s * min(1, k * 2.5)); if (k <= 0) { P.sc.remove(b.m); bintik.splice(i, 1); } } });
let hj; export function hujan(ya) { if (!P.ada) return; if (!ya) { if (hj) hj.visible = false; return; } if (!hj) { const n = P.ringan ? 90 : 240, a = acak('hujan'); hj = new T.InstancedMesh(new T.BoxGeometry(.022, .75, .022), new T.MeshBasicMaterial({ color: '#dcecff', transparent: true, opacity: .55 }), n); hj.frustumCulled = false; hj.userData.l = [...Array(n)].map(() => [(a() - .5) * 20, a() * 14, (a() - .5) * 18]); P.sc.add(hj); const m = new T.Matrix4(); P.tiap.add(dt => { if (!hj.visible) return; hj.userData.l.forEach((q, i) => { q[1] -= dt * 17; if (q[1] < -1) q[1] += 14; m.makeRotationZ(.08); m.setPosition(q[0], q[1], q[2]); hj.setMatrixAt(i, m); }); hj.instanceMatrix.needsUpdate = true; }); } hj.visible = true; }

// ---------- ruang gambar kedua: ikon dan kartu ----------
let r2, s2, c2, env2; const ikonKe = new Map();
export function potret(isi, px, o = {}) { // isi: Object3D -> kanvas baru
  if (!P.ada) return null; try { if (!r2) { r2 = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r2.toneMapping = T.NeutralToneMapping; r2.toneMappingExposure = 1.05; r2.shadowMap.enabled = true; r2.shadowMap.type = T.PCFShadowMap; r2.setPixelRatio(1); env2 = buatEnv(r2); s2 = new T.Scene(); s2.environment = env2; const l = new T.DirectionalLight('#fff0d8', 2.7); l.position.set(-3, 6, 2.5); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); const q = l.shadow.camera; q.left = q.bottom = -1.6; q.right = q.top = 1.6; l.shadow.bias = -.0008; l.shadow.normalBias = .02; s2.add(l); c2 = new T.PerspectiveCamera(24, 1, .1, 40); } } catch (e) { return null; }
  const [w, h] = Array.isArray(px) ? px : [px, px]; r2.setSize(w, h, false); c2.aspect = w / h; c2.fov = o.fov || 24; const e = o.elev ?? .95, j = o.jarak || 5.6; c2.position.set(0, sin(e) * j, cos(e) * j); c2.lookAt(0, o.y || 0, 0); c2.updateProjectionMatrix(); r2.shadowMap.enabled = o.bayang !== false; if (o.bayang === false) isi.traverse(m => { m.receiveShadow = false; if (m.material) [].concat(m.material).forEach(x => { x.needsUpdate = true; }); }); s2.add(isi); r2.render(s2, c2); s2.remove(isi); const k = document.createElement('canvas'); k.width = w; k.height = h; k.getContext('2d').drawImage(r2.domElement, 0, 0); return k;
}
export function lepasPotret() { if (r2) { r2.dispose(); r2.forceContextLoss(); r2 = null; } }
export { T, ikonKe, jepit, halus };
