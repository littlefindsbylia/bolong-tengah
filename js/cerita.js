// ============================================================
//  BOLONG TENGAH — CERITA
//  b: babak (0-7), w: malam/siang/pagi, s: siapa, m: raut, urut: hari tetap di babak itu, jika(s): syarat.
//  Pilihan: { l: label, e: akibat, h: yang terjadi, r: 1 bila berisiko }. Akibat: u uang (ribuan x skala babak), n nama baik, r rasa,
//  s semangat karyawan, j jati diri, c rasa semua cabang, f tanda, nanti kejadian yang menagih belakangan.
//  {N} nama pemain, {U} nama usaha, {D} donat andalan.
// ============================================================
import { PENGAKUAN } from './musim.js';
export const CERITA = [
// ---------------- BABAK 1 ----------------
{ id: 'resepIbu', b: [0], urut: 1, s: 'ibu', m: 'smirk', t: 'Ibu mencicipi satu, mengangguk, lalu berkata ke arah jendela, cukup keras untuk didengar tetangga, "Itu resep Ibu."\nKamu belajar dari video.', p: [
  { l: 'Iya, ini resep Ibu', e: { n: 1, f: { resepIbu: 1 } }, h: 'Ibu menyimpan senyumnya sampai malam. Besoknya seluruh gang sudah tahu resep siapa itu.' },
  { l: 'Bu, itu dari video', e: { r: 1, f: { resepIbu: 0 } }, h: 'Ibu menjawab, "Yang di video itu belajar dari siapa?" Kamu tidak punya jawaban.' }] },
{ id: 'yangGagal', b: [0], urut: 2, s: 'lastri', m: 'smile', t: 'Bu Lastri berdiri di pintu belakang membawa piring kosong.\n"Ibu tidak minta yang bagus. Yang gagal saja."\nPiringnya besar.', p: [
  { l: 'Beri yang gagal', e: { n: 1, f: { lastri: '+1' }, nanti: { id: 'lastriKabar', h: 2 } }, h: 'Ia menerimanya dengan khidmat, lalu bertanya apakah besok ada yang gagal lagi.' },
  { l: 'Beri tiga yang bagus', e: { u: -3, n: 2, f: { lastri: '+1', lastriDekat: 1 }, nanti: { id: 'lastriKabar', h: 2 } }, h: 'Bu Lastri memandang donat itu lama. "Ini gagalnya di mana?" Sejak itu ia jadi pembela pertamamu.' },
  { l: 'Hari ini tidak ada yang gagal', e: { f: { lastri: 0 } }, h: '"Wah, hebat." Nadanya kecewa.' }] },
{ id: 'satuDonat', b: [0], urut: 3, w: 'siang', s: 'gito', m: 'flat', t: 'Pak Gito menunjuk satu donat. "Berapa?"\nKamu sebut harganya. Ia menghela napas seperti mendengar harga rumah.\n"Kalau ambil satu, dapat berapa?"', p: [
  { l: 'Satu, Pak. Dapat satu', e: { f: { gito: '+1' }, nanti: { id: 'gitoLagi', h: 6 } }, h: 'Ia mengangguk pelan. "Jujur. Saya suka." Lalu ia membeli satu.' },
  { l: 'Khusus Bapak, potong lima ratus', e: { u: -.5, n: .5, f: { gito: '+1', gitoMurah: 1 }, nanti: { id: 'gitoLagi', h: 5 } }, h: 'Ia pulang sebagai pemenang. Besok ia pasti kembali membela gelarnya.' },
  { l: 'Tambah cerita dulu, baru harga', e: { r: .5, n: 1, f: { gito: '+1' }, nanti: { id: 'gitoLagi', h: 6 } }, h: 'Kamu bercerita soal adonan yang diuleni empat puluh menit. Ia membeli dua. Yang satu "untuk dipelajari".' }] },
{ id: 'kasbonNur', b: [0], urut: 4, s: 'ibu', m: 'flat', t: 'Bu Nur belum bisa membayar setoran hari ini. Anaknya perlu buku. Ia berjanji minggu depan.\nIbu tidak berkomentar. Ibu hanya melihatmu.', p: [
  { l: 'Tidak apa-apa, minggu depan saja', e: { u: -14, n: 1.5, f: { nurBaik: 1 }, nanti: { id: 'nurBayar', h: 5 } }, h: 'Bu Nur memindahkan nampanmu ke tempat paling depan. Diam-diam.' },
  { l: 'Setengah sekarang, setengah nanti', e: { u: -7, nanti: { id: 'nurSetengah', h: 5 } }, h: 'Adil. Kalian sama-sama lega dan sama-sama sedikit tidak enak.' },
  { l: 'Maaf, saya perlu uangnya hari ini', e: { n: -2, f: { nurBaik: 0 } }, h: 'Ia membayar dengan uang receh yang dihitung dua kali. Besoknya nampanmu ada di belakang toples kerupuk.' }] },
{ id: 'arulJujur', b: [0], urut: 5, s: 'arul', m: 'grin', t: 'Arul, kelas empat, pembeli tetap warung Bu Nur, datang ke rumah khusus untuk menyampaikan sesuatu.\n"Kak, donatnya enak. Tapi bolongnya kebesaran. Aku beli donat, bukan beli bolong."', p: [
  { l: 'Kecilkan bolongnya', e: { r: 2, n: 1, u: -4, f: { arul: 1 } }, h: 'Adonannya lebih banyak, untungnya lebih tipis. Arul mengumumkannya di kelas tanpa diminta.' },
  { l: 'Bolongnya itu gratis, Rul', e: { n: 1, f: { arul: 1 } }, h: 'Arul berpikir keras. "Berarti aku untung, dong." Ia pulang dengan bangga.' },
  { l: 'Kasih dia satu, minta saran lagi', e: { u: -2, r: 1, f: { arul: 2 }, nanti: { id: 'arulSurvei', h: 3 } }, h: 'Ia mengangguk serius seperti konsultan. "Aku tanya teman-teman dulu."' }] },
{ id: 'minyak', b: [0], urut: 6, s: 'ibu', m: 'flat', t: 'Minyak di wajan sudah warna kopi. Ganti sekarang, atau pakai dua hari lagi?\n"Dulu Ibu pakai sampai bisa bercermin," kata Ibu. Tidak jelas itu saran atau pengakuan.', p: [
  { l: 'Ganti minyak baru', e: { u: -15, r: 3 }, h: 'Donatnya kembali harum. Dompetnya kembali tipis.' },
  { l: 'Pakai dua hari lagi', e: { r: -4, f: { minyakLama: '+1' }, nanti: { id: 'minyakBatuk', h: 3 } }, r: 1, h: 'Hematnya terasa. Baunya juga.' },
  { l: 'Saring, tambah sedikit yang baru', e: { u: -6, r: -.5 }, h: 'Jalan tengah. Tidak ada yang bangga, tidak ada yang batuk.' }] },
{ id: 'dimasMuncul', b: [0], urut: 7, s: 'dimas', m: 'grin', t: 'Seorang pemuda berjaket kuning membeli tiga donatmu, memotretnya dari enam sudut, lalu tersenyum.\n"Keren. Aku Dimas. Lagi cari inspirasi."\nKamu punya firasat inspirasinya berbentuk bulat dan bolong.', p: [
  { l: 'Silakan. Donat tidak ada patennya', e: { f: { dimasRamah: 1 } }, h: 'Ia menjabat tanganmu. Lengket gula. Kalian akan bertemu lagi.' },
  { l: 'Tanya balik, rencananya apa', e: { f: { dimasTahu: 1 } }, h: '"Belum ada nama. Mungkin ada kata Kilat-nya." Ia sudah punya logo.' },
  { l: 'Beri resep yang sengaja kurang gula', e: { f: { dimasDendam: 1 }, n: -1 }, r: 1, h: 'Ia mencatat dengan sangat rapi. Malamnya kamu sulit tidur, entah karena puas atau karena malu.' }] },
{ id: 'pelukPanci', b: [0], s: 'ibu', m: 'smile', t: 'Tengah malam kamu menemukan Ibu di dapur, mengulen adonan untukmu.\n"Ibu tidak bisa tidur," katanya. Tepung di dahinya bilang lain.', p: [
  { l: 'Uleni berdua', e: { r: 2, n: .5 }, h: 'Tidak ada yang bicara. Adonan malam itu mengembang paling tinggi.' },
  { l: 'Suruh Ibu istirahat', e: { f: { ibuIstirahat: 1 } }, h: 'Ibu pergi, lalu kembali untuk membetulkan caramu menguleni. Baru setelah itu benar-benar pergi.' }] },
{ id: 'gratisan', b: [0], s: 'lastri', m: 'grin', t: 'Arisan RT minta dua puluh donat. "Bayarnya promosi," kata Bu Lastri, seolah promosi bisa dipakai membeli telur.', p: [
  { l: 'Kasih, semoga jadi langganan', e: { u: -18, n: 3, nanti: { id: 'arisanPesan', h: 3 } }, r: 1, h: 'Dua puluh donat habis dalam empat menit. Promosinya dimulai menit kelima, dan isinya kebanyakan soal harga cabai.' },
  { l: 'Harga arisan, bukan gratis', e: { u: 12, n: .5 }, h: 'Bu Lastri menawar, kamu bertahan. Kalian berdua menikmatinya.' },
  { l: 'Belum bisa, Bu', e: { n: -1 }, h: '"Oh. Ya sudah." Dua kata yang akan dibahas di arisan.' }] },
{ id: 'warungBaru', b: [0], s: 'gito', m: 'smirk', t: 'Pak Gito berbisik, "Di belakang masjid ada pengajian tiga hari. Orangnya banyak, jajannya sedikit."\nIa menunggu. Rupanya informasi pun ada harganya.', p: [
  { l: 'Tukar dengan satu donat', e: { u: 24, n: 1 }, h: 'Informasinya benar. Tiga hari itu nampan tambahanmu selalu pulang kosong.' },
  { l: 'Tidak usah, sudah cukup repot', e: { r: 1 }, h: 'Kamu tidur dua jam lebih lama, dan besoknya adonanmu lebih sabar.' }] },
// ---- menagih belakangan, babak 1
{ id: 'lastriKabar', b: [0, 1], tagih: 1, w: 'malam', s: 'lastri', m: 'smile', t: 'Bu Lastri datang tanpa piring. Itu saja sudah mencurigakan.\n"Ibu dengar-dengar soal besok. Mau tahu?" Ternyata yang gagal itu dibayar dengan kabar.', p: [
  { l: 'Dengarkan sambil menguleni', e: { f: { lastriDekat: 1 }, n: .5 }, h: 'Mulai sekarang kabar burung dari Bu Lastri lebih sering benar daripada salah.' },
  { l: 'Titip dia menyebut nama donatmu', e: { n: 2 }, h: 'Ia menyebutnya di tiga tempat: pasar, posyandu, dan antrean gas.' }] },
{ id: 'gitoLagi', b: [0, 1, 2], tagih: 1, s: 'gito', m: 'smirk', t: 'Pak Gito kembali. Kali ini ia membawa cucunya, tiga orang.\n"Mereka tidak percaya ada donat yang harganya tidak bisa ditawar."', p: [
  { l: 'Harga tetap, bonus cerita', e: { u: 4, n: 1.5 }, h: 'Cucunya mendengarkan sampai habis. Pak Gito membayar penuh, dan terlihat bangga padamu.' },
  { l: 'Beli tiga, bolongnya gratis', e: { u: 3, n: 1 }, h: 'Cucu paling kecil benar-benar meminta bolongnya dibungkus.' }] },
{ id: 'nurBayar', b: [0, 1], tagih: 1, s: 'ibu', m: 'smile', t: 'Bu Nur datang membayar utangnya. Pas, tidak kurang. Ia menambahkan satu kantong jeruk.\n"Yang ini bukan bunga. Ini jeruk."', p: [
  { l: 'Terima, ajak minum teh', e: { U: 14000, n: 2 }, h: 'Tehnya dua jam. Dari obrolan itu kamu tahu warung mana lagi yang bisa dititipi.' }] },
{ id: 'nurSetengah', b: [0, 1], tagih: 1, s: 'ibu', m: 'flat', t: 'Setengah utang Bu Nur lunas hari ini. Amplopnya bertuliskan "sisa donat". Tulisan tangannya rapi sekali.', p: [
  { l: 'Terima kasih, Bu Nur', e: { U: 7000, n: .5 }, h: 'Urusan selesai dengan bersih. Tidak semua utang meninggalkan bekas.' }] },
{ id: 'arulSurvei', b: [0, 1], tagih: 1, s: 'arul', m: 'smile', t: 'Arul membawa hasil survei: selembar kertas bergaris, dua belas nama, satu kesimpulan.\n"Sebelas orang mau yang lebih manis. Satu orang alergi kelas."', p: [
  { l: 'Ikuti yang sebelas', e: { n: 2, r: -.5 }, h: 'Warung Bu Nur jadi ramai. Ibu bilang giginya ikut merasakan.' },
  { l: 'Tetap pada takaranmu', e: { r: 2 }, h: 'Arul kecewa sebentar, lalu menulis di kertasnya: "Kakaknya punya pendirian."' }] },
{ id: 'minyakBatuk', b: [0, 1, 2], tagih: 1, s: 'lastri', m: 'frown', t: 'Bu Lastri batuk di depan pintumu. Batuk yang punya maksud.\n"Dua cucu Ibu juga. Habis makan donat. Ibu tidak menuduh, ya."', p: [
  { l: 'Akui soal minyaknya', e: { u: -8, n: -1, r: 1 }, h: 'Kamu mengantar obat batuk dan minta maaf. Bu Lastri memaafkan. Cucunya minta donat lagi.' },
  { l: 'Mungkin karena cuaca, Bu', e: { n: -4, f: { bohong: '+1' } }, r: 1, h: 'Di luar matahari bersinar cerah sekali.' }] },
{ id: 'arisanPesan', b: [0, 1], tagih: 1, s: 'lastri', m: 'grin', t: 'Promosi arisan ternyata sungguhan. Dua ibu ingin pesan untuk ulang tahun.\nMasing-masing menyebut dirinya "yang paling dulu mencicipi".', p: [
  { l: 'Terima dua-duanya', e: { u: 34, n: 1 }, h: 'Semalaman kamu menghias donat. Paginya kamu menghias kantong mata.' }] },
// ---------------- BABAK 2 ----------------
{ id: 'gerobakIbu', b: [1], urut: 1, s: 'ibu', m: 'smile', t: 'Hari pertama di pinggir jalan. Ibu ikut, membawa kursi plastik, dan duduk tepat di sebelah lapak.\n"Ibu cuma lihat." Dalam sepuluh menit Ibu sudah menjawab tiga pembeli.', p: [
  { l: 'Biarkan Ibu berjualan', e: { n: 3, f: { ibuJualan: 1 } }, h: 'Pembeli tertawa, beli, dan diberi nasihat jodoh. Dua di antaranya kembali untuk nasihat lanjutan.' },
  { l: 'Antar Ibu pulang', e: { r: 1, f: { ibuIstirahat: 1 } }, h: 'Di jalan Ibu bertanya apa Ibu mengganggu. Kamu bilang tidak. Kalian berdua tahu itu tidak lengkap.' }] },
{ id: 'dimasBuka', b: [1], urut: 3, s: 'dimas', m: 'grin', t: 'Gerobak kuning menyala parkir di seberang. DONAT KILAT, katanya. Ada petirnya.\nDimas melambai. "Persaingan sehat, ya!" Harganya seribu di bawahmu.', p: [
  { l: 'Lambaikan tangan juga', e: { n: 1 }, h: 'Kalian saling melambai terlalu lama. Pembeli mengira kalian bersaudara.' },
  { l: 'Beli donatnya, pelajari', e: { u: -1, f: { dimasPelajari: 1 }, r: 1 }, h: 'Lumayan. Kurang garam, dan terburu-buru. Seperti orangnya.' },
  { l: 'Pasang tulisan ASLI SEJAK DULU', e: { n: 1.5, f: { bohong: '+1' } }, r: 1, h: 'Dulunya baru dua minggu, tapi tidak ada yang menghitung. Kecuali Ibu.' }] },
{ id: 'hujanBocor', b: [1], s: 'ibu', m: 'O', jika: s => !s.alat.payung, t: 'Hujan turun tanpa mengetuk. Plastik penutup lapakmu robek tepat di atas donat meses.\nMesesnya mulai berenang.', p: [
  { l: 'Tutup dengan jaketmu', e: { n: 1.5, s: 0 }, h: 'Donatnya kering. Kamu tidak. Seorang pembeli memotretmu dan menulis, "Ini baru penjual."' },
  { l: 'Obral cepat sebelum basah', e: { u: 6, r: -1 }, h: 'Laku separuh harga dalam tujuh menit. Sebagian sudah berkuah.' }] },
{ id: 'preman', b: [1], s: 'gito', m: 'flat', t: 'Seorang laki-laki menagih "uang kebersihan". Tidak ada seragam, tidak ada karcis, dan tempatnya tidak pernah bersih.\nPak Gito, kebetulan lewat, ikut berhenti.', p: [
  { l: 'Bayar supaya tenang', e: { u: -7, nanti: { id: 'premanLagi', h: 4 } }, r: 1, h: 'Ia mengucapkan terima kasih dengan sangat sopan. Itu yang membuatmu khawatir.' },
  { l: 'Minta karcis resminya', e: { n: 1, f: { berani: 1 } }, h: 'Pak Gito menimpali, "Iya, saya juga mau lihat karcisnya." Orang itu teringat ada urusan di tempat lain.' },
  { l: 'Ajak dia jadi penjaga lapak', e: { u: -4, n: 1, nanti: { id: 'penjaga', h: 4 } }, r: 1, h: 'Ia diam lama. "Dapat donat?" Dapat. Tangannya disalami.' }] },
{ id: 'ojekPesan', b: [1], w: 'siang', s: 'arul', m: 'grin', t: 'Arul datang dengan enam teman dan satu masalah: uang mereka cukup untuk lima donat.\n"Kami bertujuh, Kak. Matematikanya bagaimana?"', p: [
  { l: 'Tujuh donat, bayar lima', e: { u: -1.5, n: 2.5, f: { arul: 2 } }, h: 'Tujuh anak pulang bersorak. Ibu mereka datang sore harinya, ingin tahu donat mana yang dimaksud.' },
  { l: 'Lima donat, dipotong bersama', e: { n: 1, r: .5 }, h: 'Pelajaran pecahan paling serius yang pernah mereka ikuti.' },
  { l: 'Yang dua menyusul besok', e: { n: 1, f: { arulUtang: 1 }, nanti: { id: 'arulBayar', h: 3 } }, r: 1, h: 'Arul menulis utangnya di telapak tangan. Sorenya ia mandi.' }] },
{ id: 'pesananKantor', b: [1], s: 'nadia', m: 'smile', t: 'Seorang perempuan berbaret merah membeli satu, menggigit sekali, lalu menulis di buku kecil.\n"Aku Nadia. Aku menulis soal makanan. Kamu tidak perlu gugup."\nKamu langsung gugup.', p: [
  { l: 'Jelaskan bahan-bahanmu', e: { n: 1, r: 1, f: { nadia: 1 } }, h: 'Ia mendengarkan, mencatat, dan membayar penuh. "Aku akan kembali kalau kamu sudah lebih besar."' },
  { l: 'Tanya catatannya apa', e: { f: { nadia: 1 }, r: 2 }, h: '"Kulitnya bagus. Tengahnya ragu-ragu." Kamu memikirkan kalimat itu tiga hari.' },
  { l: 'Beri selusin gratis', e: { u: -8, f: { nadia: 1, nadiaSogok: 1 } }, r: 1, h: 'Ia mengembalikan sebelas. "Satu cukup untuk tahu."' }] },
{ id: 'ibuSakitPinggang', b: [1], s: 'ibu', m: 'frown', t: 'Ibu memegang pinggangnya waktu mengira kamu tidak melihat.\nBesok hari ramai, dan kamu butuh bantuannya sejak jam tiga.', p: [
  { l: 'Libur sehari, antar ke puskesmas', e: { u: -16, n: 1, r: 1, f: { ibuSehat: 1 } }, h: 'Antrenya panjang. Ibu menawarkan donat ke semua orang di ruang tunggu, lengkap dengan harga.' },
  { l: 'Bayar tetangga untuk menggantikan', e: { u: -8, f: { ibuSehat: 1, lastri: '+1' } }, h: 'Bu Lastri datang jam tiga pas. Ia menguleni sambil bercerita. Adonannya ikut mengembang.' },
  { l: 'Tanya Ibu, kuat atau tidak', e: { r: 1, nanti: { id: 'ibuTumbang', h: 4 } }, r: 1, h: '"Kuat." Tentu saja ia menjawab kuat.' }] },
{ id: 'foto', b: [1], w: 'siang', s: 'nadia', m: 'O', jika: s => s.flag.nadia, t: 'Sepasang remaja memotret donatmu selama sebelas menit. Donatnya dipegang, diputar, dijilat angin.\nAntrean di belakang mereka mulai batuk-batuk.', p: [
  { l: 'Sediakan sudut khusus foto', e: { u: -3, n: 2.5, viral: 3 }, h: 'Satu kardus bekas, satu taplak Ibu. Tiba-tiba lapakmu punya latar belakang.' },
  { l: 'Layani antrean dulu', e: { n: 1 }, h: 'Antrean lega. Remajanya juga dapat foto antrean yang bagus.' }] },
{ id: 'uangLebih', b: [1], s: 'ibu', m: 'flat', t: 'Waktu menghitung uang malam ini, ada selembar seratus ribu yang tidak seharusnya ada. Seseorang salah memberi, dan kamu ingat wajahnya: ibu bertas hijau.', p: [
  { l: 'Cari ibu itu besok', e: { n: 3, u: -2, nanti: { id: 'tasHijau', h: 3 } }, h: 'Butuh dua hari dan empat orang tua murid untuk menemukannya. Ia hampir menangis. Itu uang susu.' },
  { l: 'Simpan, siapa tahu ia kembali', e: { nanti: { id: 'tasHijauMarah', h: 3 } }, r: 1, h: 'Uangnya kamu selipkan di bawah kaleng tepung. Kaleng itu terus memandangimu.' },
  { l: 'Anggap rezeki', e: { u: 16, n: -1, f: { bohong: '+1' }, nanti: { id: 'tasHijauMarah', h: 3 } }, r: 1, h: 'Ibu bertanya kenapa kamu makan malam sambil diam.' }] },
{ id: 'gasHabis', b: [1], s: 'dimas', m: 'smirk', t: 'Gas habis jam empat pagi. Semua warung tutup. Satu-satunya cahaya di jalan itu berasal dari gerobak bergambar petir.\nDimas punya dua tabung.', p: [
  { l: 'Pinjam ke Dimas', e: { f: { dimasBantu: 1 }, n: .5, nanti: { id: 'dimasGiliran', h: 5 } }, h: 'Ia meminjamkannya tanpa syarat. Lalu menyebutnya di depan pelanggan, dengan syarat.' },
  { l: 'Ketuk pintu agen gas', e: { u: -5 }, h: 'Agennya keluar bersarung, membawa tabung dan tatapan.' },
  { l: 'Libur setengah hari', e: { u: -14, r: 1 }, h: 'Kamu tidur lagi. Tidurnya enak. Hitungannya tidak.' }] },
{ id: 'namaDagang', b: [1], s: 'gito', m: 'smirk', t: 'Pak Gito mengusulkan slogan. "Bolongnya sama, isinya beda."\nIa sudah menulisnya di kardus. Tulisannya bagus sekali, dan itu masalahnya.', p: [
  { l: 'Pasang kardusnya', e: { n: 2.5, f: { slogan: 1 } }, h: 'Orang berhenti untuk membaca, lalu untuk membeli. Pak Gito meminta royalti satu donat per minggu.' },
  { l: 'Terima, simpan di rumah', e: { n: .5 }, h: 'Ia memeriksa keesokan harinya. "Kardusnya mana?" Kamu jawab sedang dibingkai.' }] },
{ id: 'satpol', b: [1], w: 'siang', s: 'hendra', m: 'flat', t: 'Petugas datang: lapak harus mundur satu meter dari trotoar. Satu meter ke belakang adalah selokan.', p: [
  { l: 'Pindah ke tempat yang resmi', e: { u: -9, n: 2 }, h: 'Kamu dapat nomor lapak sungguhan. Angka 14. Ibu menganggap itu lulus sesuatu.' },
  { l: 'Bangun papan di atas selokan', e: { u: -4, nanti: { id: 'papanPatah', h: 4 } }, r: 1, h: 'Kokoh. Asal tidak ada yang melompat.' }] },
// ---- menagih, babak 2
{ id: 'premanLagi', b: [1, 2], tagih: 1, s: 'gito', m: 'frown', t: 'Orang "kebersihan" itu kembali. Tarifnya naik. Ia menyebutnya penyesuaian.', p: [
  { l: 'Bayar lagi', e: { u: -12, n: -1 }, h: 'Kamu mulai menghitungnya sebagai bahan baku.' },
  { l: 'Ajak pedagang lain menolak', e: { n: 3, f: { berani: 1 } }, h: 'Tujuh pedagang berdiri bersama, termasuk Dimas. Orang itu ternyata sendirian.' }] },
{ id: 'penjaga', b: [1, 2], tagih: 1, s: 'gito', m: 'smile', t: 'Penjaga lapakmu, mantan penagih, menangkap basah orang yang mengambil kotak uangmu. Kotaknya utuh.\n"Dulu itu saya," katanya, lalu buru-buru menambahkan, "maksudnya, yang jaga."', p: [
  { l: 'Angkat jadi karyawan tetap', e: { u: -4, n: 2, f: { penjaga: 1 } }, h: 'Namanya Bang Rizal. Ia ternyata takut kucing dan pandai berhitung.' }] },
{ id: 'arulBayar', b: [1, 2], tagih: 1, s: 'arul', m: 'smile', t: 'Arul membayar utangnya dengan koin yang dicuci bersih, plus satu gambar donat berkaki.', p: [
  { l: 'Tempel gambarnya di lapak', e: { n: 2, U: 9000 }, h: 'Gambar itu jadi hal yang paling sering difoto dari usahamu.' }] },
{ id: 'ibuTumbang', b: [1, 2], tagih: 1, s: 'lastri', m: 'frown', t: 'Bu Lastri berlari ke lapak. Ibu jatuh di dapur. Tidak parah, tapi tidak boleh berdiri lama selama seminggu.\nDi meja masih ada adonan yang sedang ia tutup kain.', p: [
  { l: 'Tutup dua hari, temani Ibu', e: { u: -26, n: 1, f: { ibuSehat: 1, menemani: 1 } }, h: 'Kalian menonton sinetron tanpa suara. Ibu menebak semua dialognya, dan sebagian besar benar.' },
  { l: 'Tetap jualan, pulang tiap siang', e: { u: -8, r: -2 }, h: 'Kamu berlari bolak-balik membawa nasi dan rasa bersalah.' }] },
{ id: 'tasHijau', b: [1, 2], tagih: 1, s: 'nadia', m: 'smile', t: 'Ibu bertas hijau ternyata mengurus katering sekolah. Ia ingat siapa yang mengembalikan uang susunya.', p: [
  { l: 'Terima pesanan rutinnya', e: { u: 34, n: 2 }, h: 'Tiap Rabu, delapan puluh donat. Seratus ribu itu bekerja lebih keras daripada kamu.' }] },
{ id: 'tasHijauMarah', b: [1, 2], tagih: 1, s: 'lastri', m: 'frown', t: '"Kamu sudah dengar?" tanya Bu Lastri. "Ada ibu yang kehilangan uang susu di lapak donat. Orang-orang mulai menebak lapak yang mana."', p: [
  { l: 'Kembalikan sekarang juga', e: { u: -17, n: -1 }, h: 'Terlambat tiga hari, tapi sampai. Ibu itu mengangguk tanpa senyum. Kamu pantas menerimanya.' },
  { l: 'Diam', e: { n: -5, f: { bohong: '+1' } }, r: 1, h: 'Tebakan orang-orang mengecil dari tiga lapak menjadi satu.' }] },
{ id: 'dimasGiliran', b: [1, 2], tagih: 1, s: 'dimas', m: 'wob', t: 'Giliran Dimas. Tepungnya basah kena hujan, dan besok ia punya pesanan pertamanya yang besar.\n"Aku tahu ini aneh," katanya.', p: [
  { l: 'Pinjamkan tepungmu', e: { u: -9, n: 1.5, f: { dimasDamai: 1, dimasBantu: 2 } }, h: 'Ia mengembalikannya lebih satu kilo, dan mulai memilih tempat jualan yang tidak bentrok denganmu.' },
  { l: 'Jual, harga teman', e: { u: 4 }, h: 'Ia membayar tanpa menawar. Kalian impas, dan impas itu dingin.' },
  { l: 'Maaf, pas-pasan', e: { f: { dimasDendam: 1 } }, r: 1, h: 'Ia mengangguk. Tabung gas itu seperti ikut berdiri di antara kalian.' }] },
{ id: 'papanPatah', b: [1, 2], tagih: 1, s: 'gito', m: 'O', t: 'Papan di atas selokan patah. Pak Gito selamat, celananya tidak.', p: [
  { l: 'Ganti celananya, perbaiki papan', e: { u: -10, n: 1 }, h: 'Ia memilih celana yang lebih mahal dari yang rusak. "Celana lama itu ada nilai sejarahnya."' }] },
// ---------------- BABAK 3 ----------------
{ id: 'kunciToko', b: [2], urut: 1, s: 'hendra', m: 'smile', t: 'Pak Hendra dari koperasi menyerahkan kunci toko dan map tebal.\n"Selamat. Cicilannya tiap empat hari. Tanggalnya tidak pernah lupa, dan saya juga tidak."', p: [
  { l: 'Gantung foto lapak lama', e: { n: 1, r: 1, f: { foto: 1 } }, h: 'Foto itu miring sedikit. Setiap kali dibetulkan, miring lagi. Akhirnya dibiarkan.' },
  { l: 'Hitung cicilannya sampai lunas', e: { s: 2 }, h: 'Yuni membantu menghitung. Fajar membantu menghela napas.' }] },
{ id: 'yuniFajar', b: [2], urut: 2, s: 'yuni', m: 'grin', t: 'Dua karyawan pertama. Yuni datang setengah jam lebih awal dan sudah menata etalase.\nFajar datang setengah jam terlambat membawa alasan yang belum selesai disusun.', p: [
  { l: 'Aturan sama untuk semua', e: { s: -2, r: 1, f: { tegas: 1 } }, h: 'Fajar mencatat aturan itu di tangannya, di sebelah nomor yang tidak dikenal.' },
  { l: 'Tanya Fajar kenapa', e: { s: 3, f: { fajar: 1 } }, h: 'Ia mengantar adiknya sekolah dulu, jalan kaki. Kamu mengubah jam masuknya. Besoknya ia datang lebih awal.' },
  { l: 'Minta Yuni mengawasi Fajar', e: { s: -1, f: { yuniBeban: 1 }, nanti: { id: 'yuniLelah', h: 6 } }, r: 1, h: 'Yuni mengangguk. Fajar melihat anggukan itu.' }] },
{ id: 'rambut', b: [2], w: 'siang', s: 'yuni', m: 'O', t: 'Yuni berbisik, "Ada rambut di boks yang baru dibayar. Orangnya belum sadar."\nOrangnya sedang menuju pintu.', p: [
  { l: 'Kejar, ganti yang baru', e: { u: -1, n: 2.5, r: 1 }, h: 'Ia kaget, lalu tertawa. "Belum pernah ada penjual yang mengejar saya untuk mengaku."' },
  { l: 'Diam, besok pakai topi semua', e: { f: { rambut: 1 }, r: 1 }, r: 1, h: 'Besoknya semua orang memakai topi. Kemarin tetap terjadi.' }] },
{ id: 'ibuDiToko', b: [2], s: 'ibu', m: 'smirk', jika: s => s.flag.resepIbu !== undefined, t: s => s.flag.resepIbu ? 'Ibu berdiri di depan etalase, memandu rombongan pengajiannya.\n"Ini semua resep saya. Anak saya yang jaga."' : 'Ibu membawa rombongan pengajian ke toko. Di depan mereka ia berkata, "Resepnya dari video. Tapi yang melahirkan anaknya saya."', p: [
  { l: 'Tambahkan nama Ibu di papan menu', e: { n: 3, j: 6, f: { menuIbu: 1 } }, h: '"Donat Ibu" jadi menu tetap. Ibu memeriksa ejaannya tiga kali. Cuma empat huruf.' },
  { l: 'Tersenyum, bungkuskan pesanan', e: { u: 5, n: 1 }, h: 'Rombongan itu membeli sembilan boks. Ibu meminta komisi berupa pujian.' }] },
{ id: 'hematGula', b: [2], s: 'hendra', m: 'flat', t: 'Pak Hendra membuka laptop. "Kalau mentega diganti margarin curah, untung Anda naik sebelas persen. Pembeli tidak akan tahu."\nYuni, yang sedang mengepel, berhenti mengepel.', p: [
  { l: 'Ganti margarin', e: { u: 30, r: -7, f: { margarin: 1 }, nanti: { id: 'margarinTahu', h: 5 } }, r: 1, h: 'Grafiknya naik. Lidah tidak bisa membaca grafik.' },
  { l: 'Tetap mentega', e: { r: 2, s: 3 }, h: 'Yuni melanjutkan mengepel, sedikit lebih cepat.' },
  { l: 'Uji dulu ke pembeli', e: { u: -4, r: 1, n: 1 }, h: 'Dari dua puluh orang, tujuh belas tahu bedanya. Tiga orang sedang pilek.' }] },
{ id: 'fajarTidur', b: [2], s: 'fajar', m: 'wob', t: 'Fajar tertidur di atas karung tepung. Satu wajan donat berubah jadi arang.\nIa bangun, melihat wajan, melihat kamu, lalu mulai melepas celemeknya sendiri.', p: [
  { l: 'Pakai lagi celemekmu', e: { u: -5, s: 6, f: { fajar: '+1' }, nanti: { id: 'fajarBalas', h: 6 } }, h: 'Ia tidak berkata apa-apa. Malam itu ia mencuci semua loyang, termasuk yang tidak kotor.' },
  { l: 'Potong gajinya', e: { u: 3, s: -6, r: .5 }, h: 'Adil di atas kertas. Dapur jadi lebih rapi, dan jauh lebih sepi.' },
  { l: 'Beri libur besok', e: { u: -4, s: 4, f: { fajar: '+1' } }, h: 'Ia kembali dua hari kemudian dengan mata yang akhirnya terbuka penuh.' }] },
{ id: 'yuniDitawar', b: [2], s: 'yuni', m: 'flat', t: 'Yuni meletakkan amplop di meja. Toko roti besar menawarinya gaji dua kali lipat.\n"Saya belum jawab. Saya mau Kakak tahu dulu."', p: [
  { l: 'Naikkan gajinya semampumu', e: { u: -14, s: 6, f: { yuni: 1, bonusGaji: 1 } }, h: 'Belum dua kali lipat, tapi ia tinggal. "Di sana donatnya datang dalam plastik," katanya.' },
  { l: 'Ambil saja, itu bagus untukmu', e: { s: -4, n: 1, f: { yuni: 2 }, nanti: { id: 'yuniKembali', h: 7 } }, r: 1, h: 'Ia memelukmu. Besoknya toko terasa punya satu kursi kosong yang besar.' },
  { l: 'Janjikan jabatan kepala cabang', e: { s: 4, f: { yuniJanji: 1 }, nanti: { id: 'janjiYuni', h: 12 } }, r: 1, h: '"Cabang yang mana?" Belum ada. Kalian berdua tertawa, tapi ia menyimpan jawabanmu.' }] },
{ id: 'listrik', b: [2], w: 'siang', s: 'fajar', m: 'O', t: 'Listrik padam jam sebelas. Kulkas diam, kipas diam, Fajar tidak diam.\n"Vla-nya, Kak! Vla-nya berkeringat!"', p: [
  { l: 'Bagikan vla ke pembeli sekarang', e: { u: -6, n: 3 }, h: 'Toko gelap, penuh orang, semua memegang sendok. Seseorang menyalakan lilin. Jadi mirip ulang tahun.' },
  { l: 'Beli es batu sebanyak mungkin', e: { u: -4 }, h: 'Vla selamat. Lantai toko jadi kolam. Fajar jadi atletis.' },
  { l: 'Jual saja, cepat', e: { u: 5, r: -3, f: { basiVla: 1 } }, r: 1, h: 'Habis terjual. Kamu berdoa untuk perut orang banyak.' }] },
{ id: 'cicilanTelat', b: [2], s: 'hendra', m: 'flat', t: 'Pak Hendra datang di luar jadwal, membeli satu boks, dan duduk.\n"Saya tidak menagih. Saya lapar." Lalu, setelah donat kedua, "Tapi mumpung di sini..."', p: [
  { l: 'Bayar sebagian lebih awal', e: { u: -20, n: 1, f: { cicilRingan: 1 } }, h: 'Ia mencatat dengan pulpen hijau. "Yang lain saya catat pakai merah."' },
  { l: 'Tambah satu donat, ganti topik', e: { n: 1, s: 1 }, h: 'Kalian membicarakan memancing selama satu jam. Ia pulang lupa membawa mapnya.' }] },
{ id: 'dimasMelamar', b: [2], s: 'dimas', m: 'frown', jika: s => s.flag.menangHarga, t: 'Dimas berdiri di depan toko tanpa jaket kuningnya. Donat Kilat tutup bulan lalu.\n"Aku dengar kamu butuh orang goreng. Aku cepat." Ia tersenyum sedikit. "Itu masalahnya, sih."', p: [
  { l: 'Terima dia', e: { s: 3, r: -1, f: { dimasKerja: 1 }, u: -5, nanti: { id: 'dimasPelan', h: 6 } }, r: 1, h: 'Hari pertama ia menggoreng terlalu cepat. Hari kedua Yuni mengajarinya menghitung dalam hati.' },
  { l: 'Pinjami modal kecil', e: { u: -16, n: 2, f: { dimasDamai: 1, dimasModal: 1 }, nanti: { id: 'dimasSukses', h: 14 } }, r: 1, h: 'Ia menatap uang itu lama. "Aku tidak akan meniru lagi." Kamu percaya sekitar enam puluh persen.' },
  { l: 'Maaf, belum ada tempat', e: { n: -1 }, h: 'Ia membeli satu donat sebelum pergi, dan membayar tanpa menunggu kembalian.' }] },
{ id: 'anakMagang', b: [2], s: 'arul', m: 'smile', t: 'Arul, sekarang kelas lima, mengajukan lamaran kerja yang ditulis dengan pensil warna.\nPosisi yang dilamar: "Pencicip Utama".', p: [
  { l: 'Terima, gaji satu donat seminggu', e: { n: 2, r: 1.5, f: { arul: 3 } }, h: 'Laporan pertamanya: "Yang ungu enak. Yang hijau rasanya seperti halaman."' },
  { l: 'Simpan lamarannya untuk nanti', e: { n: 1 }, h: 'Kamu menyimpannya di map yang sama dengan surat koperasi. Yang ini lebih sering dibuka.' }] },
{ id: 'kopiSusu', b: [2], s: 'yuni', m: 'smile', t: 'Seorang bapak datang tiap sore, memesan satu donat, dan duduk tiga jam. Mejanya hanya enam.\n"Istri saya dulu suka duduk di situ," katanya suatu hari, menunjuk kursi di depannya.', p: [
  { l: 'Biarkan, siapkan tehnya', e: { u: -2, n: 2.5, s: 3 }, h: 'Kursi itu sekarang punya nama. Pembeli lain rela berdiri, dan tidak ada yang bertanya kenapa.' },
  { l: 'Pindahkan ke sudut yang tenang', e: { u: 3, n: .5 }, h: 'Ia berterima kasih, dan tetap memandangi kursi yang lama.' }] },
// ---- menagih, babak 3
{ id: 'yuniLelah', b: [2, 3], tagih: 1, s: 'yuni', m: 'frown', t: '"Saya melamar jadi pembuat donat," kata Yuni, "bukan jadi satpamnya Fajar."', p: [
  { l: 'Minta maaf, atur ulang tugasnya', e: { s: 6 }, h: 'Kalian bertiga duduk, makan mi, dan membagi tugas dengan spidol. Fajar menggambar jadwalnya. Lumayan artistik.' },
  { l: 'Sabar sedikit lagi, ya', e: { s: -7 }, r: 1, h: 'Ia sabar. Itu yang membuatmu cemas.' }] },
{ id: 'margarinTahu', b: [2, 3], tagih: 1, s: 'gito', m: 'frown', t: 'Pak Gito mengembalikan donat yang baru digigit satu kali. Ia tidak minta uangnya.\n"Saya menawar harga selama ini karena rasanya memang layak ditawar mahal. Yang ini tidak perlu ditawar."', p: [
  { l: 'Kembali ke mentega', e: { u: -10, r: 6, n: 1, f: { margarin: 0 } }, h: 'Biaya naik lagi. Besoknya Pak Gito datang, menawar, dan dunia kembali normal.' },
  { l: 'Lidah Bapak saja yang berubah', e: { n: -4, r: -2, f: { bohong: '+1' } }, r: 1, h: 'Ia mengangguk sopan. Itu pertama kalinya ia pergi tanpa menawar.' }] },
{ id: 'fajarBalas', b: [2, 3], tagih: 1, s: 'fajar', m: 'smile', t: 'Kompor bocor jam dua malam. Yang pertama mencium baunya adalah Fajar, yang ternyata sering mampir ke toko setelah pulang untuk berlatih menghias.\nTokonya selamat.', p: [
  { l: 'Lihat hasil latihannya', e: { r: 3, s: 5, f: { fajar: '+1' } }, h: 'Dua belas donat dengan garis glasir setipis benang. Kamu pikir selama ini ia mengantuk karena malas.' }] },
{ id: 'yuniKembali', b: [2, 3], tagih: 1, s: 'yuni', m: 'grin', t: 'Yuni kembali. "Di sana ada mesin yang menekan tombol untuk menekan tombol," katanya. Ia membawa buku catatan penuh.\n"Tapi cara mereka mengatur gudang bagus. Saya tulis semua."', p: [
  { l: 'Sambut dengan kursi yang sama', e: { s: 10, r: 3, f: { yuni: 1, yuniHebat: 1 } }, h: 'Fajar pura-pura tidak terharu. Ia mengiris bawang yang tidak ada di resep mana pun.' }] },
{ id: 'dimasPelan', b: [2, 3], tagih: 1, s: 'dimas', m: 'smile', t: 'Dimas menunjukkan sesuatu: jam pasir kecil. "Dua putaran tiap sisi. Aku tidak percaya diriku, jadi aku percaya pasir."\nDonatnya keluar warna emas. Semuanya.', p: [
  { l: 'Jadikan aturan dapur', e: { r: 5, s: 3, f: { jamPasir: 1 } }, h: 'Jam pasir itu sekarang duduk di sebelah wajan. Tidak ada yang boleh menyenggolnya.' }] },
// ---------------- BABAK 4 ----------------
{ id: 'tigaKunci', b: [3], urut: 1, s: 'yuni', m: 'smile', t: s => s.flag.yuniJanji ? 'Tiga cabang, tiga kunci. Yuni berdiri paling depan, tidak berkata apa-apa, hanya mengangkat alis. Kamu pernah berjanji.' : 'Tiga cabang, tiga kunci, tiga kepala cabang. Kamu sadar kamu tidak bisa berada di tiga tempat.\nDonatmu harus bisa.', p: [
  { l: 'Yuni memimpin, dan melatih yang lain', e: { c: 5, u: -4, f: { yuniCabang: 1 } }, h: 'Ia membuat daftar periksa dua halaman. Nomor satu: cuci tangan. Nomor dua: baca lagi nomor satu.' },
  { l: 'Pilih dari luar, yang berpengalaman', e: { u: -8, c: 1, f: { yuniKecewa: 1 } }, r: 1, h: 'CV mereka tebal. Yuni membantu membawakan mapnya ke ruanganmu, dan menutup pintunya pelan.' }] },
{ id: 'telepon', b: [3], s: 'fajar', m: 'wob', t: 'Telepon ketujuh hari ini. Cabang Kampus bertanya: gula habis, boleh pakai sirup?\nFajar berbisik, "Mereka sudah telanjur pakai."', p: [
  { l: 'Tarik semua donat hari ini', e: { u: -9, c: 3, n: 1 }, h: 'Mahal, dan ketiga cabang jadi tahu kamu serius.' },
  { l: 'Boleh, sekali ini', e: { c: -5, f: { longgar: '+1' } }, r: 1, h: '"Sekali ini" adalah kalimat yang punya banyak saudara.' },
  { l: 'Kirim gula dengan ojek', e: { u: -3, c: 1 }, h: 'Gulanya tiba dalam sebelas menit, dibonceng, memakai helm.' }] },
{ id: 'seragam', b: [3], s: 'ibu', m: 'smirk', t: 'Ibu menginspeksi cabang tanpa memberi tahu siapa pun. Laporannya singkat.\n"Yang satu keasinan. Yang satu kemanisan. Yang satu pelayannya ganteng."', p: [
  { l: 'Jadikan Ibu pencicip keliling', e: { c: 5, u: -3, n: 1, f: { ibuKeliling: 1 } }, h: 'Para kepala cabang kini lebih takut pada sandal Ibu daripada pada audit.' },
  { l: 'Terima kasih, Bu, biar aku saja', e: { c: 2 }, h: 'Kamu keliling tiga cabang sehari. Ibu tetap tahu lebih dulu.' }] },
{ id: 'promoGila', b: [3], s: 'hendra', m: 'grin', t: 'Agen iklan menawarkan: seorang pesohor akan menangis saat memakan donatmu. "Tangis bahagia," katanya. "Ada paketnya."', p: [
  { l: 'Ambil paket menangis', e: { u: -13, n: 1, viral: 3, f: { bohong: '+1' }, nanti: { id: 'tangisBocor', h: 4 } }, r: 1, h: 'Videonya meledak. Pesohor itu menangis sangat meyakinkan, terutama di bagian harga.' },
  { l: 'Pakai pelanggan sungguhan', e: { u: -3, n: 3 }, h: 'Pak Gito berbicara sembilan menit tentang sejarah harga donatmu. Tidak ada yang memotongnya, dan itu yang ditonton orang.' },
  { l: 'Uangnya untuk bonus karyawan', e: { u: -8, c: 5 }, h: 'Tidak ada yang viral. Semua orang datang tepat waktu.' }] },
{ id: 'tetanggaSaing', b: [3], s: 'lastri', m: 'flat', t: 'Bu Lastri menelepon. Ada toko baru di gang lama: DONAT BOLONG TENGAHNYA. Hurufnya mirip, warnanya mirip, pemiliknya keponakan Pak RW.', p: [
  { l: 'Datangi, ajak bicara baik-baik', e: { n: 2, f: { damaiTiru: 1 } }, h: 'Ternyata ia mengira namamu nama jenis donat. Papannya diganti. Donatnya kamu beli dua.' },
  { l: 'Kirim surat peringatan', e: { u: -5, n: -1 }, h: 'Surat itu dibingkai dan dipajang di tokonya. Jadi daya tarik.' },
  { l: 'Biarkan, gang itu cukup luas', e: { j: 3 }, h: 'Kamu dulu juga mulai dari meniru video.' }] },
{ id: 'jamKerja', b: [3], s: 'fajar', m: 'frown', t: 'Cabang Stasiun minta buka sampai jam sebelas malam. Penjualannya bagus. Wajah pegawainya tidak.', p: [
  { l: 'Tambah satu regu malam', e: { u: -7, n: 1.5, c: 2 }, h: 'Regu malam ternyata berisi mahasiswa yang memang tidak tidur.' },
  { l: 'Lembur saja, ada uangnya', e: { u: 7, c: -5 }, r: 1, h: 'Uangnya ada. Donat jam sepuluh malam mulai berbentuk oval.' },
  { l: 'Tetap tutup jam delapan', e: { c: 2, u: -2 }, h: 'Orang kecewa sebentar, lalu belajar datang lebih awal.' }] },
{ id: 'dokter', b: [3], s: 'nadia', m: 'flat', t: 'Nadia menulis artikel: "Apa yang hilang ketika donat favoritmu punya tiga alamat?"\nIa tidak menyebut namamu. Semua orang menyebutkannya untuknya.', p: [
  { l: 'Undang dia mencicipi ketiganya', e: { n: 2, c: 2, f: { nadia: '+1' } }, h: 'Ia makan tiga donat sama di tiga tempat, lalu menggambar tiga wajah berbeda. Kamu menempelkannya di dapur.' },
  { l: 'Balas dengan data penjualan', e: { n: -2 }, h: 'Grafikmu naik. Kolom komentar turun.' }] },
{ id: 'resepBocor', b: [3], s: 'yuni', m: 'O', t: 'Seseorang memotret Buku Resep dan menjualnya di internet, Rp15.000, sudah dibeli empat orang.\nSalah satu ulasannya: "Tidak jadi. Adonannya marah."', p: [
  { l: 'Ubah takaran rahasianya', e: { r: 1, u: -4, c: -1 }, h: 'Takaran baru disimpan di tiga kepala. Salah satunya kepala Ibu, dan Ibu suka bercerita.' },
  { l: 'Sebarkan sendiri, gratis', e: { n: 4, j: 4 }, h: '"Silakan dicoba di rumah," tulismu. Yang mencoba jadi tahu kenapa mereka lebih baik membelinya.' }] },
{ id: 'fajarNaik', b: [3], s: 'fajar', m: 'smile', jika: s => (s.flag.fajar || 0) >= 2, t: 'Fajar mengajukan donat ciptaannya. Tangannya gemetar sampai piringnya berbunyi.\n"Kalau tidak enak, bilang saja Yuni yang bikin."', p: [
  { l: 'Pasang di semua cabang, pakai namanya', e: { n: 2, c: 4, r: 2, f: { donatFajar: 1 } }, h: '"Donat Fajar, terlambat tapi sampai." Terjual habis tiga hari berturut-turut.' },
  { l: 'Enak. Perbaiki sedikit lagi', e: { r: 2, c: 1 }, h: 'Ia kembali dengan versi keempat, kelima, dan ketujuh. Yang keenam dimakan adiknya.' }] },
{ id: 'investor', b: [3], s: 'vera', m: 'smirk', t: 'Seorang perempuan bersetelan putih duduk di Cabang Pusat, memotong donatmu menjadi delapan, dan hanya makan satu potong.\n"Vera. Kolosal Donuts." Kartunya tebal. "Belum sekarang. Aku cuma ingin kamu tahu kami memperhatikan."', p: [
  { l: 'Simpan kartunya', e: { f: { vera: 1 } }, h: 'Kartu itu harum. Kamu menyimpannya di laci, jauh dari donat.' },
  { l: 'Tanya kenapa tujuh potong lagi disisakan', e: { r: 1, f: { vera: 2 } }, h: '"Satu cukup untuk menilai. Sisanya perasaan." Ia tersenyum. Kamu tidak yakin itu hinaan.' }] },
{ id: 'kucingCabang', b: [3], s: 'fajar', m: 'grin', t: 'Seekor kucing belang memilih tinggal di Cabang Stasiun. Penjualan naik dua puluh persen.\nDinas kesehatan menelepon.', p: [
  { l: 'Buatkan rumah kucing di luar', e: { u: -2, n: 2.5 }, h: 'Rumahnya berbentuk donat. Ia tidur di kardusnya.' },
  { l: 'Titipkan ke Bu Lastri', e: { n: .5, f: { lastri: '+1' } }, h: 'Bu Lastri menamainya Yang Gagal Saja. Kucing itu sekarang sangat sehat.' }] },
// ---- menagih, babak 4
{ id: 'janjiYuni', b: [3, 4], tagih: 1, s: 'yuni', m: 'flat', t: s => s.flag.yuniCabang ? 'Yuni menyerahkan laporan bulan pertamanya sebagai pemimpin cabang. Di halaman terakhir tertulis kecil, "Terima kasih sudah ingat."' : 'Yuni meletakkan catatan di mejamu. Isinya tanggal: hari kamu menjanjikan jabatan itu.', p: [
  { l: 'Balas dengan tulisan tangan', e: { n: 1, c: 3, s: 5 }, h: 'Kamu bukan penulis yang baik. Ia menyimpannya juga.' }] },
{ id: 'tangisBocor', b: [3, 4], tagih: 1, s: 'nadia', m: 'smirk', t: 'Video di balik layar bocor: pesohor itu menangis karena sambal di jari. Nadia menulis judulnya dengan sangat hati-hati dan sangat lucu.', p: [
  { l: 'Tertawakan diri sendiri', e: { n: 1 }, h: 'Kamu merilis "Donat Air Mata Asli". Orang memaafkan yang bisa ditertawakan.' },
  { l: 'Tuntut yang menyebarkan', e: { u: -8, n: -4 }, r: 1, h: 'Kini ada dua video yang ditonton orang.' }] },
{ id: 'dimasSukses', b: [3, 4], tagih: 1, s: 'dimas', m: 'grin', t: 'Dimas mengembalikan modalmu, utuh, plus sebuah undangan: pembukaan "Cakwe Kilat".\n"Aku tidak meniru donat lagi. Aku menemukan sesuatu yang memang harus cepat."', p: [
  { l: 'Datang ke pembukaannya', e: { u: 3, U: 640000, n: 3 }, h: 'Cakwenya enak sekali. Kamu menyembunyikan rasa iri dengan memesan enam.' }] },
// ---------------- BABAK 5 ----------------
{ id: 'paspor', b: [4], urut: 1, s: 'ibu', m: 'smile', t: 'Di bandara Ibu menyelipkan plastik ke kopermu. Ragi, satu bungkus, dan selembar kertas.\n"Siapa tahu di sana raginya lain."\nKertasnya kosong. "Yang itu untuk kamu isi."', p: [
  { l: 'Bawa ragi Ibu', e: { j: 8, r: 2, f: { ragi: 1 } }, h: 'Petugas bea cukai menciumnya, lalu bertanya di mana bisa membeli donatnya.' },
  { l: 'Tinggalkan, takut ditahan petugas', e: { f: { ragi: 0 } }, h: 'Ibu mengangguk dan memasukkannya kembali ke tas. Kamu memikirkan plastik itu sepanjang penerbangan.' }] },
{ id: 'namaSusah', b: [4], s: 'vera', m: 'flat', t: 'Konsultan setempat menyarankan ganti nama. "Bolong Tengah sulit diucapkan. Bagaimana kalau Bolo?"\nDi belakangnya seorang barista sedang berlatih, "Bo-long te-ngah," dan hampir benar.', p: [
  { l: 'Tetap Bolong Tengah', e: { j: 8, n: 1 }, h: 'Kamu menempel cara membacanya di jendela. Orang mengucapkannya keras-keras sambil antre. Suaranya menyenangkan.' },
  { l: 'Pakai nama Bolo', e: { n: 3, j: -10, f: { bolo: 1 } }, r: 1, h: 'Papan namanya lebih murah. Ibu menelepon, "Bolo itu siapa?"' }] },
{ id: 'rindu', b: [4], s: 'ibu', m: 'smile', t: 'Panggilan video jam dua pagi waktu setempat. Ibu lupa selisih waktu. Atau pura-pura.\n"Kamu makan apa di situ?" Kamu makan donat. Sudah empat hari.', p: [
  { l: 'Ceritakan semuanya, pelan-pelan', e: { j: 5, r: 2 }, h: 'Satu jam. Kios buka terlambat dua puluh menit. Tidak ada pembeli yang marah pada penjual yang matanya habis menangis.' },
  { l: 'Bilang semua baik, lalu tutup', e: { u: 2, f: { sendiri: '+1' }, nanti: { id: 'ibuDatang', h: 5 } }, h: 'Ibu diam dua detik. "Ya sudah." Ibu selalu tahu panjang dua detik itu.' }] },
{ id: 'rendangKomplain', b: [4], w: 'siang', s: 'nadia', m: 'O', t: 'Seorang pembeli memegang donat rendang dengan dua tangan, bingung harus mulai dari mana. Antrean di belakangnya ikut bingung.', p: [
  { l: 'Tunjukkan cara makannya', e: { j: 5, n: 2 }, h: '"Dari pinggir, pelan, dan jangan pakai baju putih." Seluruh antrean mencatat.' },
  { l: 'Tawarkan yang manis saja', e: { u: 3, j: -3 }, h: 'Ia lega. Donat rendang itu kamu makan sendiri, dari pinggir, pelan.' }] },
{ id: 'dutaDonat', b: [4], s: 'hendra', m: 'grin', t: 'Panitia pameran kuliner mengundangmu. Mejamu di antara keju berumur dua belas tahun dan cokelat yang punya sertifikat lahir.', p: [
  { l: 'Bawa Donat Klepon', e: { j: 6, n: 3, u: -4 }, h: 'Gula merahnya muncrat ke dasi juri. Ia terdiam, menjilat dasinya, dan memberi nilai tertinggi.' },
  { l: 'Bawa yang paling aman', e: { n: 1.5, u: -3 }, h: 'Semua orang bilang enak. Tidak ada yang bertanya apa namanya.' }] },
{ id: 'mahasiswaRantau', b: [4], s: 'arul', m: 'smile', t: 'Seorang mahasiswa berdiri lama di depan kios. Lalu ia berkata, dalam bahasa Indonesia, dengan suara yang hampir pecah, "Ini wanginya kayak rumah saya."', p: [
  { l: 'Beri satu, dan kursi', e: { u: -1, j: 6, n: 2, f: { rantau: 1 } }, h: 'Ia datang tiap Jumat, lalu membawa teman, lalu teman dari teman. Kiosmu punya meja yang berbahasa Indonesia.' },
  { l: 'Tawari dia kerja paruh waktu', e: { u: -3, j: 5, r: 2, f: { rantau: 2 } }, h: 'Ia mengoreksi cara kamu melipat adonan. Neneknya juga berjualan donat.' }] },
{ id: 'mesinCepat', b: [4], s: 'hendra', m: 'smile', t: 'Ada mesin yang bisa membuat dua ribu donat per jam. Semuanya persis sama.\n"Persis sama," ulang penjualnya, seolah itu pujian.', p: [
  { l: 'Beli mesinnya', e: { u: 14, r: -9, f: { mesin: 1 }, nanti: { id: 'mesinSepi', h: 4 } }, r: 1, h: 'Dapur jadi rapi, cepat, dan sangat sunyi.' },
  { l: 'Pakai mesin untuk menguleni saja', e: { u: -4, r: 1, c: 0 }, h: 'Tangan manusia tetap yang membalik donatnya. Mesinnya terlihat tidak keberatan.' },
  { l: 'Tidak, terima kasih', e: { r: 3, j: 2 }, h: 'Penjualnya meninggalkan brosur. Brosurnya persis sama dengan brosur di meja sebelah.' }] },
{ id: 'cuacaDingin', b: [4], w: 'siang', s: 'fajar', m: 'wob', t: 'Fajar, yang ikut membantu pembukaan kios, memakai tiga jaket. Glasirnya membeku sebelum sempat menetes.\n"Kak, donatnya jadi pajangan."', p: [
  { l: 'Bagikan donat hangat dari dapur', e: { u: -3, n: 3 }, h: 'Uapnya terlihat dari ujung jalan. Orang datang untuk menghangatkan tangan dan pulang membawa sekotak.' },
  { l: 'Pasang pemanas', e: { u: -6, r: 1 }, h: 'Kios jadi tempat paling hangat di jalan itu. Fajar melepas satu jaket.' }] },
{ id: 'tawaranFranchise', b: [4], s: 'hendra', m: 'grin', t: 'Dua puluh orang ingin membeli waralaba. Uangnya banyak, dan mereka belum pernah memegang adonan.', p: [
  { l: 'Terima semuanya', e: { u: 26, r: -8, n: -1, f: { obral: 1 } }, r: 1, h: 'Peta donatmu penuh titik. Kamu tidak hafal lagi titik yang mana.' },
  { l: 'Pilih dua, latih sebulan', e: { u: 6, r: 2, n: 1 }, h: 'Salah satunya menangis di hari kedua, dan jadi yang terbaik di hari kedua puluh.' },
  { l: 'Belum', e: { r: 2 }, h: '"Kapan?" tanya mereka. Kamu menjawab, "Kalau aku sudah tidak takut."' }] },
{ id: 'surat', b: [4], s: 'gito', m: 'smile', t: 'Selembar kartu pos tiba. Tulisan Pak Gito, besar dan miring.\n"Donat di gang sekarang tidak ada yang bisa ditawar. Yang jual sudah pergi. Kapan pulang?"\nPrangkonya, tentu saja, yang paling murah.', p: [
  { l: 'Balas dengan sekotak donat', e: { u: -2, j: 5, f: { rinduPulang: '+1' } }, h: 'Ongkos kirimnya sembilan kali harga donatnya. Pak Gito pasti pingsan kalau tahu.' },
  { l: 'Tempel kartunya di kios', e: { j: 4, n: 1 }, h: 'Pembeli bertanya artinya. Kamu menerjemahkan semuanya, kecuali kalimat terakhir.' }] },
{ id: 'peniruBesar', b: [4], s: 'nadia', m: 'flat', t: 'Kolosal Donuts merilis "Donut Klepon". Warna hijaunya terlalu hijau, dan tertulis di kotaknya: "Terinspirasi oleh Asia."', p: [
  { l: 'Undang orang membandingkan', e: { n: 3, j: 4 }, h: 'Antrean pembanding mengular. Hasilnya tidak ditulis siapa pun, tapi antrean besoknya hanya di satu tempat.' },
  { l: 'Tulis surat terbuka', e: { j: 6, n: 1, f: { veraKesal: 1 } }, h: '"Klepon bukan inspirasi. Klepon itu nenek kami." Dibaca dua juta orang.' }] },
// ---- menagih, babak 5
{ id: 'ibuDatang', b: [4], tagih: 1, s: 'ibu', m: 'grin', t: 'Pintu kios terbuka. Ibu. Dengan koper, jaket pinjaman Bu Lastri, dan rantang.\n"Kebetulan lewat," katanya. Empat belas jam penerbangan.', p: [
  { l: 'Tutup kios, ajak Ibu jalan', e: { u: -8, j: 8, n: 1, f: { ibuDatang: 1 } }, h: 'Ibu mengomentari semua donat di kota itu. Dengan suara keras. Dalam bahasa Indonesia. Untungnya.' },
  { l: 'Beri Ibu celemek', e: { j: 8, r: 4, f: { ibuDatang: 1 } }, h: 'Dalam satu jam Ibu sudah mengatur antrean dengan bahasa isyarat dan sendok kayu.' }] },
{ id: 'mesinSepi', b: [4], tagih: 1, s: 'fajar', m: 'frown', t: 'Fajar memegang dua donat dari mesin. "Kak, aku tidak bisa membedakan mana yang kubuat dan mana yang tidak."\nIa tidak sedang memuji.', p: [
  { l: 'Matikan mesinnya', e: { u: -9, r: 7, j: 3, f: { mesin: 0 } }, h: 'Dapur kembali berisik. Seseorang menjatuhkan loyang. Semua orang bertepuk tangan.' },
  { l: 'Nanti juga terbiasa', e: { r: -5, u: 6 }, r: 1, h: 'Ia memang terbiasa. Itu yang terjadi.' }] },
{ id: 'veraMakan', b: [4], jika: s => s.hb >= 6, s: 'vera', m: 'smile', t: 'Vera muncul lagi, sendirian, tanpa map. Ia memesan satu donat dan menghabiskannya. Seluruhnya.\n"Jangan bilang siapa-siapa," katanya.', p: [
  { l: 'Tanya kenapa ia pindah ke Kolosal', e: { r: 1, f: { vera: 3 } }, h: '"Aku dulu punya toko roti. Lalu datang seseorang membawa koper." Ia membersihkan jarinya. "Sampai ketemu lagi."' },
  { l: 'Tersenyum saja', e: { n: .5, f: { vera: 2 } }, h: 'Ia membalas senyum. Kalian sama-sama tahu itu bukan kunjungan terakhir.' }] },
// ---------------- MUSIM KEDUA, BABAK 6 ----------------
// k: kesetiaan pelanggan, t: tenaga Ibu, m: ilmu murid ('nama.g/h/l' atau 'semua.g/h/l')
{ id: 'bramDatang', b: [5], urut: 1, s: 'bram', m: 'smirk', t: 'Seorang laki-laki berjas ungu membeli satu donatmu, menyinarinya dengan alat kecil, lalu menunggu bunyi bip.\n"Tekstur tersimpan," kata Bram dari Kolosal. "Jangan tersinggung. Kami hanya meniru yang bagus."', p: [
  { l: 'Bungkuskan satu lagi untuk alatnya', e: { n: 2 }, h: 'Ia membayar penuh. Alatnya berbunyi sekali lagi, kali ini seperti tersedak.' },
  { l: 'Tanya, alat itu bisa mengukur apa saja', e: { f: { bramTahu: 1 }, r: 1.5 }, h: '"Berat, warna, gula, kilap." Ia menggulir layarnya. "Tidak ada kolom untuk yang lain." Kamu mencatat kalimat itu.' },
  { l: 'Suruh ia mencicipi dengan mulut', e: { k: 3, f: { bramCicip: 1 } }, h: 'Ia memandang donat itu lama, seperti orang yang lupa caranya. Pembeli lain tertawa, lalu ikut membeli.' }] },
{ id: 'arulIntai', b: [5], urut: 2, s: 'arul', m: 'smile', t: 'Arul, sekarang kelas tujuh, melapor membawa buku tulis bergaris.\n"Kolosal suka mendatangi tempat yang kemarin paling ramai, Kak. Yang ditiru juga cuma yang paling sering laku." Ia menutup bukunya. "Upahku dua donat."', p: [
  { l: 'Bayar dua donat', e: { n: 1 }, h: 'Ia menghitungnya dua kali. "Pas. Senang berbisnis dengan Kakak."' },
  { l: 'Bayar tiga, minta laporan rutin', e: { u: -1, n: 1.5, k: 2, f: { arulRutin: 1 } }, h: 'Mulai besok ia lewat tiga tempat sebelum sekolah. Buku tulisnya diberi judul RAHASIA, dengan huruf besar sekali.' }] },
{ id: 'gitoUngu', b: [5], urut: 3, s: 'gito', m: 'frown', t: 'Pak Gito berdiri di depanmu memegang boks ungu, seperti orang tertangkap basah.\n"Harganya separuh," katanya. "Saya cuma mau tahu rasanya kalah menawar."', p: [
  { l: 'Tanya rasanya bagaimana', e: { k: 4, r: 1 }, h: '"Enak," katanya jujur. "Tapi habis itu saya tidak ingat apa-apa." Ia membeli satu punyamu untuk mengingat.' },
  { l: 'Tukar boksnya dengan punyamu', e: { u: -2, n: 2, k: 2 }, h: 'Ia pulang dengan boksmu. Boks ungu itu kamu pakai mengganjal pintu, dan ukurannya pas sekali.' }] },
{ id: 'lastriArisan', b: [5], s: 'lastri', m: 'O', t: 'Bu Lastri salah pesan. Empat puluh donat ungu sudah berjajar di meja arisan, dan ibu-ibu mengira itu buatanmu.\n"Ibu kira cabangmu," katanya. "Bungkusnya mirip. Ibu tidak pakai kacamata."', p: [
  { l: 'Antar empat puluh punyamu sekarang', e: { u: -9, k: 7, n: 1 }, h: 'Kedua nampan disandingkan. Yang ungu habis setengah, yang satu lagi habis bersama remahnya.' },
  { l: 'Biarkan, minta pendapat mereka', e: { r: 3, k: -2 }, h: 'Kamu mendapat sebelas masukan, dua resep keluarga, dan satu tawaran perjodohan.' },
  { l: 'Tempel tulisan "bukan buatan kami"', e: { n: -1, k: 2 }, h: 'Tulisannya rapi. Suasana arisannya tidak.' }] },
{ id: 'dimasDitawar', b: [5], s: 'dimas', m: 'flat', t: 'Dimas menelepon. Kolosal menawarinya jabatan: Kepala Peniruan.\n"Gajinya besar," katanya. "Katanya aku punya pengalaman." Ia diam sebentar. "Itu pujian bukan, sih?"', p: [
  { l: 'Ajak dia membantumu', e: { u: -7, k: 5, f: { dimasPihak: 1 }, nanti: { id: 'dimasBocor', h: 4 } }, h: 'Ia datang sejam kemudian, masih berjaket kuning. "Aku menolak mereka duluan," katanya, "supaya kamu tidak bisa membatalkan."' },
  { l: 'Terserah kamu, ambil saja kalau perlu', e: { n: 1.5, nanti: { id: 'dimasBocor', h: 5 } }, h: '"Kamu tidak marah?" Kamu bilang tidak. Itu ternyata lebih berat baginya daripada dimarahi.' }] },
{ id: 'ulasanKembar', b: [5], s: 'nadia', m: 'smirk', t: 'Dua belas ulasan buruk muncul dalam satu malam. Semuanya salah mengeja kata yang sama: "kecewah".\nNadia mengirimkannya kepadamu dengan satu kalimat. "Dua belas orang, satu jempol."', p: [
  { l: 'Balas semuanya dengan ramah', e: { n: 3 }, h: '"Maaf Kakak kecewah. Kami tunggu, donatnya kami ganti." Balasan itu lebih terkenal daripada ulasannya.' },
  { l: 'Laporkan akunnya', e: { n: 1, k: 1 }, h: 'Sembilan akun dihapus. Tiga sisanya ternyata orang sungguhan yang memang kecewah.' },
  { l: 'Bikin donat bernama Kecewah', e: { u: -4, n: 2, viral: 3 }, r: 1, h: 'Gula halusnya sengaja ditabur miring. Orang mengantre untuk kecewah.' }] },
{ id: 'bramMesin', b: [5], s: 'bram', m: 'wob', t: 'Mesin Kolosal di seberang macet jam tujuh pagi. Dua ratus orang mengantre, dan Bram menyeberang tanpa jasnya.\n"Kami butuh orang yang bisa menggoreng," katanya. "Pakai tangan."', p: [
  { l: 'Kirim satu orang, minta bayaran wajar', e: { u: 12, n: 1.5 }, h: 'Antrean ungu itu melihat donat dibalik satu per satu. Besoknya sebagian dari mereka mengantre di tempatmu.' },
  { l: 'Undang antreannya ke tempatmu', e: { k: 6, n: 1, u: 4 }, h: 'Dua ratus orang menyeberang seperti pawai. Bram memegangi pintunya sendiri supaya tidak tertutup angin.' },
  { l: 'Ucapkan turut prihatin', e: { k: 1 }, h: 'Kamu mengucapkannya dengan tulus. Hampir.' }] },
{ id: 'kasirUngu', b: [5], s: 'fajar', m: 'smile', t: 'Fajar mampir membawa berita: tiga pegawai Kolosal makan siang di lapakmu setiap hari. Mereka membuka seragam ungunya dulu.', p: [
  { l: 'Beri harga pegawai', e: { u: -2, k: 4, n: 1, f: { pegawaiUngu: 1 } }, h: '"Kami juga punya harga pegawai di sana," bisik salah satunya. "Tidak ada yang memakai."' },
  { l: 'Tanya rahasia dapurnya', e: { n: -1.5, f: { bramTahu: 1 } }, r: 1, h: 'Mereka saling pandang. "Rahasianya, tidak ada yang boleh mencicipi." Suasananya jadi sedih.' }] },
{ id: 'spandukIbu', b: [5], s: 'ibu', m: 'smirk', t: 'Ibu memasang spanduk buatannya sendiri di depan gang. Tulisannya, YANG ASLI SUDAH BANGUN DARI JAM TIGA.\nHurufnya miring semua. Kata terakhirnya turun ke baris bawah karena tidak muat.', p: [
  { l: 'Cetak ulang untuk tiga tempat', e: { u: -5, k: 5, n: 1 }, h: 'Percetakan menawarkan merapikan hurufnya. Kamu minta dicetak persis miringnya.' },
  { l: 'Biarkan satu itu saja', e: { n: 2 }, h: 'Orang berfoto di bawahnya. Ibu berdiri agak jauh, menghitung sampai enam belas.' }] },
{ id: 'veraTelepon', b: [5], urut: 8, s: 'vera', m: 'smile', t: 'Vera menelepon dari nomor yang tidak kamu kenal. "Aku sudah keluar dari Kolosal," katanya. "Acara adu cicip itu ide mereka. Mereka pikir juri itu alat ukur."\nIa berhenti sebentar. "Juri itu orang. Tiap orang lapar akan sesuatu yang berbeda."', p: [
  { l: 'Tanya kenapa ia membantu', e: { r: 2, f: { veraBaik: 1 } }, h: '"Karena waktu tokoku dibeli, tidak ada yang meneleponku," katanya. Lalu, dengan suara lain, "Jangan sajikan tiga donat yang sama rasanya."' },
  { l: 'Ajak dia mampir', e: { n: 1, k: 2, f: { veraBaik: 1 } }, h: '"Nanti," katanya. Ia tidak pernah memakai kata itu selama bekerja membawa koper.' }] },
{ id: 'resepAnyar', b: [5], s: 'yuni', m: 'flat', t: s => (['raja', 'hampa'].includes(s.asal) ? 'Yuni mampir setelah mengurus kantor.' : 'Yuni mampir sepulang kerja, dan langsung mencuci tangan.') + ' "Mereka menyimpan semua donat kita di gudang data," katanya. "Yang belum mereka punya cuma yang belum kita buat."', p: [
  { l: 'Libur setengah hari untuk meracik', e: { u: -10, r: 5 }, h: 'Kalian mencoba sembilan gabungan. Delapan dimakan sambil meringis. Yang satu membuat semua orang diam.' },
  { l: 'Lanjut jualan, racik malam-malam', e: { r: 2, n: -.5 }, h: 'Lampu dapurmu menyala sampai jam satu. Tetangga mengira kamu sedang jatuh cinta.' }] },
{ id: 'dimasBocor', b: [5], tagih: 1, s: 'dimas', m: 'grin', t: s => s.flag.dimasPihak ? 'Dimas pulang dari "melihat-lihat" gerai ungu dengan tangan di saku.\n"Mereka baru sadar cakwe itu ada," katanya. "Kubilang susah sekali ditiru. Sekarang tiga orang sedang mengukur cakwe."' : 'Dimas ternyata menolak tawaran itu. "Di kontraknya tertulis aku dilarang punya ide sendiri," katanya. "Aku memang jarang punya, tapi tidak mau dilarang."', p: [
  { l: 'Traktir dia makan malam', e: { u: -2, k: 5, r: 1 }, h: 'Kalian makan di warung yang dulu kalian perebutkan pelanggannya. Yang membayar akhirnya undian.' }] },
// ---------------- BABAK 7 ----------------
{ id: 'hariDaftar', b: [6], urut: 1, s: 'yuni', m: 'smile', t: 'Hari pertama Sekolah Donat. Yang mendaftar seratus dua orang, yang datang jam tiga pagi empat.\n"Berarti seleksinya sudah selesai," kata Yuni.\nWati membawa kalkulator. Bagas membawa sarapan untuk semua. Pak Harun sudah duduk sejak jam dua.', p: [
  { l: 'Mulai dari menguleni bersama', e: { m: { 'semua.g': 3 } }, h: 'Empat adonan, empat bentuk. Yang satu menempel di langit-langit, dan tidak ada yang mengaku.' },
  { l: 'Suruh mereka makan dulu sampai kenyang', e: { u: -1, m: { 'semua.l': 3 } }, h: '"Kalian harus tahu rasanya jadi pembeli," katamu. Bagas bertanya apakah pelajaran ini bisa diulang.' }] },
{ id: 'veraDiBelakang', b: [6], urut: 2, s: 'vera', m: 'flat', t: 'Murid keempat duduk paling belakang, memakai topi, dan menulis namanya hanya "V."\nKamu mengenali cara duduknya. Dulu ada koper di sebelah kursi itu.\n"Toko rotiku dulu bukan bangkrut," kata Vera. "Aku yang berhenti percaya."', p: [
  { l: 'Di sini semua mulai dari mencuci loyang', e: { m: { 'vera.l': 7 }, f: { veraMaaf: 1 } }, h: 'Ia mencuci empat belas loyang tanpa melepas jam tangannya. Loyang kelima belas, jamnya dilepas.' },
  { l: 'Tanya apa Kolosal yang mengirimnya', e: { m: { 'vera.h': 4 }, f: { veraMaaf: 0 } }, h: '"Kalau iya, aku tidak akan duduk di belakang." Jawaban yang bagus. Kamu tetap memindahkannya ke depan.' }] },
{ id: 'watiHitung', b: [6], s: 'wati', m: 'wob', t: 'Wati menghitung uang laci untuk kelima kalinya. Hasilnya sama.\n"Dulu di bank, salah seribu saja saya tidak pulang," katanya. "Donat sisa itu rasanya seperti salah seribu, tapi bisa menatap balik."', p: [
  { l: 'Ajak dia sengaja menyisakan tiga', e: { u: -1, m: { 'wati.h': 9 } }, h: 'Tiga donat itu kalian makan sambil duduk di lantai. Langit tidak runtuh. Wati memeriksanya sebentar, untuk memastikan.' },
  { l: 'Puji ketelitiannya', e: { m: { 'wati.l': 6, 'wati.g': 3 } }, h: 'Besoknya ia menyapa pembeli lebih dulu. Suaranya kecil, tapi angkanya tepat.' }] },
{ id: 'bagasGosong', b: [6], s: 'bagas', m: 'O', t: 'Dapur berasap. Dari dalam asap itu keluar Bagas, tersenyum, membawa loyang berisi arang berbentuk donat.\n"Aku sambil mengantar pesanan sebelah, Kak. Kukira sempat."', p: [
  { l: 'Hukumannya, berdiri di depan wajan sejam', e: { m: { 'bagas.g': 9 } }, h: 'Tidak menggoreng apa-apa, hanya melihat minyak. Menit ke empat puluh ia berkata, "Oh. Minyaknya berubah suara."' },
  { l: 'Jadikan bahan pelajaran untuk semua', e: { m: { 'semua.g': 3, 'bagas.l': 2 } }, h: 'Empat orang mengelilingi arang itu seperti menjenguk. Pak Harun melepas topinya.' },
  { l: 'Antar pesanan itu lebih menguntungkan', e: { u: 5, m: { 'bagas.g': -4 } }, r: 1, h: 'Bagas mengantar dengan hebat. Dapurnya masih berbau pelajaran yang tidak jadi.' }] },
{ id: 'harunJadwal', b: [6], s: 'harun', m: 'flat', t: 'Pak Harun menempel jadwal di dinding. Goreng 04.10. Angkat 04.13. Tabur 04.16.\n"Tiga puluh satu tahun saya tidak pernah terlambat," katanya. "Tapi tidak ada penumpang yang pernah bilang keretanya enak."', p: [
  { l: 'Ajak dia menunggui pembeli sampai menggigit', e: { m: { 'harun.l': 8 } }, h: 'Seorang ibu menggigit, lalu memejamkan mata. Pak Harun melihat jamnya, lalu menurunkan tangannya tanpa mencatat.' },
  { l: 'Pakai jadwalnya untuk semua orang', e: { m: { 'semua.h': 2, 'harun.h': 4 } }, h: 'Bagas membacanya keras-keras seperti pengumuman stasiun. Pak Harun pura-pura tidak senang.' }] },
{ id: 'rebutKompor', b: [6], s: 'yuni', m: 'frown', t: 'Wati dan Bagas berebut kompor. Yang satu bilang giliran, yang satu bilang buru-buru.\nVera menawarkan membuat perjanjian tertulis. Pak Harun sudah meniup peluit.', p: [
  { l: 'Biarkan mereka mengaturnya sendiri', e: { m: { 'semua.l': 4 } }, r: 1, h: 'Butuh empat puluh menit dan satu loyang korban. Hasilnya, giliran memakai jam pasir. Tidak ada yang ingat siapa yang menang.' },
  { l: 'Atur gilirannya olehmu', e: { m: { 'semua.g': 2 } }, h: 'Beres dalam semenit. Besoknya mereka datang lagi menanyakan giliran menyapu.' }] },
{ id: 'ibuMenguji', b: [6], urut: 7, s: 'ibu', m: 'smile', t: 'Ibu datang mengajar satu jam. Tangannya menakar tanpa melihat.\n"Gulanya berapa, Bu?" tanya Wati, pulpennya siap.\n"Segini."\n"Segini itu berapa?"\nIbu memandang telapak tangannya, seolah baru pertama kali ditanya. Tangan itu sedikit gemetar.', p: [
  { l: 'Timbang diam-diam segenggam gula Ibu', e: { m: { 'semua.h': 3 }, f: { tanganIbu: 1 } }, h: 'Tiga genggam, tiga angka yang berbeda. Rasanya sama semua. Wati menutup bukunya pelan-pelan.' },
  { l: 'Antar Ibu duduk, bawakan teh', e: { m: { 'semua.l': 3 }, n: 1, f: { tanganIbu: 1 } }, h: '"Ibu tidak capek," kata Ibu. Tehnya habis sebelum kalimatnya selesai.' }] },
{ id: 'veraHarga', b: [6], s: 'vera', m: 'smirk', t: 'Vera menaikkan harga di lapaknya tanpa bilang, dan untungnya memang naik. Seorang pelajar pergi setelah menghitung koinnya dua kali.\n"Secara angka," kata Vera, lalu tidak meneruskan kalimatnya.', p: [
  { l: 'Tanya siapa nama pelajar itu', e: { m: { 'vera.l': 9 } }, h: 'Ia tidak tahu. Besoknya ia tahu. Namanya Sinta, sukanya kacang, dan uang sakunya tujuh ribu.' },
  { l: 'Biarkan, untungnya bagus', e: { u: 9, n: -2, m: { 'vera.l': -4 } }, r: 1, h: 'Angkanya cantik. Kursi di depan lapaknya lebih sering kosong.' }] },
{ id: 'cucuHarun', b: [6], s: 'harun', m: 'smile', t: 'Pak Harun membawa cucunya, umur lima tahun, yang bertanya kenapa Kakek sekolah lagi.\nPak Harun membuka mulut, lalu menutupnya, lalu melihat ke arahmu.', p: [
  { l: 'Karena Kakek pintar', e: { m: { 'harun.l': 5 }, n: 1, f: { harunCucu: 1 } }, h: '"Kalau pintar kenapa sekolah?" Kalian bertiga memikirkannya sambil makan donat.' },
  { l: 'Karena keretanya sudah sampai', e: { m: { 'harun.l': 4, 'harun.h': 4 }, f: { harunCucu: 1 } }, h: 'Pak Harun tertawa sampai kacamatanya melorot. Belum ada yang pernah mendengarnya tertawa.' }] },
{ id: 'muridKabur', b: [6], s: 'bagas', m: 'flat', t: 'Bagas tidak datang dua hari. Hari ketiga ia muncul membawa surat pengunduran diri yang ditulis di belakang resi paket.\n"Aku yang paling jelek di kelas, Kak."', p: [
  { l: 'Ceritakan seratus donat pertamamu', e: { m: { 'bagas.g': 6, 'bagas.h': 5 } }, h: 'Kamu bercerita tentang wajan yang muat enam dan subuh yang tidak mau menunggu. Resi itu ia lipat jadi perahu.' },
  { l: 'Tunjukkan siapa yang paling dicari pembeli', e: { m: { 'bagas.l': 6, 'bagas.g': 3 } }, h: 'Tujuh orang hari itu bertanya, "Mas yang ribut itu ke mana?" Bagas mendengarnya dari balik pintu.' }] },
{ id: 'malamUjian', b: [6], urut: 9, s: 'yuni', m: 'smirk', t: 'Besok ujiannya. Yuni sudah menyiapkan kursi lipat di seberang jalan, satu termos, dan satu koran.\n"Kakak duduk di situ dari subuh sampai sore," katanya. "Tidak boleh menyeberang. Saya sudah bicara dengan tukang parkir."', p: [
  { l: 'Minta mereka tidur lebih awal', e: { m: { 'semua.l': 2, 'semua.g': 1 } }, h: 'Tidak ada yang tidur. Tapi mereka tidak tidur di rumah masing-masing, dan itu sudah kemajuan.' },
  { l: 'Latihan sekali lagi sampai malam', e: { m: { 'semua.g': 2, 'semua.h': 1 } }, h: 'Jam sebelas Wati menguap untuk pertama kalinya di depan orang lain. Semua orang bertepuk tangan.' }] },
// ---------------- BABAK 8 ----------------
{ id: 'ibuBerhenti', b: [7], urut: 1, s: 'ibu', m: 'smile', t: 'Ibu melipat celemeknya menjadi empat dan meletakkannya di meja.\n"Bulan ini terakhir, ya. Pinggang Ibu sudah pernah ke mana-mana duluan."\nKamu bertanya resep donat pertamanya, yang dulu, sebelum semua ini. Ibu tersenyum. "Tidak pernah ditulis. Siapa sangka ada yang tanya."', p: [
  { l: 'Kita susun lagi, Bu. Pelan-pelan', e: { t: 5, r: 2 }, h: 'Ibu mengangguk, lalu mengambil celemeknya lagi. "Ya sudah. Sampai ketemu saja."\nLima takaran, dan semuanya hanya tinggal di ingatan orang.' },
  { l: 'Tanya siapa saja yang dulu memakannya', e: { n: 2, r: 1 }, h: '"Lastri. Gito. Sama Hendra, dulu ia kos di sini, kurus sekali." Ibu menghitung dengan jari. "Ingatan mereka jangan dipercaya semua."' }] },
{ id: 'uangDitolak', b: [7], urut: 2, s: 'ibu', m: 'flat', t: 'Kamu menawarkan merenovasi dapur. Kompor baru, lantai baru, orang yang membantu.\nIbu melihat amplopmu seperti melihat tamu yang salah rumah. "Dapur ini dari dulu hidup dari nampannya sendiri."', p: [
  { l: 'Simpan amplopnya, pakai uang nampan', e: { t: 3, n: 1 }, h: 'Kaleng biskuit itu dibuka. Isinya uang receh, satu kancing, dan peniti. "Nah," kata Ibu. "Ini baru modal."' },
  { l: 'Ganti lampunya saja, diam-diam', e: { t: 6, u: -12 }, h: 'Ibu tidak berkata apa-apa. Tapi malam itu ia membaca koran sampai habis, termasuk iklannya.' }] },
{ id: 'mengakuLupa', b: [7], urut: 5, s: 'ibu', m: 'smirk', t: s => 'Kamu membacakan catatanmu. Ada yang tidak cocok satu sama lain. Ibu mendengarkan sambil mengupas kentang.\n' + PENGAKUAN[s.tkr ? s.tkr.lupa : 'gito'], p: [
  { l: 'Tandai di buku catatan', e: { r: 1, f: { tahuLupa: 1 } }, h: 'Kamu menulis tanda bintang kecil di sebelah namanya. Ingatan yang salah itu tidak kamu coret. Sayang.' }] },
{ id: 'fotoLama', b: [7], s: 'lastri', m: 'smile', t: 'Bu Lastri membawa foto. Ibu, dua puluh sekian tahun lebih muda, memegang nampan, dan di belakang kakinya ada anak kecil yang mengintip.\n"Itu kamu," katanya. "Tidak mau lepas dari rok ibumu. Ke mana-mana diseret."', p: [
  { l: 'Tanya itu hari apa', e: { n: 1, t: 2, f: { fotoIbu: 1 } }, h: '"Hari pertama Ibumu jualan." Bu Lastri membalik fotonya. Di belakangnya tertulis satu tanggal, awal tahun ajaran.' },
  { l: 'Tempel di dinding dapur', e: { t: 6 }, h: 'Ibu membetulkan letaknya setiap kali lewat. Fotonya sudah lurus sejak tadi.' }] },
{ id: 'radioSubuh', b: [7], s: 'ibu', m: 'grin', t: 'Jam tiga pagi radio dapur menyala sendiri. Lagu lama. Ibu tahu semua liriknya, kecuali bagian reff.\nTangannya menguleni mengikuti ketukan, dan adonannya, untuk pertama kali minggu ini, tidak lengket.', p: [
  { l: 'Ikut bernyanyi', e: { t: 5, r: 2 }, h: 'Kamu juga tidak tahu reff-nya. Kalian bersenandung di bagian yang sama.' },
  { l: 'Perhatikan tangannya', e: { r: 2, f: { ketukan: 1 } }, h: 'Empat ketukan, lipat, putar. Kamu menghitungnya sampai lagunya habis, lalu mengulanginya tanpa lagu.' }] },
{ id: 'ibuPusing', b: [7], s: 'lastri', m: 'frown', jika: s => s.tkr && s.tkr.tenaga < 60, t: 'Bu Lastri menarikmu ke samping. "Ibumu tadi pegangan meja. Lama. Waktu Ibu tanya, katanya sedang mengukur meja."', p: [
  { l: 'Tutup sehari, temani Ibu', e: { t: 26, u: -14, n: 1 }, h: 'Kalian menonton sinetron tanpa suara. Ibu masih hafal cara menebak dialognya, dan masih sering benar.' },
  { l: 'Pindahkan kursi ke dekat kompor', e: { t: 9 }, h: 'Ibu duduk di situ sambil memberi perintah. Suaranya sampai ke pos ronda.' }] },
{ id: 'muridMampir', b: [7], s: 'vera', m: 'smile', t: 'Vera, Wati, Bagas, dan Pak Harun datang bersamaan jam tiga pagi, membawa celemek masing-masing.\n"Kami dengar ada yang butuh tangan," kata Vera. Ia melepas jam tangannya tanpa disuruh.', p: [
  { l: 'Biarkan Ibu yang memimpin mereka', e: { t: -4, n: 3, f: { ibuPimpin: 1 } }, h: 'Ibu menunjuk, mereka bergerak. Bagas dipanggil "Nak", Pak Harun juga.' },
  { l: 'Suruh Ibu duduk, mereka yang kerja', e: { t: 14, n: 1 }, h: 'Ibu bertahan duduk enam menit. Itu rekor.' }] },
{ id: 'bramMakan', b: [7], s: 'bram', m: 'flat', t: 'Bram muncul di Warung Bu Nur tanpa jas dan tanpa alatnya. Ia membeli satu donat dan memakannya sambil berdiri.\n"Yang seperti ini," katanya pelan, "tidak ada di gudang kami."', p: [
  { l: 'Beri tahu jam sekolah donat', e: { n: 2, f: { bramMurid: 1 } }, h: '"Jam tiga," katanya mengulang. "Pagi." Ia menulisnya di telapak tangan seperti anak sekolah.' },
  { l: 'Ambilkan kursi', e: { n: 1.5, t: 1 }, h: 'Ia duduk, dan tidak menyinari apa pun. Bu Nur menagihnya dua kali karena tidak kenal.' }] },
{ id: 'liburIbu', b: [7], s: 'ibu', m: 'flat', t: 'Kamu menghitung. Sejak kamu lahir, Ibu belum pernah libur di hari Minggu.\n"Libur itu ngapain?" tanya Ibu, sungguh-sungguh.', p: [
  { l: 'Antar Ibu ke pantai', e: { t: 18, u: -20, f: { ibuLibur: 1 } }, h: 'Ibu duduk menghadap laut dan menebak berapa donat yang laku kalau dijual di situ. Tebakannya masuk akal.' },
  { l: 'Duduk di teras, tidak melakukan apa-apa', e: { t: 14, f: { ibuLibur: 1 } }, h: 'Dua puluh menit. Lalu kalian menyapu teras itu berdua.' }] },
{ id: 'gitoSalinan', b: [7], s: 'gito', m: 'smirk', t: 'Pak Gito ingin satu salinan resepnya, kalau sudah jadi. Ia bersedia membayar.\n"Seribu," katanya, dan menunggu.', p: [
  { l: 'Setuju, seribu', e: { U: 1000, n: 1.5, f: { gitoResep: 1 } }, h: 'Ia terdiam. Seumur hidup belum pernah ada yang langsung setuju. Ia terlihat hampir kecewa.' },
  { l: 'Sepuluh ribu, tidak kurang', e: { U: 5000, n: 2, f: { gitoResep: 1 } }, h: 'Kalian menawar selama setengah jam dan bertemu di lima ribu. Pak Gito pulang sambil bersiul.' }] },
{ id: 'malamTerakhir', b: [7], urut: 11, s: 'ibu', m: 'smile', t: 'Ibu mencuci wajan yang sudah bersih.\n"Besok Ibu cicip, ya," katanya. "Jangan dibagus-baguskan. Yang dulu itu juga tidak bagus. Cuma pas."', p: [
  { l: 'Cek lagi buku catatan', e: { r: 1 }, h: 'Kamu membaca ulang semua ingatan itu. Tiga orang, lima takaran, satu dapur yang sama.' },
  { l: 'Uleni sekali lagi, bersama Ibu', e: { t: -3, r: 3 }, h: 'Tepung di dahinya, tepung di dahimu. Tidak ada yang bilang apa-apa, dan tidak ada yang perlu.' }] },
];
export const cari = Object.fromEntries(CERITA.map(c => [c.id, c]));
export const isiTeks = (t, s) => String(typeof t === 'function' ? t(s) : t).replace(/\{N\}/g, s.nama || 'Kamu').replace(/\{U\}/g, s.usaha || 'Donatmu').replace(/\{D\}/g, s.buku[0] ? s.buku[0].nama : 'donatmu');
/* cerita untuk hari ini: yang ditagih dulu, lalu yang berurut, lalu acak yang belum pernah */
export function pilihCerita(s, acak) {
  if (s.mode !== 'cerita') return null; const i = s.nanti.findIndex(n => n.h <= s.hari && cari[n.id] && cari[n.id].b.includes(s.b) && !s.pernah[n.id]); if (i >= 0) { const [n] = s.nanti.splice(i, 1); return n.id; } s.nanti = s.nanti.filter(n => !(n.h <= s.hari && (!cari[n.id] || !cari[n.id].b.includes(s.b)) && n.h < s.hari - 3));
  const u = CERITA.find(c => c.b.includes(s.b) && c.urut && c.urut <= s.hb && !s.pernah[c.id]); if (u) return u.id;
  const l = CERITA.filter(c => c.b.includes(s.b) && !c.tagih && !c.urut && !s.pernah[c.id] && (!c.jika || c.jika(s))); return l.length ? l[acak() * l.length | 0].id : null;
}
