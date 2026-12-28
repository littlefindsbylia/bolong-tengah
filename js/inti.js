// ============================================================
//  BOLONG TENGAH — ATURAN MAIN (tanpa gambar dan suara, bisa disimulasikan)
// ============================================================
import { BABAK, SEG, TEMPAT, MUTU, GORENG, ALAT, HARI, KEMARIN } from './data.js';
import * as M from './musim.js'; import { ADONAN, GLASIR, TABUR, KAMPUNG, rasa, musuh, urai, cariRahasia, biayaDasar, namaBawaan, kunci, RAHASIA } from './bahan.js';
export const jepit = (x, a = 0, b = 100) => Math.min(b, Math.max(a, x));
export function acak(s) { s.rng = (s.rng + 0x6D2B79F5) | 0; let t = Math.imul(s.rng ^ s.rng >>> 15, 1 | s.rng); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
export const pilih = (s, l) => l[acak(s) * l.length | 0], antara = (s, a, b) => a + acak(s) * (b - a);
export const bulat = (x, k) => Math.round(x / k) * k;

export function baru(o = {}) {
  return { v: 1, jk: o.jk || 'raka', nama: o.nama || '', usaha: o.usaha || '', rng: (o.benih ?? (Math.random() * 2 ** 31)) | 0, b: 0, hb: 1, hari: 1, fase: 'pagi', uang: BABAK[0].uang0, nb: 50, rs: 55, sm: 70, jd: 40, bhn: 1, hutang: 0, cab: [60, 60, 60], alat: {}, buku: [{ k: kunci('klasik', 'mentega', 'gula'), nama: 'Donat Gula Halus' }, { k: kunci('klasik', 'mentega', 'meses'), nama: 'Donat Meses' }], rahasia: {}, flag: {}, nanti: [], pernah: {}, basi: 0, gosong: 0, hematN: 0, diskon: [], bagi: [], lama: null, catat: {}, kota: ['singapura', 'melbourne', 'amsterdam'], kenal: {}, kurs: {}, tahu: {}, lakuTotal: 0, untungTotal: 0, terbaik: 0, jatuh: 0, jejak: [], sudahUjian: false, lulus: false, mode: o.mode || 'cerita' };
}
export const B = s => BABAK[s.b];
export const tanggal = s => (s.hari + 14) % 30 + 1, namaHari = s => HARI[(s.hari - 1) % 7], libur = s => (s.hari - 1) % 7 >= 5;
export const tiga = b => b === 0 || b >= 3; // babak yang menjual di tiga tempat sekaligus
export const kapasitas = s => s.b >= 5 ? M.kapasitasMusim(s) : B(s).cap + (s.alat.wajan ? (s.b ? 8 : 14) : 0) + (s.alat.kompor ? 20 : 0) + (s.alat.mixer && s.b >= 2 ? 16 : 0) + (s.alat.mobil && s.b >= 3 ? 14 : 0) + (s.alat.dapur && s.b >= 4 ? 18 : 0);
export const terbuka = s => { const n = s.mode === 'bebas' ? 4 : s.b, f = t => Object.keys(t).filter(k => t[k].b <= n + 1); return { a: f(ADONAN), g: f(GLASIR), t: f(TABUR) }; };

// ---------- daya tarik resep ----------
export function tarik(k, seg, s) {
  if (musuh(k)) return .32; const r = rasa(k), S = SEG[seg], { a, g, t } = urai(k); let x = 0; for (const q in r) x += r[q] * (S.w[q] || 0);
  x = .5 + x * .56; if (S.cerah && (t === 'pelangi' || g === 'stroberi' || (g === 'cokelat' && t !== 'polos'))) x += S.cerah; if (g === 'durian') x -= S.bau || 0; if (S.rapi && (t === 'gula' || g === 'kinca' || t === 'kelapa')) x -= S.rapi;
  if (cariRahasia(k)) x += .2; return jepit(x, .34, 1.45);
}
export const biaya = (s, k, mutu = 1) => biayaDasar(k) * s.bhn * MUTU[mutu].hrg * B(s).kali * (s.b >= 2 && s.b !== 7 ? 1.12 : 1);
export const wajar = (s, k) => bulat(biayaDasar(k) * B(s).kali * B(s).laba, B(s).langkah);
export const campuranSeg = (s, id) => { const t = TEMPAT[id]; return libur(s) && t.segLibur ? t.segLibur : t.seg; };
export const tarikTempat = (s, k, id) => { let x = 0; const g = campuranSeg(s, id); for (const q in g) x += g[q] * tarik(k, q, s); return x; };
export const kampung = k => { const u = urai(k); return (KAMPUNG[u.a] || 0) + (KAMPUNG[u.g] || 0) + (KAMPUNG[u.t] || 0); };
export const wajahTarik = x => x < .55 ? 0 : x < .78 ? 1 : x < 1 ? 2 : 3;

// ---------- pagi: cuaca, kabar, orang lewat ----------
export const tempatAda = s => s.b === 0 ? ['nur', 'pos', 'kos'].slice(0, s.hb <= 1 && !s.jatuh ? 1 : s.hb <= 2 && !s.jatuh ? 2 : 3) : s.b === 1 ? ['sekolah', 'kantor', 'taman'] : s.b === 2 ? ['toko'] : s.b === 3 ? ['pusat', 'stasiun', 'kampus'] : s.b === 5 ? M.TIGA : s.b === 6 ? M.LAPAK3 : s.b === 7 ? ['nur', 'pos', 'kos'] : s.kota;
const KABAR = [ // kabar acak: [tempat atau *, pengali, teks, benar?]
  { b: [0], id: 'nur', k: 1.5, t: 'SD sebelah Bu Nur ada lomba. Halamannya penuh.' }, { b: [0], id: 'nur', k: .45, kerja: 1, t: 'Guru-guru SD rapat. Anak-anak pulang jam sembilan.' }, { b: [0], id: 'pos', k: 1.6, t: 'Ada kerja bakti di dekat pos ronda.' }, { b: [0], id: 'pos', k: .5, t: 'Bapak-bapak pos ronda ikut layatan di kampung sebelah.' }, { b: [0], id: 'kos', k: 1.5, t: 'Mahasiswa kos sedang ujian. Lampunya menyala semua.' }, { b: [0], id: 'kos', k: .5, t: 'Banyak anak kos pulang kampung.' },
  { b: [1], id: 'sekolah', k: 1.4, kerja: 1, t: 'Sekolah mengadakan pentas. Orang tua ikut datang.' }, { b: [1], id: 'sekolah', k: .4, kerja: 1, t: 'Kelas satu dan dua belajar dari rumah hari ini.' }, { b: [1], id: 'kantor', k: 1.4, kerja: 1, t: 'Ada pelatihan besar di gedung kantor.' }, { b: [1], id: 'kantor', k: .55, kerja: 1, t: 'Separuh orang kantor bekerja dari rumah.' }, { b: [1], id: 'taman', k: 1.5, t: 'Komunitas senam berkumpul di taman.' }, { b: [1], id: 'taman', k: .5, t: 'Rumput taman sedang disemprot. Pintunya dibuka siang.' },
  { b: [2], id: 'toko', k: 1.35, t: 'Bazar kecil di ujung Jalan Melati.' }, { b: [2], id: 'toko', k: .65, t: 'Jalan Melati digali. Lagi.' }, { b: [2], id: 'toko', k: 1.25, t: 'Pusat senam sebelah buka kelas pagi. Pulangnya lapar.' }, { b: [2], id: 'toko', k: .8, t: 'Lampu merah depan toko mati. Orang malas menepi.' },
  { b: [3], id: 'pusat', k: 1.35, kerja: 1, t: 'Pameran dua hari di kawasan kantor.' }, { b: [3], id: 'pusat', k: .65, t: 'Pemadaman bergilir di kawasan kantor.' }, { b: [3], id: 'stasiun', k: 1.45, t: 'Jadwal kereta bertambah untuk libur panjang.' }, { b: [3], id: 'stasiun', k: .6, t: 'Pintu utara stasiun ditutup separuh hari.' }, { b: [3], id: 'kampus', k: 1.4, t: 'Kampus menyambut mahasiswa baru.' }, { b: [3], id: 'kampus', k: .5, t: 'Kampus masuk minggu tenang. Benar-benar tenang.' },
  { b: [5], id: 'pasar', k: 1.35, t: 'Pasar Lama hari besar. Pembelinya sampai tumpah ke jalan.' }, { b: [5], id: 'pasar', k: .6, t: 'Separuh los Pasar Lama tutup, sedang dicat.' }, { b: [5], id: 'terminal', k: 1.4, t: 'Bus tambahan datang di Terminal sejak subuh.' }, { b: [5], id: 'terminal', k: .6, t: 'Sopir bus mogok. Terminal hanya diisi angin.' }, { b: [5], id: 'alun', k: 1.45, t: 'Ada lomba mewarnai di Alun-alun.' }, { b: [5], id: 'alun', k: .55, t: 'Rumput Alun-alun dipagari. Orang hanya lewat pinggirnya.' },
  { b: [6], id: 'rsud', k: 1.3, t: 'Jam besuk rumah sakit diperpanjang.' }, { b: [6], id: 'rsud', k: .65, t: 'Poli rumah sakit libur separuh hari.' }, { b: [6], id: 'pabrik', k: 1.4, kerja: 1, t: 'Pabrik lembur. Dua shift bertemu di gerbang.' }, { b: [6], id: 'pabrik', k: .5, t: 'Mesin pabrik diservis. Buruhnya dipulangkan.' }, { b: [6], id: 'pustaka', k: 1.4, t: 'Ada pameran buku di perpustakaan.' }, { b: [6], id: 'pustaka', k: .55, t: 'Perpustakaan menghitung ulang bukunya. Pengunjung ditolak halus.' },
  { b: [4], id: '*', k: 1.4, t: 'Ada festival jalan kaki di dekat kios {T}.' }, { b: [4], id: '*', k: .6, t: 'Angkutan umum dekat kios {T} mogok hari ini.' }, { b: [4], id: '*', k: 1.25, t: 'Seorang pemandu wisata memasukkan kios {T} ke rutenya.' }, { b: [4], id: '*', k: .7, t: 'Kios {T} tertutup perancah bangunan.' },
];
const DUGA = { 0: 'Kata Bu Lastri', 1: 'Kata tukang parkir', 2: 'Kata Fajar', 3: 'Kata kepala cabang', 4: 'Kabar dari kios', 5: 'Kata tukang parkir', 6: 'Kata Yuni', 7: 'Kata Bu Lastri' };
export function pagi(s) {
  const b = B(s), h = s.h = { kabar: [], t: {}, cuaca: 'cerah' }, tgl = tanggal(s), lb = libur(s), tua = tgl >= 18 && tgl <= 24, gajian = tgl >= 25 || tgl <= 3;
  const c = acak(s); h.cuaca = s.b === 0 && s.hb < 4 ? 'cerah' : c < .2 ? 'hujan' : c < .36 ? 'mendung' : 'cerah'; if (s.flag.kering) { s.flag.kering = 0; h.cuaca = 'cerah'; }
  // bahan
  const lamaB = s.bhn; s.bhn = Math.round(jepit(s.bhn + antara(s, -.07, .075) + (1 - s.bhn) * .16, .8, 1.35) * 100) / 100; if (s.hb % 5 === 4 && acak(s) < .5) { const naik = acak(s) < .6; s.bhn = Math.round(jepit(s.bhn * (naik ? 1.16 : .88), .8, 1.4) * 100) / 100; h.kabar.push({ t: naik ? pilih(s, ['Harga telur naik. Ayamnya tidak ditanya alasannya.', 'Minyak goreng naik lagi.', 'Gula langka di pasar pagi ini.']) : pilih(s, ['Panen bagus. Harga tepung turun.', 'Agen minyak sedang obral.']), arah: naik ? -1 : 1, bahan: 1 }); }
  h.bhnNaik = s.bhn - lamaB;
  // kurs
  if (s.b === 4) for (const k of s.kota) { const g = TEMPAT[k].goyang, l = s.kurs[k] || 1; s.kurs[k] = Math.round(jepit(l + antara(s, -g, g) + (1 - l) * .12, .7, 1.4) * 1000) / 1000; }
  // pesaing di babak 2
  if (s.b === 6) s.kelas.acak = [0, 1, 2].map(() => Math.round(antara(s, -1, 1) * 100) / 100); if (s.b === 5) { M.siapKolosal(s); const q = s.kol.kini; if (q) q.pt.forEach(t => h.kabar.push({ t, arah: -1, kol: 1 })); }
  if (s.b === 1) { h.rival = s.ujian ? 'semua' : s.hb < 3 ? null : pilih(s, ['sekolah', 'kantor', 'taman', null]); if (s.flag.dimasDamai && acak(s) < .5) h.rival = null; }
  const ada = tempatAda(s); let kb = KABAR.filter(k => k.b.includes(s.b === 7 ? 0 : s.b) && (!k.kerja || !lb) && (k.id === '*' || ada.includes(k.id))); const isu = [];
  if (kb.length && !(s.b === 0 && s.hb < 3) && acak(s) < .72) { const k = { ...pilih(s, kb) }; if (k.id === '*') { k.id = pilih(s, ada); k.t = k.t.replace('{T}', TEMPAT[k.id].nama); } k.pasti = acak(s) < .6; k.benar = k.pasti || acak(s) < (s.flag.lastriDekat ? .92 : .66); isu.push(k); h.kabar.push({ t: (k.pasti ? '' : DUGA[s.b] + ', ') + (k.pasti ? k.t : k.t[0].toLowerCase() + k.t.slice(1)), arah: k.k > 1 ? 1 : -1, id: k.id, duga: !k.pasti }); }
  h.isu = isu.map(i => ({ id: i.id, k: i.k, benar: i.benar }));
  for (const id of ada) {
    const t = TEMPAT[id], sb = []; let n = t.n * (.72 + s.nb / 100 * .56);
    if (lb) { n *= t.libur ?? 1; if ((t.libur ?? 1) < .8) sb.push(['Hari libur', -1]); else if ((t.libur ?? 1) > 1.15) sb.push(['Hari libur', 1]); }
    if (tua && t.tua) { n *= t.tua; sb.push(['Tanggal tua', -1]); } if (gajian) { n *= t.muda_ || 1.12; sb.push(['Habis gajian', 1]); }
    if (h.cuaca === 'hujan') { let q = t.hujan ?? .8; if (s.alat.payung && s.b === 1) q = 1 - (1 - q) / 2; n *= q; sb.push(['Hujan', q < 1 ? -1 : 1]); }
    if (s.b === 1 && (h.rival === id || h.rival === 'semua')) { n *= .7; sb.push(['Dimas jualan di sini', -1]); }
    if (s.alat.spanduk) n *= 1.1; if (s.flag.viral && s.hari <= s.flag.viral) { n *= 1.25; sb.push(['Sedang ramai dibicarakan', 1]); }
    if (s.flag.sepi && s.hari <= s.flag.sepi) { n *= .76; sb.push(['Ulasan bintang satu', -1]); }
    if (s.flag.diskonNanti && s.hari <= s.flag.diskonNanti) { n *= .88; sb.push(['Sebagian menunggu diskon malam', -1]); }
    if (s.b === 5) n *= M.orangSetia(s, id); if (s.b === 3) n *= .8 + s.cab[ada.indexOf(id)] / 100 * .34; if (s.b === 3 && s.edisi && s.edisi.sisa > 0) n *= 1.12;
    const kira = n * antara(s, .88, 1.12); // dugaan yang terlihat tidak persis di tengah
    for (const i of isu) if (i.id === id && i.benar) n *= i.k; for (const i of isu) if (i.id === id) sb.push([i.pasti ? 'Kabar pagi' : 'Kabar burung', i.k > 1 ? 1 : -1]);
    const kd = isu.filter(i => i.id === id && i.pasti).reduce((a, i) => a * i.k, 1), lb2 = (s.alat.catat ? .13 : .24) * (s.b === 4 && s.alat.riset ? .6 : 1); n = Math.max(2, Math.round(n * antara(s, .93, 1.07)));
    h.t[id] = { n, lihat: [Math.max(1, Math.round(kira * kd * (1 - lb2))), Math.max(3, Math.round(kira * kd * (1 + lb2)))], sebab: sb };
  }
  return h;
}
// ---------- rencana: { tempat, baris:[{id, k, n}], naik (langkah harga), mutu, lama } ----------
export function rencanaAwal(s) {
  const ada = tempatAda(s), slot = s.b === 0 ? ada.length : B(s).slot, bk = s.buku, l = s.rencana, o = { tempat: s.b === 1 ? (l && l.tempat && ada.includes(l.tempat) ? l.tempat : 'sekolah') : null, naik: l ? l.naik : 0, mutu: l ? l.mutu : 1, peran: l ? l.peran || 'dapur' : 'dapur', kunjung: null, baris: [] };
  const r = Math.floor(Math.min(kapasitas(s), 60) / slot * .8); for (let i = 0; i < slot; i++) { const p = l && l.b === s.b && l.baris[i]; o.baris.push({ id: tiga(s.b) ? ada[i] : null, k: p && bk.some(x => x.k === p.k) ? p.k : (bk[i % bk.length]).k, n: s.b === 0 && s.hb === 1 ? 20 : p ? p.n : r }); }
  o.b = s.b; if (s.b === 6) return M.isiUsul(s, o); if (s.b === 5) o.jawab = (l && l.jawab) || 'sapa'; if (s.b === 7) o.peran = 'kamu'; rapikan(s, o); return o;
}
export const totalN = r => r.baris.reduce((a, b) => a + b.n, 0);
export const modal = (s, r) => r.baris.reduce((a, b) => a + b.n * biaya(s, b.k, r.mutu), 0);
export const hargaJual = (s, k, naik) => Math.max(B(s).langkah, wajar(s, k) + naik * B(s).langkah);
export function maksBaris(s, r, i) { const sisa = kapasitas(s) - totalN(r) + r.baris[i].n, u = s.uang - modal(s, r) + r.baris[i].n * biaya(s, r.baris[i].k, r.mutu); return Math.max(0, Math.min(sisa, Math.floor(u / biaya(s, r.baris[i].k, r.mutu)))); }
export function rapikan(s, r) { for (let j = 0; j < 90 && (totalN(r) > kapasitas(s) || modal(s, r) > s.uang); j++) { const b = r.baris.reduce((a, x) => x.n > a.n ? x : a); if (b.n <= 0) break; b.n--; } return r; }
export const biayaTetap = (s, r) => { let x = B(s).tetap; if (s.b === 1 && r && r.tempat) x += TEMPAT[r.tempat].sewa || 0; if (s.b === 4) x = B(s).tetap / 3 * s.kota.reduce((a, k) => a + TEMPAT[k].sewa, 0); if (s.flag.bonusGaji) x *= 1.12; return x; };

// ---------- jualan ----------
export function bukaJualan(s, r, goreng = 'bagus') {
  const G = GORENG[goreng], m = modal(s, r); s.uang -= m; s.rencana = JSON.parse(JSON.stringify(r)); const j = { r, goreng, modal: m, omzet: 0, laku: 0, t: 0, baris: [], ev: [], tester: 0, testerPakai: 0, susulan: 0, turun: false, alasan: { habis: 0, mahal: 0, selera: 0, dingin: 0 }, per: {}, gagal: 0, basiLaku: 0, kopi: 0, habisJam: null, dibuat: totalN(r) };
  let gg = Math.round(totalN(r) * G.gagal); r.baris.forEach(b => { const x = Math.min(b.n, Math.round(gg * b.n / Math.max(1, totalN(r)))); j.gagal += x; j.baris.push({ id: b.id || r.tempat || 'toko', k: b.k, awal: b.n - x, sisa: b.n - x, lama: 0, laku: 0, tolak: 0, hrg: hargaJual(s, b.k, r.naik + (s.b === 6 ? M.hargaMurid(s, b) : 0)), ...(s.b === 6 ? { m: b.m, kor: !!b.kor, goreng: M.gorengMurid(s, b.m, s.ujian ? s.kelas.belajar : null) } : {}) }); }); if (s.b === 5) M.serangan(s, r, j);
  if (s.lama && s.lama.n > 0) { const x = j.baris.find(b => b.k === s.lama.k) || j.baris[0]; x.sisa += s.lama.n; x.lama = s.lama.n; x.awal += s.lama.n; x.jujur = s.lama.jujur; s.lama = null; }
  if (s.pesanan) { const q = s.pesanan, b = j.baris.reduce((a, x) => x.sisa > a.sisa ? x : a), n = Math.min(q.n, b.sisa); b.sisa -= n; b.laku += n; j.laku += n; const u = n * wajar(s, b.k); j.omzet += u; j.pesanan = { n, minta: q.n, u }; s.nb = jepit(s.nb + (n >= q.n ? 1.5 : -3)); s.pesanan = null; }
  // siapkan pengunjung
  const ada = s.b === 1 ? [r.tempat] : s.b === 2 ? ['toko'] : j.baris.map(b => b.id);
  for (const id of ada) { const T = TEMPAT[id], n = Math.round(s.h.t[id].n * ((j.kol && j.kol.f[id]) || 1)); for (let i = 0; i < n; i++) { const p = pilih(s, T.jam), t0 = p + (acak(s) + acak(s) - 1) * .3, t = jepit(t0 < .015 ? .03 - t0 : t0 > .98 ? 1.96 - t0 : t0, .015, .98); let q = acak(s), sg = 'umum'; const c = campuranSeg(s, id); for (const k in c) { q -= c[k]; if (q <= 0) { sg = k; break; } } j.ev.push({ t, id, sg, q: acak(s), h: acak(s), n: acak(s) }); } }
  j.ev.sort((a, b) => a.t - b.t); j.i = 0; j.semua = j.ev.length; s.jual = null; return j;
}
/* satu pengunjung. Hasil: { beli, baris, sebab, uang } */
export function layani(s, j, e) {
  const ks = j.baris.map((b, i) => [b, i]).filter(([b]) => b.id === e.id), S = SEG[e.sg], rsF = .84 + s.rs / 100 * .32, tst = j.tester > 0 && e.t < j.tester ? 1.35 : 1; let pilihan = null, top = -1, habis = 0;
  for (const [b, i] of ks) { let x = tarik(b.k, e.sg, s) * (.85 + ((e.h * 7919 + i * .37) % 1) * .3); if (s.b === 4) x *= kenalKota(s, b.id, b.k); if (s.b === 5) x *= M.dayaTiru(s, b.id, b.k); if (s.b === 3) x *= .82 + s.cab[ks.length && j.baris.indexOf(b)] / 100 * .3; if (b.sisa <= 0) { habis = Math.max(habis, x); continue; } if (x > top) { top = x; pilihan = [b, i]; } }
  if (!pilihan) { j.alasan.habis++; ks.forEach(([b]) => b.tolak++); if (j.habisJam === null) j.habisJam = e.t; return { beli: 0, sebab: 'habis' }; }
  const [b, i] = pilihan, G = GORENG[b.goreng || j.goreng].k, w = wajar(s, b.k), hr = b.hrg * (j.turun ? .75 : 1) * (j.murah ? .75 : 1), pH = Math.exp(-S.hrg * 1.9 * (hr / w - 1)) * (s.b === 1 && (s.h.rival === e.id || s.h.rival === 'semua') ? .92 : 1), basi = b.lama > 0 && b.sisa <= b.lama, awet = s.alat.etalase ? .97 : .87, suhu = b.panas && e.t < b.panas ? 1.12 : basi ? (b.jujur ? .95 : KEMARIN + .14) : e.t < .35 ? 1.06 : e.t < .65 ? 1 : awet;
  const depan = s.b === 2 && j.r.peran === 'depan' ? 1.12 : s.b === 6 ? .84 + s.murid[b.m].l / 100 * .3 : 1, p = jepit(.6 * top * Math.min(1.45, pH) * rsF * G * suhu * tst * depan, .03, .96);
  if (e.q > p) { const sb = top < .62 ? 'selera' : pH < .82 ? 'mahal' : suhu < .92 ? 'dingin' : top < .85 ? 'selera' : null; if (sb) j.alasan[sb]++; b.tolak += sb ? 0 : 0; return { beli: 0, sebab: sb || 'lewat', baris: i }; }
  let n = 1 + (e.n < .42 ? 1 : 0) + (e.n < .13 ? 1 : 0) + (s.b === 1 ? (e.n < .3 ? 1 : 0) + (e.n < .07 ? 1 : 0) : 0) + (s.alat.kursi && s.b >= 2 && e.n > .8 ? 1 : 0); n = Math.min(n, b.sisa);
  if (basi) j.basiLaku += b.jujur ? 0 : n; b.sisa -= n; b.laku += n; j.laku += n; const kr = s.b === 4 ? s.kurs[b.id] || 1 : 1, u = n * hr * (basi && b.jujur ? .5 : 1) * (s.b === 0 || s.b === 7 ? .85 : 1) * kr, kp = s.alat.kopi && s.b >= 2 ? B(s).kali * 420 : 0; j.omzet += u + kp; j.kopi += kp; if (j.baris.every(x => x.sisa <= 0) && j.habisJam === null) j.habisJam = e.t;
  return { beli: n, baris: i, sebab: 'beli', uang: u + kp, puas: top > 1.05, basi };
}
export function aksiTester(s, j) { const b = j.baris.reduce((a, x) => x.sisa > a.sisa ? x : a); if (b.sisa < 2 || j.testerPakai >= 2) return false; b.sisa--; j.testerPakai++; j.tester = j.t + .2; return true; }
export const susulanMaks = (s, j, i) => Math.max(0, Math.min(Math.round(kapasitas(s) * .35), Math.floor(s.uang / (biaya(s, j.baris[i].k, j.r.mutu) * 1.1))));
export function aksiSusulan(s, j, i, n) { if (j.susulan || j.t > .8) return false; n = Math.min(n, susulanMaks(s, j, i)); if (n <= 0) return false; const m = n * biaya(s, j.baris[i].k, j.r.mutu) * 1.1; s.uang -= m; j.modal += m; j.susulan = { i, n, t: j.t + (s.alat.kompor ? .07 : .13), beres: false }; j.dibuat += n; return true; }
export function cekSusulan(s, j) { const u = j.susulan; if (u && !u.beres && j.t >= u.t) { u.beres = true; const b = j.baris[u.i]; b.sisa += u.n; b.awal += u.n; b.panas = j.t + .22; if (j.habisJam !== null) j.habisJam = null; return true; } return false; }
export function jalankan(s, j, t) { const o = []; while (j.i < j.ev.length && j.ev[j.i].t <= t) { const e = j.ev[j.i++]; j.t = e.t; cekSusulan(s, j); o.push([e, layani(s, j, e)]); } j.t = t; cekSusulan(s, j); return o; }

// ---------- kota: kenal rasa kampung vs ikut selera ----------
export const tahuKota = (s, id, k) => (s.kenal[id] || {})[k] || 0;
export function kenalKota(s, id, k) { const x = kampung(k), h = tahuKota(s, id, k); return x ? jepit(.74 + h * (s.alat.cerita ? .085 : .055), .74, 1.32) : jepit(1.1 - h * .035, .78, 1.1); }

// ---------- tutup hari ----------
const redam = x => 1 - Math.max(0, x - 58) / 58; // makin tinggi, makin sulit naik
export function tutup(s, j) {
  const b = B(s), G = GORENG[j.goreng], tt = biayaTetap(s, j.r), L = { omzet: j.omzet, modal: j.modal, tetap: tt, laku: j.laku, dibuat: j.dibuat, sisa: j.baris.reduce((a, x) => a + x.sisa, 0), alasan: j.alasan, gagal: j.gagal, baris: j.baris.map(x => ({ id: x.id, k: x.k, awal: x.awal, laku: x.laku, sisa: x.sisa })), goreng: j.goreng, habisJam: j.habisJam, nb0: s.nb, rs0: s.rs, basi: j.basiLaku, tempat: j.r.tempat };
  s.uang += j.omzet - tt; L.untung = j.omzet - j.modal - tt; s.lakuTotal += j.laku * b.kali; s.untungTotal += L.untung; s.terbaik = Math.max(s.terbaik, j.laku * b.kali);
  // nama baik
  let d = Math.min(2.7, j.laku / Math.max(8, j.semua) * 2.7) * (G.k > 1 ? 1.15 : G.k < .9 ? .35 : .85); if (j.alasan.habis) d -= Math.min(3.4, j.alasan.habis / j.semua * 11) * (j.habisJam > .72 ? .35 : 1); if (j.habisJam !== null && j.habisJam > .72) { d += .9; L.pas = 1; } d -= j.alasan.mahal / j.semua * 5; d -= j.basiLaku ? Math.min(3, .5 + j.basiLaku * .22) : 0; if (s.b === 2 && j.r.peran === 'depan') d += 1; if (d > 0) d *= redam(s.nb); d += (50 - s.nb) * .036;
  s.nb = jepit(s.nb + d); const dR = G.rs + MUTU[j.r.mutu].rs; s.rs = jepit(s.rs + (dR > 0 ? dR * redam(s.rs) : dR) - (j.basiLaku ? 1.6 : 0) + (52 - s.rs) * .036 + (s.b === 4 && s.alat.dapur ? .5 : 0));
  if (j.goreng === 'gosong') s.gosong++; if (j.r.mutu === 0) s.hematN++; s.basi += j.basiLaku;
  if (s.b === 2) { s.sm = jepit(s.sm + (j.r.peran === 'dapur' ? 1.5 : j.r.peran === 'depan' ? -1 : -2.5) - (j.dibuat > 58 ? 3 : 0) + (s.flag.bonusGaji ? 1.2 : 0)); }
  if (s.b === 2 && j.r.peran === 'cari') { s.pesanan = { n: 9 + Math.round(acak(s) * 5 + s.nb / 25) }; L.pesananBesok = s.pesanan.n; }
  if (s.b === 3) { s.cabCek ||= [-9, -9, -9]; if (j.r.kunjung !== null && j.r.kunjung !== undefined) s.cabCek[j.r.kunjung] = s.hari; }
  if (s.b === 3) s.cab = s.cab.map((x, i) => jepit(x + (j.r.kunjung === i ? 9 : -(antara(s, 1.2, 3.8) + (s.cabNakal === i ? 1.6 : 0)) * (s.alat.baku ? .5 : 1)) + MUTU[j.r.mutu].rs * .5));
  if (s.b === 3) { if (s.edisi) { s.edisi.sisa--; if (s.edisi.sisa <= 0) s.edisi = null; } s.rs = jepit(s.rs + (s.cab.reduce((a, x) => a + x, 0) / 3 - s.rs) * .12); }
  if (s.b === 4) { let kp = 0; for (const x of j.baris) { (s.kenal[x.id] ||= {})[x.k] = tahuKota(s, x.id, x.k) + 1; if (kampung(x.k)) kp += x.laku; } s.jd = jepit(s.jd + (kp / Math.max(1, j.laku) - .42) * 9); }
  if (s.b === 5) M.tutupKolosal(s, j, L); if (s.b === 6) M.tutupSekolah(s, j, L); if (s.b === 7) M.tutupIbu(s, j);
  // catatan tempat
  for (const x of j.baris) if (x.awal > 0) (s.tahu[x.id] ||= {})[x.k] = 1;
  for (const x of j.baris) { const c = (s.catat[x.id] ||= []); const q = c.find(y => y.h === s.hari); if (q) { q.a += x.awal; q.l += x.laku; } else c.unshift({ h: s.hari, d: namaHari(s).slice(0, 3), a: x.awal, l: x.laku, x: 0, c: s.h.cuaca }); c.length = Math.min(c.length, 4); } for (const id in s.h.t) { const c = s.catat[id]; if (c && c[0] && c[0].h === s.hari) c[0].x = c[0].a - c[0].l <= 0 ? 1 : 0; }
  s.nbLalu = L.nb0; L.dn = s.nb - L.nb0; L.dr = s.rs - L.rs0; s.lap = L; return L;
}
// ---------- sisa malam ----------
export const PILIH_SISA = ['diskon', 'bagi', 'simpan', 'jujur'];
export function olahSisa(s, cara) {
  const L = s.lap, n = L.sisa, u = L.baris.reduce((a, x) => a + x.sisa * hargaJual(s, x.k, s.rencana.naik), 0), k = L.baris.reduce((a, x) => x.sisa > a.sisa ? x : a).k; let o = {}; if (!n) return { n: 0 };
  if (cara === 'diskon') { const q = antara(s, .6, .9), dp = u * .45 * q; s.uang += dp; s.diskon.push(s.hari); s.diskon = s.diskon.filter(h => h > s.hari - 6); o = { uang: dp, n: Math.round(n * q) }; if (s.diskon.length >= 3) { s.flag.diskonNanti = s.hari + 3; o.nunggu = 1; } }
  if (cara === 'bagi') { const x = Math.min(3.2, .8 + n * .16); s.nb = jepit(s.nb + x); s.bagi.push(s.hari); s.bagi = s.bagi.filter(h => h > s.hari - 8); s.flag.bagiN = (s.flag.bagiN || 0) + 1; o = { nb: x, n }; }
  if (cara === 'simpan' || cara === 'jujur') { s.lama = { k, n: Math.min(n, 30), jujur: cara === 'jujur' }; if (cara === 'simpan') s.flag.simpanN = (s.flag.simpanN || 0) + 1; o = { n: s.lama.n }; }
  L.sisaCara = cara; L.sisaHasil = o; return o;
}
// ---------- efek cerita ----------
export const skala = s => [1, 6, 40, 520, 1400, 40, 80, 1][s.b]; // pengali uang di cerita, dalam ribuan rupiah
export function terap(s, e, d = 1) { const o = {}; if (!e) return o; if (e.u) { const x = e.u * 1000 * skala(s); s.uang += x; o.u = x; } if (e.U) { s.uang += e.U; o.u = e.U; } if (e.n) { s.nb = jepit(s.nb + e.n); o.n = e.n; } if (e.r) { s.rs = jepit(s.rs + e.r); o.r = e.r; } if (e.s) { s.sm = jepit(s.sm + e.s); o.s = e.s; } if (e.j) { s.jd = jepit(s.jd + e.j); o.j = e.j; } if (e.c !== undefined) { s.cab = s.cab.map(x => jepit(x + e.c)); o.c = e.c; } if (e.k && s.kol) { for (const id in s.kol.setia) s.kol.setia[id] = jepit(s.kol.setia[id] + e.k); o.k = e.k; } if (e.t && s.tkr) { s.tkr.tenaga = jepit(s.tkr.tenaga + e.t); o.t = e.t; } if (e.m && s.murid) { for (const q in e.m) { const [id, x] = q.split('.'); for (const y of id === 'semua' ? Object.keys(s.murid) : [id]) M.naikIlmu(s, y, x, e.m[q]); } o.m = 1; } if (e.b) s.bhn = jepit(s.bhn * e.b, .75, 1.45); if (e.f) for (const k in e.f) s.flag[k] = e.f[k] === '+1' ? (s.flag[k] || 0) + 1 : e.f[k]; if (e.viral) s.flag.viral = s.hari + e.viral; if (e.nanti) for (const q of [].concat(e.nanti)) s.nanti.push({ id: q.id, h: s.hari + q.h }); if (e.resep) temukan(s, e.resep); return o; }
export function temukan(s, k) { const r = cariRahasia(k); if (!r || s.rahasia[k]) return false; s.rahasia[k] = s.hari; if (!s.buku.some(x => x.k === k)) s.buku.unshift({ k, nama: r.nama }); s.nb = jepit(s.nb + 1.5); return true; }
export function simpanResep(s, k, nama) { const i = s.buku.findIndex(x => x.k === k); if (i >= 0) { s.buku[i].nama = nama || s.buku[i].nama; return 'ganti'; } if (s.buku.length >= 24) s.buku.pop(); s.buku.unshift({ k, nama: nama || namaBawaan(k) }); return 'baru'; }
// ---------- naik, turun, ganti hari ----------
export const cicilan = s => s.b === 2 ? 1600000 : 0;
export function besok(s) { s.hari++; s.hb++; s.fase = 'pagi'; s.h = null; s.lap = null; s.rencana && (s.rencana.kunjung = null); }
export const siapNaik = s => s.lulus && s.b !== 4 && s.b < 7 && s.uang >= B(s).target;
export function naik(s) { s.uang -= B(s).target; s.b++; s.hb = 0; s.lulus = false; s.ujian = null; s.turunan = 0; s.rencana = null; s.lama = null; s.catat = {}; if (s.b === 1) s.uang = Math.max(s.uang, 190000); if (s.b === 2) { s.uang = Math.max(s.uang, 0) + 2600000; s.sm = 70; } if (s.b === 3) { s.uang = Math.max(s.uang, 0) + 22000000; s.cab = [66, 62, 64]; s.cabNakal = acak(s) * 3 | 0; } if (s.b === 4) { s.uang = Math.max(s.uang, 0) + 120000000; } if (s.b >= 5) M.siapkan(s); }
export const bangkrut = s => s.uang < Math.max(0, modalMinimal(s));
export const modalMinimal = s => 8 * Math.min(...s.buku.map(x => biaya(s, x.k, 0)));
export function talangan(s) { const x = [60000, 260000, 3200000, 34000000, 150000000, 1900000, 3600000, 60000][s.b]; s.uang = Math.max(s.uang, 0) + x; s.hutang += x; s.flag['talang' + s.b] = 1; return x; }
export function turunBabak(s) { s.jatuh++; const dari = s.b; if (s.b > 0 && s.b !== 5 && s.b !== 7) { s.b--; s.lulus = true; } s.turunan = 1; s.hb = Math.max(4, 1); s.ujian = null; s.uang = [90000, 300000, 3600000, 40000000, 0, 2400000, 0, 120000][s.b]; s.hutang = 0; s.rencana = null; s.lama = null; s.catat = {}; s.nb = jepit(s.nb - 6, 30, 100); s.edisi = null; return dari; }
// ---------- karyawan, edisi terbatas, pindah stok, utang ----------
export function gorengKaryawan(s) { const x = acak(s), m = (s.sm - 50) / 100; if (s.alat.latih) return x < .22 + m * .3 ? 'sempurna' : x < .97 ? 'bagus' : 'pucat'; return x < .08 + m * .2 ? 'sempurna' : x < .74 + m * .5 ? 'bagus' : x < .92 ? 'pucat' : 'gosong'; }
export const biayaEdisi = s => B(s).tetap * .8, bisaEdisi = s => s.b === 3 && !s.edisi && s.hari >= (s.flag.edisiNanti || 0);
export function mulaiEdisi(s, k) { if (!bisaEdisi(s) || s.uang < biayaEdisi(s)) return false; s.uang -= biayaEdisi(s); s.edisi = { k, sisa: 4 }; s.flag.edisiNanti = s.hari + 9; return true; }
export function pindahStok(j) { const l = j.baris, a = l.reduce((x, y) => y.sisa > x.sisa ? y : x), b = l.reduce((x, y) => y.sisa < x.sisa ? y : x); const n = Math.floor((a.sisa - b.sisa) / 2); if (j.pindah || n < 1 || a.k !== b.k && b.sisa > 0) return 0; if (a.k !== b.k) b.k = a.k, b.hrg = a.hrg; a.sisa -= n; a.awal -= n; b.sisa += n; b.awal += n; j.pindah = 1; return n; }
export function bayarHutang(s) { if (!s.hutang || !s.lap || s.lap.untung <= 0) return 0; const x = Math.min(s.hutang, Math.round(s.lap.untung * .3 / 500) * 500, Math.max(0, s.uang)); s.hutang -= x; s.uang -= x; return x; }
export const tahuCabang = (s, i) => !!s.alat.rahasia || s.hari - ((s.cabCek || [])[i] ?? -9) <= 2;
export { RAHASIA };
