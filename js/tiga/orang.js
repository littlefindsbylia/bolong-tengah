// ============================================================
//  BOLONG TENGAH — ORANG
//  Rangka badan bersama, pemeran tetap, dan pembeli acak. Semua dari kode, tanpa berkas gambar.
// ============================================================
import { T, PI, sin, cos, abs, min, max, G, at, tex, K, mesh, E, L, lock, helai, wrapG, latG, wajah, kapsul, cincin, B, jepit, acak, rapatkanTokoh, MUTU } from './bentuk.js';

const L1 = .46, L2 = .45, BAWAH = new T.Vector3(0, -1, 0), v1 = new T.Vector3(), v2 = new T.Vector3(), v3 = new T.Vector3(), v4 = new T.Vector3(), q1 = new T.Quaternion(), q2 = new T.Quaternion();

/* ---------- tangan: kepal, terbuka, menunjuk ---------- */
function tanganBentuk(c) {
  const g = new T.Group(), kepal = new T.Group(), buka = new T.Group(), tunjuk = new T.Group();
  kepal.add(E(.15, .175, .135, c, 0, -.04, 0, 2.2, .018)); const j = E(.055, .11, .06, c, 0, .0, .125, 2, .014); j.rotation.x = .45; kepal.add(j);
  buka.add(E(.145, .145, .085, c, 0, -.04, 0, 2.3, .018)); [-.105, -.035, .035, .105].forEach((x, i) => { const f = kapsul(.036, .13 - abs2(x) * .25, c, .014); f.position.set(x * 1.12, -.215 + abs2(x) * .25, 0); f.rotation.z = x * 2.2; buka.add(f); });
  [-1, 1].forEach(s => { const t = kapsul(.04, .1, c, .014); t.position.set(s * .165, -.03, .02); t.rotation.z = s * 1.0; t.name = 'jempol' + s; buka.add(t); });
  tunjuk.add(E(.14, .15, .135, c, 0, -.03, 0, 2.2, .018)); const f = kapsul(.042, .2, c, .014); f.position.set(0, -.24, .02); tunjuk.add(f);
  g.add(kepal, buka, tunjuk); g.userData.bentuk = n => { kepal.visible = n === 'kepal'; buka.visible = n === 'buka'; tunjuk.visible = n === 'tunjuk'; }; g.userData.bentuk('kepal'); g.userData.buka = buka; return g;
}
const abs2 = abs;

export function manusia(o) {
  const r = new T.Group(), sk = o.skin, badan = new T.Group(); r.add(badan);
  const mk = (x, y) => { const g = new T.Group(); g.position.set(x, y, 0); badan.add(g); return g; };
  const LL = mk(-.21, .95), LR = mk(.21, .95), lw = o.lw || 1;
  [LL, LR].forEach(g => { g.add(L([[0, .12], [.2 * lw, .06], [.225 * lw, -.2], [.195 * lw, -.55], [.19 * lw, -.8], [0, -.82]], o.legM || o.leg, 1, 1.02)); g.add(E(.19, .125, .3, o.shoe || '#5b4636', 0, -.85, .09, 2.5)); if (o.sol) g.add(E(.2, .04, .31, o.sol, 0, -.93, .09, 3, .01)); if (o.sock) g.add(E(.17, .07, .17, o.sock, 0, -.76, 0)); if (o.sandal) g.add(at(cincin(.16, .035, o.sandal, .012), 0, -.8, .16, 1.1)); });
  const TO = new T.Group(); TO.position.y = .95; badan.add(TO); const b = o.belly || 1;
  if (!o.noTorso) TO.add(L([[0, -.1], [.4 * b, -.1], [.475 * b, -.03], [.485 * b, .22], [.46 * (b * .5 + .5), .6], [.4, .88], [.22, 1.02], [0, 1.04]], o.topM || o.top, 1.06, .68));
  TO.add(L([[0, .85], [.19, .86], [.17, 1.0], [.19, 1.14], [0, 1.16]], sk, 1, 1));
  // lengan dua ruas
  const A = {}; const am = o.armM || o.topM || o.top, pendek = o.sleeve === 'short';
  [['L', -1], ['R', 1]].forEach(([n, s]) => {
    const bahu = new T.Group(), siku = new T.Group(), tg = tanganBentuk(sk), sh = o.bahu || .43; bahu.position.set(s * sh, .8, 0); siku.position.y = -L1; tg.position.y = -L2; bahu.add(siku); siku.add(tg); TO.add(bahu);
    if (pendek) { bahu.add(L([[0, .1], [.125, .06], [.135, -.2], [.125, -.42], [.1, -.52], [0, -.57]], sk)); bahu.add(L([[0, .17], [.13, .13], [.2, 0], [.225, -.22], [.215, -.33], [.16, -.34], [0, -.33]], am)); siku.add(L([[0, .12], [.1, .09], [.125, 0], [.115, -.2], [.095, -.36], [0, -.4]], sk)); }
    else { bahu.add(L([[0, .17], [.12, .13], [.185, 0], [.18, -.25], [.165, -.45], [.11, -.57], [0, -.6]], am)); siku.add(L([[0, .16], [.11, .12], [.165, 0], [.165, -.2], [.16, -.3], [0, -.31]], am)); siku.add(L([[0, -.22], [.17, -.24], [.178, -.29], [.16, -.345], [0, -.345]], o.cuff || am, 1, 1, .016)); }
    A[n] = { s, bahu, siku, tg, asal: bahu.position }; tg.userData.buka.children.forEach(m => { if (/^jempol/.test(m.name)) m.visible = m.name === 'jempol' + (-s); });
  });
  const H = new T.Group(); H.position.y = 1.0; TO.add(H); const hr = o.head || [.69, .6, .6, 2.5, .02], hd = new T.Group(); hd.position.y = .62; H.add(hd); hd.add(E(hr[0], hr[1], hr[2], sk, 0, 0, 0, hr[3], undefined, hr[4]));
  if (o.ears !== false) [-1, 1].forEach(s => { const k = o.ear || 1, e = E(.13 * k, .185 * k, .09, sk, s * (hr[0] + .05 * k), -.08, -.02, 2, .02); e.rotation.z = -s * .18; const i = E(.065 * k, .1 * k, .03, o.earIn || '#d98257', s * (hr[0] + .065 * k), -.08, .065, 2, 0); i.rotation.z = -s * .18; hd.add(e, i); });
  const F = wajah({ lid: o.skin, blush: 1, noseD: 1, ...o.face }, hr[0] * 1.72, hr[1] * 1.8, hr[0], hr[1], hr[2], hr[3], hr[4]); hd.add(F);
  r.p = { LL, LR, TO, H, F, badan, hd, A }; r.top = new T.Object3D(); r.top.position.y = 1.72; H.add(r.top); r.mata = new T.Object3D(); r.mata.position.set(0, .6, .6); H.add(r.mata);
  r.manusia = true; r.skala = o.skala || 1; r.scale.setScalar(r.skala); r.tinggi = 3.2 * r.skala; r.rok = !!o.rok;
  r.wajah = e => { F.set(e); return r; };
  /* arahkan tangan ke titik p (ruang dada; x ke kiri layar negatif, y 0 = pinggang, z ke depan). kutub = arah siku */
  r.tangan = (n, p, bentuk = 'kepal', kutub) => {
    const a = A[n]; v1.set(p[0], p[1], p[2]).sub(a.asal); const d = jepit(v1.length(), .16, L1 + L2 - .004); v1.normalize(); v2.set(...(kutub || [a.s * .9, -.7, -.35])); v2.addScaledVector(v1, -v2.dot(v1)); if (v2.lengthSq() < 1e-4) v2.set(a.s, 0, 0); v2.normalize();
    const ca = jepit((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1), sa = Math.sqrt(1 - ca * ca); v3.copy(v1).multiplyScalar(ca).addScaledVector(v2, sa); v4.copy(v1).multiplyScalar(d).addScaledVector(v3, -L1).normalize();
    q1.setFromUnitVectors(BAWAH, v3.normalize()); a.bahu.quaternion.copy(q1); q2.setFromUnitVectors(BAWAH, v4); a.siku.quaternion.copy(q1.invert().multiply(q2)); a.tg.userData.bentuk(bentuk); a.tg.rotation.set(0, 0, 0); return r;
  };
  if (o.extra) o.extra(r.p, r);
  return r;
}
const sungkup = (c, rx = .735, ry = .6, rz = .62, y = .13, z = -.12) => E(rx, ry, rz, c, 0, y, z, 2.5, .02);
/* belahan rambut rapi: dua gumpalan pipih menempel di dahi, m = letak belahan */
const belah = (H, h, m = 0, y = .44, k = 1) => [-1, 1].forEach(s => { const w = (.62 - s * m) * .62 * k, e = E(w, .19, .2, h, m + s * w * .82, y + .02, .4, 2.1, .016); e.rotation.set(-.35, s * .5, -s * .42); H.add(e); });
const kancing = (T0, c, xs, z = .33) => xs.forEach(([x, y]) => T0.add(E(.032, .032, .02, c, x, y, z, 2, .008)));
const bunga = (dasar, kelopak, pusat, rx = 3, ry = 1.6, r = 14) => tex(512, 512, x => { x.fillStyle = dasar; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const X = (i + .25 + (j % 2) * .5) * 128, Y = (j + .5) * 128; x.fillStyle = kelopak; for (let a = 0; a < 5; a++) { x.beginPath(); x.ellipse(X + cos(a * 1.257 - PI / 2) * r * 1.5 * .72, Y + sin(a * 1.257 - PI / 2) * r * 1.5, r * .8, r * 1.1, 0, 0, 7); x.fill(); } x.fillStyle = pusat; x.beginPath(); x.ellipse(X, Y, r * .5, r * .68, 0, 0, 7); x.fill(); } }, rx, ry);
const batik = (dasar, a, b) => tex(256, 256, x => { x.fillStyle = dasar; x.fillRect(0, 0, 256, 256); x.strokeStyle = a; x.lineWidth = 7; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const X = i * 128 + 64, Y = j * 128 + 64; x.save(); x.translate(X, Y); x.rotate(PI / 4); x.strokeRect(-42, -42, 84, 84); x.restore(); x.fillStyle = b; for (let k = 0; k < 4; k++) { x.beginPath(); x.ellipse(X + cos(k * PI / 2) * 24, Y + sin(k * PI / 2) * 24, 13, 13, 0, 0, 7); x.fill(); } x.fillStyle = a; x.beginPath(); x.arc(X, Y, 9, 0, 7); x.fill(); } }, 5, 2.4);
const kotak = (dasar, gelap, garis) => tex(512, 512, x => { x.fillStyle = dasar; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 4; i++) { x.fillStyle = gelap; x.fillRect(i * 128, 0, 60, 512); x.fillRect(0, i * 128, 512, 60); x.fillStyle = garis; x.fillRect(i * 128 + 90, 0, 9, 512); x.fillRect(0, i * 128 + 90, 512, 9); } }, 3, 1.2);
const daster = (T0, m, kerah, panjang = -.48) => T0.add(L([[0, panjang], [.62, panjang], [.665, panjang + .06], [.6, -.1], [.52, .3], [.49, .6], [.42, .88], [.22, 1.02], [0, 1.04]], m, 1.02, .76), L([[.2, .98], [.27, .96], [.29, 1.02], [.24, 1.08], [.18, 1.06]], kerah, 1.05, .85, .014));
const celemek = (T0, c, dalam, z = .46) => { const a = mesh(wrapG(.56, .5, .56, .9, .4, 2.2, .03), c, .012); a.position.y = .5; const b = mesh(wrapG(.92, .62, .7, 1.3, .54, 2.2, .02), c, .014); b.position.y = -.08; b.rotation.x = -.13; T0.add(a, b); const s = mesh(wrapG(.38, .22, .7, 1.3, .54, 2.2, .045), dalam, .01); s.position.y = -.08; s.rotation.x = -.13; T0.add(s); T0.add(at(cincin(.5, .03, dalam, .01), 0, .22, 0, PI / 2)); };


/* ---------- potongan rambut dan penutup kepala, dipakai bergantian ---------- */
const RB = {
  pendek: (H, h) => { H.add(sungkup(h, .725, .58, .62, .16, -.13)); helai(H, h, [[-.5, .46, .42, PI - .5, .3, .17, .1, -.2, .5], [-.22, .56, .5, PI - .75, .36, .18, .1, -.25, .45], [.1, .6, .5, PI - .95, .38, .17, .1, -.25, .45], [.42, .52, .44, PI + .6, .3, .16, -.15, -.2, .5]]); },
  acak: (H, h) => { H.add(sungkup(h, .74, .6, .64, .17, -.14)); helai(H, h, [[-.52, .5, .4, PI / 2 + .4, .34, .18, .3], [-.2, .62, .42, .3, .32, .17, -.3], [.14, .64, .42, -.35, .34, .17, .3], [.46, .54, .4, -PI / 2 - .3, .34, .18, -.3], [-.4, .5, .5, PI - .4, .34, .18, .15, -.24, .45], [-.02, .56, .54, PI, .32, .18, .1, -.26, .45], [.36, .5, .5, PI + .45, .34, .18, -.15, -.24, .45]]); },
  belah: (H, h) => { H.add(sungkup(h, .73, .56, .62, .16, -.13)); belah(H, h, .14); },
  bob: (H, h) => { H.add(sungkup(h, .78, .7, .64, .06, -.17)); [-1, 1].forEach(s => H.add(E(.2, .5, .34, h, s * .68, -.2, .04, 2.4, .018))); helai(H, h, [[-.46, .46, .46, PI - .12, .42, .2, .1, -.2, .42], [-.16, .54, .55, PI - .04, .4, .2, .03, -.24, .42], [.16, .54, .55, PI + .04, .4, .2, -.03, -.24, .42], [.46, .46, .46, PI + .12, .42, .2, -.1, -.2, .42]]); },
  kuncir: (H, h, c = '#ff6b8a') => { H.add(sungkup(h, .73, .6, .62, .14, -.13)); belah(H, h, .1); H.add(E(.12, .12, .11, c, 0, .62, -.52, 2, .014)); const k = mesh(lock(.95, .27, .2, .85), h, .02); k.position.set(0, .62, -.56); k.rotation.set(-.6, 0, PI - .25); H.add(k); },
  panjang: (H, h) => { H.add(sungkup(h, .76, .64, .62, .12, -.16)); H.add(E(.62, .78, .26, h, 0, -.42, -.42, 2.6, .02)); belah(H, h, -.12); helai(H, h, [[-.66, .14, .22, PI - .06, .75, .15, .12], [.66, .14, .22, PI + .06, .75, .15, -.12]]); },
  keriting: (H, h) => { H.add(sungkup(h, .72, .56, .6, .16, -.14)); const a = acak('kr' + h); for (let i = 0; i < 17; i++) { const u = i / 17 * PI * 1.25 - .4, q = i % 2; H.add(E(.21, .2, .2, h, cos(u) * (.72 - q * .2), .2 + sin(u) * (.52 + q * .12), .12 - q * .34 + a() * .1, 2, .016)); } [-.34, 0, .34].forEach(x => H.add(E(.2, .16, .18, h, x, .56, .38, 2, .016))); },
  sanggul: (H, h) => { H.add(sungkup(h, .73, .6, .62, .14, -.13), E(.3, .28, .27, h, 0, .74, -.26, 2, .018)); belah(H, h, 0, .42); },
  tipis: (H, h) => { H.add(E(.76, .3, .5, h, 0, .02, -.22, 2.4, .018)); helai(H, h, [[-.2, .6, .1, PI / 2 + .2, .34, .07, .2], [0, .62, .12, PI / 2 + .1, .36, .07, .2]], .012); },
  hijab: (H, h, d) => { H.add(E(.8, .8, .66, h, 0, .05, -.2, 2.15)); const g = cincin(.6, .075, h, .018, 36); g.scale.set(1.04, 1.0, 1); g.position.set(0, .0, .26); H.add(g); const l = cincin(.67, .04, d || h, .012, 36); l.scale.set(1.02, 1, 1); l.position.set(0, .02, .15); H.add(l); },
  topi: (H, h, c = '#2f7fd0') => { RB.pendek(H, h); H.add(L([[0, .78], [.42, .74], [.68, .5], [.74, .26], [0, .24]], c, 1, .95)); const l = E(.42, .045, .32, c, 0, .3, .66, 2.4, .014); l.rotation.x = .16; H.add(l); H.add(E(.06, .04, .06, c, 0, .79, 0, 2, .01)); },
  peci: (H, h) => { H.add(sungkup(h, .71, .42, .6, .06, -.13)); H.add(L([[0, .8], [.5, .79], [.56, .74], [.64, .3], [0, .28]], '#26242e', 1.08, .95)); },
  baret: (H, h, c = '#d8433a') => { RB.bob(H, h); const b = E(.66, .2, .58, c, -.12, .66, -.04, 2.2, .02); b.rotation.z = .22; H.add(b, E(.04, .09, .04, c, -.2, .88, -.04, 2, .01)); },
};
const jilbabBadan = (T0, c, d) => { const a = cincin(.36, .16, c, .022, 28); a.rotation.x = PI / 2 + .12; a.scale.set(1.12, .88, 1); a.position.set(0, .95, 0); const b = cincin(.42, .13, d || c, .022, 28); b.rotation.set(PI / 2 + .2, .12, 0); b.scale.set(1.08, .84, 1); b.position.set(0, .78, .03); T0.add(b, a); };
const rok = (T0, c) => T0.add(L([[0, -.62], [.56, -.62], [.6, -.55], [.53, .02], [.48, .14], [0, .15]], c, 1.03, .78));
const kerah = (T0, c) => [-1, 1].forEach(s => { const k = E(.16, .07, .06, c, s * .14, .95, .24, 2.4, .012); k.rotation.set(-.4, 0, -s * .5); T0.add(k); });
const saku = (T0, c, x = -.22) => { const s = mesh(wrapG(.2, .18, .5, .7, .34, 2.2, .014), c, .008); s.position.set(x, .55, 0); s.rotation.y = x * 1.1; T0.add(s); };
const dasi = (T0, c) => { const d = E(.055, .26, .03, c, 0, .56, .34, 2.6, .01); T0.add(d, E(.055, .05, .035, c, 0, .84, .3, 3, .01)); };
const jas = (T0, c, k = '#fff') => { const v = mesh(wrapG(.34, .62, .48, .75, .36, 2.2, .012), k, 0); v.position.y = .56; T0.add(v); [-1, 1].forEach(s => { const l = E(.09, .28, .035, c, s * .17, .62, .33, 2.6, .012); l.rotation.z = s * .32; T0.add(l); }); };
const F0 = { eyeY: 262, mouthY: 404, gap: 100, bw: 10 };
const orang = (o, rb, warnaRb, isi, w2) => manusia({ ...o, face: { ...F0, ...o.face }, extra: (p, r) => { if (rb) RB[rb](p.hd, warnaRb, w2); if (isi) isi(p.TO, p.hd, r); } });
const bungaT = (d, k, p, q = 14) => K('#ffffff', { map: bunga(d, k, p, 3, 1.7, q) });

/* ---------- pemeran tetap ---------- */
export const PEMERAN = {
  // pemain: tiga pilihan wujud
  raka: () => orang({ skin: '#eba878', top: '#1f9e93', cuff: '#178479', leg: '#3a4a78', shoe: '#e9e3da', sleeve: 'short', face: { browC: '#2b2230', bw: 11, bo: .3 } }, 'acak', '#33262e', T0 => celemek(T0, '#fff1cf', '#ff8a3d')),
  sari: () => orang({ skin: '#f7bb8f', top: '#ff8a5c', cuff: '#f0703c', leg: '#4d5b86', shoe: '#e9e3da', sleeve: 'short', head: [.66, .6, .6, 2.35, .02], face: { browC: '#4a2b1a', bw: 8, lentik: 1, bo: .8 } }, 'kuncir', '#5a3424', T0 => celemek(T0, '#fff1cf', '#1f9e93'), '#ffd13b'),
  nisa: () => orang({ skin: '#f3b98d', top: '#e8dcc6', cuff: '#d9c8a8', leg: '#4d5b86', shoe: '#7a4b3a', ears: false, head: [.62, .58, .6, 2.3, .03], face: { browC: '#3a2530', bw: 8, lentik: 1, bo: 1.4 } }, 'hijab', '#d9567c', T0 => { jilbabBadan(T0, '#d9567c', '#c2446a'); celemek(T0, '#fff1cf', '#d9567c'); }, '#c2446a'),
  ibu: () => { const m = bungaT('#35507e', '#f3b8a0', '#ffd97a'); return orang({ skin: '#eeb082', noTorso: 1, topM: m, armM: '#35507e', leg: '#eeb082', shoe: '#c9705a', rok: 1, bahu: .45, skala: .97, ears: false, head: [.63, .59, .6, 2.3, .03], face: { browC: '#4a3530', bw: 9, kerut: 1, es: .78, bo: 2.1 } }, 'hijab', '#eec9a6', T0 => { daster(T0, m, '#eec9a6', -.52); jilbabBadan(T0, '#eec9a6', '#e2b78f'); }, '#e2b78f'); },
  lastri: () => { const m = bungaT('#f08a4b', '#fff2d0', '#c23b52', 16); return orang({ skin: '#dd9f6c', noTorso: 1, topM: m, armM: '#f08a4b', leg: '#dd9f6c', shoe: '#4f9e8a', sleeve: 'short', rok: 1, bahu: .47, belly: 1.1, head: [.72, .62, .6, 2.35, .02], face: { browC: '#2a1c1a', bw: 11, kerut: 1, es: .82, bo: .5 } }, 'keriting', '#3a2a28', T0 => { daster(T0, m, '#c23b52', -.5); }); },
  gito: () => orang({ skin: '#cf8f60', top: '#5b8fd8', cuff: '#fff', leg: '#5a5148', shoe: '#6b4a34', sleeve: 'short', belly: 1.16, bahu: .46, ear: 1.2, head: [.69, .62, .6, 2.7, 0], face: { browC: '#d8d4da', bw: 13, kerut: 2, kumis: 1, es: .7, glasses: 1, kaca: '#6b4a2a', kacaR: 76, kacaT: 8, bo: 1.1 } }, 'tipis', '#d8d4da', T0 => { kerah(T0, '#fff'); saku(T0, '#4a7cc4'); }),
  dimas: () => orang({ skin: '#e7a06a', top: '#ffce2e', cuff: '#23202c', leg: '#23202c', shoe: '#f5f1ea', sol: '#ff4d3d', face: { browC: '#1c1720', bw: 12, bo: 1.9, es: .8 } }, 'belah', '#1c1720', (T0, H) => { const k = tex(128, 128, x => { x.fillStyle = '#e8362c'; x.beginPath(); x.moveTo(76, 8); x.lineTo(28, 72); x.lineTo(60, 72); x.lineTo(46, 122); x.lineTo(102, 50); x.lineTo(68, 50); x.closePath(); x.fill(); }); const m = new T.Mesh(wrapG(.4, .44, .52, .75, .335, 2.2, .016), new T.MeshBasicMaterial({ map: k, transparent: true })); m.position.y = .42; T0.add(m); const g = cincin(.3, .1, '#23202c', .018, 28); g.scale.set(1.1, .9, 1); g.rotation.x = PI / 2 + .15; g.position.y = .98; T0.add(g); [-1, 1].forEach(s => H.add(E(.19, .13, .05, '#2a2738', s * .22, .5, .56, 2.6, .014))); H.add(E(.08, .03, .03, '#2a2738', 0, .52, .62, 3, .01)); }),
  yuni: () => orang({ skin: '#f3b285', top: '#fff6e6', cuff: '#ffe0b0', leg: '#4a3a48', shoe: '#fff', sleeve: 'short', skala: .97, head: [.66, .6, .6, 2.35, .02], face: { browC: '#3a2018', bw: 9, lentik: 1, bo: .4 } }, 'kuncir', '#3b2520', (T0, H) => { celemek(T0, '#d8433a', '#fff1cf'); H.add(L([[0, .9], [.44, .86], [.72, .62], [.8, .36], [.74, .3], [0, .3]], '#d8433a', 1, .95)); const l = E(.42, .045, .32, '#d8433a', 0, .37, .72, 2.4, .014); l.rotation.x = .14; H.add(l); }, '#d8433a'),
  fajar: () => orang({ skin: '#dfa06e', top: '#8a9ab0', cuff: '#76879e', leg: '#33363f', shoe: '#2a2830', bahu: .4, belly: .9, face: { browC: '#241c22', bw: 9, es: .74, bo: 2.4, glasses: 1, kaca: '#2a2738', kacaR: 78, kacaT: 8 } }, 'pendek', '#241c22', (T0, H) => { celemek(T0, '#d8433a', '#fff1cf'); H.add(L([[0, 1.06], [.36, 1.04], [.62, .9], [.76, .64], [.8, .42], [.74, .36], [0, .36]], '#fff6e6', 1, .95)); H.add(L([[.82, .28], [.845, .36], [.82, .45], [.76, .45], [.76, .28], [.82, .28]], '#d8433a', 1, .95)); }),
  nadia: () => orang({ skin: '#f7c29a', top: '#e2a93b', cuff: '#c98f26', leg: '#2f2b38', shoe: '#7a2f2a', head: [.64, .59, .6, 2.3, .02], face: { browC: '#2a1a20', bw: 9, lentik: 1, bo: 1, iris: '#4a3a20' } }, 'baret', '#2a1a20', T0 => { kerah(T0, '#c98f26'); [.6, .38, .16].forEach(y => T0.add(E(.035, .035, .02, '#7a4b1a', .1, y, .34, 2, .008), E(.035, .035, .02, '#7a4b1a', -.1, y, .34, 2, .008))); T0.add(L([[0, 0], [.5, 0], [.515, .05], [.5, .1], [0, .1]], '#b87d1c', 1.06, .7, .014)); }, '#c23b3b'),
  hendra: () => orang({ skin: '#e9ad7c', top: '#59627a', cuff: '#fff', leg: '#3f465a', shoe: '#1f1c20', head: [.67, .6, .6, 2.6, .01], face: { browC: '#241c22', bw: 11, bo: .7, glasses: 1, kaca: '#23202c', kacaR: 74, kacaT: 8 } }, 'belah', '#241c22', T0 => { jas(T0, '#59627a'); dasi(T0, '#1f9e93'); }),
  vera: () => orang({ skin: '#f6c6a0', top: '#fbfaf7', cuff: '#ffd13b', leg: '#fbfaf7', shoe: '#23202c', head: [.63, .59, .6, 2.3, .03], face: { browC: '#1c1720', bw: 8, lentik: 1, bo: 1.7, es: .76, iris: '#2f4a4a' } }, 'panjang', '#1c1720', T0 => { jas(T0, '#fbfaf7', '#23202c'); T0.add(E(.05, .05, .02, '#ffd13b', .28, .74, .31, 2, .008)); }),
  bram: () => orang({ skin: '#e2a877', top: '#6b45b8', cuff: '#fff', leg: '#5a3a9e', shoe: '#1f1c20', head: [.65, .61, .6, 2.6, .01], face: { browC: '#1c1720', bw: 10, bo: 1.6, es: .78 } }, 'belah', '#1c1720', T0 => { jas(T0, '#6b45b8', '#efe6ff'); dasi(T0, '#ffd13b'); }),
  wati: () => orang({ skin: '#f0b083', top: '#8fb8d8', cuff: '#fff', leg: '#4a4038', shoe: '#23202c', skala: .95, head: [.64, .6, .6, 2.3, .02], face: { browC: '#2a1c1a', bw: 8, lentik: 1, bo: 2.2, glasses: 1, kaca: '#c23b52', kacaR: 78, kacaT: 8 } }, 'bob', '#2a1c1a', T0 => { kerah(T0, '#fff'); celemek(T0, '#7cc7b8', '#fff1cf'); }),
  bagas: () => orang({ skin: '#c98a5c', top: '#3fa45a', cuff: '#23202c', leg: '#3f465a', shoe: '#fff', sol: '#ff8a3d', face: { browC: '#241c22', bw: 13, bo: 1.2 } }, 'topi', '#241c22', T0 => celemek(T0, '#7cc7b8', '#fff1cf'), '#ff8a3d'),
  harun: () => orang({ skin: '#cf8f60', top: '#3d4f78', cuff: '#ffd13b', leg: '#2f3548', shoe: '#23202c', bahu: .45, face: { browC: '#d8d4da', bw: 13, kerut: 2, kumis: 1, es: .74, bo: 1 } }, 'peci', '#d8d4da', T0 => { kerah(T0, '#fff'); celemek(T0, '#7cc7b8', '#fff1cf'); }),
  arul: () => orang({ skin: '#d99763', top: '#ffffff', cuff: '#fff', leg: '#d99763', shoe: '#23202c', sock: '#fff', sleeve: 'short', skala: .72, bahu: .38, belly: .92, rok: 1, head: [.76, .68, .66, 2.4, .02], face: { browC: '#2a1c1a', bw: 9, es: .96, bo: 1.5, eyeY: 266, mouthY: 398, gap: 106 } }, 'topi', '#2a1c1a', T0 => { T0.add(L([[0, -.32], [.52, -.32], [.54, -.26], [.48, .06], [.45, .14], [0, .15]], '#d8332c', 1.04, .78)); kerah(T0, '#fff'); dasi(T0, '#d8332c'); }, '#d8332c'),
};
export const NAMA = { ibu: 'Ibu', lastri: 'Bu Lastri', gito: 'Pak Gito', dimas: 'Dimas Kilat', yuni: 'Yuni', fajar: 'Fajar', nadia: 'Nadia', hendra: 'Pak Hendra', vera: 'Vera', arul: 'Arul', bram: 'Bram', wati: 'Wati', bagas: 'Bagas', harun: 'Pak Harun' };

/* ---------- pembeli acak ---------- */
const KULIT = ['#f8c49c', '#f0b083', '#dd9f6c', '#c98a5c', '#a86c43', '#f3b98d'], RAMBUT = ['#241c22', '#33262e', '#4a2e22', '#3a2a28', '#5a3a26'], CERAH = ['#ff6b5c', '#ffb52e', '#38b48b', '#3f8fe0', '#b06fd8', '#f0709a', '#19a3a3', '#f2efe6'];
export const JENIS_ORANG = ['anak', 'ibu2', 'kantor', 'muda', 'sepuh', 'umum'];
export function pembeli(jenis, bj) { MUTU.k = .62; try { return pembeli_(jenis, bj); } finally { MUTU.k = 1; } }
function pembeli_(jenis, bj) {
  const a = acak(jenis + bj), pl = l => l[a() * l.length | 0], skin = pl(KULIT), h = pl(RAMBUT), c = pl(CERAH), c2 = pl(CERAH), pr = bj % 2 === 0, face = { browC: h, bw: pr ? 8 : 11, lentik: pr ? 1 : 0, bo: a() * 3 };
  if (jenis === 'anak') return orang({ skin, top: c, cuff: '#fff', leg: pr ? skin : '#3f5a8f', shoe: '#e8463c', sock: '#fff', sleeve: 'short', skala: .7 + a() * .06, bahu: .38, belly: .92, rok: pr, head: [.75, .67, .65, 2.4, .02], face: { ...face, es: .96, eyeY: 266, mouthY: 398, gap: 106 } }, pr ? pl(['kuncir', 'bob']) : pl(['pendek', 'acak', 'topi']), h, T0 => { if (pr) T0.add(L([[0, -.34], [.58, -.34], [.61, -.28], [.48, .06], [.44, .16], [0, .17]], c2, 1.04, .8)); }, c2);
  if (jenis === 'ibu2') { const hj = a() < .6; return orang({ skin, top: c, cuff: c, leg: skin, shoe: '#7a4b3a', rok: 1, bahu: .44, belly: 1.06, skala: .95, ears: !hj, sleeve: hj ? undefined : 'short', head: hj ? [.62, .58, .6, 2.3, .03] : [.68, .6, .6, 2.35, .02], face: { ...face, lentik: 1, bw: 9, kerut: 1 } }, hj ? 'hijab' : pl(['sanggul', 'keriting', 'bob']), hj ? c2 : h, T0 => { rok(T0, hj ? c2 : '#5a5148'); if (hj) jilbabBadan(T0, c2); }, hj ? c2 : undefined); }
  if (jenis === 'kantor') return orang({ skin, top: pl(['#dfeafb', '#fbeee0', '#cfe8dd', '#ffffff']), cuff: '#fff', leg: pl(['#2f3548', '#4a4038']), shoe: '#23202c', face: { ...face, glasses: a() < .35 ? 1 : 0, kaca: '#23202c', kacaR: 74, kacaT: 8 }, ears: !(pr && a() < .5) }, pr ? pl(['bob', 'panjang', 'kuncir']) : pl(['belah', 'pendek']), h, T0 => { kerah(T0, '#fff'); if (pr) T0.add(E(.1, .13, .02, '#fff', 0, .32, .35, 5, .012), E(.02, .2, .015, c, 0, .6, .335, 2, 0)); else dasi(T0, c); }, c2);
  if (jenis === 'muda') return orang({ skin, top: c, cuff: c2, leg: pl(['#3f5a8f', '#2f2b38', '#8a7a62']), shoe: '#fff', sol: c2, face: { ...face, glasses: a() < .3 ? 1 : 0, kaca: c2, kacaR: 80, kacaT: 9 } }, pr ? pl(['panjang', 'bob', 'baret']) : pl(['acak', 'keriting', 'topi']), h, T0 => { const g = cincin(.31, .11, c, .02, 28); g.scale.set(1.1, .95, 1); g.rotation.x = PI / 2 + .2; g.position.set(0, .98, -.03); T0.add(g); const pk = mesh(wrapG(.5, .26, .515, .6, .335, 2.2, .012), c, .012); pk.position.y = .18; T0.add(pk); }, c2);
  if (jenis === 'sepuh') return orang({ skin, top: pr ? '#7f9e8a' : '#efe6d6', cuff: '#fff', leg: pr ? skin : '#5a5148', shoe: '#6b4a34', rok: pr, skala: .9, bahu: .42, face: { ...face, browC: '#cfcbd2', kerut: 2, es: .72, kumis: pr ? 0 : 1, lentik: 0 } }, pr ? 'sanggul' : pl(['tipis', 'peci']), '#dcd8e0', T0 => { if (pr) rok(T0, '#6b4426'); else kerah(T0, '#efe6d6'); });
  return orang({ skin, top: c, cuff: c, leg: '#3f465a', shoe: '#5b4636', sleeve: 'short', face, ears: 1 }, pr ? pl(['bob', 'panjang', 'sanggul']) : pl(['pendek', 'acak', 'topi']), h, null, c2);
}
/* satukan jaring supaya tiap orang hanya belasan gambar; massa = tanpa bentuk tangan lain */
export function ringankan(r, massa) {
  const { LL, LR, TO, H, A } = r.p, s = [LL, LR, TO, H, A.L.bahu, A.L.siku, A.R.bahu, A.R.siku]; r.tangan('L', [-.52, -.02, .1]); r.tangan('R', [.52, -.02, .1]);
  if (massa) for (const n of 'LR') { const g = A[n].tg; g.children.slice(1).forEach(c => g.remove(c)); g.userData.bentuk = () => { }; } else for (const n of 'LR') s.push(...A[n].tg.children);
  rapatkanTokoh(r, s); return r;
}
/* gerak sederhana: jalan(r, fase, kuat), diam(r, t) */
export function gerak(r, t, laju = 0, o = {}) {
  const p = r.p, f = t * 9, k = laju; p.LL.rotation.x = sin(f) * .6 * k; p.LR.rotation.x = -sin(f) * .6 * k; p.badan.position.y = abs(cos(f)) * .07 * k + (1 - k) * sin(t * 2.4 + (r.bj || 0)) * .012; p.TO.rotation.z = sin(f) * .04 * k; p.H.rotation.z = (o.miring || 0) + sin(t * 1.3 + (r.bj || 0)) * .03 * (1 - k); p.H.rotation.x = o.angguk || 0; p.H.rotation.y = o.toleh || 0;
  if (!o.tangan) { r.tangan('L', [-.52, -.03 + sin(f) * .03 * k, .1 - sin(f) * .3 * k]); r.tangan('R', [.52, -.03 - sin(f) * .03 * k, .1 + sin(f) * .3 * k]); } else for (const n in o.tangan) r.tangan(n, ...o.tangan[n]);
}
