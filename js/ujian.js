// ============================================================
//  BOLONG TENGAH — LIMA UJIAN & EMPAT AKHIR
// ============================================================
import * as I from './inti.js'; import { BABAK, TEMPAT, AKHIR } from './data.js'; import { urai } from './bahan.js';
const { jepit, acak, pilih } = I;

// ---------- 1. seratus donat ----------
export const HAJATAN = {
  kabar: 'Bu Haji Salamah memesan seratus donat untuk hajatan anaknya. Diambil subuh, sehari setelah besok. Seratus. Biasanya kamu membuat dua puluhan.',
  t: 'Jam sebelas malam. Seratus donat harus jadi sebelum subuh, dan wajanmu hanya muat enam sekali goreng.\nIbu sudah memakai celemek tanpa ditanya.',
  p: [{ id: 'sendiri', l: 'Kerjakan sendiri', ket: 'Empat putaran, makin lama makin cepat', n: 4, laju: [1.05, 1.25, 1.45, 1.65], h: 'Ibu melepas celemeknya, lalu duduk di kursi yang jaraknya dua langkah dari wajan. Hanya berjaga-jaga.' },
    { id: 'ibu', l: 'Terima bantuan Ibu dan Bu Lastri', ket: 'Empat putaran, lebih tenang. Upah Rp25.000', u: -25000, n: 4, laju: [.95, 1.05, 1.18, 1.3], h: 'Bu Lastri menguleni, Ibu memimpin. Kamu jadi karyawan di dapurmu sendiri.', f: 'hajatanIbu' },
    { id: 'wajan', l: 'Pinjam wajan besar masjid', ket: 'Tiga putaran besar, apinya galak. Isi kotak amal Rp15.000', u: -15000, n: 3, laju: [1.35, 1.5, 1.65], h: 'Wajannya sebesar meja. Apinya terdengar seperti punya pendapat.' }],
};
export const isiHajatan = (hasil, n) => Math.round({ sempurna: 1, bagus: .9, pucat: .64, gosong: .4 }[hasil] * 100 / n);
export function nilaiHajatan(s, jumlah) {
  const harga = 2500, bahan = 100 * I.biaya(s, s.buku[0].k); if (jumlah >= 84) { const u = 100 * harga - bahan; s.uang += u; s.nb = jepit(s.nb + 5); s.lulus = true; s.flag.hajatan = 2; return { lulus: 1, u, t: `${jumlah} donat bagus dari seratus. Sisanya kamu ganti sebelum ada yang sempat menghitung.\nBu Haji mencicipi satu, lalu menyebut namamu di pengeras suara. Salah sebut, tapi semua orang tahu maksudnya.` }; }
  if (jumlah >= 66) { const u = 100 * harga * .75 - bahan; s.uang += u; s.nb = jepit(s.nb - 1); s.lulus = true; s.flag.hajatan = 1; return { lulus: 1, u, t: `Hanya ${jumlah} yang pantas. Sisanya kamu susun di lapisan paling bawah, dan Bu Haji menemukannya dalam sepuluh detik.\nIa membayar sebagian. "Lain kali yang jujur di atas," katanya. Pelajaran itu tidak ada diskonnya.` }; }
  const u = 100 * harga * .4 - bahan; s.uang += u; s.nb = jepit(s.nb - 5); return { lulus: 0, u, t: `Hanya ${jumlah} donat yang bisa dimakan. Tamu hajatan akhirnya disuguhi biskuit kaleng.\nTiga hari lagi ada syukuran di rumah sebelahnya. Bu Haji masih mau memberi kesempatan, dengan wajah yang tidak menjanjikan apa-apa.` };
}
// ---------- 2. perang harga ----------
export const RENCANA_DIMAS = {
  obral: { t: ['Dimas memasang spanduk baru: SEMUA SETENGAH HARGA.', 'Dimas memborong tepung murah kemarin sore. Banyak sekali.'], h: 'Dimas mengobral habis-habisan.' },
  serbu: { t: ['Dimas menyewa pengeras suara dan badut. Badutnya sudah pemanasan.', 'Teman-teman Dimas membagikan brosur sejak subuh.'], h: 'Dimas membuat keramaian sejak pagi.' },
  capek: { t: ['Mata Dimas merah. Minyak di wajannya warna kopi.', 'Kata tukang parkir, Dimas sudah tiga malam tidak tidur.'], h: 'Donat Dimas hari ini keras dan berminyak.' },
};
export const JURUS = {
  turun: { nama: 'Ikut turunkan harga', ket: 'Hargamu turun seperempat hari ini', kena: { obral: 5, serbu: 1, capek: -1 }, h: 'Pembeli senang. Dompetmu menahan napas.' },
  paket: { nama: 'Paket beli lima', ket: 'Rp45.000 untuk kotak dan pita', u: -45000, kena: { obral: 11, serbu: 2, capek: 3 }, h: 'Orang menghitung, lalu menyadari paketmu lebih masuk akal daripada setengah harga.' },
  rasa: { nama: 'Bertahan pada rasa', ket: 'Berhasil kalau donatmu memang lebih enak', kena: { obral: 0, serbu: -4, capek: 12 }, h: 'Kamu tidak berteriak. Kamu membiarkan orang menggigit dan membandingkan.' },
  cicip: { nama: 'Cicip gratis dan sapa pelanggan', ket: 'Rp35.000 untuk donat cicipan', u: -35000, kena: { obral: 1, serbu: 11, capek: 4 }, h: 'Kamu hafal nama anak-anak mereka. Badut tidak hafal.' },
};
export function mulaiPerang(s) { s.ujian = { id: 'perang', ke: 1, setia: 46, lama: 5, jurus: null, pakai: {}, dimas: null }; siapDimas(s); }
export function siapDimas(s) { const u = s.ujian, k = Object.keys(RENCANA_DIMAS); let q = u.ke === 1 ? 'obral' : pilih(s, k); if (q === u.dimas && acak(s) < .6) q = pilih(s, k); u.dimas = q; u.tanda = pilih(s, RENCANA_DIMAS[q].t); u.jurus = null; }
export function hitungPerang(s, L, semua) { const u = s.ujian, J = JURUS[u.jurus] || JURUS.rasa; let d = J.kena[u.dimas] - 7; if (u.jurus === 'rasa') d += (s.rs - 55) / 6; if (u.pakai[u.jurus] > 1) d -= (u.pakai[u.jurus] - 1) * 2.5; d += jepit((L.laku / Math.max(1, semua) - .85) * 12, -5, 6); d += L.goreng === 'sempurna' ? 2 : L.goreng === 'gosong' ? -5 : 0; d = Math.round(d); u.setia = jepit(u.setia + d); u.akhirD = d; u.lalu = u.dimas; const r = { d, setia: u.setia, t: `${RENCANA_DIMAS[u.dimas].h} ${J.h}` }; u.ke++; if (u.ke > u.lama) r.selesai = u.setia >= 50 ? 'menang' : 'kalah'; else siapDimas(s); return r; }
export function tutupPerang(s, h) { if (h === 'menang') { s.lulus = true; s.flag.menangHarga = 1; s.nb = jepit(s.nb + 5); const h2 = 380000; s.uang += h2; s.ujian = null; return { lulus: 1, u: h2, t: 'Hari kelima, gerobak kuning itu tutup lebih awal. Dimas menyeberang jalan dan membeli satu donatmu.\n"Berapa?" Kamu sebut harga penuh. Ia membayar penuh. Pelangganmu yang melihatnya memesan untuk arisan, sekotak besar, tanpa menawar.' }; } s.flag.perangUlang = (s.flag.perangUlang || 0) + 1; s.ujian = { id: 'perang', ke: 1, setia: Math.min(62, 44 + s.flag.perangUlang * 4), lama: 3, jurus: null, pakai: {}, dimas: null }; siapDimas(s); s.nb = jepit(s.nb - 3); return { lulus: 0, u: 0, t: 'Pelangganmu berdiri di seberang jalan, menghindari matamu. Dimas menang, dan ia terlihat terlalu lelah untuk merayakannya.\nPerang ini belum berakhir. Tiga hari lagi.' }; }
// ---------- 3. bintang satu yang benar ----------
export const DOSA = {
  basi: { t: '"Saya beli pagi, dan donatnya sudah punya pengalaman kemarin. Saya tahu, karena kemarin saya juga beli."', akar: 'Donat kemarin yang kamu jual diam-diam.', obat: 'sisa' },
  gosong: { t: '"Bawahnya hitam. Saya kira itu cokelat. Ternyata itu kesempatan kedua yang tidak diambil."', akar: 'Beberapa kali kamu menjual yang gosong.', obat: 'goreng' },
  bahan: { t: '"Dulu ada rasa menteganya. Sekarang rasanya seperti kenangan tentang mentega."', akar: 'Bahan yang kamu hemat pelan-pelan.', obat: 'bahan' },
  rambut: { t: '"Ada rambut. Panjang, hitam, dan sepertinya sudah lama bekerja di sana."', akar: 'Rambut yang waktu itu kamu diamkan.', obat: 'bersih' },
  lelah: { t: '"Pelayannya tidak menatap saya sekali pun. Donatnya diletakkan seperti orang meletakkan beban."', akar: 'Yuni dan Fajar yang terlalu lelah.', obat: 'orang' },
};
export const OBAT = { sisa: 'Tulis jam goreng di setiap boks', goreng: 'Tutup satu wajan, goreng lebih sedikit dan lebih teliti', bahan: 'Kembalikan bahan yang lama', bersih: 'Tutup sehari, bersihkan semuanya, tutup kepala wajib', orang: 'Tambah hari libur untuk karyawan' };
export function mulaiBintang(s) { const f = s.flag, d = s.basi >= 6 ? 'basi' : f.rambut ? 'rambut' : f.margarin || s.hematN >= 5 ? 'bahan' : s.gosong >= 3 ? 'gosong' : s.sm < 55 ? 'lelah' : s.basi > 0 ? 'basi' : pilih(s, ['lelah', 'gosong']); const lain = Object.keys(OBAT).filter(k => k !== DOSA[d].obat); const o = [DOSA[d].obat]; while (o.length < 3) { const x = pilih(s, lain); if (!o.includes(x)) o.push(x); } o.sort(() => acak(s) - .5); s.ujian = { id: 'bintang', langkah: 0, dosa: d, skor: 0, obat: o }; s.flag.sepi = s.hari + 4; s.nb = jepit(s.nb - 7); }
export const TANYA_BINTANG = [
  { t: s => `Nadia menulis ulasan. Satu bintang. Dibaca empat puluh ribu orang dalam semalam.\n${DOSA[s.ujian.dosa].t}\nBagian terburuknya: ia benar.`, p: () => [{ l: 'Akui di depan umum, sebut kesalahannya', skor: 3, n: 2, h: 'Kamu menulis tiga kalimat tanpa kata "namun". Kolom komentar terdiam, lalu pelan-pelan jadi ramah.' }, { l: 'Hubungi Nadia, minta ulasannya dihapus', skor: 0, n: -4, h: 'Ia menambahkan satu paragraf berjudul "Pemiliknya menghubungi saya".' }, { l: 'Diam sampai reda', skor: 1, n: -1.5, h: 'Reda memang. Seperti hujan yang meninggalkan bau.' }] },
  { t: () => 'Yuni menempelkan ulasan itu di pintu dapur. "Supaya kita baca tiap pagi."\nLalu ia bertanya, "Yang mana yang kita perbaiki dulu?"', p: s => s.ujian.obat.map(k => k === DOSA[s.ujian.dosa].obat ? { l: OBAT[k], skor: 3, r: 5, s: 5, u: -450000, h: `Tepat di akarnya. ${DOSA[s.ujian.dosa].akar} Mahal, dan semua orang merasa lebih ringan.` } : { l: OBAT[k], skor: 0, u: -450000, s: -2, h: 'Perubahan yang baik, untuk masalah yang lain. Fajar membaca ulang ulasan itu, lalu melihatmu.' }) },
  { t: () => 'Hari ketiga, Nadia masuk toko. Tanpa pemberitahuan, tanpa baret, dan semua orang tetap mengenalinya.\nIa duduk. "Satu saja. Kamu yang pilih."', donat: 1 },
];
export function nilaiPiring(s, k) { const x = I.tarik(k, 'penikmat', s), q = s.rs / 100; const v = x * .6 + q * .7; return v > 1.02 ? { skor: 3, h: 'Ia menggigit. Diam. Menggigit lagi, dan lupa mencatat.' } : v > .82 ? { skor: 2, h: 'Ia mengangguk dua kali. Pada Nadia, itu setara tepuk tangan.' } : { skor: 0, h: 'Ia menghabiskannya dengan sopan. Kesopanan itu yang menyakitkan.' }; }
export function tutupBintang(s) { const k = s.ujian.skor; if (k >= 5) { s.lulus = true; s.ujian = null; s.nb = jepit(s.nb + 8); s.flag.nadiaBaik = 1; s.flag.sepi = 0; s.flag.viral = s.hari + 3; return { lulus: 1, t: 'Ulasan baru terbit jam sembilan malam. Judulnya, "Yang jarang terjadi: seseorang mendengarkan."\nBintangnya empat. Yang satu lagi, tulis Nadia, "untuk alasan supaya aku kembali."' }; } s.ujian = null; s.flag.bintangLagi = s.hb + 3; s.nb = jepit(s.nb - 3); return { lulus: 0, t: 'Nadia menulis lanjutan. "Belum," judulnya. Hanya satu kata.\nTiga hari lagi ia akan mampir lagi. Kali ini kamu tahu apa yang harus dibereskan.' }; }
// ---------- 4. cabang yang menjual donat kemarin ----------
export function mulaiSelidik(s) {
  const n = s.cabNakal ?? 0, nm = ['Pusat', 'Stasiun', 'Kampus'], tb = nm.map((_, i) => [0, 1, 2].map(() => { const k = 18 + (acak(s) * 9 | 0), l = k - (acak(s) * 5 | 0); return [k, l, k - l]; }));
  // pelaku: sisa kemarin hilang, penjualan hari berikutnya melebihi kiriman
  const h = 1, sisa = 5 + (acak(s) * 3 | 0); tb[n][0] = [24, 24 - sisa, sisa]; const k1 = 20 + (acak(s) * 3 | 0), jual = k1 + sisa - 1; tb[n][h] = [k1, jual, 0]; tb[n][2] = [22, 22, 0];
  // umpan: cabang lain juga tampak aneh, tapi ada catatannya
  const u = (n + 1 + (acak(s) * 2 | 0)) % 3, w = 3 - n - u; tb[u][2] = [18, 23, 0]; tb[w][1] = [25, 14, 11];
  s.ujian = { id: 'selidik', langkah: 0, tb, n, u, w, tanya: [], sisaT: 2 };
}
export const TANYA_SELIDIK = {
  mobil: { l: 'Catatan mobil antar', h: (s, nm) => `Hari ketiga, lima krat dipindahkan dari Cabang ${nm[s.ujian.w]} ke Cabang ${nm[s.ujian.u]}. Ada tanda tangannya.` },
  cuaca: { l: 'Kabar jalan hari kedua', h: (s, nm) => `Hari kedua, jalan di depan Cabang ${nm[s.ujian.w]} ditutup karena pipa pecah. Wajar kalau sisanya banyak.` },
  sampah: { l: 'Isi tempat sampah malam', h: (s, nm) => `Dua cabang membuang donat sisa. Cabang ${nm[s.ujian.n]} tidak pernah membuang apa pun. Tempat sampahnya paling bersih, dan itu yang aneh.` },
  pelanggan: { l: 'Pelanggan paling pagi', h: () => 'Seorang pelanggan berkata, "Donatnya keras jam tujuh pagi. Sorenya malah empuk." Ia lupa cabang yang mana.' },
};
export const HUKUM = [{ l: 'Pecat kepala cabangnya hari ini', n: 1, c: -6, h: 'Selesai dalam lima menit. Dua kepala cabang lain mulai mengirim laporan yang terlalu sempurna.' }, { l: 'Tanya dulu kenapa', n: 2, c: 6, r: 3, f: { targetTurun: 1 }, h: 'Ia menunjukkan pesan darimu bulan lalu: "Jangan ada sisa. Tidak mau tahu caranya." Kamu membacanya dua kali. Targetnya kamu ubah malam itu juga.' }, { l: 'Rahasiakan, pindahkan ia ke gudang', n: -3, c: -3, f: { bohong: '+1' }, h: 'Rahasia itu bertahan empat hari. Di gudang, orang punya banyak waktu untuk bercerita.' }];
export function tuduh(s, i) { const u = s.ujian; if (i === u.n) { u.langkah = 1; return { benar: 1, t: 'Kamu datang jam enam pagi tanpa memberi tahu. Di dapurnya ada dua krat dengan tanggal kemarin, ditutup kain bersih.\nKepala cabangnya tidak membantah. Ia hanya terlihat sangat lelah.' }; } s.cab = s.cab.map((x, q) => jepit(x - (q === i ? 10 : 3))); s.nb = jepit(s.nb - 3); s.flag.selidikLagi = s.hb + 2; s.ujian = null; return { benar: 0, t: 'Kamu salah orang. Kepala cabang itu menangis, lalu menunjukkan semua struknya, rapi, berurutan.\nPermintaan maafmu diterima. Kepercayaannya menyusul, entah kapan. Dua hari lagi laporan baru masuk.' }; }
export function tutupSelidik(s) { s.ujian = null; s.lulus = true; s.nb = jepit(s.nb + 5); s.cabNakal = -1; }
// ---------- 5. koper ----------
export const nilaiTawaran = s => Math.round((3 + s.nb / 100 * 3 + s.rs / 100 * 2 + Math.min(3, Math.max(0, s.uang) / 4e8)) * 10) / 10; // miliar
export const KOPER = {
  datang: s => `Vera datang dengan koper dan dua orang yang tidak diperkenalkan. Koper itu dibuka. Isinya bukan uang, melainkan selembar kertas dengan satu angka.\nRp${String(nilaiTawaran(s)).replace('.', ',')} miliar, untuk nama, resep, dan bolongnya. "Dua hari," katanya. "Setelah itu kami membuat Bolong Tengah versi kami sendiri."`,
  ibu: s => s.flag.ibuDatang ? 'Ibu, yang sejak minggu lalu jadi kepala antrean, membaca angka itu lama sekali. Nolnya ia hitung dengan jari.\n"Kalau dijual, besok pagi kamu bangun jam berapa?"' : 'Kamu menelepon Ibu dan menyebut angkanya. Hening. Kamu mendengar suara wajan di seberang sana.\n"Kalau dijual," kata Ibu akhirnya, "besok pagi kamu bangun jam berapa?"',
  putus: 'Vera kembali. Koper yang sama, senyum yang sedikit berbeda. Kios masih gelap, dan adonan subuh sedang mengembang di bawah kain.\nIa meletakkan pulpen di atas meja. "Jadi?"',
  p: s => [{ id: 'jual', l: 'Tanda tangani. Jual semuanya' }, { id: 'terus', l: 'Tutup kopernya. Terus mendunia' }, { id: 'pulang', l: 'Tutup semua kios. Pulang' }],
};
export function tentukanAkhir(s, p) { if (p === 'jual') return 'dijual'; if (p === 'pulang') return 'pulang'; return s.rs >= 58 && s.jd >= 46 && s.nb >= 50 ? 'raja' : 'hampa'; }
export function kisahAkhir(s, a) {
  const f = s.flag, K = s.kota.map(k => TEMPAT[k].nama), D = s.buku[0] ? s.buku[0].nama : 'donatmu', o = [];
  if (a === 'raja') o.push(`Vera menutup kopernya, lalu, untuk pertama kalinya, tertawa. "Aku berharap kamu bilang begitu."`, `Setahun kemudian ada kios di ${K[0]}, ${K[1]}, dan ${K[2]}, lalu di dua belas kota lain. Di setiap pintunya tertulis cara membaca Bolong Tengah.`, s.jd >= 70 ? 'Di papan menu mana pun, baris pertama selalu rasa dari kampungmu. Tidak ada yang meminta gantinya.' : 'Orang datang dari jauh untuk donat yang masih dibalik dengan tangan.');
  if (a === 'dijual') o.push('Tanda tanganmu lebih kecil dari biasanya. Vera menyimpan pulpennya dan berkata pelan, "Aku juga dulu begitu."', 'Uangnya sungguhan. Rumah Ibu punya dapur baru yang luas, dan tidak ada yang bangun jam tiga untuk memakainya.', `Tiga bulan kemudian kamu membeli ${D} di bandara. Bungkusnya bagus. Kamu menghabiskannya, karena tidak tahu harus bagaimana lagi.`);
  if (a === 'pulang') o.push('Kios-kios ditutup satu per satu. Karyawannya dapat pesangon, resep, dan alamat rumahmu kalau-kalau mampir.', 'Subuh pertama di gang lama, kamu membuat dua puluh empat donat. Semua habis sebelum jam delapan. Pak Gito menawar.', 'Tidak ada cicilan, tidak ada kurs. Hanya nampan, uap, dan seseorang yang bertanya apakah ada yang gagal.');
  if (a === 'hampa') o.push('Kopernya kamu tolak, jadi semua ini masih milikmu: ratusan kios, mesin yang tidak pernah tidur, angka yang terus naik.', s.rs < 58 ? 'Suatu pagi kamu menggigit donatmu sendiri dan tidak bisa mengingat rasanya, padahal masih di mulut.' : 'Suatu pagi kamu membaca menu kiosmu sendiri, dan tidak menemukan satu pun rasa yang kamu kenal.', 'Antreannya tetap panjang. Kamu berdiri di ujungnya, dan tidak ada yang mengenalimu.');
  // gema keputusan
  const g = []; if (f.menuIbu) g.push('Menu "Donat Ibu" tetap ada, dan ejaannya tetap benar.'); if (f.donatFajar) g.push('Fajar kini kepala dapur. Ia tidak pernah terlambat lagi, kecuali sekali, dengan sengaja, untuk kenangan.'); else if ((f.fajar || 0) > 0) g.push('Fajar mengirim foto: toko kecilnya sendiri, buka jam sepuluh. "Jujur saja dari awal," tulisnya.'); if (f.dimasModal && s.pernah.dimasSukses) g.push('Cakwe Kilat punya empat cabang. Dimas selalu menyebut namamu saat diwawancara.'); else if (f.dimasDamai || f.dimasKerja) g.push('Dimas masih memakai jam pasirnya. Sekarang ia yang mengajari anak baru.'); if (f.yuniCabang || f.yuniHebat) g.push('Yuni memimpin semuanya, dengan daftar periksa yang kini sembilan halaman.'); if ((f.bohong || 0) >= 3) g.push('Beberapa kebohongan kecilmu ikut tumbuh. Kadang masih ada yang menanyakannya.'); if ((f.lastri || 0) >= 2) g.push('Bu Lastri menamai kucingnya dengan nama donatmu. Yang gagal.'); if (f.arul >= 2) g.push('Arul masuk SMP. Tugas karangannya berjudul "Bos Saya Penjual Donat".'); if (f.rantau) g.push('Meja berbahasa Indonesia di kios itu masih penuh tiap Jumat.');
  return { t: o, gema: g.slice(0, 3) };
}
// ---------- kapan ujian mulai ----------
export function cekUjian(s) { // dipanggil malam hari, sesudah cerita. Kembalikan id ujian yang harus dimainkan malam ini
  if (s.mode !== 'cerita' || s.lulus) return null; const b = BABAK[s.b];
  if (s.b === 0) return (s.hb === b.ujian || (s.flag.hajatanLagi && s.hb >= s.flag.hajatanLagi)) ? 'hajatan' : null;
  if (s.b === 2) { if (s.ujian) return 'bintang'; if (s.hb === b.ujian || (s.flag.bintangLagi && s.hb >= s.flag.bintangLagi)) { s.flag.bintangLagi = 0; mulaiBintang(s); return 'bintang'; } }
  if (s.b === 3 && !s.ujian && (s.hb === b.ujian || (s.flag.selidikLagi && s.hb >= s.flag.selidikLagi))) { s.flag.selidikLagi = 0; mulaiSelidik(s); return 'selidik'; } if (s.b === 3 && s.ujian) return 'selidik';
  if (s.b === 4 && s.hb >= b.ujian) return s.hb === b.ujian ? 'koper1' : s.hb === b.ujian + 1 ? 'koper2' : 'koper3';
  return null;
}
export { AKHIR, urai };
