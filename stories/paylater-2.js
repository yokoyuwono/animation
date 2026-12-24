// ============================================================
//  PAYLATER VS MENABUNG (versi baru) — Gang Tanggal Tua
//  Naskah: stories/paylater-2.naskah.md (draf 3) · suara: audio/paylater-2 (Gemini Charon).
//  Semua gerak dijangkar ke KATA (di('kunci', 0, ...)), bukan ke detik; letak tiap kata diambil dari WAKTU_KATA.
// ============================================================
const SP = {
  'p1-1': 'Lima tahun kerja, Arif pulang membawa kunci rumah. Reza pulang membawa ha pe retak.',
  'p1-2': 'Itu pun cicilannya belum lunas.',
  'p1-3': 'Padahal gaji mereka sama persis. Andaikan waktu diputar balik, siapa yang mengambil uang Reza? Ayo kita lihat!',
  'p2-j': 'Lima tahun lalu, uang itu masih ada. Di Gang Tanggal Tua, gaji mereka lima juta, dan setelah bayar kos dan makan, sisanya sama-sama satu juta.',
  'p2-1': 'Di tangan Reza, sisa sejuta itu belum pernah sempat menginap, sebab orangnya murah hati. Tiap gajian, satu gang ikut kenyang.',
  'p2-2': 'Di tangan Arif, uangnya masuk ke celengan ayam yang punya nama sekaligus jabatan. Bendahara.',
  'p2-3': 'Bu Kos hafal keduanya, dan Andi yang baru datang menjelajah pun langsung dia catat. Nama, asal, dan kemampuan bayarnya.',
  'p2-4': 'Yang luput hanya satu, warga yang baru pindah ke ujung gang. Badannya kecil, warnanya merah, dan sopannya luar biasa.',
  'p3-s': 'Yang paling mahal di konter ini bukan ha pe-nya, tapi satu kata yang ditulis paling besar di dinding. "Cuma."',
  'p3-j': 'Besoknya Reza yang penasaran mendatangi rumah warga baru itu, sebuah konter ha pe. Katanya cuma mau lihat-lihat.',
  'p3-1': 'Di etalase ada ha pe impiannya seharga empat juta, sedangkan isi dompet Reza tinggal selembar. Struk parkir.',
  'p3-2': 'Tombol kecil di sebelah kasir langsung melambaikan tangan dan bertanya dengan sopan sekali. "Mau bayar nanti saja, Kak?"',
  'p3-3': 'Cicilannya dua belas kali, sebulan cuma empat ratus ribu. Reza mendengar semuanya kecuali bagian dua belas kalinya.',
  'p3-4': 'Kalau dikalikan jadi empat juta delapan ratus ribu, tapi siapa yang sempat berhitung di depan ha pe baru?',
  'p3-5': 'Jadi Reza memencetnya sekali, dan tombol itu tersenyum. Kalau dilihat baik-baik, badannya bertambah besar sedikit.',
  'p3-o': 'Barang apa yang pernah kamu beli gara-gara kata "cuma"? Tulis saja di komentar. Tombolnya tidak akan marah, dia ramah.',
  'p4-s': 'Penghuni kamar ini punya sepatu baru, tiket ve i pe, dan monitor besar. Yang tidak dia punya cuma uang.',
  'p4-j': 'Tombol itu merasa sudah akrab, jadi ikut pulang ke kamar Reza, lalu minta tempat duduk sendiri.',
  'p4-1': 'Waktu Reza melirik sepatu, si tombol bayar nanti berbisik, "cuma dua ratus dua puluh ribu." Sepatunya memang ringan sekali.',
  'p4-2': 'Habis sepatu, giliran tiket konser. Reza beli dua, satu untuk Arif, sebab uang nanti rasanya seperti ditraktir orang lain.',
  'p4-3': 'Di bulan keenam cicilannya ada di tiga aplikasi, dan semuanya terasa kecil sampai Reza iseng menjumlahkannya. Satu koma dua juta.',
  'p4-4': 'Itu masih di bawah tiga puluh persen gajinya, batas yang sering disebut aman. Masalahnya, sisa gaji Reza cuma satu juta.',
  'p4-5': 'Reza menoleh ke tombol itu untuk protes, tapi harus mendongak dulu. Sekarang dia setinggi lemari.',
  'p4-o': 'Berani menjumlahkan semua cicilanmu hari ini? Bandingkan dengan sisa gajimu ya, bukan dengan gajinya.',
  'p5-s': 'Jam dua pagi, laki-laki paling hemat di gang ini hampir memencet tombol bayar nanti. Yang mencegahnya seekor ayam.',
  'p5-j': 'Cahaya tombol itu tembus ke kamar sebelah, jadi Arif tidak bisa tidur. Apalagi Reza baru mengirim foto konser mereka.',
  'p5-1': 'Ha pe Arif sudah tua, jadi di foto konsernya penyanyinya mirip jemuran. Di foto Reza, keringat penyanyinya saja kelihatan.',
  'p5-2': 'Lagi pula, menurut o je ka, paylater di bank saja sudah tiga puluh lima koma lima juta rekening. Arif merasa hanya dia yang belum diajak.',
  'p5-3': 'Tahu-tahu jarinya sudah di atas tombol, dan dia merasa ada yang menonton. Dari atas meja, Bendahara si celengan ayam tidak berkedip.',
  'p5-4': 'Arif batal memencet, lalu bermimpi ayam itu pecah, jadi paginya dia membeli ha pe bekas, dua juta, tunai. Bendahara tetap tersinggung.',
  'p5-5': 'Baterainya habis tiap magrib, fotonya tetap kalah, dan Arif tetap iri. Tapi ha pe itu tidak pernah menagih siapa-siapa.',
  'p5-k': 'Di kamar sebelah, ha pe yang satunya mulai berbunyi.',
  'p5-o': 'Siapa yang biasanya mencegah kamu waktu jarimu sudah di atas tombol beli? Arif punya ayam. Kamu punya siapa?',
  'p6-s': 'Setiap pagi ha pe Reza penuh sapaan manis, seperti orang yang baru punya pacar. Reza tidak punya pacar. Dia punya cicilan.',
  'p6-j': 'Awalnya sehari sekali, lama-lama tiap jam, sampai di warung pun Reza pura-pura tidak kenal ha pe-nya sendiri.',
  'p6-1': 'Tiap bulan bayarannya kurang dua ratus ribu, jadi telat, lalu kena denda. Tombol bayar nantinya tetap sopan, tapi sudah tidak muat di kamar.',
  'p6-2': 'Malamnya Reza membalik ha pe itu supaya diam, tapi dia terus bergetar sampai berjalan sendiri ke tepi kasur. Sepertinya ha pe-nya juga ingin kabur.',
  'p6-3': 'Baru mau dipungut, pintunya diketuk, dan Reza sembunyi di balik selimut karena mengira itu tagihan. Ternyata Bu Kos. Tagihan juga.',
  'p6-4': 'Yang masih ramah tinggal si tombol. Setiap satu cicilan hampir selesai, dia datang membawa kabar gembira. "Limit Kakak kami naikkan."',
  'p6-5': 'Badannya ikut naik, jadi malam itu Reza tidur di lantai kamar yang dia sewa sendiri. Kasurnya sudah ada yang pakai.',
  'p6-k': 'Paginya dia bangun dengan satu ide. Ide itu butuh sekop.',
  'p6-o': 'Kalau ha pe-mu bergetar sekarang, tebakan pertamamu pacar, ibu, atau tagihan? Jujur saja, Bu Kos tidak menonton.',
  'p7-s': 'Reza baru saja melunasi utangnya, jadi seharusnya ini hari paling bahagia. Sayangnya, dia melunasinya pakai utang.',
  'p7-j': 'Satu gang bertanya dia mau ke mana, dan Reza menjawab dengan bangga. "Mau melunasi utang."',
  'p7-1': 'Dia mau menutup lubang cicilannya tapi tidak punya tanah, jadi dia menggali di sebelahnya. Tanahnya pinjam online.',
  'p7-2': 'Begitu lubang pertama rata, Reza bersorak dan mundur selangkah untuk mengagumi hasilnya. Masuk ke lubang kedua.',
  'p7-3': 'Lubang ini lebih dalam, sebab pinjaman online resmi pun boleh menarik biaya sampai nol koma tiga persen sehari. Tiga juta selama tiga bulan bisa bertambah delapan ratus ribu.',
  'p7-4': 'Di dasarnya Reza bertemu kenalan lama, cicilan ha pe-nya sendiri. Tiap kali lunas di satu aplikasi, dia lahir lagi di aplikasi sebelah.',
  'p7-5': 'Untung Arif datang menariknya keluar, lalu menawarkan satu-satunya bantuan yang dia punya. "Mau pinjam ayam?"',
  'p7-k': 'Reza menolak dengan halus. Sayangnya, di parkiran kos, motornya mulai batuk.',
  'p7-o': 'Menurutmu, kapan sebaiknya Reza berhenti menggali? Tulis jawabannya, dia membaca komentar dari bawah sana.',
  'p8-s': 'Dua motor mogok di hari yang sama dengan biaya yang sama. Sorenya hanya satu yang bisa dibawa pulang.',
  'p8-j': 'Batuk itu menular ke motor Arif, sampai di tahun ketiga dua-duanya mogok di hari yang sama. Nasib akhirnya adil.',
  'p8-1': 'Reza mendorong motornya ke bengkel, lalu balik lagi mendorong motor Arif. Dompetnya kosong, tapi tenaganya selalu bisa dipinjam.',
  'p8-2': 'Montir membuka mesin keduanya, melihat lama sekali, lalu menggeleng pelan seperti dokter di sinetron. "Tiga juta. Masing-masing."',
  'p8-3': 'Arif pucat, pulang sebentar, lalu kembali membawa uang dari Bendahara, celengan ayamnya. Sorenya motor itu sudah bernyanyi lagi.',
  'p8-4': 'Giliran Reza membuka aplikasinya satu per satu. Tombol bayar nanti yang biasanya bilang "bisa, Kak" hari ini belajar kata baru. "Maaf, Kak."',
  'p8-5': 'Begitu uangnya tidak ada, tombolnya ikut tidak ada, dan di daftar kontak Reza tinggal satu nama. Ibu.',
  'p8-o': 'Kalau besok kamu butuh tiga juta mendadak, siapa yang kamu cari lebih dulu? Tabunganmu, tombol itu, atau ibumu?',
  'p9-s': 'Pinjaman ini bunganya nol dan tidak ada jatuh temponya, tapi Reza sampai menyiapkan tujuh alasan. Soalnya, yang meminjamkan ibunya sendiri.',
  'p9-j': 'Karena motornya masih di bengkel, Reza berjalan kaki ke rumah Ibu sambil menyiapkan tujuh alasan. Semuanya bagus.',
  'p9-1': 'Begitu pintu dibuka, Ibu melihat sepatunya lalu melihat matanya, dan ketujuh alasan itu hilang. "Kamu sudah makan?"',
  'p9-2': 'Selesai makan, Ibu masuk sebentar lalu keluar membawa amplop berisi tiga juta, tabungannya untuk memperbaiki atap.',
  'p9-3': 'Ibu tidak bertanya uangnya untuk apa. Waktu Reza pamit, pesannya hanya satu. "Jangan telat makan, ya."',
  'p9-4': 'Tahun ini Reza sudah mendengar kata telat ratusan kali, tapi baru yang satu itu membuatnya menangis di jalan pulang.',
  'p9-5': 'Sampai di kamar, tombol itu sudah menunggu dengan ramah. "Kak, ada promo." Reza menjawab dengan kata andalan tombol itu sendiri. "Nanti."',
  'p9-5s': 'Sampai di kamar, tombol bayar nanti sudah menunggu dengan ramah. "Kak, ada promo." Reza menjawab dengan kata andalan tombol itu sendiri. "Nanti."',
  'p9-k': 'Tombol itu mulai mengecil. Sayangnya, catatan telat Reza tidak ikut mengecil.',
  'p9-o': 'Kapan terakhir kali kamu menelepon orang rumah tanpa ada perlunya? Hari ini boleh jadi yang pertama.',
  'p10-s': 'Dua sahabat ini mengajukan kredit rumah di meja yang sama dengan gaji yang sama. Stempelnya beda.',
  'p10-j': 'Sejak malam itu Reza tidak pernah memencet lagi. Barang-barangnya dia jual untuk mengembalikan uang Ibu, dan sisa cicilannya dibayar pelan-pelan.',
  'p10-1': 'Di tahun kelima tabungan Arif cukup untuk uang muka rumah, jadi dia mengajak Reza ke bank. Mereka menunggu setegak murid yang dipanggil kepala sekolah.',
  'p10-2': 'Tabungan Arif lima puluh lima juta dan catatannya bersih, jadi petugas hanya bertanya awalnya ditabung di mana. "Di ayam, Bu."',
  'p10-3': 'Giliran Reza, yang muncul di layar petugas bukan wajahnya, melainkan semua tanggal bayar yang pernah dia lewatkan.',
  'p10-4': 'Catatan kredit memang bukan satu-satunya penilaian bank, tapi riwayat telat Reza panjang dan uang mukanya belum ada. Stempelnya turun.',
  'p10-5': 'Kata petugas itu, catatan bisa membaik kalau bayarnya rapi, lalu berkasnya dikembalikan dengan dua tangan. "Ini bukan tidak, Mas. Ini belum."',
  'p10-o': 'Riwayat kreditmu sendiri bisa kamu lihat gratis lewat layanan o je ka. Sudah pernah mengintip, atau belum berani?',
  'p11-s': 'Pelaku yang menghabiskan uang Reza ternyata meninggalkan bukti sepanjang lantai kamar. Struk.',
  'p11-j': 'Kata belum itu ikut pulang bersama mereka. Malamnya, di lantai kamar Reza, mereka memecahkan satu misteri. Ke mana perginya uang Reza?',
  'p11-1': 'Arif menyisihkan sejuta sebulan selama lima tahun, jadi enam puluh juta. Reza menghitung semua yang sudah dia bayarkan. Enam puluh juta juga.',
  'p11-2': 'Struk Reza menggelinding sampai ke pintu. Sekitar tiga puluh sembilan juta memang jadi barang, jajan, dan malam konser yang indah.',
  'p11-3': 'Sisanya dua puluh satu juta tidak pernah berwujud, karena itu bunga, biaya, dan denda. Itulah harga untuk tidak menunggu.',
  'p11-4': 'Andi yang dari tadi menyimak ikut mengeluarkan struknya, yang paling pendek. Dia juga pernah memencet tombol itu sekali, waktu bannya pecah. Lunas pas gajian.',
  'p11-4s': 'Andi, teman mereka, ikut mengeluarkan struknya, yang paling pendek. Dia juga pernah memencet tombol bayar nanti sekali, waktu bannya pecah. Lunas pas gajian.',
  'p11-5': 'Jadi tombolnya tidak jahat. Yang mahal itu memakai uang yang belum kita punya untuk hal yang belum kita butuhkan.',
  'p11-k': 'Di struk Reza tinggal satu baris yang belum lunas, cicilan ha pe itu. Arif ikut lega, padahal belum membaca struknya sendiri.',
  'p11-o': 'Kalau lima tahun terakhirmu dicetak jadi satu struk, baris mana yang paling bikin kamu senyum malu? Reza sudah duluan.',
  'p12-j': 'Cicilan terakhir itu jatuh tempo sebulan kemudian, tepat di hari Arif menerima kunci rumah dan mengundang Reza paling dulu.',
  'p12-1': 'Jadi Reza menumpang wai fai dan membayarnya di depan pagar. Lunas. Semenit kemudian ha pe-nya mati.',
  'p12-2': 'Mereka diam sebentar, menghormati ha pe yang baru jadi milik Reza sepenuhnya selama enam puluh detik.',
  'p12-3': 'Skornya lima banding empat untuk menabung dan Arif hampir bersorak, sampai dia ingat rumah ini juga dicicil. Dua puluh tahun.',
  'p12-4': 'Ternyata Arif juga bayar nanti. Bedanya, rumah itu dia butuhkan, cicilannya muat, dan kalau gentengnya bocor Bendahara masih berisi.',
  'p12-5': 'Karena ha pe-nya mati, pulangnya Reza lewat konter. Tombol kecil itu melambai lagi, dan jari Reza maju pelan-pelan.',
  'p12-6': 'Di detik terakhir dia belok ke warung sebelah, lalu keluar membawa celengan ayam, tunai. Isinya baru lima puluh ribu, tapi skornya jadi enam lima.',
  'p12-7': 'Kalau kamu, lima tahun terakhir ini lebih mirip Arif atau Reza? Jujur di komentar, dua-duanya boleh.',
  'p12-8': 'Oh iya, ayam baru itu juga sudah punya nama, diambil dari kata yang paling mahal seumur hidup Reza. "Cuma."',
};
const TAMPIL = { 'ha pe': 'HP', 'o je ka': 'OJK', 've i pe': 'VIP', 'wai fai': 'wifi' };   // subtitle memakai ejaan biasa
// waktu tiap penggal ucapan di audio jadi: [indeks huruf, ms] (dihitung tools/waktu-kata.py; jalankan ulang bila audio berubah)
const WAKTU_KATA = {
  'p1-1': [[0,0],[16,781],[18,965],[49,2339],[51,2599],[82,4284]],
  'p1-2': [[0,0],[30,1306]],
  'p1-3': [[0,0],[31,1380],[33,1893],[61,2891],[63,3253],[93,4324],[95,4989],[109,5460]],
  'p2-j': [[0,0],[35,1718],[37,2143],[79,4114],[81,4553],[141,7027]],
  'p2-1': [[0,0],[14,760],[16,998],[60,2752],[62,3114],[87,4060],[89,4513],[100,5163],[102,5343],[124,6296]],
  'p2-2': [[0,0],[14,645],[16,842],[80,3441],[82,3938],[91,4519]],
  'p2-3': [[0,0],[21,894],[23,1249],[82,3488],[84,3917],[88,4268],[90,4538],[94,4886],[96,5108],[118,6034]],
  'p2-4': [[0,0],[21,1010],[23,1447],[59,2839],[61,3317],[75,4034],[77,4302],[91,5095],[93,5347],[116,6609]],
  'p3-s': [[0,0],[31,1678],[32,1808],[47,2666],[49,3298],[100,5829],[103,6457],[107,6766]],
  'p3-j': [[0,0],[8,641],[9,935],[60,3317],[62,3732],[81,4668],[83,5199],[111,7053]],
  'p3-1': [[0,0],[10,708],[11,887],[49,3033],[51,3567],[60,4141],[61,4283],[76,5106],[77,5332],[93,6084],[95,6532],[107,7419]],
  'p3-2': [[0,0],[90,3879],[93,4481],[118,5851]],
  'p3-3': [[0,0],[25,1710],[27,2045],[56,3490],[58,4188],[114,7079]],
  'p3-4': [[0,0],[15,962],[16,1150],[50,3239],[52,3810],[56,4213],[57,4368],[104,6400]],
  'p3-5': [[0,0],[4,519],[5,681],[28,1730],[30,2213],[54,3125],[56,3708],[79,4559],[81,5008],[113,6792]],
  'p3-o': [[0,0],[53,1962],[56,2576],[78,3627],[80,3999],[106,4994],[108,5179],[117,5642]],
  'p4-s': [[0,0],[36,1568],[38,1803],[70,3490],[72,3899],[92,4813],[93,5064],[102,5642]],
  'p4-j': [[0,0],[29,1268],[31,1424],[61,2908],[63,3278],[94,4493]],
  'p4-1': [[0,0],[25,1210],[27,1488],[57,2584],[60,2729],[89,4923],[92,5625],[122,6818]],
  'p4-2': [[0,0],[12,628],[14,978],[34,1780],[36,2381],[49,3014],[51,3408],[66,4202],[68,4586],[121,6583]],
  'p4-3': [[0,0],[15,771],[16,1106],[47,2379],[49,2855],[74,3934],[75,4340],[108,5532],[110,6015],[110,6456],[128,7784]],
  'p4-4': [[0,0],[44,1462],[46,1830],[76,2894],[78,3453],[88,3985],[90,4446],[104,5183],[105,5587],[119,6322]],
  'p4-5': [[0,0],[39,1427],[41,1833],[45,2198],[46,2345],[66,3122],[68,3588],[96,4702]],
  'p4-o': [[0,0],[44,1702],[46,2255],[78,3641],[80,3913],[100,4885]],
  'p5-s': [[0,0],[12,911],[14,1123],[64,3771],[65,3934],[83,5159],[85,5673],[101,6310],[102,6546],[113,7184]],
  'p5-j': [[0,0],[17,963],[18,1100],[41,2128],[43,2617],[69,3948],[71,4647],[116,7105]],
  'p5-1': [[0,0],[20,867],[22,1298],[44,2671],[45,2852],[70,3859],[72,4584],[84,5587],[86,5715],[121,7158]],
  'p5-2': [[0,0],[9,566],[11,878],[26,1596],[28,1917],[95,4756],[97,5560],[136,7236]],
  'p5-3': [[0,0],[38,1922],[40,2260],[72,3417],[74,4188],[88,4972],[90,5275],[99,5731],[100,5993],[131,7445]],
  'p5-4': [[0,0],[19,919],[21,1595],[49,2903],[51,3513],[87,5583],[89,6009],[97,6424],[99,6877],[104,7175],[106,7779],[133,8777]],
  'p5-5': [[0,0],[28,1091],[30,1642],[49,2586],[51,2987],[70,3961],[71,4800],[118,6583]],
  'p5-k': [[0,0],[16,653],[18,1017],[51,2299]],
  'p5-o': [[0,0],[72,2908],[74,3516],[89,4285],[91,4713],[107,5433]],
  'p6-s': [[0,0],[41,2564],[43,2770],[78,3974],[80,4583],[102,5709],[104,6014],[121,7158]],
  'p6-j': [[0,0],[21,969],[23,1212],[41,2119],[43,2441],[108,4911]],
  'p6-1': [[0,0],[55,2629],[57,2919],[72,3503],[74,4270],[107,5589],[109,5839],[139,6975]],
  'p6-2': [[0,0],[44,1752],[46,2099],[69,2947],[70,3301],[107,4588],[109,5074],[146,6661]],
  'p6-3': [[0,0],[17,631],[19,906],[35,1423],[37,1786],[98,4056],[100,4451],[115,5356],[117,5790],[129,6400]],
  'p6-4': [[0,0],[34,1120],[36,1613],[70,2994],[72,3149],[104,4369],[107,4990],[131,6165]],
  'p6-5': [[0,0],[18,670],[20,1172],[83,3512],[85,3965],[114,5146]],
  'p6-k': [[0,0],[30,1359],[31,1872],[55,2847]],
  'p6-o': [[0,0],[57,2890],[59,3301],[62,3668],[64,4080],[76,4628],[78,5181],[88,5872],[90,6053],[111,7079]],
  'p7-s': [[0,0],[32,1485],[34,1732],[73,3333],[75,3813],[84,4586],[86,5117],[113,6243]],
  'p7-j': [[0,0],[34,1679],[36,1994],[67,3578],[70,4050],[88,5303]],
  'p7-1': [[0,0],[56,2250],[58,2599],[89,3952],[91,4488],[99,4847],[100,5013],[113,5610]],
  'p7-2': [[0,0],[87,3864],[89,4478],[110,5303]],
  'p7-3': [[0,0],[22,763],[24,1125],[110,4742],[112,5256],[139,6580],[140,6711],[173,8176]],
  'p7-4': [[0,0],[37,1450],[39,1914],[64,2951],[66,3513],[134,6635]],
  'p7-5': [[0,0],[36,1295],[38,1671],[89,3747],[92,4351],[107,4937]],
  'p7-k': [[0,0],[25,1104],[27,1623],[36,2143],[38,2382],[53,3097],[55,3257],[75,4467]],
  'p7-o': [[0,0],[9,651],[11,891],[67,3359],[69,3686],[105,5068]],
  'p8-s': [[0,0],[33,1686],[34,1954],[56,3011],[58,3597],[65,4060],[66,4252],[100,5642]],
  'p8-j': [[0,0],[31,1374],[33,1569],[90,4557],[92,4964],[111,6087]],
  'p8-1': [[0,0],[34,1429],[36,1591],[72,2897],[74,3304],[90,4052],[92,4322],[127,5878]],
  'p8-2': [[0,0],[29,1353],[31,1723],[50,3252],[52,3455],[100,5293],[103,5917],[112,6517],[114,7120],[127,8176]],
  'p8-3': [[0,0],[10,546],[12,979],[27,1637],[29,1867],[69,3634],[71,3938],[87,4758],[89,5262],[96,5725],[97,5925],[127,7419]],
  'p8-4': [[0,0],[46,2250],[48,2824],[66,3961],[67,4111],[87,4889],[89,5074],[98,5581],[100,6045],[126,7252],[129,7798],[138,8490]],
  'p8-5': [[0,0],[24,1059],[26,1268],[50,2454],[52,2871],[72,3585],[73,3794],[95,5000],[97,5599],[100,5930]],
  'p8-o': [[0,0],[41,1519],[43,2104],[74,3038],[76,3561],[86,3991],[88,4411],[98,4808],[100,5153],[110,5669]],
  'p9-s': [[0,0],[29,1200],[30,1534],[54,2738],[56,3307],[96,5150],[98,5642],[138,7993]],
  'p9-j': [[0,0],[32,1208],[34,1380],[96,4601],[98,4983],[112,5904]],
  'p9-1': [[0,0],[19,895],[21,1170],[42,2171],[43,2345],[63,3276],[65,3654],[94,5016],[97,5857],[113,6583]],
  'p9-2': [[0,0],[13,779],[15,1019],[33,2161],[34,2357],[77,4829],[79,5240],[113,6766]],
  'p9-3': [[0,0],[36,1588],[38,2423],[75,4378],[78,5178],[100,6217]],
  'p9-4': [[0,0],[54,2964],[56,3525],[115,6374]],
  'p9-5': [[0,0],[15,808],[17,954],[55,2461],[58,3091],[61,3189],[63,3451],[72,3958],[75,4588],[127,6494],[130,7188],[135,7549]],
  'p9-5s': [[0,0],[15,690],[17,970],[69,3466],[71,3646],[80,4053],[83,4646],[135,6772],[138,7207],[143,7680]],
  'p9-k': [[0,0],[25,982],[27,1576],[76,3840]],
  'p9-o': [[0,0],[65,2585],[67,3128],[75,3583],[76,3864],[99,4754]],
  'p10-s': [[0,0],[57,2429],[58,2555],[79,3399],[81,3816],[91,4328],[92,4562],[96,4937]],
  'p10-j': [[0,0],[15,772],[16,1000],[47,2293],[49,2745],[103,4733],[105,5118],[144,6740]],
  'p10-1': [[0,0],[57,2449],[59,2810],[89,4111],[91,4606],[150,6792]],
  'p10-2': [[0,0],[34,1328],[35,1609],[56,2483],[58,3006],[110,5052],[113,5626],[124,6374]],
  'p10-3': [[0,0],[12,818],[14,1033],[57,2745],[59,3086],[113,5198]],
  'p10-4': [[0,0],[55,2453],[57,2849],[115,5573],[117,5887],[133,6870]],
  'p10-5': [[0,0],[58,2724],[60,3197],[105,4865],[108,5605],[128,6920],[130,7410],[139,7915]],
  'p10-o': [[0,0],[69,2474],[71,2708],[93,3257],[95,3472],[112,4467]],
  'p11-s': [[0,0],[56,2475],[57,2623],[85,3693],[87,4116],[92,4441]],
  'p11-j': [[0,0],[41,2125],[43,2638],[51,3078],[53,3306],[73,4098],[75,4390],[105,5683],[107,6154],[133,7184]],
  'p11-1': [[0,0],[49,2154],[51,2385],[71,3331],[73,3942],[118,5500],[120,5860],[140,6687]],
  'p11-2': [[0,0],[40,1755],[42,2222],[93,4153],[95,4324],[129,6008]],
  'p11-3': [[0,0],[27,1200],[28,1336],[49,2034],[51,2427],[67,3251],[69,3587],[74,4082],[76,4311],[85,4706],[87,5433],[120,6635]],
  'p11-4': [[0,0],[28,1112],[29,1254],[55,2205],[57,2462],[75,3152],[77,3693],[119,5099],[121,5347],[139,6088],[141,6542],[157,7523]],
  'p11-4s': [[0,0],[46,1924],[48,2064],[66,2651],[68,3109],[118,5272],[120,5438],[138,6077],[140,6495],[156,7367]],
  'p11-5': [[0,0],[4,523],[5,693],[26,1412],[28,1932],[77,3977],[78,4135],[112,5460]],
  'p11-k': [[0,0],[49,1909],[51,2175],[68,2959],[70,3475],[84,4079],[86,4510],[124,5851]],
  'p11-o': [[0,0],[51,1792],[53,2085],[98,3616],[100,4152],[117,4989]],
  'p12-j': [[0,0],[49,2000],[51,2301],[122,5016]],
  'p12-1': [[0,0],[58,2587],[60,3278],[65,3735],[67,4354],[83,5223],[84,5570],[98,6087]],
  'p12-2': [[0,0],[20,798],[22,1006],[100,3892]],
  'p12-3': [[0,0],[41,1471],[42,1700],[66,2680],[68,3295],[107,4745],[109,5265],[124,5956]],
  'p12-4': [[0,0],[31,1345],[32,1646],[64,2941],[65,3216],[81,3813],[82,4165],[131,5956]],
  'p12-5': [[0,0],[21,1281],[23,1577],[50,2572],[52,3245],[114,5878]],
  'p12-6': [[0,0],[45,1794],[47,2217],[80,3582],[82,4157],[87,4413],[89,5078],[116,5953],[118,6431],[145,7602]],
  'p12-7': [[0,0],[11,493],[12,654],[62,2232],[63,2905],[81,3556],[82,3939],[99,4571]],
  'p12-8': [[0,0],[43,2220],[45,2663],[99,4705],[100,5610],[105,5865]],
};
const VERT = typeof location !== 'undefined' && location.hash.split('--')[1] === 'v';
const TEAL = '#1f8a80', KORAL = '#e0405a', INK_ = '#1a1c2c';
const T = 1.5;   // 1 sel tokoh = 1 sel latar

// ---------- penyusun langkah ----------
const v = (h, tegak) => (VERT ? tegak : h);
const zV = z => 1 + (z - 1) / 0.55;
const cam = (h, tegak, dur = 700, ease = 'Sine.easeInOut') => { const [x, y, z] = VERT ? tegak : h; return { camera: { x, y, zoom: VERT ? zV(z) : z }, dur, ease }; };
const awalKam = k => cam(...k).camera;
const di = (kata, geser, ...aksi) => aksi.flat().map(a => { const { at, ...x } = a; return { at: kata, geser, ...x, ...(at ? { at_: at } : {}) }; });   // aksi pada kata (geser = ms sesudahnya; at aksi = posisi layar)
const L = (id, ...cues) => ({ caption: Object.entries(TAMPIL).reduce((t, [a, b]) => t.replaceAll(a, b), SP[id]), vo: id, speak: SP[id], cues: cues.flat() });
const potong = (kata, geser, st) => ({ ...st, potong: [kata, geser] });
const lanjut = (...cues) => ({ lanjut: true, cues: cues.flat() });
const kw = t => ({ kw: t });
const U = (id, text, x = {}) => ({ ucap: id, text, ...x });
const jadi = (id, ex) => ({ swap: id, to: ex, dur: 0 });
const napas = ms => ({ wait: ms });
const muncul = (id, kata, geser, besar = 0.2, dur = 240) => [...di(kata, geser, { gerak: id, sx: besar, sy: besar, dur: 0 }, { show: id, dur: 60 }), ...di(kata, geser + 10, { gerak: id, dur, ease: 'Back.easeOut' })];
const pergi = (id, kata, geser, dy, sudut = 0, dur = 260) => [...di(kata, geser, { gerak: id, dy, sudut, dur, ease: 'Quad.easeIn' }), ...di(kata, geser + dur - 120, { hide: id, dur: 130 })];
const loncat = (id, kata, geser, n, t, T0 = 300) => Array.from({ length: n }, (_, i) => [...di(kata, geser + i * T0, { gerak: id, dy: -t, sx: 0.97, sy: 1.04, sudut: i % 2 ? 2 : -2, dur: T0 * 0.45, ease: 'Quad.easeOut' }), ...di(kata, geser + (i + 0.47) * T0, { gerak: id, sx: 1.03, sy: 0.96, dur: T0 * 0.45, ease: 'Quad.easeIn' })]).flat();   // melompat sambil tetap memegang bendanya
const hantam = (id, kata, geser, sudut) => [...di(kata, geser, { gerak: id, sx: 2.3, sy: 2.3, sudut: sudut - 8, dur: 0 }, { show: id, dur: 50 }), ...di(kata, geser + 10, { gerak: id, sudut, dur: 120, ease: 'Quad.easeIn' }), ...di(kata, geser + 130, { sfx: 'stamp' }, { shake: 220, kuat: 0.012 })];

// ---------- tempat pusat: peta Gang Tanggal Tua ----------
const PETA = typeof PL_PETA !== 'undefined' ? PL_PETA : { map: {}, benda: [] };
const petaBenda = () => PETA.benda.map(([k, x, y]) => ({ sprite: `pl_${k}_top`, x, y }));
const peta = (steps, o = {}) => ({ transition: 'swipe', sky: 'map', map: PETA.map, noClouds: true, steps, ...o, props: [...petaBenda(), ...(o.props || [])] });
const tempat = (latar, steps, o = {}) => ({ transition: 'hard', sky: 'image', bgImage: `pl_latar_${latar}`, noClouds: true, steps, ...o, actors: (o.actors || []).filter(Boolean).map(a => ({ scale: T, y: 97, tenang: true, ...a })) });

// ---------- gerak & gambar siap pakai (Bab 2 dan seterusnya) ----------

const K = (x, y, z, h) => (VERT ? { x, y: Math.min(y, 146.2 - 54 / z), zoom: z } : h ? { x: h[0], y: h[1], zoom: h[2] } : { x: Math.min(192 - 64 / z, Math.max(64 / z, x)), y: Math.min(146 - 36 / z, y + 2 / z), zoom: z * 1.5 });   // kamera: angka 9:16; 16:9 diturunkan otomatis (h = angka sendiri)
const ke = (kata, geser, k, dur = 600, ease = 'Cubic.easeInOut') => di(kata, geser, { camera: k, dur, ease });
const FL = v(97, 104);                                                                  // telapak tokoh di ruangan
const org = (id, sprite, x, o = {}) => ({ id, sprite, x, y: FL, depth: 12, ...o });
const benda = (id, sprite, x, y, o = {}) => ({ id, sprite: `pl_${sprite}`, x, y, scale: 1, depth: 9, ...o });
const G = (id, kata, geser, o) => di(kata, geser, { gambar: id, ...o });
const sk = n => v(n * 0.8, n);                                                          // ukuran gambar layar: 16:9 sedikit lebih kecil
const lonjak = (id, kata, geser = 0, t = 2.6) => [...di(kata, geser, { gerak: id, dy: -t, sx: 0.96, sy: 1.05, dur: 110 }), ...di(kata, geser + 115, { gerak: id, dur: 150, ease: 'Bounce.easeOut' })];
const angguk = (id, kata, geser = 0, s = 4) => [...di(kata, geser, { gerak: id, sudut: s, sy: 0.97, dur: 150 }), ...di(kata, geser + 170, { gerak: id, dur: 200, ease: 'Sine.easeInOut' })];
const goyang = (id, kata, geser = 0, n = 3, s = 6, T0 = 130) => [...Array.from({ length: n }, (_, i) => di(kata, geser + i * T0, { gerak: id, sudut: i % 2 ? s : -s, dx: i % 2 ? 0.5 : -0.5, dur: T0 * 0.9 })).flat(), ...di(kata, geser + n * T0, { gerak: id, dur: 150 })];
const pose = (id, kata, tex, geser = 0, x = {}) => [...di(kata, geser, jadi(id, `pl_${tex}`), { gerak: id, ...x, sx: 1.07 * (x.sx || 1), sy: 0.9 * (x.sy || 1), dur: 0 }), ...di(kata, geser + 20, { gerak: id, ...x, dur: 230, ease: 'Back.easeOut' })];
const muka = (kata, geser, key, o = {}) => [...di(kata, geser, { tint: 0.5, color: o.latar || '#2a1c4a', dur: 180 }), ...G('muka', kata, geser, { key: `pl_${key}`, at: o.at || [0.5, v(0.52, 0.5)], skala: o.skala || sk(8.4), masuk: o.masuk || 'naik', dur: 280, depth: 150 })];
const mukaJadi = (kata, key, geser = 0) => [...G('muka', kata, geser, { key: `pl_${key}`, sx: 1.08, sy: 0.92, dur: 70 }), ...G('muka', kata, geser + 80, { dur: 190, ease: 'Back.easeOut' })];
const mukaGoyang = (kata, geser, n = 3, s = 3) => [...Array.from({ length: n }, (_, i) => G('muka', kata, geser + i * 140, { sudut: i % 2 ? s : -s, dur: 130 })).flat(), ...G('muka', kata, geser + n * 140, { sudut: 0, dur: 140 })];
const mukaPergi = (kata, geser, balik) => [...G('muka', kata, geser, { hapus: 'turun' }), ...di(kata, geser, { ...(balik || { tint: 0 }), dur: 220 })];   // balik = warna ruangan sebelum muka muncul
const uang = (id, kata, geser, teks, o = {}) => G(id, kata, geser, { teks, sub: 'angka ilustrasi', at: [0.5, v(0.72, 0.7)], ukuran: 46, warna: '#ffcd75', masuk: 'pop', depth: 158, ...o });
const nama = (id, kata, geser, text, color, o = {}) => di(kata, geser, { tag: id, text, color, ...o });
const skor = (kata, geser, s, naik, label) => [...di(kata, geser, { skorMini: s, naik }), ...G('labelSkor', kata, geser + 300, { teks: `+1 ${label}`, at: [v(0.8, label.length > 20 ? 0.6 : 0.62), v(0.16, 0.125)], ukuran: label.length > 20 ? 14 : 17, warna: '#1a1c2c', bg: '#ffcd75', masuk: 'kanan', depth: 167 })];
const jalan = (id, kata, geser, to, dur, o = {}) => di(kata, geser, { move: id, to, dur, ...o });
const tepat = (latar, steps, o = {}) => tempat(latar, steps, { transition: 'swipe', ...o });   // pindah tempat: sapuan
const WARGA = ['warga', 'warga2', 'girl', 'grandpa'];
const malamPeta = () => PETA.benda.map(([k, x, y]) => ({ sprite: `pl_${k}_malam_top`, x, y }));
const petaMalam = (steps, o = {}) => { const p = peta(steps, o); return { ...p, props: [...malamPeta(), ...(o.props || [])], awal: [{ tint: o.gelap ?? 0.34, color: '#16204e', dur: 0 }, ...(o.awal || [])] }; };
const orang = (id, sprite, x, y, o = {}) => ({ id, sprite, x, y, scale: 0.8, depth: 5 + y / 10, tenang: true, ...o });   // tokoh di peta

// ---------- BAB 1 ----------
const HOOK = [[96, 78, 1.6], [96.5, 73, 0.93]];                         // kiri Arif + kunci, kanan Reza + HP retak
const AX = v(77, 80.5), RX = v(115, 113.5), FY = v(97, 105), B = v(1.9, 2.15);

const STORY = {
  title: 'Paylater vs Menabung',
  subtitle: '',
  hd: true, paylater2: true, kataCue: true, tempo: 59, waktuKata: WAKTU_KATA,
  vSwap: true, bigTags: true, vLow: true, hLow: true, vGeser: 0, vTeks: 0.835, ukJam: 20, awalanJam: '', ukSkor: 20, awanCepat: true, chapterCards: false, musikIkut: true,
  captionStyle: 'keyword', sfx: true, sfxTambah: ['kokok', 'dengung'], audioDir: 'audio/paylater-2', endPause: 350, sisi: [['NABUNG', TEAL], ['BAYAR NANTI', KORAL]],

  chapters: [
    // ======================= BAB 1 · HOOK (hanya versi long) =======================
    { id: 'bab-1', title: 'Hook', short: false, scenes: [
      tempat('rumah_baru', [
        // kunci rumah lawan HP retak: selesai bercerita sejak bingkai pertama
        L('p1-1',
          loncat('arif', '', 0, 3, 3.2, 330), di('', 0, cam([96, 78, 1.64], [96.5, 73.5, 0.98], 1500)),
          di('', 420, { gerak: 'reza', dx: -0.8, sudut: -3, dur: 260 }),                                       // melirik kunci tetangganya
          di('', 900, { gerak: 'reza', sy: 0.965, sudut: 1.5, dur: 420, ease: 'Sine.easeInOut' }),            // bahunya turun
          di('arif', 0, { sfx: 'pop' }, { gerak: 'reza', dy: 0, sudut: -4, dur: 200 }),
          loncat('arif', 'arif', 0, 1, 9, 520), loncat('arif', 'kunci rumah', 0, 3, 3.6, 300),
          di('membawa', 0, { gerak: 'chipA', sx: 1.12, sy: 1.12, dur: 160 }), di('membawa', 180, { gerak: 'chipA', dur: 160 }),
          muncul('kunci', 'kunci rumah', 0, 0.2, 260), di('kunci rumah', 0, { sfx: 'success' }, { konfeti: 34 }, jadi('arif', 'pl_arif5_senang'), { gerak: 'reza', dx: -0.6, sudut: -6, dur: 200 }, cam([96, 77, 1.68], [96.5, 73, 0.97], 320, 'Back.easeOut')),
          di('kunci rumah', 330, { gerak: 'kunci', sudut: -9, dur: 300, ease: 'Sine.easeInOut' }), di('kunci rumah', 660, { gerak: 'kunci', sudut: 5, dur: 260, ease: 'Sine.easeInOut' }),
          pergi('kunci', 'reza', -170, -14, 0, 220),
          di('reza', -80, { konfeti: 0 }, jadi('arif', 'pl_arif5_kunci')), di('kunci rumah', 460, { gerak: 'reza', dx: 0, sudut: 0, sy: 0.96, dur: 300 }),
          di('reza', 0, cam([113, 81, 2.1], [112, 82, 1.22], 520, 'Cubic.easeInOut'), { hide: 'chipA', dur: 160 }, { gerak: 'arif', dur: 120 }),
          di('reza', 180, { gerak: 'reza', sx: 1.04, sy: 1.03, dur: 180 }), di('reza', 420, { gerak: 'reza', sx: 0.94, sy: 0.96, sudut: 3, dur: 200, ease: 'Back.easeOut' }),   // tarik napas lalu mendekap HP-nya
          di('reza', 760, jadi('reza', 'pl_reza5_peluk_hp_pasrah'), { gerak: 'reza', dx: 0.7, sudut: -2, dur: 260 }),
          di('ha pe', 0, { gerak: 'reza', dx: -0.7, sudut: 3, dur: 180 }), di('ha pe', 200, { gerak: 'reza', sy: 0.96, dur: 160 }),
          di('retak', -20, { gerak: 'hp', sx: 0.25, sy: 0.25, sudut: -26, dur: 0 }, { show: 'hp', dur: 40 }), di('retak', 0, { gerak: 'hp', sudut: -5, dur: 230, ease: 'Back.easeOut' }, { sfx: 'scratch' }, { hide: 'chipB', dur: 120 }, kw('*HP RETAK*')),
          di('retak', 230, { shake: 180, kuat: 0.008 }, { gerak: 'hp', sudut: 3, sx: 1.03, sy: 1.03, dur: 420, ease: 'Sine.easeInOut' })),
        // wajah besar, lalu stempel menghantam keningnya
        L('p1-2',
          di('', 0, kw(''), { hide: 'reza', dur: 160 }, { hide: 'arif', dur: 160 }, { gerak: 'hp', dy: 95, sudut: 24, dur: 300, ease: 'Quad.easeIn' }, { tint: 0.55, color: '#3a1238', dur: 200 }, { sfx: 'buzz', vol: 0.7 }),
          di('', 60, { gerak: 'muka', dy: 60, dur: 0 }, { show: 'muka', dur: 60 }), di('', 90, { gerak: 'muka', dur: 280, ease: 'Back.easeOut' }),
          di('cicilannya', 0, { gerak: 'muka', dx: -1.6, sudut: -3, dur: 130 }), di('cicilannya', 150, { gerak: 'muka', dx: 1.6, sudut: 3, dur: 150 }), di('cicilannya', 320, { gerak: 'muka', dx: -1, sudut: -2, dur: 140 }),
          hantam('cap', 'belum lunas', -120, -7),
          di('belum lunas', 20, { gerak: 'muka', sy: 0.86, sx: 1.06, dy: 1, dur: 90, ease: 'Quad.easeOut' }), di('belum lunas', 130, { gerak: 'muka', dur: 300, ease: 'Back.easeOut' }), di('belum lunas', 200, { sfx: 'buzz' }),
          di('belum lunas', 480, { gerak: 'muka', dx: 0.8, sudut: 2, dur: 260, ease: 'Sine.easeInOut' })),
        potong('ayo', -170, L('p1-3',
          di('', 0, { gerak: 'muka', dy: 80, dur: 280, ease: 'Quad.easeIn' }, { gerak: 'cap', dy: -30, sudut: -16, dur: 220, ease: 'Quad.easeIn' }, { hide: 'cap', dur: 200 }, { tint: 0, color: '#3a1238', dur: 260 }, cam(...HOOK, 360, 'Cubic.easeOut'), jadi('reza', 'pl_reza5_malu'), jadi('arif', 'pl_arif5'), { gerak: 'reza', dur: 0 }, { gerak: 'arif', dur: 0 }, { show: 'reza', dur: 160 }, { show: 'arif', dur: 160 }),
          di('', 300, { hide: 'muka', dur: 60 }, { hide: 'hp', dur: 10 }),
          muncul('gajiA', 'gaji', 0), muncul('gajiR', 'gaji', 90), di('gaji', 0, { sfx: 'coin' }, kw('*GAJI SAMA*'), jadi('arif', 'pl_arif5_lega'), { gerak: 'arif', sudut: 3, dur: 200 }),
          di('mereka', 0, { gerak: 'gajiA', dy: -3, sudut: -6, dur: 180 }, { gerak: 'reza', dx: -0.8, sudut: -4, dur: 180 }), di('mereka', 190, { gerak: 'gajiA', dur: 180 }, { gerak: 'gajiR', dy: -3, sudut: 6, dur: 180 }), di('mereka', 380, { gerak: 'gajiR', dur: 180 }),
          muncul('sama', 'sama persis', 0, 0.2, 220), di('sama persis', 0, { sfx: 'pop' }), di('sama persis', 300, jadi('reza', 'pl_reza5_pasrah'), { gerak: 'reza', sy: 0.96, dur: 260 }, { gerak: 'arif', sudut: -3, dur: 260 }),
          // waktu mundur di depan mata: dua orang yang sama kembali muda
          di('andaikan', -40, kw('')), di('andaikan', 150, { bigHook: 'PAYLATER\nVS\nMENABUNG', size: v(46, 48), y: v(130, 250), dim: 0.22, dur: 1000 }), di('andaikan', 0, { clock: 'TAHUN', from: 5, to: 1, dur: 700 }, { sfx: 'tick' }),
          ...['gajiA', 'gajiR', 'sama'].map((id, i) => pergi(id, 'andaikan', -60 + i * 30, -20, i ? 12 : -12, 240)),
          di('waktu', 0, { gerak: 'arif', sx: 0.75, sy: 1.08, dur: 170 }, { gerak: 'reza', sx: 0.75, sy: 1.08, dur: 200 }),
          di('diputar', 0, { kilat: 200 }, { sfx: 'scratch', vol: 0.7 }, jadi('arif', 'pl_arif'), jadi('reza', 'pl_reza_senang'), { gerak: 'arif', dur: 260, ease: 'Back.easeOut' }, { gerak: 'reza', dur: 300, ease: 'Back.easeOut' }), di('balik', 0, { gerak: 'reza', dy: -4, dur: 140 }), di('balik', 150, { gerak: 'reza', dur: 140, ease: 'Quad.easeIn' }),
          // pelakunya mengintip dari balik pagar, satu koin melayang ke sana
          di('siapa', 0, { clock: 'BULAN 1' }, cam([122, 79, 1.95], [118, 80, 1.08], 420, 'Cubic.easeInOut'), jadi('arif', 'pl_arif_0')),
          di('siapa', 170, { show: 'tombol', dur: 40 }, { gerak: 'tombol', dur: 260, ease: 'Back.easeOut' }, { sfx: 'pop' }), di('siapa', 60, { gerak: 'reza', sudut: 2, dur: 200 }),
          di('mengambil', 0, { gerak: 'tombol', dx: -2, sudut: -5, dur: 180 }, jadi('reza', 'pl_reza_dompet_lega')),
          di('mengambil', 260, { gerak: 'reza', sudut: -2, dy: -0.6, dur: 160 }), di('mengambil', 430, { gerak: 'reza', dur: 140 }), di('mengambil', 330, { gerak: 'tombol', dx: -3, sudut: -2, dur: 160 }),
          ...[1, 2, 3].map(i => di('uang', (i - 1) * 90, { show: `koin${i}`, dur: 30 }, { lempar: `koin${i}`, to: 134, toY: 78, tinggi: 17 + i * 3, putar: 720, dur: 330 }, { sfx: 'coin', vol: 0.8 })), ...[1, 2, 3].map(i => di('uang', (i - 1) * 90 + 335, { hide: `koin${i}`, dur: 50 })), di('uang', 0, kw('*UANG REZA?*')),
          di('uang', 340, { gerak: 'tombol', sy: 1.1, sx: 0.95, dur: 80 }), di('uang', 530, { gerak: 'tombol', sy: 0.3, sx: 1.08, dur: 130, ease: 'Quad.easeIn' }, { sfx: 'kaching', vol: 0.6 }),
          di('uang', 440, jadi('reza', 'pl_reza_dompet'), { gerak: 'reza', dy: -2.5, sudut: 0, dur: 100 }), di('uang', 550, { gerak: 'reza', dur: 120 }))),
      ], {
        clock: 'TAHUN 5', langit: 24, endPause: 0, camera: awalKam(HOOK), birds: 2,
        awal: [jadi('arif', 'pl_arif5_kunci'), jadi('reza', 'pl_reza5_peluk_hp'), { konfeti: 26, tengah: true }, { gerak: 'tombol', sy: 0.3, sx: 1.08, dur: 0 }, { gerak: 'reza', sudut: 0, dur: 0 }],
        actors: [{ id: 'arif', sprite: 'pl_arif5', x: AX, y: FY, depth: 12, scale: B }, { id: 'reza', sprite: 'pl_reza5', x: RX, y: FY, depth: 12.5, scale: B }],
        props: [
          { id: 'chipA', sprite: 'pl_chip_kunci', x: v(76, 80.5), y: v(FY + 7.8, FY + 10.5), scale: v(1, 0.95), depth: 14 }, { id: 'chipB', sprite: 'pl_chip_cicil', x: v(115, 111.4), y: v(FY + 7.8, FY + 10.5), scale: v(1, 0.92), depth: 14 },
          { id: 'kunci', sprite: 'pl_kunci_rumah', x: v(93, 95), y: v(78, 70), scale: v(1.1, 1.75), depth: 20, hidden: true },
          { id: 'hp', sprite: 'pl_hp_retak', x: v(113, 112), y: v(106, 118), scale: v(1.45, 2.1), depth: 30, hidden: true },
          { id: 'muka', sprite: 'pl_reza5_face_panik', x: v(113, 112), y: v(108, 126.5), scale: v(0.74, 1), depth: 45, hidden: true }, { id: 'cap', sprite: 'pl_stempel_belum_lunas', x: v(113, 112), y: v(71, 72), scale: v(0.8, 0.88), depth: 46, hidden: true },
          { id: 'gajiA', sprite: 'pl_amplop_gaji', x: v(76, 80), y: v(60, 60), scale: v(0.7, 0.95), depth: 20, hidden: true }, { id: 'gajiR', sprite: 'pl_amplop_gaji', x: v(116, 113), y: v(60, 60), scale: v(0.7, 0.95), depth: 20, hidden: true }, { id: 'sama', sprite: 'pl_sama_dengan', x: v(96, 96.5), y: v(56, 54.5), scale: v(0.75, 0.85), depth: 21, hidden: true },
          { id: 'tombol', sprite: 'pl_tombol_imut_menoleh', x: v(135, 133), y: v(79, 78.5), scale: 1.75, depth: 6, hidden: true, flip: true }, { sprite: 'pl_pagar_depan', x: 132.3, y: 86.4, scale: 1.5, depth: 7 },
          ...[1, 2, 3].map(i => ({ id: `koin${i}`, sprite: 'coin', x: RX, y: FY - 8, scale: 2.2, depth: 22, hidden: true })),
        ],
      }),
      // peta Gang Tanggal Tua: Andi mengajak, gang sudah hidup di belakangnya
      peta([
        lanjut(
          di('ayo', -100, cam([75, 62, 2.2], [75, 66, 1.32], 700, 'Cubic.easeOut')),
          di('ayo', 0, U('andi', 'Ayo kita lihat!', { lebar: v(15, 9) }), { sorak: 'andi', tinggi: 3.5, lama: 420 }, { sfx: 'success' }),
          di('kita', 0, { gerak: 'reza', dy: -2.5, dur: 130 }), di('kita', 140, { gerak: 'reza', dur: 130 }), di('lihat', 0, { gerak: 'arif', dy: -2, dur: 130 }), di('lihat', 140, { gerak: 'arif', dur: 130 }), di('kita', 60, { gerak: 'bukos', sudut: 4, dur: 220 }), di('lihat', 60, jadi('bukos', 'pl_bukos_buku_senang'), { gerak: 'bukos', dur: 200 })),
        napas(550),
      ], {
        clock: 'BULAN 1', endPause: 0, camera: awalKam([[84, 58, 1.5], [78, 60, 1.1]]),
        actors: [{ id: 'andi', sprite: 'andi', x: 75, y: 79, depth: 12, scale: 1.25 }, { id: 'arif', sprite: 'pl_arif', x: v(55, 61), y: 63, depth: 11, scale: 0.8, tenang: true }, { id: 'reza', sprite: 'pl_reza', x: v(95, 87), y: 64, depth: 11, scale: 0.8, tenang: true }, { id: 'bukos', sprite: 'pl_bukos', x: v(56, 62), y: 77, depth: 11.8, scale: 0.85, tenang: true }],
        awal: [jadi('arif', 'pl_arif_senang'), jadi('reza', 'pl_reza_senang'), jadi('bukos', 'pl_bukos_buku')],
      }),
    ] },
    // @@BAB (Bab 2 dan seterusnya)
    // ======================= BAB 2 · SISA SEJUTA (hanya versi long) =======================
    { id: 'bab-2', title: 'Sisa sejuta', short: false, scenes: [
      // peta yang sama dengan akhir Bab 1: Andi masih di tengah gang
      { ...peta([
        L('p2-j',
          angguk('andi', '', 0, 6), lonjak('andi', '', 380, 3),
          muncul('tumpukA', 'uang itu', -60, 0.3), muncul('tumpukR', 'uang itu', 60, 0.3), di('uang itu', 0, { sfx: 'coin' }), ke('', 60, K(75, 56, 1.35), 900),
          goyang('tumpukA', 'masih ada', 0, 2, 4), goyang('tumpukR', 'masih ada', 90, 2, 4),
          di('gang', 0, kw('*GANG TANGGAL TUA*')), ke('gang', -60, K(74, 58, 1.02), 700), angguk('bukos', 'gang', 300),
          di('gaji mereka', -200, kw('')), nama('arif', 'gaji mereka', -150, 'ARIF, 23', TEAL), nama('reza', 'gaji mereka', -20, 'REZA, 23', KORAL), ke('gaji mereka', -150, K(74, 55, 1.4), 520),
          lonjak('arif', 'gaji mereka', -150, 4), lonjak('reza', 'gaji mereka', -20, 4),
          di('gaji mereka', 60, { show: 'gajiA', dur: 40 }, { lempar: 'gajiA', to: 60, toY: 68, tinggi: 6, putar: 360, dur: 380 }), di('gaji mereka', 150, { show: 'gajiR', dur: 40 }, { lempar: 'gajiR', to: 88, toY: 69, tinggi: 6, putar: -360, dur: 380 }),
          di('lima juta', 0, { sfx: 'coin' }, kw('GAJI *5 JUTA*')), lonjak('arif', 'lima juta', 0), lonjak('reza', 'lima juta', 90),
          di('bayar kos', -160, { hide: 'gajiA', dur: 120 }, { hide: 'gajiR', dur: 120 }, kw('5 JUTA - *4 JUTA*')), ke('bayar kos', -200, K(56, 55, 1), 500),
          ...[0, 1, 2].map(i => di('bayar kos', i * 110, { show: `kosK${i}`, dur: 20 }, { lempar: `kosK${i}`, to: 71, toY: 55, tinggi: 8, dur: 340 })), ...[0, 1, 2].map(i => di('makan', i * 110 - 80, { show: `mkn${i}`, dur: 20 }, { lempar: `mkn${i}`, to: 24, toY: 55, tinggi: 14, dur: 420 })),
          di('bayar kos', 340, { sfx: 'kaching' }, jadi('tumpukA', 'pl_koin_tumpuk_2'), jadi('tumpukR', 'pl_koin_tumpuk_2')), di('makan', 330, { sfx: 'kaching' }, jadi('tumpukA', 'pl_koin_tumpuk_1'), jadi('tumpukR', 'pl_koin_tumpuk_1')),
          ...[0, 1, 2].map(i => di('bayar kos', i * 110 + 350, { hide: `kosK${i}`, dur: 40 })), ...[0, 1, 2].map(i => di('makan', i * 110 + 345, { hide: `mkn${i}`, dur: 40 })),
          di('sisanya', -80, kw('SISA *1 JUTA*')), ke('sisanya', -150, K(74, 53, 1.5), 480), goyang('tumpukA', 'sisanya', 300, 2, 8), goyang('tumpukR', 'sisanya', 390, 2, 8), angguk('arif', 'satu juta', 0, 5), angguk('reza', 'satu juta', 120, -5)),
      ], {
        clock: 'BULAN 1', note: 'angka uang: ilustrasi', endPause: 60, camera: K(75, 66, 1.58), walkers: { n: 3, sprites: WARGA, scale: 0.62 },
        actors: [{ id: 'andi', sprite: 'andi', x: 75, y: 79, depth: 13, scale: 1.25 }, orang('arif', 'pl_arif', v(55, 61), 63), orang('reza', 'pl_reza', v(95, 87), 64), orang('bukos', 'pl_bukos', v(56, 62), 77, { scale: 0.85 })],
        awal: [jadi('arif', 'pl_arif_senang'), jadi('reza', 'pl_reza_senang'), jadi('bukos', 'pl_bukos_buku_senang')],
        props: [benda('tumpukA', 'koin_tumpuk_3', 60, 38, { depth: 14, hidden: true, scale: 0.8 }), benda('tumpukR', 'koin_tumpuk_3', 87, 38, { depth: 14, hidden: true, scale: 0.8 }), benda('gajiA', 'amplop_gaji', 61, 38, { depth: 15, hidden: true, scale: 0.45 }), benda('gajiR', 'amplop_gaji', 87, 38, { depth: 15, hidden: true, scale: 0.45 }),
          ...[0, 1, 2].flatMap(i => [{ id: `kosK${i}`, sprite: 'coin', x: i % 2 ? 87 : 60, y: 34, scale: 1.4, depth: 16, hidden: true }, { id: `mkn${i}`, sprite: 'coin', x: i % 2 ? 60 : 87, y: 34, scale: 1.4, depth: 16, hidden: true }])],
      }), transition: 'sambung' },
      // depan warung: amplop yang tidak sempat menginap
      peta([
        L('p2-1',
          angguk('reza', '', 60, 5), G('amplop', '', 40, { key: 'pl_amplop_gaji', at: [0.5, v(0.26, 0.3)], skala: sk(3.6), masuk: 'pop' }), ke('', 0, K(33, 66, 1.45), 700),
          di('sisa sejuta', 0, kw('SISA *1 JUTA*')), G('amplop', 'sisa sejuta', 200, { sudut: -6, skala: sk(3.9), dur: 300 }), lonjak('reza', 'belum pernah', 0),
          G('amplop', 'menginap', -40, { sudut: 14, skala: sk(1.2), dur: 180 }), G('amplop', 'menginap', 120, { hapus: 'pop' }), G('dompet', 'menginap', 130, { key: 'pl_dompet_kosong', at: [0.5, v(0.26, 0.3)], skala: sk(4), masuk: 'pop' }), di('menginap', 130, { sfx: 'scratch' }, kw(''), jadi('reza', 'pl_reza_0')),
          G('dompet', 'orangnya', 0, { sudut: 10, dur: 250 }), G('dompet', 'murah', -80, { hapus: 'naik' }), pose('reza', 'murah', 'reza_senang'),
          di('murah', 60, { move: 'w1', to: 22, toY: 74, dur: 900 }, { move: 'w2', to: 46, toY: 75, dur: 850 }, { move: 'w3', to: 26, toY: 82, dur: 1000 }, { move: 'arif', to: 43, toY: 68, dur: 1050 }), ke('murah', 0, K(34, 68, 1.25), 700),
          ...['w1', 'w2', 'w3', 'arif'].map((w, i) => [di('tiap gajian', i * 200 - 100, { show: `m${i}`, dur: 30 }, { lempar: `m${i}`, to: [22, 46, 26, 43][i], toY: [66, 67, 74, 60][i], tinggi: 9, putar: 0, dur: 360 }, { sfx: 'pop', vol: 0.7 }), lonjak('reza', 'tiap gajian', i * 200 - 100, 2), lonjak(w, 'tiap gajian', i * 200 + 280, 3)]).flat(2),
          di('satu gang', 0, jadi('arif', 'pl_arif_senang'), kw('SATU GANG *KENYANG*')), ...[0, 1, 2, 3].map(i => [lonjak(['w1', 'w2', 'w3', 'arif'][i], 'kenyang', i * 90, 5), di('kenyang', i * 110, { sfx: 'pop' }, { gerak: `m${i}`, sx: 1.35, sy: 1.35, dy: -2, dur: 160 })]).flat(2), pose('reza', 'kenyang', 'reza_sorak_1')),
      ], {
        clock: 'BULAN 1', note: 'angka uang: ilustrasi', endPause: 0, camera: K(34, 62, 1.25),
        actors: [orang('reza', 'pl_reza', 34, 72, { scale: 1 }), orang('arif', 'pl_arif', 66, 66), orang('w1', 'warga', 2, 66), orang('w2', 'girl', 66, 76), orang('w3', 'grandpa', 2, 84)],
        props: [0, 1, 2, 3].map(i => benda(`m${i}`, 'makanan', 34, 64, { scale: 0.32, depth: 20, hidden: true })), awal: [jadi('reza', 'pl_reza_senang')],
      }),
      // kamar Arif: Bendahara dilantik
      tepat('kamar_arif_b1', [
        L('p2-2',
          pose('arif', '', 'arif_senang', 100), ke('', 0, K(99, 72, 1.1), 900),
          ...[0, 1, 2, 3, 4].map(i => [di('uangnya', i * 170 - 60, { show: `k${i}`, dur: 20 }, { lempar: `k${i}`, to: 95, toY: 46, tinggi: 12, putar: 540, dur: 330 }), di('uangnya', i * 170 + 270, { hide: `k${i}`, dur: 30 }, { sfx: 'coin', vol: 0.8 }), di('uangnya', i * 170 + 270, { gerak: 'ayam', sy: 0.93, sx: 1.05, dur: 60 }), di('uangnya', i * 170 + 335, { gerak: 'ayam', dur: 90 })]).flat(2),
          pose('ayam', 'celengan ayam', 'celengan_0_biasa'), lonjak('arif', 'celengan ayam', 0, 2), ke('punya nama', -100, K(99, 63, 1.5), 1100, 'Sine.easeInOut'), goyang('ayam', 'punya nama', 0, 2, 4, 170),
          pose('ayam', 'jabatan', 'celengan_0_bangga'), di('jabatan', 0, { sfx: 'tick' }), angguk('arif', 'jabatan', 0, 5),
          G('papan', 'bendahara', 0, { key: 'pl_papan_bendahara', at: [0.5, v(0.74, 0.66)], skala: sk(5.4), masuk: 'hantam', sudut: -3 }), lonjak('ayam', 'bendahara', 130, 3), di('bendahara', 200, { gerak: 'arif', sudut: 5, sy: 0.93, dur: 260 }), di('bendahara', 160, { sfx: 'success', vol: 0.6 })),
      ], {
        clock: 'BULAN 1', endPause: 300, camera: K(101, 74, 1.02),
        actors: [org('arif', 'pl_arif', 116, { face: 'left' })],
        props: [benda('ayam', 'celengan_0_biasa', 95, 67.5, { scale: 1.1 }), ...[0, 1, 2, 3, 4].map(i => ({ id: `k${i}`, sprite: 'coin', x: 110, y: 84, scale: 2.1, depth: 20, hidden: true }))],
      }),
      // Bu Kos mencatat warga baru, lalu malam turun dan ada warga yang terlewat
      peta([
        L('p2-3',
          angguk('bukos', '', 0, 5), nama('bukos', '', 0, 'BU KOS', '#7a4fa0'), pose('bukos', 'hafal', 'bukos_buku_senang'), di('hafal', 0, { sfx: 'tick' }), angguk('arif', 'keduanya', -150, 5), angguk('reza', 'keduanya', 0, -5),
          ke('andi', -260, K(146, 70, 1.35), 720), jalan('bukos', 'andi', -200, 139, 760, { toY: 84 }), nama('andi', 'andi', 150, 'ANDI', '#6a3fb0'), di('andi', 300, { sorak: 'andi', tinggi: 4, lama: 420 }), ke('menjelajah', 0, K(146, 74, 1.55), 900),
          di('menjelajah', 0, { hadap: 'bukos', ke: 'andi' }, jadi('bukos', 'pl_bukos_buku')), di('langsung', 0, { sorak: 'andi', henti: true }), angguk('bukos', 'dia', 0, 5), di('dia catat', 0, { sfx: 'scratch', vol: 0.6 }), angguk('bukos', 'catat', 0, 7),
          ...['nama', 'asal'].map((k, i) => [G(`c${i}`, k, 0, { teks: ['NAMA  v', 'ASAL  v'][i], at: [v(0.17, 0.5), v(0.2, 0.2) + i * v(0.12, 0.065)], ukuran: 26, warna: '#1a1c2c', bg: '#fff3d8', masuk: 'kiri', dur: 200 }), di(k, 0, { sfx: 'tick' }), angguk('bukos', k, 0, 6)]).flat(2),
          pose('bukos', 'kemampuan', 'bukos_buku_teriak'), di('kemampuan', 0, U('bukos', 'Tanggal tua kuat, Mas?', { lebar: 12 }), { sfx: 'notif', vol: 0.7 }), G('c0', 'kemampuan', -80, { hapus: 'kiri' }), G('c1', 'kemampuan', -30, { hapus: 'kiri' }),
          di('kemampuan', 220, { gerak: 'andi', dx: 1.6, sudut: 7, sy: 0.94, dur: 180 }), di('kemampuan', 450, { gerak: 'bukos', dx: 2, sudut: 5, dur: 260 }), di('bayarnya', 0, { gerak: 'andi', dx: 2.4, sudut: 10, sy: 0.9, dur: 240 }), ke('bayarnya', 0, K(146, 74, 1.72), 500)),
      ], {
        clock: 'BULAN 1', endPause: 0, camera: K(72, 60, 1.35),
        actors: [orang('bukos', 'pl_bukos', 72, 72, { scale: 1 }), orang('arif', 'pl_arif', 60, 62), orang('reza', 'pl_reza', 86, 62), orang('andi', 'andi', 154, 85, { scale: 1.05, face: 'left' })],
        awal: [jadi('bukos', 'pl_bukos_buku')],
      }),
      { ...peta([
        potong('badannya', -140, L('p2-4',
          di('', 0, { ucap: 'bukos', hapus: true }, jadi('bukos', 'pl_bukos_0')), di('', 120, { sfx: 'stamp', vol: 0.5 }), angguk('bukos', '', 100, 8), di('luput', -150, { tint: 0.4, color: '#16204e', dur: 1100 }, { sfx: 'jangkrik', vol: 0.8 }),
          jalan('bukos', 'hanya', 0, 92, 1500, { toY: 66 }), jalan('andi', 'hanya', 100, 149, 900, { toY: 80 }), ke('luput', 0, K(134, 72, 1.3), 700),
          di('warga', -80, { nyala: [[113, 49, 3, 2.2], [125, 49, 3, 2.2]], dur: 500 }, { sfx: 'tick' }), ke('warga', -100, K(119, 52, 1.9), 1000), di('pindah', 0, kw('*WARGA BARU*')), ke('ujung gang', 0, K(119, 48, 2.7), 900))),
      ], {
        clock: 'BULAN 1', endPause: 0, camera: K(146, 74, 1.72),
        actors: [orang('bukos', 'pl_bukos', 141, 84, { scale: 1 }), orang('andi', 'andi', 156.4, 85, { scale: 1.05, face: 'left' })], awal: [jadi('bukos', 'pl_bukos_buku_teriak')],
      }), transition: 'sambung' },
      tempat('konter', [
        lanjut(
          ke('badannya', -100, K(112, 62, 1.5), 1500, 'Sine.easeInOut'), muncul('kecil', 'kecil', -40, 0.3, 300), di('kecil', 0, { sfx: 'pop' }, kw('')), goyang('kecil', 'kecil', 330, 2, 5, 170),
          di('merah', 0, { tint: 0.5, color: '#a01d3e', dur: 130 }, { sfx: 'notif' }), di('merah', 330, { tint: 0.62, color: '#1a1440', dur: 260 }), di('merah', 640, { tint: 0.5, color: '#a01d3e', dur: 130 }), lonjak('kecil', 'merah', 0, 3), ke('merah', 100, K(112, 60, 1.75), 1500),
          goyang('kecil', 'sopannya', 0, 6, 12, 150), di('sopannya', 0, { sfx: 'pop' }), lonjak('kecil', 'luar biasa', 250, 4)),
      ], {
        clock: 'BULAN 1', endPause: 350, camera: K(106, 66, 1.2), awal: [{ tint: 0.62, color: '#1a1440', dur: 0 }],
        props: [benda('kecil', 'tombol_imut_siluet', 112, 66, { depth: 45, scale: 1.3, hidden: true })],
      }),
    ] },
    // ======================= BAB 3 · CUMA =======================
    { id: 'bab-3', title: 'Cuma', scenes: [
      // SHORT: kata paling mahal di konter
      tempat('konter', [
        L('p3-s',
          ke('', 0, K(100, 50, 1.55), 1500, 'Sine.easeInOut'), nama('reza', '', 0, 'REZA, 23', KORAL), lonjak('reza', '', 100, 2), G('hp', '', 0, { key: 'pl_hp_baru', at: [0.5, 0.36], skala: sk(3.4), masuk: 'langsung' }), G('hp', '', 300, { sudut: 6, skala: sk(3.8), dur: 500 }), G('hp', '', 820, { sudut: -5, dur: 420 }), angguk('reza', 'mahal', 0, 5),
          uang('rp', 'konter ini', 0, '4 JUTA', { at: [0.5, 0.62], masuk: 'kanan' }), G('hp', 'bukan', 0, { hapus: 'kiri' }), G('rp', 'bukan', 80, { hapus: 'kiri' }), di('bukan', 0, { sfx: 'scratch' }), goyang('reza', 'bukan', 0, 3, 5),
          ke('tapi', -60, K(27, 42, 1.75), 900), G('kepala', 'tapi', -120, { key: 'pl_reza_belakang', at: [0.5, v(0.6, 0.55)], skala: sk(22), masuk: 'kiri', dur: 330, depth: 150 }), goyang('reza', 'satu kata', 0, 2), G('kepala', 'ditulis', 0, { sudut: 4, dur: 350 }), G('kepala', 'paling besar', 0, { sudut: -4, dur: 350 }), ke('paling besar', 0, K(24, 36, 1.85), 900), di('dinding', 0, kw('*KATA APA?*')), G('kepala', 'dinding', 0, { sudut: 0, dur: 300 }),
          di('cuma', -120, kw('')), G('kepala', 'cuma', -120, { hapus: 'kanan', dur: 260 }), ke('cuma', 0, K(23, 37, 1.9), 160, 'Quad.easeIn'), di('cuma', 90, { sfx: 'stamp' }, { shake: 260, kuat: 0.014 }), G('cuma', 'cuma', 0, { teks: 'CUMA.', at: [0.5, v(0.84, 0.8)], ukuran: v(56, 72), warna: '#ffcd75', masuk: 'hantam' })),
      ], { only: 'short', clock: 'BULAN 1', endPause: 450, camera: K(108, 52, 1.25), actors: [org('reza', 'pl_reza', 106, { depth: 14 })], awal: [jadi('reza', 'pl_reza_belakang')] }),
      // LONG: Reza yang penasaran mendatangi warga baru
      peta([
        potong('sebuah konter', -150, L('p3-j',
          lonjak('reza', '', 0, 3), pose('reza', 'reza', 'reza_tergoda'), ke('', 0, K(96, 60, 1.35), 900), di('penasaran', 0, kw('*PENASARAN*'), { sfx: 'pop' }), di('penasaran', 0, { gerak: 'reza', dx: 1.5, sudut: 7, dur: 220 }), di('penasaran', 280, { gerak: 'reza', dx: 2, sudut: 3, dur: 200 }),
          jalan('reza', 'mendatangi', -200, 112, 1500, { toY: 63 }), jalan('andi', 'mendatangi', 150, 101, 1350, { toY: 66 }), ke('mendatangi', -150, K(116, 55, 1.6), 1400), di('mendatangi', 200, kw('')), di('warga baru', 0, { hadap: 'bukos', ke: 'reza' }), angguk('bukos', 'rumah', 0, 6))),
      ], {
        only: 'long', clock: 'BULAN 1', endPause: 0, camera: K(88, 60, 1.3), walkers: { n: 3, sprites: WARGA, scale: 0.62 },
        actors: [orang('reza', 'pl_reza', 88, 64), orang('andi', 'andi', 76, 68, { scale: 1 }), orang('bukos', 'pl_bukos', 66, 78, { scale: 0.85 })], awal: [jadi('bukos', 'pl_bukos_buku')],
      }),
      tepat('konter', [
        lanjut(
          ke('sebuah', 0, K(96, 72, 1.12), 900), lonjak('reza', 'konter', 0, 3), goyang('reza', 'konter', 420, 2, 5, 160), lonjak('andi', 'konter', 300, 2),
          di('katanya', 0, kw('KATANYA...')), muka('cuma mau', -80, 'reza_face_tergoda'), di('cuma mau', 0, kw('CUMA MAU *LIHAT-LIHAT*'), { sfx: 'pop' }), mukaGoyang('lihat-lihat', 0, 3, 3)),
      ], { only: 'long', clock: 'BULAN 1', endPause: 0, camera: K(96, 74, 1), actors: [org('reza', 'pl_reza', 92, { depth: 14 }), org('andi', 'andi', 71, { y: FL + 4, depth: 15, scale: 1.4 })], awal: [jadi('reza', 'pl_reza_belakang')] }),
      // konter: satu tempat untuk seluruh transaksi
      { ...tempat('konter', [
        L('p3-1',
          di('', 0, { tint: 0, dur: 200 }), pose('reza', '', 'reza_belakang_senang', 60), G('hp', 'ada ha pe', 0, { key: 'pl_hp_baru', at: [v(0.72, 0.5), v(0.36, 0.33)], skala: sk(4.2), masuk: 'naik' }), di('ada ha pe', 80, { sfx: 'success', vol: 0.7 }), G('hp', 'impiannya', 0, { sudut: -7, skala: sk(4.7), dur: 260 }), G('hp', 'seharga', 0, { sudut: 5, dur: 300 }), lonjak('reza', 'impiannya', 0, 4),
          uang('rp', 'empat juta', 0, '4 JUTA', { at: [0.5, v(0.8, 0.76)] }), di('empat juta', 0, { sfx: 'kaching' }), goyang('reza', 'empat juta', 100, 3, 5),
          G('hp', 'sedangkan', 0, { hapus: 'naik' }), G('rp', 'sedangkan', 60, { hapus: 'pop' }), pose('reza', 'isi dompet', 'reza_dompet'), G('dompet', 'isi dompet', -40, { key: 'pl_dompet_kosong', at: [v(0.72, 0.5), v(0.34, 0.33)], skala: sk(5.6), masuk: 'pop' }), di('isi dompet', 0, { sfx: 'pop' }), G('dompet', 'reza tinggal', 0, { sudut: 12, dur: 220 }), G('dompet', 'selembar', 0, { sudut: -10, dur: 180 }), G('dompet', 'selembar', 220, { sudut: 14, dur: 160 }),
          G('struk', 'struk parkir', 0, { key: 'pl_struk_parkir', at: [v(0.72, 0.5), v(0.4, 0.38)], skala: sk(6.4), masuk: 'pop', sudut: 12 }), G('dompet', 'struk parkir', 0, { ke: [v(0.72, 0.5), v(0.2, 0.2)], skala: sk(3.6), sudut: 0, dur: 260 }), di('struk parkir', 0, { sfx: 'scratch' }, kw('*STRUK PARKIR*')), G('struk', 'parkir', 60, { ke: [v(0.7, 0.42), v(0.5, 0.5)], sudut: -14, dur: 330, ease: 'Sine.easeInOut' }), G('struk', 'parkir', 400, { ke: [0.56, v(0.56, 0.56)], sudut: 10, dur: 330, ease: 'Sine.easeInOut' }), pose('reza', 'parkir', 'reza_malu')),
        L('p3-2',
          G('struk', '', 0, { hapus: 'turun' }), G('dompet', '', 0, { hapus: 'naik' }), ke('', 0, K(104, 68, 1.22), 700), pose('reza', '', 'reza_belakang', 60), di('tombol', 0, { gerak: 'tombol', dy: 16, dur: 0 }),
          di('tombol', 20, { show: 'tombol', dur: 40 }, { gerak: 'tombol', dur: 320, ease: 'Back.easeOut' }, { sfx: 'pop' }), nama('tombol', 'kecil', 60, 'BAYAR NANTI', KORAL), di('kecil', 0, { gerak: 'reza', dy: -1, sudut: 5, dur: 160 }), lonjak('tombol', 'kasir', 0, 3),
          goyang('tombol', 'melambaikan', -100, 6, 13, 150), ke('melambaikan', 0, K(110, 62, 1.42), 1100), di('tangan', 0, { emote: 'tombol', icon: 'heart' }), angguk('tombol', 'bertanya', 0, 8), angguk('tombol', 'sopan', 100, -8),
          pose('tombol', 'mau bayar', 'tombol_imut_merayu', -40), di('mau bayar', 0, U('tombol', 'Bayar nanti saja, Kak?', { lebar: 13 }), { sfx: 'notif', vol: 0.8 }), di('mau bayar', 120, { gerak: 'reza', sudut: 6, dy: -1, dur: 200 }), di('kak?', 0, { gerak: 'tombol', sudut: 12, sx: 1.1, sy: 1.1, dur: 180, ease: 'Back.easeOut' }), ke('kak?', 0, K(111, 60, 1.6), 350)),
        L('p3-3',
          di('', 0, { ucap: 'tombol', hapus: true }, { untag: 'tombol' }, { gerak: 'tombol', dur: 160 }), ke('', 0, K(102, 68, 1.16), 500), G('x12', '', 60, { teks: 'CICILAN 12x', at: [v(0.24, 0.5), v(0.3, 0.27)], ukuran: 26, warna: '#c9d2e4', masuk: 'pop' }), di('dua belas', 0, { sfx: 'tick', vol: 0.6 }), G('x12', 'dua belas', 0, { sudut: 3, skala: 1.08, dur: 160 }), pose('tombol', 'kali', 'tombol_imut_ramah'),
          G('cuma', 'cuma', 0, { teks: 'CUMA\n400 RIBU', sub: 'sebulan (angka ilustrasi)', at: [v(0.24, 0.5), v(0.32, 0.25)], ukuran: v(48, 54), warna: '#ffffff', bg: KORAL, masuk: 'hantam', depth: 159 }), lonjak('tombol', 'empat ratus', 0, 4), lonjak('reza', 'empat ratus', 140, 2),
          G('cuma', 'reza mendengar', -60, { ke: [v(0.5, 0.5), v(0.2, 0.225)], skala: 0.72, dur: 260 }), G('x12', 'reza mendengar', -60, { ke: [0.5, v(0.2, 0.225)], dur: 10 }), muka('reza mendengar', -60, 'reza_face_tergoda', { at: [0.5, v(0.62, 0.56)], skala: sk(7.4) }), mukaGoyang('semuanya', 0, 3, 4), di('mendengar', 0, kw('*CUMA...*')),
          G('x12', 'kecuali', 0, { ke: [0.5, v(0.4, 0.345)], sudut: 0, dur: 260, ease: 'Back.easeOut' }), di('kecuali', 0, { sfx: 'pop', vol: 0.7 }), G('dorong', 'dua belas kalinya', -200, { key: 'pl_tombol_imut_ramah', at: [0.2, v(0.4, 0.345)], skala: sk(3.6), masuk: 'kiri', dur: 200, depth: 161 }), G('dorong', 'kalinya', 0, { ke: [1.3, v(0.4, 0.345)], sudut: 10, dur: 420, ease: 'Quad.easeIn' }), G('x12', 'kalinya', 40, { ke: [1.7, v(0.4, 0.345)], sudut: 14, dur: 420, ease: 'Quad.easeIn' }), di('kalinya', 0, { sfx: 'gunting', vol: 0.6 })),
        L('p3-4',
          mukaPergi('', 0), G('cuma', '', 0, { hapus: 'naik' }), di('', 0, kw('')), ke('', 0, K(98, 74, 1.05), 500), G('hit', 'dikalikan', -100, { teks: '12 x 400.000', at: [v(0.27, 0.5), v(0.22, 0.21)], ukuran: 30, bg: '#1a1c2c', masuk: 'turun' }), di('dikalikan', 0, { sfx: 'tick' }), pose('reza', 'dikalikan', 'reza_0'),
          uang('tot', 'empat juta', 0, '4,8 JUTA', { at: [v(0.27, 0.5), v(0.34, 0.275)], ukuran: 56, masuk: 'hantam', bg: '#1a1c2c', sub: undefined }), lonjak('tombol', 'empat juta', 120, 3), goyang('reza', 'empat juta', 150, 3, 6), G('lebih', 'delapan ratus', 0, { teks: '+800 RIBU', sub: 'angka ilustrasi', at: [v(0.76, 0.5), v(0.53, 0.42)], ukuran: 34, warna: '#ffffff', bg: KORAL, masuk: 'kanan' }), di('delapan ratus', 0, { sfx: 'buzz' }),
          pose('reza', 'tapi', 'reza_hp_senang'), ...['hit', 'tot', 'lebih'].map((k, i) => G(k, 'siapa', -150 + i * 90, { hapus: 'turun', sudut: i % 2 ? 25 : -25, dur: 480 })).flat(), di('siapa', 0, { sfx: 'gunting', vol: 0.6 }), ke('siapa', 0, K(97, 78, 1.45), 700),
          ...['sempat', 'depan', 'baru'].map((k, i) => [di(k, 0, { kilat: 160, terang: 0.5 }, { sfx: 'pop' }), pose('reza', k, ['reza_hp_tergoda', 'reza_pamer', 'reza_hp_senang'][i], 60, { sudut: [6, -6, 4][i] })]).flat(2), angguk('tombol', 'berhitung', 0, 10)),
        L('p3-5',
          pose('reza', '', 'reza_tergoda'), di('', 0, { hadap: 'reza', ke: 'tombol' }), ke('', 0, K(104, 70, 1.3), 500), di('memencetnya', -120, { gerak: 'reza', dx: 3, sudut: 10, dur: 160 }),
          di('memencetnya', 0, jadi('tombol', 'pl_tombol_imut_pencet'), { gerak: 'tombol', sy: 0.7, sx: 1.16, dur: 70 }, { sfx: 'pop' }, { shake: 140, kuat: 0.008 }, kw('*KLIK*')), di('memencetnya', 150, { gerak: 'tombol', dur: 260, ease: 'Back.easeOut' }), G('hp', 'memencetnya', 160, { key: 'pl_hp_baru', at: [0.72, v(0.3, 0.32)], skala: sk(2), masuk: 'pop' }), G('hp', 'memencetnya', 420, { ke: [0.36, v(0.58, 0.6)], skala: sk(0.9), sudut: -360, dur: 420, ease: 'Quad.easeIn' }), G('hp', 'memencetnya', 850, { hapus: 'pop' }), pose('reza', 'memencetnya', 'reza_pamer', 840), di('memencetnya', 850, { sfx: 'kaching' }, kw('')),
          di('memencetnya', 300, { move: 'andi', to: 74, dur: 700 }), pose('tombol', 'tersenyum', 'tombol_imut_ramah'), di('tersenyum', 0, { emote: 'tombol', icon: 'heart' }), angguk('tombol', 'tersenyum', 250, 8),
          ke('kalau dilihat', -100, K(113, 58, 1.85), 1500, 'Sine.easeInOut'), di('baik-baik', 0, { hadap: ['andi', 'reza'], ke: 'tombol' }), di('badannya', 0, { gerak: 'tombol', sx: 1.07, sy: 0.9, dur: 180 }),
          di('bertambah', 0, { gerak: 'tombol', sx: 1.34, sy: 1.34, dur: 260, ease: 'Back.easeOut' }, { sfx: 'buzz', vol: 0.6 }, { shake: 160, kuat: 0.006 }, kw('*+1 UKURAN*')), di('besar', 150, { gerak: 'tombol', sx: 1.4, sy: 1.28, dur: 160 }), di('besar', 330, { gerak: 'tombol', sx: 1.34, sy: 1.34, dur: 200 }), skor('besar', 0, [0, 1], 1, 'HP BARU')),
        { ...L('p3-o',
          di('', 0, { gerak: 'tombol', dur: 200 }), G('labelSkor', '', 0, { hapus: 'pop' }), di('', 0, kw('')), ke('', 0, K(100, 70, 1.14), 500), di('', 60, { stiker: 'cuma', at: [0.5, 0.3], size: 1.5, life: 3000 }, { sfx: 'pop' }), pose('reza', '', 'reza_senang', 100), G('tanya', 'pernah kamu', 0, { teks: '?', at: [0.24, v(0.36, 0.4)], ukuran: 90, warna: '#ffcd75', masuk: 'pop' }), G('tanya2', 'gara-gara', 0, { teks: '?', at: [0.16, v(0.5, 0.6)], ukuran: 70, masuk: 'pop' }), lonjak('reza', 'gara-gara', 0, 3),
          di('tulis', 0, kw('*CUMA APA?*'), { sfx: 'notif', vol: 0.7 }), lonjak('andi', 'tulis', 0, 4), G('tanya', 'tombolnya', -100, { hapus: 'pop' }), G('tanya2', 'tombolnya', -60, { hapus: 'pop' }), ke('tombolnya', -100, K(112, 60, 1.7, [104, 68, 1.72]), 700), goyang('tombol', 'tidak akan', 0, 3, 7, 160), pose('tombol', 'dia ramah', 'tombol_imut_ramah', 0), di('dia ramah', 0, kw('')), goyang('tombol', 'dia ramah', 200, 6, 13, 140)), only: 'short' },
      ], {
        clock: 'BULAN 1', endPause: 300, camera: K(96, 74, 1.05),
        actors: [org('reza', 'pl_reza', 92, { depth: 14 }), org('andi', 'andi', 71, { y: FL + 4, depth: 15, scale: 1.4 })], awal: [jadi('reza', 'pl_reza_belakang')],
        props: [benda('tombol', 'tombol_imut_ramah', 114, 66.5, { scale: 1.25, depth: 10, hidden: true })],
      }), transition: 'sambung' },
    ] },
    // ======================= BAB 4 · HARUS MENDONGAK =======================
    { id: 'bab-4', title: 'Harus mendongak', scenes: [
      // SHORT: kamar penuh barang, dompet kosong
      tempat('kamar_reza_b6', [
        L('p4-s',
          ke('', 0, K(44, 62, 1.2), 1200, 'Sine.easeInOut'), nama('reza', '', 60, 'REZA, 23', KORAL), lonjak('reza', '', 200, 3), angguk('reza', 'kamar', 0, 5),
          ke('punya sepatu', -80, K(66, 34, 1.7), 420), G('a', 'sepatu', 0, { key: 'pl_sepatu', at: [0.5, v(0.62, 0.62)], skala: sk(4.6), masuk: 'kiri' }), di('sepatu', 0, { sfx: 'pop' }),
          G('a', 'tiket', -80, { hapus: 'naik' }), G('b', 'tiket', 0, { key: 'pl_tiket_konser', at: [0.5, v(0.62, 0.62)], skala: sk(4.8), masuk: 'kanan', sudut: -6 }), di('tiket', 0, { sfx: 'pop' }), G('b', 've i pe', 0, { sudut: 6, skala: sk(5.2), dur: 240 }),
          G('b', 'monitor', -120, { hapus: 'naik' }), ke('monitor', -140, K(95, 58, 1.9), 420), di('monitor', 60, { kilat: 160, terang: 0.5 }, { sfx: 'success', vol: 0.6 }), ke('besar', 0, K(95, 57, 2.1), 600),
          ke('yang tidak', -100, K(46, 70, 1.35), 520), pose('reza', 'yang tidak', 'reza_rebahan_malu', 100), di('dia punya', 0, { gerak: 'reza', sudut: 2, dur: 200 }),
          G('d', 'cuma uang', -20, { key: 'pl_dompet_kosong', at: [0.5, v(0.34, 0.36)], skala: sk(6), masuk: 'pop' }), di('cuma uang', 0, { sfx: 'scratch' }, kw('*CUMA UANG*')), G('d', 'uang', 60, { sudut: 14, dur: 240 }), G('d', 'uang', 320, { sudut: -6, dur: 300 })),
      ], { only: 'short', clock: 'BULAN 6', endPause: 420, camera: K(44, 58, 1.05), actors: [org('reza', 'pl_reza', 45.5, { y: 77.6 })], awal: [jadi('reza', 'pl_reza_rebahan_senang')] }),
      // LONG: tombol ikut pulang
      { ...peta([
        potong('ke kamar', -150, L('p4-j',
          di('', 0, { clock: 'BULAN', from: 1, to: 4, dur: 700 }), jalan('tombol', '', 0, 97, 2500, { kostum: true, keepFacing: true, toY: 64 }), jalan('reza', '', 0, 84, 2500, { toY: 64 }), ke('', 0, K(92, 60, 1.35), 2400, 'Sine.easeInOut'),
          di('akrab', -200, { hadap: 'andi', ke: 'tombol' }, { hadap: 'bukos', ke: 'tombol' }, { emote: 'tombol', icon: 'heart' }), lonjak('andi', 'akrab', 0, 4), pose('bukos', 'akrab', 'bukos_buku', 150), di('akrab', 0, { sfx: 'notif', vol: 0.6 }), angguk('bukos', 'jadi', 100, 6))),
      ], {
        only: 'long', clock: 'BULAN 1', endPause: 0, camera: K(113, 56, 1.6), walkers: { n: 2, sprites: WARGA, scale: 0.62 },
        actors: [orang('reza', 'pl_reza', 105, 64), orang('andi', 'andi', 74, 78, { scale: 1 }), orang('bukos', 'pl_bukos', 62, 72, { scale: 0.85 })], props: [benda('tombol', 'tombol_sedang_ramah', 118, 64, { scale: 0.62, depth: 11.6 })],
      }) },
      tepat('kamar_reza_b1', [
        lanjut(
          ke('kamar', 0, K(38, 72, 1.12), 900), lonjak('rezaD', 'reza,', 0, 2),
          di('minta', -60, { show: 'tombol', dur: 30 }, { lempar: 'tombol', to: 22, toY: 71, tinggi: 16, putar: 0, dur: 420 }), di('minta', 360, { sfx: 'stamp' }, { shake: 180, kuat: 0.01 }, { gerak: 'tombol', sy: 0.7, sx: 1.2, dur: 0 }), di('minta', 380, { gerak: 'tombol', dur: 300, ease: 'Back.easeOut' }),
          di('duduk', 0, { gerak: 'rezaD', dx: 5, sudut: 7, dur: 220, ease: 'Back.easeOut' }, kw('*TOMBOL IKUT PULANG*')), di('sendiri', 100, { gerak: 'rezaD', dx: 5, dur: 260 }), angguk('tombol', 'sendiri', 0, 7)),
      ], { only: 'long', clock: 'BULAN 4', endPause: 0, camera: K(38, 72, 1), actors: [org('rezaD', 'pl_reza', 53, { y: 88 })], awal: [jadi('rezaD', 'pl_reza_duduk_kasur_hp')], props: [benda('tombol', 'tombol_sedang_ramah', 74, 60, { scale: 0.95, depth: 10, hidden: true })] }),
      // kamar BULAN 4: bisikan pertama dan tiket untuk berdua
      { ...tempat('kamar_reza_b1', [
        L('p4-1',
          ke('', 0, K(40, 72, 1.2), 700), pose('rezaD', '', 'reza_duduk_kasur_hp_senang', 60, { dx: 5 }), G('layar', 'melirik', -120, { key: 'pl_hp_baru', at: [v(0.76, 0.5), v(0.29, 0.3)], skala: sk(4.4), masuk: 'naik' }), G('sep', 'sepatu', -40, { key: 'pl_sepatu', at: [v(0.76, 0.5), v(0.29, 0.3)], skala: sk(4), masuk: 'pop' }), di('sepatu', 0, { sfx: 'pop' }),
          pose('tombol', 'si tombol', 'tombol_sedang_merayu'), nama('tombol', 'si tombol', 0, 'BAYAR NANTI', KORAL), di('berbisik', 0, { gerak: 'tombol', dx: 6, sudut: 12, dur: 260 }, { gerak: 'rezaD', dx: 5, sudut: -5, dur: 220 }), G('layar', 'berbisik', 0, { hapus: 'naik' }), G('sep', 'berbisik', 30, { hapus: 'naik' }),
          di('cuma dua', 0, { untag: 'tombol' }, U('tombol', 'Cuma 220 ribu, Kak.', { lebar: 13 }), { sfx: 'notif', vol: 0.7 }), G('kali', 'puluh ribu', -300, { teks: 'x 6 BULAN', sub: 'angka ilustrasi', at: [0.72, v(0.3, 0.3)], ukuran: 22, warna: '#c9d2e4', masuk: 'pop' }), goyang('tombol', 'dua ratus', 200, 4, 6, 180),
          di('sepatunya', -60, { ucap: 'tombol', hapus: true }, { hide: 'rezaD', dur: 60 }, { show: 'reza', dur: 50 }, { gerak: 'tombol', dur: 200 }), G('kali', 'sepatunya', -60, { hapus: 'pop' }), G('sep', 'sepatunya', 0, { key: 'pl_sepatu', at: [v(0.74, 0.6), v(0.34, 0.34)], skala: sk(4.4), masuk: 'turun' }), di('sepatunya', 0, { sfx: 'pop' }, { sorak: 'reza', tinggi: 11, lama: 520 }), G('sep', 'memang', 0, { ke: [v(0.74, 0.6), v(0.28, 0.28)], sudut: -12, dur: 330 }), G('sep', 'ringan', 0, { ke: [v(0.74, 0.6), v(0.24, 0.24)], sudut: 10, dur: 330 }), di('ringan', 0, kw('*RINGAN SEKALI*')), pose('tombol', 'ringan', 'tombol_sedang_ramah')),
        L('p4-2',
          di('', 0, { sorak: 'reza', henti: true }), G('sep', '', 0, { hapus: 'kiri' }), G('t1', 'tiket', -80, { key: 'pl_tiket_konser', at: [v(0.74, 0.5), v(0.24, 0.27)], skala: sk(4.8), masuk: 'kanan', sudut: 4 }), di('tiket', 0, { sfx: 'pop' }), angguk('tombol', 'konser', 0, 8), pose('reza', 'reza beli', 'reza_hp_tergoda'),
          G('t2', 'dua', -20, { key: 'pl_tiket_konser', at: [v(0.74, 0.5), v(0.24, 0.27)], skala: sk(4.8), masuk: 'langsung', sudut: 4 }), G('t2', 'dua', 20, { ke: [v(0.78, 0.46), v(0.36, 0.4)], sudut: -7, dur: 260, ease: 'Back.easeOut' }), di('dua', 0, { sfx: 'pop' }, kw('BELI *DUA*')),
          di('satu untuk', -350, { show: 'arif', dur: 40 }, { move: 'arif', to: 73, dur: 620 }), ke('satu untuk', -200, K(56, 74, 1.05), 600), G('t2', 'arif', 0, { ke: [0.78, v(0.6, 0.6)], skala: sk(1.6), sudut: 10, dur: 330, ease: 'Quad.easeIn' }), G('t2', 'arif', 340, { hapus: 'pop' }), G('t1', 'arif', 0, { ke: [0.46, v(0.6, 0.6)], skala: sk(1.6), dur: 330, ease: 'Quad.easeIn' }), G('t1', 'arif', 340, { hapus: 'pop' }), pose('arif', 'arif', 'arif_senang', 330),
          di('sebab', 0, kw(''), { sorak: ['reza', 'arif'], tinggi: 7, lama: 430 }, { sfx: 'success' }), ...['#7a2f9a', '#a03a5a', '#2f5a9a', '#7a2f9a'].map((c, i) => di('uang nanti', i * 300 - 250, { tint: 0.32, color: c, dur: 90 })).flat(), di('uang nanti', 0, { konfeti: 26 }),
          di('rasanya', 100, { tint: 0, dur: 250 }), ke('ditraktir', -350, K(36, 66, 1.3), 520), G('st', 'ditraktir', 0, { key: 'pl_struk', at: [v(0.42, 0.22), v(0.26, 0.38)], skala: sk(2.6), masuk: 'pop', sudut: -6 }), di('ditraktir', 0, { sfx: 'kaching' }), pose('tombol', 'ditraktir', 'tombol_sedang_merayu', 0, { sx: 1.1, sy: 1.1 }), angguk('tombol', 'orang lain', 0, 9)),
      ], {
        clock: 'BULAN 4', endPause: 60, camera: K(38, 72, 1.12),
        actors: [org('rezaD', 'pl_reza', 53, { y: 88 }), org('reza', 'pl_reza', 50, { hidden: true }), org('arif', 'pl_arif', 100, { hidden: true, face: 'left' })],
        awal: [jadi('rezaD', 'pl_reza_duduk_kasur_hp'), { gerak: 'rezaD', dx: 5, dur: 0 }, jadi('reza', 'pl_reza_senang')], props: [benda('tombol', 'tombol_sedang_ramah', 22, 71, { scale: 0.95, depth: 10 })],
      }), transition: 'hard' },
      // BULAN 6: semuanya kecil sampai dijumlahkan
      tempat('kamar_reza_b6', [
        L('p4-3',
          di('', 0, { clock: 'BULAN', from: 4, to: 6, dur: 500 }), ke('', 0, K(112, 74, 1.12), 1000), lonjak('reza', 'keenam', 0, 3), pose('reza', 'cicilannya', 'reza_hp_senang'),
          ...['cumi', 'nanti', 'sikat'].map((k, i) => [G(k, 'tiga aplikasi', (i - 1) * 190, { key: `pl_app_${k}`, at: [0.22 + i * 0.28, v(0.25, 0.27)], skala: sk(2.4), masuk: 'pop' }), di('tiga aplikasi', (i - 1) * 190, { sfx: 'tick' }), G(k, 'semuanya', i * 130, { sudut: i % 2 ? 8 : -8, dur: 160 }), G(k, 'terasa kecil', i * 80, { skala: sk(1.7), sudut: 0, dur: 220 })]).flat(2), di('tiga aplikasi', 0, kw('*3 APLIKASI*')), di('terasa', 0, kw('*KECIL...*')), angguk('reza', 'terasa', 0, -5),
          di('sampai', -60, kw('')), ...['cumi', 'nanti', 'sikat'].map((k, i) => G(k, 'sampai', -60, { ke: [0.22 + i * 0.28, v(0.17, 0.15)], dur: 260 })).flat(), pose('reza', 'iseng', 'reza_hp'), ...['400', '+ 220', '+ 280', '+ 300'].map((t, i) => [G(`n${i}`, 'menjumlahkannya', -420 + i * 210, { teks: t, at: [0.5, v(0.19 + i * 0.078, 0.27 + i * 0.085)], ukuran: 27, bg: '#1a1c2c', masuk: 'kanan', dur: 160 }), di('menjumlahkannya', -420 + i * 210, { sfx: 'tick' })]).flat(2),
          ...[0, 1, 2, 3].map(i => G(`n${i}`, 'satu koma', -130, { hapus: 'pop', dur: 100 })).flat(), muka('satu koma', 60, 'reza_face_panik', { at: [0.5, v(0.68, 0.66)], skala: sk(6.4) }), uang('tot', 'satu koma', 0, '1,2 JUTA\nSEBULAN', { at: [0.5, v(0.36, 0.3)], ukuran: 50, bg: KORAL, warna: '#ffffff', masuk: 'hantam' }), di('satu koma', 130, { sfx: 'buzz' }), mukaGoyang('juta', 0, 4, 4)),
        L('p4-4',
          mukaPergi('', 0), G('tot', '', 0, { hapus: 'naik' }), ...['cumi', 'nanti', 'sikat'].map(k => G(k, '', 0, { hapus: 'pop' })).flat(), G('bt', '', 160, { key: 'pl_batang_gaji', at: [0.5, v(0.3, 0.3)], skala: sk(2.5), masuk: 'kiri' }), pose('reza', '', 'reza_lega', 200), G('bt', 'tiga puluh', 0, { sudut: -1.5, skala: sk(2.62), dur: 200 }), di('tiga puluh', 0, { sfx: 'tick' }, kw('DI BAWAH *30%*')),
          di('aman', -100, { sfx: 'success' }, kw('*AMAN?*')), lonjak('reza', 'aman', 0, 4), G('bt', 'aman', 0, { sudut: 0, skala: sk(2.5), dur: 250 }),
          G('bt', 'masalahnya', 0, { key: 'pl_batang_gaji_potong', sx: 1.06, sy: 0.8, dur: 90 }), G('bt', 'masalahnya', 100, { dur: 200, ease: 'Back.easeOut' }), di('masalahnya', 0, { sfx: 'gunting' }, kw('')), pose('reza', 'masalahnya', 'reza_0'),
          G('bt', 'sisa gaji', -60, { hapus: 'naik' }), G('ks', 'sisa gaji', 0, { key: 'pl_kotak_sisa', at: [v(0.74, 0.5), v(0.36, 0.43)], skala: sk(3.3), masuk: 'naik' }), G('bk', 'cuma satu', -120, { key: 'pl_balok_12juta', at: [v(0.74, 0.5), v(0.12, 0.17)], skala: sk(3.3), masuk: 'turun' }), G('bk', 'satu juta', 0, { ke: [v(0.74, 0.5), v(0.22, 0.28)], dur: 110, ease: 'Quad.easeIn' }), di('satu juta', 100, { sfx: 'buzz' }, { shake: 160, kuat: 0.008 }, kw('*TIDAK MUAT*')), G('bk', 'satu juta', 120, { ke: [v(0.74, 0.5), v(0.16, 0.22)], sudut: 7, dur: 150 }), G('bk', 'satu juta', 290, { ke: [v(0.74, 0.5), v(0.22, 0.28)], sudut: -3, dur: 110, ease: 'Quad.easeIn' }), G('ks', 'satu juta', 400, { sy: 0.92, dur: 80 }), G('ks', 'satu juta', 490, { dur: 160 }), pose('reza', 'satu juta', 'reza_panik', 60)),
      ], {
        clock: 'BULAN 4', endPause: 0, camera: K(118, 78, 1), actors: [org('reza', 'pl_reza', 108)], awal: [jadi('reza', 'pl_reza_belanja')],
      }),
      // menoleh, lalu mendongak
      tempat('kamar_reza_b6', [
        L('p4-5',
          pose('reza', '', 'reza_samping_1', 40), di('menoleh', 0, { gerak: 'reza', dx: 1, sudut: 4, dur: 200 }), di('ke tombol', 0, U('reza', 'Eh, ini...', { lebar: 12 }), { sfx: 'pop' }), ke('', 0, K(48, 100, 1.75), 900, 'Sine.easeInOut'), angguk('reza', 'untuk protes', 0, 8),
          di('tapi', 0, { ucap: 'reza', hapus: true }), ke('harus', -80, K(42, 44, 1.75), 1500, 'Sine.easeInOut'), di('mendongak', 0, { gerak: 'reza', sudut: -14, dx: 1, dur: 400 }, { sfx: 'dengung', vol: 0.4 }),
          ke('sekarang', -80, K(41, 66, 0.98, [54, 73, 1.24]), 620, 'Back.easeOut'), pose('tombol', 'sekarang', 'tombol_lemari_ramah', 0), di('setinggi', 0, { sfx: 'stamp' }, { shake: 260, kuat: 0.012 }, kw('SETINGGI *LEMARI*')), di('setinggi', 100, jadi('reza', 'pl_reza_panik'), { gerak: 'reza', dx: 3, dy: -3, sudut: 0, dur: 130 }), di('setinggi', 240, { gerak: 'reza', dx: 4, dur: 160 }), skor('lemari', 0, [0, 2], 1, 'KONSER BERDUA'), goyang('tombol', 'lemari', 250, 3, 3, 160)),
        { ...L('p4-o',
          di('', 0, kw('')), G('labelSkor', '', 0, { hapus: 'pop' }), G('q', '', 100, { teks: '? + ? + ? = ?', at: [0.5, v(0.24, 0.24)], ukuran: 36, bg: '#1a1c2c', warna: '#ffcd75', masuk: 'turun' }), G('q', 'menjumlahkan', 0, { skala: 1.12, dur: 180 }), G('q', 'cicilanmu', 0, { skala: 1, dur: 180 }), di('hari ini', 0, { sfx: 'tick' }), angguk('tombol', 'semua', 0, 4), lonjak('reza', 'hari ini', 0, 3),
          G('q', 'bandingkan', 0, { hapus: 'naik' }), G('c1', 'bandingkan', 60, { teks: 'CICILAN', at: [0.5, v(0.2, 0.2)], ukuran: 36, bg: KORAL, masuk: 'kiri' }), G('c2', 'sisa', 0, { teks: 'SISA GAJI', at: [0.5, v(0.31, 0.36)], ukuran: 36, bg: TEAL, masuk: 'kanan' }), di('sisa', 0, { sfx: 'pop' }), G('c3', 'bukan', -40, { teks: 'GAJI', at: [0.5, v(0.42, 0.52)], ukuran: 36, bg: '#566c86', masuk: 'naik' }), G('x', 'gajinya', 0, { key: 'pl_silang', at: [0.5, v(0.42, 0.52)], skala: sk(4), masuk: 'hantam' }), di('gajinya', 0, { sfx: 'scratch' }), G('c2', 'gajinya', 100, { skala: 1.15, dur: 200 }), pose('tombol', 'gajinya', 'tombol_lemari_menoleh', 150)), only: 'short' },
      ], {
        clock: 'BULAN 6', endPause: 380, camera: K(56, 96, 1.6), actors: [org('reza', 'pl_reza', 60, { y: 112, depth: 14, face: 'left' })],
        props: [benda('tombol', 'tombol_lemari_menunduk', 34, 98, { scale: 1.12, depth: 10 })],
      }),
    ] },
    // ======================= BAB 5 · AYAM TIDAK BERKEDIP =======================
    { id: 'bab-5', title: 'Ayam tidak berkedip', scenes: [
      tempat('kamar_arif_b6_malam', [
        L('p5-s',
          ke('', 0, K(38, 66, 1.4), 1500, 'Sine.easeInOut'), nama('arif', '', 200, 'ARIF, 23', TEAL), di('jam dua', 0, { tint: 0.24, color: '#5fcde4', dur: 160 }), di('jam dua', 400, { tint: 0.3, color: '#0b0f2a', dur: 500 }), angguk('arif', 'laki-laki', 0, 2), di('paling hemat', 0, kw('*PALING HEMAT*')), lonjak('arif', 'gang ini', 0, 1.5),
          di('hampir', -80, kw('')), G('layar', 'hampir', -60, { key: 'pl_layar_goda', at: [0.5, v(0.44, 0.45)], skala: v(2.5, 3.6), masuk: 'naik' }), G('layar', 'memencet', 0, { skala: v(2.7, 3.9), sudut: -3, dur: 220 }), di('memencet', 0, { sfx: 'notif' }), G('layar', 'bayar nanti', 0, { skala: v(2.6, 3.7), sudut: 3, dur: 220 }), G('layar', 'nanti', 100, { sudut: 0, dur: 160 }),
          G('layar', 'yang mencegahnya', -80, { hapus: 'turun' }), di('yang mencegahnya', -80, { tint: 0.86, color: '#05060f', dur: 160 }, { music: false }, { untag: 'arif' }), ke('yang mencegahnya', -60, K(94, 56, 1.9), 420), di('mencegahnya', 0, { show: 'mata', dur: 60 }), di('mencegahnya', 330, { gerak: 'mata', sy: 0.1, dur: 60 }), di('mencegahnya', 420, { gerak: 'mata', dur: 60 }),
          di('seekor', 0, { tint: 0.15, color: '#0b0f2a', dur: 120 }, { hide: 'mata', dur: 60 }, { sfx: 'notif' }, { shake: 160, kuat: 0.006 }), lonjak('ayam', 'seekor', 0, 3), ke('seekor', 0, K(94, 57, 2.4), 420, 'Back.easeOut'), di('ayam', 0, kw('*SEEKOR AYAM*')), di('ayam', 300, { music: true })),
      ], {
        only: 'short', clock: '02.00', endPause: 450, camera: K(42, 66, 1.12), actors: [org('arif', 'pl_arif', 41, { y: 83 })], awal: [jadi('arif', 'pl_arif_telentang_malam_tergoda'), { tint: 0.3, color: '#0b0f2a', dur: 0 }],
        props: [benda('ayam', 'celengan_2_curiga', 94, 67.5, { scale: 1.1 }), benda('mata', 'celengan_mata', 94, 67.5, { scale: 1.1, depth: 45, hidden: true })],
      }),
      // cahaya Tombol di kamar Reza menembus dinding
      { ...tempat('kamar_reza_b6_malam', [
        potong('ke kamar', -120, L('p5-j',
          di('', 0, { clock: 'BULAN', from: 6, to: 8, dur: 500 }), di('', 0, { tint: 0.34, color: '#ff3d5a', dur: 260 }, { sfx: 'notif', vol: 0.7 }), di('', 420, { tint: 0.12, color: '#ff3d5a', dur: 260 }), lonjak('tombol', 'tombol', 0, 2), di('tombol itu', 200, { tint: 0.42, color: '#ff3d5a', dur: 220 }), ke('tembus', -150, K(161, 60, 1.3), 640, 'Cubic.easeIn'))),
      ], {
        only: 'long', clock: 'BULAN 6', endPause: 0, camera: K(41, 66, 0.98), props: [benda('tombol', 'tombol_lemari_ramah', 34, 98, { scale: 1.12, depth: 41 })],
      }), transition: 'hard' },
      tepat('kamar_arif_b6_malam', [
        lanjut(
          di('ke kamar', 0, { tint: 0.4, color: '#ff3d5a', dur: 0 }), di('sebelah', 100, { tint: 0.14, color: '#ff3d5a', dur: 400 }), ke('ke kamar', 0, K(38, 66, 1.35), 1100), di('jadi arif', 0, { gerak: 'arif', dy: -1, sudut: 2, dur: 180 }), di('jadi arif', 200, { gerak: 'arif', dur: 180 }), di('tidak bisa', 0, { tint: 0.36, color: '#ff3d5a', dur: 200 }, kw('*TIDAK BISA TIDUR*')), di('tidur', 100, { tint: 0.14, color: '#ff3d5a', dur: 300 }), goyang('arif', 'tidur', 0, 3, 2),
          di('apalagi', 0, kw(''), { sfx: 'notif' }), G('foto', 'mengirim', -120, { key: 'pl_layar_foto_bening', at: [0.5, v(0.42, 0.45)], skala: v(2.5, 3.5), masuk: 'naik' }), G('foto', 'konser', 0, { sudut: 3, dur: 200 }), di('foto', 0, { sfx: 'pop' }),
          G('foto', 'mereka', -40, { ke: [v(0.3, 0.3), v(0.27, 0.3)], skala: v(1.3, 1.9), sudut: -6, dur: 220 }), muka('mereka', 0, 'arif_face_iri', { at: [0.58, v(0.62, 0.6)], skala: sk(7.2) }), di('mereka', 100, { stiker: 'iri', at: [0.76, 0.3], size: 1.1, life: 1500 })),
      ], {
        only: 'long', clock: 'BULAN 8', endPause: 60, camera: K(44, 66, 1.15), actors: [org('arif', 'pl_arif', 41, { y: 83 })], awal: [jadi('arif', 'pl_arif_telentang_malam_iri')], props: [benda('ayam', 'celengan_2_belakang', 94, 67.5, { scale: 1.1 })],
      }),
      tempat('kamar_arif_b6_malam', [
        L('p5-1',
          G('hp', '', 0, { key: 'pl_hp_arif', at: [0.5, v(0.36, 0.38)], skala: sk(4), masuk: 'naik' }), ke('', 0, K(38, 68, 1.3), 900), G('hp', 'sudah tua', 0, { sudut: -8, dur: 180 }), di('sudah tua', 0, { sfx: 'scratch', vol: 0.6 }), G('hp', 'jadi di foto', 0, { sudut: 0, skala: sk(5), dur: 220 }), angguk('arif', 'jadi di foto', 0, 2),
          G('hp', 'penyanyinya', -40, { hapus: 'pop', dur: 100 }), G('fa', 'penyanyinya', -20, { key: 'pl_layar_foto_jemuran', at: [0.5, v(0.42, 0.45)], skala: v(2.5, 3.5), masuk: 'pop' }), G('fa', 'mirip', 0, { sudut: 5, dur: 180 }), di('jemuran', 0, { sfx: 'scratch' }, kw('*MIRIP JEMURAN*')), G('fa', 'jemuran', 0, { sudut: -4, skala: v(2.7, 3.8), dur: 160 }),
          di('di foto reza', -60, kw('')), G('fa', 'di foto reza', -100, { ke: [v(0.27, 0.27), v(0.4, 0.42)], skala: v(1.9, 2.3), sudut: 0, dur: 260 }), G('fr', 'di foto reza', 0, { key: 'pl_layar_foto_bening', at: [v(0.73, 0.73), v(0.4, 0.42)], skala: v(1.9, 2.3), masuk: 'kanan' }), G('la', 'di foto reza', 120, { teks: 'ARIF', at: [0.27, v(0.62, 0.86)], ukuran: 26, bg: TEAL, masuk: 'pop' }), G('lr', 'di foto reza', 200, { teks: 'REZA', at: [0.73, v(0.62, 0.86)], ukuran: 26, bg: KORAL, masuk: 'pop' }), di('di foto reza', 100, { sfx: 'pop' }),
          G('la', 'keringat', -60, { hapus: 'pop' }), G('lr', 'keringat', -60, { hapus: 'pop' }), G('fa', 'keringat', -60, { hapus: 'kiri' }), G('fr', 'keringat', -60, { ke: [v(0.6, 0.55), v(0.52, 0.55)], skala: v(5, 6.5), dur: 380, ease: 'Cubic.easeInOut' }), di('keringat', 350, { sfx: 'tetes' }), G('t', 'penyanyinya saja', 0, { key: 'spark', at: [v(0.78, 0.68), v(0.42, 0.4)], skala: sk(12), masuk: 'pop' }), G('t', 'kelihatan', -100, { skala: sk(17), sudut: 45, dur: 300 }), di('kelihatan', -100, { sfx: 'tetes' }, kw('*KERINGATNYA KELIHATAN*'))),
      ], { clock: 'BULAN 8', endPause: 0, camera: K(40, 68, 1.15), actors: [org('arif', 'pl_arif', 41, { y: 83 })], awal: [jadi('arif', 'pl_arif_telentang_malam_iri')], props: [benda('ayam', 'celengan_2_belakang', 94, 67.5, { scale: 1.1 })] }),
      // satu gang menyala koral, satu jendela gelap
      petaMalam([
        L('p5-2',
          ke('', 0, K(80, 56, 1.05), 1500, 'Sine.easeInOut'), di('menurut', 0, { nyala: [[82, 49, 2.4, 2]], warna: '#ff6b7e', dur: 200 }, { sfx: 'tick' }),
          di('paylater', 0, { counter: 'PAYLATER BANK', value: 0, unit: ' JUTA', src: 'REKENING (BUKAN ORANG)', at: [0.5, v(0.19, 0.24)], ukNilai: v(48, 54) }), di('tiga puluh', -100, { count: 35, dur: 800, unit: ' JUTA', final: '35,5 JUTA', src: 'REKENING, BUKAN ORANG\nOJK, Okt 2026 via Bisnis.com' }),
          ...[[113, 49], [125, 49], [18, 50], [30, 50], [100, 28], [40, 27], [128, 92], [112, 92], [160, 50]].map(([x, y], i) => di('di bank', i * 210, { nyala: [[x, y, 2.4, 2]], warna: '#ff6b7e', dur: 160 }, { sfx: 'tick', vol: 0.5 })).flat(),
          ke('di bank', 0, K(116, 56, 1.05), 1900, 'Sine.easeInOut'), ke('arif merasa', -300, K(60, 52, 1.8), 800), nama('arif', 'arif merasa', 0, 'ARIF', TEAL), di('arif merasa', 0, { show: 'arif', dur: 200 }), pose('arif', 'hanya dia', 'arif_pasrah'), di('hanya dia', 0, kw('*BELUM DIAJAK*'), { sfx: 'jangkrik', vol: 0.8 }), di('diajak', -200, { gerak: 'arif', sy: 0.92, sudut: -4, dur: 300 })),
      ], { clock: 'BULAN 8', endPause: 0, camera: K(84, 56, 1), actors: [orang('arif', 'pl_arif', 58, 64, { hidden: true, depth: 42 })], awal: [jadi('arif', 'pl_arif_iri')] }),
      // jari di atas tombol
      tempat('kamar_arif_b6_malam', [
        L('p5-3',
          muka('', 0, 'arif_face_tergoda', { at: [0.5, v(0.66, 0.64)], skala: sk(6.8) }), G('tb', '', 60, { key: 'pl_tombol_imut_merayu', at: [0.5, v(0.29, 0.26)], skala: sk(6), masuk: 'pop' }), G('tb', 'jarinya', 0, { sudut: 10, dur: 180 }), G('tb', 'atas tombol', -60, { sudut: -8, skala: sk(7), dur: 200 }), di('jarinya', 0, { sfx: 'notif', vol: 0.7 }), mukaGoyang('sudah', 0, 3, 3),
          di('dan dia', -80, { music: false }), G('tb', 'dan dia', -40, { hapus: 'pop' }), mukaJadi('merasa', 'arif_face_panik'), di('ada yang', 0, { tint: 0.75, color: '#05060f', dur: 250 }), G('muka', 'menonton', 0, { sx: 0.97, sy: 1.04, dur: 120 }),
          mukaPergi('dari atas', -120), di('dari atas', 130, { tint: 0.32, color: '#0b1030', dur: 200 }), ke('dari atas', -80, K(94, 62, 1.35), 500), ke('bendahara', 0, K(94, 57, 2.1), 420), lonjak('ayam', 'bendahara', 0, 2), di('bendahara', 0, { sfx: 'stamp' }), ke('ayam', 0, K(94, 56, 2.7), 700, 'Sine.easeInOut'), di('tidak berkedip', 0, kw('*TIDAK BERKEDIP*'))),
        // hening: mata ayam, mata Arif, mata ayam
        { sfx: 'jangkrik', vol: 0.8 }, { camera: K(94, 54, 3.3), dur: 550, ease: 'Sine.easeInOut' }, { gambar: 'mk', key: 'pl_arif_face_panik', at: [0.5, 0.5], skala: v(10, 13), masuk: 'langsung', depth: 150 }, { sfx: 'tick' }, napas(620), { gambar: 'mk', hapus: 'pudar', dur: 10 }, { sfx: 'tick' }, { camera: K(94, 54, 4), dur: 640, ease: 'Sine.easeIn' },
      ], { clock: 'BULAN 8', endPause: 60, camera: K(60, 66, 1.05), props: [benda('ayam', 'celengan_2_curiga', 94, 67.5, { scale: 1.1 })] }),
      // batal, mimpi ayam pecah, paginya beli tunai
      tempat('kamar_arif_b6_malam', [
        potong('jadi paginya', -120, L('p5-4',
          di('', 0, { music: true }), ke('', 0, K(40, 66, 1.3), 500), pose('arif', 'batal', 'arif_tidur_malam', 100), di('batal', 0, { sfx: 'pop' }, kw('*BATAL*')), di('memencet', 0, { gerak: 'arif', sy: 0.95, dur: 200 }),
          di('lalu bermimpi', -80, kw(''), { tint: 0.66, color: '#5a3a9a', dur: 260 }), G('ay', 'bermimpi', 0, { key: 'pl_celengan_2_kaget', at: [0.5, v(0.4, 0.42)], skala: sk(6), masuk: 'pudar' }), G('ay', 'ayam itu', -100, { sudut: 14, dur: 200 }), G('ay', 'pecah', -120, { hapus: 'pop', dur: 60 }), G('pc', 'pecah', -20, { key: 'pl_celengan_pecah', at: [0.5, v(0.42, 0.44)], skala: sk(6), masuk: 'hantam' }), di('pecah', 0, { sfx: 'gunting' }))),
      ], { clock: 'BULAN 8', endPause: 0, camera: K(50, 66, 1.1), actors: [org('arif', 'pl_arif', 41, { y: 83 })], awal: [jadi('arif', 'pl_arif_telentang_malam_panik')], props: [benda('ayam', 'celengan_2_curiga', 94, 67.5, { scale: 1.1 })] }),
      tempat('kamar_arif_b6', [
        lanjut(
          di('jadi paginya', -100, { kilat: 260 }), lonjak('arif', 'paginya', -60, 6), ke('paginya', 0, K(97, 70, 1.15), 700), di('membeli', 0, jadi('arif', 'pl_arif_lega')), di('ha pe bekas', 0, { sfx: 'pop' }), G('hb', 'ha pe bekas', -40, { key: 'pl_hp_bekas', at: [0.8, v(0.3, 0.32)], skala: sk(3.4), masuk: 'pop', sudut: -5 }), G('hb', 'bekas', 100, { sudut: 5, dur: 260 }),
          ...[0, 1, 2, 3].map(i => [di('dua juta', i * 130, { show: `k${i}`, dur: 20 }, { lempar: `k${i}`, to: 128 + i * 2, toY: 100, tinggi: 14, putar: 540, dur: 420 }, { sfx: 'coin', vol: 0.8 }), di('dua juta', i * 130, { gerak: 'ayam', sy: 0.9, sx: 1.08, dur: 60 }), di('dua juta', i * 130 + 65, { gerak: 'ayam', dur: 60 })]).flat(2), di('dua juta', 0, jadi('ayam', 'pl_celengan_2_kaget')), uang('tn', 'tunai', 0, 'TUNAI 2 JUTA', { at: [0.5, v(0.85, 0.86)], ukuran: 34, bg: TEAL, warna: '#ffffff', sub: 'sisa tabungan 6 juta (ilustrasi)' }), di('tunai', 0, { sfx: 'kaching' }),
          G('hb', 'bendahara', -100, { hapus: 'naik' }), G('tn', 'bendahara', -60, { hapus: 'turun' }), ke('bendahara', -60, K(97, 62, 1.7), 520), pose('ayam', 'bendahara', 'celengan_1_curiga'), pose('ayam', 'tersinggung', 'celengan_1_belakang', -40), di('tersinggung', 0, { sfx: 'buzz', vol: 0.6 }, { ...kw('*TERSINGGUNG*'), y: v(0.1, 0.835) }), di('tersinggung', 150, jadi('arif', 'pl_arif_malu'), { gerak: 'arif', dx: -2, sudut: -5, dur: 200 })),
      ], {
        clock: 'BULAN 8', endPause: 0, camera: K(97, 74, 1), actors: [org('arif', 'pl_arif', 117, { face: 'left' })], awal: [jadi('arif', 'pl_arif_panik')],
        props: [benda('ayam', 'celengan_2_biasa', 94, 67.5, { scale: 1.1 }), ...[0, 1, 2, 3].map(i => ({ id: `k${i}`, sprite: 'coin', x: 94, y: 56, scale: 2, depth: 20, hidden: true }))],
      }),
      // magrib: HP bekas mati, tetapi lunas
      tempat('kamar_arif_b6', [
        L('p5-5',
          G('hb', '', 0, { key: 'pl_hp_bekas', at: [0.5, v(0.34, 0.36)], skala: sk(4.4), masuk: 'pop' }), ke('', 0, K(98, 70, 1.15), 900), G('hb', 'habis', -40, { key: 'pl_hp_bekas_mati', sudut: 6, dur: 100 }), di('habis', -40, { sfx: 'buzz' }), di('magrib', 0, { tint: 0.3, color: '#ff8a3c', dur: 300 }, kw('*TIAP MAGRIB*')), pose('arif', 'habis', 'arif_pasrah'), 
          di('fotonya', -40, kw('')), G('hb', 'fotonya', -60, { hapus: 'turun' }), G('fa', 'fotonya', 0, { key: 'pl_layar_foto_jemuran', at: [v(0.42, 0.42), v(0.4, 0.42)], skala: v(1.9, 2.6), masuk: 'kiri', sudut: -5 }), G('fr', 'tetap kalah', 0, { key: 'pl_layar_foto_bening', at: [v(0.58, 0.55), v(0.44, 0.46)], skala: v(2, 2.7), masuk: 'hantam', sudut: 5 }), skor('kalah', 0, [0, 3], 1, 'FOTO KONSER BENING'),
          G('fa', 'dan arif', -60, { hapus: 'kiri' }), G('fr', 'dan arif', -40, { hapus: 'kanan' }), muka('arif tetap', 0, 'arif_face_iri', { at: [0.5, v(0.6, 0.58)], latar: '#5a2a1a' }), mukaGoyang('iri', -100, 3, 4),
          mukaPergi('tapi', -120), G('labelSkor', 'tapi', -100, { hapus: 'pop' }), ke('tapi', -80, K(98, 60, 1.7), 700), pose('ayam', 'tapi', 'celengan_1_biasa'), di('ha pe itu', 0, { show: 'hpk', dur: 100 }, { sfx: 'pop' }), lonjak('hpk', 'ha pe itu', 60, 3), pose('ayam', 'tidak pernah', 'celengan_1_bangga'), G('ls', 'menagih', 0, { teks: 'LUNAS', at: [0.5, v(0.76, 0.74)], ukuran: 60, bg: TEAL, masuk: 'hantam', sudut: -4 }), di('menagih', 120, { sfx: 'success' })),
      ], {
        clock: 'BULAN 8', endPause: 280, camera: K(100, 73, 1.02), actors: [org('arif', 'pl_arif', 117, { face: 'left' })], awal: [jadi('arif', 'pl_arif_hp')],
        props: [benda('ayam', 'celengan_1_belakang', 90, 67.5, { scale: 1.1 }), benda('hpk', 'hp_bekas_mati', 105, 67.5, { scale: 0.42, hidden: true, depth: 9.5 })],
      }),
      // pancingan: dari teal menembus dinding ke koral
      { ...tempat('kamar_arif_b6_malam', [
        potong('ha pe', -160, L('p5-k', pose('ayam', '', 'celengan_1_curiga'), di('sebelah', -200, { gerak: 'ayam', sudut: -6, dur: 200 }, { tint: 0.4, color: '#ff3d5a', dur: 250 }), ke('kamar', 0, K(34, 60, 1.3), 900, 'Cubic.easeIn'))),
      ], { only: 'long', clock: 'BULAN 8', endPause: 0, camera: K(98, 60, 1.6), props: [benda('ayam', 'celengan_1_bangga', 90, 67.5, { scale: 1.1 })] }), transition: 'hard' },
      tepat('kamar_reza_b6_malam', [
        lanjut(
          di('satunya', -200, { tint: 0.7, color: '#12081e', dur: 200 }), ke('ha pe', 0, K(50, 66, 1.25), 900), G('hp', 'mulai', -100, { key: 'pl_hp_bayar', at: [0.5, v(0.46, 0.46)], skala: sk(4.6), masuk: 'naik' }), di('berbunyi', 0, { sfx: 'buzz' }, { sfx: 'notif' }, { tint: 0.5, color: '#ff2040', dur: 80 }, { shake: 260, kuat: 0.008 }), ...[0, 1, 2, 3].map(i => G('hp', 'berbunyi', i * 80, { key: `pl_hp_bayar_getar${i % 2}`, sudut: i % 2 ? 5 : -5, dur: 70 })).flat()),
      ], { only: 'long', clock: 'BULAN 8', endPause: 60, camera: K(44, 66, 1.1), awal: [{ tint: 0.5, color: '#12081e', dur: 0 }], props: [] }),
      { ...tempat('kamar_arif_b6_malam', [
        L('p5-o',
          pose('ayam', '', 'celengan_1_biasa'), ke('', 0, K(95, 60, 1.8), 1300, 'Sine.easeInOut'), pose('ayam', 'mencegah', 'celengan_1_curiga'), G('ly', 'jarimu', -100, { key: 'pl_layar_goda', at: [0.5, v(0.42, 0.45)], skala: v(2.5, 3.5), masuk: 'naik' }), ...[0, 1, 2].map(i => G('ly', 'tombol beli', i * 220 - 100, { skala: i % 2 ? v(2.5, 3.5) : v(2.68, 3.75), dur: 180 })).flat(), di('tombol beli', 0, { sfx: 'notif' }, kw('*BELI?*')),
          G('ly', 'arif punya', -120, { hapus: 'turun' }), di('arif punya', -100, kw('')), pose('ayam', 'punya ayam', 'celengan_1_bangga'), di('punya ayam', 0, { sfx: 'success', vol: 0.6 }), lonjak('ayam', 'ayam', 100, 4),
          muka('kamu punya', -60, 'celengan_1_curiga', { at: [0.5, v(0.5, 0.5)], skala: sk(6.4) }), G('muka', 'siapa?', -60, { skala: sk(11), dur: 700, ease: 'Sine.easeIn' }), di('siapa?', 0, kw('*KAMU PUNYA SIAPA?*'))),
      ], { only: 'short', clock: 'BULAN 8', endPause: 500, camera: K(95, 62, 1.5), props: [benda('ayam', 'celengan_1_belakang', 95, 67.5, { scale: 1.1 })] }), transition: 'hard' },
    ] },
    // ======================= BAB 6 · LIMIT KAKAK KAMI NAIKKAN =======================
    { id: 'bab-6', title: 'Limit Kakak kami naikkan', scenes: [
      tempat('kamar_reza_b6', [
        L('p6-s',
          G('hp', '', 0, { key: 'pl_hp_bayar', at: [0.5, v(0.5, 0.5)], skala: v(6.2, 5.6), masuk: 'langsung' }), nama('reza', '', 0, 'REZA, 23', KORAL), G('hp', '', 60, { sudut: 4, dur: 200 }), G('hp', '', 280, { sudut: -4, dur: 200 }),
          ...['ha pe reza', 'penuh sapaan', 'manis'].map((k, i) => [G(`b${i}`, k, 0, { teks: ['SELAMAT\nPAGI, KAK!', 'SUDAH\nBANGUN?', 'JANGAN LUPA\nAKU, YA'][i], at: [[0.28, 0.72, 0.28][i], v([0.24, 0.3, 0.38][i], [0.24, 0.4, 0.56][i])], ukuran: 21, bg: '#fff3d8', warna: '#a0304a', masuk: ['kiri', 'kanan', 'kiri'][i] }), di(k, 0, { sfx: 'notif' }), G('hp', k, 0, { sudut: i % 2 ? 5 : -5, dur: 120 })]).flat(2),
          G('hp', 'seperti orang', -80, { hapus: 'turun' }), di('seperti orang', -80, { untag: 'reza' }), muka('seperti orang', 0, 'reza_face_senang', { at: [0.5, v(0.68, 0.66)], skala: sk(6.4), latar: '#ff8aa8' }), mukaGoyang('baru punya', 0, 3, 4), di('pacar', 0, { konfeti: 22, warna: ['#ff5f73', '#ff9ab0', '#ffd0da'] }, { sfx: 'success', vol: 0.6 }), G('muka', 'pacar', 0, { sudut: 7, sx: 1.06, sy: 1.06, dur: 220, ease: 'Back.easeOut' }),
          ...[0, 1, 2].map(i => [G(`b${i}`, 'tidak punya', i * 130 - 100, { hapus: 'pop' }), di('tidak punya', i * 130 - 100, { sfx: 'pop' })]).flat(2), di('reza tidak', -60, { konfeti: 0 }), mukaJadi('tidak punya', 'reza_face_biasa'), G('sp', 'pacar. dia', -60, { teks: 'SIAPA, YA?', at: [0.5, v(0.26, 0.24)], ukuran: 28, bg: '#fff3d8', warna: '#3a2416', masuk: 'pop' }),
          G('sp', 'dia punya', -40, { hapus: 'pop' }), mukaJadi('dia punya', 'reza_face_malu'), ...[0, 1, 2].map(i => [G(`t${i}`, 'cicilan', i * 90 - 20, { key: 'pl_surat_tagihan', at: [0.2 + i * 0.3, v([0.3, 0.24, 0.32][i], [0.32, 0.26, 0.34][i])], skala: sk(3), masuk: 'turun', sudut: [-9, 3, 10][i], dur: 180 })]).flat(2), di('cicilan', 0, { sfx: 'buzz' }, { shake: 260, kuat: 0.01 }, kw('*CICILAN*')), mukaJadi('cicilan', 'reza_face_panik')),
      ], { only: 'short', clock: 'BULAN 12', endPause: 420, camera: K(44, 66, 1.1), actors: [org('reza', 'pl_reza', 53, { y: 88 })], awal: [jadi('reza', 'pl_reza_duduk_kasur_senang')] }),
      tempat('kamar_reza_b6_malam', [
        potong('sampai di', -160, L('p6-j',
          di('', 0, { clock: 'BULAN', from: 8, to: 12, dur: 700 }), G('hp', '', 0, { key: 'pl_hp_bayar', at: [0.5, v(0.52, 0.52)], skala: sk(4.6), masuk: 'langsung' }), G('t0', 'sehari', -40, { key: 'pl_surat_tagihan', at: [0.5, v(0.22, 0.2)], skala: sk(2.6), masuk: 'pop' }), di('sehari', 0, { sfx: 'notif' }, { tint: 0.3, color: '#ff2040', dur: 200 }),
          ...[1, 2, 3, 4, 5, 6].map(i => [G(`t${i}`, 'lama-lama', i * 130 - 100, { key: 'pl_surat_tagihan', at: [[0.2, 0.8, 0.16, 0.84, 0.28, 0.72][i - 1], v([0.26, 0.24, 0.5, 0.52, 0.72, 0.74][i - 1], [0.25, 0.25, 0.5, 0.5, 0.76, 0.76][i - 1])], skala: sk(2.4), sudut: i % 2 ? -10 : 9, masuk: i % 2 ? 'kiri' : 'kanan', dur: 160 }), di('lama-lama', i * 130 - 100, { sfx: 'notif', vol: 0.6 }), G('hp', 'lama-lama', i * 130 - 100, { key: `pl_hp_bayar_getar${i % 2}`, sudut: i % 2 ? 6 : -6, dur: 80 })]).flat(2), di('tiap jam', 0, kw('*TIAP JAM*')))),
      ], { only: 'long', clock: 'BULAN 8', endPause: 0, camera: K(50, 66, 1.25), awal: [{ tint: 0.5, color: '#2a0a24', dur: 0 }] }),
      peta([
        lanjut(
          ke('sampai', 0, K(33, 65, 1.65), 700), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => di('di warung', i * 110, { gerak: 'hp', sudut: i % 2 ? 14 : -14, dx: i % 2 ? 0.6 : -0.6, dur: 90 })).flat(), di('warung', 0, { sfx: 'buzz' }, { hadap: 'andi', ke: 'hp' }), lonjak('andi', 'warung', 100, 3), 
          jalan('reza', 'pura-pura', -120, 20, 900, { toY: 70 }), di('tidak kenal', 0, { sfx: 'buzz' }, U('reza', 'Bukan punya saya.', { lebar: 11 })), di('tidak kenal', 60, jadi('reza', 'pl_reza_malu'), { hadap: 'reza', ke: 5 }), ...[0, 1, 2, 3, 4, 5, 6].map(i => di('ha pe-nya', i * 100 - 100, { gerak: 'hp', sudut: i % 2 ? 16 : -16, dx: i % 2 ? 0.8 : -0.8, dur: 85 })).flat(), di('sendiri', 0, { gerak: 'reza', sudut: -6, dx: -1, dur: 200 }), angguk('andi', 'ha pe-nya', 0, 7)),
      ], {
        only: 'long', transition: 'swipe', clock: 'BULAN 12', endPause: 60, camera: K(33, 63, 1.4), walkers: { n: 2, sprites: WARGA, scale: 0.62 },
        actors: [orang('reza', 'pl_reza', 31, 70, { scale: 1 }), orang('andi', 'andi', 48, 74, { scale: 1, face: 'left' })], props: [benda('meja', 'bangku', 38, 76, { scale: 1.1, depth: 11 }), benda('hp', 'hp_bayar', 36, 71, { scale: 0.26, depth: 14 }), benda('mkn', 'makanan', 41, 71.5, { scale: 0.26, depth: 13.9 })],
      }),
      // kamar malam: denda datang, tombol tidak muat lagi
      tepat('kamar_reza_b6_malam', [
        L('p6-1',
          ke('', 0, K(44, 66, 1.02, [56, 79, 1.22]), 900), G('ks', '', 100, { key: 'pl_kotak_sisa', at: [v(0.78, 0.5), v(0.5, 0.56)], skala: sk(3.4), masuk: 'naik' }), G('bk', 'bayarannya', -120, { key: 'pl_balok_12juta', at: [v(0.78, 0.5), v(0.24, 0.28)], skala: sk(3.4), masuk: 'turun' }), G('bk', 'kurang', -80, { ke: [v(0.78, 0.5), v(0.39, 0.4)], dur: 110, ease: 'Quad.easeIn' }), di('kurang', 30, { sfx: 'buzz' }, { shake: 160, kuat: 0.008 }), uang('kr', 'dua ratus', 0, 'KURANG 200 RIBU', { ukuran: 30, bg: KORAL, warna: '#ffffff', at: [0.5, v(0.23, 0.24)], masuk: 'kanan' }), G('bk', 'dua ratus', 60, { sudut: 9, dur: 180 }),
          G('bk', 'jadi telat', -60, { hapus: 'turun', sudut: 40 }), G('ks', 'jadi telat', 0, { hapus: 'turun' }), G('kr', 'jadi telat', 0, { hapus: 'pop' }), G('tl', 'telat', 0, { teks: 'TELAT', at: [0.5, v(0.24, 0.24)], ukuran: 46, bg: '#1a1c2c', warna: '#ff8a9a', masuk: 'pop' }), G('tm', 'denda', -40, { key: 'pl_tagihan_tumpuk', at: [v(0.76, 0.5), v(0.5, 0.56)], skala: sk(4), masuk: 'hantam' }), G('tl', 'denda', 0, { teks: '+ DENDA', sudut: -5, skala: 1.15, dur: 130 }),
          G('tm', 'tombol bayar', -120, { hapus: 'turun' }), G('tl', 'tombol bayar', -120, { hapus: 'naik' }), di('tombol bayar', -60, { show: 'tombol', dur: 100 }, { gerak: 'tombol', sy: 1.03, dur: 200 }), di('tetap sopan', 0, U('tombol', 'Selamat malam, Kak.', { lebar: 14 }), { sfx: 'notif', vol: 0.7 }), angguk('tombol', 'tetap sopan', 0, 4), pose('reza', 'tetap sopan', 'reza_malu'),
          di('tidak muat', -80, { ucap: 'tombol', hapus: true }), di('tidak muat', 0, { gerak: 'tombol', sx: 1.24, sy: 1.2, dur: 200, ease: 'Back.easeOut' }, { sfx: 'buzz' }, { shake: 400, kuat: 0.01 }, { ...kw('*TIDAK MUAT DI KAMAR*'), y: v(0.93, 0.835) }), di('di kamar', 0, { gerak: 'tombol', sx: 1.55, sy: 1.42, dur: 260, ease: 'Back.easeOut' }, { sfx: 'stamp' }), di('di kamar', 0, jadi('reza', 'pl_reza_panik'), { gerak: 'reza', dx: 5, sudut: 8, dur: 220 })),
      ], {
        clock: 'BULAN 12', endPause: 0, camera: K(48, 68, 1, [60, 79, 1.24]), actors: [org('reza', 'pl_reza', 64, { y: 110, depth: 14, face: 'left' })], awal: [jadi('reza', 'pl_reza_hp')], props: [benda('tombol', 'tombol_lemari_ramah', 38, 100, { scale: 1.05, depth: 10, hidden: true })],
      }),
      // HP yang ingin kabur, lalu ketukan di pintu
      tempat('kamar_reza_b6_malam', [
        L('p6-2',
          ke('', 0, K(50, 72, 1.35, [58, 82, 1.6]), 900), di('membalik', 0, jadi('hp', 'pl_hp_telungkup'), { gerak: 'hp', sy: 1.7, sx: 0.85, dur: 0 }, { sfx: 'pop' }), di('membalik', 20, { gerak: 'hp', dur: 220, ease: 'Bounce.easeOut' }), pose('reza', 'supaya diam', 'reza_lega'), di('supaya diam', 0, kw('*HENING*')),
          di('tapi', -50, kw('')), pose('reza', 'terus bergetar', 'reza_0'), ...Array.from({ length: 16 }, (_, i) => di('dia terus', i * 125, { gerak: 'hp', dx: Math.min(28, i * 1.9), dy: i % 2 ? -0.8 : 0, sudut: i % 2 ? 4 : -4, dur: 110 }, ...(i % 4 ? [] : [{ sfx: 'buzz', vol: 0.8 }]))).flat(), ke('berjalan', 0, K(62, 76, 1.7, [60, 86, 1.95]), 1000), di('berjalan', 0, { hadap: 'reza', ke: 'hp' }), angguk('reza', 'berjalan', 0, 5),
          di('tepi kasur', 100, { gerak: 'hp', dx: 36, dy: 28, sudut: 120, dur: 330, ease: 'Quad.easeIn' }), di('tepi kasur', 430, { hide: 'hp', dur: 20 }, { sfx: 'scratch' }, { shake: 200, kuat: 0.012 }), G('rt', 'tepi kasur', 440, { key: 'pl_hp_retak1', at: [0.5, v(0.42, 0.44)], skala: sk(5), masuk: 'pop', sudut: 9 }),
          G('rt', 'sepertinya', 0, { ke: [0.5, v(0.26, 0.26)], skala: sk(3.2), dur: 260 }), muka('sepertinya', 60, 'reza_face_panik', { at: [0.5, v(0.66, 0.66)], skala: sk(6.8) }), G('rt', 'ingin kabur', -60, { ke: [0.9, v(0.22, 0.26)], sudut: 24, dur: 420 }), di('kabur', 0, { sfx: 'buzz' }, kw('*INGIN KABUR*')), mukaGoyang('kabur', 0, 3, 5)),
      ], {
        clock: 'BULAN 12', endPause: 0, camera: K(44, 72, 1.15, [56, 80, 1.45]), actors: [org('reza', 'pl_reza', 54, { y: 108, depth: 14 })], awal: [jadi('reza', 'pl_reza_hp_panik')], props: [benda('hp', 'hp_bayar', 37, 74, { scale: 0.62, depth: 13 })],
      }),
      tempat('kamar_reza_b6_malam', [
        L('p6-3',
          ke('', 0, K(166, 62, 1.25), 500), ...[0, 1, 2].map(i => di('diketuk', i * 210 - 60, { sfx: 'stamp', vol: 0.8 }, { shake: 110, kuat: 0.01 })).flat(), di('pintunya', 0, kw('*TOK TOK TOK*')),
          di('dan reza', -80, kw('')), ke('dan reza', -80, K(40, 74, 1.35), 420), di('sembunyi', -60, { show: 'sel', dur: 40 }, { gerak: 'sel', sy: 0.3, dur: 0 }, { sfx: 'pop' }), di('sembunyi', -40, { gerak: 'sel', dur: 260, ease: 'Back.easeOut' }), ...Array.from({ length: 7 }, (_, i) => di('selimut', i * 170, { gerak: 'sel', dx: i % 2 ? 0.6 : -0.6, dur: 90 })).flat(), di('mengira', 0, { swap: 'sel', to: 'pl_selimut_intip', dur: 0 }),
          ke('ternyata', -120, K(168, 66, 1.3), 420), di('ternyata', -60, { show: 'bukos', dur: 120 }), pose('bukos', 'bu kos', 'bukos_buku'), nama('bukos', 'bu kos', 0, 'BU KOS', '#7a4fa0'), di('bu kos', 0, { sfx: 'success', vol: 0.5 }), pose('bukos', 'tagihan juga', 'bukos_buku_teriak'), di('tagihan juga', 0, { sfx: 'buzz' }, U('bukos', 'Tanggal lima, Mas Reza.', { lebar: 13 })), lonjak('bukos', 'juga', 0, 3)),
      ], {
        clock: 'BULAN 12', endPause: 0, camera: K(150, 66, 1.1), actors: [org('bukos', 'pl_bukos', 172, { y: 96, hidden: true, scale: 1.7, face: 'left' })], props: [benda('sel', 'selimut_1', 38, 76, { scale: 1.3, depth: 12, hidden: true })],
      }),
      // kabar gembira
      tempat('kamar_reza_b6_malam', [
        L('p6-4',
          ke('', 0, K(42, 72, 1), 700), di('ramah', 0, { gerak: 'tombol', sudut: 4, dx: 3, dur: 200 }), di('ramah', 220, { gerak: 'sel', sy: 0.9, dur: 90 }, { sfx: 'pop' }), di('ramah', 320, { gerak: 'sel', dur: 120 }, { gerak: 'tombol', dur: 200 }), angguk('tombol', 'tinggal', 200, 4),
          G('ck', 'setiap satu', 0, { teks: 'CICILAN', sub: '10 KALI BAYAR', at: [v(0.77, 0.5), v(0.2, 0.18)], ukuran: 30, bg: '#1a1c2c', ukSub: 24, masuk: 'turun' }), ...Array.from({ length: 9 }, (_, i) => [G(`z${i}`, 'satu cicilan', i * 105, { key: 'pl_centang', at: [v(0.59 + i * 0.045, 0.12 + i * 0.09), v(0.44, 0.38)], skala: v(0.9, 1.3), masuk: 'pop', dur: 120 }), di('satu cicilan', i * 105, { sfx: 'tick', vol: 0.5 })]).flat(2), di('hampir selesai', 0, kw('*9 DARI 10*')),
          ...['ck', 'z0', 'z1', 'z2', 'z3', 'z4', 'z5', 'z6', 'z7', 'z8'].map(k => G(k, 'dia datang', -60, { hapus: 'naik' })).flat(), di('dia datang', -60, kw('')), pose('tombol', 'dia datang', 'tombol_lemari_merayu', 0, { sx: 1.3, sy: 1.22 }), di('kabar', 0, { konfeti: 30, warna: ['#ff5f73', '#ff9ab0', '#ffd23f'] }), di('membawa', 0, { swap: 'sel', to: 'pl_selimut_intip', dur: 0 }), lonjak('sel', 'gembira', 0, 2),
          G('lm', 'limit kakak', -20, { teks: 'LIMIT KAKAK\nKAMI NAIKKAN', at: [0.5, v(0.27, 0.24)], ukuran: 36, bg: TEAL, masuk: 'hantam' }), di('limit kakak', 100, { sfx: 'success' }), muka('kakak kami', 0, 'reza_face_panik', { at: [0.5, v(0.66, 0.66)], skala: sk(6.6) }), mukaJadi('naikkan', 'reza_face_tergoda'), G('kd', 'naikkan', 160, { key: 'pl_kardus_baru', at: [0.8, v(0.78, 0.78)], skala: sk(3), masuk: 'turun' }), di('naikkan', 260, { sfx: 'pop' })),
      ], {
        clock: 'BULAN 12', endPause: 60, camera: K(46, 74, 1.1), props: [benda('tombol', 'tombol_lemari_ramah', 40, 100, { scale: 1.25, depth: 10 }), benda('sel', 'selimut_1', 48, 112, { scale: 1.2, depth: 13 })],
      }),
      tempat('kamar_reza_b6_malam', [
        potong('yang dia sewa', -120, L('p6-5',
          di('ikut naik', -80, { gerak: 'tombol', sx: 1.18, sy: 1.15, dur: 240, ease: 'Back.easeOut' }, { sfx: 'buzz' }, { shake: 300, kuat: 0.01 }), ke('', 0, K(46, 72, 1), 500), ke('jadi malam', -60, K(94, 84, 1.3), 700), di('jadi malam', 0, { tint: 0.3, color: '#0b0f2a', dur: 400 }), di('reza tidur', 0, { gerak: 'reza', sy: 0.94, dur: 220 }), di('di lantai', 0, { gerak: 'reza', dur: 220 }, kw('TIDUR DI *LANTAI*'), { sfx: 'jangkrik', vol: 0.8 }), goyang('reza', 'kamar', 0, 2, 1.5, 160))),
      ], { clock: 'BULAN 12', endPause: 0, camera: K(50, 72, 1.1), actors: [org('reza', 'pl_reza', 96, { y: 102 })], awal: [jadi('reza', 'pl_reza_meringkuk')], props: [benda('tombol', 'tombol_lemari_ramah', 40, 100, { scale: 1.35, depth: 10 })] }),
      tepat('kamar_arif_b6_malam', [
        potong('kasurnya', -130, lanjut(ke('yang dia', 0, K(50, 68, 0.78), 900), di('sewa', 0, { sfx: 'tick', vol: 0.5 }), di('sewa', 0, { gerak: 'arif', sy: 1.04, dur: 300 }), angguk('ayam', 'sewa', 100, 7))),
      ], { clock: 'BULAN 12', endPause: 0, camera: K(48, 68, 0.84), actors: [org('arif', 'pl_arif', 41, { y: 83 })], awal: [jadi('arif', 'pl_arif_tidur_malam_senang')], props: [benda('ayam', 'celengan_2_bangga', 86, 67.5, { scale: 1.1 })] }),
      tepat('kamar_reza_b6_malam', [
        lanjut(
          ke('kasurnya', 0, K(42, 66, 1.1, [56, 78, 1.2]), 800), di('sudah ada', 0, { sfx: 'stamp', vol: 0.7 }, { ...kw('*SUDAH ADA YANG PAKAI*'), y: v(0.68, 0.24) }), ...[0, 1, 2].map(i => di('sudah ada', i * 420, { swap: 'kasur', to: `pl_tombol_kasur_${(i + 1) % 2}`, dur: 0 }, { gerak: 'kasur', sy: i % 2 ? 1 : 1.03, dur: 380, ease: 'Sine.easeInOut' })).flat(), skor('yang pakai', -250, [1, 3], 0, 'TIDUR NYENYAK')),
        napas(350),
      ], { clock: 'BULAN 12', endPause: 260, camera: K(46, 70, 0.98, [56, 80, 1.15]), actors: [org('reza', 'pl_reza', 56, { y: 118, depth: 14 })], awal: [jadi('reza', 'pl_reza_meringkuk')], props: [benda('kasur', 'tombol_kasur_0', 40, 91, { scale: 1.3, depth: 10 })] }),
      // pancingan: satu ide
      { ...tempat('kamar_reza_b6', [
        L('p6-k',
          di('', 0, { tint: 0.2, color: '#ffcd75', dur: 0 }), pose('reza', 'bangun', 'reza_senang', -60, { dy: 2 }), ke('', 0, K(58, 86, 1.35), 700), muka('satu ide', -80, 'reza_face_tergoda', { at: [0.5, v(0.6, 0.58)], latar: '#3a2a1a' }), di('satu ide', 0, { sfx: 'success', vol: 0.6 }, { hide: 'reza', dur: 100 }), G('muka', 'ide itu', -60, { ke: [0.32, v(0.66, 0.62)], skala: sk(5.6), dur: 260 }),
          G('sk', 'sekop', -40, { key: 'pl_sekop', at: [0.7, v(0.44, 0.46)], skala: sk(6.4), masuk: 'hantam', sudut: 14 }), di('sekop', 100, kw('*SEKOP*'))),
      ], { only: 'long', clock: 'BULAN 12', endPause: 300, camera: K(50, 80, 1.1), actors: [org('reza', 'pl_reza', 56, { y: 118, depth: 14 })], awal: [jadi('reza', 'pl_reza_meringkuk')], props: [benda('kasur', 'tombol_lemari_ramah', 38, 100, { scale: 1.35, depth: 10 })] }), transition: 'hard' },
      { ...tempat('kamar_reza_b6_malam', [
        L('p6-o',
          G('hp', '', 0, { key: 'pl_hp_bayar_getar0', at: [0.5, v(0.4, 0.42)], skala: v(4.6, 4), masuk: 'pop' }), ...Array.from({ length: 12 }, (_, i) => G('hp', '', 200 + i * 110, { key: `pl_hp_bayar_getar${i % 2}`, sudut: i % 2 ? 5 : -5, dur: 90 })).flat(), di('bergetar', 0, { sfx: 'buzz' }), G('hp', 'tebakan', 0, { sudut: 0, dur: 150 }), di('tebakan', 0, kw('*SIAPA?*')),
          ...[['pacar', 'PACAR', '#ff5f73'], ['ibu,', 'IBU', '#e0a030'], ['tagihan', 'TAGIHAN', '#566c86']].map(([k, t, c], i) => [G(`p${i}`, k, 0, { teks: t, at: [0.5, v(0.66 + i * 0.075, 0.55 + i * 0.13)], ukuran: 30, bg: c, masuk: i % 2 ? 'kanan' : 'kiri', depth: 162 }), di(k, 0, { sfx: 'pop' }, kw(''))]).flat(2),
          ...['p0', 'p1', 'p2', 'hp'].map(k => G(k, 'jujur', -60, { hapus: 'turun' })).flat(), ke('jujur', -60, K(162, 64, 1.3), 600), di('jujur', 0, { sfx: 'tick' }), di('bu kos', -120, { show: 'bukos', dur: 100 }, { gerak: 'bukos', dx: 12, dur: 0 }), di('bu kos', -90, { gerak: 'bukos', dur: 320, ease: 'Back.easeOut' }), pose('bukos', 'tidak menonton', 'bukos_buku_senang'), angguk('bukos', 'menonton', 0, 8), di('menonton', 0, { sfx: 'scratch', vol: 0.5 })),
      ], { only: 'short', clock: 'BULAN 12', endPause: 420, camera: K(140, 66, 1.1), actors: [org('bukos', 'pl_bukos', 170, { y: 96, hidden: true, scale: 1.7, face: 'left' })], awal: [jadi('bukos', 'pl_bukos_buku')] }), transition: 'hard' },
    ] },
    // ======================= BAB 7 · PINJAM TANAH =======================
    { id: 'bab-7', title: 'Pinjam tanah', scenes: [
      tempat('tanah_kosong', [
        L('p7-s',
          di('', 0, { sorak: 'reza', tinggi: 7, lama: 420 }), nama('reza', '', 40, 'REZA, 23', KORAL), ke('', 0, K(62, 92, 1.45), 1500, 'Sine.easeInOut'), G('lns', 'melunasi', 0, { key: 'pl_stiker_lunas', at: [v(0.78, 0.82), v(0.28, 0.2)], skala: sk(3), masuk: 'hantam', sudut: 8 }), di('melunasi', 120, { sfx: 'stamp' }),
          di('hari paling', 0, { konfeti: 40 }, { sfx: 'success' }), di('bahagia', 0, kw('*PALING BAHAGIA*')), G('lns', 'hari paling', 0, { sudut: -6, dur: 260 }),
          di('sayangnya', 0, { music: false }, { sfx: 'scratch' }, { sorak: 'reza', henti: true }, { konfeti: 0 }, { untag: 'reza' }, kw('')), pose('reza', 'sayangnya', 'reza_0', 40), G('lns', 'sayangnya', 60, { hapus: 'turun', sudut: 40 }),
          ke('dia melunasinya', 0, K(86, 88, 0.84), 1100), di('dia melunasinya', 100, { hadap: 'reza', ke: 120 }), di('pakai utang', 0, { sfx: 'stamp' }, { shake: 240, kuat: 0.01 }, kw('*PAKAI UTANG*')), goyang('besar', 'pakai utang', 0, 3, 2), pose('reza', 'pakai utang', 'reza_panik', 80)),
      ], { only: 'short', langit: 24, clock: 'TAHUN 2', endPause: 420, camera: K(62, 96, 1.2), actors: [org('reza', 'pl_reza', 62, { y: 110, depth: 14 })], props: [benda('tutup', 'lubang_ditutup', 62, 116, { depth: 9 }), benda('besar', 'lubang_besar', 108, 122, { scale: 0.85, depth: 9 })] }),
      // LONG: sekop dibawa melewati gang
      { ...peta([
        L('p7-j',
          di('', 0, { clock: 'TAHUN', from: 1, to: 2, dur: 420 }), jalan('reza', '', 0, 104, 3500, { toY: 64 }), ke('', 0, K(90, 62, 1.35), 3300, 'Sine.easeInOut'),
          di('bertanya', 0, { hadap: 'bukos', ke: 'reza' }, { sfx: 'pop' }), lonjak('bukos', 'bertanya', 0, 3), di('mau ke', 0, { hadap: 'andi', ke: 'reza' }, { sfx: 'pop' }), lonjak('andi', 'mau ke', 0, 3), di('mana', 0, { hadap: 'w1', ke: 'reza' }, { sfx: 'pop' }), lonjak('w1', 'mana', 0, 3), G('q1', 'mau ke', 0, { teks: 'KE MANA?', at: [v(0.24, 0.5), v(0.24, 0.24)], ukuran: 32, bg: '#fff3d8', warna: '#3a2416', masuk: 'pop' }),
          G('q1', 'dan reza', -40, { hapus: 'pop' }), muka('menjawab', 0, 'reza_face_senang', { at: [0.5, v(0.52, 0.5)], latar: '#3a2a4a' }), mukaPergi('mau melunasi', -160),
          ke('mau melunasi', -160, K(100, 62, 1.6), 300), pose('reza', 'mau melunasi', 'reza_bawa_sekop_1'), di('mau melunasi', 0, U('reza', 'Mau melunasi utang!', { lebar: 12 }), { sfx: 'pop' }), di('utang."', 200, { hadap: 'andi', ke: 'reza' }, U('andi', 'Pakai sekop?', { lebar: 12 }), { sfx: 'notif', vol: 0.6 }), angguk('andi', 'utang."', 200, 6)),
        napas(420),
      ], {
        only: 'long', clock: 'TAHUN 1', endPause: 60, camera: K(76, 60, 1.6), walkers: { n: 2, sprites: WARGA, scale: 0.62 },
        actors: [orang('reza', 'pl_reza_bawa_sekop', 72, 64, { scale: 0.95 }), orang('andi', 'andi', 112, 80, { scale: 1, face: 'left' }), orang('bukos', 'pl_bukos', 60, 74, { scale: 0.85 }), orang('w1', 'girl', 95, 76, { scale: 0.7 })],
      }) },
      // menggali di sebelahnya, lalu jatuh ke dalamnya
      tepat('tanah_kosong', [
        L('p7-1',
          di('', 0, { move: 'reza', to: 62, dur: 700 }), ke('', 0, K(56, 98, 1.2), 900), di('lubang', 0, { sfx: 'tick' }), goyang('tagih', 'lubang', 0, 2, 2), di('tapi tidak', 0, { hadap: 'reza', ke: 20 }), di('punya tanah', 0, { hadap: 'reza', ke: 120 }), G('dp', 'tidak punya', 0, { key: 'pl_dompet_kosong', at: [v(0.8, 0.6), v(0.19, 0.2)], skala: sk(3.6), masuk: 'pop' }), di('tidak punya', 0, { sfx: 'buzz', vol: 0.6 }), G('dp', 'jadi dia', -80, { hapus: 'naik' }),
          ke('jadi dia', 0, K(70, 98, 1.05), 900), ...[0, 1, 2, 3, 4, 5].map(i => di('menggali', i * 230 - 120, jadi('reza', `pl_reza_gali_${i % 3}`), { gerak: 'reza', dy: i % 3 === 0 ? 1 : -1, dur: 90 }, ...(i % 3 === 0 ? [{ sfx: 'stamp', vol: 0.7 }] : []))).flat(), di('menggali', 0, { show: 'besar', dur: 60 }, { gerak: 'besar', sx: 0.3, sy: 0.3, dur: 0 }), di('menggali', 40, { gerak: 'besar', dur: 1100 }), di('sebelahnya', 0, { show: 'tanah', dur: 60 }, { gerak: 'tanah', sx: 0.4, sy: 0.4, dur: 0 }), di('sebelahnya', 40, { gerak: 'tanah', dur: 700 }),
          di('tanahnya', 0, jadi('reza', 'pl_reza_lega')), di('pinjam online', 0, { tag: 'tanah', text: 'PINJAMAN ONLINE', color: '#7a3aa0' }, { sfx: 'notif' }), lonjak('tanah', 'pinjam online', 0, 3)),
        L('p7-2',
          di('', 0, { untag: 'tanah' }, jadi('reza', 'pl_reza_gali_2')), ke('lubang pertama', -100, K(54, 92, 1.05), 500), di('lubang pertama', 0, { hadap: 'reza', ke: 20 }, jadi('reza', 'pl_reza_gali_2')), di('rata', 0, { swap: 'tagih', to: 'pl_lubang_ditutup', dur: 0 }, { sfx: 'stamp' }, { gerak: 'tagih', sy: 0.7, sx: 1.1, dur: 0 }), di('rata', 20, { gerak: 'tagih', dur: 260, ease: 'Back.easeOut' }),
          di('reza bersorak', 0, { sorak: 'reza', tinggi: 9, lama: 380 }, { konfeti: 26 }), G('lns', 'bersorak', 0, { key: 'pl_stiker_lunas', at: [0.22, v(0.3, 0.3)], skala: sk(3), masuk: 'hantam', sudut: -8 }), di('bersorak', 0, { sfx: 'success' }),
          di('dan mundur', -40, { sorak: 'reza', henti: true }, { music: false }, { konfeti: 0 }), pose('reza', 'dan mundur', 'reza_senang'), ke('dan mundur', 0, K(76, 100, 1.05), 700), di('mundur', 100, { move: 'reza', to: 70, dur: 420, keepFacing: true }), di('mengagumi', 0, { gerak: 'reza', sudut: 4, dur: 400 }), G('lns', 'hasilnya', 0, { hapus: 'pop' }),
          di('masuk', -60, { hadap: 'reza', ke: 20 }, jadi('reza', 'pl_reza_panik'), { lempar: 'reza', to: 90, toY: 124, tinggi: 10, putar: 90, dur: 330 }, { sfx: 'gunting' }), di('masuk', 260, { hide: 'reza', dur: 40 }, { sfx: 'stamp' }, { shake: 380, kuat: 0.018 }, kw('*MASUK*')), goyang('besar', 'masuk', 280, 5, 3, 110), di('kedua', 100, { sfx: 'kokok', vol: 0.5 })),
      ], {
        langit: 24, clock: 'TAHUN 2', endPause: 100, camera: K(50, 98, 1.1), actors: [org('reza', 'pl_reza_bawa_sekop', 46, { y: 110, depth: 14 })],
        props: [benda('tagih', 'lubang_tagihan', 40, 118, { scale: 0.85, depth: 9 }), benda('besar', 'lubang_besar', 88, 128, { scale: 0.75, depth: 9.5, hidden: true }), benda('tanah', 'gundukan', 92, 101, { scale: 1.3, depth: 8, hidden: true })],
      }),
      // di dasar lubang
      tempat('dasar_lubang', [
        L('p7-3',
          di('', 0, { music: true }, { gerak: 'reza', dy: -60, dur: 0 }), di('', 20, { gerak: 'reza', dur: 260, ease: 'Bounce.easeOut' }), di('', 260, { sfx: 'stamp' }, { shake: 160, kuat: 0.01 }), ke('lebih dalam', 0, K(96, 92, 0.98), 1000), di('lebih dalam', 0, { gerak: 'reza', sudut: -8, dur: 300 }), di('dalam', 200, { gerak: 'reza', dur: 250 }),
          G('p1', 'pinjaman online', 0, { teks: 'PINJAMAN ONLINE\nRESMI (OJK)', at: [v(0.5, 0.5), v(0.14, 0.2)], ukuran: 27, bg: '#7a3aa0', masuk: 'turun' }), di('pinjaman online', 0, { sfx: 'pop' }), G('p1', 'boleh menarik', 0, { skala: 1.06, dur: 200 }), G('p2', 'sampai nol', 0, { teks: 'PALING TINGGI', at: [0.5, v(0.3, 0.34)], ukuran: 24, bg: '#1a1c2c', masuk: 'kiri' }),
          G('p3', 'nol koma', 0, { teks: '0,3% PER HARI', sub: 'OJK: konsumtif s.d. 6 bulan,\nsejak 1 Jan 2025', at: [0.5, v(0.4, 0.48)], ukuran: 38, bg: '#1a1c2c', warna: '#ffcd75', ukSub: 14, masuk: 'hantam' }), di('nol koma', 100, { sfx: 'stamp' }), G('p3', 'persen', 0, { sudut: 3, skala: 1.08, dur: 160 }), G('p3', 'sehari', 0, { sudut: 0, skala: 1, dur: 200 }), pose('reza', 'nol koma', 'reza_lumpur', 60, { sudut: 5 }),
          ...['p1', 'p2', 'p3'].map(k => G(k, 'tiga juta', -100, { hapus: 'naik' })).flat(), uang('pk', 'tiga juta', 0, 'PINJAM 3 JUTA', { sub: undefined, at: [0.5, v(0.15, 0.17)], ukuran: 32, bg: '#7a3aa0', warna: '#ffffff', masuk: 'kiri' }), di('tiga juta', 0, { sfx: 'pop' }),
          ...['30 HARI', '60 HARI', '90 HARI'].map((t, i) => [G('hr', 'tiga bulan', i * 230 - 300, i ? { teks: t, sx: 1.12, sy: 0.9, dur: 60 } : { teks: t, at: [0.5, v(0.235, 0.27)], ukuran: 32, bg: '#1a1c2c', masuk: 'pop' }), di('tiga bulan', i * 230 - 300, { sfx: 'tick' })]).flat(2), G('hr', 'tiga bulan', 260, { dur: 160 }),
          uang('tb', 'delapan ratus', 0, '+810 RIBU', { sub: 'contoh hitungan biaya\ntertinggi, belum denda', at: [0.5, v(0.36, 0.36)], ukuran: 44, bg: KORAL, warna: '#ffffff', masuk: 'hantam' }), di('delapan ratus', 110, { sfx: 'buzz' }), pose('reza', 'delapan ratus', 'reza_panik', 60)),
        { gambar: 'pk', hapus: 'naik' }, { gambar: 'hr', hapus: 'naik' }, { gambar: 'tb', hapus: 'naik' }, { gambar: 'ck', teks: 'CEK DULU:\nBERIZIN OJK?', at: [0.5, v(0.3, 0.32)], ukuran: 36, bg: TEAL, masuk: 'pop' }, { sfx: 'notif' }, napas(850),
      ], { langit: 24, clock: 'TAHUN 2', endPause: 0, camera: K(96, 108, 1.5), actors: [org('reza', 'pl_reza', 96, { y: 122, depth: 12 })], awal: [jadi('reza', 'pl_reza_lumpur')] }),
      tempat('dasar_lubang', [
        L('p7-4',
          ke('', 0, K(96, 104, 1.3), 1000), di('bertemu', -100, { show: 'hp', dur: 80 }, { lempar: 'hp', to: 108, toY: 124, tinggi: 12, putar: 0, dur: 330 }, { hadap: 'reza', ke: 'hp' }), di('bertemu', 240, { sfx: 'notif' }), goyang('hp', 'kenalan lama', -200, 5, 12, 140), pose('reza', 'cicilan ha pe', 'reza_panik'), nama('hp', 'cicilan ha pe', 0, 'CICILAN HP', KORAL),
          di('tiap kali', -40, { untag: 'hp' }, { hide: 'hp', dur: 80 }), ...['cumi', 'nanti', 'sikat'].map((k, i) => G(k, 'tiap kali', i * 90, { key: `pl_app_${k}`, at: [0.2 + i * 0.3, v(0.33, 0.33)], skala: sk(2.7), masuk: 'pop' })).flat(), G('hpi', 'tiap kali', 200, { key: 'pl_hp_bayar', at: [0.2, v(0.18, 0.17)], skala: sk(2.4), masuk: 'turun', depth: 160 }), di('tiap kali', 0, { sfx: 'pop' }),
          G('lt', 'lunas', 0, { teks: 'LUNAS', at: [0.2, v(0.18, 0.19)], ukuran: 27, bg: TEAL, masuk: 'hantam', sudut: -8, depth: 162 }), di('lunas', 100, { sfx: 'stamp' }), G('hpi', 'satu aplikasi', 0, { sy: 0.2, sx: 1.2, dur: 160 }),
          G('hpi', 'dia lahir', 0, { ke: [0.5, v(0.33, 0.33)], sx: 0.2, sy: 0.2, dur: 0 }), G('hpi', 'dia lahir', 20, { ke: [0.5, v(0.18, 0.17)], dur: 300, ease: 'Back.easeOut' }), di('dia lahir', 0, { sfx: 'pop' }, kw('*LAHIR LAGI*')), G('lt', 'lahir lagi', 100, { ke: [0.5, v(0.18, 0.19)], dur: 260, ease: 'Quad.easeIn' }),
          G('hpi', 'aplikasi sebelah', 0, { ke: [0.8, v(0.18, 0.17)], sudut: 14, dur: 260, ease: 'Back.easeOut' }), di('aplikasi sebelah', 0, { sfx: 'pop' }), G('lt', 'sebelah', 100, { ke: [0.68, v(0.2, 0.22)], sudut: 8, dur: 300 }), goyang('reza', 'sebelah', 0, 3, 5)),
      ], { langit: 24, clock: 'TAHUN 2', endPause: 0, camera: K(96, 100, 1.1), actors: [org('reza', 'pl_reza', 84, { y: 122, depth: 12 })], awal: [jadi('reza', 'pl_reza_lumpur')], props: [benda('hp', 'hp_bayar', 124, 150, { scale: 0.62, depth: 13, hidden: true })] }),
      // ditarik keluar
      tempat('tanah_kosong', [
        L('p7-5',
          jalan('arif', '', 0, 77, 700), ke('', 0, K(86, 98, 0.98), 900), pose('arif', 'menariknya', 'arif_tarik', -60, { dx: 4 }), di('menariknya', -40, { show: 'reza', dur: 80 }, { gerak: 'reza', dy: 6, sudut: 8, dur: 0 }), di('menariknya', 0, { gerak: 'reza', dy: -4, dx: 1, dur: 260 }, { gerak: 'arif', dx: 1, sudut: -8, dur: 260 }, { sfx: 'gunting' }), di('keluar', 0, { lempar: 'reza', to: 104, toY: 106, tinggi: 18, putar: 0, dur: 380 }, { sfx: 'success', vol: 0.6 }), di('keluar', 380, jadi('reza', 'pl_reza_lumpur'), { sfx: 'stamp' }, { shake: 140, kuat: 0.008 }),
          pose('arif', 'lalu menawarkan', 'arif_0'), goyang('arif', 'satu-satunya', 0, 5, 4, 150), di('satu-satunya', 0, { sfx: 'tick' }), di('bantuan', 0, { sfx: 'tick' }), ke('yang dia punya', 0, K(86, 98, 1.05), 600), pose('arif', 'punya', 'arif_celengan', -100), di('punya', -100, { sfx: 'pop' }), nama('arif', 'punya', 0, 'CELENGAN ARIF', TEAL),
          di('mau pinjam', 0, { untag: 'arif' }, U('arif', 'Mau pinjam ayam?', { lebar: 12 }), { sfx: 'kokok', vol: 0.6 }), lonjak('arif', 'mau pinjam', 0, 3), G('ay', 'ayam?', 0, { key: 'pl_celengan_1_kaget', at: [0.5, v(0.72, 0.72)], skala: sk(4), masuk: 'pop' }), skor('ayam?', 100, [2, 3], 0, 'TIDAK PUNYA LUBANG')),
        { ...L('p7-k',
          G('labelSkor', '', 0, { hapus: 'pop' }), di('', 0, { ucap: 'arif', hapus: true }), G('ay', '', 60, { key: 'pl_celengan_1_bangga', dur: 60 }), di('menolak', 0, { gerak: 'reza', sudut: -6, dx: 2, dur: 200 }), G('ay', 'halus', 0, { sudut: 8, dur: 180 }), di('sayangnya', 0, { sfx: 'tick' }), G('ay', 'sayangnya', 0, { hapus: 'turun' })), potong: ['di parkiran', -120], only: 'long' },
        { ...L('p7-o',
          G('labelSkor', '', 0, { hapus: 'pop' }), G('ay', '', 0, { hapus: 'turun' }), di('', 0, { ucap: 'arif', hapus: true }, { hide: 'arif', dur: 200 }, { hide: 'reza', dur: 200 }), ke('', 0, K(92, 112, 1.45), 1300), di('sebaiknya', 0, { show: 'sekop', dur: 60 }, { lempar: 'sekop', to: 76, toY: 126, tinggi: 14, putar: 95, dur: 420 }), di('sebaiknya', 420, { sfx: 'stamp', vol: 0.6 }), G('kp', 'berhenti', 0, { teks: 'KAPAN?', at: [0.5, v(0.26, 0.26)], ukuran: 52, warna: '#ffcd75', masuk: 'hantam' }), di('berhenti', 0, { sfx: 'pop' }), G('kp', 'menggali', 0, { sudut: 4, dur: 200 }),
          di('tulis', 0, { tint: 0.5, color: '#0b0f2a', dur: 500 }), G('kp', 'tulis', 0, { sudut: 0, skala: 0.8, dur: 250 }), di('dia membaca', 0, { show: 'hpk', dur: 200 }, { nyala: [[92, 121, 7, 4]], warna: '#8fdcf0', dur: 300 }, { sfx: 'notif' }), goyang('hpk', 'komentar', 0, 4, 8), ke('bawah sana', -300, K(92, 118, 1.9), 900), di('bawah sana', 0, kw('*DARI BAWAH SANA*'))), only: 'short' },
      ], {
        langit: 24, clock: 'TAHUN 2', endPause: 0, camera: K(82, 98, 1), actors: [org('arif', 'pl_arif', 54, { y: 114, depth: 13 }), org('reza', 'pl_reza', 92, { y: 122, depth: 12, hidden: true, face: 'left' })], awal: [jadi('reza', 'pl_reza_lumpur_ditarik')],
        props: [benda('tutup', 'lubang_ditutup', 40, 104, { scale: 0.7, depth: 8 }), benda('besar', 'lubang_besar', 94, 128, { scale: 0.75, depth: 9.5 }), benda('sekop', 'sekop', 58, 96, { depth: 13, hidden: true }), benda('hpk', 'hp_bayar', 92, 125, { scale: 0.3, depth: 43, hidden: true })],
      }),
      { ...peta([
        lanjut(
          ke('di parkiran', 0, K(68, 62, 1.75), 1000, 'Sine.easeInOut'), di('motornya', 0, { sfx: 'tick' }), di('batuk', 0, { swap: 'mr', to: 'pl_motor_reza_mogok', dur: 0 }, { sfx: 'buzz' }, { shake: 160, kuat: 0.008 }), goyang('mr', 'batuk', 0, 4, 6, 90), di('batuk', 220, { move: 'ma', to: 86, dur: 420 }), di('batuk', 0, kw('*UHUK*'))),
      ], { only: 'long', clock: 'TAHUN 2', endPause: 260, camera: K(74, 62, 1.5), props: [benda('mr', 'motor_reza', 62, 70, { scale: 0.5, depth: 11.5 }), benda('ma', 'motor_arif', 80, 70, { scale: 0.5, depth: 11.4 })] }) },
    ] },
    // ======================= BAB 8 · MAAF, KAK =======================
    { id: 'bab-8', title: 'Maaf, Kak', scenes: [
      tempat('bengkel', [
        L('p8-s',
          ke('', 0, K(96, 88, 1), 1000), di('dua motor', 0, { sfx: 'buzz' }), goyang('mr', 'dua motor', 0, 4, 3, 100), goyang('ma', 'dua motor', 60, 4, 3, 100), nama('reza', 'mogok', 0, 'REZA', KORAL), nama('arif', 'mogok', 60, 'ARIF', TEAL), lonjak('reza', 'hari yang', 0, 2), lonjak('arif', 'hari yang', 80, 2),
          G('n1', 'dengan biaya', 0, { key: 'pl_nota_3juta', at: [0.28, v(0.21, 0.24)], skala: v(1.9, 2.2), masuk: 'kiri', sudut: -4 }), G('n2', 'biaya yang', 120, { key: 'pl_nota_3juta', at: [0.72, v(0.21, 0.24)], skala: v(1.9, 2.2), masuk: 'kanan', sudut: 4 }), di('dengan biaya', 0, { sfx: 'kaching' }), G('il', 'biaya yang', 200, { teks: 'angka ilustrasi', at: [0.5, v(0.335, 0.44)], ukuran: 15, bg: '#ffffff', warna: '#1a1c2c', masuk: 'pop' }),
          ...['n1', 'n2', 'il'].map(k => G(k, 'sorenya', -60, { hapus: 'naik' })).flat(), di('sorenya', 0, { tint: 0.28, color: '#ff8a3c', dur: 500 }, { untag: 'reza' }, { untag: 'arif' }), di('hanya satu', 0, { swap: 'ma', to: 'pl_motor_arif', dur: 0 }, { move: 'ma', to: 160, dur: 1300 }, { move: 'arif', to: 164, dur: 1250 }, { sfx: 'success', vol: 0.7 }, kw('*HANYA SATU*')), di('dibawa pulang', 0, { swap: 'mr', to: 'pl_motor_terpal', dur: 0 }, { gerak: 'mr', sy: 0.6, dur: 0 }, { sfx: 'stamp' }), di('dibawa pulang', 20, { gerak: 'mr', dur: 260, ease: 'Back.easeOut' }), pose('reza', 'dibawa pulang', 'reza_malu')),
      ], { only: 'short', clock: 'TAHUN 3', endPause: 420, camera: K(96, 92, 1.25), actors: [org('reza', 'pl_reza', 82, { y: 98, depth: 10 }), org('arif', 'pl_arif', 114, { y: 98, depth: 10, face: 'left' })], awal: [jadi('reza', 'pl_reza_panik'), jadi('arif', 'pl_arif_panik')], props: [benda('mr', 'motor_reza_mogok', 80, 114, { scale: 0.75, depth: 12 }), benda('ma', 'motor_arif_mogok', 113, 118, { scale: 0.75, depth: 12.5 })] }),
      // batuknya menular
      { ...peta([
        L('p8-j',
          goyang('mr', '', 0, 5, 5, 110), di('menular', 0, { swap: 'ma', to: 'pl_motor_arif_mogok', dur: 0 }, { sfx: 'buzz' }, { shake: 160, kuat: 0.008 }), goyang('ma', 'menular', 0, 5, 6, 100), ke('sampai', -100, K(84, 62, 1.35), 900), di('di tahun', -100, { clock: 'TAHUN', from: 2, to: 3, dur: 500 }),
          di('sampai', -60, { show: 'reza', dur: 120 }, { show: 'arif', dur: 120 }), di('tahun ketiga', -200, { move: 'mr', to: 86, dur: 1500, kostum: true }, { move: 'ma', to: 106, dur: 1500, kostum: true }, { move: 'reza', to: 78, dur: 1500 }, { move: 'arif', to: 98, dur: 1500 }), di('dua-duanya', 0, { sfx: 'buzz' }), di('mogok', 0, { sfx: 'buzz' }, { shake: 200, kuat: 0.01 }), goyang('mr', 'mogok', 0, 4, 7, 100), goyang('ma', 'mogok', 70, 4, 7, 100), pose('reza', 'hari yang', 'reza_panik'), pose('arif', 'hari yang', 'arif_panik', 100),
          G('st', 'adil', 0, { teks: '1 : 1', at: [v(0.5, 0.5), v(0.12, 0.28)], ukuran: 64, warna: '#ffcd75', bg: '#1a1c2c', masuk: 'hantam' }), di('adil', 100, { sfx: 'stamp' }), ke('nasib', 0, K(95, 62, 1.6), 700)),
      ], { only: 'long', transition: 'sambung', clock: 'TAHUN 2', endPause: 0, camera: K(68, 62, 1.75), actors: [orang('reza', 'pl_reza', 56, 64, { hidden: true, depth: 11 }), orang('arif', 'pl_arif', 78, 64, { hidden: true, depth: 11 })], props: [benda('mr', 'motor_reza_mogok', 62, 70, { scale: 0.5, depth: 11.5 }), benda('ma', 'motor_arif_mogok', 86, 70, { scale: 0.5, depth: 11.4 })] }) },
      // mendorong dua kali
      peta([
        L('p8-1',
          di('', 0, { move: 'mr', to: 152, dur: 1300, ease: 'Linear' }, { move: 'reza', to: 144, dur: 1300 }, { sfx: 'tick' }), ke('', 0, K(140, 62, 1.45), 1400), pose('reza', 'lalu balik', 'reza_0'), di('lalu balik', 0, { move: 'reza', to: 104, dur: 640 }), ke('lalu balik', 0, K(112, 62, 1.45), 700), di('mendorong motor arif', 0, { swap: 'reza', to: 'pl_reza_dorong_0', dur: 0 }, { hadap: 'reza', ke: 150 }), di('mendorong motor arif', 100, { move: 'ma', to: 136, dur: 2300 }, { move: 'arif', to: 135, dur: 2300 }, { move: 'reza', to: 127, dur: 2300 }), ke('mendorong motor arif', 100, K(130, 62, 1.5), 2100, 'Sine.easeInOut'), goyang('arif', 'motor arif', 0, 6, 3, 200),
          G('dp', 'dompetnya', -60, { key: 'pl_dompet_kosong', at: [v(0.76, 0.5), v(0.28, 0.28)], skala: sk(4.4), masuk: 'pop' }), di('dompetnya', 0, { sfx: 'pop' }), G('dp', 'kosong', 0, { sudut: 10, dur: 180 }), G('dp', 'tapi', 0, { hapus: 'turun' }), pose('reza', 'tenaganya', 'reza_lega'), G('bn', 'selalu', 0, { teks: 'BUNGA 0%', at: [v(0.5, 0.5), v(0.13, 0.28)], ukuran: 48, bg: TEAL, masuk: 'hantam' }), di('selalu', 100, { sfx: 'success' }), lonjak('reza', 'dipinjam', 0, 3)),
      ], { clock: 'TAHUN 3', endPause: 0, camera: K(126, 62, 1.5), walkers: { n: 1, sprites: WARGA, scale: 0.62 }, actors: [orang('reza', 'pl_reza_dorong', 118, 70, { scale: 0.95, depth: 12.5 }), orang('arif', 'pl_arif', 113, 65, { scale: 0.7, depth: 12.2 })], awal: [jadi('arif', 'pl_arif_duduk_kursi_malu')], props: [benda('mr', 'motor_reza_mogok', 127, 70, { scale: 0.5, depth: 12 }), benda('ma', 'motor_arif_mogok', 114, 70, { scale: 0.5, depth: 11.9 })] }),
      // vonis dokter mesin
      tepat('bengkel', [
        L('p8-2',
          nama('montir', 'montir', 0, 'MONTIR', '#c8641e'), pose('montir', 'membuka', 'montir_0', 0, { dy: 1 }), di('membuka', 0, { sfx: 'tick' }), di('keduanya', 0, { hadap: 'montir', ke: 120 }, { sfx: 'tick' }), di('melihat lama', -60, { untag: 'montir' }, { music: true, tipis: 0.35 }), ...[1.3, 1.65, 2.1].map((z, i) => [ke('melihat lama', i * 480 - 60, K(97, 88 - i * 3, z), 110), di('melihat lama', i * 480 - 60, { sfx: 'stamp' })]).flat(2), di('lalu menggeleng', -60, { sfx: 'dengung', vol: 0.85 }), ke('lalu menggeleng', 0, K(97, 80, 2.3), 1200, 'Sine.easeInOut'), goyang('montir', 'menggeleng', 0, 6, 4, 190), pose('montir', 'dokter', 'montir_pasrah'), di('sinetron', 0, kw('*DOKTER SINETRON*')),
          di('tiga juta', -100, kw('')), ke('tiga juta', -60, K(96, 90, 1.02), 160), di('tiga juta', 0, U('montir', 'Tiga juta.', { lebar: 12 }), { sfx: 'stamp' }), G('n1', 'tiga juta', 0, { key: 'pl_nota_3juta', at: [0.28, v(0.78, 0.76)], skala: v(1.9, 2), masuk: 'naik', sudut: -4 }), di('masing-masing', 0, U('montir', 'Masing-masing.', { lebar: 14 }), { sfx: 'stamp' }, { shake: 220, kuat: 0.012 }), G('n2', 'masing-masing', 0, { key: 'pl_nota_3juta', at: [0.72, v(0.78, 0.76)], skala: v(1.9, 2), masuk: 'naik', sudut: 4 }), pose('reza', 'masing-masing', 'reza_panik', 60), pose('arif', 'masing-masing', 'arif_panik', 60)),
        potong('pulang', -100, L('p8-3',
          G('n1', '', 0, { hapus: 'kiri' }), G('n2', '', 0, { hapus: 'kanan' }), di('', 0, { ucap: 'montir', hapus: true }, { music: true, tipis: 1 }), pose('arif', '', 'arif_pasrah', 60), ke('', 0, K(112, 96, 1.5), 500))),
      ], {
        clock: 'TAHUN 3', endPause: 0, camera: K(96, 90, 1.05), actors: [org('montir', 'pl_montir', 97, { y: 98, depth: 9 }), org('reza', 'pl_reza', 76, { y: 98, depth: 10 }), org('arif', 'pl_arif', 118, { y: 98, depth: 10, face: 'left' })], awal: [jadi('montir', 'pl_montir_pas')],
        props: [benda('mr', 'motor_reza_mogok', 80, 114, { scale: 0.75, depth: 12 }), benda('ma', 'motor_arif_mogok', 113, 118, { scale: 0.75, depth: 12.5 })],
      }),
      tepat('kamar_arif_b6', [
        potong('sorenya', -120, lanjut(
          jalan('arif', 'pulang', 0, 112, 500), ke('pulang', 0, K(96, 72, 1.2), 700), di('kembali membawa', 0, jadi('arif', 'pl_arif_lega')), ...[0, 1, 2].map(i => [di('membawa uang', i * 170, { show: `k${i}`, dur: 20 }, { lempar: `k${i}`, to: 110, toY: 92, tinggi: 12, putar: 540, dur: 380 }, { sfx: 'coin', vol: 0.8 }), di('membawa uang', i * 170 + 390, { hide: `k${i}`, dur: 40 })]).flat(2), pose('ayam', 'bendahara', 'celengan_3_bangga'), G('dd', 'bendahara', 0, { teks: 'DANA DARURAT', at: [v(0.82, 0.5), v(0.15, 0.13)], ukuran: v(25, 34), bg: TEAL, masuk: 'pop' }), di('bendahara', 0, { sfx: 'success', vol: 0.6 }), lonjak('ayam', 'celengan', 0, 4), uang('tb', 'celengan', -60, '34 > 31 JUTA', { sub: 'tabungan Arif (ilustrasi)', at: [0.5, v(0.78, 0.78)], ukuran: 36, bg: '#1a1c2c', masuk: 'naik' }), G('dd', 'ayamnya', 0, { skala: 1.08, dur: 200 }))),
      ], { clock: 'TAHUN 3', endPause: 0, camera: K(100, 76, 1.05), actors: [org('arif', 'pl_arif', 150, { face: 'left' })], awal: [jadi('arif', 'pl_arif_panik')], props: [benda('ayam', 'celengan_3_biasa', 94, 67.5, { scale: 1.1 }), ...[0, 1, 2].map(i => ({ id: `k${i}`, sprite: 'coin', x: 94, y: 58, scale: 2, depth: 20, hidden: true }))] }),
      tepat('bengkel', [
        lanjut(
          ke('sorenya', 0, K(104, 90, 1.1), 700), lonjak('ma', 'motor itu', 0, 3), pose('montir', 'motor itu', 'montir_senang'), di('bernyanyi', 0, { sfx: 'success' }, { konfeti: 26 }, { ...kw('*BERNYANYI LAGI*'), y: v(0.1, 0.24) }), loncat('ma', 'bernyanyi', 0, 3, 3, 260), pose('arif', 'bernyanyi', 'arif_senang'), angguk('andi', 'lagi', 0, 7)),
        L('p8-4',
          di('', 0, kw(''), { konfeti: 0 }, { move: 'arif', to: 190, dur: 1300 }, { move: 'ma', to: 186, dur: 1300 }, { move: 'andi', to: 186, dur: 1500 }, { hide: 'imut', dur: 200 }, { hide: 'ban', dur: 200 }), ke('', 0, K(84, 92, 1.2), 900), pose('reza', 'reza membuka', 'reza_hp'),
          ...['cumi', 'nanti', 'sikat'].map((k, i) => [G(k, 'aplikasinya', i * 260 - 150, { key: `pl_app_${k}`, at: [0.2 + i * 0.3, v(0.26, 0.26)], skala: sk(2.7), masuk: 'pop' }), G(`x${i}`, 'satu per satu', i * 230 + 80, { key: 'pl_silang', at: [0.2 + i * 0.3, v(0.26, 0.26)], skala: sk(3.4), masuk: 'hantam', depth: 161 }), di('satu per satu', i * 230 + 180, { sfx: 'buzz', vol: 0.8 })]).flat(2), pose('reza', 'per satu', 'reza_hp_panik', 100),
          ...['cumi', 'nanti', 'sikat', 'x0', 'x1', 'x2'].map(k => G(k, 'tombol bayar', -60, { hapus: 'naik' })).flat(), G('ti', 'tombol bayar', 0, { key: 'pl_tombol_imut_ramah', at: [v(0.24, 0.5), v(0.28, 0.28)], skala: sk(6), masuk: 'pop' }), G('tn', 'bayar nanti', 0, { teks: 'BAYAR NANTI', at: [v(0.24, 0.5), v(0.42, 0.46)], ukuran: 26, bg: KORAL, masuk: 'naik' }), di('bayar nanti', 0, { sfx: 'pop' }), G('ti', 'biasanya', 0, { sudut: 8, dur: 180 }), G('tn', '"bisa', 0, { teks: '"BISA, KAK!"', bg: undefined, sx: 1.12, dur: 90 }), di('"bisa', 0, { sfx: 'success', vol: 0.6 }), G('ti', '"bisa', 0, { key: 'pl_tombol_imut_merayu', sudut: -6, dur: 160 }),
          G('ti', 'hari ini', -60, { hapus: 'pop' }), G('tn', 'hari ini', -60, { hapus: 'pop' }), ke('hari ini', -40, K(92, 80, 0.98, [92, 88, 1.25]), 500), di('hari ini', 0, { hide: 'montir', dur: 150 }, { show: 'raksasa', dur: 160 }, { gerak: 'raksasa', dy: 40, dur: 0 }), di('hari ini', 20, { gerak: 'raksasa', dur: 480, ease: 'Back.easeOut' }, { sfx: 'dengung', vol: 1 }), di('kata baru', 0, { music: false }, { swap: 'raksasa', to: 'pl_tombol_raksasa_menunduk', dur: 0 }, { gerak: 'raksasa', sy: 0.94, dur: 260 }), di('kata baru', 100, { hadap: 'reza', ke: 'raksasa' }),
          di('maaf', 0, U('raksasa', 'Maaf, Kak.', { lebar: 12 }), { sfx: 'stamp' }, { shake: 160, kuat: 0.008 }), G('dt', 'maaf', 60, { key: 'pl_stempel_ditolak', at: [v(0.68, 0.5), v(0.8, 0.87)], skala: sk(3.8), masuk: 'hantam', sudut: -6 }), pose('reza', 'maaf', 'reza_malu', 120)),
        napas(420),
      ], {
        clock: 'TAHUN 3', endPause: 0, camera: K(106, 94, 1.25), awal: [{ tint: 0.2, color: '#ff8a3c', dur: 0 }, jadi('reza', 'pl_reza_malu')],
        actors: [org('montir', 'pl_montir', 98, { y: 97, depth: 9 }), org('reza', 'pl_reza', 76, { y: 126, depth: 14 }), org('arif', 'pl_arif', 122, { y: 98, depth: 10, face: 'left' }), org('andi', 'andi', 136, { y: 112, depth: 13, face: 'left' })],
        props: [benda('mr', 'motor_reza_mogok', 78, 110, { scale: 0.75, depth: 12 }), benda('ma', 'motor_arif', 113, 114, { scale: 0.75, depth: 12.5 }), benda('ban', 'ban', 128, 120, { scale: 0.45, depth: 13.5 }), benda('imut', 'tombol_imut_ramah', 116, 128, { scale: 0.8, depth: 13.6 }), benda('raksasa', 'tombol_raksasa_menoleh', 92, 88, { scale: 0.46, depth: 8.5, hidden: true })],
      }),
      // tombolnya ikut hilang
      { ...tempat('bengkel', [
        L('p8-5',
          di('', 0, { gerak: 'raksasa', dx: 70, dur: 2000, ease: 'Sine.easeIn' }), ke('', 0, K(90, 88, 1.05), 1800), pose('reza', 'tidak ada', 'reza_duduk_kursi_malu', 0, { dy: 1 }), di('tombolnya ikut', 0, { sfx: 'gunting', vol: 0.4 }), di('tidak ada, dan', 0, { hide: 'raksasa', dur: 200 }, { sfx: 'jangkrik', vol: 0.7 }), G('ly', 'dan di daftar', 0, { key: 'pl_layar_kontak_0', at: [0.5, v(0.44, 0.45)], skala: v(2.6, 3.6), masuk: 'naik' }), G('ly', 'kontak', 0, { key: 'pl_layar_kontak_1', sudut: 2, dur: 160 }), di('kontak', 0, { sfx: 'tick' }), G('ly', 'reza tinggal', 0, { skala: v(2.8, 3.8), sudut: 0, dur: 300 }), di('reza tinggal', 0, { sfx: 'tick' }), skor('daftar kontak', -300, [3, 3], 0, 'BERES SORE ITU JUGA'), G('labelSkor', 'satu nama', -100, { hapus: 'pop' }),
          G('ly', 'ibu.', 0, { key: 'pl_layar_kontak_ibu', skala: v(3, 4.1), dur: 300, ease: 'Back.easeOut' }), di('ibu.', 0, { sfx: 'notif', vol: 0.5 })),
        { ...napas(420), only: 'long' },
        { ...L('p8-o',
          G('ly', '', 0, { hapus: 'turun' }), di('', 0, { music: true }, { hide: 'reza', dur: 200 }), G('nt', '', 60, { key: 'pl_nota_3juta', at: [0.5, v(0.3, 0.3)], skala: v(3, 3.6), masuk: 'pop' }), G('nt', 'tiga juta', 0, { sudut: 4, skala: v(3.2, 3.8), dur: 200 }), di('tiga juta', 0, { sfx: 'kaching' }), G('nt', 'siapa', 0, { ke: [0.5, v(0.24, 0.24)], skala: v(2, 2.6), sudut: 0, dur: 260 }), di('siapa', 0, kw('*SIAPA?*')),
          ...[['tabunganmu', 'TABUNGAN', TEAL], ['tombol itu', 'TOMBOL', KORAL], ['ibumu', 'IBU', '#e0a030']].map(([k, t, c], i) => [G(`c${i}`, k, 0, { teks: t, at: [0.5, v(0.46 + i * 0.09, 0.48 + i * 0.14)], ukuran: 36, bg: c, masuk: i % 2 ? 'kanan' : 'kiri' }), di(k, 0, { sfx: 'pop' }, kw(''))]).flat(2), G('c2', 'ibumu', 300, { skala: 1.25, dur: 300 }), G('c0', 'ibumu', 300, { skala: 0.85, dur: 300 }), G('c1', 'ibumu', 300, { skala: 0.85, dur: 300 })), only: 'short' },
      ], { clock: 'TAHUN 3', endPause: 200, camera: K(92, 80, 0.98, [92, 88, 1.25]), awal: [{ tint: 0.3, color: '#ff8a3c', dur: 0 }, jadi('reza', 'pl_reza_malu')], actors: [org('reza', 'pl_reza', 76, { y: 126, depth: 14 })], props: [benda('mr', 'motor_reza_mogok', 78, 110, { scale: 0.75, depth: 12 }), benda('raksasa', 'tombol_raksasa_menunduk', 92, 88, { scale: 0.46, depth: 8.5 })] }) },
    ] },
    // ======================= BAB 9 · AMPLOP IBU (lembut, tanpa skor) =======================
    { id: 'bab-9', title: 'Amplop Ibu', scenes: [
      ...(() => {
        const SORE = { tint: 0.26, color: '#ff8a3c', dur: 0 }, ALASAN = [[0.24, 0.2], [0.74, 0.22], [0.2, 0.31], [0.78, 0.33], [0.24, 0.42], [0.74, 0.44], [0.5, 0.26]];
        const tujuh = (kata, geser, jarak) => ALASAN.map(([x, y], i) => [G(`a${i}`, kata, geser + i * jarak, { teks: `ALASAN ${i + 1}`, at: [x, i > 3 && i < 6 ? v(0.62, 0.64) : v(y, y * 1.05)], ukuran: 19, bg: '#fff3d8', warna: '#3a2416', masuk: 'pop' }), di(kata, geser + i * jarak, { sfx: 'tick', vol: 0.6 })]).flat(2);
        const IBU = { clock: 'TAHUN 3', langit: 0 };
        const pulang = (id, x) => tepat('kamar_reza_b6_malam', [
          L(id,
            di('', 0, { music: true, tipis: 0.5 }), ke('', 0, K(50, 72, 1, [64, 78, 1.22]), 1300, 'Sine.easeInOut'), jalan('reza', '', 0, 66, 1000), di('sudah menunggu', 0, { gerak: 'tombol', sudut: 3, sy: 1.03, dur: 300 }, { sfx: 'notif', vol: 0.6 }), nama('tombol', x, 0, 'BAYAR NANTI', KORAL), di('dengan ramah', 0, { gerak: 'tombol', dur: 300 }),
            pose('tombol', '"kak', 'tombol_lemari_merayu'), di('"kak', 0, { untag: 'tombol' }, U('tombol', 'Kak, ada promo!', { ...v({ dx: 215 }, {}), lebar: 12 }), { sfx: 'success', vol: 0.5 }), goyang('tombol', 'ada promo', 0, 3, 2, 150),
            muka('reza menjawab', 0, 'reza_face_biasa', { at: [0.5, v(0.62, 0.6)], latar: '#141c48' }), di('reza menjawab', 0, { ucap: 'tombol', hapus: true }), G('muka', 'kata andalan', 0, { sx: 1.04, sy: 1.04, dur: 700, ease: 'Sine.easeInOut' }), G('muka', 'itu sendiri', 0, { dur: 700, ease: 'Sine.easeInOut' }), mukaPergi('sendiri', 100), ke('sendiri', 100, K(52, 80, 1.15, [64, 80, 1.3]), 400),
            di('"nanti', 0, U('reza', 'Nanti.', { lebar: 10 }), jadi('reza', 'pl_reza_lega')), pose('tombol', '"nanti', 'tombol_lemari_kempis', 260), di('"nanti', 300, { sfx: 'tetes', vol: 0.6 })),
          { gerak: 'tombol', sx: 0.86, sy: 0.82, dur: 700, ease: 'Sine.easeInOut' }, napas(600),
          { ...L('p9-k',
            di('', 0, { ucap: 'reza', hapus: true }), di('mengecil', -300, { gerak: 'tombol', sx: 0.72, sy: 0.7, dur: 900, ease: 'Sine.easeInOut' }), ke('sayangnya', -100, K(58, 104, 1.5, [64, 90, 1.25]), 900), di('catatan', 0, { show: 'kal', dur: 100 }, { lempar: 'kal', to: 44, toY: 134, tinggi: 12, putar: 0, dur: 500 }), di('catatan', 480, { sfx: 'tick' }), di('telat', 200, { hadap: 'reza', ke: 40 }), ke('tidak ikut', 0, K(50, 122, 1.9, [60, 97, 1.4]), 1100, 'Sine.easeInOut'), di('tidak ikut', 0, { sfx: 'tick' }, { ...kw('*TIDAK IKUT MENGECIL*'), y: v(0.12, 0.835) }), angguk('kal', 'ikut mengecil.', 200, 3)), only: 'long' },
        ], { only: x === 'tombol itu' ? 'long' : 'short', clock: 'TAHUN 3', endPause: 320, camera: K(60, 74, 1.15, [70, 80, 1.35]), actors: [org('reza', 'pl_reza', 98, { y: 116, depth: 14, face: 'left' })], awal: [jadi('reza', 'pl_reza_pasrah'), { music: true, tipis: 0.5 }], props: [benda('tombol', 'tombol_lemari_ramah', 36, 100, { scale: 1.12, depth: 10 }), benda('kal', 'kalender_telat_3', 50, 96, { scale: 0.55, depth: 13, hidden: true })] });
        return [
          // SHORT
          { ...peta([
            potong('soalnya', -60, L('p9-s',
              di('', 0, { move: 'reza', to: 30, dur: 5200 }), ke('', 0, K(48, 62, 1.35), 5000, 'Sine.easeInOut'), G('mr', '', 0, { teks: 'MOTOR RUSAK: 3 JUTA', sub: 'angka ilustrasi', at: [0.5, v(0.14, 0.14)], ukuran: 27, bg: '#1a1c2c', masuk: 'turun' }), di('', 0, { sfx: 'pop' }), G('bg', 'bunganya nol', 0, { teks: 'BUNGA 0%', at: [0.5, v(0.2, 0.2)], ukuran: 32, bg: TEAL, masuk: 'pop' }), di('bunganya nol', 0, { sfx: 'success', vol: 0.6 }), G('jt', 'tidak ada', 0, { teks: 'TANPA JATUH TEMPO', at: [0.5, v(0.265, 0.27)], ukuran: 24, bg: TEAL, masuk: 'pop' }), di('tidak ada', 0, { sfx: 'pop' }),
              ...['mr', 'bg', 'jt'].map(k => G(k, 'tapi', 0, { hapus: 'naik' })).flat(), nama('reza', 'tapi reza', 100, 'REZA', KORAL), pose('reza', 'menyiapkan', 'reza_malu'), ...tujuh('menyiapkan', 0, 150))),
          ], { only: 'short', clock: 'TAHUN 3', endPause: 0, camera: K(70, 62, 1.6), actors: [orang('reza', 'pl_reza', 74, 64, { scale: 0.95 })], awal: [SORE, { music: true, tipis: 0.55 }] }) },
          { ...tepat('rumah_ibu', [
            lanjut(jalan('reza', 'soalnya', 0, 112, 900), ke('soalnya', 0, K(100, 84, 1.05), 1600, 'Sine.easeInOut'), di('ibunya', 0, { sfx: 'tick' }), G('rm', 'ibunya', 0, { teks: 'RUMAH IBU', at: [0.5, v(0.24, 0.24)], ukuran: 38, bg: '#e0a030', masuk: 'pop' }), pose('reza', 'ibunya', 'reza_malu')),
          ], { only: 'short', ...IBU, endPause: 420, camera: K(108, 86, 1.2), actors: [org('reza', 'pl_reza', 140, { y: 112, depth: 14, face: 'left' }), org('ibu', 'pl_ibu', 95, { y: 90, depth: 10, hidden: true })], awal: [SORE] }) },
          // LONG: berjalan kaki
          { ...tepat('bengkel', [
            potong('reza berjalan', -100, L('p9-j', di('', 0, { music: true, tipis: 0.55 }), ke('', 0, K(82, 92, 1.3), 1500, 'Sine.easeInOut'), di('masih', 0, { swap: 'mr', to: 'pl_motor_terpal', dur: 0 }, { gerak: 'mr', sy: 0.6, dur: 0 }, { sfx: 'stamp', vol: 0.4 }), di('masih', 20, { gerak: 'mr', dur: 300, ease: 'Back.easeOut' }))),
          ], { only: 'long', clock: 'TAHUN 3', endPause: 0, camera: K(90, 88, 1.05), awal: [{ tint: 0.3, color: '#ff8a3c', dur: 0 }], props: [benda('mr', 'motor_reza', 78, 110, { scale: 0.75, depth: 12 })] }), transition: 'hard' },
          { ...peta([
            potong('semuanya', -80, lanjut(di('reza berjalan', 0, { move: 'reza', to: 34, dur: 3500 }), ke('reza berjalan', 0, K(48, 62, 1.35), 3400, 'Sine.easeInOut'), di('ke rumah', 0, { hadap: 'andi', ke: 'reza' }), lonjak('andi', 'ke rumah', 100, 3), angguk('andi', 'menyiapkan', 0, 7), ...tujuh('menyiapkan', 0, 150))),
          ], { only: 'long', clock: 'TAHUN 3', endPause: 0, camera: K(76, 62, 1.6), actors: [orang('reza', 'pl_reza', 82, 64, { scale: 0.95 }), orang('andi', 'andi', 68, 74, { scale: 1 })], awal: [SORE] }) },
          { ...tepat('rumah_ibu', [
            lanjut(jalan('reza', 'semuanya', -60, 114, 500), di('bagus', 0, { gerak: 'reza', sy: 1.05, dur: 160 }), di('bagus', 180, { gerak: 'reza', dur: 180 }), G('ok', 'bagus', 0, { key: 'pl_centang', at: [0.72, v(0.36, 0.36)], skala: sk(4), masuk: 'pop' })),
          ], { only: 'long', ...IBU, endPause: 0, camera: K(108, 86, 1.2), actors: [org('reza', 'pl_reza', 128, { y: 112, depth: 14, face: 'left' })], awal: [SORE] }) },
          // pintu dibuka
          tempat('rumah_ibu', [
            L('p9-1',
              di('pintu dibuka', -200, { show: 'ibu', dur: 260 }, { sfx: 'pop', vol: 0.5 }), nama('ibu', 'ibu melihat', 0, 'IBU', '#e0a030'), jalan('ibu', 'ibu melihat', 0, 90, 600, { toY: 100 }), ke('sepatunya', -150, K(114, 104, 2.2), 600, 'Sine.easeInOut'), di('sepatunya', 0, { sfx: 'tick', vol: 0.5 }), di('melihat matanya', 0, { untag: 'ibu' }), muka('melihat matanya', 60, 'reza_face_malu', { at: [0.5, v(0.62, 0.6)], latar: '#5a2a1a' }), ke('melihat matanya', 0, K(102, 86, 1.15), 500),
              ...ALASAN.map(([a, b], i) => [G(`a${i}`, 'ketujuh', i * 40 - 300, { teks: `ALASAN ${i + 1}`, at: [a, v(b, b * 1.05)], ukuran: 19, bg: '#fff3d8', warna: '#3a2416', masuk: 'pop' }), G(`a${i}`, 'hilang', i * 90 - 260, { hapus: 'pudar', dur: 260 })]).flat(2), di('hilang', 0, { sfx: 'tetes', vol: 0.5 }),
              mukaPergi('"kamu', -260, SORE), pose('ibu', '"kamu', 'ibu_senang'), di('"kamu', 0, U('ibu', 'Kamu sudah makan?', { lebar: 12 })), ke('"kamu', -200, K(100, 88, 1.3), 900, 'Sine.easeInOut'), di('makan?', 0, { gerak: 'reza', sudut: 3, sy: 0.96, dur: 400 })),
            napas(260),
          ], { ...IBU, endPause: 60, camera: K(106, 86, 1.15), actors: [org('reza', 'pl_reza', 114, { y: 112, depth: 14, face: 'left' }), org('ibu', 'pl_ibu', 95, { y: 88, depth: 10, hidden: true })], awal: [SORE, jadi('reza', 'pl_reza_malu')] }),
          // amplop untuk atap
          tepat('rumah_ibu', [
            L('p9-2',
              ke('', 0, K(100, 90, 1.2), 1000, 'Sine.easeInOut'), di('makan', -100, { gerak: 'reza', sy: 0.95, dur: 200 }), di('ibu masuk', 0, { hide: 'duduk', dur: 160 }), angguk('reza', 'sebentar', 0, 4), di('lalu keluar', 0, { show: 'ibu', dur: 200 }, { move: 'ibu', to: 98, toY: 102, dur: 700 }), pose('ibu', 'membawa amplop', 'ibu_amplop', 0), G('am', 'amplop', 0, { key: 'pl_amplop_putih_isi', at: [0.5, v(0.13, 0.2)], skala: sk(4), masuk: 'pop' }), di('amplop', 0, { sfx: 'tick', vol: 0.6 }), uang('tj', 'tiga juta', 0, '3 JUTA', { at: [0.5, v(0.84, 0.83)], ukuran: 36, bg: '#1a1c2c', masuk: 'naik' }), pose('reza', 'tiga juta', 'reza_0'),
              G('am', 'tabungannya', -40, { hapus: 'pudar' }), G('tj', 'tabungannya', -40, { hapus: 'pudar' }), ke('memperbaiki', -260, K(98, v(46, 42), 1.32), 1200, 'Sine.easeInOut'), di('atap', 0, { sfx: 'tetes' }, kw('*TABUNGAN ATAP*'))),
            napas(380),
          ], { ...IBU, langit: 24, endPause: 60, camera: K(100, 92, 1), actors: [org('duduk', 'pl_ibu', 88, { y: 110, depth: 13 }), org('ibu', 'pl_ibu', 94, { y: 88, depth: 10, hidden: true }), org('reza', 'pl_reza', 116, { y: 110, depth: 13, face: 'left' })], awal: [{ tint: 0.32, color: '#ff7a3c', dur: 0 }, jadi('duduk', 'pl_ibu_duduk_senang'), jadi('reza', 'pl_reza_duduk_senang')], props: [benda('pr', 'piring_kosong', 101, 114, { scale: 0.7, depth: 14 })] }),
          tempat('rumah_ibu_malam', [
            L('p9-3',
              muka('', 0, 'ibu_face_biasa', { at: [0.5, v(0.56, 0.54)], latar: '#141c48', masuk: 'pudar' }), G('muka', 'tidak bertanya', 0, { sudut: -3, dur: 400 }), G('muka', 'untuk apa', 0, { sudut: 0, sx: 1.04, sy: 1.04, dur: 500 }), mukaPergi('waktu reza', -120), ke('waktu reza', -120, K(104, 90, 1.05), 900, 'Sine.easeInOut'), jalan('reza', 'pamit', -200, 122, 900), di('pesannya', 0, { hadap: 'reza', ke: 'ibu' }), di('hanya satu', 0, { gerak: 'ibu', sudut: 3, dur: 300 }), ke('"jangan', -300, K(106, 92, 1.25), 1200, 'Sine.easeInOut'), pose('ibu', '"jangan', 'ibu_senang', -40), di('"jangan', 0, U('ibu', 'Jangan telat makan, ya.', { lebar: 13 })), di('makan, ya', 0, { gerak: 'reza', sudut: 3, dur: 300 })),
            napas(500),
          ], { ...IBU, endPause: 60, camera: K(96, 88, 1.15), actors: [org('ibu', 'pl_ibu', 92, { y: 102, depth: 12 }), org('reza', 'pl_reza', 108, { y: 112, depth: 14 })], awal: [jadi('reza', 'pl_reza_amplop')] }),
          // telat yang satu itu
          { ...petaMalam([
            L('p9-4',
              di('', 0, { move: 'reza', to: 82, dur: 6200 }), ke('', 0, K(54, 62, 1.5), 3000, 'Sine.easeInOut'), ...[0, 1, 2, 3, 4].map(i => [G(`t${i}`, 'mendengar', i * 210, { teks: 'TELAT', at: [[0.24, 0.72, 0.28, 0.7, 0.26][i], v([0.24, 0.29, 0.66, 0.2, 0.44][i], [0.22, 0.3, 0.63, 0.18, 0.48][i])], ukuran: 24, warna: '#ff8a9a', bg: '#2a1c3a', masuk: 'pudar' }), G(`t${i}`, 'tapi baru', i * 60 - 100, { hapus: 'pudar', dur: 260 })]).flat(2),
              pose('reza', 'yang satu itu', 'reza_amplop'), di('yang satu itu', 0, { gerak: 'reza', sy: 0.96, dur: 260 }), di('membuatnya', 0, { swap: 'reza', to: 'pl_reza_belakang', dur: 0 }), ke('menangis', -300, K(70, 60, 2), 1900, 'Sine.easeInOut'), di('menangis', 0, { gerak: 'reza', sudut: 3, sy: 0.95, dur: 420 }), di('menangis', 440, { gerak: 'reza', sudut: -2, sy: 1, dur: 420 }), di('jalan pulang', 0, { gerak: 'reza', sudut: 2, sy: 0.96, dur: 420 }), di('pulang', 200, { sfx: 'tetes', vol: 0.4 })),
            napas(400),
          ], { gelap: 0.3, clock: 'TAHUN 3', endPause: 60, camera: K(44, 60, 1.35), actors: [orang('reza', 'pl_reza', 36, 64, { scale: 0.95 })], awal: [{ nyala: [[58, 48, 2.4, 2], [82, 48, 2.4, 2], [96, 54, 3, 3]], dur: 0 }] }) },
          pulang('p9-5', 'tombol itu'), pulang('p9-5s', 'tombol bayar'),
          { ...petaMalam([
            L('p9-o',
              ke('', 0, K(66, 62, 1.7), 2200, 'Sine.easeInOut'), di('menelepon', 0, { sfx: 'notif', vol: 0.5 }), G('ib', 'menelepon', 0, { key: 'pl_ibu_telepon', at: [0.8, v(0.24, 0.22)], skala: sk(4), masuk: 'pop' }), G('tp', 'tanpa ada', 0, { teks: 'TANPA ADA PERLU', at: [0.5, v(0.74, 0.76)], ukuran: 30, bg: '#1a1c2c', warna: '#ffcd75', masuk: 'naik' }), pose('reza', 'hari ini', 'reza_hp_senang'), G('ib', 'hari ini', 0, { key: 'pl_ibu_telepon', sudut: 5, dur: 260 }), di('yang pertama', 0, { emote: 'reza', icon: 'heart' }), G('ib', 'yang pertama', 0, { sudut: -3, dur: 260 }), ke('yang pertama', -200, K(64, 62, 1.95), 900)),
          ], { only: 'short', gelap: 0.3, clock: 'TAHUN 3', endPause: 500, camera: K(72, 60, 1.4), actors: [orang('reza', 'pl_reza', 62, 66, { scale: 1, depth: 42 })], awal: [jadi('reza', 'pl_reza_hp')] }) },
        ];
      })(),
    ] },
    // ======================= BAB 10 · DITABUNG DI MANA =======================
    { id: 'bab-10', title: 'Ditabung di mana', scenes: [
      ...(() => {
        const meja = benda('meja', 'meja_bank', 96, 94.2, { scale: 1.5, depth: 10.5 });
        const ptg = (o = {}) => org('ptg', 'pl_bank', 96, { y: 76, depth: 10, ...o });
        const dua = [org('arif', 'pl_arif5', 81, { y: 112, depth: 13 }), org('reza', 'pl_reza5', 112, { y: 113, depth: 13 })];
        const blk = [jadi('arif', 'pl_arif5_belakang'), jadi('reza', 'pl_reza5_belakang')];
        return [
          tempat('bank', [
            L('p10-s',
              di('', 0, { music: true, tipis: 1 }), ke('', 0, K(96, 84, 1.05), 1500, 'Sine.easeInOut'), nama('arif', '', 200, 'ARIF, 28', TEAL), nama('reza', 'sahabat', 0, 'REZA, 28', KORAL), lonjak('arif', 'sahabat', 0, 2), pose('ptg', 'mengajukan', 'bank_berkas'), G('rm', 'kredit rumah', 0, { teks: 'KREDIT RUMAH', at: [0.5, v(0.14, 0.13)], ukuran: 34, bg: '#7a4a86', masuk: 'turun' }), di('kredit rumah', 0, { sfx: 'pop' }),
              di('di meja', 0, { gerak: 'meja', sy: 1.04, dur: 140 }), di('meja yang', 100, { gerak: 'meja', dur: 160 }), G('rm', 'dengan gaji', -80, { hapus: 'naik' }), di('dengan gaji', 0, { untag: 'arif' }, { untag: 'reza' }), G('gj', 'gaji yang', 0, { teks: 'GAJI SAMA', at: [0.5, v(0.74, 0.76)], ukuran: 42, bg: TEAL, masuk: 'pop' }), di('gaji yang', 0, { sfx: 'success', vol: 0.6 }),
              G('gj', 'stempelnya', -60, { hapus: 'turun' }), di('stempelnya', -60, { music: false }), pose('ptg', 'stempelnya', 'bank_stempel', -40, { sx: 1.1, sy: 1.1 }), ke('stempelnya', -60, K(99, 66, 1.9), 420), di('beda', 0, { sfx: 'stamp' }, { shake: 200, kuat: 0.01 }, kw('*STEMPELNYA BEDA*')), goyang('ptg', 'beda', 100, 2, 2)),
          ], { only: 'short', clock: 'TAHUN 5', endPause: 450, camera: K(96, 92, 1.4, [96, 82, 1.5]), actors: [ptg(), ...dua], awal: blk, props: [meja] }),
          // dua tahun tanpa memencet
          { ...tempat('kamar_reza_b6_malam', [
            potong('barang-barangnya', -100, L('p10-j', di('', 0, { music: true, tipis: 1 }, { clock: 'TAHUN', from: 3, to: 5, dur: 1900 }), ke('', 0, K(50, 80, 1.2, [60, 84, 1.3]), 1900, 'Sine.easeInOut'), ...[0.6, 0.5, 0.4].map((s, i) => di('reza tidak', i * 430, { gerak: 'tombol', sx: s, sy: s, dur: 330, ease: 'Back.easeIn' }, { sfx: 'tetes', vol: 0.5 })).flat(), pose('reza', 'pernah', 'reza5_0'), di('memencet', 0, kw('*TIDAK PERNAH LAGI*')))),
          ], { only: 'long', clock: 'TAHUN 3', endPause: 0, camera: K(50, 100, 1.6, [60, 95, 1.42]), actors: [org('reza', 'pl_reza', 66, { y: 116, depth: 14, face: 'left' })], awal: [jadi('reza', 'pl_reza_lega'), { gerak: 'tombol', sx: 0.72, sy: 0.7, dur: 0 }], props: [benda('tombol', 'tombol_lemari_kempis', 36, 100, { scale: 1.12, depth: 10 })] }), transition: 'sambung' },
          tempat('kamar_reza_b6', [
            potong('mengembalikan', -120, lanjut(...[['mon', 'monitor', 95, 67], ['kar', 'kardus_baru', 128, 80], ['sep', 'sepatu', 112, 96]].map(([id], i) => [di('barang-barangnya', i * 330 + 60, { gerak: id, dy: -60, sudut: i % 2 ? 20 : -20, dur: 420, ease: 'Quad.easeIn' }, { sfx: 'coin' }), di('barang-barangnya', i * 330 + 400, { hide: id, dur: 60 })]).flat(2), ke('barang-barangnya', 0, K(112, 74, 1.15), 1100), pose('reza', 'dia jual', 'reza5_dompet'), di('dia jual', 0, kw('*DIJUAL*')))),
          ], { only: 'long', clock: 'TAHUN 4', endPause: 0, camera: K(100, 74, 1), actors: [org('reza', 'pl_reza5', 92, { y: 112, depth: 14 })], props: [benda('mon', 'monitor', 95, 68, { scale: 1.35, depth: 9 }), benda('kar', 'kardus_baru', 128, 92, { scale: 1.3, depth: 9 }), benda('sep', 'sepatu', 114, 108, { scale: 0.7, depth: 13 })] }),
          tepat('rumah_ibu', [
            potong('dan sisa', -120, lanjut(ke('mengembalikan', 0, K(102, 88, 1.15), 900), pose('reza', 'uang ibu', 'reza5_amplop'), di('uang ibu', 0, { sfx: 'kaching' }), di('uang ibu', 100, jadi('ibu', 'pl_ibu_senang')), lonjak('ibu', 'ibu,', 0, 3))),
          ], { only: 'long', clock: 'TAHUN 4', endPause: 0, camera: K(102, 86, 1.02), actors: [org('ibu', 'pl_ibu', 88, { y: 104, depth: 12 }), org('reza', 'pl_reza5', 116, { y: 112, depth: 14, face: 'left' })] }),
          tepat('kamar_reza_t5', [
            lanjut(ke('dan sisa', 0, K(66, 76, 1.12), 1500, 'Sine.easeInOut'), uang('sc', 'sisa', 0, 'SISA CICILAN\n15 JUTA', { at: [0.5, v(0.24, 0.24)], ukuran: 34, bg: KORAL, warna: '#ffffff', masuk: 'turun' }), di('dibayar', 0, { sfx: 'tick' }), ...[['9 JUTA', 0], ['3 JUTA', 260], ['400 RIBU', 560]].map(([t, d], i) => [G('sc', 'pelan-pelan', d, { teks: `SISA CICILAN\n${t}`, sx: 1.08, sy: 0.92, dur: 70 }), G('sc', 'pelan-pelan', d + 80, { dur: 120 }), di('pelan-pelan', d, { sfx: 'tick' })]).flat(2), angguk('reza', 'pelan-pelan', 0, 5), pose('reza', 'dibayar', 'reza5_hp')),
          ], { only: 'long', clock: 'TAHUN 5', endPause: 60, camera: K(66, 76, 1), actors: [org('reza', 'pl_reza5', 66, { y: 112, depth: 14 })] }),
          // Arif cukup, ke bank berdua
          tepat('kamar_arif_t5', [
            potong('jadi dia', -80, L('p10-1', ke('', 0, K(98, 72, 1.25), 1500, 'Sine.easeInOut'), pose('ayam', 'tabungan', 'celengan_3_bangga'), di('tabungan', 0, { sfx: 'coin' }), G('um', 'uang muka', 0, { teks: 'UANG MUKA: CUKUP', at: [v(0.8, 0.5), v(0.15, 0.14)], ukuran: v(21, 28), bg: TEAL, masuk: 'pop' }), di('uang muka', 0, { sfx: 'success' }, { sorak: 'arif', tinggi: 7, lama: 380 }))),
          ], { clock: 'TAHUN 5', endPause: 0, camera: K(100, 74, 1.02), actors: [org('arif', 'pl_arif5', 116, { y: 106, face: 'left' })], props: [benda('ayam', 'celengan_3_biasa', 94, 67.5, { scale: 1.1 })] }),
          peta([
            potong('mereka menunggu', -100, lanjut(di('jadi dia', 0, { move: 'arif', to: 68, toY: 105, dur: 900 }, { move: 'reza', to: 77, toY: 107, dur: 900 }), di('jadi dia', 930, { move: 'arif', to: 47, toY: 107, dur: 900 }, { move: 'reza', to: 57, toY: 108, dur: 900 }), ke('jadi dia', 0, K(50, 88, 1.35), 1500, 'Sine.easeInOut'), lonjak('arif', 'mengajak', 0, 3), di('ke bank', 0, { sfx: 'tick' }), lonjak('andi', 'ke bank', 0, 4))),
          ], { clock: 'TAHUN 5', endPause: 0, camera: K(62, 72, 1.4), actors: [orang('arif', 'pl_arif5', 68, 78, { scale: 0.9, depth: 14 }), orang('reza', 'pl_reza5', 77, 76, { scale: 0.9, depth: 14 }), orang('andi', 'andi', 33, 108, { scale: 1, depth: 14 })] }),
          tepat('bank', [
            lanjut(ke('mereka', 0, K(82, 92, 1.2), 900), pose('arif', 'setegak', 'arif5_duduk_kursi', 0, { sx: 0.92, sy: 1.13 }), pose('reza', 'setegak', 'reza5_duduk_kursi', 60, { sx: 0.92, sy: 1.13 }), di('setegak', 0, { sfx: 'stamp', vol: 0.6 }), di('murid', 0, { tint: 0.5, color: '#2a1c4a', dur: 180 }), G('ma', 'murid', 0, { key: 'pl_arif5_face_panik', at: [0.29, v(0.6, 0.56)], skala: v(4.6, 6), masuk: 'kiri' }), G('mr', 'yang dipanggil', 0, { key: 'pl_reza5_face_panik', at: [0.71, v(0.6, 0.56)], skala: v(4.6, 6), masuk: 'kanan' }), ...[0, 1, 2, 3].map(i => di('dipanggil', i * 300, { sfx: 'tick' })).flat(), G('an', 'kepala', 0, { teks: 'ANTREAN A-07', at: [0.5, v(0.26, 0.24)], ukuran: 34, bg: '#1f6a60', warna: '#ffe14a', masuk: 'turun' }), di('kepala', 0, { sfx: 'notif' }), G('ma', 'sekolah', 0, { sudut: -4, dur: 180 }), G('mr', 'sekolah', 0, { sudut: 4, dur: 180 })),
          ], { clock: 'TAHUN 5', endPause: 60, camera: K(80, 92, 1, [84, 82, 1.35]), actors: [org('arif', 'pl_arif5', 70, { y: 116, depth: 13 }), org('reza', 'pl_reza5', 96, { y: 117, depth: 13 }), ptg()], awal: [jadi('arif', 'pl_arif5_duduk_kursi'), jadi('reza', 'pl_reza5_duduk_kursi')], props: [meja, benda('b1', 'bangku', 70, 116, { scale: 1.3, depth: 12 }), benda('b2', 'bangku', 95, 117, { scale: 1.3, depth: 12 })] }),
          // giliran Arif, lalu Reza
          tempat('bank', [
            L('p10-2',
              ke('', 0, K(92, 84, 1.1), 1000), uang('tb', 'lima puluh', 0, 'TABUNGAN 55 JUTA', { at: [v(0.34, 0.5), v(0.52, 0.13)], ukuran: 30, bg: TEAL, warna: '#ffffff' }), di('lima puluh', 0, { sfx: 'coin' }), G('bk', 'catatannya', -60, { key: 'pl_berkas_arif', at: [v(0.84, 0.5), v(0.42, 0.46)], skala: v(3, 3.6), masuk: 'pop' }), di('bersih', 0, { sfx: 'success' }), G('bk', 'bersih', 0, { sudut: 4, skala: v(3.2, 3.8), dur: 180 }), G('bk', 'jadi petugas', -40, { hapus: 'turun' }), G('tb', 'jadi petugas', -40, { hapus: 'naik' }), pose('ptg', 'jadi petugas', 'bank_berkas'), ke('jadi petugas', 0, K(94, 78, 1.3, [96, 68, 1.7]), 700),
              di('awalnya ditabung', 0, U('ptg', 'Awalnya ditabung di mana?', { lebar: 14 }), { sfx: 'pop' }), angguk('arif', 'di mana', 0, 5), ...v(ke('"di ayam', -80, K(96, 78, 1.07), 500), []), di('"di ayam', -80, { ucap: 'ptg', hapus: true }), di('"di ayam', 0, U('arif', 'Di ayam, Bu.', { lebar: 12 }), { sfx: 'kokok', vol: 0.6 }), G('ay', 'ayam, bu', 0, { key: 'pl_celengan_3_bangga', at: [0.56, v(0.5, 0.46)], skala: sk(4), masuk: 'pop' }), pose('ptg', 'ayam, bu', 'bank_panik', 60)),
            napas(420), { ucap: 'arif', hapus: true }, { swap: 'ptg', to: 'pl_bank_stempel', dur: 0 }, { gambar: 'st', key: 'pl_stempel_disetujui', at: [0.5, v(0.62, 0.62)], skala: sk(4), masuk: 'hantam', sudut: -6 }, { sfx: 'stamp' }, { sorak: 'arif', tinggi: 6, lama: 360 }, napas(560), { sorak: 'arif', henti: true },
            L('p10-3',
              G('st', '', 0, { hapus: 'kiri' }), G('ay', '', 0, { hapus: 'naik' }), muka('', 60, 'reza5_face_panik', { at: [0.5, v(0.54, 0.52)] }), nama('reza', '', 0, 'REZA', KORAL), mukaGoyang('reza,', 0, 3, 3), mukaPergi('di layar', 0), di('di layar', 0, { untag: 'reza' }), G('kl', 'di layar', 60, { key: 'pl_kalender_kosong', at: [0.5, v(0.44, 0.46)], skala: v(4.2, 5), masuk: 'pop' }), di('di layar', 60, { sfx: 'pop' }), G('kl', 'bukan wajahnya', 0, { sudut: 2, dur: 300 }),
              ...['1', '2', '3'].map((n, i) => [G('kl', 'semua tanggal', i * 420, { key: `pl_kalender_telat_${n}`, sudut: i % 2 ? 2 : -2, sx: 1.05, sy: 1.05, dur: 80 }), G('kl', 'semua tanggal', i * 420 + 90, { dur: 160 })]).flat(2), ...Array.from({ length: 12 }, (_, i) => di('semua tanggal', i * 115, { sfx: 'tick' })).flat(), di('lewatkan', -300, { sfx: 'buzz' }, { shake: 240, kuat: 0.01 }, kw('*TELAT*'))),
          ], { clock: 'TAHUN 5', endPause: 60, camera: K(96, 88, 1, [96, 76, 1.28]), actors: [ptg(), ...dua], awal: blk, props: [meja] }),
          tempat('bank', [
            L('p10-4',
              ke('', 0, K(98, 82, 1.1, [98, 77, 1.36]), 1300, 'Sine.easeInOut'), G('k1', '', 60, { teks: 'RIWAYAT KREDIT\n(SLIK OJK)', at: [v(0.79, 0.5), v(0.26, 0.14)], ukuran: v(24, 27), bg: '#7a4a86', masuk: 'turun' }), G('k2', 'bukan satu-satunya', 0, { teks: '= SALAH SATU\nPERTIMBANGAN', sub: 'OJK, Juli 2026', at: [v(0.5, 0.5), v(0.52, 0.5)], ukuran: 30, bg: '#1a1c2c', warna: '#ffcd75', masuk: 'pop' }), di('bukan satu-satunya', 0, { sfx: 'pop' }), angguk('ptg', 'penilaian', 0, 5),
              G('k1', 'tapi riwayat', -60, { hapus: 'naik' }), G('k2', 'tapi riwayat', -60, { hapus: 'naik' }), G('c1', 'riwayat telat', 0, { teks: 'RIWAYAT TELAT:\nPANJANG', at: [v(0.79, 0.5), v(0.26, 0.14)], ukuran: v(24, 30), bg: KORAL, masuk: v('kanan', 'kiri') }), di('riwayat telat', 0, { sfx: 'buzz' }), pose('reza', 'panjang', 'reza5_belakang_panik'), G('c2', 'uang mukanya', 0, { teks: 'UANG MUKA: 0', at: [v(0.5, 0.5), v(0.52, 0.48)], ukuran: 34, bg: KORAL, masuk: 'kanan' }), di('uang mukanya', 0, { sfx: 'buzz' }),
              di('stempelnya', -120, { music: false }), pose('ptg', 'stempelnya', 'bank_berkas', -80), pose('ptg', 'turun', 'bank_pasrah', 60), G('dt', 'turun', 0, { key: 'pl_stempel_ditolak', at: [0.5, v(0.68, 0.7)], skala: sk(4.4), masuk: 'hantam', sudut: 5 }), di('turun', 110, { sfx: 'stamp' }, { shake: 260, kuat: 0.014 })),
            napas(450),
            L('p10-5',
              di('', 0, { music: true }), ...['c1', 'c2', 'dt'].map(k => G(k, '', 0, { hapus: 'pudar' })).flat(), pose('ptg', 'bisa membaik', 'bank_senang', -40), G('kl', 'catatan bisa', 0, { key: 'pl_kalender_telat_3', at: [v(0.8, 0.5), v(0.34, 0.3)], skala: v(2.8, 3.2), masuk: 'pop' }), G('kl', 'bayarnya rapi', 0, { key: 'pl_kalender_rapi', sx: 1.1, sy: 1.1, dur: 120 }), G('kl', 'bayarnya rapi', 140, { dur: 200 }), di('bayarnya rapi', 0, { sfx: 'success' }), G('kl', 'lalu berkasnya', -40, { hapus: 'naik' }), pose('ptg', 'lalu berkasnya', 'bank_berkas'), ke('dua tangan', -300, K(98, 82, 1.35, [98, 68, 1.7]), 900), di('dua tangan', -100, { show: 'bks', dur: 60 }, { lempar: 'bks', to: 106, toY: 95, tinggi: 5, putar: 0, dur: 500 }, { sfx: 'pop' }), di('dua tangan', 0, { gerak: 'ptg', dy: 2, sx: 1.12, sy: 1.12, dur: 420 }), pose('reza', 'dua tangan', 'reza5_belakang'),
              di('"ini bukan', 0, U('ptg', 'Ini bukan tidak, Mas.', { lebar: 13 }), { sfx: 'pop' }), di('ini belum', 0, U('ptg', 'Ini belum.', { lebar: 12 })), G('bl', 'belum."', 0, { key: 'pl_stempel_belum', at: [0.5, v(0.83, 0.83)], skala: sk(4.6), masuk: 'hantam', sudut: -5 }), di('belum."', 110, { sfx: 'success' }), di('ini belum', 0, { gerak: 'arif', dx: 7, dur: 420 }), di('belum."', 450, { ucap: 'ptg', hapus: true }), skor('belum."', 480, [4, 3], 0, 'CATATAN BERSIH')),
            napas(650),
            { ...L('p10-o',
              di('', 0, { ucap: 'ptg', hapus: true }), G('bl', '', 0, { hapus: 'turun' }), G('labelSkor', '', 0, { hapus: 'pop' }), G('kl', '', 60, { key: 'pl_kalender_kosong', at: [0.5, v(0.36, 0.38)], skala: v(3.6, 4.4), masuk: 'pop' }), G('kl', 'kreditmu', 0, { sudut: 3, dur: 200 }), G('kl', 'lihat gratis', -80, { hapus: 'naik' }), G('id', 'gratis', 0, { teks: 'iDebKu OJK\nGRATIS', at: [0.5, v(0.3, 0.32)], ukuran: 42, bg: '#1a1c2c', warna: '#ffcd75', masuk: 'pop' }), di('gratis', 0, { sfx: 'success' }), G('id', 'layanan', 0, { skala: 1.06, dur: 250 }), G('id', 'sudah pernah', 0, { ke: [0.5, v(0.2, 0.2)], skala: 0.75, dur: 250 }), muka('sudah pernah', 0, 'reza5_face_biasa', { at: [0.5, v(0.58, 0.56)] }), mukaJadi('mengintip', 'reza5_face_lega'), mukaJadi('atau belum', 'reza5_face_malu'), mukaGoyang('belum berani', 100, 3, 3), di('belum berani', 0, kw('*BELUM BERANI?*'))), only: 'short' },
          ], { clock: 'TAHUN 5', endPause: 260, camera: K(98, 88, 1, [98, 76, 1.28]), actors: [ptg(), ...dua], awal: blk, props: [meja, benda('bks', 'berkas_reza', 98, 80, { scale: 0.42, depth: 11, hidden: true })] }),
        ];
      })(),
    ] },
    // ======================= BAB 11 · STRUK LIMA TAHUN =======================
    { id: 'bab-11', title: 'Struk lima tahun', scenes: [
      ...(() => {
        const R = org('reza', 'pl_reza5', 48, { y: 112, depth: 14 }), A = org('arif', 'pl_arif5', 78, { y: 113, depth: 14, face: 'left' }), N = org('andi', 'andi', 104, { y: 108, depth: 13, face: 'left' });
        const duduk = [jadi('reza', 'pl_reza5_duduk'), jadi('arif', 'pl_arif5_duduk')];
        const andi = (id, kata, tagih) => {
          const o = { only: tagih ? 'short' : 'long' };
          return [
            tempat('kamar_reza_t5_malam', [
              potong('dia juga', -80, L(id, ke('', 0, K(88, 90, 1.15), 900), di('andi', 0, { move: 'andi', to: 92, toY: 116, dur: 900 }), nama('andi', 'andi', 0, 'ANDI', '#8a5cc9'), di('ikut', 0, { hadap: 'reza', ke: 'andi' }), G('mn', 'struknya', 0, { key: 'pl_struk_mini', at: [0.5, v(0.3, 0.3)], skala: sk(4), masuk: 'pop' }), di('struknya', 0, { sfx: 'pop' }), G('mn', 'paling pendek', 0, { skala: sk(5), sudut: 10, dur: 160 }), di('paling pendek', 0, { sfx: 'tick' }, kw('*PALING PENDEK*')), pose('arif', 'paling pendek', 'arif5_duduk_senang'))),
            ], { ...o, clock: 'TAHUN 5', endPause: 0, camera: K(76, 90, 1.02), actors: [R, A, N], awal: duduk }),
            tepat('bengkel', [
              potong('lunas', -120, lanjut(ke('dia juga', 0, K(104, 100, 1.45), 1800, 'Sine.easeInOut'), lonjak('andi', 'pernah', 0, 3), di('memencet', 0, { gerak: 'tombol', sy: 0.6, sx: 1.2, dur: 90 }, { sfx: 'pop' }), di('memencet', 120, { gerak: 'tombol', dur: 220, ease: 'Back.easeOut' }), ...(tagih ? [nama('tombol', 'tombol bayar', 0, 'BAYAR NANTI', KORAL)].flat() : []), di('sekali', 0, kw('*SEKALI*'), { untag: 'tombol' }), goyang('ban', 'bannya', 0, 4, 14), di('bannya', 0, { sfx: 'scratch' }), uang('bn', 'bannya', 0, 'BAN 200 RIBU\n1x BAYAR', { at: [v(0.68, 0.5), v(0.22, 0.26)], ukuran: 32, bg: '#8a5cc9', warna: '#ffffff' }))),
            ], { ...o, clock: 'TAHUN 3', endPause: 0, camera: K(100, 94, 1.15), actors: [org('andi', 'andi', 92, { y: 112, depth: 13 })], awal: [{ tint: 0.2, color: '#ffcd75', dur: 0 }], props: [benda('ban', 'ban', 106, 114, { scale: 0.7, depth: 13 }), benda('tombol', 'tombol_imut_ramah', 119, 116, { scale: 1.1, depth: 13 })] }),
            tepat('kamar_reza_t5_malam', [
              lanjut(ke('lunas', 0, K(84, 90, 1.12), 700), G('sa', 'lunas', 0, { key: 'pl_struk_andi', at: [v(0.8, 0.5), v(0.32, 0.34)], skala: v(3.4, 4), masuk: 'hantam' }), di('lunas', 0, { sfx: 'success' }), ...[0, 1, 2].map(i => di('lunas', 150 + i * 170, { sfx: 'tick' })).flat(), G('sa', 'gajian', 0, { sudut: 4, dur: 200 }), lonjak('andi', 'gajian', 0, 4), pose('tombol', 'gajian', 'tombol_imut_kempis')),
              { ...napas(300) },
            ], { ...o, clock: 'TAHUN 5', endPause: 60, camera: K(80, 90, 1.02), actors: [R, A, { ...N, x: 94, y: 116 }], awal: duduk, props: [benda('tombol', 'tombol_imut_ramah', 108, 118, { scale: 1, depth: 14 })] }),
          ];
        };
        return [
          // SHORT: senter mencari bukti
          tempat('kamar_reza_t5_malam', [
            L('p11-s',
              ke('', 0, K(140, 92, 1.45), 1400, 'Sine.easeInOut'), di('', 0, { sfx: 'jangkrik', vol: 0.7 }, { senter: [141, 90, 44, 40], dur: 1200 }), di('ternyata', 0, { senter: [112, 106, 44, 40], dur: 500 }), di('sepanjang', 0, { senter: [98, 108, 44, 40], dur: 1000 }), nama('reza', '', 0, 'REZA, 28', KORAL), jalan('reza', '', 100, 140, 1300, { kostum: true }), angguk('reza', '', 300, 5), angguk('reza', '', 750, -5), di('uang reza', 0, { untag: 'reza' }), di('uang reza', 0, { sfx: 'buzz', vol: 0.6 }), muka('uang reza', 0, 'reza5_face_panik', { at: [0.5, v(0.56, 0.54)], latar: '#05060f' }), mukaGoyang('uang reza', 280, 3, 4), mukaPergi('ternyata', -80), ke('ternyata', 0, K(112, 98, 1.55), 1300, 'Sine.easeInOut'), di('bukti', 0, { show: 's1', dur: 60 }, { sfx: 'tick' }, kw('*BUKTI*')), goyang('s1', 'bukti', 0, 2, 2), ke('sepanjang', 0, K(98, 98, 1.35), 1100, 'Sine.easeInOut'), di('lantai', 0, { sfx: 'tick' }),
              di('struk', -20, { senter: false }, { hide: 's1', dur: 10 }, { show: 's4', dur: 10 }, { sfx: 'kaching' }, { shake: 260, kuat: 0.01 }, kw('*STRUK*')), ke('struk', 0, K(96, 88, v(0.9, 0.9)), 320, 'Back.easeOut')),
          ], { only: 'short', clock: 'TAHUN 5', endPause: 480, camera: K(158, 84, 1.3), actors: [org('reza', 'pl_reza5', 164, { y: 100, depth: 11, face: 'left' })], awal: [jadi('reza', 'pl_reza5_panik'), { senter: [162, 92, 44, 40] }], props: [benda('s1', 'struk_lantai_1', 112, 112, { scale: 1.5, depth: 13, hidden: true }), benda('s4', 'struk_lantai_4', 100, 112, { scale: 1.5, depth: 13, hidden: true })] }),
          // LONG: BELUM ikut pulang
          { ...petaMalam([
            potong('malamnya', -100, L('p11-j', di('', 0, { move: 'reza', to: 78, dur: 2500 }, { move: 'arif', to: 66, dur: 2500 }, { move: 'andi', to: 90, dur: 2500 }, { move: 'bl', to: 78, dur: 2500 }), ke('', 0, K(74, 64, 1.5), 2400, 'Sine.easeInOut'), goyang('bl', 'belum itu', 400, 3, 5, 200), di('pulang', 0, { sfx: 'tick' }))),
          ], { only: 'long', gelap: 0.26, clock: 'TAHUN 5', endPause: 0, camera: K(56, 70, 1.35), actors: [orang('reza', 'pl_reza5', 54, 66, { scale: 0.95, depth: 42 }), orang('arif', 'pl_arif5', 44, 68, { scale: 0.95, depth: 42 }), orang('andi', 'andi', 64, 70, { scale: 1, depth: 42 })], props: [benda('bl', 'stempel_belum', 54, 50, { scale: 0.42, depth: 43 })], awal: [{ nyala: [[58, 48, 2.4, 2], [82, 48, 2.4, 2]], dur: 0 }] }) },
          tepat('kamar_reza_t5_malam', [
            lanjut(ke('malamnya', 0, K(76, 90, 0.88), 1500, 'Sine.easeInOut'), angguk('reza', 'kamar reza', 0, 6), di('mereka memecahkan', 0, { tint: 0.4, color: '#05060f', dur: 300 }), G('lp', 'satu misteri', -100, { key: 'pl_lampu_meja', at: [0.5, v(0.26, 0.26)], skala: sk(3), masuk: 'turun' }), di('satu misteri', 0, { sfx: 'tick' }, { tint: 0.2, color: '#ffcd75', dur: 160 }), G('lp', 'ke mana', -60, { hapus: 'naik' }), G('sp', 'ke mana', 0, { teks: 'SIAPA\nPELAKUNYA?', at: [0.5, v(0.26, 0.26)], ukuran: 44, warna: '#ffcd75', bg: '#1a1c2c', masuk: 'hantam' }), di('ke mana', 100, { sfx: 'stamp' }), pose('arif', 'ke mana', 'arif5_duduk_iri'), pose('reza', 'uang reza?', 'reza5_duduk_panik'), G('sp', 'uang reza?', 0, { sudut: -3, dur: 200 })),
          ], { only: 'long', clock: 'TAHUN 5', endPause: 60, camera: K(76, 90, 0.82), actors: [R, A, N], awal: duduk }),
          // dua kali enam puluh juta
          tempat('kamar_reza_t5_malam', [
            L('p11-1',
              ke('', 0, K(64, 94, 1.15), 1200), G('kn', 'menyisihkan', 0, { key: 'pl_koin_tumpuk_1', at: [0.76, v(0.34, 0.34)], skala: sk(2.2), masuk: 'pop' }), di('menyisihkan', 0, { sfx: 'coin' }), G('kn', 'sebulan', 0, { key: 'pl_koin_tumpuk_2', dur: 60 }), di('sebulan', 0, { sfx: 'coin' }), G('kn', 'lima tahun', 0, { key: 'pl_koin_tumpuk_3', dur: 60 }), ...[0, 1, 2, 3].map(i => di('lima tahun', i * 110, { sfx: 'coin', vol: 0.7 })).flat(), G('t1', 'enam puluh', 0, { teks: 'ARIF\n60 JUTA', sub: 'ilustrasi', at: [0.75, v(0.15, 0.14)], ukuran: 25, bg: TEAL, ukSub: 13, masuk: 'hantam' }), di('enam puluh', 100, { sfx: 'stamp' }),
              G('sr', 'reza menghitung', 0, { key: 'pl_struk_kosong', at: [0.25, v(0.33, 0.33)], skala: v(0.95, 1.05), masuk: 'turun' }), G('t2', 'reza menghitung', 100, { teks: 'REZA\n10 JUTA', at: [0.25, v(0.15, 0.14)], ukuran: 27, sub: 'ilustrasi', ukSub: 13, bg: KORAL, masuk: 'pop' }), ...[['20', 0], ['30', 220], ['40', 440], ['50', 660]].map(([n, d]) => [G('t2', 'yang sudah', d, { teks: `REZA\n${n} JUTA`, sx: 1.06, sy: 0.95, dur: 60 }), G('t2', 'yang sudah', d + 70, { dur: 90 }), di('yang sudah', d, { sfx: 'tick' }), G('sr', 'yang sudah', d, { sudut: d % 440 ? 4 : -4, dur: 150 })]).flat(2), angguk('reza', 'menghitung', 0, 8),
              G('t2', 'puluh juta juga', -300, { teks: 'REZA\n60 JUTA', sx: 1.3, sy: 1.3, dur: 60 }), G('t2', 'puluh juta juga', -230, { dur: 160 }), di('puluh juta juga', -200, { sfx: 'stamp' }, { shake: 260, kuat: 0.012 }), di('juga.', 0, kw('*60 JUTA JUGA*')), pose('reza', 'juga.', 'reza5_duduk_panik'), pose('arif', 'juga.', 'arif5_duduk_panik', 60)),
          ], { clock: 'TAHUN 5', endPause: 60, camera: K(66, 92, 1), actors: [R, A], awal: duduk }),
          // struk menggelinding, lalu kilas konser
          tempat('kamar_reza_t5_malam', [
            potong('dan malam konser', -100, L('p11-2',
              ...['1', '2', '3', '4'].map((n, i) => di('menggelinding', i * 260 - 200, { swap: 'st', to: `pl_struk_lantai_${n}`, dur: 0 }, { move: 'st', to: [56, 73, 91, 109][i], dur: 10 }, { sfx: 'tick' })).flat(), ke('', 0, K(60, 96, 1.2), 500), ke('menggelinding', -200, K(138, 94, 1.15), 1300, 'Sine.easeInOut'), di('pintu', 0, { sfx: 'stamp', vol: 0.6 }, { shake: 140, kuat: 0.006 }), ke('sekitar', 0, K(74, 88, 1.05), 900), uang('t3', 'tiga puluh', 0, '±39 JUTA', { at: [0.5, v(0.17, 0.17)], ukuran: 46, bg: '#1a1c2c' }), di('tiga puluh', 0, { sfx: 'kaching' }),
              ...[['memang jadi', 'BARANG AWAL 9,7'], ['jadi barang', 'BELANJA LAGI 26,3'], ['jajan', 'JAJAN 2,7']].map(([k, t], i) => [G(`r${i}`, k, 0, { teks: t, at: [0.5, v(0.36 + i * 0.085, 0.32 + i * 0.09)], ukuran: 24, bg: '#fff3d8', warna: '#7a2f1f', masuk: i % 2 ? 'kanan' : 'kiri' }), di(k, 0, { sfx: 'tick' })]).flat(2), ...['sepatu', 'monitor', 'hp_baru'].map((k, i) => G(`g${i}`, 'jadi barang', i * 90 + 100, { key: `pl_${k}`, at: v([[0.1, 0.5], [0.89, 0.4], [0.86, 0.72]][i], [0.2 + i * 0.3, 0.76]), skala: sk(i === 1 ? 2.2 : 2.6), masuk: 'pudar' })).flat())),
          ], { clock: 'TAHUN 5', endPause: 0, camera: K(56, 96, 1.1), actors: [R, A], awal: duduk, props: [benda('st', 'struk_lantai_1', 52, 124, { scale: 1.5, depth: 15 })] }),
          tepat('konser', [
            lanjut(ke('dan malam', 0, K(96, 70, 1.1), 900), di('malam konser', 0, { sorak: ['reza', 'arif'], tinggi: 7, lama: 400 }, { konfeti: 30 }, { sfx: 'success' }), ...['#7a2f9a', '#a03a5a', '#2f5a9a'].map((c, i) => di('konser', i * 220, { tint: 0.24, color: c, dur: 90 })).flat(), di('indah', 0, { tint: 0, dur: 200 }, kw('*INDAH*'))),
          ], { clock: 'BULAN 4', endPause: 0, camera: K(96, 74, 1), actors: [org('reza', 'pl_reza', 82, { y: 108 }), org('arif', 'pl_arif', 110, { y: 109 })], awal: [jadi('reza', 'pl_reza_senang'), jadi('arif', 'pl_arif_senang')] }),
          tepat('kamar_reza_t5_malam', [
            L('p11-3',
              ke('', 0, K(100, 88, 1.05), 1000), di('sisanya', 0, { tint: 0.4, color: '#05060f', dur: 300 }), uang('d1', 'dua puluh', 0, '±21 JUTA', { at: [0.5, v(0.22, 0.22)], ukuran: 52, bg: KORAL, warna: '#ffffff', masuk: 'hantam' }), di('dua puluh', 100, { sfx: 'stamp' }), G('d1', 'tidak pernah', 0, { sudut: -3, dur: 200 }), di('berwujud', 0, { sfx: 'gunting', vol: 0.5 }), G('d1', 'berwujud', 0, { sudut: 0, skala: 0.85, dur: 240 }),
              ...['bunga', 'biaya', 'denda'].map((k, i) => [G(`b${i}`, k, 0, { teks: k.toUpperCase(), at: [0.5, v(0.41 + i * 0.105, 0.42 + i * 0.13)], ukuran: v(28, 34), bg: '#fff3d8', warna: '#c81e44', masuk: i % 2 ? 'kanan' : 'kiri' }), di(k, 0, { sfx: 'buzz', vol: 0.7 })]).flat(2), ...[0, 1, 2].map(i => G(`b${i}`, 'itulah', -60, { hapus: 'naik' })).flat(), di('itulah', 0, { tint: 0.1, color: '#05060f', dur: 300 }), ke('itulah', 0, K(108, 100, 1.5), 900), di('harga', 0, { gerak: 'tombol', sudut: -4, sy: 0.94, dur: 300 }), di('untuk tidak', 0, kw('HARGA *TIDAK MENUNGGU*')), angguk('tombol', 'menunggu', 0, 3)),
          ], { clock: 'TAHUN 5', endPause: 60, camera: K(76, 90, 1), actors: [R, A], awal: duduk, props: [benda('tombol', 'tombol_sedang_menunduk', 112, 112, { scale: 1.05, depth: 13 })] }),
          ...andi('p11-4', '', false), ...andi('p11-4s', '', true),
          // tombolnya tidak jahat
          tempat('kamar_reza_t5_malam', [
            L('p11-5',
              ke('', 0, K(106, 98, 1.35), 700), pose('tombol', 'tidak jahat', 'tombol_sedang_ramah'), di('tidak jahat', 0, { sfx: 'success', vol: 0.6 }), ke('yang mahal', -60, K(79, 90, 0.86), 700), G('q1', 'mahal', 0, { teks: 'YANG MAHAL:', at: [v(0.5, 0.5), v(0.08, 0.17)], ukuran: 25, warna: '#ffcd75', bg: '#1a1c2c', masuk: 'turun' }), di('mahal', 0, { sfx: 'tick' }), G('q2', 'uang yang belum', 0, { teks: 'UANG YANG\nBELUM DIPUNYA', at: [v(0.5, 0.5), v(0.19, 0.27)], ukuran: v(24, 30), bg: KORAL, masuk: 'pop' }), di('uang yang belum', 0, { sfx: 'pop' }), G('q3', 'untuk hal', 0, { teks: 'UNTUK HAL YANG\nBELUM DIBUTUHKAN', at: [0.5, v(0.335, 0.4)], ukuran: v(24, 30), bg: KORAL, masuk: 'pop' }), di('untuk hal', 0, { sfx: 'pop' }), pose('reza', 'butuhkan', 'reza5_duduk_pasrah'), pose('arif', 'butuhkan', 'arif5_duduk_pasrah', 80), skor('butuhkan', 0, [4, 4], 1, v('BAN LUNAS', 'BAN ANDI LUNAS TEPAT WAKTU'))),
            napas(700),
            { ...L('p11-k',
              ...['q1', 'q2', 'q3', 'labelSkor'].map(k => G(k, '', 0, { hapus: 'naik' })).flat(), ke('', 0, K(63, 94, 1.12), 800), di('reza tinggal', 0, { sfx: 'tick' }), ...[0, 1, 2, 3].map(i => G('cl', 'satu baris', i * 260, i ? { skala: i % 2 ? 1.1 : 1, dur: 200 } : { teks: 'CICILAN HP: 1 LAGI', at: [0.5, v(0.26, 0.26)], ukuran: 25, bg: '#fff3d8', warna: '#c81e44', masuk: 'pop' })).flat(), di('satu baris', 0, { sfx: 'tick' }), pose('reza', 'cicilan ha pe', 'reza5_duduk_senang'), G('cl', 'arif ikut', -60, { hapus: 'naik' }), muka('arif ikut', 0, 'arif5_face_lega', { at: [0.5, v(0.56, 0.54)] }), di('lega', 0, { sfx: 'success', vol: 0.5 }), G('bk', 'padahal', 0, { key: 'pl_berkas_arif', at: [0.82, v(0.92, 1.0)], skala: v(2.6, 3), masuk: 'naik', sudut: 10, depth: 149 }), di('padahal', 0, { sfx: 'tick' }), mukaJadi('struknya sendiri', 'arif5_face_biasa'), G('ay', 'struknya sendiri', 0, { key: 'pl_celengan_3_curiga', at: [0.24, v(0.26, 0.26)], skala: sk(4), masuk: 'kiri' }), di('struknya sendiri', 0, { sfx: 'tick' }, kw('*STRUKNYA SENDIRI?*'))), only: 'long' },
            { ...L('p11-o',
              ...['q1', 'q2', 'q3', 'labelSkor'].map(k => G(k, '', 0, { hapus: 'turun' })).flat(), G('sk', '', 60, { key: 'pl_struk_kosong', at: [0.5, v(0.4, 0.42)], skala: v(3.6, 4), masuk: 'turun', dur: 900 }), di('dicetak', 0, { sfx: 'kaching' }), G('sk', 'satu struk', 0, { sudut: 3, dur: 200 }), ...[0, 1, 2, 3].map(i => G('br', 'baris mana', i * 280, i ? { alpha: 1, skala: i % 2 ? 1.12 : 1, dur: 200 } : { teks: 'YANG INI?', at: [0.5, v(0.42, 0.44)], ukuran: 30, bg: '#ffcd75', warna: '#1a1c2c', masuk: 'pop' })).flat(), di('baris mana', 0, { sfx: 'tick' }), G('br', 'reza sudah', -60, { hapus: 'pop' }), G('sk', 'reza sudah', -60, { hapus: 'naik' }), muka('reza sudah', 0, 'reza5_face_malu', { at: [0.5, v(0.54, 0.52)] }), mukaGoyang('duluan', -100, 3, 4), di('duluan', 0, kw('*SUDAH DULUAN*'))), only: 'short' },
          ], { clock: 'TAHUN 5', endPause: 280, camera: K(84, 92, 1.05), actors: [R, A], awal: duduk, props: [benda('tombol', 'tombol_sedang_menunduk', 112, 112, { scale: 1.05, depth: 13 })] }),
        ];
      })(),
    ] },
    // ======================= BAB 12 · BAYAR NANTI, DUA PULUH TAHUN (hanya long) =======================
    { id: 'bab-12', title: 'Bayar nanti, dua puluh tahun', short: false, scenes: [
      ...(() => {
        const AR = org('arif', 'pl_arif5', 80.5, { y: 105, depth: 12 }), RZ = org('reza', 'pl_reza5', 113.5, { y: 105, depth: 12, face: 'left' });
        const pagar = { sprite: 'pl_pagar_depan', x: 132.3, y: 86.4, scale: 1.5, depth: 7 };
        return [
          { ...peta([
            potong('menerima', -120, L('p12-j', di('', 0, { music: true, tipis: 1 }), ke('', 0, K(112, 84, 1.3), 2000, 'Sine.easeInOut'), G('kl', '', 60, { key: 'pl_kalender_rapi', at: [0.5, v(0.36, 0.38)], skala: v(3, 3.6), masuk: 'pop' }), di('jatuh tempo', 0, { sfx: 'tick' }), G('kl', 'jatuh tempo', 0, { sudut: 4, dur: 160 }), G('jt', 'jatuh tempo', 0, { teks: 'JATUH TEMPO', at: [0.5, v(0.56, 0.66)], ukuran: 32, bg: KORAL, masuk: 'hantam' }), ...[0, 1, 2, 3].map(i => di('sebulan', i * 90, { sfx: 'tick' })).flat(), G('kl', 'tepat', -60, { hapus: 'naik' }), G('jt', 'tepat', -60, { hapus: 'turun' }), jalan('arif', 'tepat', -60, 121, 900))),
          ], { clock: 'TAHUN 5', endPause: 0, camera: K(88, 64, 1.4), walkers: { n: 2, sprites: WARGA, scale: 0.62 }, actors: [orang('arif', 'pl_arif5', 100, 104, { scale: 0.95 })] }) },
          // depan rumah baru: sama dengan pembuka
          tepat('rumah_baru', [
            lanjut(ke('menerima', 0, K(96.5, 78, 1.05), 1500, 'Sine.easeInOut'), pose('arif', 'kunci', 'arif5_kunci'), di('kunci', 0, { sfx: 'success' }, { konfeti: 30 }), skor('kunci', 0, [5, 4], 0, 'KUNCI RUMAH'), G('labelSkor', 'mengundang', 200, { hapus: 'pop' }), di('mengundang', 0, { show: 'reza', dur: 100 }, { move: 'reza', to: 113.5, dur: 900 }), di('paling dulu', 0, { hadap: 'arif', ke: 'reza' }), lonjak('arif', 'paling dulu', 0, 4)),
            L('p12-1',
              pose('arif', '', 'arif5_0', 60), di('menumpang', 0, U('reza', 'Numpang wifi, ya!', { lebar: 12 }), { sfx: 'pop' }), pose('reza', 'menumpang', 'reza5_peluk_hp'), di('dan membayarnya', 0, { ucap: 'reza', hapus: true }), G('ly', 'membayarnya', 0, { key: 'pl_layar_cicilan_akhir', at: [0.5, v(0.42, 0.44)], skala: v(2.5, 3.5), masuk: 'naik' }), G('il', 'membayarnya', 200, { teks: 'angka ilustrasi', at: [v(0.5, 0.5), v(0.92, 0.86)], ukuran: 15, bg: '#ffffff', warna: '#1a1c2c', masuk: 'pop' }), G('ly', 'pagar', 0, { sudut: -3, skala: v(2.65, 3.7), dur: 180 }),
              G('il', 'lunas.', -60, { hapus: 'pop' }), G('ls', 'lunas.', 0, { key: 'pl_stiker_lunas', at: [0.5, v(0.42, 0.44)], skala: sk(6.4), masuk: 'hantam', sudut: -8, depth: 162 }), di('lunas.', 100, { sfx: 'success' }, { konfeti: 50 }, { shake: 200, kuat: 0.01 }), pose('reza', 'lunas.', 'reza5_peluk_hp_senang'), G('ls', 'semenit', 0, { hapus: 'naik' }), G('ly', 'semenit', 0, { hapus: 'turun' }), di('semenit', 0, { konfeti: 0 }, { sfx: 'tick' }), di('kemudian', 0, { sfx: 'tick' }), G('hp', 'ha pe-nya', -60, { key: 'pl_hp_retak', at: [0.5, v(0.42, 0.44)], skala: sk(5), masuk: 'pop' }), G('hp', 'mati.', 0, { key: 'pl_hp_mati', sudut: 7, dur: 120 }), di('mati.', 0, { sfx: 'buzz' }, { music: false }), pose('reza', 'mati.', 'reza5_peluk_hp_panik')),
            L('p12-2',
              G('hp', '', 0, { hapus: 'turun' }), di('', 0, { sfx: 'jangkrik' }), pose('arif', 'diam', 'arif5_pasrah'), pose('reza', 'diam', 'reza5_pasrah'), di('diam', 0, { gerak: 'arif', sudut: 5, sy: 0.96, dur: 400 }), di('sebentar', 0, { gerak: 'reza', sudut: -5, sy: 0.96, dur: 400 }), ke('menghormati', -200, K(97, 84, 1.25), 1500, 'Sine.easeInOut'), di('menghormati', 0, { show: 'hpk', dur: 300 }), di('ha pe yang', 0, { tint: 0.24, color: '#2a3a7a', dur: 600 }), G('ms', 'milik reza', 0, { teks: 'MILIK SENDIRI', at: [0.5, v(0.22, 0.22)], ukuran: 32, bg: TEAL, masuk: 'pop' }), di('milik reza', 0, { sfx: 'pop' }), G('md', 'enam puluh', 0, { teks: '60 DETIK', at: [0.5, v(0.31, 0.36)], ukuran: 48, bg: '#1a1c2c', warna: '#ffcd75', masuk: 'hantam' }), di('enam puluh', 100, { sfx: 'stamp' })),
          ], { clock: 'TAHUN 5', langit: 24, endPause: 60, camera: K(96.5, 84, 1.25), birds: 2, actors: [AR, { ...RZ, x: 138, hidden: true }], props: [pagar, benda('hpk', 'hp_mati', 97, 106, { scale: 0.42, depth: 13, hidden: true })] }),
          tempat('rumah_baru', [
            L('p12-3',
              di('', 0, { music: true }), G('p1', '', 0, { teks: 'NABUNG', at: [v(0.26, 0.22), 0.16], ukuran: 24, bg: TEAL, masuk: 'kiri' }), G('p2', '', 80, { teks: 'BAYAR NANTI', at: [v(0.81, 0.7), 0.16], ukuran: 24, bg: KORAL, masuk: 'kanan' }), G('ps', 'lima banding', 0, { teks: '5 : 4', at: [v(0.5, 0.5), v(0.16, 0.28)], ukuran: v(46, 74), warna: '#ffcd75', bg: '#1a1c2c', masuk: 'hantam' }), di('lima banding', 100, { sfx: 'stamp' }), pose('arif', 'untuk menabung', 'arif5_senang'), ke('arif hampir', -80, K(90, 84, 1.12), 700), di('hampir bersorak', 0, { gerak: 'arif', dy: -6, sy: 1.08, dur: 260, ease: 'Quad.easeOut' }), di('hampir bersorak', 260, { swap: 'arif', to: 'pl_arif5_sorak_1', dur: 0 }), di('sampai dia', -40, { music: false }, { sfx: 'scratch' }), pose('arif', 'ingat rumah', 'arif5_panik', 0),
              ke('ingat rumah', 0, K(96, 76, 1), 800), uang('cc', 'dicicil', -100, '±977 RIBU SEBULAN', { at: [0.5, v(0.79, 0.74)], ukuran: 30, bg: '#1a1c2c' }), di('dicicil', 0, { sfx: 'kaching' }), G('ps', 'dua puluh', 0, { teks: '5 : 5', sx: 1.3, sy: 1.3, dur: 70 }), G('ps', 'dua puluh', 80, { dur: 150 }), di('dua puluh', 0, { sfx: 'stamp' }, { shake: 260, kuat: 0.014 }, { skorMini: [5, 5], naik: 1 }, { show: 'tombol', dur: 60 }, { ...kw('*20 TAHUN*'), y: v(0.945, 0.835) }), ke('dua puluh', -100, K(104, 78, 1.04), 420), di('dua puluh', 60, { gerak: 'tombol', dy: -4, sudut: 8, dur: 220 }), angguk('tombol', 'tahun', 200, -8)),
            napas(400),
            L('p12-4',
              ...['p1', 'p2', 'ps', 'cc'].map(k => G(k, '', 0, { hapus: 'naik' })).flat(), di('', 0, { music: true }), muka('', 60, 'arif5_face_biasa', { at: [0.5, v(0.56, 0.54)] }), mukaJadi('bayar nanti', 'arif5_face_malu'), mukaPergi('bedanya', 0), G('c1', 'butuhkan', 0, { teks: 'BUTUH', at: [0.36, v(0.14, 0.12)], ukuran: 32, bg: TEAL, masuk: 'pop' }), G('v1', 'butuhkan', 60, { key: 'pl_centang', at: [0.66, v(0.14, 0.12)], skala: sk(2), masuk: 'pop' }), di('butuhkan', 0, { sfx: 'tick' }, { hadap: 'arif', ke: 96 }),
              G('ks', 'cicilannya', -200, { key: 'pl_kotak_sisa', at: [0.5, v(0.36, 0.35)], skala: sk(3.2), masuk: 'naik' }), G('b9', 'cicilannya', -40, { key: 'pl_balok_977', at: [0.5, v(0.24, 0.21)], skala: sk(2.9), masuk: 'turun' }), G('b9', 'muat', -60, { ke: [0.5, v(0.36, 0.36)], dur: 200, ease: 'Bounce.easeOut' }), di('muat', 0, { sfx: 'success' }, kw('*MUAT*')), ...['c1', 'v1', 'ks', 'b9'].map(k => G(k, 'dan kalau', 0, { hapus: 'naik' })).flat(), di('dan kalau', 0, kw('')), ke('dan kalau', 0, K(100, 34, 1.45), 700), di('bocor', 0, { sfx: 'tetes' }), G('tt', 'gentengnya', 0, { teks: 'GENTENG BOCOR?', at: [0.5, v(0.24, 0.24)], ukuran: 28, bg: '#1a1c2c', masuk: 'pop' }), G('tt', 'bendahara', -60, { hapus: 'pop' }), ke('bendahara', -80, K(122, 58, 2), 500), di('bendahara', -60, { show: 'ayam', dur: 60 }, { sfx: 'kokok', vol: 0.6 }), lonjak('ayam', 'bendahara', 0, 3), uang('s8', 'masih berisi', 0, 'SISA TABUNGAN\n8 JUTA', { at: [v(0.27, 0.5), v(0.72, 0.24)], ukuran: 34, bg: TEAL, warna: '#ffffff' })),
          ], { clock: 'TAHUN 5', langit: 24, endPause: 60, camera: K(96.5, 84, 1.1), birds: 2, actors: [AR, RZ], awal: [{ skorMini: [5, 4] }, jadi('arif', 'pl_arif5_lega')], props: [pagar, benda('tombol', 'tombol_imut_ramah', 131, 80, { scale: 1.2, depth: 6.5, hidden: true }), benda('ayam', 'celengan_3_bangga', 123.5, 63, { scale: 0.62, depth: 6, hidden: true })] }),
          // godaan terakhir
          { ...peta([
            potong('tombol kecil', -100, L('p12-5', di('', 0, { move: 'reza', to: 117, dur: 2900 }), ke('', 0, K(116, 60, 1.6), 2800, 'Sine.easeInOut'), G('hp', '', 0, { key: 'pl_hp_mati', at: [0.24, v(0.24, 0.26)], skala: sk(2.6), masuk: 'pop' }), G('hp', 'mati', 0, { sudut: -12, dur: 200 }), di('mati', 0, { sfx: 'buzz', vol: 0.6 }), G('hp', 'pulangnya', 0, { hapus: 'turun' }), di('konter', 0, { sfx: 'notif' }, { hadap: 'andi', ke: 'reza' }))),
          ], { clock: 'TAHUN 5', endPause: 0, camera: K(134, 66, 1.4), actors: [orang('reza', 'pl_reza5', 144, 64, { scale: 0.95 }), orang('andi', 'andi', 102, 74, { scale: 1 })], awal: [{ tint: 0.2, color: '#ff8a3c', dur: 0 }, { skorMini: [5, 5] }] }) },
          tepat('konter', [
            lanjut(
              ke('tombol kecil', 0, K(102, 80, 1.15, [104, 64, 1.45]), 900), di('melambai', 0, { gerak: 'tombol', sudut: 12, dur: 180 }, { sfx: 'notif' }), di('melambai', 200, { gerak: 'tombol', sudut: -8, dur: 180 }, U('tombol', 'Kangen, Kak?', { lebar: 12 })), di('dan jari', -60, { ucap: 'tombol', hapus: true }, { music: false }), muka('dan jari', 0, 'reza5_face_tergoda', { at: [0.5, v(0.66, 0.64)], skala: sk(6.8) }), di('dan jari', 0, { hide: 'tombol', dur: 60 }), G('tb', 'dan jari', 0, { key: 'pl_tombol_imut_merayu', at: [0.5, v(0.29, 0.26)], skala: sk(5.4), masuk: 'pop' }), G('muka', 'reza maju', 0, { ke: [0.5, v(0.58, 0.56)], skala: sk(8), dur: 1500, ease: 'Sine.easeInOut' }), ...[0, 1, 2, 3].map(i => di('maju', i * 330, { sfx: 'tick' })).flat(), G('tb', 'pelan-pelan', 0, { skala: sk(6.6), dur: 700 })),
            napas(480),
            potong('dia belok', -100, L('p12-6', G('muka', '', 0, { sudut: 3, dur: 200 }), G('tb', '', 0, { sudut: -5, dur: 200 }), mukaJadi('terakhir', 'reza5_face_biasa'), di('terakhir', 0, { sfx: 'scratch' }))),
          ], { clock: 'TAHUN 5', endPause: 0, camera: K(100, 84, 1), actors: [org('reza', 'pl_reza5', 90, { y: 108, depth: 14 })], awal: [jadi('reza', 'pl_reza5_belakang'), { skorMini: [5, 5] }], props: [benda('tombol', 'tombol_imut_merayu', 113, 66, { scale: 1.5, depth: 9 })] }),
          { ...peta([
            lanjut(
              di('dia belok', 0, { music: true }, { move: 'reza', to: 27, dur: 1900 }), ke('dia belok', 0, K(32, 62, 1.5), 1700, 'Sine.easeInOut'), di('dia belok', 0, { swap: 'tombol', to: 'pl_tombol_imut_kempis', dur: 0 }, { sfx: 'gunting' }), di('warung', 0, { sfx: 'tick' }), di('lalu keluar', -60, { hide: 'reza', dur: 80 }), pose('reza', 'membawa', 'reza5_celengan', -60), di('membawa', -40, { show: 'reza', dur: 80 }), di('membawa', 0, { sfx: 'kokok', vol: 0.7 }), lonjak('reza', 'celengan', 0, 4), G('tn', 'tunai', 0, { teks: 'TUNAI', at: [0.5, v(0.17, 0.18)], ukuran: 44, bg: TEAL, masuk: 'hantam' }), di('tunai', 0, { sfx: 'kaching' }), G('tn', 'isinya', -40, { hapus: 'naik' }), G('ay', 'isinya', 0, { key: 'pl_celengan_cuma_biasa', at: [0.5, v(0.68, 0.7)], skala: sk(6), masuk: 'pop' }), G('kn', 'lima puluh', -100, { key: 'pl_koin_tumpuk_1', at: [0.5, v(0.4, 0.38)], skala: sk(2.4), masuk: 'pop' }), G('kn', 'lima puluh', 120, { ke: [0.5, v(0.62, 0.62)], skala: 0.6, dur: 260, ease: 'Quad.easeIn' }), G('kn', 'lima puluh', 390, { hapus: 'pop', dur: 40 }), di('lima puluh', 380, { sfx: 'coin' }), G('ay', 'lima puluh', 380, { key: 'pl_celengan_cuma_bangga', sy: 0.88, dur: 80 }), G('ay', 'lima puluh', 470, { dur: 180 }), uang('lp', 'ribu, tapi', -200, '50 RIBU', { at: [0.5, v(0.82, 0.88)], ukuran: 34, bg: '#1a1c2c' }),
              G('ay', 'tapi skornya', 0, { hapus: 'turun' }), G('lp', 'tapi skornya', 0, { hapus: 'turun' }), G('ps', 'enam lima', 0, { teks: '6 : 5', at: [v(0.5, 0.5), v(0.52, 0.22)], ukuran: 84, warna: '#ffcd75', bg: '#1a1c2c', masuk: 'hantam' }), G('pp', 'enam lima', 200, { teks: 'POIN PENENTU: REZA', at: [v(0.5, 0.5), v(0.7, 0.6)], ukuran: 27, bg: TEAL, masuk: 'pop' }), di('enam lima', 0, { skorMini: [6, 5], naik: 0 }), di('enam lima', 100, { sfx: 'success' }, { konfeti: 60 }, { sorak: 'reza', tinggi: 6, lama: 380 }, { shake: 240, kuat: 0.01 })),
            napas(500),
          ], { clock: 'TAHUN 5', endPause: 60, camera: K(106, 60, 1.5), actors: [orang('reza', 'pl_reza5', 108, 64, { scale: 0.95 })], props: [benda('tombol', 'tombol_imut_merayu', 124, 66, { scale: 0.7, depth: 11.4 })], awal: [{ tint: 0.2, color: '#ff8a3c', dur: 0 }, { skorMini: [5, 5] }] }), transition: 'swipe' },
          // pertanyaan, lalu nama ayam baru
          tepat('rumah_baru_malam', [
            L('p12-7',
              ke('', 0, K(96.5, 88, 1.12), 1300, 'Sine.easeInOut'), di('kalau kamu', 0, { sfx: 'pop' }, kw('KALAU *KAMU?*')), di('lima tahun', 0, { gerak: 'andi', sudut: 5, dur: 200 }), di('lima tahun', 220, { gerak: 'andi', dur: 200 }), di('lebih mirip', -100, kw('')), nama('arif', 'arif atau', 0, 'ARIF', TEAL), di('arif atau', 0, { sorak: 'arif', tinggi: 5, lama: 340 }, { sfx: 'pop' }), di('atau reza', 0, { sorak: 'arif', henti: true }), nama('reza', 'reza?', 0, 'REZA', KORAL), lonjak('reza', 'reza?', 0, 5), di('reza?', 0, { sfx: 'pop' }), G('km', 'jujur', 0, { teks: 'JUJUR DI KOMENTAR', at: [0.5, v(0.24, 0.24)], ukuran: 30, bg: '#1a1c2c', warna: '#ffcd75', masuk: 'pop' }), lonjak('andi', 'dua-duanya', 0, 5), di('dua-duanya', 0, { sfx: 'success', vol: 0.6 })),
          ], { clock: 'TAHUN 5', langit: 24, endPause: 60, camera: K(96.5, 84, 0.98), actors: [{ ...AR, x: 76 }, { ...RZ, x: 117 }, org('andi', 'andi', 96.5, { y: 111, depth: 13 })], awal: [{ tint: 0.2, color: '#16204e', dur: 0 }, { skorMini: [6, 5] }, jadi('arif', 'pl_arif5_senang'), jadi('reza', 'pl_reza5_senang')] }),
          tempat('rumah_baru_malam', [
            potong('diambil dari', 700, L('p12-8',
              ke('', 0, K(98, 94, 1.32), 1300, 'Sine.easeInOut'), lonjak('cuma', 'ayam baru', 0, 4), di('ayam baru', 0, { sfx: 'kokok', vol: 0.7 }), pose('ayam', 'juga sudah', 'celengan_3_curiga'), di('punya nama', 0, { show: 'papan', dur: 60 }, { lempar: 'papan', to: 99, toY: 119.5, tinggi: 8, putar: 0, dur: 300 }, { sfx: 'pop' }), di('diambil', 0, { sfx: 'tick' }))),
          ], { clock: 'TAHUN 5', langit: 24, endPause: 0, camera: K(98, 90, 1.12), actors: [{ ...RZ, x: 114, y: 109 }], awal: [{ tint: 0.2, color: '#16204e', dur: 0 }, jadi('reza', 'pl_reza5_senang')], props: [benda('ayam', 'celengan_3_bangga', 80, 110, { scale: 1.3, depth: 13 }), benda('cuma', 'celengan_cuma_biasa', 99, 111, { scale: 1.1, depth: 13 }), benda('papan', 'papan_tutup', 120, 100, { scale: 1.1, depth: 14, hidden: true })] }),
          tempat('konter', [
            potong('hidup reza', 200, lanjut(ke('mahal', -400, K(24, 40, 1.75), 900, 'Sine.easeInOut'), di('paling mahal', 0, { sfx: 'tick' }))),
          ], { clock: 'BULAN 1', endPause: 0, camera: K(28, 44, 1.45), props: [benda('kain', 'papan_tutup', 22, 32, { scale: 1.45, depth: 9 })], awal: [{ tint: 0.16, color: '#2a1c4a', dur: 0 }] }),
          tempat('rumah_baru_malam', [
            lanjut(
              di('"cuma', -300, { music: false }), ke('hidup', 0, K(98, 102, 1.4), 700), di('"cuma', 0, { swap: 'papan', to: 'pl_papan_cuma', dur: 0 }, { gerak: 'papan', sx: 1.5, sy: 1.5, dur: 0 }, { sfx: 'stamp' }, { shake: 220, kuat: 0.012 }), di('"cuma', 20, { gerak: 'papan', sx: 1.2, sy: 1.2, dur: 260, ease: 'Back.easeOut' }), pose('cuma', '"cuma', 'celengan_cuma_bangga', 60), di('"cuma', 850, { swap: 'ayam', to: 'pl_celengan_3_curiga', dur: 0 }, { gerak: 'ayam', sudut: 8, dur: 220 }, { sfx: 'kokok', vol: 0.6 }, { music: true })),
            napas(200), { camera: K(98, 100, 1.34), dur: 900 }, { gerak: 'cuma', dy: -4, dur: 160 }, { gerak: 'cuma', dur: 220, ease: 'Bounce.easeOut' }, napas(900),
          ], { clock: 'TAHUN 5', langit: 24, endPause: 700, camera: K(98, 96, 1.32), actors: [{ ...RZ, x: 114, y: 109 }], awal: [{ tint: 0.2, color: '#16204e', dur: 0 }, jadi('reza', 'pl_reza5_senang')], props: [benda('ayam', 'celengan_3_bangga', 80, 110, { scale: 1.3, depth: 13 }), benda('cuma', 'celengan_cuma_biasa', 99, 111, { scale: 1.1, depth: 13 }), benda('papan', 'papan_tutup', 99, 119.5, { scale: 1.1, depth: 14 })] }),
        ];
      })(),
    ] },
  ],
};
