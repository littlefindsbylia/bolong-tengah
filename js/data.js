// ============================================================
//  BOLONG TENGAH — ANGKA & TAUTAN
//  Semua penyetelan ada di sini. Cek keseimbangan dengan: node tools/sim.mjs
// ============================================================
export const VERSION = '1.1.0';
export const CONFIG = {
  gaId: 'G-QHSH2XJSGW',                                   // ID Google Analytics 4
  alamat: 'https://donat.littlefindsbylia.my.id/',
  laman: 'https://littlefindsbylia.my.id/?utm_source=bolong_tengah&utm_medium=game',
  youtube: 'https://www.youtube.com/@kostanggaltua',
  instagram: 'https://www.instagram.com/littlefindsbylia/',
  tiktok: 'https://www.tiktok.com/@littlefindsbyliaa',
  facebook: 'https://www.facebook.com/ceritapakrt',
  toko: 'https://lynk.id/kap29',
  traktir: 'https://trakteer.id/littlefindsbylia',         // tombol Trakteer di layar tamat dan Ikuti kami. Kosong = tidak tampil
};
export const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
// kali: isi satu satuan jual. laba: pengali harga wajar. tetap: biaya harian. target: uang untuk naik babak
export const BABAK = [
  { id: 'titip', nama: 'Titip Warung', ket: 'Satu nampan, tiga warung, dan kesabaran Ibu.', hari: 10, unit: 'donat', kali: 1, laba: 2.35, langkah: 500, tetap: 4000, cap: 24, target: 250000, untuk: 'sewa lapak', ujian: 9, uang0: 100000, slot: 3 },
  { id: 'lapak', nama: 'Lapak Pagi', ket: 'Kamu mendatangi pembeli. Hujan dan Dimas juga.', hari: 12, unit: 'donat', kali: 1, laba: 2.6, langkah: 500, tetap: 25000, cap: 60, target: 950000, untuk: 'uang muka toko', ujian: 8, slot: 2 },
  { id: 'toko', nama: 'Toko Sendiri', ket: 'Ada papan nama. Ada juga cicilan.', hari: 12, unit: 'boks', kali: 6, laba: 3.4, langkah: 3000, tetap: 380000, cap: 62, target: 5500000, untuk: 'membuka cabang', ujian: 9, slot: 3 },
  { id: 'cabang', nama: 'Tiga Cabang', ket: 'Namamu ada di tempat yang tidak sedang kamu lihat.', hari: 12, unit: 'krat', kali: 60, laba: 3.4, langkah: 30000, tetap: 4200000, cap: 66, target: 190000000, untuk: 'berangkat ke luar negeri', ujian: 9, slot: 3 },
  { id: 'dunia', nama: 'Mendunia', ket: 'Bahasanya berbeda. Laparnya sama.', hari: 14, unit: 'krat', kali: 60, laba: 6.2, langkah: 50000, tetap: 15000000, cap: 72, target: 0, untuk: '', ujian: 12, slot: 3 },
  // musim kedua, terbuka sesudah tamat. Aturannya di js/musim.js
  { id: 'tiru', nama: 'Rasa yang Ditiru', ket: 'Ada yang menjual donatmu. Orangnya bukan kamu.', hari: 12, unit: 'boks', kali: 6, laba: 3.4, langkah: 3000, tetap: 330000, cap: 60, target: 11000000, untuk: 'gedung sekolah donat', ujian: 10, slot: 3 },
  { id: 'sekolah', nama: 'Sekolah Donat', ket: 'Empat murid, empat watak, satu kompor.', hari: 12, unit: 'nampan', kali: 12, laba: 3.4, langkah: 6000, tetap: 760000, cap: 66, target: 23500000, untuk: 'melunasi gedung sekolah', ujian: 10, slot: 3 },
  { id: 'ibu', nama: 'Dapur Ibu', ket: 'Donat yang paling lama kamu makan ternyata tidak pernah ditulis resepnya.', hari: 12, unit: 'donat', kali: 1, laba: 2.35, langkah: 500, tetap: 4000, cap: 34, target: 0, untuk: '', ujian: 12, slot: 3 },
];
export const BABAK_SATU = 5; // banyaknya babak musim pertama, juga yang tersedia di mode bebas
export const SEG = {
  anak: { nama: 'Anak sekolah', w: { m: .3, u: .1, k: .05, a: .05, g: -.1 }, hrg: 1.25, cerah: .16, bau: .3 },
  ibu2: { nama: 'Ibu-ibu', w: { a: .22, g: .08, m: .04, k: .04, u: -.12 }, hrg: 1.5, bau: .2 },
  kantor: { nama: 'Orang kantor', w: { k: .2, g: .1, u: .06, a: .04, m: -.01 }, hrg: .7, bau: .75 },
  muda: { nama: 'Anak muda', w: { u: .23, k: .1, m: .06, a: 0 }, hrg: 1.2, bau: .1 },
  sepuh: { nama: 'Bapak dan ibu sepuh', w: { a: .26, g: .07, m: -.06, u: -.16, k: .02 }, hrg: 1.2, bau: .1 },
  umum: { nama: 'Orang lewat', w: { a: .13, m: .08, k: .09, g: .07, u: .03 }, hrg: 1, bau: .3 },
  pekerja: { nama: 'Pekerja terburu-buru', w: { k: .17, g: .12, u: .09, a: .02, m: 0 }, hrg: .8, bau: .6, rapi: .24 },
  pelajar: { nama: 'Pelajar', w: { u: .2, m: .12, k: .08, a: 0 }, hrg: 1.35, cerah: .1, bau: .2 },
  penikmat: { nama: 'Penikmat akhir pekan', w: { u: .17, k: .17, g: .1, m: -.05, a: .02 }, hrg: .5, bau: .1 },
  keluarga: { nama: 'Keluarga', w: { m: .17, a: .1, k: .09, g: .05, u: .02 }, hrg: 1.05, cerah: .1, bau: .4 },
};
// n: orang lewat pada hari biasa. kerja/libur: pengali. jam: puncak keramaian
export const TEMPAT = {
  nur: { b: 0, nama: 'Warung Bu Nur', dekat: 'sebelah SD', seg: { anak: .68, ibu2: .32 }, n: 16, libur: .35, jam: [.2, .6], warna: '#ff8a5c' },
  pos: { b: 0, nama: 'Warung Pos Ronda', dekat: 'ujung gang', seg: { sepuh: .55, umum: .45 }, n: 12, libur: 1.35, jam: [.2, .8], warna: '#38a38a' },
  kos: { b: 0, nama: 'Warung Depan Kos', dekat: 'depan kos mahasiswa', seg: { muda: .75, umum: .25 }, n: 14, libur: 1.1, tua: .6, muda_: 1.35, jam: [.45, .85], warna: '#5b7fe0' },
  sekolah: { b: 1, nama: 'Depan Sekolah', dekat: 'gerbang SD dan SMP', seg: { anak: .7, ibu2: .3 }, n: 46, libur: .22, hujan: .75, jam: [.2, .6], sewa: 0 },
  kantor: { b: 1, nama: 'Dekat Kantor', dekat: 'trotoar gedung', seg: { kantor: .85, umum: .15 }, n: 40, libur: .15, hujan: .8, jam: [.2, .62], sewa: 15000, tua: .85 },
  taman: { b: 1, nama: 'Taman Kota', dekat: 'pintu jogging', seg: { umum: .35, muda: .35, sepuh: .3 }, n: 30, libur: 1.75, hujan: .35, jam: [.22, .5], sewa: 0 },
  toko: { b: 2, nama: 'Tokomu', dekat: 'Jalan Melati 7', seg: { umum: .35, kantor: .35, ibu2: .3 }, segLibur: { keluarga: .6, muda: .4 }, n: 46, libur: 1.25, hujan: .82, jam: [.15, .6, .85] },
  pusat: { b: 3, nama: 'Cabang Pusat', dekat: 'kawasan kantor', seg: { kantor: .75, umum: .25 }, n: 26, libur: .55, hujan: .9, jam: [.2, .6], warna: '#5b7fe0' },
  stasiun: { b: 3, nama: 'Cabang Stasiun', dekat: 'pintu masuk utara', seg: { umum: .6, keluarga: .4 }, n: 24, libur: 1.4, hujan: 1.12, jam: [.18, .5, .85], warna: '#ff8a5c' },
  kampus: { b: 3, nama: 'Cabang Kampus', dekat: 'seberang perpustakaan', seg: { muda: .85, umum: .15 }, n: 25, libur: .6, tua: .7, hujan: .85, jam: [.4, .8], warna: '#38a38a' },
  singapura: { b: 4, nama: 'Singapura', dekat: 'kios di stasiun sibuk', seg: { pekerja: .8, keluarga: .2 }, n: 25, libur: .75, jam: [.1, .75], warna: '#e8604c', mata: 'dolar Singapura', goyang: .03, ket: 'Stabil, sewanya tinggi. Pembelinya makan sambil berjalan.', sewa: 1.25 },
  melbourne: { b: 4, nama: 'Melbourne', dekat: 'sudut dekat kampus', seg: { pelajar: .8, penikmat: .2 }, n: 27, libur: 1.1, jam: [.35, .7], warna: '#5b7fe0', mata: 'dolar Australia', goyang: .06, ket: 'Pelajar dari mana-mana. Penasaran, tapi menghitung uang.', sewa: 1 },
  amsterdam: { b: 4, nama: 'Amsterdam', dekat: 'tepi kanal', seg: { penikmat: .75, keluarga: .25 }, n: 22, libur: 1.5, jam: [.3, .65], warna: '#38a38a', mata: 'euro', goyang: .05, ket: 'Ramai di akhir pekan. Harga bukan urusan pertama.', sewa: 1.15 },
  osaka: { b: 4, nama: 'Osaka', dekat: 'lorong belanja beratap', seg: { keluarga: .5, pekerja: .5 }, n: 25, libur: 1.35, jam: [.2, .8], warna: '#e59a2c', mata: 'yen', goyang: .08, ket: 'Antre dengan rapi, dan ingat setiap perubahan rasa.', sewa: .95 },
  istanbul: { b: 4, nama: 'Istanbul', dekat: 'dermaga feri', seg: { umum: .5, penikmat: .5 }, n: 26, libur: 1.2, jam: [.15, .8], warna: '#b06fd8', mata: 'lira', goyang: .12, ket: 'Kursnya naik turun seperti ombak. Teh selalu ada.', sewa: .75 },
  pasar: { b: 5, nama: 'Pasar Lama', dekat: 'pintu timur pasar', seg: { ibu2: .65, umum: .35 }, n: 21, libur: 1.1, hujan: .8, jam: [.12, .45], warna: '#e8604c' },
  terminal: { b: 5, nama: 'Terminal', dekat: 'ruang tunggu', seg: { umum: .55, muda: .45 }, n: 21, libur: 1.2, hujan: 1.08, jam: [.15, .5, .85], warna: '#38a38a' },
  alun: { b: 5, nama: 'Alun-alun', dekat: 'bawah beringin', seg: { anak: .4, keluarga: .6 }, n: 20, libur: 1.55, hujan: .55, jam: [.3, .8], warna: '#e59a2c' },
  rsud: { b: 6, nama: 'Lapak Rumah Sakit', dekat: 'seberang ruang tunggu', seg: { ibu2: .5, sepuh: .5 }, n: 21, libur: .85, hujan: .9, jam: [.2, .55], warna: '#5b7fe0' },
  pabrik: { b: 6, nama: 'Lapak Pabrik', dekat: 'gerbang ganti shift', seg: { umum: .6, kantor: .4 }, n: 24, libur: .6, hujan: .9, jam: [.12, .5, .9], warna: '#ff8a5c' },
  pustaka: { b: 6, nama: 'Lapak Pustaka', dekat: 'tangga perpustakaan', seg: { muda: .7, anak: .3 }, n: 21, libur: 1.3, hujan: .75, jam: [.35, .75], warna: '#38a38a' },
};
export const MUTU = [{ id: 'hemat', nama: 'Hemat', hrg: .78, rs: -1.7 }, { id: 'biasa', nama: 'Biasa', hrg: 1, rs: .1 }, { id: 'pilihan', nama: 'Pilihan', hrg: 1.24, rs: 1.7 }];
export const GORENG = { sempurna: { nama: 'Sempurna', k: 1.1, rs: 1.8, gagal: 0 }, bagus: { nama: 'Bagus', k: 1, rs: .5, gagal: .02 }, pucat: { nama: 'Masih pucat', k: .88, rs: -1.4, gagal: .05 }, gosong: { nama: 'Gosong', k: .76, rs: -2.6, gagal: .14 } };
// alat: b = babak, hrg dalam rupiah
export const ALAT = {
  catat: { b: 0, nama: 'Buku Catatan', hrg: 30000, ikon: 'buku', ket: 'Perkiraan orang lewat jadi lebih sempit.' },
  wajan: { b: 0, nama: 'Wajan Besar', hrg: 90000, ikon: 'wajan', ket: 'Kapasitas +14 di babak ini, +8 di babak berikutnya.' },
  termo: { b: 0, nama: 'Termometer Minyak', hrg: 60000, ikon: 'termo', ket: 'Batas warna pas saat menggoreng jadi lebih lebar.' },
  payung: { b: 1, nama: 'Payung Tenda', hrg: 180000, ikon: 'payung', ket: 'Hujan hanya mengusir separuh dari biasanya.' },
  etalase: { b: 1, nama: 'Etalase Kaca', hrg: 260000, ikon: 'etalase', ket: 'Donat tetap hangat sampai siang.' },
  kompor: { b: 1, nama: 'Kompor Kedua', hrg: 320000, ikon: 'api', ket: 'Kapasitas +20, goreng susulan datang lebih cepat.' },
  spanduk: { b: 1, nama: 'Spanduk', hrg: 140000, ikon: 'spanduk', ket: 'Orang lewat +10 persen, di mana pun kamu berjualan.' },
  mixer: { b: 2, nama: 'Mixer Besar', hrg: 1800000, ikon: 'mixer', ket: 'Kapasitas +16. Lengan semua orang berterima kasih.' },
  kopi: { b: 2, nama: 'Mesin Kopi', hrg: 2600000, ikon: 'kopi', ket: 'Tiap pembeli meninggalkan uang tambahan.' },
  kursi: { b: 2, nama: 'Kursi dan Kipas', hrg: 1500000, ikon: 'kursi', ket: 'Orang betah. Pembeli membeli lebih banyak.' },
  latih: { b: 2, nama: 'Pelatihan Karyawan', hrg: 1300000, ikon: 'topi', ket: 'Gorengan Yuni dan Fajar jadi stabil.' },
  baku: { b: 3, nama: 'Buku Resep Baku', hrg: 16000000, ikon: 'buku', ket: 'Rasa cabang berubah separuh lebih lambat.' },
  mobil: { b: 3, nama: 'Mobil Antar', hrg: 24000000, ikon: 'mobil', ket: 'Kapasitas +14, dan sisa bisa dipindah antarcabang.' },
  rahasia: { b: 3, nama: 'Pembeli Rahasia', hrg: 12000000, ikon: 'mata', ket: 'Laporan rasa semua cabang terbaca tiap malam.' },
  riset: { b: 4, nama: 'Riset Selera', hrg: 40000000, ikon: 'mata', ket: 'Perkiraan orang lewat menyempit di semua kota.' },
  dapur: { b: 4, nama: 'Dapur Pusat', hrg: 65000000, ikon: 'api', ket: 'Kapasitas +18 dan rasa lebih terjaga.' },
  cerita: { b: 4, nama: 'Cerita di Kotak', hrg: 30000000, ikon: 'kertas', ket: 'Rasa kampung lebih cepat dikenal orang.' },
  capasli: { b: 5, nama: 'Cap Asli di Boks', hrg: 900000, ikon: 'kertas', ket: 'Donat yang ditiru hanya kehilangan separuh peminat.' },
  regu: { b: 5, nama: 'Regu Pengintai Arul', hrg: 1100000, ikon: 'mata', ket: 'Kabar tentang Kolosal selalu benar. Upahnya donat.' },
  langganan: { b: 5, nama: 'Kartu Langganan', hrg: 1300000, ikon: 'buku', ket: 'Pelanggan setia berkurang separuh lebih lambat.' },
  kembar: { b: 5, nama: 'Wajan Kembar', hrg: 1500000, ikon: 'wajan', ket: 'Kapasitas +16 di babak ini.' },
  papantulis: { b: 6, nama: 'Papan Tulis', hrg: 1600000, ikon: 'kertas', ket: 'Pelajaranmu di dapur menempel lebih kuat.' },
  timbangan: { b: 6, nama: 'Timbangan Digital', hrg: 2200000, ikon: 'mixer', ket: 'Usulan jumlah semua murid jadi lebih dekat.' },
  seragam: { b: 6, nama: 'Celemek Seragam', hrg: 1800000, ikon: 'topi', ket: 'Murid lebih cepat pandai melayani.' },
  kompormurid: { b: 6, nama: 'Kompor Murid', hrg: 2800000, ikon: 'api', ket: 'Kapasitas +18 di babak ini.' },
  kursiibu: { b: 7, nama: 'Kursi Empuk untuk Ibu', hrg: 45000, ikon: 'kursi', ket: 'Tenaga Ibu pulih lebih cepat.' },
  loyangtua: { b: 7, nama: 'Loyang Tua', hrg: 70000, ikon: 'wajan', ket: 'Kapasitas +12. Penyoknya ada ceritanya.' },
  kacamata: { b: 7, nama: 'Kacamata Baca', hrg: 90000, ikon: 'mata', ket: 'Saat Ibu menggoreng, kamu menangkap dua takaran, bukan satu.' },
};
export const AKHIR = {
  raja: { nama: 'Raja Donat Dunia', pendek: 'Raja donat', warna: '#ffc62e', ket: 'Namamu ada di lima kota, dan rasanya masih rasa yang sama.' },
  dijual: { nama: 'Dijual ke Raksasa', pendek: 'Dijual', warna: '#5b7fe0', ket: 'Koper itu ternyata berat. Yang ditinggalkan juga.' },
  pulang: { nama: 'Pulang ke Lapak Pertama', pendek: 'Pulang', warna: '#38a38a', ket: 'Dua puluh empat donat, satu nampan, tanpa cicilan.' },
  hampa: { nama: 'Kaya, tapi Donatnya Tidak Enak Lagi', pendek: 'Kaya dan hambar', warna: '#8a7f96', ket: 'Semua orang membelinya. Tidak ada yang mengingatnya.' },
};
// penutup musim kedua
export const PENUTUP = {
  laci: { nama: 'Di Laci Ibu', warna: '#ffb9c9', ket: 'Satu kertas, satu laci, dan kuncinya ada dua.' },
  papan: { nama: 'Donat Nomor Satu', warna: '#ffc62e', ket: 'Baris pertama di papan menu, dengan nama Ibu di belakangnya.' },
  kelas: { nama: 'Pelajaran Pertama', warna: '#7cc7b8', ket: 'Resep yang tidak pernah ditulis, sekarang dihafal empat puluh orang.' },
};
export const KEMARIN = .72; // daya tarik donat kemarin
