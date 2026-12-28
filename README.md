# Bolong Tengah

Simulator jualan donat, dari dapur sampai mendunia. Game peramban tanpa pemasangan: HTML, CSS, dan JavaScript murni, gambar 3D dengan three.js.

- Alamat: https://donat.littlefindsbylia.my.id
- Lima babak (titip warung, lapak, toko, tiga cabang, luar negeri), lima ujian, empat akhir cerita, lalu mode bebas dan tantangan harian.
- Musim kedua, terbuka sesudah tamat: Babak 6 Rasa yang Ditiru (jaga pelanggan dari Kolosal), Babak 7 Sekolah Donat (didik empat murid), Babak 8 Dapur Ibu (susun ulang resep pertama Ibu), tiga penutup. Simpanannya terpisah (`S.lanjut`), jadi musim pertama tidak tersentuh.
- Simpanan ada di peramban pemain. Kode cadangan ada di Pengaturan.

## Isi folder

| Berkas | Isi |
| --- | --- |
| `js/data.js` | Angka permainan, alamat platform, dan `gaId` (Google Analytics 4) |
| `js/bahan.js` | Adonan, glasir, taburan, 20 resep rahasia |
| `js/cerita.js` | 82 kejadian dan pilihannya |
| `js/ujian.js` | Lima ujian dan empat akhir |
| `js/inti.js` | Aturan jual beli, bisa dijalankan tanpa layar |
| `js/hari.js`, `racik.js`, `ujian-layar.js`, `modus.js`, `main.js` | Layar permainan |
| `js/tiga/` | Donat, orang, tempat, dan kamera 3D. `panggung.js` mengatur sambungan ke kartu grafis (satu saja), mutu gambar bertingkat, dan sambung ulang. Kalau peramban menolak WebGL, `lapis.js` menampilkan adegan yang sama: tempat dan tokoh dilukis sekali di utas lain (`juru.js`, `juru-kerja.js`, bahannya dikemas `lukis.js`), lalu digeser tiap bingkai, sambil 3D dicoba nyala lagi berkala |
| `tools/buat_suara.py` | Membuat ulang musik dan bunyi (numpy, scipy, ffmpeg) |
| `tools/sim.mjs` | Menguji keseimbangan: `node tools/sim.mjs 60` |
| `tools/uji.mjs` | Menguji simpanan, resep, cerita, dan tantangan: `node tools/uji.mjs` |

## Menjalankan di komputer

`python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.

## Saat menerbitkan versi baru

Naikkan `VERSION` di `js/data.js` dan `CACHE` di `sw.js`.

Three.js berlisensi MIT (`vendor/three.LICENSE`). Huruf Lilita One dan Baloo 2 berlisensi OFL (`fonts/`).
