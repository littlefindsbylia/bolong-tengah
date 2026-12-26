// ============================================================
//  BOLONG TENGAH — PANGGUNG
//  Satu-satunya tempat kanvas 3D dibuat. Kamera tetap, membidik kotak yang harus terlihat di area kosong layar.
//  Kalau 3D tidak tersedia, semua panggilan tetap aman dan permainan jalan tanpa gambar bergerak.
// ============================================================
import { T, tex, acak, jepit, halus, PROSESOR, pena } from './bentuk.js';
import { buatEnv } from './cahaya.js'; import { lukis } from './lukis.js'; import { LP, mulaiLapis, bingkai, selesai } from './lapis.js';
const { sin, cos, tan, PI, max, min, abs } = Math;
export const P = { ada: false, r: null, cv: null, kv: null, gpu: false, tingkat: 2, ringan: false, set: null, t: 0, tepi: { a: 0, b: 0, l: 0, r: 0 }, tiap: new Set(), laju: 1, W: 1, H: 1 };
const WAKTU = {
  subuh: { sun: '#ffcf9a', si: 1.9, p: [5, 6, 7], sky: '#e8e0ff', gr: '#b98a72', hi: 1.75, lg: ['#26306e', '#8a6fb0', '#ffb58a'], env: .5 },
  pagi: { sun: '#fff0d0', si: 2.35, p: [5, 9, 7], sky: '#ffffff', gr: '#dcb48c', hi: 1.75, lg: ['#58bdf4', '#b9e8ff', '#fff2d2'], env: .62 },
  siang: { sun: '#fff6e2', si: 2.5, p: [2.5, 11, 6], sky: '#ffffff', gr: '#dab78e', hi: 1.8, lg: ['#3aa9ee', '#93d8ff', '#e6f7ff'], env: .66 },
  sore: { sun: '#ffbf78', si: 2.6, p: [-7, 6, 6], sky: '#ffeadb', gr: '#c98a62', hi: 1.85, lg: ['#f0825a', '#ffb877', '#ffe3ac'], env: .55 },
  mendung: { sun: '#e9eef5', si: 1.5, p: [3, 10, 6], sky: '#eef3fa', gr: '#a99a90', hi: 2.1, lg: ['#7f93a8', '#a9bac9', '#d5dee5'], env: .5 },
  malam: { sun: '#ffcf94', si: 1.75, p: [3, 8, 7], sky: '#8f98ea', gr: '#8a5f52', hi: 1.2, lg: ['#0f1540', '#27336f', '#4c4f91'], env: .42 },
  studio: { sun: '#fff2dc', si: 2.6, p: [-4, 8, 4], sky: '#ffffff', gr: '#e0b48a', hi: .55, lg: ['#ffd98a', '#ffe7b5', '#fff3d8'], env: 1 },
};
let cam, sceneKini, sun, hemi, latar, kini = null, tuju = null, akhir = 0, jalan = false, ukuranLama = '';

// ---------- mutu gambar ----------
// px: batas jumlah titik kanvas, haluskan: penghalus tepi, bayang: ukuran peta bayangan, jeda: jarak antar gambar (ms) saat tenang dan saat ramai
const MUTU = [{ px: 5.5e5, haluskan: false, bayang: 0, tenang: 31, ramai: 31, dpr: 1.5 }, { px: 8.5e5, haluskan: false, bayang: 512, tenang: 31, ramai: 31, dpr: 1.75 }, { px: 1.15e6, haluskan: true, bayang: 1024, tenang: 31, ramai: 15, dpr: 2 }, { px: 2.4e6, haluskan: true, bayang: 1536, tenang: 15, ramai: 15, dpr: 2 }];
const KUNCI = 'bt_gambar'; // yang diingat antar kunjungan: tingkat tertinggi yang aman, berapa kali terputus, dan pesan terakhir
let ingat = {}; try { ingat = JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch (e) { ingat = {}; } const catatIngat = () => { try { localStorage.setItem(KUNCI, JSON.stringify(ingat)); } catch (e) { /* abaikan */ } };
export const INFO = { nama: '', galat: [], putus: 0, coba: 0, cara: '', cek: '' }; export const catatGalat = t => { t = String(t || '').replace(/\s+/g, ' ').trim().slice(0, 220); if (t && INFO.galat[INFO.galat.length - 1] !== t) { INFO.galat.push(t); if (INFO.galat.length > 6) INFO.galat.shift(); ingat.galat = t; catatIngat(); } };
export const sentuh = () => { try { const n = navigator; return /Android|HarmonyOS|Mobile|iPad|iPhone/i.test(n.userAgent || '') || (n.maxTouchPoints > 1 && matchMedia('(pointer: coarse)').matches); } catch (e) { return false; } };
const layarBesar = () => innerWidth * innerHeight > 5.2e5; // tablet: titiknya banyak, kartu grafisnya sama dengan HP
const tingkatAwal = () => sentuh() ? 2 : 3, mutu = () => MUTU[P.tingkat];

// ---------- sambungan ke kartu grafis ----------
let shaderRusak = 0, selang = false, bayangBasi = true, env = null, pagar = null, pagarT = 0, sederhana = 0, periksaLagi = 0;
function kanvasBaru() { const k = document.createElement('canvas'); let ket = ''; k.addEventListener('webglcontextcreationerror', e => { ket = e.statusMessage || 'tanpa keterangan'; }); k.addEventListener('webglcontextlost', e => { e.preventDefault(); e.stopImmediatePropagation(); if (P.kv === k && P.gpu) terputus(); }); return { k, ket: () => ket }; }
function sambung() { // coba dari yang bagus ke yang paling hemat; tiap percobaan memakai kanvas baru
  if (P.uji3d === 'tolak') { INFO.coba++; catatGalat('uji: WebGL ditolak'); return false; } const h = mutu().haluskan; for (const o of [{ antialias: h }, { antialias: false, powerPreference: 'low-power' }, { antialias: false, precision: 'mediump', stencil: false }]) {
    const { k, ket } = kanvasBaru(); INFO.coba++; let r; try { r = new T.WebGLRenderer({ canvas: k, alpha: true, failIfMajorPerformanceCaveat: false, ...o }); } catch (e) { catatGalat(ket() || e.message); if (/blocked|disabled|not supported/i.test(ket())) break; continue; }
    try {
      const gl = r.getContext(); r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.04; r.shadowMap.type = T.PCFShadowMap; r.debug.onShaderError = (g, pr, vs, fs) => { let t = ''; try { t = [g.getProgramInfoLog(pr), g.getShaderInfoLog(vs), g.getShaderInfoLog(fs)].filter(Boolean).join(' | '); } catch (e) { /* abaikan */ } catatGalat('shader: ' + (t || 'gagal disusun')); shaderRusak++; periksaLagi = 2; };
      try { const e = gl.getExtension('WEBGL_debug_renderer_info'); INFO.nama = String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || ''); } catch (e) { /* abaikan */ } env = sederhana < 1 ? buatEnv(r) : null; if (gl.isContextLost()) throw new Error('terputus saat disiapkan');
      P.r = r; P.gpu = true; P.hilang = false; INFO.cara = [o.antialias ? 'halus' : 'hemat', o.precision].filter(Boolean).join(' '); pagar = null; ukuranLama = ''; P.cv.prepend(k); if (P.kv) P.kv.remove(); P.kv = k; sceneKini.environment = env; if (sTiga) sTiga.environment = env; r.shadowMap.enabled = !!mutu().bayang; lepasBayang(); lukisan.hidden = true; if (LP.siap) selesai(); ukur(); periksaLagi = max(periksaLagi, 2); return true;
    } catch (e) { catatGalat(e.message); env = null; try { r.dispose(); r.forceContextLoss(); } catch (x) { /* abaikan */ } }
  } return false;
}
const lepasBayang = () => { for (const l of [sun, lampuTiga]) if (l && l.shadow.map) { l.shadow.map.dispose(); l.shadow.map = null; } };
function terputus(sebab = 'kartu grafis memutus sambungan') { // jangan tunggu dipulihkan peramban: turunkan beban, pakai pelukis prosesor dulu, lalu sambung lagi dengan kanvas bersih
  const r = P.r; P.gpu = false; P.hilang = true; PROSESOR.ya = true; P.r = null; env = null; pagar = null; INFO.putus++; if (!document.hidden) { catatGalat(sebab + ' (tingkat ' + P.tingkat + ', ' + (P.kv ? P.kv.width + 'x' + P.kv.height : '') + ')'); P.tingkat = max(0, P.tingkat - 1); ingat.tingkat = P.tingkat; ingat.putus = (ingat.putus || 0) + 1; ingat.kapan = Date.now(); catatIngat(); }
  try { lepasBayang(); r && r.dispose(); } catch (e) { /* abaikan */ } if (sceneKini) sceneKini.environment = null; if (P.kv) P.kv.style.visibility = 'hidden'; terapMutu(); lukisSekarang(); jadwalSambung(0); if (P.saatHilang) P.saatHilang();
}
/* sambung lagi, makin lama makin jarang. Chrome kadang menahan 3D sekitar dua menit sesudah terputus */
const JEDA = [600, 1500, 4000, 8000, 15000, 30000, 45000, 60000, 120000, 300000]; let ulang = 0, ulangT = 0; function jadwalSambung(i) { clearTimeout(ulangT); ulang = i; if (P.uji3d === 'tolak') return; ulangT = setTimeout(cobaLagi, JEDA[min(i, JEDA.length - 1)]); }
export function cobaLagi(paksa) { if (P.gpu || !P.ada) return P.gpu; if (document.hidden && paksa !== true) { jadwalSambung(ulang); return false; } if (sambung()) { P.ringan = P.tingkat === 0; terapMutu(); hidup(); gambar(); if (P.gpu) { INFO.pulih = (INFO.pulih || 0) + 1; return true; } } else if (paksa !== true) jadwalSambung(ulang + 1); return P.gpu; }

export function mulai(wadah, o = {}) {
  P.cv = wadah; P.ada = true; P.uji3d = o.uji3d || ''; P.tingkat = o.ringan ? 0 : min(tingkatAwal(), ingat.tingkat ?? 9); if (o.tingkat !== undefined) P.tingkat = o.tingkat; P.ringan = P.tingkat === 0;
  sceneKini = new T.Scene(); sceneKini.userData.pantul = 1; cam = new T.PerspectiveCamera(30, 1, .5, 140); P.cam = cam; P.sc = sceneKini;
  sun = new T.DirectionalLight('#fff', 2.5); sun.castShadow = true; const q = sun.shadow.camera; q.left = -9; q.right = 9; q.top = 9; q.bottom = -9; q.near = .5; q.far = 46; sun.shadow.bias = -.0007; sun.shadow.normalBias = .04; hemi = new T.HemisphereLight('#fff', '#d0a274', 2); sceneKini.add(sun, sun.target, hemi);
  lukisan = document.createElement('canvas'); lukisan.className = 'lukisan'; lukisan.hidden = true; wadah.append(lukisan);
  let ok = false; try { ok = sambung(); } catch (e) { catatGalat(e.message); } terapMutu(); PROSESOR.ya = !ok; if (!ok) jadwalSambung(2);
  addEventListener('resize', ukur); ukur(); document.addEventListener('visibilitychange', () => { if (document.hidden) mati(); else { hidup(); if (!P.gpu) cobaLagi(); } }); hidup(); return ok;
}
function terapMutu() { const m = mutu(), n = m.bayang; if (P.r) P.r.shadowMap.enabled = !!n; sun.castShadow = !!n; if (n && sun.shadow.mapSize.x !== n) { if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } sun.shadow.mapSize.set(n, n); } sun.shadow.radius = 3; bayangBasi = true; ukuranLama = ''; ukur(); }
const segarkanBahan = () => sceneKini.traverse(m => { if (m.material) [].concat(m.material).forEach(x => { x.needsUpdate = true; }); });
export function aturRingan(v) { P.ringan = v; if (!P.ada) return; P.tingkat = v ? 0 : tingkatAwal(); if (v) delete ingat.tingkat; else ingat.tingkat = P.tingkat; catatIngat(); terapMutu(); if (P.gpu) segarkanBahan(); }
function turun(sebab) { if (P.tingkat <= 0) return; P.tingkat--; ingat.tingkat = P.tingkat; INFO.turun = sebab; catatIngat(); if (P.tingkat === 0) P.ringan = true; terapMutu(); if (P.tingkat === 0) segarkanBahan(); }
export function ukur() {
  if (!P.ada) return; const w = P.cv.clientWidth || innerWidth, h = P.cv.clientHeight || innerHeight, m = mutu(), d = min(devicePixelRatio || 1, m.dpr, Math.sqrt(m.px / max(1, w * h))), k = [w, h, d, P.gpu].join(); if (k === ukuranLama) return; ukuranLama = k; P.W = w; P.H = h; P.dpr = d; if (P.gpu) { P.r.setPixelRatio(d); P.r.setSize(w, h, false); } basi = true; if (tuju) bidik(tuju, true); }

// ---------- pelukis cadangan (tanpa kartu grafis) ----------
let lukisan, ctxL = null, basi = true, titikL = 1.5e5, lamaL = 120, terakhirL = 0;
const berlapis = () => LP.siap || (!LP.galat && mulaiLapis(P, P.cv, aturKamera)); P.saatLapisGagal = t => catatGalat('lapis: ' + t);
function lukisSekarang() { if (!P.ada || !kini) return; if (berlapis()) { lukisan.hidden = true; aturKamera(); cam.updateMatrixWorld(); bingkai(cam, kini); return; } aturKamera(); const t = performance.now(), k = Math.sqrt(titikL / (P.W * P.H)), w = max(80, P.W * k | 0), h = max(80, P.H * k | 0); if (lukisan.width !== w || lukisan.height !== h || !ctxL) { lukisan.width = w; lukisan.height = h; ctxL = lukisan.getContext('2d', { willReadFrequently: true }); } if (lukisan.hidden) lukisan.hidden = false;
  try { ctxL.putImageData(lukis(sceneKini, cam, { w, h, bayang: 384, latar }), 0, 0); } catch (e) { catatGalat('pelukis: ' + e.message); } const l = performance.now() - t; lamaL += (l - lamaL) * .3; if (lamaL > 170 && titikL > 6e4) titikL *= .75; else if (lamaL < 60 && titikL < 3.2e5) titikL *= 1.15; terakhirL = performance.now(); INFO.lukis = Math.round(lamaL); basi = false; }
export function tepi(a, b, l = 0, r = 0) { const t = P.tepi; if (abs(t.a - a) + abs(t.b - b) + abs(t.l - l) + abs(t.r - r) < 1) return; P.tepi = { a, b, l, r }; if (tuju) bidik(tuju); }
/* kamera langsung di tempat tujuan, tanpa bergeser dulu */
export function lompat() { if (P.sasaran) kini = { ...P.sasaran, t: P.sasaran.t.clone() }; }
/* bidik kotak: pusat [x,y,z], lebar, tinggi, elev & putar (radian) */
export function bidik(o, langsung) {
  if (!P.ada) return; tuju = o; const w = max(60, P.W - P.tepi.l - P.tepi.r), h = max(60, P.H - P.tepi.a - P.tepi.b), f = o.fov || 28, th = tan(f / 2 * PI / 180), kH = P.H / h, jT = (o.tinggi / 2) * kH / th, jL = (o.lebar / 2) * (P.H / w) / th, j = max(jT, jL) + (o.dalam || 0), e = o.elev ?? .32, y = o.putar || 0;
  const n = { t: new T.Vector3(...o.pusat), j, e, y, f, ox: (P.tepi.r - P.tepi.l) / 2, oy: (P.tepi.b - P.tepi.a) / 2 }; if (langsung || !kini) { kini = n; } P.sasaran = n; basi = true;
}
export function waktu(n, langsung) {
  if (!P.ada) return; const w = WAKTU[n] || WAKTU.pagi; P.waktu = n; sun.color.set(w.sun); sun.intensity = w.si; sun.position.set(...w.p); hemi.color.set(w.sky); hemi.groundColor.set(w.gr); hemi.intensity = w.hi; sceneKini.environmentIntensity = w.env; sun.shadow.intensity = n === 'studio' ? .5 : n === 'malam' || n === 'mendung' ? .7 : .82;
  if (latar) latar.dispose(); latar = tex(8, 256, (x, W, H) => { const g = x.createLinearGradient(0, 0, 0, H); w.lg.forEach((c, i) => g.addColorStop([0, .55, 1][i], c)); x.fillStyle = g; x.fillRect(0, 0, W, H); }); sceneKini.background = latar; if (P.set && P.set.userData.waktu) P.set.userData.waktu(n); basi = true;
}
export function pasang(set, w, lihat) { if (!P.ada) return; if (P.set && P.set !== set) { if (P.set.userData.lepas) P.set.userData.lepas(); sceneKini.remove(P.set); } P.set = set; sceneKini.add(set); basi = true; waktu(w || 'pagi'); if (lihat) bidik(lihat, true); }
export function hidup() { if (!P.ada || jalan) return; jalan = true; akhir = performance.now(); requestAnimationFrame(putar); }
export function mati() { jalan = false; }
let lambat = 0, hitung = 0, galatRuntun = 0;
const bergerak = () => { if (hal.size || P.ramai || bintik.length) return true; const s = P.sasaran; return !!(s && kini && (abs(s.j - kini.j) > .02 || abs(s.y - kini.y) > .004 || abs(s.e - kini.e) > .004 || abs(s.ox - kini.ox) > 1 || abs(s.oy - kini.oy) > 1)); };
function gpuSibuk() { if (!pagar || !P.gpu) return false; const gl = P.r.getContext(); if (gl.isContextLost()) return false; const s = gl.clientWaitSync(pagar, 0, 0); if (s === gl.TIMEOUT_EXPIRED && performance.now() - pagarT < 1200) return true; gl.deleteSync(pagar); pagar = null; return false; } // jangan menumpuk pekerjaan di kartu grafis
function putar(n) {
  if (!jalan) return; requestAnimationFrame(putar); const m = mutu(), batas = !P.gpu ? 12 : bergerak() && !(sentuh() && layarBesar()) ? m.ramai : m.tenang; if (n - akhir < batas || gpuSibuk()) return; const dt = min(P.maksDt || .05, (n - akhir) / 1000), asli = n - akhir; akhir = n; if (P.beku) return;
  try { maju(dt); galatRuntun = 0; } catch (e) { catatGalat('gambar: ' + e.message); if (++galatRuntun === 20 && P.gpu) turunBahan(); if (P.uji) console.error(e); }
  // pengawas kelancaran: kalau terus tersendat, turunkan mutu gambar sendiri
  if (P.gpu && P.tingkat && !P.tetap && !document.hidden) { hitung++; lambat += asli > batas + 27 ? 1 : asli < batas + 9 ? -1 : 0; if (lambat < 0) lambat = 0; if (lambat > 70 && hitung > 100) { lambat = 0; hitung = 0; turun('tersendat'); } }
}
export function maju(dt) {
  P.t += dt; for (const f of [...P.tiap]) f(dt, P.t); const s = P.sasaran; if (s && kini) { const k = 1 - Math.exp(-dt * 5.5); kini.t.lerp(s.t, k); for (const q of ['j', 'e', 'y', 'f', 'ox', 'oy']) kini[q] += (s[q] - kini[q]) * k; }
  if (P.gpu) gambar(); else if (berlapis()) { if (kini) { aturKamera(); cam.updateMatrixWorld(); bingkai(cam, kini); } } else if (performance.now() - terakhirL > max(400, lamaL * 6)) lukisSekarang();
}
function aturKamera(cam = P.cam, c = kini) { const g = c === kini ? P.goyang || 0 : 0; cam.fov = c.f; cam.aspect = P.W / P.H; cam.position.set(c.t.x + sin(c.y) * cos(c.e) * c.j + (g ? sin(P.t * 60) * g : 0), c.t.y + sin(c.e) * c.j, c.t.z + cos(c.y) * cos(c.e) * c.j); cam.lookAt(c.t); cam.setViewOffset(P.W, P.H, c.ox, c.oy, P.W, P.H); cam.updateProjectionMatrix(); if (g) P.goyang = g < .003 ? 0 : g * .9; }
export function gambar() {
  if (!P.ada || !kini) return; if (!P.gpu) return lukisSekarang(); aturKamera(); if (sederhana) sederhanakan(sceneKini); const r = P.r, gl = r.getContext(); if (P.uji3d === 'shader' && sederhana < 2 && periksaLagi) { catatGalat('uji: shader gagal'); shaderRusak++; } const hemat = P.tingkat < 3; r.shadowMap.autoUpdate = !hemat; if (hemat && ((selang = !selang) || bayangBasi)) { r.shadowMap.needsUpdate = true; bayangBasi = false; } r.render(sceneKini, cam); // di HP dan tablet bayangan diperbarui tiap dua gambar
  if (periksaLagi > 0) { periksaLagi--; if (!periksa(gl)) return turunBahan(); } if (!pagar) { pagar = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); pagarT = performance.now(); gl.flush(); }
}
// ---------- pemeriksaan hasil: kosong atau satu warna berarti gagal, lalu bahan disederhanakan bertahap ----------
function periksa(gl) { if (gl.isContextLost()) return true; const W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, p = new Uint8Array(4), l = []; if (W < 40 || H < 40) return true; for (let i = 0; i < 25; i++) { gl.readPixels(W * (.1 + .2 * (i % 5)) | 0, H * (.1 + .2 * (i / 5 | 0)) | 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p); l.push([...p]); } const rentang = [0, 1, 2].map(k => max(...l.map(q => q[k])) - min(...l.map(q => q[k]))), hitam = l.filter(q => q[0] + q[1] + q[2] < 24).length, bening = l.filter(q => q[3] < 40).length; if (P.uji3d === 'kosong' && sederhana < 1) rentang.fill(0); INFO.cek = `beda ${rentang.join('/')}, hitam ${hitam}, bening ${bening}, galat ${gl.getError()}`; return max(...rentang) > 6 && hitam < 20 && bening < 13 && !shaderRusak; }
function turunBahan() { sederhana++; shaderRusak = 0; if (sederhana > 2) { sederhana = 0; P.uji3d ||= 'tolak'; catatGalat('gambar 3D kosong, memakai pelukis prosesor'); const r = P.r; P.gpu = false; P.hilang = true; P.r = null; if (P.kv) P.kv.style.visibility = 'hidden'; try { r.dispose(); r.forceContextLoss(); } catch (e) { /* abaikan */ } lukisSekarang(); return; } env = null; sceneKini.environment = null; P.r.shadowMap.enabled = false; sun.castShadow = false; periksaLagi = 2; gambar(); }
const polosKe = new WeakMap(); function sederhanakan(s) { s.traverse(m => { const a = m.material; if (!a || !m.isMesh || a.userData.sd === sederhana) return; const asal = a.userData.asal || a, k = polosKe.get(asal) || {}; let b = k[sederhana]; if (!b) { const o = { color: asal.userData.u ? asal.userData.u.uW.value : asal.color, map: asal.map, transparent: asal.transparent, opacity: asal.opacity, side: asal.side, vertexColors: asal.vertexColors, depthWrite: asal.depthWrite }; if (!o.map) delete o.map; b = sederhana === 1 && !asal.isMeshBasicMaterial ? new T.MeshToonMaterial(o) : new T.MeshBasicMaterial(o); b.userData = { sd: sederhana, asal, simpan: 1 }; k[sederhana] = b; polosKe.set(asal, k); } if (asal.side === T.BackSide && sederhana === 2) m.visible = false; m.material = b; }); }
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
  if (!P.ada || !P.set) return; const n = P.ringan ? 5 : o.n || 10, w = o.warna || ['#ffd13b']; for (let i = 0; i < n; i++) { const m = new T.Mesh(o.geo || PG.kotak, bahanP(w[i % w.length])); m.userData.lapis = { titik: w[i % w.length] }; m.position.set(v.x ?? v[0], v.y ?? v[1], v.z ?? v[2]); const a = Math.random() * 7, k = (o.kuat || 2.4) * (.5 + Math.random() * .7); m.scale.setScalar((o.uk || .1) * (.6 + Math.random() * .8)); P.sc.add(m); bintik.push({ m, vx: cos(a) * k * .6, vy: k * (1 + Math.random() * .5), vz: sin(a) * k * .6, u: 0, l: (o.lama || .9) * (.7 + Math.random() * .5), s: m.scale.x }); } }
const PG = { kotak: new T.DodecahedronGeometry(1, 0), koin: new T.CylinderGeometry(1, 1, .28, 14) }, mp = {}; const bahanP = c => mp[c] || (mp[c] = new T.MeshStandardMaterial({ color: c, roughness: .3 })); export const GEO_KOIN = PG.koin;
P.tiap.add(dt => { for (let i = bintik.length - 1; i >= 0; i--) { const b = bintik[i]; b.u += dt; b.vy -= 9 * dt; b.m.position.x += b.vx * dt; b.m.position.y += b.vy * dt; b.m.position.z += b.vz * dt; b.m.rotation.x += dt * 7; b.m.rotation.y += dt * 5; const k = max(0, 1 - b.u / b.l); b.m.scale.setScalar(b.s * min(1, k * 2.5)); if (k <= 0) { P.sc.remove(b.m); bintik.splice(i, 1); } } });
let hj; export function hujan(ya) { if (!P.ada) return; if (!ya) { if (hj) hj.visible = false; return; } if (!hj) { const n = P.ringan ? 90 : 240, a = acak('hujan'); hj = new T.InstancedMesh(new T.BoxGeometry(.022, .75, .022), new T.MeshBasicMaterial({ color: '#dcecff', transparent: true, opacity: .55 }), n); hj.frustumCulled = false; hj.userData.lapis = { garis: 1 }; hj.userData.l = [...Array(n)].map(() => [(a() - .5) * 20, a() * 14, (a() - .5) * 18]); P.sc.add(hj); const m = new T.Matrix4(); P.tiap.add(dt => { if (!hj.visible) return; hj.userData.l.forEach((q, i) => { q[1] -= dt * 17; if (q[1] < -1) q[1] += 14; m.makeRotationZ(.08); m.setPosition(q[0], q[1], q[2]); hj.setMatrixAt(i, m); }); hj.instanceMatrix.needsUpdate = true; }); } hj.visible = true; }

// ---------- potret: ikon, kartu, dan wajah tokoh ----------
// Memakai sambungan yang sama dengan panggung (satu saja untuk seluruh permainan). Tanpa kartu grafis, prosesor yang melukis.
let sTiga, lampuTiga, camTiga, utang = false; export const ikonKe = new Map();
export function potret(isi, px, o = {}) { // isi: Object3D -> kanvas baru
  if (!P.ada) return null; if (!sTiga) { sTiga = new T.Scene(); sTiga.userData.pantul = 1; sTiga.environment = env; const l = lampuTiga = new T.DirectionalLight('#fff0d8', 2.7); l.position.set(-3, 6, 2.5); l.castShadow = true; l.shadow.mapSize.set(512, 512); const q = l.shadow.camera; q.left = q.bottom = -1.6; q.right = q.top = 1.6; l.shadow.bias = -.0008; l.shadow.normalBias = .02; sTiga.add(l); camTiga = new T.PerspectiveCamera(24, 1, .1, 40); }
  const [w, h] = Array.isArray(px) ? px : [px, px], c = camTiga, e = o.elev ?? .95, j = o.jarak || 5.6; c.aspect = w / h; c.fov = o.fov || 24; c.position.set(0, sin(e) * j, cos(e) * j); c.lookAt(0, o.y || 0, 0); c.updateProjectionMatrix(); const k = document.createElement('canvas'); k.width = w; k.height = h; const x = pena(k); x.imageSmoothingQuality = 'high'; sTiga.add(isi);
  try {
    if (P.gpu) { // dilukis di pojok kanvas panggung, disalin, lalu panggung digambar ulang sebelum sempat terlihat
      const r = P.r, m = mutu(), s = m.haluskan ? 1 : min(2, Math.sqrt(1.4e6 / (w * h))), a = w * s | 0, b = h * s | 0; let W = P.kv.width, H = P.kv.height; lampuTiga.castShadow = o.bayang !== false && !!m.bayang; if (sederhana) sederhanakan(sTiga); if (a > W || b > H) { r.setPixelRatio(1); r.setSize(max(a, 64), max(b, 64), false); W = P.kv.width; H = P.kv.height; ukuranLama = ''; }
      const d = r.getPixelRatio(); r.setViewport(0, 0, a / d, b / d); r.setScissor(0, 0, a / d, b / d); r.setScissorTest(true); r.shadowMap.needsUpdate = bayangBasi = true; r.render(sTiga, c); x.drawImage(P.kv, 0, H - b, a, b, 0, 0, w, h); r.setScissorTest(false); r.setViewport(0, 0, W / d, H / d); if (!utang) { utang = true; queueMicrotask(() => { utang = false; ukur(); if (P.gpu) gambar(); }); }
      if (!r.getContext().isContextLost() && berisi(x, w, h)) { sTiga.remove(isi); return k; } x.clearRect(0, 0, w, h);
    }
    const s = w * h > 2e5 ? 1 : 1.6, a = w * s | 0, b = h * s | 0, d = lukis(sTiga, c, { w: a, h: b, bayang: o.bayang !== false ? 512 : 0 }), z = document.createElement('canvas'); z.width = a; z.height = b; pena(z).putImageData(d, 0, 0); x.drawImage(z, 0, 0, w, h);
  } catch (e) { catatGalat('potret: ' + e.message); sTiga.remove(isi); return null; } sTiga.remove(isi); return k;
}
const berisi = (x, w, h) => { const d = x.getImageData(w * .3 | 0, h * .3 | 0, max(1, w * .4 | 0), max(1, h * .5 | 0)).data; let n = 0; for (let i = 3; i < d.length; i += 164) if (d[i] > 60) n++; return n > 3; };
/* catatan singkat untuk dilaporkan bila gambarnya bermasalah */
export function keterangan() { const n = navigator, h = P.gpu && P.r.info; return [`Gambar: ${P.gpu ? '3D lewat kartu grafis, tingkat ' + P.tingkat + (sederhana ? ', bahan sederhana ' + sederhana : '') + ', ' + INFO.cara : P.ada ? LP.siap ? 'berlapis tanpa kartu grafis, ' + LP.utas + ' utas, tempat ' + LP.msDiam + ' ms, benda ' + Math.round(LP.msBenda) + ' ms' : 'pelukis prosesor, ' + (INFO.lukis || 0) + ' ms' : 'mati'}`, `Kartu grafis: ${INFO.nama || 'tidak terbaca'}`, `Pesan terakhir: ${INFO.galat.slice(-3).join(' // ') || ingat.galat || 'tidak ada'}`, `Terputus: ${INFO.putus} kali sekarang, ${ingat.putus || 0} kali sejak awal, dicoba ${INFO.coba} kali${INFO.pulih ? ', pulih ' + INFO.pulih + ' kali' : ''}`, `Kanvas: ${P.gpu ? P.kv.width + 'x' + P.kv.height : lukisan ? lukisan.width + 'x' + lukisan.height : '-'} dari layar ${innerWidth}x${innerHeight}, kerapatan ${(devicePixelRatio || 1).toFixed(2)}`, `Beban: ${h ? h.render.calls + ' panggilan, ' + h.render.triangles + ' segitiga, ' + h.memory.geometries + ' bentuk, ' + h.memory.textures + ' tekstur' : '-'}`, `Memori alat: ${n.deviceMemory || '?'} GB, inti ${n.hardwareConcurrency || '?'}`, `Pemeriksaan: ${INFO.cek || '-'}${INFO.turun ? ', diturunkan karena ' + INFO.turun : ''}`, `Peramban: ${n.userAgent}`]; }
export { T, jepit, halus };
