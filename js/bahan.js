// ============================================================
//  BOLONG TENGAH — BAHAN & RESEP
//  Sumbu rasa: m manis, g gurih, k legit, u unik, a akrab. hrg = biaya per donat (rupiah, ukuran babak 1).
// ============================================================
export const ADONAN = {
  klasik:  { nama: 'Klasik', b: 1, hrg: 700, r: { m: 1, a: 3 }, warna: '#cd7a2a', ket: 'Tepung, telur, sabar.' },
  kentang: { nama: 'Kentang', b: 2, hrg: 900, r: { k: 1, g: 1, a: 2 }, warna: '#d99440', ket: 'Empuknya bertahan sampai siang.' },
  cokelat: { nama: 'Cokelat', b: 2, hrg: 1000, r: { m: 1, k: 2 }, warna: '#6a3419', ket: 'Pekat dari dalam.' },
  ubi:     { nama: 'Ubi Ungu', b: 3, hrg: 1000, r: { m: 1, u: 2, a: 1 }, warna: '#8b52b4', ket: 'Ungunya asli, bukan pewarna.' },
  pandan:  { nama: 'Pandan', b: 4, hrg: 1000, r: { u: 1, a: 2, k: 1 }, warna: '#84a045', ket: 'Wanginya sampai ke gang sebelah.' },
  mochi:   { nama: 'Mochi', b: 5, hrg: 1500, r: { u: 3, k: 1 }, warna: '#edc48c', ket: 'Digigit, melawan sedikit.' },
};
export const GLASIR = {
  mentega:  { nama: 'Mentega', b: 1, hrg: 150, r: { g: 1, a: 2 }, warna: '#f7c640', ket: 'Lapisan paling jujur.' },
  cokelat:  { nama: 'Cokelat', b: 2, hrg: 450, r: { m: 2, k: 2, a: 1 }, warna: '#4a2110', ket: 'Mengilap. Tidak pernah sepi.' },
  stroberi: { nama: 'Stroberi', b: 2, hrg: 450, r: { m: 2, a: 1, u: 1 }, warna: '#f4708f', ket: 'Anak kecil menunjuknya dulu.' },
  vla:      { nama: 'Vla Vanila', b: 3, hrg: 500, r: { m: 1, k: 3 }, warna: '#ffe08a', isi: 1, ket: 'Lubangnya diisi. Akhirnya.' },
  matcha:   { nama: 'Matcha', b: 3, hrg: 900, r: { u: 3, k: 1 }, warna: '#86a548', ket: 'Pahit yang sengaja.' },
  tiramisu: { nama: 'Tiramisu', b: 3, hrg: 950, r: { k: 3, u: 1 }, warna: '#efdcc0', ket: 'Kopi, krim, bubuk kakao.' },
  kinca:    { nama: 'Kinca', b: 4, hrg: 400, r: { m: 2, a: 2, k: 1 }, warna: '#a24f14', ket: 'Gula merah cair, lengketnya serius.' },
  durian:   { nama: 'Durian', b: 5, hrg: 1300, r: { k: 3, u: 3 }, warna: '#f3d877', isi: 1, ket: 'Ada yang mendekat, ada yang pindah kursi.' },
};
export const TABUR = {
  polos:   { nama: 'Tanpa Taburan', b: 1, hrg: 0, r: {}, warna: '#fff', ket: 'Percaya diri.' },
  gula:    { nama: 'Gula Halus', b: 1, hrg: 80, r: { m: 1, a: 2 }, warna: '#ffffff', ket: 'Bukti di baju siapa yang makan.' },
  meses:   { nama: 'Meses', b: 1, hrg: 250, r: { m: 1, a: 2, k: 1 }, warna: '#3a1a0c', ket: 'Selalu ada yang jatuh.' },
  keju:    { nama: 'Keju Parut', b: 2, hrg: 450, r: { g: 2, a: 1, k: 1 }, warna: '#ffc93a', ket: 'Diparut dengan rasa sayang.' },
  kacang:  { nama: 'Kacang', b: 2, hrg: 300, r: { g: 1, a: 1, k: 1 }, warna: '#c98a45', ket: 'Renyah, dan tahu diri.' },
  pelangi: { nama: 'Meses Pelangi', b: 2, hrg: 250, r: { m: 1, u: 1 }, warna: '#ff5d8f', ket: 'Rasanya sama. Matanya yang beda.' },
  biskuit: { nama: 'Remah Biskuit', b: 3, hrg: 350, r: { k: 1, u: 1, m: 1 }, warna: '#3b2a26', ket: 'Biskuit yang sudah pasrah.' },
  kelapa:  { nama: 'Kelapa Parut', b: 4, hrg: 200, r: { g: 1, a: 2, u: 1 }, warna: '#fffaf0', ket: 'Segar kalau pagi. Kalau sore, berdoa.' },
  rendang: { nama: 'Rendang Suwir', b: 5, hrg: 1100, r: { g: 3, u: 3 }, warna: '#5a2a14', ket: 'Ya, di atas donat.' },
  matah:   { nama: 'Sambal Matah', b: 5, hrg: 500, r: { g: 2, u: 3 }, warna: '#d9382c', ket: 'Pedas di benua yang tepat.' },
};
export const KAMPUNG = { pandan: 1, ubi: 1, kinca: 1, durian: 1, kelapa: 1, rendang: 1, matah: 1 }; // bahan yang membawa rasa rumah

// resep rahasia: [adonan, glasir, tabur, nama, cerita, petunjuk]
export const RAHASIA = [
  ['klasik', 'mentega', 'polos', 'Donat Tanggal Tua', 'Isinya angin. Dimakan pelan-pelan supaya tidak cepat ingat gajian.', 'Tidak ada apa-apa di atasnya. Seperti dompet di tanggal tertentu.'],
  ['klasik', 'mentega', 'keju', 'Donat Lebaran Dulu', 'Rasanya seperti kaleng biskuit di rumah nenek yang ternyata benar berisi kue.', 'Yang paling tua, yang paling kuning, dan parutan kuning.'],
  ['klasik', 'stroberi', 'gula', 'Donat Mertua', 'Manisnya pas. Tetap dikomentari.', 'Merah muda, lalu diberi bedak supaya sopan.'],
  ['cokelat', 'cokelat', 'polos', 'Donat Mantan', 'Manis di awal. Sisanya kamu tahu sendiri.', 'Gelap di dalam, gelap di luar, tidak ada penghiburan.'],
  ['kentang', 'mentega', 'kacang', 'Donat Pos Ronda', 'Dua gigitan, melek sampai jam empat.', 'Teman begadang: umbi, lemak, dan yang suka dibawa ke pos.'],
  ['klasik', 'stroberi', 'pelangi', 'Donat Ulang Tahun Orang Lain', 'Meriah, dan bukan kamu yang bayar.', 'Pesta anak-anak di atas adonan paling biasa.'],
  ['kentang', 'cokelat', 'keju', 'Donat Hujan Sore', 'Dimakan sambil bilang, "Reda dikit lagi." Padahal tidak.', 'Umbi yang empuk, si hitam mengilap, dan si kuning parut.'],
  ['klasik', 'cokelat', 'kacang', 'Donat Cemburu Martabak', 'Ia melihat martabak dapat semua perhatian, lalu berlatih.', 'Taburan andalan jajanan malam yang lebar itu.'],
  ['cokelat', 'mentega', 'meses', 'Donat Skripsi', 'Direvisi enam kali. Yang ketujuh malah kembali ke yang pertama.', 'Cokelat ditambah cokelat, dilapisi yang paling jujur.'],
  ['kentang', 'tiramisu', 'biskuit', 'Donat Rapat Senin', 'Membantu Anda tetap mengangguk sampai slide ke-40.', 'Kopi, krim, dan remah. Alasnya umbi.'],
  ['ubi', 'matcha', 'polos', 'Donat Diet Besok', 'Dietnya tetap jalan. Besok.', 'Ungu dan hijau. Sudah merasa sehat, jangan ditambah.'],
  ['ubi', 'vla', 'biskuit', 'Donat Cicilan Lunas', 'Dimakan dengan mata terpejam dan napas panjang.', 'Yang ungu akhirnya penuh lubangnya, lalu ditaburi puing.'],
  ['cokelat', 'tiramisu', 'keju', 'Donat Sultan', 'Mahal tanpa alasan yang jelas. Justru itu alasannya.', 'Semua yang mahal, ditumpuk.'],
  ['pandan', 'kinca', 'kelapa', 'Donat Klepon Dewasa', 'Klepon yang merantau, lalu pulang dengan lubang.', 'Hijau, gula merah, putih parut. Kamu sudah tahu.'],
  ['ubi', 'kinca', 'kacang', 'Donat Kampung Halaman', 'Satu gigitan, langsung ingin menelepon rumah.', 'Umbi ungu, gula aren, dan hasil kebun yang digoreng.'],
  ['pandan', 'vla', 'pelangi', 'Donat Hajatan Tetangga', 'Musiknya sampai jam dua belas. Donatnya habis jam sembilan.', 'Wangi, penuh, dan ramai warna.'],
  ['kentang', 'mentega', 'rendang', 'Donat Perantau', 'Koper boleh dua puluh kilo. Rindunya tidak ditimbang.', 'Umbi, lemak, dan daging yang dimasak berjam-jam.'],
  ['pandan', 'mentega', 'matah', 'Donat Senja Pulau', 'Pedasnya datang bersama matahari yang turun.', 'Hijau wangi, lapisan jujur, dan irisan yang pedas.'],
  ['mochi', 'durian', 'kelapa', 'Donat Durian Runtuh', 'Rezeki yang datang dari atas. Hati-hati kepala.', 'Yang kenyal bertemu raja buah, lalu parutan putih.'],
  ['mochi', 'stroberi', 'gula', 'Donat Cinta Pertama', 'Dilihat dari jauh saja sudah senang.', 'Kenyal, merah muda, dan sedikit bedak.'],
].map(([a, g, t, nama, cerita, petunjuk], i) => ({ i, k: `${a}.${g}.${t}`, a, g, t, nama, cerita, petunjuk }));
export const cariRahasia = k => RAHASIA.find(r => r.k === k);
export const kunci = (a, g, t) => `${a}.${g}.${t}`, urai = k => { const [a, g, t] = String(k).split('.'); return { a, g, t }; };
export const sahResep = k => { const { a, g, t } = urai(k); return !!(ADONAN[a] && GLASIR[g] && TABUR[t]) && String(k).split('.').length === 3; };
const NAMA_G = { mentega: '', cokelat: 'Cokelat', stroberi: 'Stroberi', vla: 'Vla', matcha: 'Matcha', tiramisu: 'Tiramisu', kinca: 'Kinca', durian: 'Durian' }, NAMA_T = { polos: 'Polos', gula: 'Gula Halus', meses: 'Meses', keju: 'Keju', kacang: 'Kacang', pelangi: 'Pelangi', biskuit: 'Remah', kelapa: 'Kelapa', rendang: 'Rendang', matah: 'Matah' };
export const namaBawaan = k => { const { a, g, t } = urai(k); return ['Donat', a === 'klasik' || a === g ? '' : ADONAN[a].nama, NAMA_G[g], NAMA_T[t]].filter(Boolean).join(' '); };
// gabungan yang saling bermusuhan. Hasilnya gagal total.
export function musuh(k) {
  if (cariRahasia(k)) return ''; const { a, g, t } = urai(k);
  if ((t === 'rendang' || t === 'matah') && ['stroberi', 'vla', 'matcha', 'tiramisu', 'cokelat', 'durian'].includes(g)) return `${TABUR[t].nama} dan ${GLASIR[g].nama} tidak saling menyapa.`;
  if ((t === 'rendang' || t === 'matah') && a === 'cokelat') return `Adonan cokelat menolak ${TABUR[t].nama.toLowerCase()}.`;
  if (g === 'matcha' && t === 'keju') return 'Matcha dan keju saling menyalahkan di lidah.';
  if (g === 'durian' && (t === 'keju' || t === 'pelangi' || t === 'biskuit')) return 'Baunya menang. Yang lain mengundurkan diri.';
  if (g === 'durian' && a === 'cokelat') return 'Cokelat dan durian berebut mikrofon.';
  if (g === 'kinca' && (t === 'pelangi' || t === 'meses')) return 'Terlalu manis. Gigi Ibu ikut ngilu.';
  if (g === 'tiramisu' && t === 'pelangi') return 'Kopi serius diberi topi ulang tahun.';
  if (a === 'ubi' && g === 'stroberi') return 'Warnanya bertengkar, rasanya ikut.';
  if (a === 'pandan' && g === 'tiramisu') return 'Pandan dan kopi sama-sama ingin jadi yang tercium.';
  return '';
}
export function rasa(k) { const { a, g, t } = urai(k), r = { m: 0, g: 0, k: 0, u: 0, a: 0 }; for (const s of [ADONAN[a], GLASIR[g], TABUR[t]]) for (const x in s.r) r[x] += s.r[x]; return r; }
export const biayaDasar = k => { const { a, g, t } = urai(k); return ADONAN[a].hrg + GLASIR[g].hrg + TABUR[t].hrg; };
