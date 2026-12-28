// ============================================================
//  BOLONG TENGAH — MUSIM KEDUA: aturan Babak 6, 7, dan 8 (tanpa gambar dan suara, bisa disimulasikan)
//  Babak 6: menebak langkah Kolosal dan menjaga kesetiaan pelanggan. Babak 7: murid yang menebak, kamu yang mengajar.
//  Babak 8: menyusun resep pertama Ibu dari ingatan para pelanggan lama.
// ============================================================
import * as I from './inti.js'; import { jepit, acak, pilih, antara } from './inti.js'; import { BABAK, TEMPAT, GORENG } from './data.js'; import { kunci, namaBawaan } from './bahan.js';
const { round, min, max, abs } = Math;
export const musim2 = s => s.b >= 5;
export const REM = x => 1 - max(0, x - 60) / 70; // makin pandai, makin lambat naik
const rata = o => { const v = Object.values(o); return v.reduce((a, b) => a + b, 0) / v.length; };

// ---------- mulai ----------
/* t: { jk, nama, usaha, buku, rahasia, hari, laku, flag } dari permainan yang sudah tamat */
export function mulai(asal, t = {}) {
  const s = I.baru({ jk: t.jk, nama: t.nama, usaha: t.usaha, benih: t.benih }); s.b = 5; s.asal = asal; s.hari = max(1, t.hari || 60) + 1; s.lakuTotal = t.laku || 0;
  if (t.buku && t.buku.length) s.buku = t.buku.slice(0, 24).map(b => ({ k: b.k, nama: b.nama })); for (const k in t.rahasia || {}) s.rahasia[k] = 1; s.flag = { ...(t.flag || {}) }; for (const k of ['viral', 'sepi', 'diskonNanti', 'bonusGaji', 'kering']) delete s.flag[k]; for (const k in s.flag) if (/^talang/.test(k)) delete s.flag[k];
  s.alat = { catat: 1, termo: 1 }; s.nb = 54; s.rs = 58; s.uang = 2800000; s.kota = ['singapura', 'melbourne', 'amsterdam']; siapkan(s); return s;
}
/* keadaan khusus tiap babak, dipanggil saat babaknya mulai */
export function siapkan(s) {
  if (s.b === 5) s.kol = { setia: { pasar: 52, terminal: 50, alun: 50 }, tiru: {}, hitung: {}, jual: {}, catat: [], kini: null };
  if (s.b === 6) { s.uang = max(s.uang, 0) + 3200000; if (!s.murid) { s.murid = Object.fromEntries(Object.keys(MURID).map(k => [k, { ...MURID[k].awal }])); s.kelas = { belajar: 'harun', ilmu: 'h', acak: [0, 0, 0], tetap: 14 }; } }
  if (s.b === 7) {
    s.tabungan = max(0, round(s.uang)); s.uang = 160000; s.hutang = 0; const benar = {}; for (const d of DIM) benar[d] = d === 'aroma' ? acak(s) * 4 | 0 : (d === 'gula' ? 1 : 0) + (acak(s) * 3 | 0); const lupa = pilih(s, ['gito', 'lastri', 'hendra']); benar[LUPA[lupa]] = min(2, benar[LUPA[lupa]]);
    s.tkr = { benar, coba: { gula: 1, ragi: 1, garam: 1, diam: 1, aroma: 0 }, lupa, tenaga: 62, lihat: {}, catat: [], tamu: null }; const gh = kunci('klasik', 'mentega', 'gula'); if (!s.buku.some(b => b.k === gh)) { if (s.buku.length >= 24) s.buku.pop(); s.buku.push({ k: gh, nama: namaBawaan(gh) }); }
  }
}
export const kapasitasMusim = s => BABAK[s.b].cap + (s.b === 5 && s.alat.kembar ? 16 : 0) + (s.b === 6 && s.alat.kompormurid ? 18 : 0) + (s.b === 7 && s.alat.loyangtua ? 12 : 0);
export const chip = s => s.b === 5 ? round(rata(s.kol.setia)) : s.b === 6 ? round(rata(Object.fromEntries(Object.keys(s.murid).map(k => [k, pandai(s, k)])))) : round(s.tkr.tenaga);

// ============================================================
//  BABAK 6
// ============================================================
export const TIGA = ['pasar', 'terminal', 'alun'];
export const SERANG = {
  obral: { nama: 'Obral setengah harga', h: 'Kolosal mengobral di {T}.', n: .6 },
  ramai: { nama: 'Badut dan pengeras suara', h: 'Kolosal membuat keramaian di {T}.', n: .68 },
  tiru: { nama: 'Meluncurkan tiruan', h: 'Kolosal meluncurkan tiruan {K} di {T}.', n: .86 },
};
export const JAWAB = {
  paket: { nama: 'Paket', ket: 'Lawan obral', kena: 'obral', h: 'Paketmu lebih masuk akal daripada setengah harga.' },
  sapa: { nama: 'Sapa', ket: 'Lawan keramaian', kena: 'ramai', h: 'Kamu hafal nama anak mereka. Badut tidak.' },
  asli: { nama: 'Buka dapur', ket: 'Lawan tiruan', kena: 'tiru', h: 'Orang melihat sendiri siapa yang menguleni.' },
};
export const biayaJaga = 45000;
const PETUNJUK = {
  tempat: ['Tukang becak melihat mobil boks ungu parkir di {T} sejak subuh.', 'Ada balon ungu diikat di {T}.', 'Orang berjas ungu mengukur trotoar {T} kemarin sore.', 'Penjaga parkir {T} dapat topi ungu gratis. Ia curiga.'],
  obral: ['Kolosal mencetak spanduk SETENGAH HARGA semalam. Tempatnya dirahasiakan.', 'Kolosal memesan kardus dua kali lipat. Berarti mau obral.', 'Kasir Kolosal belajar menghitung separuh. Belum lancar.'],
  ramai: ['Kolosal menyewa dua badut dan satu organ tunggal.', 'Pengeras suara Kolosal dites jam empat pagi. Sekampung ikut bangun.', 'Ada kostum donat ungu dijemur di belakang gerai Kolosal.'],
  tiru: ['Bram membeli enam {K} kemarin sore. Ia tidak terlihat lapar.', 'Dapur Kolosal menyala semalaman. Baunya seperti {K}.', 'Ada orang memotret {K} pakai penggaris.'],
};
/* donat yang paling banyak laku akhir-akhir ini, beserta bagiannya dari semua penjualan */
export function andalan(s) { const h = s.kol.hitung, k = Object.keys(h).sort((a, b) => h[b] - h[a])[0], t = Object.values(h).reduce((a, b) => a + b, 0); return k && t ? { k, bagian: h[k] / t } : null; }
const namaK = (s, k) => (s.buku.find(b => b.k === k) || {}).nama || namaBawaan(k);
export const isiT = (s, t, q) => t.replace('{T}', TEMPAT[q.id].nama).replace('{K}', q.k ? namaK(s, q.k) : 'donatmu');
/* pagi: Kolosal menentukan langkahnya. Kebiasaannya bisa dibaca: mengejar tempat yang kemarin paling laris (tidak dua hari berturut-turut), dan meniru donat yang terlalu sering laku */
export function siapKolosal(s) {
  const K = s.kol; K.kini = null; if (s.hb < 2 || (s.lulus && acak(s) < .5)) return; const u = [...TIGA].sort((a, b) => (K.jual[b] || 0) - (K.jual[a] || 0)), l = K.catat[0]; if (l && l.h === s.hari - 1 && l.id === u[0]) u.push(u.shift());
  const id = s.hb === 2 || acak(s) < .7 ? u[0] : pilih(s, u.slice(1)), A = andalan(s), jenis = s.hb === 2 ? 'obral' : A && A.bagian > .5 && !(K.tiru[A.k] > 0) && acak(s) < .62 ? 'tiru' : pilih(s, ['obral', 'ramai']); K.kini = { id, jenis, k: A ? A.k : s.buku[0].k };
  const q = K.kini, jujur = s.alat.regu || s.hb < 4 || acak(s) < .8, soal = acak(s) < .5 ? 'tempat' : 'jenis', pt = [];
  if (soal === 'tempat' || s.hb === 2 || s.alat.regu) { const x = jujur ? id : pilih(s, TIGA.filter(z => z !== id)); pt.push(pilih(s, PETUNJUK.tempat).replace('{T}', TEMPAT[x].nama)); K.kini.dugaT = x; }
  if (soal === 'jenis' || s.hb === 2 || s.alat.regu) { const x = jujur ? jenis : pilih(s, ['obral', 'ramai', 'tiru'].filter(z => z !== jenis)); pt.push(isiT(s, pilih(s, PETUNJUK[x]), q)); K.kini.dugaJ = x; } K.kini.pt = pt;
}
/* saat jualan dibuka: cocokkan penjagaan dengan serangan */
export function serangan(s, r, j) {
  const q = s.kol.kini, jaga = r.kunjung === null || r.kunjung === undefined ? null : TIGA[r.kunjung], jw = JAWAB[r.jawab] ? r.jawab : 'sapa', o = j.kol = { jaga, jawab: jaga ? jw : null, d: { pasar: 0, terminal: 0, alun: 0 }, f: {} }; if (jaga) { s.uang -= biayaJaga; j.modal += biayaJaga; }
  if (!q) { o.hasil = 'sepi'; if (jaga) o.d[jaga] += 2; return; } o.id = q.id; o.jenis = q.jenis; o.k = q.k; o.hasil = jaga !== q.id ? 'lolos' : JAWAB[jw].kena === q.jenis ? 'tahan' : 'setengah';
  o.d[q.id] += { tahan: 6, setengah: -2, lolos: -10 }[o.hasil]; if (jaga && jaga !== q.id) o.d[jaga] += 2; o.f[q.id] = o.hasil === 'tahan' ? 1.08 : o.hasil === 'setengah' ? (1 + SERANG[q.jenis].n) / 2 : SERANG[q.jenis].n; if (q.jenis === 'tiru' && o.hasil !== 'tahan') { s.kol.tiru[q.k] = o.hasil === 'lolos' ? 5 : 3; o.baru = q.k; }
}
export const orangSetia = (s, id) => .72 + s.kol.setia[id] / 100 * .56;
export const dayaTiru = (s, id, k) => s.kol.tiru[k] > 0 ? 1 - .36 * (1 - (id ? s.kol.setia[id] : 50) / 170) * (s.alat.capasli ? .5 : 1) : 1;
export function tutupKolosal(s, j, L) {
  const K = s.kol, o = j.kol, akhir = {}; for (const id of TIGA) {
    const b = j.baris.filter(x => x.id === id), laku = b.reduce((a, x) => a + x.laku, 0), tolak = b.reduce((a, x) => a + x.tolak, 0), n = max(1, s.h.t[id].n); let d = o.d[id]; d -= min(4, tolak / n * 11); d += { sempurna: 1.2, bagus: .2, pucat: -1.2, gosong: -3 }[j.goreng] - max(0, j.r.naik) * .8 - (j.basiLaku ? 2 : 0) + min(1, laku / n) + (44 - K.setia[id]) * .085;
    if (d > 0) d *= 1 - max(0, K.setia[id] - 58) / 60; else if (s.alat.langganan) d *= .5; akhir[id] = round(d * 10) / 10; K.setia[id] = jepit(K.setia[id] + d); K.jual[id] = laku; }
  for (const k in K.hitung) { K.hitung[k] = round(K.hitung[k] * .5 * 10) / 10; if (K.hitung[k] < 1) delete K.hitung[k]; } for (const b of j.baris) if (b.laku) K.hitung[b.k] = (K.hitung[b.k] || 0) + b.laku; for (const k in K.tiru) if (k !== o.baru) { K.tiru[k]--; if (K.tiru[k] <= 0) delete K.tiru[k]; }
  if (o.id) { K.catat.unshift({ h: s.hari, id: o.id, jenis: o.jenis, hasil: o.hasil }); K.catat.length = min(K.catat.length, 6); } K.kini = null; L.kol = { ...o, d: akhir };
}
// ---------- ujian: adu cicip dengan mata tertutup ----------
export const JURI = [
  { id: 'arul', seg: 'anak', suka: 'Manis dan ramai warnanya', ya: '"Yang ini. Yang satunya rasanya kayak foto donat."', tidak: '"Yang ini lebih manis." Arul membuka penutup matanya, melihat pilihannya, lalu menutupnya lagi.' },
  { id: 'gito', seg: 'sepuh', suka: 'Akrab, tidak aneh-aneh', ya: 'Pak Gito mengunyah lama. "Yang ini pantas ditawar."', tidak: 'Pak Gito menunjuk piring Kolosal, lalu minta maaf kepada donatnya, bukan kepadamu.' },
  { id: 'hendra', seg: 'kantor', suka: 'Legit dan sedikit gurih', ya: '"Yang kedua. Ada menteganya. Saya hafal, saya yang dulu menyuruhmu menghapusnya."', tidak: 'Pak Hendra memilih yang bentuknya paling rata. Ia memang begitu.' },
  { id: 'nadia', seg: 'penikmat', suka: 'Unik dan legit', ya: 'Nadia menulis satu kata, lalu melingkarinya. Kata itu "hidup".', tidak: '"Yang kiri lebih rapi," kata Nadia. Rapi, dari mulutnya, bukan pujian. Tetap dihitung satu suara.' },
];
export function mulaiAdu(s) { const h = s.kol.hitung, l = Object.keys(h).sort((a, b) => h[b] - h[a]); for (const b of s.buku) if (!l.includes(b.k)) l.push(b.k); s.ujian = { id: 'adu', kol: l.slice(0, 3) }; }
export function nilaiAdu(s, piring, G) {
  const u = s.ujian, mk = GORENG[G].k * (.62 + s.rs / 100 * .42) + (rata(s.kol.setia) - 50) / 420, o = JURI.map(q => { const a = max(...piring.map(k => I.tarik(k, q.seg, s))) * mk, b = max(...u.kol.map(k => I.tarik(k, q.seg, s))) * antara(s, .97, 1.05) * (1 - min(7, s.flag.aduKalah || 0) * .07); return { id: q.id, menang: a > b, kata: a > b ? q.ya : q.tidak }; });
  const ibu = G === 'gosong' ? 0 : G === 'pucat' ? s.rs >= 80 : G === 'bagus' ? s.rs >= 56 : s.rs >= 45; o.push({ id: 'ibu', menang: !!ibu, kata: ibu ? 'Ibu mencium keduanya dulu, lama. "Yang ini digoreng orang yang bangun jam tiga," katanya. "Anak saya."' : 'Ibu menunjuk piring yang satu lagi. Ruangan hening. "Maaf," katanya sambil masih tertutup matanya. "Yang ini kurang garam. Kamu sedang banyak pikiran, ya?"' }); return o;
}
export function tutupAdu(s, o) {
  const n = o.filter(q => q.menang).length; s.ujian = null; if (n >= 3) { s.lulus = true; s.nb = jepit(s.nb + 7); for (const id of TIGA) s.kol.setia[id] = jepit(s.kol.setia[id] + 8); s.flag.adu = n; return { lulus: 1, t: `${n} dari 5 suara untukmu. Penutup mata dibuka satu per satu, dan antrean ungu di seberang mulai menyeberang jalan.\nBram memandangi alat kecilnya yang tidak lagi berbunyi. "Kami meniru semuanya," katanya. "Apa yang terlewat?" Ibu menjawab, "Bangunnya."` }; }
  s.flag.aduKalah = (s.flag.aduKalah || 0) + 1; s.flag.aduLagi = s.hb + 3; s.nb = jepit(s.nb - 3); return { lulus: 0, t: `Hanya ${n} dari 5 suara. Spanduk ungu naik lebih tinggi malam itu.\nTiga hari lagi panitia mengulang acaranya. Piring yang cocok untuk lebih banyak lidah, rasa yang lebih terjaga, dan gorengan yang lebih rapi akan menolong.` };
}

// ============================================================
//  BABAK 7
// ============================================================
export const MURID = {
  wati: { nama: 'Wati', dulu: 'mantan teller bank', watak: 'Takut sisa. Bikinnya selalu kurang.', bias: -.5, awal: { g: 42, h: 32, l: 34 } },
  bagas: { nama: 'Bagas', dulu: 'mantan pengantar paket', watak: 'Yakin semua orang lapar. Bikinnya selalu lebih.', bias: .62, awal: { g: 28, h: 28, l: 56 } },
  harun: { nama: 'Pak Harun', dulu: 'pensiunan masinis', watak: 'Jumlahnya sama tiap hari, apa pun cuacanya.', tetap: 1, awal: { g: 54, h: 30, l: 40 } },
  vera: { nama: 'Vera', dulu: 'dulu membawa koper', watak: 'Hitungannya tajam. Senyumnya belum. Suka menaikkan harga.', bias: .05, mahal: 1, awal: { g: 34, h: 68, l: 18 } },
};
export const ILMU = { g: { nama: 'Goreng', ikon: 'api' }, h: { nama: 'Hitung', ikon: 'buku' }, l: { nama: 'Layani', ikon: 'hati' } };
export const LAPAK3 = ['rsud', 'pabrik', 'pustaka'];
export const pandai = (s, m) => rata(s.murid[m]);
/* tiga murid yang tidak belajar di dapur menjaga lapak, urutannya bisa ditukar */
export function tugas(s) { const t = (s.kelas.urut || []).filter(m => MURID[m] && m !== s.kelas.belajar); for (const m of Object.keys(MURID)) if (m !== s.kelas.belajar && !t.includes(m)) t.push(m); return t.slice(0, 3); }
export function gantiBelajar(s, m) { const u = tugas(s), i = u.indexOf(m); if (i < 0) return; u[i] = s.kelas.belajar; s.kelas.belajar = m; s.kelas.urut = u; }
export function tukarTugas(s, i) { const u = tugas(s), j = (i + 1) % 3;[u[i], u[j]] = [u[j], u[i]]; s.kelas.urut = u; }
/* perkiraan laku yang wajar untuk satu donat di satu tempat */
export const kiraLaku = (s, id, k) => { const l = s.h.t[id].lihat; return (l[0] + l[1]) / 2 * .93 * min(1.25, I.tarikTempat(s, k, id)) * (.84 + s.rs / 100 * .32); };
export function usul(s, i, k) { const m = tugas(s)[i], M = MURID[m], h = s.murid[m].h, x = max(0, 1 - h / 100) * 1.35 * (s.alat.timbangan ? .7 : 1), kira = kiraLaku(s, LAPAK3[i], k), z = s.kelas.acak[i] || 0; return max(2, round(M.tetap ? kira + (s.kelas.tetap - kira) * min(1, x) : kira * (1 + M.bias * x + z * .22 * x))); }
export const jatahKoreksi = s => s.ujian ? 0 : s.hb <= 4 ? 2 : 1;
export function isiUsul(s, r) { r.baris.forEach((b, i) => { b.m = tugas(s)[i]; b.id = LAPAK3[i]; b.n = usul(s, i, b.k); }); I.rapikan(s, r); r.baris.forEach(b => { b.usul = b.n; b.kor = false; }); return r; }
export const koreksi = r => r.baris.filter(b => b.kor).length;
export const hargaMurid = (s, b) => b.m && MURID[b.m].mahal && s.murid[b.m].l < 50 ? 1 : 0;
export function gorengMurid(s, m, kepala) { const q = (kepala ? s.murid[m].g * .5 + s.murid[kepala].g * .5 : s.murid[m].g) / 100, x = acak(s); return x < q * q * .72 ? 'sempurna' : x < .3 + q * .68 ? 'bagus' : m === 'bagas' ? 'gosong' : 'pucat'; }
export function naikIlmu(s, m, q, n) { const a = s.murid[m][q], b = jepit(a + n * REM(a)); s.murid[m][q] = round(b * 10) / 10; return round(b) - round(a); }
export const nilaiAjar = { sempurna: 14, bagus: 11, pucat: 6, gosong: 4 };
export const ajar = (s, n) => naikIlmu(s, s.kelas.belajar, s.kelas.ilmu, n + (s.alat.papantulis ? 4 : 0));
/* pelajaran menghitung: tiga pilihan jumlah dari catatan kemarin */
export function soalHitung(s) { const n = 24 + (acak(s) * 5 | 0) * 4, p = pilih(s, [.5, .6, .75]), laku = round(n * p), n2 = n + pilih(s, [-12, -8, 8, 12, 16]), b = round(n2 * p), l = [b, round(b * 1.45), round(b * .6)].sort(() => acak(s) - .5); return { t: `Kemarin ${n} orang lewat dan ${laku} donat laku. Hari ini kira-kira ${n2} orang lewat. Bikin berapa?`, l: l.map(String), b: l.indexOf(b), h: [`Tepat. Hitungannya ditulis di telapak tangan, lalu di buku.`, `Jawabannya ${b}. Kalian menghitung ulang memakai donat sungguhan, lalu buktinya dimakan.`] }; }
export const SOAL_LAYANI = [
  { t: 'Seorang ibu berkata, "Mahal, ya." Ia belum pergi. Jawabnya apa?', l: ['Ceritakan isinya, tawarkan yang kecil', 'Bilang di sebelah lebih mahal', 'Langsung potong harga'], b: 0 },
  { t: 'Anak kecil menunjuk donat, ibunya menggeleng. Bagaimana?', l: ['Bujuk anaknya sampai menangis', 'Sapa ibunya dulu, tanya boleh atau tidak', 'Pura-pura tidak melihat'], b: 1 },
  { t: 'Pembeli bilang donat kemarin keras. Jawabnya apa?', l: ['Mungkin giginya, Pak', 'Kemarin bukan saya yang jaga', 'Minta maaf, ganti yang baru, catat jamnya'], b: 2 },
  { t: 'Antrean tujuh orang, yang di depan masih bingung memilih. Bagaimana?', l: ['Sebutkan dua yang paling laku hari ini', 'Lewati saja dia', 'Tunggu, pembeli adalah raja'], b: 0 },
  { t: 'Orang asing bertanya, "Yang enak yang mana?" Jawabnya apa?', l: ['Semuanya enak', 'Tanya dulu, suka manis atau gurih', 'Yang paling mahal'], b: 1 },
  { t: 'Uang kembalian kurang lima ratus. Bagaimana?', l: ['Diam, siapa tahu tidak sadar', 'Ganti dengan permen', 'Bilang terus terang, catat, bayar besok'], b: 2 },
];
export const soalLayani = s => { const q = SOAL_LAYANI[(s.hari * 5 + s.hb) % SOAL_LAYANI.length]; return { ...q, h: ['"Oh," kata muridmu. Lalu mempraktikkannya pada karung tepung, dengan sopan sekali.', `Yang lebih baik, "${q.l[q.b]}." Kalian mengulanginya sampai terdengar seperti kalimat sendiri.`] }; };
const KATA_MURID = {
  kurang: { wati: 'Wati kehabisan, dan orang masih datang. Ia mencoret angkanya, lalu menulis yang lebih besar.', bagas: 'Bagas kehabisan. "Kan, Kak. Semua orang lapar."', harun: 'Pak Harun kehabisan. "Masinis tidak menambah gerbong di tengah jalan," katanya, tapi ia mencatat.', vera: 'Vera kehabisan. Ia menatap nampan kosong seperti laporan yang salah.' },
  lebih: { wati: 'Wati menyisakan banyak. Malamnya ia tidak bisa tidur, dan menelepon untuk minta maaf.', bagas: 'Bagas pulang membawa sisa. Tetangganya senang, dompetnya tidak.', harun: 'Sisa Pak Harun ditata rapi seperti penumpang.', vera: 'Vera menyisakan banyak dan menyebutnya "persediaan strategis".' },
  pas: { wati: 'Wati menebak hampir pas, lalu memeriksanya tiga kali.', bagas: 'Bagas menebak hampir pas. Ia yang paling kaget.', harun: 'Tebakan Pak Harun hampir pas. Tepat waktu, katanya.', vera: 'Tebakan Vera hampir pas. Ia hampir tersenyum juga.' },
};
export function tutupSekolah(s, j, L) {
  L.murid = []; j.baris.forEach((b, i) => { const m = b.m, q = s.murid[m]; if (!q) return; const n = s.h.t[LAPAK3[i]].n, mau = b.laku + b.tolak * .8, salah = (b.awal - mau) / max(4, mau), bebas = !b.kor, h = naikIlmu(s, m, 'h', bebas ? 2 + min(7, abs(salah) * 11) : 1); naikIlmu(s, m, 'g', 1.6); naikIlmu(s, m, 'l', s.alat.seragam ? 3.8 : 2.2); L.murid.push({ m, h, bebas, a: abs(salah) < .16 ? 'pas' : salah < 0 ? 'kurang' : 'lebih', n }); });
  const w = [...L.murid].sort((a, b) => (b.a !== 'pas') - (a.a !== 'pas') || b.h - a.h)[0]; if (w) L.kataMurid = KATA_MURID[w.a][w.m]; const u = tugas(s).indexOf('harun'); if (u >= 0) s.kelas.tetap = round((s.kelas.tetap * 2 + j.baris[u].awal) / 3);
}
// ---------- ujian: sehari tanpa kamu ----------
export const INSIDEN = [
  { q: 'g', t: 'Api kompor mengecil sendiri. Minyaknya setengah panas.', y: '{M} menunggu, mencelup satu dulu, baru lanjut. Tidak ada yang pucat.', x: '{M} terus menggoreng. Satu nampan keluar pucat dan berminyak.' },
  { q: 'g', t: 'Tepung habis, yang tersisa merek lain.', y: '{M} meraba adonannya, menambah air sesendok, lalu mengangguk.', x: '{M} memakai takaran yang sama. Adonannya marah.' },
  { q: 'h', t: 'Rombongan bus berhenti di depan lapak {M}. Tiga puluh orang, semuanya lapar.', y: '{M} sudah menyisihkan cadangan sejak pagi. "Biasanya hari ini ada bus."', x: 'Nampan {M} kosong pada orang kesembilan. Dua puluh satu orang menatapnya.' },
  { q: 'h', t: 'Hujan turun, dan jalan di depan lapak {M} kosong.', y: '{M} menelepon dapur, "Goreng separuh dulu." Tidak ada yang terbuang.', x: '{M} tetap minta kiriman penuh. Donatnya duduk manis tanpa penonton.' },
  { q: 'l', t: 'Seorang bapak marah di lapak {M}. Donatnya jatuh, dan itu salah semua orang.', y: '{M} mendengarkan sampai habis, lalu membungkuskan yang baru. Bapak itu membeli enam.', x: '{M} menjelaskan hukum gravitasi. Bapak itu makin marah.' },
  { q: 'l', t: 'Ada yang merekam lapak {M} sambil bertanya, "Ini yang ditiru Kolosal, ya?"', y: '{M} tersenyum. "Bukan, Kak. Ini yang asli." Videonya ditonton banyak orang.', x: '{M} panik dan bersembunyi di bawah meja. Videonya juga ditonton banyak orang.' },
];
export function mulaiSehari(s) { const p = q => { const l = INSIDEN.map((x, i) => i).filter(i => INSIDEN[i].q === q); return pilih(s, l); }; s.ujian = { id: 'sehari', soal: [p('h'), p('g'), p('l')].sort(() => acak(s) - .5), hasil: [], masuk: 0 }; }
/* satu kejadian: yang bertugas menjawabnya sendiri. Kepala dapur untuk urusan goreng, penjaga lapak untuk sisanya */
export function insiden(s, i) { const u = s.ujian, x = INSIDEN[u.soal[i]], m = x.q === 'g' ? s.kelas.belajar : [...tugas(s)][(s.hari + i * 2) % 3], nilai = s.murid[m][x.q] + antara(s, -11, 11), bisa = !!u.masuk || nilai >= 63 - (s.flag.sehariKalah || 0) * 5, nm = MURID[m].nama; u.hasil.push(bisa && !u.masuk ? 1 : 0); return { bisa, m, q: x.q, t: x.t.replaceAll('{M}', nm), h: u.masuk ? `Kamu yang membereskannya. ${nm} menonton dari pinggir.` : (bisa ? x.y : x.x).replaceAll('{M}', nm) }; }
export function tutupSehari(s, L) {
  const u = s.ujian, n = u.hasil.reduce((a, b) => a + b, 0), lulus = !u.masuk && n >= 2 && L.untung > 0; s.ujian = null; L.sehari = { t: u.masuk ? 'Kamu masuk ke dapur. Semuanya beres, dan tidak ada yang belajar apa pun.' : `${n} dari 3 kejadian mereka bereskan sendiri.`, selesai: 1 };
  if (lulus) { s.lulus = true; s.flag.sehari = n; s.nb = jepit(s.nb + 6); L.sehari.tutup = { lulus: 1, t: 'Jam lima sore kamu menyeberang jalan. Korannya masih terbalik.\nDapurnya bersih, uangnya pas, dan tidak ada yang menanyakan ke mana kamu seharian. Yuni memperhatikan wajahmu. "Kakak mau menangis atau mau bangga?" Kamu minta waktu untuk memilih.' }; }
  else { s.flag.sehariKalah = min(4, (s.flag.sehariKalah || 0) + 1); s.flag.sehariLagi = s.hb + 3; s.nb = jepit(s.nb - 2); L.sehari.tutup = { lulus: 0, t: u.masuk ? 'Dari seberang jalan kamu bertahan sampai tidak bertahan lagi. Celemekmu sudah terpasang sebelum kakimu sampai.\n"Besok-besok Kakak saya ikat di kursi," kata Yuni. Tiga hari lagi dicoba ulang.' : `${L.untung > 0 ? 'Lapaknya tetap buka, tapi terlalu banyak yang lepas dari tangan mereka.' : 'Harinya rugi, dan semua orang menghitungnya diam-diam.'}\nMereka belum siap, dan mereka tahu. Tiga hari lagi dicoba ulang. Latih yang paling lemah, dan pilih kepala dapur yang pandai menggoreng.` }; }
}
export const setoran = s => s.b === 6 && s.lulus ? round(Object.keys(MURID).reduce((a, m) => a + pandai(s, m) * 2600, 0) / 1000) * 1000 : 0;

// ============================================================
//  BABAK 8
// ============================================================
export const DIM = ['gula', 'ragi', 'garam', 'diam', 'aroma'];
export const TAKAR = {
  gula: { nama: 'Gula', l: ['Sesendok', 'Dua sendok', 'Tiga sendok', 'Segenggam'], kr: 'kurang manis', lb: 'kemanisan' },
  ragi: { nama: 'Ragi', l: ['Seujung sendok', 'Setengah', 'Satu sendok', 'Satu setengah'], kr: 'kurang mengembang', lb: 'terlalu mengembang' },
  garam: { nama: 'Garam', l: ['Tanpa', 'Sejumput', 'Dua jumput', 'Seujung sendok'], kr: 'kurang gurih', lb: 'keasinan' },
  diam: { nama: 'Didiamkan', l: ['Setengah jam', 'Satu jam', 'Dua jam', 'Semalaman'], kr: 'kurang lama didiamkan', lb: 'kelamaan didiamkan' },
  aroma: { nama: 'Wangi', l: ['Kulit jeruk', 'Pala', 'Santan', 'Daun pandan'], kr: 'wanginya bukan ini', lb: 'wanginya bukan ini' },
};
export const LUPA = { gito: 'gula', lastri: 'diam', hendra: 'ragi' };
export const SAKSI = { nur: { id: 'lastri', dim: ['diam', 'gula'], wangi: 1 }, pos: { id: 'gito', dim: ['gula', 'garam'] }, kos: { id: 'hendra', dim: ['ragi', 'diam'] } };
export const PENGAKUAN = {
  gito: 'Pak Gito sudah dua tahun dilarang makan gula oleh dokter. "Sejak itu," kata Ibu, "semua yang dulu diingatnya lebih manis."',
  lastri: 'Bu Lastri dulu menunggu di depan pintu sejak adonannya masih tepung. "Orang yang menunggu," kata Ibu, "selalu merasa lebih lama."',
  hendra: 'Pak Hendra dulu anak kos yang makan sekali sehari. "Buat orang lapar," kata Ibu, "semua donat kelihatan lebih besar."',
};
const UCAP = {
  lastri: ['Bu Lastri menggigit, lalu menutup mata seperti sedang menguping.', 'Bu Lastri menghabiskannya dulu, baru berpendapat. Pendapatnya dua.', 'Bu Lastri memanggil tetangga sebelah sebagai saksi atas ingatannya.'],
  gito: ['Pak Gito mengunyah pelan sekali, seperti takut habis.', 'Pak Gito membelah donatnya, mengintip isinya, lalu menghela napas tahun sembilan puluhan.', 'Pak Gito bertanya dulu harganya. Gratis, Pak. Baru ia mengingat.'],
  hendra: ['Pak Hendra melonggarkan dasi. Katanya, dulu ia memakannya tanpa dasi.', 'Pak Hendra memejamkan mata dan menyebut nomor kamar kosnya dulu.', 'Pak Hendra mencatat rasanya di map cicilan.'],
};
/* saksi mencicipi percobaan hari ini dan menyebut yang paling terasa meleset dari dua takaran yang ia ingat. Hanya Bu Lastri yang ingat wanginya. Satu dari tiga saksi salah ingat satu takaran, selalu satu tingkat lebih banyak */
export function ingat(s, w) {
  const Q = SAKSI[w], T = s.tkr, beda = Q.dim.map(d => [d, min(3, T.benar[d] + (T.lupa === Q.id && LUPA[Q.id] === d ? 1 : 0)) - T.coba[d]]).sort((a, b) => abs(b[1]) - abs(a[1]) || acak(s) - .5), kata = (beda[0][1] ? beda.slice(0, 1) : beda).map(([d, x]) => [d, Math.sign(x)]), wangi = Q.wangi ? T.coba.aroma === T.benar.aroma : null;
  const c = { h: s.hari, w, id: Q.id, coba: { ...T.coba }, kata, wangi }; T.catat.unshift(c); T.catat.length = min(T.catat.length, 24); c.t = UCAP[Q.id][(s.hari + T.catat.length) % 3]; T.tamu = null; return c;
}
export const kalimat = c => { const o = c.kata.map(([d, x]) => [d, x === 0 ? `${TAKAR[d].nama}nya pas` : x > 0 ? TAKAR[d].kr : TAKAR[d].lb].concat(x)); if (c.wangi !== null) o.push(['aroma', c.wangi ? 'wanginya benar' : 'wanginya bukan ini', c.wangi ? 0 : 1]); return o; };
/* apa saja yang pernah dikatakan tentang satu takaran, untuk buku catatan */
export const petunjukDim = (s, d) => { const o = []; for (const c of [...s.tkr.catat].reverse()) { const nm = { lastri: 'Bu Lastri', gito: 'Pak Gito', hendra: 'Pak Hendra' }[c.id]; if (d === 'aroma') { if (c.wangi === null) continue; const i = o.findIndex(q => q.v === c.coba.aroma); if (i < 0) o.push({ v: c.coba.aroma, x: c.wangi ? 0 : 1, nm }); continue; } const k = c.kata.find(q => q[0] === d); if (k && !o.some(q => q.v === c.coba[d] && q.nm === nm)) o.push({ v: c.coba[d], x: k[1], nm }); } return o; };
export const bisaIbu = s => s.tkr.tenaga >= 28;
export function tanganIbu(s) { const T = s.tkr, l = DIM.filter(d => T.lihat[d] === undefined), n = s.alat.kacamata ? 2 : 1, o = []; for (let i = 0; i < n && l.length; i++) { const d = l.splice(acak(s) * l.length | 0, 1)[0]; T.lihat[d] = T.benar[d]; o.push(d); } return o; }
export function tutupIbu(s, j) { const T = s.tkr; T.tenaga = jepit(T.tenaga + (j.r.peran === 'ibu' ? -20 : 6) + (s.alat.kursiibu ? 4 : 0) - j.dibuat * .13); T.tamu = j.r.kunjung === null || j.r.kunjung === undefined ? null : I.tempatAda(s)[j.r.kunjung]; }
export const cocok = s => DIM.filter(d => s.tkr.coba[d] === s.tkr.benar[d]).length;
// ---------- ujian: Ibu mencicipi ----------
export function nilaiCicip(s, G) {
  const T = s.tkr, n = cocok(s), salah = DIM.filter(d => T.coba[d] !== T.benar[d]), rapi = G === 'sempurna' || G === 'bagus'; T.akhir = { n, G }; if (n >= 4 && rapi) { s.lulus = true; s.flag.cicip = n; return { lulus: 1, n, salah }; }
  s.flag.cicipLagi = s.hb + 3; const d = salah.find(q => T.lihat[q] === undefined) || salah[0]; if (d) T.lihat[d] = T.benar[d]; return { lulus: 0, n, salah, d, t: !rapi && n >= 4 ? `Takarannya benar, tapi gorengannya ${G === 'gosong' ? 'gosong' : 'pucat'}. Ibu tetap menghabiskannya. "Kamu buru-buru," katanya. "Donat ini tidak suka buru-buru."\nTiga hari lagi kamu mencoba lagi.` : `Ibu mengunyah, lalu tersenyum terlalu cepat. "Enak," katanya. Kamu hafal nada itu. Itu nada untuk gambar jelek yang ditempel di kulkas.\n"${TAKAR[d].nama}nya dulu ${TAKAR[d].l[T.benar[d]].toLowerCase()}," kata Ibu, setelah lama. Baru yang itu yang ia ingat. Tiga hari lagi kamu mencoba lagi.` };
}
// ---------- kapan ujian ----------
export const nantiUjian = s => ({ 5: 'aduLagi', 6: 'sehariLagi', 7: 'cicipLagi' })[s.b];
export const waktunya = s => musim2(s) && !s.lulus && s.hb >= (s.flag[nantiUjian(s)] || BABAK[s.b].ujian);
export function cekUjian(s) { if (!waktunya(s)) return null; if (s.b === 5) { s.flag.aduLagi = 0; mulaiAdu(s); return 'adu'; } if (s.b === 7) { if (s.tkr.tenaga < 30) { s.flag.cicipLagi = s.hb + 1; return 'tunggu'; } s.flag.cicipLagi = 0; return 'cicip'; } return null; }

// ============================================================
//  PEMBUKA, YANG BARU, PENUTUP
// ============================================================
export const PEMBUKA = {
  raja: ['Di lima kota namamu dibaca dengan benar. Di kota tempat kamu lahir, ada antrean panjang di depan kios yang bukan milikmu.', 'Papannya ungu. DONAT TENGAH, BY KOLOSAL. Donat di etalasenya persis donatmu: warnanya, kilapnya, bahkan miringnya.', '"Di luar negeri kami kalah," kata pengganti Vera. Namanya Bram. "Jadi kami pindah ke rumahmu."\nKamu menyerahkan kantor kepada Yuni, membuka dompetmu sendiri, dan menggulung lengan baju. Yang ini tidak bisa diurus dari jauh.'],
  dijual: ['Dua ratus gerai ungu memakai nama {U}. Tanda tanganmu yang membuatnya sah.', 'Suatu sore Arul mengantarkan satu, masih hangat. "Kak, ini donat Kakak, tapi bohong."\nKamu menggigitnya. Ia benar.', 'Uang koper itu sudah jadi rumah dan dapur Ibu. Yang tersisa di lacimu hanya tabungan kecil dan salinan kontrak: nama, resep, dan bolongnya sudah dijual.\nTidak ada satu pasal pun tentang tangan. Kamu mulai lagi dari nol, dan kali ini lawannya namamu sendiri.'],
  pulang: ['Dua puluh empat donat, satu nampan, tanpa cicilan. Hidupmu tenang selama empat bulan.', 'Lalu Pak Gito datang membawa boks ungu. "Di pasar ada yang jual donatmu. Harganya bisa ditawar." Wajahnya bukan wajah orang yang menang.', 'Vera pernah bilang Kolosal akan membuat versinya sendiri. Penggantinya, Bram, menepatinya, tidak jauh dari gangmu.\nIbu melepas celemek dan mengulurkannya. "Satu nampan tidak cukup," katanya.'],
  hampa: ['Kiosmu ratusan, dan pagi itu kamu kalah dalam survei. Pertanyaannya, "Donat {U} mana yang paling enak?" Jawaban terbanyak, yang palsu.', 'Yang palsu buatan Kolosal. Mereka meniru donatmu yang lama, yang dulu digoreng di lapak, bukan yang keluar dari mesinmu sekarang.', 'Orang baru mereka, Bram, mengirim bunga. Kartunya, "Terima kasih sudah berhenti membuatnya."\nHari itu kamu mematikan semua mesin, menitipkan kantor kepada Yuni, dan pulang untuk belajar membuat donatmu sendiri.'],
};
export const BARU = {
  5: ['Tiap pagi Kolosal menyerang satu dari tiga tempat. Mereka suka mendatangi tempat yang kemarin paling laris, dan meniru donat yang terlalu sering laku.', 'Jaga satu tempat, lalu pilih cara melawannya. Obral dilawan paket, keramaian dilawan sapaan, tiruan dilawan dapur terbuka.', 'Pelanggan setia menentukan ramainya jalan. Donat yang ditiru kehilangan peminat, jadi jangan bergantung pada satu resep.'],
  6: ['Kamu tidak lagi menebak jumlah. Murid yang mengusulkan, dan masing-masing salah dengan caranya sendiri.', 'Koreksimu terbatas. Yang dikoreksi untung hari ini, yang dibiarkan salah belajar lebih banyak.', 'Tiap hari satu murid belajar di dapur bersamamu. Hari ke-10 mereka berjualan sehari penuh tanpa kamu.'],
  7: ['Resep pertama Ibu punya lima takaran, dan tidak ada yang ditulis. Bawa percobaanmu ke satu warung, lalu dengarkan pelanggan lamanya.', 'Tiap saksi hanya ingat dua takaran, dan menyebut yang paling meleset. Satu dari tiga saksi salah ingat, jadi bandingkan cerita mereka.', 'Ibu masih hafal lewat tangannya. Kalau Ibu yang menggoreng, kamu bisa mengintip satu takaran, tapi tenaganya berkurang. Hari ke-12 Ibu mencicipi.'],
};
export const gemaMusim = s => { const f = s.flag, g = []; if (f.sendiriNama) g.push('Empat lapak murid memakai empat nama yang berbeda. Semuanya masih mengirim foto nampan kosong tiap sore.'); else if (f.namaBersama) g.push(`Empat lapak murid memakai nama ${s.usaha || 'usahamu'}. Papannya kamu cat sendiri, dan keempatnya miring.`); if (f.veraMaaf) g.push('Vera membuka toko rotinya lagi. Di pintunya tertulis, "Tidak menerima koper."'); if (f.adu >= 5) g.push('Bram memasang foto adu cicip itu di kantornya. Di bawahnya tertulis, "Bangun lebih pagi."'); if (f.bramMurid) g.push('Bram mendaftar jadi murid angkatan kedua. Alat kecilnya ditinggal di loker.'); if (f.ibuLibur) g.push('Setiap Minggu Ibu libur. Setiap Minggu juga Ibu datang memeriksa.'); if (f.gitoResep) g.push('Pak Gito memegang satu salinan resep. Ia menawarnya, dan ia menang.'); if (f.harunCucu) g.push('Cucu Pak Harun menghafal jadwal goreng seperti jadwal kereta.'); return g.slice(0, 3); };
export const CERITA_BOLONG = ['"Kamu tahu kenapa bolong tengahnya?" tanya Ibu.\nKamu pernah menjawab pertanyaan itu di lima kota, dengan lima jawaban yang bagus. Malam ini kamu menggeleng.', '"Hari pertama kamu sekolah, kamu menangis di gerbang. Baju Ibu tidak mau kamu lepas. Malamnya Ibu bikin ini. Ibu lubangi tengahnya, supaya muat satu jarimu."', '"Besoknya kamu masuk kelas. Tangan yang satu pegang donat. Yang satu lagi," Ibu memperlihatkan tangannya sendiri, "akhirnya mau lepas."\n\nJadi bolongnya bukan yang hilang. Bolongnya tempat kamu berpegangan.'];
export const KERTAS = 'Kertas kosong yang dulu Ibu selipkan di kopermu masih ada, terlipat empat. Kamu meratakannya di meja.\nIbu mengambil pulpen, lalu memberikannya kepadamu. "Kamu yang tulis. Ibu yang bilang kurang apa."\n\nSetelah kering, kertas itu mau kamu taruh di mana?';
export const PILIH_KERTAS = [{ id: 'laci', l: 'Di laci Ibu, dan hanya di situ' }, { id: 'papan', l: 'Di papan menu, nomor satu, pakai nama Ibu' }, { id: 'kelas', l: 'Di Sekolah Donat, untuk semua murid' }];
export function kisahPenutup(s, id) {
  const u = s.usaha || 'usahamu'; return {
    laci: ['Laci itu masih macet di tempat yang sama. Ibu menunjukkan caranya, diangkat sedikit, lalu ditarik.', 'Di dalamnya ada foto lapak pertamamu, gambar donat berkaki, dan kuitansi seratus donat. Rupanya selama ini Ibu juga menyimpan catatan.', 'Donat itu tidak pernah dijual. Hanya dibuat setahun sekali, pada hari pertama sekolah. Anak-anak di gang menunggu di depan pintu, satu tangan masih memegang baju ibunya.'],
    papan: [`Baris pertama papan menu ${u} diganti. Donat Pertama Ibu. Tanpa keterangan, tanpa foto.`, 'Ibu memeriksa ejaannya tiga kali. Lalu berdiri di depan etalase cukup lama, pura-pura membaca yang lain.', 'Harganya sama dengan harga tahun pertama. Pak Gito menawar. Tidak ada yang tahu siapa yang akhirnya menang, karena dua-duanya terlihat bahagia.'],
    kelas: ['Hari pertama angkatan baru, kertas itu ditempel di papan tulis. Empat puluh orang menyalinnya, dan Ibu duduk di baris depan untuk memastikan tidak ada yang salah.', '"Gulanya jangan diganti," kata Ibu. "Yang lain boleh kamu tambah, asal kamu tahu buat siapa."', 'Bertahun-tahun kemudian orang tidak lagi tahu resep itu berasal dari mana. Yang mereka tahu, setiap kali ada anak yang takut melepas tangan ibunya, ada donat dengan bolong seukuran satu jari.'],
  }[id];
}
export const benarTeks = s => DIM.map(d => `${TAKAR[d].nama}: ${TAKAR[d].l[s.tkr.benar[d]].toLowerCase()}`);
// ---------- pemeriksaan simpanan ----------
const obj = x => !!x && typeof x === 'object' && !Array.isArray(x), ang = (x, a, b) => typeof x === 'number' && Number.isFinite(x) && x >= a && x <= b, punya = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
export function sahMusim(s, sahResep) {
  if (s.b < 5) return true; if (!punya(PEMBUKA, s.asal)) return false; const u = s.ujian;
  if (s.b === 5) { const K = s.kol; if (!obj(K) || !['setia', 'tiru', 'hitung', 'jual'].every(k => obj(K[k])) || !Array.isArray(K.catat) || !TIGA.every(k => ang(K.setia[k], 0, 100)) || !Object.keys(K.setia).every(k => TIGA.includes(k))) return false; if (![...Object.keys(K.tiru), ...Object.keys(K.hitung)].every(sahResep) || !K.catat.every(c => obj(c) && TIGA.includes(c.id) && punya(SERANG, c.jenis))) return false; if (K.kini && !(obj(K.kini) && TIGA.includes(K.kini.id) && punya(SERANG, K.kini.jenis) && sahResep(K.kini.k) && Array.isArray(K.kini.pt) && K.kini.pt.every(t => typeof t === 'string'))) return false; if (u && !(u.id === 'adu' && Array.isArray(u.kol) && u.kol.length > 0 && u.kol.every(sahResep))) return false; }
  if (s.b === 6) { const M = s.murid, C = s.kelas; if (!obj(M) || !Object.keys(MURID).every(m => obj(M[m]) && ['g', 'h', 'l'].every(q => ang(M[m][q], 0, 100))) || Object.keys(M).length !== 4) return false; if (!obj(C) || !punya(MURID, C.belajar) || !punya(ILMU, C.ilmu) || !Array.isArray(C.acak) || !ang(C.tetap, 0, 999) || (C.urut && !Array.isArray(C.urut))) return false; if (u && !(u.id === 'sehari' && Array.isArray(u.soal) && u.soal.length === 3 && u.soal.every(i => Number.isInteger(i) && i >= 0 && i < INSIDEN.length) && Array.isArray(u.hasil))) return false; }
  if (s.b === 7) { const T = s.tkr; const tk = o => obj(o) && DIM.every(d => Number.isInteger(o[d]) && ang(o[d], 0, 3)); if (!obj(T) || !tk(T.benar) || !tk(T.coba) || !punya(LUPA, T.lupa) || !ang(T.tenaga, 0, 100) || !obj(T.lihat) || !Object.keys(T.lihat).every(d => DIM.includes(d) && ang(T.lihat[d], 0, 3)) || !Array.isArray(T.catat) || !T.catat.every(c => obj(c) && punya(LUPA, c.id) && tk(c.coba) && Array.isArray(c.kata) && c.kata.every(q => Array.isArray(q) && DIM.includes(q[0]) && ang(q[1], -1, 1))) || (T.tamu && !punya(SAKSI, T.tamu)) || u) return false; }
  return true;
}
