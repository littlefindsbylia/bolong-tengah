// ============================================================
//  BOLONG TENGAH — ADEGAN
//  Jembatan antara alur permainan dan gambar 3D. Semua fungsi aman dipanggil walau 3D tidak ada.
// ============================================================
import * as Pg from './panggung.js'; import * as W from './tempat.js'; import * as O from './orang.js'; import * as D from './donat.js';
import { T, P, gerakkan, LK, percik, uap, keLayar } from './panggung.js';
const orangKe = new Map(), masaKe = new Map(); let kini = null, aktor = [];
const { sin, cos, PI, min, max, abs, random } = Math;
export const pemeran = id => { if (!orangKe.has(id)) { const r = O.ringankan(O.PEMERAN[id]()); r.bj = orangKe.size; orangKe.set(id, r); } return orangKe.get(id); };
const massa = (jenis, bj) => { const k = jenis + bj; if (!masaKe.has(k)) masaKe.set(k, { r: O.ringankan(O.pembeli(jenis, bj), true), pakai: false }); return masaKe.get(k); };
export const PETA_SEG = { anak: 'anak', ibu2: 'ibu2', kantor: 'kantor', muda: 'muda', sepuh: 'sepuh', umum: 'umum', pekerja: 'kantor', pelajar: 'muda', penikmat: 'umum', keluarga: 'ibu2' };
P.tiap.add((dt, t) => { if (P.set && P.set.userData.maju) P.set.userData.maju(dt, t); for (const a of [...aktor]) a.maju(dt * (a.laju || 1), t); });

class Aktor { // satu orang yang tampil di panggung
  constructor(r, induk) { this.r = r; this.t0 = random() * 9; this.w = { m: 'smile' }; this.j = null; this.o = {}; this.jl = 0; induk.add(r); aktor.push(this); r.userData.lapis = this.L = { tutup: true, maks: 16, kunci: () => this.kunci(), pose: () => this.pose(), gerak: () => this.goyang() }; }
  bebas() { this.L.tutup = false; this.L.kaki = () => this.r.scale.x; this.L.maks = 10; return this; }
  // tanpa kartu grafis: hanya beberapa sikap yang dilukis, sisanya digoyang sebagai gambar
  kunci() { const f = P.t + this.t0, w = { ...this.w }; if (this.bicara && sin(f * 13) + sin(f * 7.3) > -.4) { w.m = 'omong'; w.mo = [.32, .55, .8][min(2, abs(sin(f * 11)) * 3 | 0)]; } else if (this.L.tutup && f % 3.3 < .14) { w.L = .05; w.R = .05; } this.muka = w; this.fase = this.j ? 1 + (Math.floor(f * 9 / PI) & 1) : 0; this.ryq = Math.round(Math.atan2(sin(this.ry), cos(this.ry)) / (this.L.tutup ? .25 : .5)) * (this.L.tutup ? .25 : .5); return this.fase + '|' + this.ryq + '|' + JSON.stringify(w) + JSON.stringify(this.o) + (this.d ? this.d.userData.k : ''); }
  pose() { const r = this.r, p = r.position.clone(), ry = r.rotation.y; if (this.j && this.L.tutup) { r.position.x = this.j.x; r.position.z = this.j.z; } r.rotation.y = this.ryq; O.gerak(r, this.fase === 1 ? PI / 18 : this.fase === 2 ? PI / 6 : .3, this.fase ? 1 : 0, this.o); r.wajah({ ...this.muka, blink: false, t: .4 }); return () => { r.position.copy(p); r.rotation.y = ry; }; }
  goyang() { const f = P.t + this.t0; return this.j ? { dy: abs(cos(f * 9)) * .07 * this.r.scale.x, rot: sin(f * 9) * .025 } : { sy: 1 + sin(f * 2.4) * .006, rot: sin(f * 1.3) * .005 }; }
  taruh(x, y, z, ry = 0) { this.r.position.set(x, y, z); this.r.rotation.y = this.ry = ry; return this; }
  raut(w) { this.w = w; return this; }
  jalan(x, z, d, ryAkhir) { return new Promise(ok => { const p = this.r.position; if (!P.ada) return ok(); this.j = { x0: p.x, z0: p.z, x, z, t: 0, d, ok, ry: ryAkhir }; this.ry = Math.atan2(x - p.x, z - p.z); }); }
  maju(dt, t) { const r = this.r, q = this.j; if (q) { q.t += dt; const k = min(1, q.t / q.d); r.position.x = q.x0 + (q.x - q.x0) * k; r.position.z = q.z0 + (q.z - q.z0) * k; this.jl += (1 - this.jl) * min(1, dt * 12); if (k >= 1) { this.j = null; if (q.ry !== undefined) this.ry = q.ry; q.ok(); } } else this.jl += (0 - this.jl) * min(1, dt * 9); if (!P.gpu) return; let d = this.ry - r.rotation.y; d = Math.atan2(sin(d), cos(d)); r.rotation.y += d * min(1, dt * 11); const f = t + this.t0; O.gerak(r, f, this.jl, this.o); r.wajah({ ...this.w, t: f, ...(this.bicara && sin(f * 13) + sin(f * 7.3) > -.4 ? { m: 'omong', mo: .3 + .5 * abs(sin(f * 11)) } : {}) }); }
  pergi() { aktor = aktor.filter(a => a !== this); if (this.j) { this.j.ok(); this.j = null; } this.r.removeFromParent(); if (this.lepas) this.lepas(); }
}
function bersih() { for (const a of [...aktor]) a.pergi(); }
const RAUT = { smile: { m: 'smile' }, grin: { m: 'grin', happy: 1 }, smirk: { m: 'smirk', brow: .12, br: .5 }, frown: { m: 'frown', brow: -.25 }, flat: { m: 'flat', L: .75, R: .75 }, wob: { m: 'wob', brow: -.3, sweat: .4 }, O: { m: 'O', ps: .8, by: .6 }, marah: { m: 'teeth', brow: .4 }, senang: { m: 'grin', L: .05, R: .05, happy: 1 }, sedih: { m: 'frown', brow: -.35, tear: 1 } };
export const raut = n => RAUT[n] || RAUT.smile;

/* lepaskan memori kartu grafis dari tempat yang ditinggalkan. Aman untuk benda yang nanti dipakai lagi: three.js mengirim ulang sendiri */
const buang = o => { if (!o) return; o.traverse(m => { if (m.isInstancedMesh) m.dispose(); if (m.geometry) m.geometry.dispose(); const a = m.material; if (a) { if (a.map) a.map.dispose(); if (a.alphaMap) a.alphaMap.dispose(); if (!a.userData.simpan) a.dispose(); } }); };
function ganti(set, w, lihat, jenis) { const lama = kini; bersih(); kini = { set, jenis }; P.ramai = jenis === 'jual'; Pg.pasang(set, w, lihat); if (lama && lama.set !== set) buang(lama.set); return kini; }
const dpr = {};
const tkDapur = s => s.b === 7 ? 1 : s.b === 5 ? 2 : s.b >= 3 ? 3 : s.b === 2 ? 2 : s.alat.kompor ? 1 : 0;

// ---------- dapur ----------
export function dapur(s, w = 'subuh', o = {}) {
  if (!P.ada) return; const tk = tkDapur(s), set = dpr[tk] || (dpr[tk] = W.dapur(tk)), u = set.userData; ganti(set, w, u.lihat[o.v || 'pagi'], 'dapur'); while (u.isi.children.length) u.isi.remove(u.isi.children[0]); u.panas = o.panas || 0; kini.pemain = new Aktor(pemeran(s.jk), set).taruh(...u.pemain); Pg.hujan(false);
  if (o.tamu) { kini.tamu = new Aktor(pemeran(o.tamu), set).taruh(...u.tamu, -.35).raut(raut(o.raut)); }
  if (o.sisa) { const t = new D.Tumpukan(o.sisa.k, 24, P.ringan); t.g.position.set(...u.nampan); t.atur(W.susunNampan(min(24, o.sisa.n), 1.7, 1.3, .29)); u.isi.add(t.g); }
}
export const lihatDapur = v => { if (P.ada && kini && kini.jenis === 'dapur') Pg.bidik(kini.set.userData.lihat[v]); };
// ---------- menggoreng ----------
export function siapGoreng(s, k, o = {}) {
  if (!P.ada) return null; if (!kini || kini.jenis !== 'dapur' || o.baru) dapur(s, o.w || 'subuh', { v: 'goreng' }); const u = kini.set.userData; while (u.isi.children.length) u.isi.remove(u.isi.children[0]); Pg.bidik(u.lihat.goreng); const a = k.split('.')[0], m = D.bahanAdonan(a), un = m.userData.u; un.uA.value = 0; un.uB.value = 0; const g = D.geoAdonan(1, 40, 20), l = u.titik.map((p, i) => { const x = new T.Mesh(g, m); x.castShadow = true; x.scale.setScalar(.41); x.position.set(p[0], p[1], p[2]); x.rotation.y = i * 1.3; u.isi.add(x); x.userData.lapis = { pudar: true, get tutup() { return !x.userData.terbang; }, skala: .41, maks: 26, kunci: () => a + Math.round(un.uA.value * 10) + ',' + (x.userData.terbang ? 't' : 'm'), gerak: () => ({ sy: max(.08, abs(cos(x.rotation.x))) }), pose: () => { const q = x.position.clone(), rx = x.rotation.x, sc = x.scale.x, u0 = un.uA.value; x.position.set(p[0], p[1], p[2]); x.rotation.x = 0; x.scale.setScalar(.41); un.uA.value = Math.round(u0 * 10) / 10; return () => { x.position.copy(q); x.rotation.x = rx; x.scale.setScalar(sc); un.uA.value = u0; }; } }; return x; });
  const pm = kini.pemain; if (pm) { pm.o = { angguk: .28, tangan: { R: [[.42, .55, .62], 'kepal'], L: [[-.5, .3, .5], 'kepal'] } }; pm.raut({ m: 'smirk', py: .8 }); }
  P.ramai = true; const goyang = (dt, t) => { if (goyang.mati) return; l.forEach((x, i) => { if (!x.userData.terbang) x.position.y = u.titik[i][1] + sin(t * 2.6 + i * 1.7) * .02; }); }; P.tiap.add(goyang);
  return {
    masuk: async () => { u.panas = .3; await Promise.all(l.map((x, i) => { x.userData.terbang = 1; const y = u.titik[i][1]; x.position.y = 9; return gerakkan(.32, q => { x.position.y = y + (1 - q) * 2.4; }, z => z * z, i * .07).then(() => { x.userData.terbang = 0; percik(u.titik[i], { n: 5, warna: ['#ffe9ae', '#ffcf6a'], uk: .05, kuat: 1.6, lama: .5 }); }); })); u.panas = 1; },
    matang: (atas, bawah) => { un.uA.value = atas; un.uB.value = bawah; },
    balik: async () => { P.goyang = .03; const a0 = un.uA.value, b0 = un.uB.value; await Promise.all(l.map((x, i) => { x.userData.terbang = 1; const y = u.titik[i][1]; return gerakkan(.36, q => { x.position.y = y + sin(q * PI) * .85; x.rotation.x = q * PI; }, LK.rata, i * .03); })); l.forEach(x => { x.rotation.x = 0; x.userData.terbang = 0; }); un.uA.value = b0; un.uB.value = a0; l.forEach((x, i) => { if (i % 2) percik(u.titik[i], { n: 4, warna: ['#ffe9ae'], uk: .045, kuat: 1.4, lama: .45 }); }); },
    angkat: async (jadi) => { u.panas = .35; const np = W.susunNampan(6, 1.7, 1.3, .3); await Promise.all(l.map((x, i) => { x.userData.terbang = 1; const p0 = x.position.clone(), p1 = [u.nampan[0] + np[i].x, u.nampan[1] + np[i].y, u.nampan[2] + np[i].z]; return gerakkan(.55, q => { x.position.set(p0.x + (p1[0] - p0.x) * q, p0.y + (p1[1] - p0.y) * q + sin(q * PI) * 1.3, p0.z + (p1[2] - p0.z) * q); x.scale.setScalar(.41 + (.3 - .41) * q); }, LK.lembut, i * .06); })); Pg.bidik(u.lihat.nampan); await gerakkan(.35, () => { }); const t = new D.Tumpukan(k, 24, P.ringan), n = min(24, jadi || 6), ps = W.susunNampan(n, 1.7, 1.3, .3); t.g.position.set(...u.nampan); u.isi.add(t.g); l.forEach(x => u.isi.remove(x)); if (!P.gpu) t.atur(ps); else await gerakkan(.6, q => { t.atur(ps.map((p, i) => { const z = max(0, min(1, q * 1.8 - i / n * .8)); return { ...p, s: p.s * (.6 + .4 * LK.mental(z)), y: p.y + (1 - z) * .5 }; })); }, LK.rata); percik([u.nampan[0], u.nampan[1] + .5, u.nampan[2]], { warna: ['#ffd13b', '#ff8fa8', '#fff'], n: 14, uk: .06 }); },
    selesai: () => { P.ramai = false; goyang.mati = 1; P.tiap.delete(goyang); u.panas = 0; if (pm) pm.o = {}; },
  };
}
// ---------- meja donat besar ----------
let mejaSet; const dsKe = new Map();
export function meja(k, o = {}) {
  if (!P.ada) return null; if (!mejaSet) mejaSet = W.meja(); const u = mejaSet.userData; if (!kini || kini.set !== mejaSet) { ganti(mejaSet, 'studio', o.lihat || u.lihat.semua, 'meja'); Pg.hujan(false); } else Pg.bidik(o.lihat || u.lihat.semua); { const w = o.warna || '#ffd17a'; if (u.warna !== w) { u.warna = w; P.versi = (P.versi || 0) + 1; } u.lantai.material.color.set(w); } if (u.d && u.d.userData.k !== k) { mejaSet.remove(u.d); u.d = null; }
  if (!u.d) { const id = k; let d = dsKe.get(id); if (!d) { d = D.donatBesar(k, 3, P.ringan ? .55 : 1); dsKe.set(id, d); if (dsKe.size > 8) { const [q, x] = dsKe.entries().next().value; if (x !== d) { x.traverse(m => { m.geometry && m.geometry.dispose(); m.isInstancedMesh && m.dispose(); }); dsKe.delete(q); } } } u.d = d; mejaSet.add(d); D.siram(d, 1); D.jatuhkan(d, 1); if (!o.diam) { d.scale.setScalar(.7); gerakkan(.45, q => d.scale.setScalar(.7 + .3 * q), LK.mental); } } u.maju = (dt, t) => { if (u.d && !u.diam) { u.d.rotation.y += dt * (o.putar ?? .35); u.d.rotation.z = sin(t * .9) * .02; } }; u.diam = !!o.diam; return u.d;
}
export const siram = (d, p) => d && D.siram(d, p), jatuhkan = (d, p, h) => d && D.jatuhkan(d, p, h);

// ---------- berjualan ----------
let jl = null;
export function jualan(s, j, w, ui) { // j: jualan dari inti, ui: { gelembung(pos, jenis, teks), info }
  if (!P.ada) return null; const o = { usaha: (s.usaha || 'DONAT').toUpperCase(), k: j.baris.map(b => b.k), payung: s.alat.payung, etalase: s.alat.etalase, spanduk: s.alat.spanduk, kompor: s.alat.kompor, kopi: s.alat.kopi, kursi: s.alat.kursi, foto: s.flag.foto, gambar: s.flag.arul >= 2 }; let set;
  if (s.b === 1) { o.rival = s.h.rival === j.r.tempat || s.h.rival === 'semua'; set = W.lapak(j.r.tempat, o); } else if (s.b === 2) set = W.toko({ ...o, menu: j.baris.map(b => (s.buku.find(x => x.k === b.k) || {}).nama) }); else { set = W.trio(j.baris.map(b => ({ id: b.id, nama: ui.nama(b.id), warna: ui.warna(b.id), k: b.k, ungu: !!(j.kol && j.kol.id === b.id) })), s.b === 0 || s.b === 7 ? 'warung' : s.b === 4 ? 'kota' : 'cabang'); set.userData.susun(tegak()); }
  const u = set.userData; ganti(set, w, u.lihat.semua, 'jual'); jl = { s, j, u, set, ui, slot: {}, trio: !!u.kios, kec: 1 }; const isi = () => j.baris.forEach((b, i) => jl.trio ? u.kios[i].userData.isi(min(16, b.sisa)) : u.isi(i, b.sisa)); isi(); jl.isi = isi;
  if (jl.trio) { u.kios.forEach((k, i) => { const tk = s.b === 6 && j.baris[i].m ? j.baris[i].m : (s.b === 5 || s.b === 7) && j.r && j.r.kunjung === i ? s.jk : null; if (tk) { const a = new Aktor(pemeran(tk), k), r = a.r; r.scale.setScalar(r.skala * .9); a.lepas = () => r.scale.setScalar(r.skala); a.taruh(0, .1, -.95).raut(raut('smile')); return; } const p = massa(s.b === 0 || s.b === 7 ? ['ibu2', 'sepuh', 'umum'][i] : 'kantor', 40 + i); if (!p.pakai) { p.pakai = true; const a = new Aktor(p.r, k); a.lepas = () => { p.pakai = false; p.r.scale.setScalar(p.r.skala); }; p.r.scale.setScalar(p.r.skala * .9); a.taruh(0, .1, -.95); } }); }
  else { jl.pemain = new Aktor(pemeran(s.jk), set).taruh(...u.pemain); if (s.b === 2) { new Aktor(pemeran('yuni'), set).taruh(...u.yuni).raut({ m: s.sm < 35 ? 'flat' : 'smile' }); new Aktor(pemeran('fajar'), set).taruh(...u.fajar).raut({ m: s.sm < 35 ? 'frown' : 'smile', L: .7, R: .7 }); } if (u.rival) new Aktor(pemeran('dimas'), u.rival).taruh(0, 0, -.95).raut(raut('grin')); }
  Pg.hujan(w === 'hujan' || s.h.cuaca === 'hujan'); return jl;
}
export const tegak = () => P.W >= 860 && P.W / P.H >= 1.1 ? (P.W - 460) < P.H * .95 : P.W < (P.H - 330) * 1.05; // ruang kosong di luar panel jualan
addEventListener('resize', () => setTimeout(() => { if (jl && kini && kini.set === jl.set && jl.trio) { jl.u.susun(tegak()); Pg.bidik(jl.u.lihat.semua); } }, 60));
export function segarkan() { if (jl) jl.isi(); }
export function datang(e, h) { // satu pembeli tampil: jalan, melihat, memutuskan, pergi
  if (!jl) return; const J = jl, u = J.u, bi = h.baris ?? J.j.baris.findIndex(b => b.id === e.id), maks = P.ringan ? 4 : 8; if (h.sebab === 'lewat' && random() < .55) return; if (aktor.length > maks + 4) { tampil(J, e, h, bi, null); return; }
  const ki = J.trio ? J.j.baris.findIndex(b => b.id === e.id) : 0, ruang = J.trio ? u.kios[ki] : J.set, sl = J.trio ? [[1.78, .8], [-1.78, .8], [1.5, 2.3], [-1.5, 2.4]] : u.slot, sk = J.slot[ki] ||= []; let i = sl.findIndex((_, q) => !sk[q]); if (i < 0) { tampil(J, e, h, bi, null); return; } sk[i] = 1;
  let p = null; for (let q = 0; q < 6 && !p; q++) { const m = massa(PETA_SEG[e.sg] || 'umum', (e.q * 1000 + q | 0) % (P.ringan ? 2 : 4)); if (!m.pakai) p = m; } if (!p) { sk[i] = 0; tampil(J, e, h, bi, null); return; }
  p.pakai = true; const a = new Aktor(p.r, ruang).bebas(), k = J.trio ? .84 : 1; p.r.scale.setScalar(p.r.skala * k); a.lepas = () => { p.pakai = false; p.r.scale.setScalar(p.r.skala); }; const [x, z] = sl[i], sisi = x > 0 ? 1 : -1, jx = J.trio ? 3.3 : 5.6, y = J.trio ? .1 : 0, lj = () => 1 / J.kec; a.taruh(x + sisi * (J.trio ? 1.7 : jx), y, z + (J.trio ? 1.6 : .7), -sisi); a.laju = J.kec;
  (async () => { await a.jalan(x, z, .85, -sisi * (z > 1.8 ? 2.2 : .95)); a.raut({ m: 'flat', px: -sisi * .6, py: .5 }); await gerakkan(.32 * lj(), () => { }); if (jl !== J) return; tampil(J, e, h, bi, a); a.ry = -sisi * .35; if (h.beli) { a.raut(h.puas ? raut('senang') : { m: 'smile' }); a.o = { tangan: { R: [[.3, .62, .55], 'kepal'], L: [[-.3, .62, .55], 'kepal'] } }; const d = D.satuKecil(J.j.baris[bi].k, .27 / (p.r.skala * k), P.ringan); d.position.set(0, .72, .66); d.rotation.x = .5; d.userData.k = J.j.baris[bi].k; p.r.p.TO.add(d); a.d = d; const l0 = a.lepas; a.lepas = () => { d.removeFromParent(); l0(); }; } else a.raut(raut({ habis: 'frown', mahal: 'O', selera: 'flat', dingin: 'flat' }[h.sebab] || 'flat')); await gerakkan(.5 * lj(), () => { }); if (jl !== J) return; sk[i] = 0; await a.jalan(x + sisi * (J.trio ? 1.9 : jx), z + (J.trio ? 1.5 : 1.0), .9); a.pergi(); })();
}
const vv = new T.Vector3();
function tampil(J, e, h, bi, a) { const u = J.u, b = J.j.baris[bi]; if (h.beli) { J.isi(); const p = J.trio ? u.kios[bi].localToWorld(vv.set(0, 1.9, .3)).clone() : u.atasBaris(bi).clone(); percik(p, { geo: Pg.GEO_KOIN, warna: ['#ffd13b', '#ffb52e'], n: min(6, 2 + h.beli), uk: .1, kuat: 2.2 }); J.ui.gelembung(p, 'uang', h); } else if (a) { a.r.top.getWorldPosition(vv); J.ui.gelembung(vv.clone(), h.sebab, h); } }
export function cahayaHari(t, cuaca) { if (!P.ada || !kini) return; const w = cuaca === 'hujan' || cuaca === 'mendung' ? 'mendung' : t < .38 ? 'pagi' : t < .72 ? 'siang' : 'sore'; if (P.waktu !== w) Pg.waktu(w); }
export function laju(k) { if (jl) { jl.kec = k; aktor.forEach(a => { if (a.lepas) a.laju = k; }); } }
export function berhentiJual() { jl = null; P.ramai = false; Pg.hujan(false); }
// ---------- orang bicara ----------
export function bicara(id, m, o = {}) { if (!P.ada || !kini) return null; diam(); const u = kini.set.userData; let induk = kini.set, ps = u.tamu || [0, 0, 2], ry = -.35; if (u.kios) { induk = u.kios[1] || u.kios[0]; ps = [1.75, .1, 1.1]; ry = -.3; Pg.bidik(u.dekat(u.kios.indexOf(induk))); } else Pg.bidik(u.lihat[u.lihat.orang ? 'orang' : 'dekat']); const r = pemeran(id); aktor.filter(a => a.r === r).forEach(a => a.pergi()); const a = new Aktor(r, induk); a.taruh(ps[0], ps[1], ps[2], ry).raut(raut(m)); a.bicara = true; setTimeout(() => { a.bicara = false; }, 1500); if (id !== 'ibu' || o.masuk) { a.r.position.x += 2.4; a.jalan(ps[0], ps[2], .5, ry); } kini.bicara = a; return a; }
export function rautBicara(m) { if (kini && kini.bicara) { kini.bicara.raut(raut(m)); kini.bicara.bicara = true; const a = kini.bicara; setTimeout(() => { a.bicara = false; }, 1300); } }
export function diam() { if (kini && kini.bicara) { kini.bicara.pergi(); kini.bicara = null; } if (kini && jl && jl.set === kini.set) Pg.bidik(kini.set.userData.lihat.semua); }
export function rautPemain(m) { const a = kini && (kini.pemain || (jl && jl.pemain)); if (a) a.raut(raut(m)); }
export function ikon(k, px = 150) { const id = k + px; if (Pg.ikonKe.has(id)) return Pg.ikonKe.get(id); const d = D.donatBesar(k, 3, .5); d.rotation.y = .6; const c = Pg.potret(d, px, { jarak: 5.1, elev: .92 }); d.traverse(m => { m.geometry && m.geometry.dispose(); m.isInstancedMesh && m.dispose(); }); const u = c ? c.toDataURL('image/webp', .9) : null; if (u) Pg.ikonKe.set(id, u); return u; }
export function potretDonat(k, w, h, o = {}) { const d = D.donatBesar(k, 3, 1); d.rotation.y = o.ry ?? .7; d.rotation.x = o.rx || 0; const c = Pg.potret(d, [w, h], { jarak: o.jarak || 5.2, elev: o.elev ?? .85 }); return c; }
export const NAMA = O.NAMA;
export function potretOrang(id, w, h, m = 'smile', o = {}) { if (!P.ada) return null; const r = O.PEMERAN[id](); r.wajah({ ...raut(m), t: .4 }); O.gerak(r, .6, 0, {}); r.rotation.y = o.putar ?? -.25; const c = Pg.potret(r, [w, h], { jarak: o.jarak || 6.2, elev: o.elev ?? .1, y: o.y ?? 1.35, bayang: false }); return c; }
export { Pg, P, gerakkan, LK, percik, keLayar };
