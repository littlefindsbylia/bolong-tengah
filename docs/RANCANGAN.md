# Bolong Tengah: rancangan (acuan kerja)

Inti: tiap subuh menebak berapa donat dibuat. Kurang = pembeli kecewa. Lebih = sisa malam dan dilemanya.
Satu hari: Pagi (kabar, menu, jumlah, harga) -> Goreng (balik dan angkat pada warna yang pas) -> Jualan (cicip gratis, goreng susulan, turunkan harga) -> Malam (sisa, satu cerita, belanja alat, racik).

Ukuran: Uang, Nama Baik, Rasa. Babak 3 +Semangat, babak 4 +rasa tiap cabang, babak 5 +Jati Diri.

| Babak | Hari | Tempat | Masalah baru | Ujian |
|---|---|---|---|---|
| 1 Titip Warung | 1-10 | dapur, 3 warung | menebak jumlah per warung | 100 donat hajatan |
| 2 Lapak Pagi | 11-22 | gerobak, pilih 1 dari 3 tempat | cuaca, pesaing | perang harga 5 hari |
| 3 Toko | 23-34 | toko | karyawan, utang, pesanan kantor | ulasan bintang satu yang benar |
| 4 Cabang | 35-46 | 3 cabang | rasa berbeda tiap cabang | cabang yang menjual donat kemarin |
| 5 Mendunia | 47-60 | 3 kota | selera tempat vs rasa kampung, kurs | koper uang raksasa donat |

Lulus babak = ujian lulus DAN uang cukup. Uang habis = turun satu babak, resep dan alat dasar tetap.
Akhir: raja (dunia), dijual, pulang (lapak pertama), hampa (kaya tapi tidak enak). Lalu Mode Bebas dan Tantangan Hari Ini.

Berkas: js/inti.js aturan murni (bisa disimulasikan), js/data.js angka, js/cerita.js cerita, js/tiga/* gambar 3D, js/main.js alur, js/ui.js alat tampilan.
Tokoh baru semua, tanpa warga Kos Tanggal Tua. Merek raksasa rekaan: Kolosal Donuts.

## Musim kedua (v1.1.0)
| Babak | Hari | Masalah baru | Ujian |
|---|---|---|---|
| 6 Rasa yang Ditiru | 12 | Tebak tempat dan cara serangan Kolosal, jaga satu tempat, donat andalan yang terlalu sering dijual ditiru | Adu cicip, 3 dari 5 suara, Ibu ikut menilai |
| 7 Sekolah Donat | 12 | Empat murid mengusulkan jumlah sendiri, koreksimu terbatas, ajari goreng, hitung, layani | Sehari tanpa kamu, 2 dari 3 kejadian beres |
| 8 Dapur Ibu | 12 | Susun lima takaran dari ingatan pelanggan lama yang kadang salah, jaga tenaga Ibu | Ibu mencicipi, minimal 4 dari 5 cocok |

Pembukanya mengikuti akhir cerita yang dipilih. Aturan di `js/musim.js`, layar di `js/musim-layar.js`, simulasi di `tools/sim-musim.mjs`. Uang habis di Babak 6 dan 8 berarti babak itu diulang, Babak 7 turun ke 6. Ujian yang gagal kembali tiga hari kemudian dan sedikit lebih ringan.
