'use client';

import { useState, useEffect } from 'react';

// Tipe data untuk ulasan
interface Review {
  date: string;
  text: string;
  sentiment: 'positive' | 'negative';
  rating: string;
}

const ReviewExploration: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [filteredReviews, setFilteredReviews] = useState<Review[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [reviewsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [sentimentFilters, setSentimentFilters] = useState({
    positive: true,
    negative: true
  });

  // Data contoh (dalam aplikasi nyata, data ini akan diambil dari database)
  const sampleReviews: Review[] = 
  [
  {
    "date": "2025-07-05 02:29:46",
    "text": "Aplikas PLN Mobile memudahkan urusan kelistrikan no ribet ribet Silahkan di coba bisa bayar listrik, beli token, dan mudah digunakan ya walaupun kaya mau pinjol aja pas gunakan tambah daya. begitu mudah!",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-04 17:47:50",
    "text": "Alhamdulillah cukup sangat membantu selama adanya aplikasi ini.Dalam proses penanganan gangguan listri PLN.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 14:05:15",
    "text": "aplikasi eror mulu..jaringan tidak stabil...pdahal buka vidio youtube resolusi 1080p lancar jaya...aneh",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-04 13:29:34",
    "text": "transaksi sangat cepat cuma kalau boleh saran harga token nya harus nya jauh lebih murah karna kita kan beli langsung di vendor pln",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-07-04 13:10:51",
    "text": "aplikasi yg sangat user friendly. mudah digunakan dan sangat mudah diaplikasikan. penanganan gangguan cepat",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 13:10:46",
    "text": "aplikasi yang sangat rekomendasi, karna aplikasi ini sangat mempermudahkan untuk melapor gangguan agar listrik dirumah tetap menyala, dan banyak promo nya",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 12:43:26",
    "text": "Aplikasi sangat membantu dan sangat mempermudah bagi Pelanggan PLN. Baik Layanan PB/PD, maupun Layanan Keluhan dan Gangguan. Serta respon dan pelayanan yang cepat, dan tentu nya sangat memuaskan. topp",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 12:23:45",
    "text": "Fitur aplikasinya mudah digunakan & daftarnya juga mudah banget. Banyak informasi mengenai layanan selain listrik juga, bahkan info event dari PLN juga ada. Lengkap banget aplikasinya & lancar juga pas digunakan.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 11:59:43",
    "text": "Aplikasi PLN Mobile mudah dan praktis dan sangat membantu dibidang kelistrikan,,the best pokoknya..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 11:51:42",
    "text": "Pln mobile the Best of the Best,dgn aplikasi pln mobile semua masalah jadi cepat dan mudah di atasi dan di selesaikan.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 11:51:09",
    "text": "Sangat bisa di andalkan untuk masalah kelistrikan,,fitur2 nya gk ribet,,mudah di pahami,respon cepat bila ada laporan gangguan Listrik,pelayanannya memuaskan,aplikasinya memang yg terbaik,tidak ada duanya..mantap.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 11:01:18",
    "text": "aplikasinya sangat bermanfaat untuk saya yang gamau ribet, tinggal buka aplikasi udah bisa top up pembayaran listrik, dll dari rumah. Pelayanannya juga sangat cepat sehingga tidak memakan waktu yang lama, terus untuk fiturnya sangat mudah dipahami buat pemula. ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 10:06:21",
    "text": "aplikasinya menunya sangat lengkap fitur naik daya pasang baru dan bayar tagihan listrik, kita kapanpun bisa mengajukannya",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 09:56:59",
    "text": "Mudah banget bertransaksi dan membuat pengaduan dari pln mobile. Langsung dapat respon dari PLN. Apalagi ada menu chat sama customer servicenya. Urusan listrik download aja PLN Mobile .. Terimakasih...PLN Terbaik..﫰",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 09:05:17",
    "text": "aplikasinya sangat membantu,jadi lebih mudah untuk cek tagihan,beli token,dan pantau pemakaian listrik,fitur fiturnya juga lengkap",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 08:54:07",
    "text": "PLN MOBILE aplikasi bagus cepat dan mudah di akses dengan satu genggaman handphone, fitur pembayaran nya lengkap , Dll. terimakasih PLN :)",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 08:48:17",
    "text": "pelayanannya sangat baik, responnya cepat, penangananya sangat akurat, serta petugasnya sangat ramah2 dan cepat tanggap, terimakasih petugas PLN selalu siaga untuk membantu aduan masyarakat",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 08:03:53",
    "text": "Berkat PLN Mobile, bertransaksi listrik bisa dimana saja dan kapan saja, serta menu nya juga mudah di pahami, terbaekk!!!!!!",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 07:50:04",
    "text": "sangat memudahkan sekali dan melalui aplikasi PLN mobile ini sangat murah biaya adm nya untuk beli token, mudah cara bayarnya.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-07-04 07:42:47",
    "text": "saya menggunakan aplikasi ini untuk bayar tagihan bulanan, dan lapor gangguan, semuanya di Proses dengan sangat mudah tanpa harus datang ke kantor, tampilan menunya simpel",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 07:09:59",
    "text": "Layanan semakin mudah, untuk pengaduan ganggguan via aplikasi responnya cepat dan bisa dipantau tindakannya, bisa untuk monitor history pembayaran listrik juga, akses layanan bisa dari mana saja kapan saja",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-04 06:35:57",
    "text": "pln mobile sangat mantap. di saat kami mengalami kendala dengan listtik. pln mobile adalah solusinya.tetap semgangat kedepannya.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 06:12:49",
    "text": "aplikasinya sangat bagus tapi petugas di lapangan merupakan satu kesatuan pelayanan PLN. Pasang Baru saya proses permohonan sampai transaksinya cepat tapi realisasi pemasangannya sudah 3 minggu belum juga ada. Pada status AP2T ketidaksiapan disisi pelanggan. Padahal Instalasi milik pelanggan sudah siap dan SLO sudah ada. Harusnya pada status AP2T 'KETIDAKSIAPAN DI SISI PLN' karena setelah dikonfirmasi petugas PLN setempat mengatakan KWH prabayar belum ada. laporan live chat sudah 3 kali tapi nol",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-07-04 05:41:48",
    "text": "Aplikasi terbaik untuk kelistrikan,bisa bayar listrik, lapor gangguan, perubahan daya dll, hanya dalam satu Aplikasi",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-04 05:05:06",
    "text": "aplikasi terbaik dan membantu kami sekali ketika ada masalah dan kendala listrik buat laporan dan pengajuan pasti cepat respon",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 04:56:27",
    "text": "pln mobile sangat bagus dan kami terbantu dgn aplikasi ini karena bisa lapor gangguan,isi pulsa listrik dan pasang meter baru di rumah dan cepat pelayanan nya",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 04:48:27",
    "text": "dengan aplikasi ini sya merasa sangat terbantu.dengan fitur semakin keren.pengaduan juga fast respon.dan bisa swacAm meter sendri.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 04:23:58",
    "text": "Suka banget sama fitur notifikasi tagihan bulanan, jadi nggak pernah telat bayar lagi. Terima kasih PLN!",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 04:16:23",
    "text": "fitur lengkap, beli token pun mudah dan aman tidak perlu repot keluar rumah. juga mudah penggunaannya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 04:04:20",
    "text": "Fitur simulasi biaya sangat bermanfaat , apalagi fitur token dan pembayarannya...mempermudah untuk beli token. Mantap pokoknya terima kasih PLN terbaik oke",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 04:03:11",
    "text": "aplikasi memudahkan dan membantu sekali ketika ada masalah dan kendala listrik di rumah dan cepat respon ketika ada pengajuan masalah listrik",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 03:52:48",
    "text": "Mau pasang baru, tambah daya, isi pulsa, punya keluhan tentang kelistrikan ga perlu ke kantor lagi, sambil rebahan cuman dengan aplikasi PLN mobile semua menjadi mudah dan simpel, dan juga banyak tawaran promo menarik ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 03:52:34",
    "text": "Aplikasi nya sangat membantu sekali, banyak fitur yang ada seperti info pemadaman, tagihan, pasang baru, migrasi, tambah daya dan bisa pengaduan listrik padam jugaa...PLN MOBILE sangat membantu juga karena menghemat waktu bisa tau info seputar mengenai PLN ,",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 03:50:05",
    "text": "Kereennn! Aplikasi sangat memberikan kemudahan dalam melakukan berbagai transaksi, pengaduan gangguan, bahkan pengajuan perubahan daya. Fiturnya lengkap, mantap!",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 03:41:29",
    "text": "sangat membantu adanya aplikasi PLN Mobile, mak.mak nggak repot harus keluar rumah bayar rekening listrik, keluhan mati lampu dan lainnya, tinggal klik aplikasinya semua tersedia. so what Mak rempong juga terbantu...sukses PLN dengan aplikasinya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 03:27:41",
    "text": "Aplikasi yang sangat bermanfaat, sangat Recommended sekali biar ngurusin masalah kelistrikan gak pakai ribet. Kalau ada kendala pengaduan lewat aplikasi juga sangat fast response. Service pelanggannya maksimal. Aplikasi membatu, saat adanya gangguan listrik bisa langsung tracking dan cepat penanganan,juga informasi terbaru terkait pemadaman listrik, migrasi, tambah daya,tagihan pasang baru dsb. Tingkatkan terus aplikasinya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 03:10:04",
    "text": "Alhamdulillah Pelayanan cepat dan langsung teratasi. Terimakasih. Saat ini lampu mati sdh 3 hari, saya buka PLN mobile tidak bisa di buka karena perangkat HP tidak di dukung.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 03:08:05",
    "text": "terimakasih telah menyediakan aplikasi pengaduan.,aplikasihnya sangat bagus.,buat pengaduan kami.pln semakin jayah.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 02:48:12",
    "text": "Dengan adanya aplikasi pln mobile sangat membantu saat membutuhkan pelayanan pln. semoga selalu diupdate sesuai perkembangan kebutuhan pelanggan. Tks",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 02:24:44",
    "text": "aplikasi pln mobile sangat membantu sekali dengan fitur fitur yang semakin lengkap semua menjadi mudah dan nyaman",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 02:18:49",
    "text": "Aplikasi PLN Mobile Sangat membantu, banyak fitur seperti pembayaran,pengaduan,pasang baru,tambah daya dsb. jadi lebih mudah dengan PLN MOBILE,pelayanan yang cepat dan petugas nya yang Ramah-ramah...Terbaik, Semoga sukses selalu..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 02:13:43",
    "text": "Aplikasi PLN Mobile sangat membantu saya dalam mengelola kebutuhan listrik di rumah. Mulai dari beli token, bayar tagihan bulanan, sampai lapor gangguan – semua bisa dilakukan langsung dari HP. Tampilan aplikasinya juga user-friendly, dan respon dari tim PLN cukup cepat. Fitur cek pemakaian listrik dan estimasi tagihan juga sangat berguna untuk mengatur anggaran bulanan. Semoga ke depannya makin ditingkatkan lagi!",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 02:11:50",
    "text": "fitur nya lengkap sekali, ada fitur spklu yang memudahkan kita sebagai pengguna EV untuk tau lokasi",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 02:01:19",
    "text": "adanya PLN mobile sangat membantu sekali .. bayar listrik tiap bulan gak perlu ngantri lagi di loket, tinggal klik-klik transfer, beres deh ... kalo ada ganguan udah gak panik lagi,, tinggal foto cekrek... kirimm... petugas datang beres dehh ,,, 殺殺 Makin Jaya dan canggih ya PLN ,,,",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 02:01:17",
    "text": "pln mobile sanget luar biasa dan sanget membantu masyarakat banyak, karna aplikasi ini bisa mengajukan permohonan pasang baru, tambah daya dan skaligus pengaduan.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 01:52:03",
    "text": "aplikasi sangat mudah dan membantu sekali ketika kami melakukan pengajuan dan pengaduam kendala listrik du rumah",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 01:42:50",
    "text": "Aplikasi ini sangat membantu dalam hal bertransaksi, aduan gangguan pelanggan, serta fitur2 yg aplikatif lainnya yg sangat bermanfaat tentunya bagi penggunanya. mantaapppp",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 01:39:33",
    "text": "Aplikasi PLN Mobile sangat membantu! Cek tagihan, beli token, dan lapor gangguan jadi lebih cepat dan mudah. Fitur-fiturnya lengkap dan responsnya cepat. Terima kasih PLN",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 01:35:16",
    "text": "laporan gangguan listrik bisa lebih cepat dan cepat juga penanganannya, untuk pembayaran kelistrikan bisa lebih gampang dilakukan dikarenakan bisa di cek dan langsung bayar via aplikasi",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-07-04 01:20:05",
    "text": "Update terbaru memberikan peforma aplikasi yang maksimal, bug yang terjadi sudah teratasi semua, mantap, Jaya selalu PLN.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 01:19:33",
    "text": "Aplikasi PLN Mobile yg sangat membantu jadi tidak perlu kekanor PLN , banyak fitur yg sangat berguna seperti pemberitahuan pemadaman, bisa cek serta bayar tagihan, bisa pengajuan pasang baru migrasi atau pun tambah daya yg mudah cepat dan praktis",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-04 01:19:06",
    "text": ". super sekali sangat bermanfaat bagi manusia yang mempunyai gangguan listrik ,banyak informasi terbaru, lengkap juga,pelayan nya yang memuaskan",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-04 00:14:07",
    "text": "semua makin mudah bersama pln mobile,bisa beli pulsa di sini,bisa proses tambah saya,pemasangan sementara..terbaik",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-03 23:48:17",
    "text": "sdh lama selama hampir 1.5 ato hampir 2 thn pake baik' aja ,,mmcb utk bersabar selqma hampir 4 bln sampe skrg apk nya malah ga jelas ga bs masuk akun sndr,,sdh ganti perangkat yg baru pun ttp ga bisq ini maunya gimana ,,kalo mmg msh maintenance kn0 sgr sgt lama sampe 5 bulanan ga bs dipake ga bs liat pemakaian dan ga bisa cek mandiri",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-03 23:34:50",
    "text": "Update terbaru Sudah cukup bagus,karena mempermudah untuk pencatatan meter mandiri untuk menghindari kesalahan petugas pembaca meter,beli pulsa ketengan seharga 5rb juga bisa,lapor gangguan listrik,proses pasang baru dan perubahan daya tanpa harus datang ke kantor pln agar terhindar dari calo , Dan banyakin lagi promonya,terima kasih, pln terbaik ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 16:13:35",
    "text": "trimksih pln mobile sangat membantu sekali, proses pelayanan cepat, banyak promo dan vocer smoga kedepanya tmbah lbih banyak progam lg, mantap..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 14:41:43",
    "text": "aplikasinya banyak Promo. pilihan pembayaran juga banyak. Laporan gangguan gak perlu datang ke kantor PLN lagi dan cepat ditangani petugas. Terimakasih PLN",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-03 14:20:24",
    "text": "udh lm bgt pake aplikasi pln mobile tuk cek tagihan listrik drmh gk prnh trouble eeh gliran skrg mau buka gk bs,aplikasi tdk mendukung,pdhl sy gk prnh nge root hp dsb nya knp tb\"\" bgtu,,trs hrs gmn dong min biar bs gunain aplikasi pln mobile nya lg",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-07-03 13:27:42",
    "text": "\"\"Terima kasih PLN Mudah..cepat,,dan sangat membantu... terutama dalam laporan gangguan kelistrikan...juga bisa mudah akses info2 terbaru mengenai pruduk2 PLN.. Makasih PLN.. ☺",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-03 12:48:30",
    "text": "aplikasi tidak bisa di buka... padahal sudah lama pakai di satu hp..\"\"perangkat terdeteksi root , opsi pengembang etc\"\"",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-07-03 12:10:36",
    "text": "aplikasi sampah, di aplikasi gk ada tagihan listrik. pas cek di tempat lain udah ada tagihannya, untung aku crosscheck ke aplikasi lain.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-03 11:15:32",
    "text": "Dengan PLN MOBILE bisa mencari letak SPKLU terdekat dalam aplikasi. Pengisian cepat bisa menggunakan layanan fast Charging. Untuk versi terbaru PLN MOBILE menambahkan feature REC, sebagai bentuk kepedulian terhadap energi baru terbarukan/energi hijau.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-07-03 10:29:43",
    "text": "aplikasi yg sangat bermanfaat terimakasih saat ada keluhan listri trus sy lapor lewat aplikasi ini sangat cepat di respon oleh petugasnya pasang baru dlll terimakasih pln mobile",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 10:26:02",
    "text": "berkat ada nya aplikasi ini saya bisa mudah melakukan transaksi pembelian pulsa token dan membuat pengaduan aplikasi ini sangat bermanfaat sekali",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-07-03 10:20:47",
    "text": "APK ini sangat membantu dan mempermudah untuk pelayanan kelistrikan. Fitur yang di berikan juga sangat mudah di pahami, Top bangetlah.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 09:35:39",
    "text": "Saya sudah menggunakan aplikasi ini selama beberapa bulan dan sangat puas. Kinerja aplikasi sangat cepat dan responsif, tidak pernah mengalami lag. Fitur notifikasi juga sangat berguna",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 09:21:08",
    "text": "Bagus,sangat membantu dan mempermudah dlm urusan kelistrikan kalo bisa layanan pengaduan gangguan lebih ditingkatkan lagi dan lagi biar tambah lebih baik dan bagus lagi ya nggih suksma",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 09:01:47",
    "text": "Aplikasi yang sudah saya percayai sejak dulu, semua fitur yg di sediakan sangat bagus dan mudah untuk digunakan seperti pembayaran tagihan listrik, pembelian token",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-03 08:44:53",
    "text": "aplikasi in sangat membantu, mempermudah pembayaran tagihan listrik, mempermudah pengaduan pelanggan tentang listrik, mempermudah permintaan perubahan daya, dan mempermudah pemasangan listrik",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 08:03:29",
    "text": "Saya sangat mengapresiasi kehadiran aplikasi PLN Mobile. Sejak menggunakannya, saya tidak lagi mengalami kesulitan dalam membayar tagihan listrik. Prosesnya cepat, praktis, dan efisien. Semoga PLN terus meningkatkan kualitas layanan digitalnya.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 07:19:14",
    "text": "aplikasi yang sangat bermanfaat rekomendasi sekali untuk informasi2 soal kelistrikan dan gangguan kelistrikan..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 05:41:10",
    "text": "Aplikasi ini sangat memudahkan saya untuk transaksi seperti beli pulsa,dan isi pulsa sangat bagus aplikasi ini memudahkan masyarakat tidak perlu jauh jauh cukup download aplikasi ini menyala pln",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-03 05:38:58",
    "text": "Sangat membantu dalam pembelian token serta sangat membantu untuk pengaduan permasalahan listrik atau meter saya atau tetangga saya yang bermasalah listrik atau meter dari live chat CS. Dan prosesnya sangat cepat karena teknisi cabang yang malas malasan mau tidak mau harus respon karena pengajuan laporan dari PLN pusat wkwk. Pokoknya sangat menbantu CS nya juga sangat cepat menanggapi dan ramah di live chat. Terimakasih",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-03 05:31:55",
    "text": "aplikasi sangat informatif dan fleksibel, fitur terbarunya sangat bermanfaat",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 04:35:07",
    "text": "aplikasi nya bagus sangat berguna untuk kalangan kita yg gamau ribet kemana², karena tinggal buka aja aplikasi PLN mobile dan udh tersedia semuanya. Bisa cek tagihan, beli token, sama lapor gangguan listrik jadi lebih gampang. Tampilannya juga simple dan mudah dipahami. Pokoknya praktis banget buat urusan listrik. ⭐⭐⭐⭐⭐",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-03 04:34:32",
    "text": "aplikasi PLN mobile bisa cek tagihan listrik diawal bulan juga bisa langsung melakukan pembayaranya juga, wih mantap..tanpa perlu repot jauh ke tempat pembayaran listriknya dong, kreen..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 03:41:47",
    "text": "Aplikasi PLN Mobile sangat bermanfaat sekali, aplikasi ini sangat membantu kelistrikan, pelayanan cepat petugas ramah, mudah digunanakn dan banyak fiturnya juga seperti pembayaran,pengaduan dan tambah daya, semoga semakin sukses.....",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 03:40:05",
    "text": "tiba aplikasi tidak bisa dibuka, error perangkat tidak didukung, dibilang perangkat saya diroot atau dimodifikasi, di modif dari mana, temperglass retak aja gak saya ganti",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-07-03 03:33:28",
    "text": "Aplikasi PLn mobile sangat membantu,Mulai dari cek tagihan,beli token sampai laporan gangguan.Bisa langsung pakai HP gak usah ke Kantor PLN terdekat.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 03:22:43",
    "text": "Aplikasi yang sangat bermanfaat,hanya dalam 1 aplikasi kita bisa melakukan permohonan pemasangan baru,penambahan daya,pengaduan listrik mati dll dan kita tidak perlu datang ke kantor cukup melalui aplikasi PLN mobile",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 03:10:49",
    "text": "PLN Mobile adalah aplikasi dari PLN yang bikin urusan listrik jadi lebih mudah. Lewat aplikasi ini, kamu bisa beli token, bayar tagihan, lapor kalau ada gangguan, sampai urus pasang baru—all dari HP kamu. Praktis banget, nggak perlu antre atau repot datang ke kantor PLN.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 03:10:27",
    "text": "Tampilan interface nya mudah di pahami, dan fitur yang di sediakan sangat lengkap, dan bermanfaat",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-03 03:08:07",
    "text": "Aplikasi PLN Mobile sangat membantu dan terus berkembang ke arah yang lebih baik. Fitur pelaporan gangguan, pembelian token, cek tagihan, dan pengajuan layanan sangat praktis dan efisien. Tampilan user-friendly, respons cepat, dan informasi tagihan yang transparan membuat saya merasa lebih mudah mengelola kebutuhan listrik rumah. Semoga ke depan aplikasi ini terus ditingkatkan, baik dari segi kecepatan maupun inovasi fitur. Terima kasih PLN!",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 03:00:36",
    "text": "Aplikasinya mudah digunakan, simple, Tampilannya menarik, Fitur Lengkap, cara transaksi mudah, sangat membantu",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 02:34:22",
    "text": "Yang bermanfaat untuk dizaman sekarang, mudah di akses, dan bisa digunakan kapan saja dan dimana saja. Sangat mendukung dan aplikasi sangat bagus ,memudahkan kita dalam pengurusan listrik, memudahkan untuk kegiatan sehari hari dalam menggunakan listrik, Mudah-mudahan., memang setiap pemakaian PLN Mobile,bisa melancarkan rutinitas kita seputar keluhan dan masalah seputar kelistrikan, dan satu lagi aplikasi yang trending sekali,,,,,, Terima kasih ⚡",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-03 02:34:04",
    "text": "Aplikasi yg Sangat Bagus & Bermanfaat, Bisa Untuk Pasang Baru, Tambah Daya & Bisa Untuk Bayar Listrik & Informasi Terupdate. ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 02:33:06",
    "text": "Aplikasi PLN Mobile ini emang keren banget, bro! Udah nggak perlu repot-repot lagi buat bayar tagihan listrik atau beli token. kita bisa mantau kapan token kita mau abis. ada Riwayat juga penggunaan listrik bulan lalu untuk yang paskabayar. bikin pengaduan mudah ga perlu telepon telepon lagi. pokoknya Semuanya jadi lebih mudah dan cepat, deh!",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-03 02:08:40",
    "text": "aplikasi yang sangat di rekomendasikan. pembelian pulsa listrik juga dinpermudah. gangguan lebih cepat teratasi",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 02:05:34",
    "text": "saya sudah pakai 2 tahun lebih, membantu sekali, lah ini knapa mendadak ga bs masuk. kalau alasannya keamanan dll, kenapa tidak memilih opsi yg tidak merugikan pelanggan? ada banyak opsi yg lebih baik dari opsi yg anda terapkan sekarang dalam aplikasi ini",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-07-03 02:03:37",
    "text": "oh luar biasa tksh PLN yg telah mengeluarkan aplikasi PLN mobile sehingga kami dgn mdh mengakses informasi tentang pasang baru laporan gangguan dan pembayaran rekening listrik.. sehingga kami ga usah repot-repot datang ke kantor PLN..cukup klik cari dipln mobile.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 01:57:44",
    "text": "aplikasi sangat membantu dan memper mudah...Bisa beli pulsa langsung lewat aplikasi dan bisa cek history sangat membantu sekali",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 01:52:47",
    "text": "Fitur lengkap dan mudah digunakan. Beli token jadi cepat tanpa ribet.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-03 01:50:45",
    "text": "Pelayanan bagus,cepat dan memuaskan..tingkatkan!!!. terus tingkatkan...!! semoga semakin kedepan semakin bagus",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 01:27:34",
    "text": "terimakasih telah menyediakan aplikasi pengaduan.,aplikasinya sangat bagus dan akurat buat pengaduan kami.,PLN semakin jayah",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-03 01:23:36",
    "text": "gimana ini sudah uninstal, instal clear chace , ga bisa masuk katanya \"\"prangkat anda dalam kondisi tidak didukung (root, emulator , atau mode pengembang) gunakan perangkat asli atau non modifikasi \"\"",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-07-03 01:23:28",
    "text": "aplikasi yang sangat membantu ttg permasalahan listrik respon cepat ,bisa jg buat catat meter sendiri, apk dlm satu genggaman permasalahan selesai",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-07-03 01:20:48",
    "text": "Aplikasi Sangat bagus, Semua kendala dan solusinya bisa teratasi oleh aplikasi PLN Mobile,. Mau beli token, mau lapor gangguan listrik, dan lain-lain, semuanya ada di aplikasi PLN Mobile",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-03 01:19:51",
    "text": "pln mobile mudah digunakan, laporan gangguan tanpa harus ke kantor langsung, sigap dan cepat penanganan",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-03 01:17:57",
    "text": "Aplikasi sangat bagus...banyak sekali fitur-fitur yang membantu kita, contohnya pengaduan,kita bisa laporkan masalah listrik di rumah kita lewat pengaduan..dan responnya cepat...sukses selalu PLN Mobile...",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-03 01:03:13",
    "text": "mudah dan nyaman pakai aplikasi PLN mobile.. semua transaksi kelistrikan jadi semakin mudah dan gampang,, kaya trus PLN mobile.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 23:53:38",
    "text": "aplikasinya sangat membantu dalam pembelian token dan tagihan listrik, terlebih dengan adanya gangguan listrik paling cepat di respon, terimakasih untuk PLN dan semoga lebih baik lagi kedepannya.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 23:07:08",
    "text": "perangkat saya terdeteksi tidak didukung dan dianggap bukan perangkat asli (root, dsb) saya tidak bisa buka aplikasi, padahal ini adalah perangkat asli saya tanpa adanya tambahan dari luar mohon benahi kendala ini trims",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-07-02 23:06:06",
    "text": "Pengajuan pasang baru dan tambah daya sangat mudah banget lewat PLN mobile, respon cepat dan sangat memangkas birokrasi.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 23:05:05",
    "text": "aplikasi yg mempermudah masyarakat ,saat meter bermasalah , bingung mau hubungin siapa ,di aplikasi Pln Mobile solusinya fitur pengaduan ini membantu 24jam ,petugasnyapun gercep saat ada gangguan kelistrikan,kereen sih ini....",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-02 17:04:14",
    "text": "sekarang buka aplikasi tidak bisa dibuka,ada keterangan perangkat anda tidak terdeteksi dlm kondisi tidak di dukung(root,emulator,atau mode pengembang).knp ya ?",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-02 16:27:45",
    "text": "Bagus.lebih mudah dalam melayani pelanggan. Update terbaru,aplikasi tidak bisa dibuka.dengan catatan \"\"perangkat tidak didukung\"\".entah software baru hpnya yang tidak support atau aplikasinya yang perlu diperbaharui lagi.mohon perbaikannya.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 15:36:50",
    "text": "Wahhh aplikasinya bagus sekali, sangat simpel untuk transaksi dan bisa melakukan pengaduan tentang masalah kelistrikan﫰.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 14:48:50",
    "text": "aplikasi aneh, hp ga di apa apain malah muncul peringatan dan aplikasi ga bisa di pake... uninstall aja lah...",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-07-02 14:39:43",
    "text": "dengan PLN mobile kita bisa melaporkan dengan segera bila ada permasalahan dengan listrik kita, selain itu kita juga bisa mengetahui tagihan listrik tiap bulan dan juga bisa mengetahui token yang kita beli bila struknya hilang. pokoknya PLN mobile is the best ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 13:43:40",
    "text": "Aplikasi ini sangat bermanfaat karena sangat mempermudah baik. pembayaran tagihan listrik,juga mempermudah pengaduan gangguan listrik juga mempermudah permintaan perubahan tarif dan permintaan pasang baru listrik",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 13:02:30",
    "text": "Aplikasinya sangat membantu! Sekarang jadi lebih mudah untuk cek tagihan, beli token, dan pantau pemakaian listrik. Fitur-fiturnya lengkap dan user-friendly. Pelayanan juga cepat kalau ada gangguan. Terima kasih PLN Mobile, makin praktis!",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 12:50:39",
    "text": "apk kok pembohong katanya ada reward hadiah langsung tapi pas di tukarkan sama poinya hadiah ga tersedia gimana sih kalo emang ga bisa kasih hadiah mah jangan PHP 﫣﫣",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-07-02 12:20:32",
    "text": "hp saya vivo y20 biasanya apk berjalan lancar, saat ini log out perangkat Anda terdeteksi tidak didukung perangkat asli atau non modifikasi, tulisannya kenapa ya",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-07-02 11:58:55",
    "text": "Saya sangat terbantu dengan hadirnya aplikasi Mobile PLN karena memberikan kemudahan dalam mengelola kebutuhan listrik sehari-hari. Tampilan antarmuka aplikasinya cukup sederhana dan mudah dipahami, bahkan bagi pengguna yang baru pertama kali menggunakannya.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 11:09:17",
    "text": "Apk yang sangat membantu dalam menanggapi layanan kelistrikan, serta tools yang beragam untuk mempermudah akses kelistrikan bravo PLN.....",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 10:23:40",
    "text": "kok di hp saya tidak bisa buka lagi aplikasi ini stelah saya update ya, keterangannya perangkat tidak mendukung. padahal saya baru beli token tpi sya belum copy no tokennya pas masuk steleah update keterngannya perangkat tidak mendukung. toloang arhannya untuk mendpatkan no token yg sudah sya beli. terimakasih",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-07-02 10:21:57",
    "text": "apk ini sanggat lah bermanfaat, recommended banget buat ngatasin masalah listrik ,bisa cek pemakaian listrik bulanan jadi bisa hemat dan tampilannya simpel dan muda dimengerti",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 09:33:30",
    "text": "aplikasi sangat bagus bagus dan mempermudah dalam pembelian token, pengaduan, dan download detail tagihan listrik, apalagi kemarin info terkait promo sangat update, jadi bisa tau lebih cepat dan melakukan proses tambah daya saat promo berlangsung.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 09:22:03",
    "text": "aplikasi mudah digunakan, poinnya bisa ditukar barang dan undian.. Laporan gangguan gak perlu jauh jauh ke kantor.. Terbaiklah..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 08:43:51",
    "text": "Aplikasi yang sangat berguna praktis memberi banyak kemudahan dan hemat waktu sangat membantu masala kelistrikan.mantapp surantap....",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 08:25:38",
    "text": "Alhamdulillah kalau lapor via PLN mobile selalu ada respon dan cepat ditangani, saya bayar listrik tiap bulan pun aman tanpa kendala. top deh. semoga semakin baik ke depannya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 08:24:25",
    "text": "Aplikasi PLN Mobile sangat membantu! Mulai dari cek tagihan, beli token listrik, hingga lapor gangguan jadi lebih cepat, mudah dan nyaman. Tampilannya juga user-friendly. Terima kasih PLN❤️",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 07:56:36",
    "text": "PLN Mobile sangat mempermudah kita untuk membeli token listrik,mempermudah pelaporan pengaduan,bisa mengecek tarif tambah daya dan pasang baru..Pokoknya PLN Mobile The Best",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 07:13:02",
    "text": "pln mobile memudahkan sy dalam proses perubahan daya dan ganti meter. lapor gangguan juga jadi lebih mudah.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 06:53:04",
    "text": "aplikasi pln sangat mudah di gunakan banyak menu lainnya semoga berguna bagi kami terimaksih buat petugas yg telah memberikan penjelasan kepada kami sukses terus ya",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 06:48:07",
    "text": "aplikasinya tidak bisa dibuka dan muncul tulisan perangkat tidak didukung, saya sudah coba dibeberapa perangkat lainnya, hasilnya tetap sama, tidak bisa.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-02 06:31:47",
    "text": "aplikasi nya sangat membantu sekali ketika ada kendala atau masalah, dan langsung di tanggapi. Terima kasih PLN..",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 06:04:38",
    "text": "Aplikasi ini sangat membantu sekali, karena dengan adanya pln mobile ini segala kendala listrik yg ada di rumah kita jadi sangat mudah kita adukan disini, dengan respon yang sangat cepat dan tepat .",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 05:59:25",
    "text": "Saya sangat puas dengan aplikasi PLN Mobile! Fitur-fitur yang disediakan sangat lengkap dan mudah digunakan. Saya dapat memantau penggunaan listrik dan melakukan pembayaran dengan mudah",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 05:53:21",
    "text": "Aplikasi PLN Mobile sangat membantu! Mudah digunakan dan fitur-fiturnya lengkap. Saya dapat memantau penggunaan listrik dan melakukan pembayaran dengan mudah.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 05:09:18",
    "text": "sudah lama pakai tapi tiba\"\" tidak bisa d buka (perangkat anda terdeteksi tidak mendukung), terus solusinya gmn? apakah harus ganti hp dulu..",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-07-02 04:31:35",
    "text": "Aplikasi yg sangat bermanfaat,selain bisa tanya apapun trkait masalah kelistrikan yang saya sendiri masih awam,saya juga bisa ikut undian, mudah2an bisa menang undiannya.朗",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 04:28:14",
    "text": "Nahh... ini dia aplikasi keren banyak fiturnya, bayar tagihan listrik/beli token jdi lebih mudah. Laporan gangguan kelistrikan jdi lebih cepat ditangani. terimakasih PLN",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 04:20:27",
    "text": "apk yg sangat membantu skli.. terutama tentang pengaduan.. respon baliknya cepat sehingga apa yg menjadi kendala listrik d rumah kita bisa d atasi dgn cepat..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 04:16:21",
    "text": "aplikasi ini sangat memudahkan saya dan sangat mudah digaunakan untuk bayar listrik juga untuk pln mobile terimakasih. semoga jaya terus",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 04:11:38",
    "text": "Sangat membantu, karena sekarang berkat aplikasi pln mobile pembelian token menjadi mudah, dan pengaduan tidak perlu lagi ke kantor nya",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 03:41:50",
    "text": "aplikasi sangat bermanfaat,sangat membantukan dalam urusan kelistrikan,dan lebih mudah untuk menbuat pengaduan,respon cepat",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 03:36:20",
    "text": "dengan adanya aplikasi pln mobile bisa membantu kita lebih mudah membayar tagihan listrik Dan bisa mengeluh tentang tegangan listrik yang bermasalah",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-07-02 03:25:07",
    "text": "Sangat membatu mengatasi masalah Listrik.Baik Tagihan,migrasi.pasang baru dll semua jadi mudah dan nyaman hanya dalam 1 genggam ❤️❤️❤️",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 03:19:19",
    "text": "Semenjak pakai aplikasi PLN mobile jadi lebih mudah untuk melakukan pembayaran & pembelian token Listrik, Tampilan nya modern dan fitur nya sangat mudah untuk pengguna nya. Pokonya Mantap ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 02:58:09",
    "text": "Aplikasi yang sangat membantu. Ternyata sangat mempermudah, terutama untuk yang sering bertransaksi. Untuk membeli kebutuhan token listrik, dan juga untuk pengaduan..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 02:50:35",
    "text": "Aplikasi yang sangat recomended. Bisa membantu untuk pembayaran maupun lainnya, terutama jïka adanya gangguar listrik kita bisa melakukan pengaduan ke aplikasi ini, dan langsung fast respon dan cepat penanganannya. Dan juga menginformasikan terbaru terkait adanya pemadama listrik, migrasi,tambah daya, tagihan pasang baru dsb﫡",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 02:43:36",
    "text": "Pln mobile baik dapat melakukan pembelian token dengan mudah dan melakukan tambah daya secara mudah tanpa harus pergi ke kantor serta bisa melakukan pemasangan pasang baru serta melaporkan gangguan dengan cepat",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 02:36:15",
    "text": "pelayanannya cepat, semua jadi mudah dengan adanya aplikasi ini. proses tambah daya juga mudah dan banyak promonya. pln mobile terbaik",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 02:35:55",
    "text": "mari memakai aplikasi PLN Mobile lebih mudah.PLN mobile sangat mudah dan aman lhoo.mari bayar reklis di Apl PLN Mobile cepat dan mudah. awal bulan kita bayar atau beli token listrik lewat PLN Mobile cepat dan mudah",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 02:27:55",
    "text": "Dengan adanyan aplikasi PLN mobile,sangat memudahkan pelanggan menginput gangguan tidak perlu menelpon atau sms karena dengan menginput gangguan di aplikasi maka gangguan langsung masuk kesistem area dan pusat..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 02:21:33",
    "text": "PLN mobile semakin maju,,Di mana pun, dan kapan pun bisa. Dengan aplikasi PLN Mobile, semua jadi mudah,,mantap. Biet berehterbaik..",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 02:14:27",
    "text": "aplikasi yang sangat bermanfaat, memudahkan dalam melakukan pembayaran listrik, banyak fitur-fitur yang sangat bermanfaat, semoga ke depannya aplikasi ini dapat memberikan pelayanan yang lebih baik lagi. Terimakasih",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 02:08:05",
    "text": "Aplikasinya sangat bagus, dan sangat memudahkan saya dalam membuat laporan, ga perlu ribet buat ke kantor PLN. Bikin laporan ataupun pengaduan cepat ditanggapi oleh PLN. Pokoknya bagus banget deh.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 02:04:23",
    "text": "pln mobile aplikasi yg berguna, bisa melakukan laporan gangguan, pasang baru dan perubahan daya. aplikasinya mudah digunakan.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 02:00:15",
    "text": "awalnya bagus aplikasi ini..tiba-tiba aplikasi ini menutup dgn alasan perangkat anda tidak didukung & terdeteksi root.. kocak atau gmn ya.. hp saya msh ori & tdk prnh saya buat aneh2..ngmong ja krn selalu saya komplain/pelaporan soal listrik padam & situ gak mau melayani soal komplainan saya !!!",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-02 01:56:22",
    "text": "menggunakan aplikasi PLN Mobile selama beberapa bulan dan saya sangat puas dengan kecepatan dan akurasi aplikasi ini. Pembayaran tagihan listrik saya selalu diproses dengan cepat dan akurat. Aplikasi ini juga memberikan notifikasi yang berguna untuk mengingatkan saya tentang tanggal jatuh tempo pembayaran. Saya sangat merekomendasikan aplikasi ini kepada teman-teman saya yang ingin membayar tagihan listrik dengan mudah dan cepat.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 01:44:52",
    "text": "aplikasi PLN mobile memberikan kemudahan bagi pelanggan dalam mengakses berbagai layanan kelistrikan secara digital. mulai dari pembelian token, pengecekan tagihan, hingga pelaporan gangguan, semuanya dapat dilakukan dengan cepat dan efisien. antarmuka aplikasi cukup intuitif dan user friendly. diharapkan ke depan performa aplikasi terus ditingkatkan demi kenyamanan pelanggan.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 01:44:31",
    "text": "Aplikasi pln mobile sangat membantu dalam proses pasang baru, tambah daya, Bayar listrik dan pembelian token,ada jg notifikasi jika ada pemadaman listrik,.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 01:44:12",
    "text": "Pelayanan yang Baik Saya sangat puas dengan pelayanan yang diberikan oleh aplikasi PLN Mobile! Jika saya memiliki pertanyaan atau masalah, saya dapat dengan mudah menghubungi customer service melalui aplikasi ini. Saya selalu mendapatkan jawaban yang cepat dan membantu dari customer service. Saya merasa bahwa aplikasi ini sangat peduli dengan kebutuhan pelanggan dan berusaha untuk memberikan pelayanan yang terbaik. Saya sangat merekomendasikan aplikasi ini kepada teman-teman saya yang ingin memi",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 01:41:10",
    "text": "setelah di-update malah nggak bisa dipakai, udah gitu dibilang hp root atau modifikasi lagi, lah cara ngeroot aja saya nggak ngerti gimana",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 01:36:15",
    "text": "Saya sangat suka dengan antarmuka aplikasi PLN Mobile yang ramah dan mudah digunakan. Saya dapat dengan mudah menemukan menu yang saya butuhkan dan melakukan pembayaran tagihan listrik saya dengan cepat. Aplikasi ini juga memiliki desain yang modern dan menarik, sehingga saya merasa nyaman menggunakan aplikasi ini. Saya sangat merekomendasikan aplikasi ini kepada teman-teman saya yang ingin memiliki pengalaman pembayaran tagihan listrik yang mudah dan nyaman.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 01:36:12",
    "text": "Aplikasi PLN Mobile memiliki fitur yang sangat lengkap! Saya dapat membayar tagihan listrik, memantau penggunaan listrik, dan bahkan mengajukan permohonan pasang baru atau perubahan daya. Aplikasi ini juga memberikan informasi yang berguna tentang tips penghematan energi dan promosi yang sedang berlangsung. Saya sangat puas dengan aplikasi ini dan saya merasa bahwa aplikasi ini sangat membantu saya dalam mengelola penggunaan listrik saya.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 01:34:00",
    "text": "aplikasi saya tidak bisa kebuka, muncul tulisan hp anda terdeteksi tidak mendukung aplikasi pln mobile ( root, emulator dll ) mohon pencerahannya, terimakasih",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-02 01:23:52",
    "text": "Aplikasinya sangat membantu sekali, memudahkan bagi kami yang ingin serba cepat. Respon petugasnya juga cepat tanggap kalau ada keluhan. Pokoknya sukses terus untuk PLN Mobile.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 01:16:20",
    "text": "koookk aplikasinya gak bisa di bukaaa??? ada tulisan \"\"Gunakan perangkat asli dan non-modifikasi untuk melanjutkan\"\" hadduuhhh mau bayar listrik iniii..",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-02 01:00:26",
    "text": "aplikasinya bagus namun sayang,pas pemasangan baru status SLO sama PIDI nya lama memprosesnya bikin jantung deg degan udah di bayar malah ga ada pergerakan di status aktivitas aktifnya,",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-07-02 00:58:56",
    "text": "1. Mudah dan Praktis Saya sangat puas dengan aplikasi PLN Mobile! Dengan aplikasi ini, saya dapat membayar tagihan listrik saya dengan mudah dan praktis. Saya tidak perlu lagi repot-repot pergi ke kantor PLN atau mencari tempat pembayaran lainnya. Aplikasi ini juga memberikan informasi yang lengkap tentang penggunaan listrik saya, sehingga saya dapat memantau dan mengontrol penggunaan listrik saya dengan lebih baik. 2. Cepat dan Akurat Saya telah menggunakan aplikasi PLN Mobile selama beberapa",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 00:42:29",
    "text": "Aplikasi ini sangat mudah dan membantu, apalagi di dukung dengan fitur fitur terbaru. salah satunya home service charging, tambah daya, dan lainnya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-02 00:13:24",
    "text": "punya saya tidak bisa di buka aplikasinya.  sangat di sayangkan padahal dulu sebelum di update juga masih bisa di buka di hp yang sama. jadi ribet kalau ada gangguan mau lapor nya",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-02 00:06:46",
    "text": "Aplikasi sangat mantap..banyak sekali fitur-fitur yang membantu kita ..contohnya seperti menu pengaduan.kita bisa membuat laporan terkait kendala listrik kita lewat menu pengaduan..respon sangat cepat..sukses selalu PLN Mobile.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-02 00:02:13",
    "text": "Aplikasi PLN Mobile ini sangat membantu! Sekarang bayar listrik dan cek tagihan jadi super gampang, semua dalam satu genggaman. Prosesnya cepat dan informatif. Top banget, 5 bintang!",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 23:59:32",
    "text": "Per 2 juli 2025 Aplikasi gak bisa dibuka. Tiba\"\" ada peringatan device yg dipakai, memakai mode pengembang/root. Padahal gak. Tolong diperbaiki",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-07-01 23:34:00",
    "text": "mau lapor gangguan. minta tambah daya beli token mau permohonan pasang baru tanpa ribet kekantor ayo pakai aplikasi ini. PLN mobile solusi terbaik",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-01 23:31:41",
    "text": "ulasan ku edit ah.. apk nggak bisa kebuka, katanya hp saya d root, padahal hp masih murni, mobile banking lancar² saja.. jd ilfill..",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 22:20:35",
    "text": "per hari ini apk pln mobile tidak bisa dibuka, keterangan hp karena emulator, dalam pengembang dll. apk tolol. hp ngga pernah diutak atik masa ada keterangan begtu. bosok!!!",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-01 21:55:28",
    "text": "Tampilan Modern,Fitur Mudah Digunakan,Layanan yg Mudah dan Cepat. Dan dapat memberikan informasi & notifikasi terkait kejadian padam disekitar lokasi maupun dirumah kita sendiri.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 21:45:07",
    "text": "tolong diperbaiki, sejak update aplikasi tidak bisa login.. alasan perangkat tidak didukung padahal hp saya normal..ntah ini bug sistem atau apa tolong developer segera diperbaiki karena untuk pembayaran listrik jadi terganggu",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-01 13:43:13",
    "text": "Sangat bermanfaat... semua informasi yang kita butuhkan ada dimenunya, bahkan simulasi biaya juga ada... sangat transparan, cepat dan tepat...",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 13:20:24",
    "text": "Aplikasinya sangat membantu pelanggan dan pastinya pihak PLN juga dapat meningkatkan pendapatan karena kemudahan bagi palanggan untuk membayar tagihan dan meminimalisir tunggakan, namun aplikasinya belum mengakomodir pembayaran dengan metode QRIS.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-01 12:46:03",
    "text": "aplikasi pln mobile sangat membantu dalam membayar tagihan listrik karna tidak ribet dan bila ada gangguan listrik tinggal lapor dan penanganan nya cepat",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 12:02:23",
    "text": "Aplikasi pln mobile merupakan yang sangat membantu sekali dalam perubahan daya pasangan baru penerangan ekstra serta melaporkan kaluhan",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 10:30:36",
    "text": "Aplikasi sangat bagus dan mempermudah dalam pembelian token, pengaduan, dan download detail tagihan listrik. Apalagi kemaren info terkait promo sangat update.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 10:00:14",
    "text": "aplikasi pln mobile sangat bagus, dapat digunakan 24 jam dan banyak fitur yg sangat membantu baik dari pelaporan gangguan maupun tagihan listrik ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 09:49:47",
    "text": "Aplikasi PLN Mobile sangat bermanfaat sekali...kita bisa melakukan pembelian token listrik di dalam aplikasi ini...dan masih banyak fitur-fitur yang dapat membantu kita untuk mengatasi semua hal tentang listrik...",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 09:47:11",
    "text": "aplikasi pln mobile tolong di perbaiki sistem dan sinyalnya agar lebih baik dan lancar dan baik sekali",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 09:46:47",
    "text": "Dengan layanan aplikasi pln mobile,masyarakat sangat terbantu.untuk informasi tentang kelistrikan,pasang baru tambah daya penerangan sementara pengaduan keluhan cukup klik dari hp.. nb : ketika sedang perbaikan syistem jangan terlalu lama.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 09:36:43",
    "text": "Aplikasi sangat bermanfaat,sangat membantu dlm urusan kelistrikan,dan lebih mudah untuk membuat pengaduan,respon cepat",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 09:09:29",
    "text": "Aplikasi ini banyak kelebihan nya : 1. Desain nya udah kekinian Nggak bikin pusing. Warna biru-putihnya soft, icon jelas, dan navigasi gampang. Cocok buat yang biasa pakai apps digital banking, e-wallet, atau e-commerce. 2. Top-up & Pembayaran Listrik jadi praktis Nggak perlu ribet keluar rumah. Tinggal klik, bayar via e-wallet/banking, selesai. 3. Fitur Lapor Gangguan Cepat Misalnya lampu tiba-tiba padam, tinggal klik “Lapor Gangguan”, otomatis sistem mendeteksi lokasi gangguan",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 08:46:30",
    "text": "PLN Mobile sangat membantul Dengan aplikasi ini, saya bisa membayar tagihan listrik dengan mudah, mengecek penggunaan listrik, dan bahkan melaporkan masalah dengan layanan. Antarmukanya sangat ramah pengguna dan aplikasinya sangat cepat. Tidak perlu lagi antri panjang atau ribet! Terima kasih PLN telah membuat hidup kami lebih mudah ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 08:28:22",
    "text": "aplikasi yg sangat mudah digunakan,fitur lengkap, dan sangat recommended bangat. urusan listrik dan pembayaran ga pakai ribet. cukup dari rumah saja.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 08:20:16",
    "text": "Aplikasi PLN Mobile sangat membantu! Sekarang saya bisa cek tagihan listrik, beli token, dan lapor gangguan langsung dari HP. Prosesnya cepat dan mudah. Tampilan juga user-friendly. Terima kasih PLN",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 08:04:12",
    "text": "aplikasi yang sangat user friendly, informatif dan fleksibel. sangat recommended sekali buat ngurusin masalah kelistrikan gak pakai ribet. mantap pokonya",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 07:44:54",
    "text": "Aplikasi yang sangat membantu, pembayaran tagihan listrik jadi semakin mudah dan metode pembayarannya juga relatif mudah karena ada banyak pilihannya. Sangat membantu bagi para kaum mageran dalam bertransaksi, sambil rebahan semua urusan beres",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 07:10:30",
    "text": "aplikasi pln mobile ini sangat memudahkan saya mengakses layanan kelestarian seperti bayar listrik atau mengadu ketika ada gangguan",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-01 07:01:48",
    "text": "Aplikasi PLN Mobile ini sangat membantu sekali! Semua layanan sekarang bisa diakses langsung dari HP. Prosesnya cepat, tampilan mudah dipahami, dan respons layanan juga semakin baik. Terima kasih PLN",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 06:44:21",
    "text": "baru kali ini saya buka aplikasi PLN mobile,,,ada pemberitahuan (perangngkat anda terdekeksi dlm kondisi tidak di dukung root...dan lain2)mohon penjelasanya,,sampai saat ini aplikasi tidak bisa di gunakan...???",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-07-01 06:05:11",
    "text": "aplikasi ini sangat membantu dan memper mudahkan saya ntuk membuat pngadua ataupun membeli pulsa token kwh terimaksih banyak aplikas nya sngat membantu dan sangat cepat respon sekali",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 06:04:04",
    "text": "Apl Sangat membantu.. Respon cepat, Bisa pasang baru,migrasi,perubahan daya dan lapor listrik padam. ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 05:33:50",
    "text": "Dengan pln mobile vitur terbaru semua dibuat mudah..bayar rekening listrik.pembelian token listrik..juga sestem pembelanjaan on line juga ada..dan fitur fitur yg selalu terbaru.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 04:38:15",
    "text": "aplikasinya ternyata banyak fiturnya,beli token,pengaduan,permohonan,tambah daya,bahkan belanja online pun bisa",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 04:36:32",
    "text": "haloo team PLN mobile mengapa tiba2 PLN mobile tdk bisa diakses di HP saya ya, harus gimana ini? muncul comment HP tdk asli, so root dll padahal masih sama seperti sebelumnya, tdk di otak-atik sama sekali.?? mhn bantuannya. terimakasih",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-07-01 04:13:05",
    "text": "sudah fungsiin dari lama banget ini aplikkasi lebih simpel dan enak buat bayar,, update kmrin tiba\"\" gk bisa di pakai alasan hp rooted,pdhl otak atik hp juga enggak,, mlh semakin menurun aplikasiny,sekelas BUMN",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-07-01 04:08:21",
    "text": "Sangat membantu.sekarang sudah tidak perlu repot2 datang ke kantor pln cuma buat urusan cek/bayar tagihan,laporan gangguan ataupun tambah daya.semua bisa lewat aplikasi ini.cepat & praktis",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 04:06:17",
    "text": "Apk ini sangat membantu bisa buat permohonan perubahan daya dengan cepat dan mudah terimakasih pln",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 03:45:54",
    "text": "Aplikasi PLN Mobile sangat membantu! Sekarang nggak perlu repot lagi buat beli token listrik atau bayar tagihan bulanan. Semua bisa langsung dari HP, cepat dan praktis. Tampilan aplikasinya juga gampang dipahami. Pernah lapor gangguan lewat aplikasi, responsnya juga cepat. Semoga PLN terus tingkatkan fitur dan stabilitas aplikasinya. Terima kasih PLN! ⚡",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 03:42:37",
    "text": "Semakin baik,mempermudah pelanggan dalam mengatasi masalah kelistrikan,semua layanan semakin lengkap ada listriQu dan Iconnet,,",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-07-01 03:22:09",
    "text": "Aplikasi sangat bagus, simple dan lengkap, semua produk pln dapat dilakukan lewat aplikasi ini. Dari Pasang baru, Tambah Daya, Migrasi, bayar listrik, beli token listrik dan laporan bila terjadi gangguan listrik. Mantap pokoknya ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 03:17:42",
    "text": "Aplikasi ini sangat mudah digunakan, informatif, dan fleksibel, sehingga sangat direkomendasikan untuk mempermudah urusan kelistrikan. Jika ada masalah, pengaduan melalui aplikasi ditanggapi dengan cepat dan pelayanan pelanggannya sangat memuaskan. Aplikasi ini juga sangat membantu saat terjadi gangguan listrik karena memungkinkan pengguna untuk langsung melacak dan mendapatkan penanganan secara cepat, serta memperoleh informasi terkini terkait pemadaman listrik, migrasi, penambahan daya, dll.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 03:16:34",
    "text": "apk pln mobile bisa daftar baru,naik daya, perubahan daya secara mudah dan praktis,pln mobile terbaik.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 03:03:01",
    "text": "Aplikasi ini sangat membantu kalau ada kendala masalah listrik,pengaduan lewat pln mobile langsung respon dengan cepat.fiturnya juga lengkap mulai beli token listrik,tagihan, tambah daya,pemasangan baru lewat aplikasi jadi lebih muda,Tingkatkan terus pelayanannya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 03:01:52",
    "text": "1. PLN Mobile sudah menjadi kebutuhan pelanggan, update terbarunya sudah memperbaiki fitur Payment, Marketplace, SPKLU, PV Rooftop, dsb. 2. PLN Mobile semakin Friendly, setiap bayar listrik dan pembelian token listrik mendapatkan kupon, ada perubahan fitur terbaru, semoga semakin lancar dan mudah, Aamiin. 3. Sangat memudahkan serta cepat tanggap ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 02:51:36",
    "text": "aplikasi pln mobile ini menyajikan semua layanan kelistrikan ,jadi lebih praktis banget tingal pilih layanan / kendala pak PLN udah dateng ke rumah gak perlu ribet\"\" kita yang ke kantor ,,,sipp jadi semakin mudah ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 02:25:18",
    "text": "Semenjak ada pln mobile saya dimudahkn untuk mendaftar pasang baru dan menaikan daya meteran dan tidak mudah dibodohi oleh oknum yg menawari dg harga tinggi TheBest aplikasi.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-07-01 01:54:52",
    "text": "Layanan yang friendly, lumayan cepat. Tidak dipungut biaya apa pun, begitu lapor 10-15 menit direspons oleh ulp setempat. Terimakasih.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 01:52:49",
    "text": "Aplikasi ini sangat direkomendasikan,karena aplikasi ini fiturnya sudh lengkap,aplgi fitur pengaduannya sangat berguna terimaksih pln",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 01:33:42",
    "text": "saya senang dengan adanyaa aplikasi ini karena sangat berguna sekali buat sayaa apalagi sekarang aplikasi ini sangat canggih sekali,jadi cocok buat para pengguna untuk memilikinya ,untuk yang belum download ,download segeraa aplikasi ini ⚡⚡⚡",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 01:32:11",
    "text": "Dengan menggunakan apk PLN MOBILE apapun keluhan ataupun gangguan terkait masalah listrik menjadi semakin mudah dan cepat penanganannya.. Terimakasih PLN MOBILE ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-07-01 01:14:56",
    "text": "Aplikasinya keren sekali fiturnya sangat bgus membantu dalam pelaporan,terima kasih PLN mobile.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-07-01 00:34:03",
    "text": "bisa akses semua program pln lewat aplikasi pln mobile contoh ubah daya, cek tagihan pembelian token listrik dan masih banyak lagi di pln mobile",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-07-01 00:27:46",
    "text": "aplikasinya user friendly, Sangat recommended sekali untuk mengatasi masalah kelistrikan dengan mudah, aplikasi ini juga sangat mempermudah pembayaran tidak pakai ribet dan membantu untuk mengecek tagihan listrikk,banyak juga fitur lain nya yang sangat membantu, wajib install!",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 22:45:57",
    "text": "Dulu Sangat membantu dan mempermudah pelanggan PLN..Sekarang mana lelet minta ampun sering gangguan atau server gak memadai",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 18:08:21",
    "text": "Super super sekali, sangat sangat membantu appnya dan respons petugas sangat cepat dan profesional, semoga PLN makin maju dengan inovasi nya ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 15:29:39",
    "text": "Pln mobile yg sy banggakan dr dulu sejak juni 2025 tdk bsa login ke pengaduan,bahkan sy coba hapus dan download kembali tdk bisa Daftar kembali hanya loding trus ja,mohon koreksi aplikasix,apa ada perbaikan atau gmn,trims",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-30 15:29:38",
    "text": "setelah muncul nya apk pln mobile kami sebagai pelanggan merasa sangat terbantu.karna penggunaan yg mudah dan juga lengkap mantap",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 15:06:29",
    "text": "Makin mudah skrg aplikasi, lapor gangguan cepet, petugas datang cepet, trus beli pulsa juga cepet.. Pokoknya semua cepet cepet cepet.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-30 14:16:11",
    "text": "Recomen banget sama aplikasi PLN MOBILE ini karena sangat membantu sekali, banyak fiturnya, membantu untuk keperluan pelanggan, seperti cek tagihan, beli token dan lapor gangguan. Tampilan aplikasinya juga cukup user-friendly dan informatif.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 12:27:19",
    "text": "PLN Mobile sangat membantu! Sekarang cek tagihan, beli token, dan lapor gangguan jadi jauh lebih mudah dan cepat. Aplikasinya user-friendly dan respons timnya juga cepat. Terima kasih PLN!",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 12:19:14",
    "text": "aplikasi PLN mobile sangat membantu sekali, apa lagi saya sering berpergian,, bisa mengetahui tagihan listrik di rumah walau saya di luar kota ,,pengecekan raihan listrik lebih mudah,",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 12:17:56",
    "text": "Terima kasih PLN, dengan aplikasi pln mobie semuanya jadi mudah gak peleu keluar rumah disaat mati lampu atau mau bayar listrik.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 12:12:12",
    "text": "aplikasi ini sangat bermanfaat sekali,sangat rekomendasi, sangat membantu sekali untuk masalah keluhan listrik Dengan adanya aplikasi ini kita tidak repot- repot lagi ke kantor朗朗",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 11:52:07",
    "text": "setelah beberapa update, aplikasi makin mudah digunakan dalam pelaporan gangguan, cek tagihan listrik, pasang baru, tambah daya, dll.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-30 11:50:00",
    "text": "aplikasi ini sangat sangat bermanfaat baik pembayaran listrik,pengaduan gangguan listrik,pasang baru jg perubahan daya",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 11:39:36",
    "text": "Aplikasi yang serbaguna dapat digunakan 24 jam saat gangguan dan petugas langsung datang dan banyak fitur yang dapat di gunakan dengan mudah dang sangat bagus",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 11:19:46",
    "text": "apakah update terbaru sudah tidak mendukung vivo Y 17 dengan versi android funtouch, setelah update hp saya tidak bisa membuka aplikasinya keterangannya perangkat tidak didukung",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-30 11:01:18",
    "text": "setelah lapor pln mobile tim lapangan gerak cepat kerumah kami dan perbaikan selesai...tim lapangannya ramah dan baik sebelumnya kami tidak tahu trouble dilapangan lumayan lama dab memakan waktu",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 10:54:12",
    "text": "aplikasi yang sangat membantu semua lebih mudah cukup dari rumah bisa proses tambah daya, pasang baru dan juga beli pulsa lebih mudah dan cepat aplikasi yang fleksibel",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 10:41:51",
    "text": "Aplikasinya sangat membantu, semua fitur nya memudahkan pelanggan, ditunggu promo pln mobilenya lagi mau tambah daya xiixii. Keep it up! 﫰",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 10:28:39",
    "text": "Aplikasi yg berguna sekali ketika kita mengalami gangguan listrik di rumah,tidak perlu datang ke kantor PLN hanya dengan aplikasi bisa langsung di atasi,aplikasi sangat membantu masyarakat melakukan pengaduan gangguan.❤️",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 10:28:13",
    "text": "Aplikasi yang sangat bermanfaat, sangat Recommended. Selain itu aplikasinya mudah digunakan dan tampilannya bagus. Kita bisa melakukan swacam secara mandiri setiap bulan, pembayaran atau pembelian token bisa melalui aplikasi. pendafataran pasang baru tambah daya juga gampang banget. Semoga akan semakin banyak tambahan fitur yang bisa mempermudah pelanggan.殺殺殺",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 09:46:23",
    "text": "Alhamdulillah dengan adanya PLN mobile sangat membantu dalam proses pembayaran dan isi token listrik lebih murah . aplikasi sangat membantu.trima kasih banya.⭐⭐⭐⭐",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 09:12:40",
    "text": "Aplikasinya sangat membantu! Sekarang saya bisa beli token listrik, cek tagihan, dan lapor gangguan langsung dari HP. Prosesnya cepat dan praktis. Terima kasih PLN",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 09:07:11",
    "text": "Pengalaman TERBAIK, satu aplikasi banyak manfaat, dengan pelayanan yang cepat, dan profesional. Semoga makin dikembangkan lebih baik",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 08:14:44",
    "text": "aplikasi yang sangat bermanfaat untuk semua pelanggan setia PLN, lewat aplikasi ini bisa mempermudah pelanggan setia PLN untuk mengecek tagihan listriknya, dan selain itu juga dilengkapi dengan fitur2 yang sangat membantu untuk mempermudah pelanggan tuk menghubungi petugas PLN",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 07:54:10",
    "text": "tentang pembaruan di aplikasi sekarang kurang detail kak, seperti contoh riwayat transaksi setelah pembayaran internet tidak ditampilkan, lalu seperti biasanya setelah pembayaran riwayat transaksi langsung terkirim ke email, tetapi sekarang tida perna itu kenapa ya?, masalah pembaruan pada aplikasi lagi, aplikasi ini tida didukung oleh perangkat? tolong diperbaiki segera",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-30 07:47:22",
    "text": "Aplikasi yang sangat bermanfaat, sangat membantu dengan berbagai fitur yang membantu pelanggan. Seperti cek tagihan listrik dan beli token. Aplikasinya mudah dan nyaman digunakan.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 07:24:09",
    "text": "Aplikasi nya sangat bagus sekali, bisa memudahkan pelanggan , jika ada gangguan ga perlu harus ke kantor lagi, tinggal buat aja laporannya di aplikasi pln mobile ini, terimakasih pln mobile",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-30 07:06:48",
    "text": "Aplikasi Bagus...sayangnya tidak bisa di buka lagi di hp saya setelah tanggal 18 Juni 2025 keterangannya perangkat tidak di dukung padahal sudah di pakai semenjak PLN Mobile pertama..",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-30 06:56:11",
    "text": "Aplikasinya keren banget! Semua urusan listrik sekarang jadi gampang—mau beli token, cek tagihan, bahkan lapor listrik padam bisa langsung dari HP. Gak perlu antre atau ribet ke kantor PLN. Tampilan aplikasinya juga enak dilihat dan mudah dipakai. Selama ini selalu lancar, jarang ada masalah. Top banget PLN",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 06:34:49",
    "text": "Aplikasi PLN mobile sangat membantu untuk urusan listrik dan sangat memudahkan pelanggan banget fitur di dalem nya juga lengkap bisa untuk tambah daya pasang baru jdi kita ga perlu ribet\"\"",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 05:48:34",
    "text": "aplikasi nya sangat berguna sekali, banyak fitur nya, bisa beli token, belanja juga bisa diaplikasi ini,Kren lah pokonya",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 05:32:28",
    "text": "Aplikasi yang sangat membantu sekali.. Good Job.. Jangan berpuas diri , tingkat kan lagi fitur aplikasi dan layanannya..",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 05:06:19",
    "text": "Aplikasi yang sangat berguna dan membantu. Dengan adanya fitur yang lengkap mulai dari pembelian token, pembayaran tagihan, pengaduan gangguan, informasi pemakaian listrik pun ada. mau isi token nda usah kluar rumah lg truss layanannya sangat responsif apabila ada gangguan. Mau tambah daya jga bisa melalui aplikasi ini, pokoknya aplikasinya sangat bagus. terima kasih PLN mobile",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 05:02:20",
    "text": "kebiasaan buruk dalam pelayanan atasi gangguan yang selalu menunda laporan kalau ada gangguan listrik sudah tidak di alami lagi semenjak ada aplikasi PLN MOBILE, pelayanan jadi lebih terarah dan cepat",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-30 04:47:49",
    "text": "Aplikasinya tidak bisa dibuka. Tulisannya tidak didukung root, emulator, atau mode pengembang. Bagaimana ini solusinya? Sudah di utak Atik tetap tidak bisa",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-30 04:42:55",
    "text": "Aplikasi yang sangat bagus dan penuh Manfaat. Mempermudah dalam proses pelaporan gangguan, pemasangan baru, perubahan daya dan lain",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 04:39:01",
    "text": "PLN Mobile bukan sekadar aplikasi untuk pembayaran. Aplikasi ini mengintegrasikan berbagai layanan PLN dalam satu platform yang mudah diakses. Pelanggan dapat mengajukan permohonan pasang baru, tambah daya, melihat riwayat pemakaian, dan melacak status pengaduan, semuanya dari perangkat mobile mereka.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 04:34:32",
    "text": "Aplikasi PLN Mobile ini sangat bagus, bisa buat pelaporan gangguan, pasang baru, tambah daya dan berbagai informasi promo promo yang lain. mantap jaya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 04:26:57",
    "text": "PLN Mobile memang sangat membantu! Aplikasi ini membuat segala urusan listrik jadi jauh lebih mudah. Dari cek tagihan, beli token, sampai lapor gangguan, semuanya bisa dilakukan dengan cepat dan praktis di satu genggaman",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 04:25:54",
    "text": "Saya menggunakan aplikasi PLN Mobile untuk berbagai keperluan terkait layanan kelistrikan dan merasakan banyak kemudahan sejak pertama kali menggunakannya. Aplikasi ini memiliki tampilan yang sederhana dan mudah dipahami, sehingga sangat membantu dalam melakukan pembelian token listrik prabayar, pembayaran tagihan listrik pascabayar, serta melaporkan gangguan listrik dengan cepat. Selain itu, saya juga bisa melihat informasi pemadaman listrik terjadwal dan memantau pemakaian daya listrik.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 04:23:01",
    "text": "aplikasi sangat mudah dan membantu sekali ketika adaa masalah listrik dirumah dan cepat respon dan cepat pelayanan",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 04:22:51",
    "text": "aplikasi yang sangat bagus dan informatif, cocok digunakan untuk kalangan manapun. aplikasi ini selalu fast respon dalam membantu permasalahan, terutama terkait dengan kelistrikan.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 03:22:02",
    "text": "aplikasinya sering gak bisa kalau buat transaksi dengan metode pembayaran Allo walet. mental terus",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-30 03:12:10",
    "text": "aplikasi sangat membantu kami untuk pengisian pulsa token dan membuat laporan listrik misalnya ada rusak di rumah cepat pelayanan dan cepat respon",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 02:45:58",
    "text": "layanan pengaduan lewat PLN Mobile sangat responsif. super tanggap  saya lapor pengaduan gangguan listrik di rumah saya pada hari minggu tetap dilanyani dan langsung di tangani oleh petugas dengan baik dan dicari sumber masalah nya dari pusatnya. yang awalnya jaringan listrik rumah sering berkedip, alhamdulillah sekarang sudah tidak lagi. terimakasih untuk semua petugas pelayanan PLN sudah sangat membantu kami dengan baik dan tanpa di pungut Biaya ( GRATIS ) sehat selalu yaaa",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 02:38:36",
    "text": "aplikasi sangat membantu memudahkan kami ketika melakukan pengajuan dan pengaduan KENDALA Listrik di rumah dan cepat pelayanan dan cepat respon",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 02:37:22",
    "text": "pas pengaduan masalah kosleting listrik,langsung di tangani dari waktu pengaduan tidak berselang lama di tangani dgn baik dan cepat,Petugas yg memperbaiki juga ramah dan baik.. PLN mobile solusi terbaikterimakasih pak PLN﫰",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 01:49:50",
    "text": "Sekarang saya tidak perlu ke loket atau mini market. Bisa beli token dan bayar tagihan langsung dari aplikasi. Tersedia banyak metode pembayaran juga. Terimakasih PLN Mobile.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 01:39:56",
    "text": "Banyak fitur di aplikasi ini yang bisa membantu pelanggan,seperti pengaduan dan pembayaran..respon cepat tanpa ribet..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 01:39:49",
    "text": "semoga dengan update yg terbaru ini semakin simple,tidak ribet kayak kemarin.yang mana waktu kirim photo buat pengajuan sering balik ke halaman awal...",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-30 01:39:30",
    "text": "apk in sangat bermanfaat buat pelanggan, saya sangat terbantu dengan adanya aplikasi pln mobile mempermudah setiap transaksi dan tidak repot lagi harus keluar rumah untuk membeli token listrik",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 01:30:15",
    "text": "Aplikasinya sangat membantu, bisa untuk cek tagihan, beli token, dan lapor gangguan dengan cepat. Tampilan juga makin user-friendly ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 01:25:45",
    "text": "Aplikasi nya sangat membantu. Bayar tagihan, beli token, sampai lapor gangguan bisa langsung dari HP. Praktis, cepat, dan tampilannya juga mudah dipahami. Mantap!",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 01:25:43",
    "text": "Aplikasi sangat membantu sekali..banyak sekali fitur-fitur yang dapat membantu kita mengatasi listrik di rumah kita.contohnya menu pengaduan,kita bisa melaporkan lewat menu pengaduan apabila listrik kita ada masalah... responnya cepat..mantap dan sukses selalu PLN Mobile",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-30 01:25:41",
    "text": "Aplikasi yang informatif, membantu untuk mengurus masalah kelistrikan jadi mudah. Untuk laporan jika ada gangguan jadi mudah hanya lewat aplikasi ini. ",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-30 00:45:17",
    "text": "aplikasi yang sangat user-friendly, informasi dan fleksibel, sangat membantu sekali biar ngurusin masalah kelistrikan enggak pakai ribet,kalau ada kendala pengaduan lewat aplikasi PLN mobile cepat teratasi dan sangat membantu dalam proses pembelian dan tagihan listrik.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-30 00:09:18",
    "text": "Dengan PLN mobile transaksi semakin lebih mudah...isi token dimana sja kapan sja dgn sekali klik...thanks to PLN Mobile dan masih banyak lagi fitur² keren lainnya..ayoo buruan download PLN mobile segera.❤️❤️❤️✅✅✅ listrik menuju kehidupan yg lebih baik⚡⚡⚡  ayoo buruan beralih ke listrik pintar download segeraaaa",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-29 14:08:37",
    "text": "kenapa sekarang setelah diupdate jadi tidak bisa dibuka..perangkat tidak terdeteksii.. padahal hp saya tidak diroot...",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-29 13:58:06",
    "text": "aplikasi mudah dan bagus updatenya bagus masalah kelistrikan makin mudah, dan apk nya mudah di akses pln mobile terbaik",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-29 13:08:31",
    "text": "aplikasi tidak bisa dibuka... perangkat tidak didukung ( root, emulator, atau mode pengembang ) Gunakan perangkat asli dannon-modifikasi untuk melanjutkan APA MAKSUDNYAAAA",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-29 11:43:14",
    "text": "Sejak adanya pln mobile memudahkan transaksi pembayaran listrik dan pembayaran token,pengaduan juga tidak perlu jauh ke kantor pln bisa hanya dengan menggunakan apk pln mobile",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-29 05:56:39",
    "text": "Lebih dr 1 hr kalau mengajukan klaim tarik saldo ke rekening pribadi tdk semudah aplikasi charge mobil listrik yg lain dan klo chat cs nya dimintakan isi banyak data ribet proses nya..",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-29 04:08:04",
    "text": "bs pantau tagihan listrik yg ada & info jatuh tempo dan cara pembayarannya banyak... setelah bayar di aplikasi lgsg tertera lunas, gak pake pending. aplikasi mantap. makasih ya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-29 02:29:40",
    "text": "tlg dong, diperbaiki lagi.. beberapa device tidak bisa membuka aplikasi yg terbaru ini.. muncul tulisan PERANGKAT TIDAK DIDUKUNG.. sama sekali tidak bisa dibuka..",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-29 01:25:19",
    "text": "Sangat bagus, mempermudah transaksi dan sangat rekomen untuk keperluan transaksi listrik dan informasinya.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-28 19:20:05",
    "text": "aplikasi PLN saya knapa skrng TDK bs dipakai,ada bacaan perangkat anda terdeteksi dalam keadaan tidak didukung (root, emulator atau mode pengembang)",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-28 18:48:15",
    "text": "Keren aplikasi nya, lapor gangguan malam, dan malam itu juga langsung di tindaklanjuti. Jadi gampang kalau ada keluhan apa langsung bisa lewat aplikasi ini. Bravoo !",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-28 15:54:34",
    "text": "saya user android versi 12.0 semula perangkat mendukung tiba tiba perangkat menjadi tidak mendukung jadi tidak bisa akses, sangat kecewa, padahal hp saya ga pernah di otak atik, ga pernah di root atau apalah, malah difitnah PLN, maksudnya PLN apa coba?",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-28 12:25:27",
    "text": "bikin emosi daftarnya, pas upload dokumen pendukung selalu kembali nutup aplikasinya, jadi ulang dari awal. begituuu Mulu udah 10 kali lebih nyoba. sangat sangat menguras waktu",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-28 11:15:11",
    "text": "kehadiran sangat cepat dan tepat waktu, penanganan terbaik teknisinya juga ramah.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-28 10:50:52",
    "text": "skrang gak bingung lg klo tiba2 mati listrik di rumah, tinggal buat pengaduan via apps ini dan bbrapa mnit kemudian listrik nyala kembali, terima kasih PLN",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-28 09:31:17",
    "text": "Sejak pake Aplikasi PLN Mobile, segala sesuatu yg berhubungan dengan urusan urusan, Pengaduan, Daftar pasang Baru, Tambah daya, Migrasi, baca Mandiri, Bayar Tagihan, jadi Mudah, trimakasih PLN..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-28 06:53:30",
    "text": "Aplikasi yang sangat user- friendly, Informatif dan fleksibel, sangat Recommended sekali biar ngurusin masalah kelistrikan gak pakai ribet. Kalau ada kendala pengaduan lewat aplikasi juga sangat fast response Service pelanggannya maksimal. Aplikasi membatu, saat adanya gangguan listrik bisa langsung tracking dan cepat penanganan, juga informasi terbaru terkait pemadaman listrik, migrasi, tambah daya,tagihan pasang baru dsb. Tingkatkan terus aplikasinya, Terimakasih.. PLN MOBILE TERBAIK the bes",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-28 05:47:42",
    "text": "kepada pln mobile kok menejemen selalu berubah ubah,,tidak seperti dulu untuk migrasi daya untuk pasang baru,, tidak se gampang dulu !,sekarang ribet sekali,, malah canggih malah susah untuk masyarakat yang maupasang baru sama tambah daya nya,",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-28 04:48:28",
    "text": "Terima kasih sudah membantu, fitur pln mobile sangat menarik dan memudahkan dalam laporan maupun transaksii",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-28 00:10:41",
    "text": "aplikasi tiba2 tidak bisa digunakan.terdeteksi root di hp. hp nggak pernah di utak atik kok sampai tidak bisa aplikasinya. saya pakai plnmobile sudah lebih 6 th baru sekarang bermasalah.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-27 23:22:36",
    "text": "bayar listrik jadi lebih mudah, tapi untuk pembayaran nya sudah dikenakan biaya admin di aplikasi begitu bayar via virtual account dikenakan lagi biaya admin jd double kena biaya admin nya",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-27 16:45:37",
    "text": "Kenapa sekarang susah untuk login, padahal memiliki akun dengan verifikasi via email, namun setiap login selalu muncul kalimat ' email anda telah terdaftar ', namun tidak bisa login,",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-27 11:17:27",
    "text": "ni aplikasi kenapa ya ko ada tulisan perangkat anda tidak didukung... saya pake hp asus rog....sudah disuruh clear cache tetep saja gabisa dibuka untuk aplikasinya...apakah tidak support untuk asus rog?",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-27 08:19:08",
    "text": "Aplikasinya mudah digunakan. penanganan dan responnya cepat apabila ada problem soal kelistrikan.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-27 08:11:12",
    "text": "aplikasi ini sudah sangat lengkap dan banyak membantu dalam berbagai macam kebutuhan dan transaksi. dan harus lebih di tingkat kan lagi dalam segi jaringan nya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-27 06:45:18",
    "text": "Mantap PLN . Uplikasi PLN Mobile semakin mudah untuk di gunakan sangat membantu membeli token prabayar dan adanya Promo sangat puasa sekali.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-27 03:59:57",
    "text": "Setiap abis bikin transaksi selalu muncul pop up buat rating bintang 5, Ganggu banget asli. Untuk developer tolong ya, setiap abis transaksi ada notif dpet poin gelegar, tapi pas di cek di aplikasi tidak ada satupun poin yang saya dapatkan.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-27 03:45:16",
    "text": "sangat membantu, hanya saat kita selesai chat pada aplikasi sebaiknya ada hystory nya, klo kondisi skr saat end chat semua percakapan hilang",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-27 03:06:07",
    "text": "aplikasi pln mobie sangat memudahkan kami untuk melakukan proses pasang baru,tambah daya,loss trom secara mandiri dari rumah.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-27 01:03:48",
    "text": "Aplikasi sangat bagus sekali dan sangat lengkap, banyak fitur yang sangat membantu buat para pelanggan, sukses terus PLN..♥️♥️",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-27 00:11:45",
    "text": "sangat membantu dan mempermudah pelanggan dalam mengetahui apa saja yang ada di aplikasi PLN mobile yang dapat di gunakan sebelum bertanya kepada petugas PLN akan tetapi di tempat atau daerah yang tidak memiliki sinyal internet PLN mobile tidak bisa di gunakan. Terimakasih",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-26 12:46:36",
    "text": "lah dari dulu kita pakai mode developer option, aman aja, mendadak jadi kaga bisa buka aplikasi pln mobile, ngrepotin emang nih apliikasi, mesti martin mode dulu baru bisa buka lagi buat transaksi beli token, dah lah bintang 3 aja cukup...",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-26 12:17:57",
    "text": "sangat bagus dan mudah di gunakan dan lenkap, pelayannya sangat memuaskan, bisa bayar semua keperluan kelistrikan mapun pulsa dan tagihan lainnya",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-26 11:06:05",
    "text": "aplikasinya keren .. sangat memuaskan dapat membantu dlm setiap keluh kesah .. dan dapat beli token dengan mudah",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-26 10:20:03",
    "text": "gak ada guna perangkat ini saya sdh 1 bulan ajukan sudah bayar nyatanya dipersulit dengan alasan material kosong...sementara yg lewat biro hari ini lapor 2 hari kemudian langsung pasang instalasi baru..tentu dengan harga yg jauh berbeda dari aplikasi...tahu gitu mending saya lewat biro saja",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-26 10:17:39",
    "text": "Terima kasih PLN MObile. Dengan adanya apk ini. bisa lbih mempermudah kita untuk melakukan plaporan terkait gangguan pada listrik jaringan PLN. Khususnya pada kWh meter rumah. Terima Kasih",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-26 09:13:05",
    "text": "Mudah,cepat dan lengkap\"\" Aplikasi ini menawarkan kemudahan dalam mengakses berbagai layanan PLN, mulai dari cek tagihan,beli token hingga lapor gangguan, semua nya dalam satu genggaman.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-26 09:09:25",
    "text": "Aplikasi PLN mobile sangat bagus, bertransaksi juga lebih mudah dan admin murah sekali . semakin sat set , aplikasi lancar terus tidak pernah bermasalah",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-26 08:05:33",
    "text": "smua smakin mudah dgn aplikasi PLN mobile. masyarakat smakin terbantu.pelayananya memuaskan.apk ini mudah dipahami. fiturya bayak. info tentang listrik dapat cepat di dapat",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-26 07:40:29",
    "text": "Keren dengan adanya pembaruan ini aplikasi pln mobile lebih mudah dipahami apalagi ada pembaruan fitur payment bisa belanja kebutuhan rumah di market place dengan payment yg lengkap pilihannya.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-26 07:15:53",
    "text": "Tiap habis di perbarui selalu g bisa login,,, update per tgl 26 Juni 2025, aplikasi ga bisa di buka, keterangan nya perangkat anda terdeteksi root. maksud gimana? ribet amat ini aplikasi",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-26 07:13:39",
    "text": "Aplikasi PLN mobile membuat semakin mudah untuk melakukan pengaduan dan transaksi kelistrikan,Apalagi selalu di dukung dengan fitur terbarunya . Salah satu nya pengajuan perubahan daya ,pokok nya PLN mobile kedepan nya semakin kerennn",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-26 06:11:24",
    "text": "Aplikasinya sangat membantu bngt dan menikmati kenyamanan dan kemudahan pln mobile ,listrik selalu menyala,cepat,mudah dan aman...mantab...",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-26 04:54:51",
    "text": "Assalamualaikum wr wb,,, Untuk sejauh ini apk PLN mobile cukup bagus ,, kami cukup puas dan penggunaannya mudah , respon cepat terhadap laporan gangguan kelistrikan,, langkah langkah untuk pembelian token listrik juga cukup mudah ,, tingkatkan terus pelayanan nya terimakasih,, wassalam",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-26 04:50:21",
    "text": "dengan ada nya aplikasi pln mobil,kita mudah mengakses laporan,pembayaran listik",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-26 04:28:59",
    "text": "aplikasi sangat membantu kami ketika ada pengaduan kendala listrik di rumah dan cepat respon memantu kami memudahkan untuk pengisian pulsa token dan pasang baru",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-26 03:43:04",
    "text": "hp saya Infinix, selama ini bisa pake app PLN. tapi hari ini gak bisa karena tertulis di apps hp menggunakan root/pengembang. padahal hp tdk pernah di utak Atik. Ada solusi?",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-26 03:27:25",
    "text": "Aplikasi dengan fitur yang lengkap & fast respon..Sangat Membantu dalam masalah kelistrikan..",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-26 03:25:22",
    "text": "Dengan adanya Aplikasi PLN mobile ini membuat kami pelanggan semakin mudah dan saat kita laporkan gangguan juga sangat cepat penanganannya. PLN mobile benar-benar sangat mempermudah kami.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-26 03:18:59",
    "text": "dearr pln mobile... semakin dekat cepat tanggap pelayanan optimal... sangat membantu sekali dengan fitur kemudahan dalam membantu keluhan pelayanan pelanggan pembayaran yg no ribet ribet... baca meter mandiri.... is the best... pln mobile...",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-26 03:13:18",
    "text": "PLN Mobile semakin membuat pelanggan menjadi mudah menggunakannya, banyak fitur menarik seperti pembelian token, bayar listrik, pemberitahuan pemadaman serta fitur lain nya yg membuat semua hal terkait PLN menjadi mudah . Semua dalam genggaman, aplikasi sangat membantu memudahkan pelanggan. #PLNjayaDanSemakinDiDepan.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-26 02:55:25",
    "text": "masih baru coba....dan direspon cepat tanggap..biasanya ribet panggil petugas pln dan blum tentu langsung bisa mluncur.. ini baru apkasi oke",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-26 02:20:26",
    "text": "dengan adanya aplikasi pln mobile ini sangat mendukung dalam hal transaksi. melapor kan kendala yg terjadi di lapangan..respon cepat dan mendukung.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-26 02:14:47",
    "text": "PLN mobile sangat membantu sekali, kalau ada keluhan pelanggan maupun gangguan langsung direspon cepat. ada fitur-fitur lengkap dari catat meter dan estimasi tagihan dan bayar tagihan. dan beli token prabayar juga ada.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-26 02:08:07",
    "text": "Aplikasinya sangat mudah, dan fiturnya lengkap, memudahkan untuk semua kalangan ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-26 02:03:35",
    "text": "aplikasi ini sangat membatu dan bermanpaant, sangat recomend sekali untuk ngurusin masalah kelistrikan dan mempermudah buat bayar tagihan,,,",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-26 01:57:26",
    "text": "Pln mobile sangat membantu dalam proses pembacaan meter secara mandiri tanpa menunggu petugas lagi dan memudahkan juga dalam pelayanan pln lainnya seperti tambah daya, pasang baru, atau pelayanan gangguan sekalipun sudah tersedia di apk pln mobile... mantap",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-26 01:45:53",
    "text": "pengalaman saya memakai aplikasi pln mobile, sangat menyenangkan dan memudah kan dalam layanan kelistrikan, terima kasih pln sudah memberikan inovasi yang baru.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-26 01:30:44",
    "text": "Dengan adanya aplikasi PLN mobile sangat membantu menangani keluhan pelanggan tanpa perlu datang ke kantor PLN, bisa catat meter mandiri, bisa juga bayar tagihan, beli token listrik, rubah daya bahkan pasang baru, tanpa perlu keluar rumah, terima kasih PLN...!!!",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-26 01:15:32",
    "text": "Aplikasi y Sangat berguna dan sangat membantu, memberi ke mudah dan super praktis, lebih simple dan hemat waktu karna bisa d akses Kapan on dan d mana pun, tinggal klik (PLN MOBILE). Terimakasih PLN sudah memberi penerangan dan Semoga kelistrikan makin handal sukses selalu. .",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-26 01:05:43",
    "text": "Waowww pln mobile makin mantap selalu update tak pernah ketinggalan. Pokoknya keren deh banyak fitur baru intinya lebih cepat responnya jika ada masalah listrik ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-26 00:26:08",
    "text": "aplikasi sangat mudah di gunakan. info yang di berikakan cukup jelas. bahkan bisa simulasi harga perubahan daya listrik",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-25 15:02:29",
    "text": "nth knp tiba2 gak bisa di buka aplikasi nya, dan muncul tulisan perangkat tidak di dukung. padahal gak pernah root, gak pernah utak atik HP, dan OS udah yg terbaru. nanya ke cs nya gak membantu sama sekali.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-25 14:51:46",
    "text": "di hp samsung sofware terbaru kenapa aplikasi pln nya tidak bisa dibuka kak? tulisan nya perangkat tidak didukung jadi harus bagaimana kak?",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-25 14:21:27",
    "text": "terimakasih adanya aplikasi pln mobile kami bisa memahami pitur2 untuk transaksi bayar tagihan listrik, baca meter mandiri dan yang lainnya.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-25 11:55:49",
    "text": "aplikasi ini membantu saat ada gangguan listrik langsung terceking dan cepat penanganan. fiturnya juga lengkap mulai dengan beli token, tagihan tambah daya, pemasangan baru bisa lewat aplikasi, tingkat kan terus pelayanannya.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-25 11:48:49",
    "text": "PLN mobil e kenapa yeah, ko di HP saya ga bisa di buka, dengan alasan PERANGKAT ANDA TERDETEKSI dalam kondisi tidak di dukung (root, emulator, , atau mode pengembang)",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-25 11:09:28",
    "text": "Aplikasi PLN Mobile memudahkan pelanggan untuk melapor gangguan maupun keluhan kelistrikan, bisa bayar tagihan listrik dengan mudah ,pemberitahuan padam listrik dan banyak fitur lainnya jg ,PLN semakin Menyala",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-25 10:31:43",
    "text": "Aplikasi bermanfaat dan ideal, Mantap bisa beli token pulsa kapan saja, tracking sampai mana petugas jika ada gangguan listrik, bisa tau promo di PLN. bisa lihat promo pln",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-25 09:59:31",
    "text": "Aplikasi ini sangat membantu kalau ada kendala masalah listrik pengaduan lewat PLN mobile langsung d respon dengan cepat. fiturnya juga lengkap mulai beli token listrik,tagihan,tambah daya, pemasangan baru bisa lewat aplikasi jadi lebih mudah, tingkatkan terus pelayanannya ",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-25 09:56:01",
    "text": "Dengan ada nya aplikasi pln mobile pembayaran listrik menjadi mudah dan lebih praktis tanpa harus keluar rumah ,semoga kedepan lebih mantap lagi",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-25 09:36:52",
    "text": "kenapa skg tdk bisa dibuka yaa PLN Mobile saya ? Beritanya Perangakat anda terdekteksi dalam kondisi tidak di dukung (root,elmulator, atau mode pengembangan) Gunakan perangkat asli dan non-modifikasi utk menjalankan) Tolong Solusinya Min, Tq",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-25 08:40:33",
    "text": "Maaf penambahan Mohon apakah PLN mobil Sekarang k sering error susah gunakan semenjak ad selalu oerubahan mestinya ad perubahan tapi tidak mengurangi app versi lama saat ini yg saya gunakan keterangan tidak mendukung semwntara kasih bintang 1 sebagai kekecewaan nanati tambah bintang lagi",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-25 07:53:59",
    "text": "perangkat anda terdeteksi dlm kondisi tdk di dukung(root,emulator,atau mode pengembang)gunakan perangkat asli dan non modifikasi untuk melanjutkan. pdhl ini hp ga di apa²in.. ok gw nurut,hapus trus sya download lg.. pas di buka ada tulisan itu lg.. sya udah coba di ulang smpe 11x hapus+ download.. hasil sama.. kesimpulannya ini APLIKASI SAMPAH.. uang yg nyangkut di dlmnya sya sumbangin aja buat ini PLN",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-25 07:46:07",
    "text": "\"\"lAplikasinya sangat membantu! Pelaporan gangguan cepat ditanggapi, dan petugas langsung datang. Bisa beli token dan bayar tagihan tanpa ribet",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-25 07:39:37",
    "text": "dengan PLN mobile semuanya dimudahkan.gk perlu lagi repot kesana-kesini. tinggal milih apa keperluan kita.semoga kedepannya ada kejutan lainnya....PLN jaya terus dalam menerangi masyarakat. PLN terbaik !!!!!!",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-25 07:22:42",
    "text": "APLIKASI YANG LUAR BIASA. selalu gagal pas ke tahap selanjutnya, kalo close data pengisian gak kesimpan. HARUS KETIK DARI AWAL. gak usah sok mobile kalo kualitas masih jelwk",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-25 06:31:00",
    "text": "PLN Mobile lebih praktis..makin mudah dan lebih lengkap fiturnya..makin ❤️ sama aplikasi ini..",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-25 06:06:42",
    "text": "aplikasinya sangat membantu, mudah digunakan dan semua kebutuhan listrik bisa di akses dalam satu aplikasi, lebih mudah untuk membeli token listrik dan membayar tagihan listrik, serta bila ada masalah lebih mudah untuk mengajukan pengaduan sangat fast respont dan cepat penanganannya",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-25 05:51:05",
    "text": "Mantap.. Aplikasi nya sangat bermanfaat dan membantu, fiturnya lengkap, laporan lebih mudah dan pelayanan lebih cepat.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-25 05:37:09",
    "text": "terimakasih,aplikasi ini sangat membantu kami tidak susah lagi untuk melaporkan gangguan kekantor PLN kami sudah tinggal buka aplikasi PLN mobile saja, dan untuk pembelian pulsa sudah tidak agak rumit lagi, terimakasih untuk aplikasi ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-25 05:15:56",
    "text": "Semenjak kehadiran app PLN mobil ini,semua keluh kesah tentang pengaduan pelanggan jadi lebih mudah tanpa ribet, lebih enak lagi endak perlu capek2 keluar rumah kal mau beli pulsa(token) listrik, belum lagi ada juga peromo2ya pokokya sangat membantu semoga kedepanya semakin mantap",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-25 05:02:32",
    "text": "Sangat memudahkan sekali semenjak ada aplikasi PLN Mobile ini, seluruh masalah kelistrikan bisa teratasi dgn cepat dan efektif",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-25 03:53:43",
    "text": "PLN mobile sangat membantu konsumen jika ada kendala kelistrikan, karena sangat responsif saat pelaporan langsung ada penanganan. selain itu fitur nya juga sangat lengkap dan memudahkan konsumen.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-25 03:28:31",
    "text": "Aplikasi yg selalu memberikan kemudahan kepada pengguna, fitur lengkap, layanan pengaduan cepat, pembayaran praktis serta informasi kelistrikan yg lengkap 殺",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-25 02:40:02",
    "text": "PLN mobile saya tidak bisa dibuka 臘‍♂️臘‍♂️臘‍♂️ perangkat tidak di dukung padahal dulu bisa dipakai ko mendadak ada tulisan perangkat tidak di dukung",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-25 02:10:02",
    "text": "Aplikasinya bagus dan sangat membantu, bisa tambah daya tanpa ke kantor, dan juga bisa laporan ketika ada gangguan dan responya cepet terima kasih ya aplikasinya sangat membantu bagi kami",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-25 02:08:56",
    "text": "Aplikasi ini sangat membantu kalau ada kendala masalah listrik pengaduan lewat PLN mobile langsung di respon dengan cepat.Fiturnya juga lengkap mulai beli token pembayaran tagihan listrik proses tambah daya pasang baru bisa lewat aplikasi PLN mobile tingkatkan terus pelayananya",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-25 02:08:29",
    "text": "Tengah malam iseng-iseng tambah daya menggunakan aplikasi ini , eh paginya ada petugas menghubungi mau pemasangan. Cepat banget pelayanannya..",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-25 01:58:39",
    "text": "Aplikasi pln mobile sangat membantu untuk cek tagihan listrik, beli token dan pelaporan terkait listrik PLN, tampilnya sangat mudah digunakan dan proses sangat cepat,dan juga ada informasi terbaru terkait pemadaman listrik.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-25 01:40:02",
    "text": "Dengan adanya Aplikasi pln mobile, sangat membantu untuk bertransaksi dan cepat pelayanan dalam gangguan jaringan pada kelistrikan di rumah apabila terjadi gangguan ...",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-25 01:37:58",
    "text": "aplikasi ini sangat membantu kalau ada kendala masalah listrik pengaduan ke PLN mobile langsung respon dan langsung di tanggapin kalau ada kendala.fiturnya juga lengkap mulai dari beli token.tagihan.tambah daya dan pemasangan bisa lewat aplikasi ini jadi lebih mudah",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-25 01:06:03",
    "text": "banyak promo² keren yang bisa kita dpat di aplikasi PLN Mobile, juga kita bisa belanja kebutuhan kita, di PLN marketplace lewat aplikasi PLN Mobile ini, dan pantau pemakaian dan beli token listrik kita dalam satu aplikasi ini, sangat memudahkan dan membantu kita sebagai pelanggan ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-25 00:40:26",
    "text": "PLN Mobile sangat membantu! Mempermudah pembayaran tagihan listrik. dan lapor ganguan no pulsa dan cepat respon serta bisa tracking teknisi.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-25 00:08:15",
    "text": "aplikasinya mudah sehigga kita bisa mengetahui tagihan listrik yang harus dibayarkan . Asal saat mengambil foto angka pemakaian listrik tepat antara Tanggal 23-27 setiap bulannya",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-24 23:48:24",
    "text": "Saya baru saja catat meter swacam kwh meter saya di PLN Mobile,ternyata mudah,data terkirim cepat dan sangat membantu..",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 21:32:38",
    "text": "proses pengiriman data mudah, cepat dan akurat. fitur-fitur di dalamnya lengkap dan sangat membantu sekali. mhn tetap dipertahankan dan bisa lebih ditingkatkan.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 20:30:13",
    "text": "Aplikasi tidak bisa berfungsi dengan baik saat saya buka muncul keterangan perangkat tidak mendukung ( Samsung S23 FE) harusnya aplikasi ini bisa di akses dr semua jenis perangkat",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-24 18:09:39",
    "text": "kak kenapa di hp aku gak bisa kebuka ya kak,, muncul tulisan seperti ini : perangkat tdk didukung root, emulator, atau mode pengembang gunakan perangkat asli dan non modifikasi untuk melanjutkan. mohon solusinya ",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-24 17:53:01",
    "text": "aplikasi di HP saya kok tiba-tiba tidak bisa dibuka, perangkat tidak didukung padahal OS hape sy sudah 5.sekian dan dibilang hape modifikasi,,, parah,,,,, sy sangat perlu buka PLN Mobile saya karena ada riwayat pembelian yg harus saya cetak atau print tapi aplikasi tiba2 eror",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-24 14:47:58",
    "text": "tolong di perbaikin lagi sering lelet dan ditingkat kan sering ganguan aplikasi pln mobile.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-24 13:13:12",
    "text": "Maju terus PLN Mobile sebagai salah satu platform digital yang paling aplikatif untuk pelanggan. sangat membantu pelanggan di era digital ini. Kami berharap tidak ada biaya admin jika transaksi di PLN mobile ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 12:37:47",
    "text": "Semakin lama semakin saya rasakan manfaat aplikasi pln mobile. Selain penanganan laporan terkait masalah listrik saya, juga berbagai info bisa saya dapatkan. Diskon dan program pln pun sangat bagus.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 11:27:35",
    "text": "saya kasih bintang satu dulu, soalnya aplikasinya gak bisa di buka, dengan alasan perangkat tidak memadai. aneh .. padahal sebelumnya bisa.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-24 11:24:16",
    "text": "Aplikasi sangat membantu sekali, fiturnya lengkap, bagus dan sangat mudah sekali. Bisa digunakan dimana dan kapan saja..! Pln terbaik",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 11:02:29",
    "text": "Proses sinkron antara pembayaran dan aplikasi cukup lama, padahal kita sudah bayar biaya tambah daya, tapi di aplikasi keterangan nya masih menunggu pembayaran ",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-24 10:53:16",
    "text": "Aplikasi yang serbaguna dapat digunakan 24 jam saat gangguan dan petugas langsung datang, kemudian banyak fitur membantu dan simple mudah untuk digunakan. Kebetulan dirumah pake meteran pasca, jadi coba fitur swacam yang bisa nampilin estimasi tagihan tiap bulan. Kerenn...",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 10:14:23",
    "text": "PLN Mobile sangat user-friendly. Bahkan orang tua saya yang tidak terlalu paham teknologi bisa menggunakannya dengan mudah. Terima kasih PLN karena telah merancang aplikasi yang ramah untuk semua usia.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 10:13:52",
    "text": "Saya pernah mengalami pemadaman mendadak saat malam hari. Tanpa perlu menelepon atau menunggu lama, saya langsung melaporkan gangguan lewat PLN Mobile. Luar biasanya, hanya dalam waktu kurang dari 30 menit, petugas sudah datang dan memperbaiki. Sejak saat itu, saya merasa sangat terbantu dan nyaman menggunakan aplikasi ini.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 10:07:43",
    "text": "Fitur notifikasi pemadaman di PLN Mobile sangat bermanfaat. Saya bisa bersiap lebih awal jika ada gangguan. Terima kasih PLN atas informasi yang selalu tepat waktu dan akurat.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 09:59:02",
    "text": "aplikasi pln mobil sangat mebantu!..saya cak tagihan listrik mudah dan praktis.pembyaran lebih cepat dan tidak perlu repot antri di loket",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 09:56:08",
    "text": "pln mobile mempermudah saya saat pindah rumah karena bisa lansung update data pelanggan dan cek status sambungan.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-24 09:44:39",
    "text": "푘푒푛푎푝푎 푏푢푘푎 푎푝푙푖푘푎푠푖 푡푢푙푖푠푎푛 푝푒푟푎푛푔푘푎푡 푡푖푑푎푘 푑푖푑푢푘푢푛푔, 푝푎푑푎ℎ푎푙 푠푒푏푒푙푢푚푛푦푎 푏푖푠푎 푑푖푔푢푛푎푘푎푛..",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-24 09:35:02",
    "text": "dengan aplikasi PLN mobil semuanya tersedia baik baik keluhan maupun gangguan, terkadang jg bisa bantu tetangga yg kesulitan bikin laporan laporan gangguan, terimakasih pln",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 09:25:38",
    "text": "aplikasi pln mobile sangat membantu, memudahkan pelanggan untuk membuat laporan gangguan dan juga memudahkan pelanggan untuk transaksi pelembelian token dan bayar listrik. dan skrng juga sudah bisa untuak swacam",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-24 09:20:38",
    "text": "setelah ada pembaruan malah tidak bisa masuk karena perangkat tidak didukung parah padahal perangkat masih bisa terdukung malah tambah parah",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-24 08:57:35",
    "text": "Tambah daya atau transaksi lewat pln mobil sangat mudah dan baca meter mandiri swacam sangat mudah sekali",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-24 08:43:45",
    "text": "Aplikasi PLN Mobile sangat membantu kita dalam mengupdate informasi terbaru mengenai,Tagihan listrik setiap bulannya, bisa pengajuan pasang baru dan tambah daya yang cepat,dan bisa melakukan pengaduan jika ada gangguan dengan respon yang sangat baik dan cepat,",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 08:26:26",
    "text": "Salah satu cara paling gampang berurusan sama pln ya di PLN Mobile. mudah dan cepat bah. top markotop bah. dah bisa juga bermohon layanan internet woi.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-24 08:07:02",
    "text": "Terimakasih PLN. Aplikasinya sangat membantu dan memudahkan pelanggan. Selalu memanjakan pelanggan dengan promo-promo yang dangat menarik. SPKLU nya juga sangat membantu ekosistem Mobil EV.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 07:54:30",
    "text": "mantap sekarang kita bisa berkontribusi langsung untuk lingkungan dgn membeli sertifikat energi hijau langsung dari Aplikasi PLN Mobile. Keren aplikasi PLN mobile saat ini makin bagus dan mudah digunakan 拾Kita bisa melakukan swacam secara mandiri setiap bulan, pembayaran atau pembelian token bisa melalui aplikasi. pendafataran pasang baru tambah daya juga gampang banget. Selain itu aplikasinya mudah digunakan dan tampilannya bagus 朗",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 07:13:35",
    "text": "sya sudah lama pake aplikasi ini, bagus dan murah tpi skrng kok tdk bsa di buka aplikasi nya ada tulisan (perangkat anda terdeteksi dalam kondisi tidak di dukung - root,emulator, atau mode pengembang- , gunakan perangkat asli dan non modifikasi untuk melanjutkan...ini mksd nya apa ya",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-24 06:33:33",
    "text": "Terimakasih PLN, Aplikasinya sangat membantu dalam melakukan segala hal terkait kelistrikan. Kami bisa mengecek histori pembelian pulsa, simulasi PB/PD/PS. Belum lagi kami bisa melakukan pelaporan gangguan melalui PLN Mobile yang langsung terhubung ke pusat sehingga bisa diatasi oleh petugas dengan cepat. Pelayanan Petugas PLN juga sangat bagus dan baik, petugas selalu mengucapkan salam dan memperkenalkan dirinya. Dalam melayani pelanggan petugas selalu menggunakan seragam dan identitas petugas",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 06:15:39",
    "text": "PLN mobile mempermudah kalau ada gangguan, isi token listrik juga jadi praktis. posisi sedang di luar kota juga bisa bayar listrik di rumah tanpa repot. terbaik",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-24 06:05:20",
    "text": "Terima kasih aplikasi PLN mobile. semua urusan tentang permasalahan pembayaran, proses pasang baru, tambah daya dan pelayanan gangguan jadi cepat dan dipermudah. Semoga PLN tetap jaya selalu .",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 05:42:42",
    "text": "PLN Mobile sangat membantu! Dengan aplikasi ini, saya bisa membayar tagihan listrik dengan mudah, mengecek penggunaan listrik, dan bahkan melaporkan masalah dengan layanan. Antarmukanya sangat ramah pengguna dan aplikasinya sangat cepat. Tidak perlu lagi antri panjang atau ribet! Terima kasih PLN telah membuat hidup kami lebih mudah",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 05:38:15",
    "text": "saya kemarin mau catat mandiri meteran listrik tapi aplikasi tidak bisa digunakan. sudah menghubungi 123 katanya memang sedang tidak bisa dan disarankan mengecek berkala. sampai hari ini saya cek aplikasi pln mobile masih tidak bisa. lalu bagaimana saya melaporkan pemakaian listrik saya bulan ini kalau aplikasi nya tidak bisa dan tidak ada petugas yg datang kerumah untuk mencatat meteran listrik saya di daerah Grogol Utara, Kebayoran Lama , Jaksel? mohon dibantu penanganannya, terima kasih",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-24 05:36:54",
    "text": "Aplikasi mudah digunakan.praktis .bisa transaksi pembayaran.tambah daya.pasang baru.lapor gangguan cepat..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 05:16:02",
    "text": "saya suka bahwa PLN MOBILE memiliki,fitur layanan informasi yg memberikan Info tentang listrik dan tips penghematan energi.sungguh sangat bermanfaat.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 05:16:02",
    "text": "Terimakasih atas pelayanannya yang memuaskan, dan akhirnya meteran saya Diganti dengan yang baru dan sudah keluar bunyinya, bisa normal kembali. Karena kalau tidak keluar bunyi, diam2 tengah malam kehabisan token jadi mati, Operator juga trobel. Sekali lagi terimakasih. Aplikasi PLN mobile sangat membantu dengan cepat masalah Listrik Padam",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 05:11:10",
    "text": "untung ada aplikasi PLN Mobile, jadi merasa sangat terbantu! Aplikasi ini benar-benar memudahkan saya untuk membayar tagihan listrik, melaporkan gangguan, dan informasi-informasi lainnya. Antarmukanya sederhana dan mudah digunakan oleh siapapun.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 05:09:53",
    "text": "untuk saat ini pelayanan cukup bagus n cepat dlm menangani bila ada gangguan cuman saya kadang sering turun naik...",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 05:00:24",
    "text": "pln mobile sangat membantu! saya bisa cek tagihan listrik kapan saja mudah dan praktis pembayaran jadi lebih cepat dan tidak perlu antri di loket",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 04:40:30",
    "text": "kok app nya jadi tdk bisa digunakan ya setelah update, biasanya lancar, pemberitahuannya hp saya memggunakan app tidak resmi padahal saya donlot dan update selalu di sini (resmi)",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-24 04:10:32",
    "text": "Super apps.. mempermudah akses pelayanan PLN dan juga fitur pengaduannya yg responsif dan sebagai pengguna EV sangat terbantu untuk transaksi charging di SPKLU.. semoga dapat terus dikembangkan lebih baik lagi...",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 04:06:50",
    "text": "aplikasi PLN MOBILE sangat sangat membantu memperlancar & mempermuda pekerja juga pelanggan listrik bila ada masalah.pengguna PLN MOBILE juga bisa mengetahui informasi\"\" penting.terimakasih PLN MOBILE 1",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 04:02:48",
    "text": "Aplikasi PLN Mobile sangat user-friendly dan praktis untuk digunakan dimanapun dan kapanpun. Saya bisa melakukan transaksi dengan cepat dan aman. Terimakasih PLN Mobile dengan pelayanan yang semakin baik, semoga lebih sukses dan berkembang!",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 03:52:17",
    "text": "aplikasi PLN mobile sangat membantu ! Saya bisa cek tagihan listrik kapan saja , mudah dan praktis . pembayaran jadi lebih cepat dan tidak repot antri di loket",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 03:46:05",
    "text": "fitur \"\" Token listrik\"\" Di PLN MOBILE sangat berguna.saya bisa beli token kapan saja tanpa harus keluar rumah.praktis banget.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 03:30:37",
    "text": "saya sangat puas dengan fitur PLN Mobile. fitur notifikasi mengingatkan saya untuk membayar tagihan tepat waktu, jadi tidak ada lagi keterlambatan pembayaran terimakaaih PLN mobile",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 02:59:06",
    "text": "Aplikasi Listrik yg worth it, simple dan gak ribet. Fiturnya bisa buat beli token, ajukan tambah daya, simulasi pasang baru, cek tagihan, dan banyak promonya juga, solusi listrik dalam 1 genggaman, keren",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 02:44:38",
    "text": "Aplikasi PLN Mobile sangat responsif dan stabil. Saya tidak pernah mengalami masalah saat menggunakan aplikasi ini. Terimakasih, PLN !",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 02:32:11",
    "text": "baru bulan juni ini.kirim data selalu muncul notif pastikan kwh anda sdh sesuai dg id pelanggan yg anda masukkan. dicoba berkali2 tetap muncul begitu.jadi tdk bisa kirim data",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-24 02:31:16",
    "text": "Aplikasi yg sangat bagus, Promo nya juga sangat membantu, tolong promo nya jgn di daerah2 tertentu saja, buat lah nasional biar semua bisa merasakan manfaat nya, tks PLN 﫶",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 02:23:25",
    "text": "Sangat memudahkan dan banyak keuntungan, 1 aplikasi untuk semua, dapat pembayaran PLN, pengaduan, dan catat meter mandiri jadi gak takut lagi tagihan listrik gak sesuai. Mantap lah",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 02:16:05",
    "text": "Terimakasih pln mobile berkat aplikasi ini saya semakin mudah untuk membayar tagihan listrik , tagihan internet saya jadi lebih baik serta promo yang menarik bantak fungsi nya",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 02:15:43",
    "text": "Aplikasi yang bagus,membantu adanya gangguan listrik selain itu juga cepan resfon.Aflikasi ini bisa juga untuk migrasi,tambah daya,selain itu juga buat bayar tagihan listrik pun mudah",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 02:09:30",
    "text": "sangat sangat membantu, mempermudah pembelian token listrik, dan transaksi lainnya. terimakasih PLN sudah membuat aplikasi sekeren ini. semoga PLN semakin jaya !",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 01:59:33",
    "text": "Aplikasi sangat membantu sekali dalam urusan kelistrikan,pasang baru, tambah daya serta pengaduan semuanya jadi lebih mudah dengan pln mobile....",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 01:58:27",
    "text": "Aplikasi PLN Mobile sangat membantu saya, mulai dari pelaporan gangguan hingga berbagai macam transaksi menjadi lebih praktis dan mudah dilakukan.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 01:54:05",
    "text": "Update terbaru memberikan peforma aplikasi yang maksimal, bug yang terjadi sudah teratasi semua, mantap ☺",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 01:52:11",
    "text": "Aplikasi PLN Mobile semakin baik! Sekarang saya bisa beli token, bayar tagihan listrik, dan lapor gangguan tanpa harus ke kantor PLN. Respon layanan pengaduan cepat dan notifikasi pemadaman juga sangat informatif. Tampilan aplikasi user-friendly dan stabil. Terima kasih PLN sudah terus berinovasi untuk memudahkan pelanggan... PLN Terbaik. ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 01:41:00",
    "text": "Aplikasi yang sangat bermanfaat, sangat Recommended sekali biar ngurusin masalah kelistrikan gak pakai ribet. Kalau ada kendala pengaduan lewat aplikasi juga sangat fast response. Service pelanggannya maksimal. Aplikasi membatu,saat adanya gangguan listrik bisa langsung tracking dan cepat penanganan,juga informasi terbaru terkait pemadaman listrik,migrasi,tambah daya,tagihan pasang baru dsb. Tingkatkan terus aplikasinya,Terimakasih",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 01:20:21",
    "text": "aplikasi yang sangat user-friendly, informatif dan fleksibel, sangat recommended sekali biar ngurusin masalah kelistrikan enggak pakai ribet. Kalau ada kendala pengaduan lewat aplikasi juga sangat fast response, service pelanggannya maksimal. Aplikasi membantu saat adanya gangguan listrik bisa langsung tracking dan cepat penanganan, juga informasi terbaru terkait pemadaman listrik, migrasi, tambah daya, tagihan listrik, pasang baru dsb.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 00:58:16",
    "text": "PLN Mobile makin OK,, banyak fitur ditambahkan dan disempurnakan untuk mempermudah dan memberikan pengalaman yg luar bisa buat kami sebagai pengguna. terimakasih PLN",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 00:49:10",
    "text": "Aplikasi yg sangat memudahkan pelanggan PLN. Layanan PLN dalam satu genggaman. Pertahankan dan tingkatkan lagi. Terus kembangkan penambahan layanan dompet digital untuk aplikasi pln mobile. Maju PLN penerang Nusantara",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 00:36:38",
    "text": "aplikasi yang sangat wort it si untuk kaum milenial, untuk mengetahui keluhan listrikk, fiturnya juga banyakk, mantap PLN mobile",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 00:35:06",
    "text": "Aplikasi yang sangat bagus dan penuh Manfaat. Mempermudah dalam proses pelaporan gangguan, pemasangan baru, perubahan daya dan lain sebagainya yang berkaitan dengan kelistrikan. Semakin kesini semakin banyak lagi fitur-fitur yang keren ❤️. PLN Mobile The Best. 朗",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-24 00:25:16",
    "text": "terimakasih atas bantuan ya pln mobile dan saya senang mengenal apli kasi ini setelah ada ya apli kasi ini saya seng dan tidak repot2,, lagi apli kasi pln ini memang luar biasa dan bagi saya sndiri mantap ,,pln mobile,,",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-24 00:20:00",
    "text": "Untuk kelistrikan sudah lama banggah karena sudah di gunakan bertahun tahun ,apalagi sudah maju teknologi kita tidak susah payah karena ada PLN MOBILE.Terima kasih PLN MOBILE kami tidak rumit rumitnya gunakan aplikasi PLN MOBILE sudah sangat - sangat membantu untuk kegunaan kelistrikan...PLN MOBILE jaya selaluh...",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-23 18:28:05",
    "text": "aplikasi bagusss puollll ngebantu banget disaat mati listrik tiba tiba tengah malam langsung bikin pengaduan 5 menit langsung nyala terimakasih telah cepat merespon",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-23 15:56:12",
    "text": "maksudnya gmn ini : perangkat anda terdeteksi dalam kondisi tidak didukung (root,emulator,atau mode pengembang). gunakan perangkat asli dan non-modifikasi untuk melanjutkan. aneh hp saya difitnah pake root padahal sebelumnya normal2 aja dibuka",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-23 15:32:28",
    "text": "aneh.. hp ngga di root malah dianggap root.. sebelum ok ok aja.. skrng malah ngga bisa update.... - sdh bisa..harus matikan opsi developer. walaupun hp tdk di root.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-23 13:54:55",
    "text": "Pln Mobile selalu memberi kemudahan dan kenyamanan . Pln Mobile selalu memberi yg terbaik. Pln Mobile selalu dihati. Semua makin mudah karna PLN Mobile. Pln mobile top deh. Mantap pln mobile. sudah update yang terbaru semakin lengkap dan semakin mudah. terima kasih PLN mobile. segera update PLN mobile versi terbaru.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 12:30:24",
    "text": "aplikasi nya sangat membantu, saat ada gangguan listrik bisa langsung tracking dan cepat penanganan, juga informasi terbaru terkait pemadaman listrik, perubahan daya, dan masi banyak lainnya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-23 12:02:46",
    "text": "kenapa setelah update jadi ga bisa buka. dibilang perangkat tidak di dukung. di anggap root, emulator, atau mode pengembang. padahal hp masih bawaan pabrik ga di apa²kan. aneh.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-23 11:54:14",
    "text": "aplikasi yang sangat user-friendry,informatif dan fleksibel,sangat rocommended sekali biar ngurusin masalah kelistrikan enggak ribet.kalau ada pengaduan lewat aplikasi juga selalu siap melayani",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-23 11:53:16",
    "text": "Aplikasi yang sangat membantu baik dalam hal pelaporan gangguan, pasang baru, tambah daya dengan respon dan penanganan yg cepat, lebih mudah dan praktis, serta bisa cek dan bayar tagihan listrik okeeeeeeeeee lah pokonamah mantapsssPLN",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 11:45:17",
    "text": "Pln mobile sangat membantu kami, semua fitur kelistrikan tersedia, apapun jadi mudah jika buka pln mobile. terima kasih pln",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-23 11:43:13",
    "text": "pelayanan yang sangat memudahkan bagi masyarakat banyak baik itu buat pengaduan atau pun keluhan dan juga bisa proses beli token lewat aplikasi pln mobil.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-23 11:28:08",
    "text": "Alhamdulillah aplikasinya semakin berkembang dengan menu yang semakin mudah dan tampilan yang lebih menarik dan modern. Semua jadi lebih gampang dan fleksibel di aplikasi ini.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-23 10:31:48",
    "text": "kenapa sekarang ngak bisa di buka saya pakai hp lamayg biasa buka ngak bisa pake hp baru juga ngak bisa respon(perangkat anda dalam kondisi tidak didukung\"\"root emulator atau mode pengembang,",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-23 10:25:23",
    "text": "tolong solusi ny buka aplikasi PLN mobile jdi ada keterangan perangkat tidak di dukung, maksud ny apa? saya sudah coba instal ulang tetap tidak bisa, sebelum ny pke PLN mobile tidak ada kendala, mohon bantuan ny .",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-23 10:06:51",
    "text": "Aplikasi yg cukup membantu. Masalah yang awalnya tiba2 gak bisa isi token jdi langsung tertangani setelah laporan lewat pln mobile ini.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-23 09:01:46",
    "text": "pln mobile cara cepat n mudah dlm melakukan transaksi pembelian token n pembayaran rekening listrik serta melaporkan setiap gangguan padam listrik lebih cepat.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-23 08:35:00",
    "text": "Aplikasi sangat membantu baik untuk top up token pulsa listrik ,perubahan daya dll, pokoknya rekomended .",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 08:29:27",
    "text": "Aplikasinya sangat mudah digunakan dan sangat banyak manfaat.Respon petugas jg sangat cepat saat lapor pengaduan. Terimakasih PLN",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-23 07:51:21",
    "text": "aplikasi sangat membantu banyak ivent menarik dan banyak vocer gratis sangat rekomended banget..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 07:39:03",
    "text": "Aplikasi yg sangat berguna, informasi pemadaman ada notifikasinya, bisa pembelian token, pengajuan PD bisa dapet promo, pengaduan jika ada gangguan listrik. Semua dalam satu genggaman, Thank's PLN Mobile ",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-23 07:13:37",
    "text": "Aplikasinya sangat membantu saya dalam perihal kelistrikan, fiturnya juga sangat menarik, makin banyak event event keren serta promo yang menarik, ditambah design design dan tampilannya udah semakin menarik, keren PLN Mobile sukses terus yaaa",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 07:07:49",
    "text": "Dengan adanya pln mobile ini bisa membantu dalam hal pembelian token , tagihan listrik , pasang baru dan tambah daya bisa menjadi lebih mudah dan cepat",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-23 06:53:46",
    "text": "Aplikasi PLN mobile sangat membantu sekali dalam mengurus kelistrikan dirumah. Terimakasih PLN sudah menghadirkan inovasi ini, sekarang saya tidak kawatir lagi jika ada masalah kelistrikan.... pokonya joss....",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-23 06:47:08",
    "text": "Aplikasi yg sangat membantu, skrng tidak perlu lagi datang ke kantor PLN, cukup dari aplikasi ini semua kebutuhan kelistrikan bisa langsung teratasi. Terima kasih PLN.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-23 06:35:12",
    "text": "Aplikasi PLN Mobile sangat membantu! Fitur-fiturnya lengkap dan mudah digunakan, mulai dari pembelian token, pembayaran tagihan, hingga pelaporan gangguan. Tampilan aplikasinya user-friendly dan respons cepat dari tim PLN sangat saya apresiasi. Semoga aplikasi ini terus berkembang dan semakin memudahkan masyarakat dalam mengakses layanan kelistrikan. Terima kasih PLN atas pelayanannya yang semakin baik dan semoga semakin sukses terus berinovasi demi kepuasan pelanggan.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 06:26:26",
    "text": "pln mobile dengan cara cepat terhubung dgn pln dan sangat mudah untuk bertransaksi pembelian token listrik dan pembayaran rekening listrik ..pengaduan gangguan cepat respon..",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-23 06:14:31",
    "text": "kenapa tiba2 aplikasi nya tidak bisa di buka. saya download ulang jg tidak bisa di buka. gimana ni min. mau foto meteran ni gmn cara nya. tolong penjelasan nya",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-23 06:13:23",
    "text": "Aplikasinya bagus, sangat membntu saat ada gangguan,responnya cepat. PLN ok",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 06:10:27",
    "text": "Tiba2 eror katanya perangkat saya tidak bisa d gunakan lagi, gara2 d root / pakai opsi pengembang,,, padahal sy gk aneh2in hp saya",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-23 05:31:03",
    "text": "dengan adanya pln mobile urusan kelistrikan jadi lebih mudah,apa lagi ada swacam jadi kita bisa tau estimasi pembayaran tagihan listrik bulan depan, pln mobile mantap ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 05:20:31",
    "text": "Aplikasi PLN Mobile sangat membantu! Mulai dari cek tagihan, beli token, sampai lapor gangguan sekarang bisa langsung lewat HP. Gak perlu antre atau telpon CS lagi. Fiturnya lengkap dan user-friendly banget! ⚡",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 05:11:13",
    "text": "kami merasa nyaman ada nya aplikasi PLN mobil.seluruh plg PLN trasa terbantu dengan aplikasi inih. sangat mudah dan luar biasa",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 05:01:25",
    "text": "Pln mobile semakin mudah digunakan,transaki token skrg bisa dimulai dari 5000 dan prosesnya cepat.fitur swacam dengan estimasi tagihan jg sangat membantu dan ada lagi fitur2 yg lain yg sangat membantu pelanggan listrik pln ..pln mobil keren ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-23 04:51:33",
    "text": "dengan adanya aplikasi pln mobile. sangat mudah dalam proses pembelian token, pelayanan gangguan, dan masih banyak fitur lain yang bisa di akses",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-23 04:41:02",
    "text": "tetangga saya bingung mau lihat tagihan rekening listriknya, Alhamdulillah akhirnya saya arahkan klik aplikasi PLN mobile, akhirnya dia dapat lihat tagihan listriknya setiap bulan dan pengaduan lainnya. terima kasih PLN mobile.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-23 04:36:36",
    "text": "dari awal pake ini aman2 aja terakhir juga bayar lewat apk ini.. tapi ini pas mau catat meter tak buka apk nya kok muncul keterangan hp tidak mendukung padahal dr awal pakai hp yg sama dan tidak ada root dll masih bawaan pabrik kenapa ini? tolong dibantu harus gimana ini...",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-23 04:06:36",
    "text": "saya mengapresiasi aplikasi ini, tentu ini adalah inovasi luar biasa dan sangat membantu kinerja serta pelayanan,APLIKASI yang sangat membantu.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 04:02:30",
    "text": "Aplikasi yang Sangat membantu, semua jadi lebih mudah untuk melakukan pembayaran, cek tagihan dll. MUANTAPPP !!! Di thn 2025 makin banyak fitur baru dipermudah lagi semua urusan keliatriikaan lewat pln mobile. Keeerrreeeennnn. sangat terbantu sekalii.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 03:56:08",
    "text": "Aplikasi yang sangat bagus dan sangat membantu dalam pelaporan gangguan, pembelian token listrik, pembayaran rekening listrik,pemasangan baru dan tambah daya serta banyak promo menarik menanti... Mempermudah urusan kelistrikan dan mendapatkan informasi kelistrikan baik dari pemeliharaan dan gangguan yang sangat update....",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-23 03:49:51",
    "text": "aplikasi ini sangat membantu sekali,karna dengan adanya pln mobile ini segala kendala listrik yg ada dirumah kita jd sangat mudah kita adukan disni,dengan respon yg sangat cepat dan tepat. PLN jaya selalu ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 03:43:06",
    "text": "pln mobile bukan cuma aplikasi. sangat membantu waktu dan tenaga, enggak pakek ribet semua urusan listrik tinggal klik. pln mobile",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-23 03:39:58",
    "text": "Aplikasi yang membantu memudahkan apabila ada gangguan listrik, cepat . tepat. dan tanggap. terima kasih PLN mobile.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 03:32:58",
    "text": "Bagus..bermanfaat, semakin mudah dan pas respon, guuud guud guud, mantap bener pokoke....!!!!! Tingkatkan terus..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 03:29:01",
    "text": "Mantap, ini adalah aplikasi yang sangat2 direkomendasikan untuk memudahkan pelanggan PLN. Mainkan jari dan segala urusan lansung beres. Akan saya rekomendasikan untuk kerabat dan komunitas.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 03:28:20",
    "text": "bersama pln mobile semua teratasi masalah kelistrikan yg mencakup pelayanan gangguan listrik,tagihan rekening dan pelayanan psg baru,semua terigrasi dgn satu aplikasi pln mobile,tks pln mobile semua menjadi lebih mudah.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-23 03:21:47",
    "text": "kami berterima kasih atas semua fitur yang tersedia pada pln mobile sehingga kami mudah melakukan transaksi waktu pembayaran. sekali lagi terimakasih banyak semoga pln mobile sukses selalu.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 03:21:29",
    "text": "Aplikasinya sangat membantu kalau ada kendala masalah listrik pengajuan lewat PLN Mobile langsung direspon dengan cepat, Fiturnya juga lengkap Pembelian token listrik, tagihan, tambah daya, dan pemasangan baru bisa lebih mudah dengan PLN Mobile... ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 03:13:59",
    "text": "aplikasi sudah bagus. hanya perbaiki lagi dilayanan jaringan servernya.. kadang masih suka error dan lama.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 03:00:51",
    "text": "Semua semakin mudah... Lapor masalah kelistrikan.... Melihat tagihan listrik... Perkiraan berapa hari lagi token listrik habis... Proses pasang baru... Proses tambah daya.... Hanya dengan satu aplikasi ini... Kita hanya perlu kouta bukan pulsa....dan banyak hadiah menarik bila beruntung...kemudahan ada di tangan pelanggan.......... Segera Install PLN MOBILE.sangat memudahkan....",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-23 03:00:16",
    "text": "Terimakasih Aplikasinya sangat membantu bisa cek tagihan listrik, beli token, dan lapor gangguan dengan mudah.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 02:54:58",
    "text": "aplikasi yg mudah digunakan baik untuk peganduan gangguan,transaksi pembelian token,perubahan daya n pasang baru..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 02:41:20",
    "text": "kenapa tidak bisa muncul nama dan alamat lengkap jika cek id token, kalau bisa tiap cek id pln pra bayar dan pasca bayar bisa muncul semua identitas dan alamat konsumen lengkap",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-23 02:28:39",
    "text": "aplikasi ini sangat membantu, akan tetapi kurang membantu untuk via live chat nya karna yang di suruhnya terlalu ribet..",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-23 02:24:00",
    "text": "Mohon dengan sangat perbaikannya, PIN sudah benar inputannya dianggap salah. Setelah diganti pun juga terkadang dianggap salah. Ini terjadi setelah log out dan mau login kembali. Ada apa ini ?",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-23 02:22:05",
    "text": "⭐️⭐️⭐️⭐️⭐️ Dengan melalui PLN MOBILE, kami sekarang sudah dapat bertransaksi pembelian token listrik prabayar jadi lebih mudah, hemat waktu tanpa harus ke PPOB atau sejenisnya, dengan fitur sWacam juga pencatatan stand meter bisa dilakukan sendiri & langsung tertera estimasi biayanya, sudah sangat membantu, fitur2 lain di aplikasi PLN Mobile juga sdh lengkap juga sdh ada penambahan menu SPKLU",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 01:59:12",
    "text": "Mereka yang telah dijauhkan oleh Allah darimu, janganlah kamu mencoba berusaha untuk membawanya kembali. kecuali PLN MOBILE fitur yg lengkap dgn segala kemudahan tentang permasaah listrik:)",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 01:56:29",
    "text": "Aplikasi yang sangat membantu bgt... Praktis, sat set dan gak ribet. Fitur layanan lainnya juga lengkap banget di PLN Mobile. Thanks PLN terbaik!",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 01:54:06",
    "text": "setelah diupdate terdapat masalah disebabkan kondisi perangkat tdk di dukung karena sdh di root dan lain sebagainya. padahal Perangkat saya sesuai settingan pabrikan atau bawaan asli.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-23 01:53:43",
    "text": "Makin gampang sekarang mau beli token, bayar listrik ataupun buat tambah daya listrik. Tinggal klik PLN Mobile, semua makin mudah",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-23 01:37:57",
    "text": "awalnya mempermudah..sekarang mempersulit. karena app ga bs dibuka, muncul notif perangkat anda dalam mode pengembang silahkan gunakan app asli.. pdhal sdah uninstal dan instal ulang,klo bgtu khn namanya fitnah dan ,wong saya download nya di playstore asli..",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-23 01:26:12",
    "text": "App PLN mobile memudahkan saya bertransaksi pembelian token maupun pembayaran tagihan bulanan, saya juga bisa Swacam kWh meter setiap bulan agar bisa memantau pemakaian listrik saya sendiri. mantap PLN Mobile",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-23 00:35:36",
    "text": "Pln mobil ok.selain pengaduan pitur nya cukup lengkap,bisa pasang baru dan tambah daya,multi guna pokoknya yg jls pln mobil keren lah PLN Mobil terbaik ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-23 00:21:14",
    "text": "aplikasi yg bagus, semua jadi lebih mudah terutama untuk pembelian token pasang baru dan juga tambah daya di rumah dan juga laporan gangguan jadi lebih cepat penanganan nya....",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-23 00:17:58",
    "text": "Aplikasinya makin bagus aja, Sekarang kalau mau buat laporan keluhan gampang banget, dan yang pasti lebih simpel dan bisa pantau progressnya. Aplikasinya sudah makin banyak fiturnya. Semoga akan semakin banyak tambahan fitur yang bisa mempermudah pelanggan. Sukses terus untuk PLN mantap ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-23 00:04:17",
    "text": "aplikasi PLN mobile sangat mudah membantu proses tentang listrik, seperti tambah daya, pasang baru, sampai ada gangguan bisa juga lewat aplikasi ini.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-22 23:46:10",
    "text": "Aplikasi PLN sangat membantu kami dengan pilihan berbagai fitur2 baru di aplikasi PLN Mobile.. pengaduan keluhan/gangguan listrik di aplikasi lebih cepat ditangani petugas pln. proses tambah daya juga tinggal daftar di aplikasi dan langsung dilayani petugas pln",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-22 23:43:39",
    "text": "Buruan pakai aplikasi PLN Mobile, selain mudah digunakan, banyak juga fitur fiturnya loh.. seneng banget pake aplikasi ini. PLN Terbaik.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-22 23:41:40",
    "text": "PLN Mobile semakin diupdate semakin oke fiturnya. yg saya suka beli token listrik selalu lewat PLN Mobile mudah banget soalnya bayar pakai dompet digital..gampang banget..",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-22 22:28:31",
    "text": "Setelah Update 23 Juni 2025, Aplikasi jadi gak bisa di buka (Perangkat Tidak di dukung ..... Gunakan Perangkat Asli dan non modifikasi) Padahal hape masih asli gak pernah dk root",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-22 18:09:24",
    "text": "awalnya aman2 ajja, suka banget, Gerak Cepat klo ada laporan listrik padam, sangat membantu sekali.. pake PLN Mobile Solusinya,, padahal pake Aplikasi ini udah lama banget, lebih dari setahun.. ehh tiba² gak bisa di buka, semenjak di update 'Perangkat Anda terdeteksi dalam kondisi tidak di dukung'",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-22 18:03:44",
    "text": "Min Usul jika bisa tambahkan menu sisa token listrik dan tambah alaram jika token listrik mendeketi habis. karena saya sering keluar kota jadi kita tidak tau bahwa dirumah mati lampu habis token listrik.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-22 17:18:36",
    "text": "Tidak bisa buka aplikasi tiba2, katanya dalam metode root atau metode pengembang. Padahal gak di root hpnya. PARAH INI APLIKASI BIASANYA BISA BELI TOKEN TIBA2 DI FITNAH",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-22 16:24:29",
    "text": "abis update malah ga bisa login via gmail. login via nomer hp, suruh hub cs. makin merepotkan aja",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-22 14:30:41",
    "text": "kalau untuk pembayaran dan pembelian token listrik sangat mudah dan cepat serta banyak pilihan pembayaran mulai dari bank sampai e-wallet. cuman untuk pengajuan memasang kilometer baru sangat lama menunggu persetujuan verifikasi PLM unit. Semoga bisa di perbaiki dan lebih evisien serta lebih cepat dalam semua proses *konsumen senang devloper pun tenang*",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-22 14:26:08",
    "text": "hallo PLN Mobile,, makasih ya atas layanannya semua transaksi menjadi mudah,, dan banyak sekali promo2 nya.. semoga makin maju ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-22 13:04:27",
    "text": "versi yang sekarang lebih mudah, terutama ketika gangguan langsung bisa laporan via live chat, dan pembelian token sangat cepat. Semoga PLN mobile tetap lebih baik selanjutnya",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-22 12:37:14",
    "text": "Aplikasi yang selalu berbenah untuk memaksimal kan penggunaannya..semoga PLN mobile bisa terus continue melayani electrizen..trimkasih PLN mobile..semakin sukses dan berjayadengan pln mobile semua jadi mudah.ayo download aplikasi pln mobile juga..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-22 12:24:50",
    "text": "Alhamdulillah sekarang lagi promo penambahan daya. Aplikasi yg memudahkan untuk pembelian token dan pembayaran tagihan listrik. buat yg meteran nya ada tulisan periksa bisa juga melapor pakai aplikasi ini, jadi mempermudah dan simple. pakai mandiri juga lebih murah.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-22 11:41:43",
    "text": "Aplikasinya sangat membant dan bagus ,user friendly juga rekomendasi pokoknya , beli token jadi gk repot , pelayanan fast respon mantep betul, Terima kasih PLN Mobile",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-22 11:10:49",
    "text": "PLN Mobile apk yg sangat mebantu dari mulai info dan menu2 yg di aplikasi ini sangat membantu dan memudahkan penggunanya, dan gak jadi ketinggalan untuk info2 kelistrikan selain itu juga menginformasik event2 yg ada, mantap pokoknya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-22 11:08:29",
    "text": "PLN mobile ini sangat membantu sekali meskipun pelanggan sedang rebahan. Byk sekali menu di aplikasi INI dari prabayar, pascabayar, registrasi Niaga, Info pemadaman, pembelian token, pembayaran listrik pascabayar sampe pembayaran tagihan NON Taglis. Jadi segera download aplikasi INI dan jangan lupa lakukan verifikasi AKUN setelah di download agar kita lebih mudah mengakses semua layanan yang berkaitan dengan PLN. Semangat 拾",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-22 10:57:44",
    "text": "Aplikasi PLN mobile yang sangat membantu dan mempermudah mengatasi masalah pelanggan. selalu update versi terbaru dan banyak fitur-fitur yang keren untuk meningkatkan layanan. Terimakasih PLN semoga jaya selalu.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-22 09:54:13",
    "text": "aplikasinya sangat lengkap, selain untuk pmbelian token dan pengaduan juga bisa untuk pengajuan pasang listrik serta tambah daya,",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-22 09:26:44",
    "text": "Dengan update an yang terbaru versi 71 skrg makin mantab ada juga promo untuk keringanan tambah daya mantab, serta makin mudah buat pengaduan pemadaman.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-22 09:06:26",
    "text": "aplikasin PLN mobile setelah ada update kenapa ada saat di buka tidak bisa ya..ada notifikasi nya perangkat anda terdeteksi dalam kondisi tidak didukung (root, emulator,atau model pengembang )gunakan perangkat asli atau non -modifikasi untuk melanjutkan padahal sebelumnya hp sy tidak ada masalah dengan PLN mobile nya t mohon penjelasannya tks",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-22 08:54:47",
    "text": "Pln mobile aplikasi sangat bagus, fikturnya cukup banyak, mudah di gunakan.. dan segala urusan kelistrikan semakin mudah,.trimakasih",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-22 08:49:30",
    "text": "Aplikasinya bagus tapi listrik belakangan sering padam tanpa pemberitahuan bahkan hari ini dari jam.8 sampai saat ini jam.3.45 belum nyala, saya saat pagi sudah lapor via aplikasi ini tidak ada respo n dan lapor ulang barusan jam.3.37 masih tidak ada respon,, kalo memang mau ada pemadaman dikabarin sebelumnya jadi pekerjaan kami yang sehari-hari membutuhkan listrik bisa antisipasi mencari sewaan generator.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-22 08:11:09",
    "text": "Semua transaksi bayar2 dan lainnya semakin mudah hanya lewat genggaman hp, tinggl klik dan klik langsung beres, makasih PLN Mobile. Sukses selalu y",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-22 06:40:37",
    "text": "ini kenapa tiba tiba buka aplikasi ada tulisan seperti ini? \"\"Perangkat Tidak Didukung\"\" Perangkat anda terdeteksi dalam kondisi tidak didukung (root, emulator, atau mode pengembang. gunakan perangkat asli dan non-modifikasi untuk melanjutkan. dari aplikasi di sarankan hapus cache, eh data saya malah sebagian ke hapus.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-22 06:14:44",
    "text": "Aplikasinya bagus.. banyak info promo tambah daya dan even2 lain'y.. bnyk fitur yg sangat membantu ttg kelistrikan dan mempermudah untuk pengaduan..",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-22 05:08:04",
    "text": "sudah di-update malah terdapat tulisan perangkat anda terdeteksi TDK didukung ,gunakan perangkat asli atau dan non modifikasi untuk melanjutkan..jgn di update kawan kawan.parah",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-22 04:31:32",
    "text": "kenapa setelah di update jadi ga bisa dibuka, heran saya. \"\"Perangkat Tidak Didukung Perangkat Anda terdeteksi dalam kondisi tidak didukung (root, emulator, atau mode pengembang). Gunakan perangkat asli dan non-modifikasi untuk melanjutkan.\"\" tindakan yg sudah dilakukan clear cache sampai uninstall aplikasi tapi tetap tidak bisa dibuka.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-22 03:43:10",
    "text": "aplikasi sangat berguna di kala kehabisan token dan dpat juga melakukan pengajuan seperti tambah daya dan lainnya . udh gtu suka ada promo mantap pokonya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-22 03:09:56",
    "text": "Aplikasiny sudah sgt lengkap, fiturny sdh sangat banyak .. urusan soal PLN gak perlu dtg ke kantor lagi .. sangat membantu",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-22 01:50:50",
    "text": "Aplikasi mudah digunakan, fitur lengkap, pembayaran mudah dan proses pengaduan layanan sangat cepat diprosesnya.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-22 01:12:34",
    "text": "keren minnn.. Tambahin info kwh yg didapat saat proses pembelian di aplikasi min. PLN keren.. APLIKASI ini sgt membantu, murah & pelayanan pln fastrespon. Mantabz.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-22 01:11:57",
    "text": "Dengan pln mobile,pelanggan dapat memiliki akses yg lebih mudah dan cepat dalam berinteraksi dgn pln,Sehingga membantu mengurangi waktu tunggu dan meminimalisir kebutuhan untuk mengunjungi kantor pln secara fisik.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-22 00:33:01",
    "text": "Mantap, beli token listrik ga kena biaya admin. Dapat update bila ada gangguan dan pemeliharaan kelistrikan juga. Dan sekarang fiturnya makin lengkap nih, ada spklu juga jadi ga bingung mau charging mobil dan motor listrik. Kereeen dan mantap. Semoga PLN makin jaya, mantap yes yes yes",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-21 23:36:37",
    "text": "Aplikasi yg sangat bagus dan bermaanfaat mempermudah kami untuk ijin pasang baru, tambah daya terus ada promo... dan juga bisa buat pengaduan listrik yg rusak...",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-21 22:15:24",
    "text": "Makin ke sini, PLN Mobile makin keren! Aplikasi ini bener-bener ngebantu banget! Mau beli token, cek tagihan, lapor gangguan, sampai urus tambah daya semua bisa dari HP aja,. Praktis banget!  Tampilannya juga enak dilihat dan gampang dipahami. Nggak ribet, nggak bikin bingung. Yang paling aku suka, ada fitur catat meter sendiri, jadi bisa lebih hemat karena tagihannya sesuai pemakaian.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-21 17:17:22",
    "text": "Aplikasi yang sangat user friendly, informatif dan fleksibel. selain mengatasi tentang kelistrikan info simulasi tambah daya dan pasang baru juga ada. Sukses terus PLN",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-21 16:59:56",
    "text": "Isi token jadi lebih mudah, Pengaduan mati lampu dan keluhan lainnya langsung via aplikasi PLN Mobile. Banyak promo menarik lainnya. Bisa beli kebutuhan lainnya. ",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-21 16:47:59",
    "text": "Dengan PLN Mobile saya dapat banyak kemudahan urusan listriknya, seperti Beli token listrik, melakukan pengaduan, mengajukan pasang baru dan tambah daya dengan mudah. PLN Mobile membuat semua urusan Listrik jadi mudah. Terima kasih PLN. PLN TERBAIK... ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-21 15:41:55",
    "text": "Terimakasih PLN, dengan Aplikasi PLN Mobile versi terbaru akses makin cepat, semua makin mudah, lengkap, makin murah & makin cuan.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-21 15:41:51",
    "text": "Aplikasinya ngebantu banget, apalagi pas lagi buru-buru bayar listrik atau cek tagihan gituu, tinggal buka doang. Gak perlu drama keluar rumah dengg praktis ya yukk cobain geh來",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-21 15:10:13",
    "text": "Dengan aplikasi ini semua bisa dlakukan dr tambah daya, pasang baru, laporan gangguan, pembelian token, ada juga marketplacenya. sangat mudah dan cepat. terima kasih pln mobile",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-21 14:32:57",
    "text": "Aplikasinya sangat membantu sekali..fitur nya lengkap, bagus, dan sangat mudah sekali. Penanganan dari petugas juga cepat setelah melapor ke PLN mobile, petugasnya paham betul kelistrikan dan ramah..best of the best daahh PLN..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-21 14:31:19",
    "text": "Aplikasi PLN Mobile sangat membantu dan mempermudah, apalagi selalu didukung dengan fitur fitur terbarunya. Pln mobile terus tingkatkan kualitasmu.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-21 14:30:09",
    "text": "Aplikasi yang sangat membantu dalam hal kelistrikan yg didukung dg fitur2 yv lbh lengkap.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-21 13:55:48",
    "text": "Bismillah.. Bagus keren aplikasinya terbaik dan cepat respon...tetap fokus semangat dan istiqomah.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-21 13:36:11",
    "text": "Mantaap sekali aplikasi mudah penggunaannya dan sangat membantu sekali. Serta sdh ada menu utk pembelian Renewble energy certificate.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-21 13:24:14",
    "text": "Aplikasi PLN MOBILE sangat² bermanfaat & membantu bgt. Fiturny lengkap n aksesnya makin mudah & cepat... Mantap...!!!",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-21 13:09:07",
    "text": "Meyuhui meyuhui , laporan gangguan , pendaftaran , cukup dg PLN Mobile. Semua makin mudah lah wey. Keren top banget mantab puol..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-21 12:56:27",
    "text": "aplikasinya memudahkan pengguna untuk melaporkan gangguan dan keluhan kelistrikan. serta program menarik seperti promo tambah daya dapat dilihat pada aplikasi ini.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-21 12:53:10",
    "text": "Fitur semakin lengkap, memudahkan saya untuk mengakses fitur nya, dan sangat\"\" efektif dan user friendly banget ini mah",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-21 12:38:06",
    "text": "Aplikasi ini sangat membantu kalau ada kendala masalah listrik pengaduan lewat PLN mobile langsung di respon dengan cepat. Fiturnya juga lengkap mulai beli token listrik, tagihan, tambah daya, pemasangan baru bisa lewat aplikasi jadi lebih muda, tingkatkan terus pelayanannya",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-21 12:18:17",
    "text": "makasih banget PLN Mobile, aplikasi ini sangat membantu untuk lapor gangguan, gk harus ngabisin pulsa buat telepon, terus bisa dimonitor udah sampe mana petugasnya, mantab ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-21 10:31:13",
    "text": "kenapa sudah sering berhasil melakukan pembelian Token listrik di Aplikasi, malah sekarang dibuka malah nggak bisa... keterangan tidak didukung perangkat....padahal sudah sering di Perbarui",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-21 09:51:19",
    "text": "Di update malah gak bisa di buka katanya perangkat tidak didukung di mode pengembang padahal di pengaturan mode pengembang tidak aku aktifkan dan harus perangkat asli sedangkan perangkat aku gak aku apa apain gimana nih dev mau bayar listrik lewat aplikasi juga",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-21 08:31:56",
    "text": "aplikasi sangat bagus sangat membantu dalam maslah kelistrikan....pelayanan cepat, petugas ramah,,,,aplikasi mudah di digunakan banyak fitur seperti pembayaran, pengaduan, ubah daya,,,sambung baru, dsbpokoknya sangat bermanfaat buat saya terima kasih PLN MOBILE,,semoga semakin sukses,terima kasih.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-21 06:02:51",
    "text": "aplikasi ini sangat membantu sekali..segalanya jadi mudah urusan listrik jado simpel..terimakasih pln terimakasih juga petugas pln nya yg ramah dan fast respond..sukses buat semuanya",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-21 00:24:05",
    "text": "kak kenapa ya waktu lagi ngisi data tiba tiba keluar dari aplikasi , bikin gak selesai ngisi datanya, tolong solusinya ..",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-20 12:15:02",
    "text": "klo hub CS gampang & komplain lgsung ditanggapi,, tetapi sya mau pasang daftar pasang meteran baru tp susah lama nunggu verifikasi dari PLN Unit nya.. hampir 1 bukan blm ada konfirmasi",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-20 07:42:14",
    "text": "Aplikasi PLN mobile sangat baik dan membantu, memudahkan konsumen dalam melihat tagihan listrik dan pembayaran tagihan listrik.. terdapat fitur pemberitahuan pemadaman.. PLN mobile sangat bagus.. ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-20 07:36:45",
    "text": "aplikasi pln mobile ini sangat memudahkan kita mengakses layanan kelistrikan PLN seperti bayar listrik atau mengadu ketika ada gangguan",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-20 07:02:50",
    "text": "Mantap aplikasi a.. Bisa d percaya,,, blm ada transaksi sy yg gagal d sini.. Ayo dwonload segera tmn2.. Pasti tdk ke cewa dgn apk ini.. Luar biasa mantap... Sy kasi bintang ⭐⭐⭐⭐⭐ untk apk ini..",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-20 06:38:58",
    "text": "aplikasi yang sangat membantu, laporan jadi mudah ketika ada gangguan listrik PLN, layanan kelistrikan sekarang jd mudah, hanya lewat handphone tanpa perlu datang ke kantor PLN, terimakasih",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-20 04:44:46",
    "text": "aplikasi yg mudah digunakan,seperti rambah daya,pasang baru satu pintu dan pembayaran listrik pun sangat mudah dan praktis,kemudian dari sisi gangguan pun sangat cepat teratasi",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-20 03:04:21",
    "text": "aplikasinya sangat membantu,mudah di gunakan, dan semua kebutuhan listrik bisa di akses dalam satu aplikasi,lebih mudah untuk membeli token listrik dan membayar tagihan listrik,serta bila ada ada masalah lebih mudah untuk mengajukan pengaduan sangan fast respon dan cepat penanganannya",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-20 02:46:53",
    "text": "aplikasinya bagus ngga lemot, membantu banget buat bayar listrik dan sebagainya jadi cuman perlu bayar lewat HP saja. sangat membantu aplikasinya ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-20 02:35:55",
    "text": "apk sudah bagus untuk fitur-fiturnya, tetapi cuma di sistem servernya yng masih jadi kendala , jadi server sering error, loading lama . semoga apk semakin canggih dan lancar untuk penggunaannya terimakasih PLN dgn semua kemudahan layanan yang include di PLN MOBILE. TERBAIK -\"\" Have a nice day'",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-20 02:02:53",
    "text": "pengajuannya bener mudah, cuma informasi terkait ketersedian antara pasca dan prabayar ga jelas, giliran pilih prabayar ternyata di layanan itu cuma tersedia pasca bayar, ga bs lgsg pindah laporan ke pasca, harus pengembalian dana maks 3bulan, dan pengajuan lagi, mau cepet tapi jadi ribet",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-20 01:41:57",
    "text": "Aplikasi yang sangat membantu! Kami bisa melakukan pengaduan terkait listrik tanpa perlu datang langsung ke kantor PLN. Alhamdulillah, petugas PLN merespons dengan cepat dan menyelesaikan tugasnya dengan baik. Terima kasih PLN! ⚡",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-20 00:35:14",
    "text": "kenapa apk nya gk bisa dibuka malah muncul kalo hp sy tidak mendukung pdhal dulu pernah pake di hp yg sama email sama nomer pun jg sama tolong penjelasan nya",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-20 00:15:16",
    "text": "Aktifkan dong QRIS nya biar lebih mudah dan mendukung program pemerintah serta jangan minim bonus ataupun point soalnya pake ngak pernah dapat point, sepertinya standard point untuk menengah keatas",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-19 23:43:12",
    "text": "terbaik dan semakin di depan, mengatasi masalah kelistrikan, bisa permohonan pasang baru tambah daya, makin transparan..",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-19 14:06:11",
    "text": "aplikasi ada reward point tapi pas mau di tukar tidak tersedia.. padahal point sudah memenuhi kriteria barang terutama kompor listrik,, cape cape ngumpulin point.. mhon di perbanyak stok reward nya... biar gk php..",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-19 12:30:45",
    "text": "Aplikasi yang sangat bermanfaat sekali untuk masalah kelistrikan, membeli token listrik, keluhan gangguan mati lampu dan lainnya. Sangat membantu sekali melihat berapa tagihan bulanan menggunakan menu swacam.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-19 12:19:04",
    "text": "bintang berubah , aplikasi belum selesai pengaduan , hang kembali ke home , pengaduan yang sudah masuk di batalkan dengan alasan nggak jelas... Joss ,tindak lanjut yang memuaskan . semoga kedepannya lancar jaya . aplikasi tolong di perbaiki jangan terlalu berat, biar nggak back home saat pengaduan. makasih",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-19 09:28:13",
    "text": "Oke bagus permudah laporan. Pelayanan oke cepat teratasi. Fitur Aplikasi semakin komplit mempermudah buat laporan,pembayaran prubahan daya atau layanan lainya yg berkaitan dgn kelistrikan. Layanan dgn apk yg bagus",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-19 09:10:24",
    "text": "saya sangat merasa kecewa dgn pelayanan pln untuk pemasangan baru dr tgl 8 april hingga sampai saat ini pemasangan KWH yg saya ajukan via online belum jg di pasangkan dirumah saya padahal pembayaran sudah sy lunasi ,.setiap sy tlpn cs dengan alasan bahan matreal belum ada,tp kenapa tetangga saya pengajuan melaluai maklar / ofline belum seminggu kwh sudah terpasang katanya matreal tdk ada .jd buat yg mau pasang kwh baru jgn melalui online karna proses pemasangan kwhnya sangat lama ....!!!!",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-19 08:10:48",
    "text": "PLN Mobil adalah aplikasi Pelayanan PLN yang saat ini semakin memudahkan pelanggan dan cepat ditanggapi. Banyak hal didalamnya seperti laporan keluhan,laporan Gangguan, tambah daya, pasang baru, beli token, layanan SPKLU dan Layanan Baca Meter Mandiri. Semua bisa dilakukan lewat aplikasi PLN MOBILE.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-19 07:49:46",
    "text": "terimakasih PLN sudah meluncurkan aplikasi PLN Mobile. Dengan aplikasi ini sangat membantu kami yg jauh dr rumah, jadi bisa memantau tagihan listrik walau terkendala jarak. Dan banyak fungsi dr PLN mobile yg membantu.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-19 07:13:56",
    "text": "Aplikasi ini sangat membantu dan berguna.. memberi kemudahan dan super praktis, sangat simpel dan hemat waktu karna bisa diakses kapanpun dan dimanapun... tinggal masuk PLN Mobile aja. Terimakasih PLN telah memberi penerangan dan semoga kedepannya semakin handal.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-19 05:14:58",
    "text": "kasih bintang 3 dulu, takut bintang 5 nanti terlalu bahagia jadi aplikasinya ngga jalan. lebih ditingkatin lagi fitur di dlm aplikasinya, sudah sedikit baik tapi blm baik baik banget. tingkatin lagi pokoknya, makasih",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-19 04:41:49",
    "text": "dengan apk ini, saya sangat terbantu dengan fitur² yg ada seperti pengajuan pasang baru, tambah daya, dan pengajuan gangguan pun sangat cepat, kemudian petugas ramah semua Congrats PLN",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-19 03:36:11",
    "text": "Kemarin ada kesalahan rating 1 dikarenakan adanya mengira petugas tidak datang² karena saya buat pengaduan kabel listrik menjuntai kebawah, tetapi sudah ada koordinasi cepat oleh petugas dan akan segera ditangani. thanks.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-19 03:28:09",
    "text": "Aplikasi yg sangat bagus dan berguna. Bisa untuk pasang baru , tambah saya dan imigrasi. Bisa juga penyambungan listrik. mantap ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-18 12:50:23",
    "text": "aplikasinya sangat keren, sangat memudahkan urusan kami yang berkaitan dengan PLN di aplikasi ini kami bisa bayar tagihan, menyampaikan keluhan dan bisa membuat pengaduan ketika ada gangguannya listrik di rumahnya kami Terima kasih PLN dan semoga tetap kaya ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-18 12:22:13",
    "text": "terimakasih untuk respon yang cepat dan pelayanan yang baik, sehingga keluhan mati listrik akibat meteran yang rusak bisa di selesaikan tuntas dan sangat baik. Tentunya juga tidak meminta tips kepada pelanggan. Menyala PLN ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-18 10:52:50",
    "text": "Fitur beragam dan lengkap terutama menu pengaduan..ada tambahan kendaraan listrik juga.semoga kedepannya bisa diperbanyak lagi promo nya.joosss",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-18 09:57:41",
    "text": "Aplikasinya sangat bagus, bisa melapor terkait gangguan melalui aplikasi tanpa pergi ke kantor pln, mudah dipahami dan banyak dapat imformasi prom dari pln., terimakasih pln mobile.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-18 09:45:41",
    "text": "aplikasi yang sangat informatif dan fleksibel, sangat recommended untuk masalah kelistrikan enggak pakai ribet. Kalau ada kendala pengaduan lewat aplikasi juga sangat fast response.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-18 07:49:29",
    "text": "aplikasi PLN mobile ini sangat bagus dan sangat membantu sekali dalam masalah listrik. pelayanan nya yang bagus, sehingga cepat untuk di proses nya.aplikasi nya juga mudah sekali untuk di gunakan dan banyak fitur-fitur nya yang sangat memudahkan pelanggan dalam masalah kelistrikan tanpa harus ke kantor PLN nya. PLN emang keren deh pokoknya, top markotop",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-18 07:33:27",
    "text": "Aplikasi bagus dan praktis ,semua keluhan tentang kelistrikan bisa terakomodir dengan adanya aplikasi PLN mobile,semoga kedepan bisa ditingkatkan lagi.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-18 07:20:57",
    "text": "Aplikasinya sangat recommended krn membantu dalam menangani masalah kelistrikan, fast respon juga, informasi terkait pemadaman listrik, migrasi, pasang baru, tambah daya dsb juga tersedia. Tingkatkan terus aplikasinya, Terima Kasih PLN Mobile",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-18 07:18:53",
    "text": "Saya sangat puas dengan aplikasi PLN Mobile. Fitur-fiturnya lengkap dan memudahkan berbagai keperluan, seperti: ✅ Pembelian token listrik prabayar yang cepat dan praktis. ✅ Pembayaran tagihan listrik pascabayar tanpa perlu keluar rumah. ✅ Fitur pengaduan gangguan listrik sangat responsif, teknisi cepat tanggap. ✅ Riwayat pemakaian listrik bisa dicek dengan jelas dan transparan. ✅ Tampilan aplikasi juga user-friendly dan mudah dipahami.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-18 07:09:31",
    "text": "Aplikasi nya sangat membantu dalam masalah pelistrikan, bisa akses kerumah tanpa harus datang langsung ke kantor PLN nya.. rekomendasi sih untuk aplikasi nya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-18 05:48:58",
    "text": "sangat membantu dan tidak perlu repot,ribet untuk mengurus lngsng ke kantor PLN. semua fitur sudah ada semua. yakin gak mau coba yakin masih mau ribet dengan PLN mobile semua komplit. yuk aktifkan dan coba sekarang",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-18 05:18:45",
    "text": "Ada PLN mobile kenapa cari yang sulit.dengan Apl PLN Mobile kita semakin dipermudah dan dekat dengan PLN.disini kita bisa cek tagihan.bayar listrik.pengurusan tambah daya.laporan keluhan gangguan dan masih banyak pagi..pokoknya disini komplit.PLN is the best",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-18 03:40:50",
    "text": "pembelian token dan isi ulang dana sangat lancar dan aman, tanpa terkendala. dan pengiriman token juga cepat sekali langsung masuk email sebagai bukti invoce",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-18 03:15:21",
    "text": "Pln Mobile aplikasi PLN dalam 1 genggaman,,semua kebutuhan dan keperluan PLN ada..dari pembelian token pulsa,bayar listrik..mau tambah daya ataupun pasang baru,semua nya mudah.. Pengaduan listrik pun jadi cepet,,tanggapan perihal pengaduan listrik pun fast respons.. Puas banget pake aplikasi pln mobile.. Terima kasih pln ,,terima kasih plnmobile. #pln#plnmobile",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-18 02:39:50",
    "text": "Bagus Mantab gan Tapi masig bingung topup saldo nya belum bisa cara nya mantab sekali ada bonus poin nya sekarang keren keren makin canggih aplikasi nya",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-18 02:32:10",
    "text": "Aplikasi informatif & fleksibel, sangat recommended ngurusin tentang kelistrikan gak pakai ribet, & kalo pengaduan via aplikasi ini, sangat fast respon ke pelanggan... untuk kedepannya lebih di tingkatkan lagi, karena semakin kedepan semakin canggih..tks",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-17 13:18:23",
    "text": "sangat informatif dan kalau ada kendala pengaduan lewat aplikasi juga sangat fast respon,aplikasi ini sangat membantu untuk mengakses informasi PLN Terimah kasih PLN dan teruslah bersinar menerangi negri",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-17 12:15:38",
    "text": "풂풑풍풊풌풂풔풊 풔풂풏품풂풕 풎풆풎풃풂풏풕풖, 풔풂풂풕 풂풅풂풏풚풂 품풂풏품품풖풂풏 풍풊풔풕풓풊풌 풃풊풔풂 풍풂풏품풔풖풏품 풕풓풂풄풌풊풏품 풅풂풏 풄풆풑풂풕 풑풆풏풂풏품풂풏풂풏, 풋풖품풂 풊풏풇풐풓풎풂풔풊 풕풆풓풃풂풓풖 풕풆풓풌풂풊풕 풑풆풎풂풅풂풎풂풏 풍풊풔풕풓풊풌, 풎풊품풓풂풔풊, 풕풂풎풃풂풉 풅풂풚풂. 풑풐풌풐풌풏풚풂 풌풆풓풆풏",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-17 09:15:26",
    "text": "pln mobile sangat membantu saya dalam menyelesaikan masalah dalam kelistrikan dari mulai isi token ,gangguan , pasang baru dan banyak hal lain yang sangat membantu saya , banyak fitur didalam nya yahg sangat fleksibel . pln mobile mantap",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-17 08:49:06",
    "text": "Waktu itu saya mau bayar listrik dengan mencari pembayaran dari pembayaran dompet online yang rendah ternyata dengan lewat pembayaran listrik di aplikasi PLN Mobile sangat banyak pilihannya, sangat terbantu sekali dalam pembayaran listrik.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-17 07:33:45",
    "text": "Pelayanan cepat bagus. semua jadi mudah dengan adanya aplikasi ini. proses tambah daya juga mudah dan banyak promonya. biaya admin termurah. terimakasih pln mobile. terbaikkkk",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-17 07:28:01",
    "text": "semakin mudah dengan adanya aplikasi PLN mobile,sangat membantu sekali. penanganan cepat dan proses apapun jadi lebih mudah. TERIMAKASIH PLN SEMOGA PLN SEMAKIN JAYA",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-17 06:51:46",
    "text": "sangat kecewa karena biaya listrik saya membengkak bukan karena daya pemakaian, tapi tampilan angka di foto tidak sama dengan tampilan angka di data, saya suruh rubah katanya gak bisa karena Uda masuk sistem dan hanya bilang minta maaf karena kesalahan data dan sistem. ini sangat merugikan saya sebagai pelanggan. saya harus membayar sesuai data yg muncul. unsur kesengajaan yang dibiarkan berlarut larut",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-17 06:07:41",
    "text": "Aplikasi PLN mobile sangat membantu memudahkan penggunanya dlm pengalaman berinteraksi secara mobile online.. baik dalam urusan pelayanan gangguan maupun kebutuhan administrasi secara online.. kapanpun & dimanapun.. sangat bermanfaat bagi pengguna seluruh indonesia.. tanks PLN mobile is the best ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-17 05:52:57",
    "text": "aplikasinya sangat membantu n mudah di gunakan jika ada gangguan pemadaman tinggal buka apksinya*#^@^@&",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-17 05:45:22",
    "text": "Aplikasi nya sangat bagus dan sangat membantu saya, ada marketplacenya yg bisa belanja berbagai kebutuhan listrik. Ada juga fitur pembelian pulsa listrik jdi Tdk perlu lagi khawatir untuk pembelian pulsa, bisa di lakukan dimana pun dan kapan pun",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-17 04:04:12",
    "text": "aplikasi ini sangat mudah untuk bis bayar listrik tambah daya pasang baru baca meter piturr nya sangat lengkap melaporkan gangguan padam listrik bisa di aplikasi ini",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-17 03:16:42",
    "text": "Permohonan pasang baru saya kok ditolak ya, infonya tidak melayani pasang baru prabayar, hanya melayani pascabayar..? Terus biara dapat pasang baru Prabayar gimana caranya.? Ini kesannya kaya dipersulit ya....",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-17 01:31:34",
    "text": "Aplikasi PLN Mobile sangat memudahkan urusan listrik. Pembayaran tagihan, beli token, dan lapor gangguan jadi lebih cepat dan praktis. Tampilan simpel dan mudah digunakan.. Terima kasih PLN!",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-17 01:22:13",
    "text": "Sangat membantu serta Aplikasi yang sangat bermanfaat, selain bisa tanya apapun terkait masalah kelistrikan yang saya sendiri masih awam, saya juga bisa ikut undian, mudah²an bisa menang undiann ....",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-16 23:19:26",
    "text": "Aplikasi pln mobile , memang sangat membantu sekali , sehingga ketika ada gangguan yg bekaitan dengan kwh meter . Sangat cepat sekali teratasi.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-16 12:19:45",
    "text": "aplikasi yang sangat user, informatif dan fkeksibel, sangat recommended sekali biar ngurusin masalah kelistrikan gak pakai ribet, kalau ada kendala pengaduan lewat aplikasi juga sangat fast respons e service pelangganya maksimal.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-16 09:48:34",
    "text": "aplikasi PLN mobile sangat membatu saya bisa belii token dengan biaya admin lebih murah..banyak fitur fitur seperti pengaduan dan lain lain..tanpa ribet..respon cepat..mantap.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-16 09:26:05",
    "text": "Dengan Aplikasi PLN Mobile saya merasa sangat terbantu sekali dengan Fitur yg semakin keren semua menjadi mudah dan nyaman. Fitur Pengaduannya jg fast respon, ada gangguan tengah malam gak takut lg dan hasil pelaporannya bisa kita lacak di aplikasi. Banyak juga fitur lain yg sangat membantu seperti Pemberitahuan Pemadaman, cek dan bayar tagihan, pengajuan pasang baru, migrasi atau tambah daya yg mudah praktis dan cepat hanya dalam satu aplikasi tanpa perlu keluar rumah mantap pln mobile....",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-16 08:51:48",
    "text": "aplikasi yg bnr2 sangat bermanfaat utk saya. apa lgi bsa melapor kalau seandainya ada masalah listrik dirumah apa kalau mau isi token pun bsa.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-16 08:43:51",
    "text": "Versi terbaru PLN Mobile makin keren tampilan interfacenya.. ditambah lagi ukuran aplikasinya yang tidak terlalu besar sehingga tidak menguras memori.. #plnterbaik",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-16 06:13:34",
    "text": "Aplikasi PLN Mobile sangat membantu! Proses pengaduan gangguan, pembelian token, dan cek tagihan jadi lebih cepat dan praktis. Tampilan user-friendly dan respon petugas juga cepat. Terima kasih PLN! ⚡",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-16 06:08:11",
    "text": "mobil memang membantu kita semua dan PLN mobil memang jitu di segala hal baeq pasang baru atau masalah gangguan dan yg laelainya oke. makasiii. (DIAS)",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-16 05:38:22",
    "text": "PLN mobile banyak layanan nya , bisa melakukan pembayaran listrik baik pasca maupun prabayar mau proses tambah daya juga tanpa harus ke kantor pengaduan gangguan listrik bisa dirumah, namun untuk pengaduan gangguan kadang lama untuk masuk ke penugasan regunya",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-16 05:12:24",
    "text": "Aplikasi yg sangat bagus dan bermaanfaat mempermudah kami untuk ijin pasang baru, tambah daya, los strom dan beli token ... dan juga bisa buat pengaduan listrik yg rusak... istimewa sekali",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-16 04:14:15",
    "text": "Aplikasi PLN Mobile sangat praktis banget kalau urus listrik seperti bayar tagihan, beli token, lapor gangguan, semua cukup dari HP dan fleksibilitas karna melalui online. Sangat bermanfaat untuk masyarakat dan pemberitahuan terkait kelistrikan ada disni.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-16 04:08:11",
    "text": "Sejak menggunakan PLN Mobile, semuanya jadi lebih simpel karena segala urusan listrik mulai dari beli token, bayar tagihan, cek riwayat penggunaan, sampai lapor gangguan, bisa diurus kapan saja dan di mana aja langsung lewat aplikasi tanpa perlu keluar rumah.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-16 02:56:29",
    "text": "Mempermudah segala sesuatu dalam genggaman ,banyak fitur ,dan memudahkan. Untuk pengaduan gangguan langsung di tangani cepat . Terimakasih",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-16 02:27:34",
    "text": "aplikasi yang sangat user-friendly, informatif dan fleksibel, sangat recommended sekali biar ngurusin masalah kelistrikan enggak pakai ribet. Kalau ada kendala pengaduan lewat aplikasi juga sangat fast response, service pelanggannya maksimal. Aplikasi membantu saat adanya gangguan listrik bisa langsung tracking dan cepat penanganan, juga informasi terbaru terkait pemadaman listrik, migrasi, tambah daya, tagihan listrik, pasang baru dsb. Tingkatkan terus",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-16 02:02:39",
    "text": "install=>masuk/daftar (saya pilih masuk krna memang sblumny sdh ad akun tp gatau tb2 kluar=>kode otp=>ditawari pembuatan PIN/kembali (kalo milih kembali nanti ngulang dari awal pengiriman kode otp, kalo milih buat PIN nnti ada tulisany error dengan code:400) . sudah uninstall trus install lagi juga begitu keadaanya aku ss tapi ternyata percuma gabisa diposting dsni.huft. untung sudh gada saldo di dalamnya",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-16 02:01:58",
    "text": "aplikasi PLN Mobile sangat bagus, praktis dan efisien.kemudahan dalam membayar tagihan dan pembelian token. respon cepat dan ramah dari pihak PLN saat melakukan pengaduan. Saya merasa senang karena bisa melakukan transaksi tanpa harus repot.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-15 13:19:25",
    "text": "aplikasi yang sangat bagus sekali biar ngurusin masalah kelistrikan gak pakai ribet, kalau ada kendala pengaduan lewat aplikasi juga sangat fast response service pelangganya sangat maksimal",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-15 05:59:04",
    "text": "Setiap listrik mati, langsung buru² buka aplikasi dan ngadu ke aplikasi ini. Karena kalo ga langsung, sinyal hp suka langsung ikut ngilang dulu. Tapi kalo dah sukses lapor, kaya tenang gitu. Karena ga pernah kecewa. Kita bisa pantau perkembangan perbaikannya. Dikasih tau estimasinya. Kadang ada teknisi yg chat ke kita, memastikan sdg dikerjakan. Semuanya ga dipungut biaya. Demen pokoknya sama aplikasi ini. Thanks PLN, semoga amanah selalu biar kita ga patah hati.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-15 03:04:49",
    "text": "Aplikasi ini bener2 membantu banget...mulai dari pengaduan,ubah daya, bayar listrik dan masih banyak lagi..no ribet2 club pokoknya.... Terima kasih PLN...mantap",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-14 17:09:06",
    "text": "Sedikit masukan saja, jika memang apk ini di buat untuk umum lebih baik option pascabayar dan prabayar lebih di perhatikan lagi untuk pemasangan baru, karena sangat menentukan di bagian tim teknis, sebab saya mengajukan pemasangan baru jenis pascabayar dan langsung saya bayarkan di apk via virtual akun yg sudah tersedia dan ternyata yg dipasang oleh tim teknis adalah meteran jenis prabayar kemudian masalah muncul di status pembayaran yg tidak ter acc otomatis,mohon agar option ini di revisi.Trms",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-14 15:25:54",
    "text": "Tolong kepada pihak PLN bekerjasama dengan perusahaan dompet digital (e-wallet) yang lebih profesional. karena saya coba menarik saldo refund dari sisa pengisian kendaraan listrik tidak pernah berhasil, dan sudah coba laporan berkali kali tapi tidak ada tindak lanjut nya.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-14 13:13:19",
    "text": "Aplikasi sangat membantu, mudah digunakan, dan semua kebutuhan listrik bisa diakses dalam satu tempat\"\", \"\"Fitur Swacam sangat praktis untuk mencatat meteran sendiri\"\", \"\"Pelayanan pengaduan sekarang lebih cepat tanggap\"\", dan \"\"Transaksi jadi lebih mudah dan aman melalui aplikasi\"\". dan banyak juga promo-promo yang ditawarkan, seperti diskon biaya admin atau promo tambah daya. Alhamdulillah wa syukurillah ala bini'matillah Aplikasi yg penuh Barokah bikin orang bahagia. 爐爐爐",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-14 08:57:39",
    "text": "aplikasi pln mobile sangat bagus dan membantu sekali ,,,utamannya pada saat catat meter mandiri bisa tau pemakaian bulan depannya ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-14 07:47:25",
    "text": "Aplikasi yg sangat recomended, informatif dan fleksible.. Sangat memudahkan kami dalam urusan pembayaran kelistrikan, simple dan praktis. Service pelanggan juga maksimal.. Fast respon... Langsung tracking dan cepat penangananya.. Terima kasih PLN.. ALWAYS THE BEST... ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-14 03:11:11",
    "text": "sangat menarik bisa membantu proses pembayaran listrik dirumah tanpa ribet awal nya di kenalkan sama ponakan ... ternyata emang memberikan kebaikan",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-13 12:31:53",
    "text": "Aplikasi bagus tapi tidak dengan yg dilapangan. Sudah 3X lapor lewat aplikasi tapi ditunda-tunda terus. Padahal perlaporan berjarak 5-7 hari. Lapor langsung lewat WA cuma di read doang, padahal bilang sendiri bisa langsung lapor lewat WA aja. Alhasil manggil tukang listrik sendiri sampe ngeluarin biaya 500rb lebih. Padahal kalo dari PLN sendiri gratis. Tolong tingkatkan pelayanan dilapangan juga",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-13 10:08:25",
    "text": "Aplikasi yang sangat membantu, bisa melakukan pasang baru atau tambah daya lewat aplikasi. Pembelian token atau pembayaran rekening listrik lewat aplikasi tanpa biaya admin. Laporan gangguan pun bisa dari aplikasi ini gak perlu lagi ke kantor PLN, lebih ringkas di jamin serba bisa",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-13 10:04:31",
    "text": "Aplikasi yang sangat membantu, bisa melakukan pasang baru atau tambah daya lewat aplikasi. Pembelian token atau pembayaran rekening lewat aplikask tanpa biaya admin. Laporan gangguan pun bisa dari aplikasi ini gk perlu lagi ke kantor PLN, lebih ringkas di jaman serba modern.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-13 09:25:01",
    "text": "Dengan adanya aplikasi pln mobile pelanggan pln bisa terbantu.dengan pln mobile semua keluhan bisa di sampaikan dan di tangani dengan baik dan cepat pln semakin baik dalam penanganan gangguan. Di seluruh Indonesia.trimakasi pln.......",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-13 07:28:56",
    "text": "Aplikasi yg sangat membantu mantap,buat pengaduan gangguan lebih mudah, pasang baru/tambah daya pun mudah tidak perlu datang ke kantor PLN tinggal duduk santai di rumah sudah terpasang",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-13 06:35:26",
    "text": "hy pln mobile, saran nih, bikin dong top saldo pln itu sendiri dengan cara bebas nominal agar bisa di isi tuh saldo pln mobile nya, dan bikin cara isi saldo gratis adminnya, agar lebih irit agi gitu bayar listriknya, ini fitur saldo pln mobile nya ada, tapi tidak bisa di top up saldonya, gimana sih, kalau cuma masih bayar pakai e wallet atau bank, langsung bayar dari bank atau dari e wallet itu sendiri juga bisa kok, dan biaya adminnya pun juga sama, dan selebihnya sudah bagus",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-13 05:07:42",
    "text": "Aplikasi yg sangat membantu sekali apalagi di jaman digital seperti skrng ,semua keluhan terhadap pelayanan,dapat terjawab dgn cepat dan transparan,pln mobile mantap lah",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-13 04:44:49",
    "text": "assalamualaikum. PLN mobile luar biasa manatap dan sangat dibutuhakan buat kami masyarakat dan semoga pln mobile biasa lebih luar biasa lagi kedepan agar dapat mudah lagi kami pakai buat PLN mobile yesssss",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-13 04:17:12",
    "text": "terimakasih telah di beritahu cara dan kegunaan aplikasi PLN mobile menu ny banyak mudah di gunakan bisa juga untuk beli token dan bayar tagihan PLN lewat aplikasi PLN jadi kami sangat terbantu tanpa harus ke konter ataupun ke loket lain semoga bermanfaat bagi kami sukses terus buat PLN dan petugasnya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-13 04:08:21",
    "text": "Aplikasi yang sangat bagus, banyak fitur yang sangat membantu baik untuk pembayaran tagihan,beli token,pengaduan gangguan kelistrikan,pengajuan pasang baru dan lain sebagainya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-13 03:11:27",
    "text": "Aplikasinya sangat membantu, kalau ada kendala masalah listrik pengajuan lewat PLN mobile langsung direspon dengan cepat. Fiturnya juga lengkap mulai beli token listrik, tagihan, tambah daya, pemasangan baru bisa lewat aplikasi jadi lebih mudah, tingkatkan terus pelayanannya ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-13 02:04:32",
    "text": "Aplikasi nya sangat memudahkan kami dalam mengakses berbagai fitur terutam a ketika kami mengalami gangguan listrik padam jd kami tidak perlu lagi ke ktr PLN cukup pilih fitur pengaduan di PLN mobile.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-13 01:35:17",
    "text": "Dengan aplikasi PLN mobile sekarang dan menu tampilan nya sangat mudah penggunaannya, apalagi saya pelanggan yang terkadang sangat butuh cepat penanganan oleh petugas PLN,baik informasi maupun permasalahan teknik..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-13 01:30:20",
    "text": "Makin mudah dan nyaman pakai aplikasi pln mobile.tanpa ribet sat set langsung selesai proses pengaduan kelistrikan dan proses lain lain nya.pokok nya pln mobile is the best..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-12 22:45:09",
    "text": "aplikasi yang sangat bagus, tidak ribet dan sangat mudah di gunakan. mudah mendapat informasi pemadaman, ada pilihan tentang gangguan kelistrikan sepeti kWh padam, kWh muncul periksa dan lain-lain. PLN MOBIL mantap...",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-12 13:57:10",
    "text": "Alhamdulillah Dengan adanya aplikasi pln mobile sangat memudahkan kita,,,buat laporan gangguan cukup buka aplikasi aj beli token cukup buka pln mobile.,jdi hemat biaya , mantap ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-12 11:11:58",
    "text": "Aplikasi sangat membantu bagi saya saat ada gangguan, tanggapannya juga cepat semoga semakin ditingkankan lagi aplikasinya agar mantab is the best ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-12 11:09:50",
    "text": "Aplikasinya sangat membantu, menu lengkap dan menarik mudah dipahami...pokoknya mantap dehhh... terus maju PLN",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-12 07:41:46",
    "text": "Aplikasi pln mobile sangat membantu untuk cek tagihan,Bali token dan pelaporan gangguan listrik,tampilnya sangat mudah di gunakan dan proses sangat cepat,dan juga ada informasi terbaru terkait pemadaman listrik,dan tambah daya,dan pasang baru Terima kasih pln mobile ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-12 06:48:11",
    "text": "fitur aplikasi yang sangat membantu dan lengkap, mulai dari layanan pengaduan, kendala gangguan listrik dan fitur pembayaran yang sangat mudah juga banyak voucher-voucher diskon yang bermanfaat.terimakasih",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-12 06:21:57",
    "text": "kalian haruuus banget deh download apk ini. best dah pokoknya ! gak bakal nyeselll... beruntung banget tau ada pln mobile. semua jd gampang. dalam 1 genggaman. PLN mobile the best ! lapor gangguan gak nyampe 20 menit petugas datang langsung kerumah yeay",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-12 06:20:38",
    "text": "Dengan ada nya aplikasi PLN Mobile jadi sangat membantu untuk memudahkan pelaporan bila ada kendala tanpa perlu datang ke kantor,,memudahkan pembayaran listrik dan pembelian token, serta respon cepat dari petugas, pelayanan yang sangat baik. Terimakasih PLN",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-12 06:13:52",
    "text": "aplikasi PLN mobile sangat berguna untuk masyarakat, sangat mudah sekali untuk mengatasi kelistrikan maupun untuk transaksi pembayaran, recomended banget, saya sebagai pengguna PLN mobile sangat terbantu dengan adanya aplikasi PLN mobile, Terima Kasih PLN mobile......",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-12 06:01:30",
    "text": "aplikasi pln mobile sangat membantu pelanggan, memudahkan melakukan pelaporan bila terjadi kendala serta respon cepat dari petugas, memudahkan pembayaran litrik/pembelian token lewat aplikasi tanpa perlu pergi ke agen. menurut saya aplikasi ini sangat membantu pelanggan",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-12 05:54:04",
    "text": "Aplikasi ini Sangat Membantu dan Memudahkan dalam hal yang menyangkut dengan kelistrikan, apakah tambah daya, Laporan Gangguan, Pembelian Token Listrik, Informasi dll. Intinya penggunaan cepat dan Gampang di gunakan, dan untuk tim pelayanan gangguan juga cepat, dan pelayanan tanpa ada biaya apapun, semua mudah di akses dengan fitur-fitur di aplikasi PLN Mobile, Terimakasih PLN dengan semua kemudahan layanan ,semoga aplikasi semangkin canggih dan juga terus berkembang untuk lancarnya penggunaan",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-12 05:47:26",
    "text": "aplikasinya sih bagus, tapi kalau permohonan PB, PD harus nunggu verifikasi dr PLN unit sedangkan unit slow respon ya percuma. masa permohonan sdh 2 hari blm diverifikasi. padahal aplikasi dibuat untuk memudahkan pelanggan maupun calon pelanggan. Kalau sdh begini yg perlu diperbaiki aplikasinya apa PLN unit?",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-12 05:45:09",
    "text": "dengan aplikasi ini saya jadi sangat mudah untuk melakukan pembayaran seperti pembelian pulsa,tagihan, dan fitur seperti gangguan,pelayanannya sangat cepat congrats pln",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-12 04:53:03",
    "text": "Saya banyak terima kasih kepada PLN sudah suatu aplikasi yang ini sangat membantu saya serta lingkungan saya dalam semua hal, seperti apabila ada gangguan listrik , saya tidak perlu capek capek datang ke PLN untuk melaporkannya cukup lewat aplikasi Pln Mobile sudah bisa melaporkannya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-12 04:38:53",
    "text": "Dengan aplikasi ini Pln Mobile sangat membantu saya dalam hal melihat perkiraan tagihan saya setiap bulannya dan bisa melaporkan gannguan dirumah serta bisa membantu lingkungan jika terjadi gangguan",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-12 04:29:04",
    "text": "Alhamdulillah dan terima kasih PLN sudah ada aplikasi PLN Mobile ,saya melakukan laporan gangguan , melihat perkiraan tagihan listrik saya setiap bulannya dan masih banyak lagi yang bisa dilakukan diaplikasi ini",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-12 04:09:54",
    "text": "alhamdulillah... kemarin di perjalan banjar ke balikpapan 600km lancar gunakan mobil listrik sempat was2 apa ada spklu ditengah perjalanan, check di pln mobile ada di lokasi pln tanah grogot, info spklu di pln mobile sangat membantu bagi kami ketika perjalanan jauh... sukses pln memberikan layanan yg terbaiknya.... bravo",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-12 03:12:39",
    "text": "Aplikasi sangat membantu, tambah lengkap, saat terjadi gangguan bisa langsung tracing penyebab gangguan, juga dengan mudah mendapat informasi tentang pelayanan pln, pln mobile semakin mudah. satu untuk semua",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-12 02:53:39",
    "text": "Aplikasi PLN yang sangat fleksibel, bermanfaat, informatif, mempermudah dalam pembelian token, tambah daya, bisa cek tagihan, dengan mudah dan cepat melapor kalau ada gangguan listrik. Sukses terus untuk PLN sangat keren sudah menyediakan aplikasi PLN Mobile nya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-12 02:02:00",
    "text": "Aplikasi yang sangat membantu masyarakat. Untuk pengisian token bisa langsung isi sendiri. Untuk pengaduan listrik yang bermasalah bisa juga dan selalu fast respon apabila di rumah ada masalah kelistrikan. Good job ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-12 01:32:56",
    "text": "Dengan adanya aplikasi pln mobile ini, saya sangat terbantu dengan layanan pln. fitur fitur lebih banyak dan lengkap untuk saat ini. Terima kasih pln dan terima kasih aplikasi pln mobile semoga tambah maju kedepannya.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-12 01:29:38",
    "text": "Sangat membantu dalam pengaduan keluhan baik kwh meter pasca maupun prabayar, juga memudahkan kita untuk membayar tagihan listrik kita. Untuk yg mau pengajuan baik pengajuan baru, migrasi tambah daya sudah bisa kita lakukan lewat aplikasi pln mobile ini, dilengkapi juga simulasi berapa rupiah yg harus kita bayar. Ayo download Pln mobile banyak promonya Lho!!! Apalagi sekarang ada penerapan kebijakan perlindungan data konsumen Yg terbaru bisa pengaduan lewat menu layanan pelanggan.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-11 22:18:33",
    "text": "Aplikasi yang sangat mudah, Laporan dan Pengaduan tidak perlu telpon lagi, cukup menggunakan fitur chat di Aplikasi, petugas datang dan pelayanan yang sangat baik",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-11 17:04:54",
    "text": "sama sekali Tdk membantu.!!!! lebih baik jika kita memiliki kendala kelistrikan kita panggil saja tukang listrik, biar bisa langsung di tanganin. tidak harus nunggu sampai berjam-jam tetapi tidak ada penanganan",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-11 14:18:36",
    "text": "Aplikasi yg mudah digunakan, kita sebagai pelpapor jadi bisa memantau petugas dan bisa mengecek tagihan, setiap ada pemadaman ataupun adanya gangguan listrik disekitar lokasi/terdampak langsung terkirim notif via PLN mobile maupun email, maju terus PLN, mantapp",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-11 10:41:28",
    "text": "mau pasang baru, tinggal daftat di sini, tinggal ngisi form nya, terus bayar, terus beberapa hari langsing dipasang. Mantap PLN Mobile.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-11 10:20:24",
    "text": "Aplikasi PLN mobile berguna banget buat para penggunanya, selain membantu mempermudah dalam pengaduan listrik bisa juga buat bayar listrik dan beli token listrik. Terima kasih PLN Mobile semoga fiturnya lebih bagus lagi dan lebih baik lagi kedepannya agar lebih memudahkan lagi untuk penggunanya.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-11 09:17:19",
    "text": "terima kasih PLN mobile .dengan PLN mobile semua jadi mudah. bayar listrik mudah .lapor gangguan mudah dan untuk tambah daya jadi mudah dan banyak diskonnya Monggo semuanya download PLN mobile untuk Indonesia lebih baik",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-11 09:09:35",
    "text": "aplikasi yg sangat membatu..Dann sangat berguna memper mudah memper cepat seluruh transaksi PLN Dann tambah adanya diskon diskon",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-11 08:22:19",
    "text": "dengan PLN MOBILE lapor gangguan semakin mudah, tanpa harus datang ke kantor ,tanpa pulsa operator, sehingga sangat membantu pelanggan terhadap kendala listrik apapun,serta petugas ramah ,cepat dan tanggap, terimakasih pln mobile ,terbaik ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-11 06:38:40",
    "text": "Aplikasi PLN mobile ini sangat membantu dan mempermudah dlm kebutuhan terhadap PLN , karena segala bentuk permohonan dan pengaduan sudah ada di aplikasi pln mobile ini . Terimakasih PLN sudah mempermudah segala bentuk permohonan dalam 1 aplikasi  . Top deh ...........",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-11 06:35:20",
    "text": "Dengan aplikasi PLN mobile merasa terbantu sekali dengan adanya fitur yang semakin keren dan canggih semua menjadi mudah dan nyaman",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-11 06:33:39",
    "text": "setelah update, alamat email pelanggan lama gak bisa dirubah. jadi saat melakukan proses penambahan daya, kode verifikasi tetep dikirim ke alamat email pelanggan lama (pemilik bangunan sebelumnya) padahal pelanggan lama sudah tidak bisa dihubungin. sudah bbrp kali lapor ke 123 untuk perubahan alamat email, tapi tetep tidak bisa",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-11 06:23:04",
    "text": "Tolong untuk developer nya lebih concern lagi terkait komunikasi dengan kami usernya,tiba tiba ada email regis berhasil ke aplikasi dompet digital yg kita gak tau itu meresahkan,dan ini pun salah sebenernya,aplikasi yg gak pernah diinstal bisa dapet email kita,yg artinya pln mobile ini yaa share data kita ke aplikasi pihak ke 3",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-11 06:02:41",
    "text": "Aplikasi ini sangat bagus dan membantu disaat ada gangguan listrik apalagi disaat waktu token habis bisa langsung beli diaplikasi ini",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-11 05:24:48",
    "text": "Terima kasih PLN, aplikasinya informatif memudahkan sangat membantu untuk laporan gangguan kelistrikan, Rubah tarif, pasang baru dan pembayaran listrik semua dalam satu genggaman 﫰",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-11 05:04:51",
    "text": "tampilan aplikasi yang semakin user-friendly membuat navigasi lebih mudah, bahkan bagi pengguna yang belum terbiasa dengan teknologi. Dengan berbagai fitur bermanfaat dan layanan yang terus ditingkatkan, PLN Mobile benar-benar menjadi solusi digital terbaik untuk kebutuhan listrik masyarakat. the best☺☺☺☺",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-11 03:31:21",
    "text": "Alhamdulillah.. PLN punya aplikasi yang sangat bagus dan membantu serta memudahkan sekali untuk mengatasi masalah kelistrikan. Selamat dan terus tingkatkan pelayanan kepada pelanggan. PLN TETAP YANG TERBAIK..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-11 02:57:48",
    "text": "aplikasi yang sangat bagus dan mempermudah pelanggan pelayanan pln apalagi bisa buat bayar listrik dan beli token dan pengaduan jadi tidak perlu lagi ke kantor tinggal buka aplikasinya ajah pokoknya is the best banget",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-11 01:03:30",
    "text": "dulu pernah pusing karena gangguan listrik di rumah, tapi sekarang setelah kenal sama aplikasi PLN MOBILE semua makin mudah dan gampang di laporkan, terima kasih PLN aplikasinya membantu sekali",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-10 21:56:01",
    "text": "Aplikasi ini masih sangat standard, belum banyak fitur2 unggulan sebagaimana fitur2 pada aplikasi lain yang saat ini luar biasa pesat perkembangannya. Seharusnya pihak PLN melakukan kerjasama dgn pihak provider Telkomsel atau provider lainnya sehingga pengisian token listrik ataupun pembacaan sisa token sudah bisa dilakukan secara online meskipun kita berada di luar rumah. Tidak jadi masalah sekiranya harus menambah biaya lagi jika menambahkan fitur tsb, yg penting bisa memberikan kemudahan2",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-10 20:07:09",
    "text": "aplikasi sangat pleksibel dan bayak fiturx bisa pasang baru dari rumah .tambah daya .rubah tarif.skaligus bisa cek pemakaian listrik pokokx luar biasa moga trus mengedapankan pelayanan digital pls sukses slalu",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-10 15:07:49",
    "text": "PLN mobile, memang pas untuk aktivitas dalam bekerja dan sangat membantu,,,bayak,,yg saya rasakan kelebihannya lancar ,sekali.. terimakasih..PLN mobile.jaya selalu",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-10 12:31:55",
    "text": "PLN Mobile sangat membantu! Mudah digunakan untuk membayar tagihan listrik dan memantau penggunaan listrik. Fitur-fiturnya lengkap dan prosesnya cepat. Sangat praktis dan efisien.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-10 11:05:44",
    "text": "aplikasi ini bagus sangat membatu bisa cek mandiri pasang baru, penerangan sementara dan tambah daya ssmoga kedepan aplikasi semakin bagus",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-10 10:49:37",
    "text": "aplikasi pln-mobile bagi saya sangat membantu. aplikasi ini recommended sekali untuk mengurusi masalah kelistrikan. ketika ada masalah tentang kelistrikan bisa pengaduan memakai aplikasi dengan fast respon cepat",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-10 10:09:05",
    "text": "sangat membantu dan mudah untuk digunakan.. fitur didalamnya mudah difahami dan cepat dalam tindakan",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-10 09:05:46",
    "text": "permasalahan tentang kelistrikan dirumah menjadi mudah berkat aplikasi ini, saya dan keluarga memberitahukan ke teman atau saudara yg lain untuk laporan melalui aplikasi yg lebih mudah dan efisien seperti sekarang ini",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-10 08:32:45",
    "text": "Aplikasi bagus, mempermudah pengguna untuk mengetahui update terbaru PLN dan mempermudah pengaduan gangguan yang terjadi di wilayah sekitar. Fast respon dan banyak promo menarik nya, mantap pln jaya jaya jaya. . . .",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-10 08:19:56",
    "text": "Aplikasinya bagus terbaik saya bisa melihat rupiah pemakaian listrik saya setiap bulannya. Menunya lengkap, dari tambah daya, pasang baru, migrasi. saya juga bisa tau kalau di lokasi daerah saya ada pemadaman listrik.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-10 08:16:00",
    "text": "Aplikasinya sangat bagus dan sangat membantu. Kita bisa mencatat manual angka stan di kwh meter, bisa tau berapa kwh pemakaian dan berapa rupiahnya. Dengan PLN Mobile ini juga kita bisa tau kalau di daerah kita ada pemadaman listrik.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-10 07:38:26",
    "text": "Terbaik, Aplikasi yg sangat bermanfaat, sangat bagus sekali dan mudah di gunakan, pasang baru dan laporan keluhan jadi lebih mudah. Terima Kasih PLN",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-10 05:17:02",
    "text": "Dalam minggu ini kebetulan beberapa kali permasalahan listrik dirumah kami : 1. pulsa tidak bisa diisi Krn dimeteran muncul indikator kuning tertulis dilayar PERBAIKI 2. Tengah malam meteran turun tidak mau dinaikan/dinyalakan 3. kembali lagi point 1 semua sy sampaikan lewat link pengaduan PLN Mobile dan semua direspon cepat oleh aplikasi,petugas maupun dipandu lewat WA kalo ndak salah dari PLN Kartasura maturnuwun layanan primanya",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-10 04:40:50",
    "text": "Dengan aplikasi PLN Mobile,jelas sangat membantu utk menyelesaikan permasalahan kelistrikan...simple tanpa membuang waktu datang ke kantor PLN...tingkatkan terus bentuk pelayanan ke pelanggan,terutama permasalahan yg selama ini masih belum bisa diselesaikan secara online...ayo,PLN pastibisaaa...",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-10 04:22:00",
    "text": "aplikasi yg sangat rekomendasi sekali untuk urusan listrik tidak ribet kalau ada kendala listri tinggal lapor saja lewat aplikasi ini,petugasnya cepat tanggap apali mau pasang kWh baru dan beli token listrik jadi mudah.terimakasih pln mobile",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-10 04:20:00",
    "text": "MasyaAllaah sangat membantu bisa dimanapun dan kapanpun melakukan transaksi seperti pembelian token, pembayaran tagihan listrik, permohonan pasang baru listrik dan tambah daya. Biaya admin kecil, transaksinya Alhamdulillaah lancar. Ditambah saat ini ada menu baru yaitu swa cam agar kita dapat estimasi pembayaran tagihan rekening Listrik. Terima kasih PLN Listrik Untuk Kehidupan Yang Lebih Baik. Barakallaahu Fikum",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-10 04:09:28",
    "text": "aplikasi pln mobile sangat membantu,tanpa harus ribet dan repot,disaat ada kendala listrik tinggal pencet..petugas lapangan pln juga ramah,sopan dan baik pelayanannya.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-10 03:08:03",
    "text": "aplikasi yang sangat user-friendly, informatif dan fleksibel, sangat recommended sekali biar ngurusin masalah kelistrikan enggak pakai ribet. Kalau ada kendala pengaduan lewat aplikasi juga sangat fast response, service pelanggannya maksimal. Aplikasi membantu saat adanya gangguan listrik bisa langsung tracking dan cepat penanganan, juga informasi terbaru terkait pemadaman listrik, migrasi, tambah daya, tagihan listrik, pasang baru dsb. Tingkatkan terus aplikasinya Terimakasih",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-10 01:59:42",
    "text": "Aplikasi ini sangat membantu saya untuk mengurus segala masalah kelistrikan, pengaduan lewat aplikasi sangat fast respon, segala informasi terbaru terkait pemadaman listrik, migrasi, tambah daya, tagihan, promo, pasang baru dsb. PLN Mobile terbaik",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-09 18:15:32",
    "text": "kalo bisa tambahin fitur untuk menginformasikan pemadam listrik di wilayah mana aja dan proses tindak lanjutnya. kalo hanya dengan live chat pengaduan terlalu lama responnya dan laporan sangat tidak efisien waktu karna lama penanganan. thanks sekedar masukan",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-09 16:26:18",
    "text": "maaf saya kasih rating 1. karena saya kesulitan menggunakan barcode ketika mau charger molis. tiap kali scan hasilnya terus menunggu transaksi, sampai puluhan kali saya scan hasilnya sama! seharusnya pihak PLN menyediakan barcode QRIS yang bisa bayar dari semua e-walet! seperti kita melakukan transaksi diwarung warung. menurut saya itu sangat simpel, jadi gak usah pakai aplikasi khusus PLN mobile. ribettt...",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-09 11:53:26",
    "text": "Aplikasi pada dasarnya mudah digunakan, akan tetapi ketika beli token pakai aplikasi ini dan sudah dibayar, nomor tokennya lebih dr 10 menit baru muncul nah hal itu sangat lama. Tidak seperti beli token via aplikasi perbankan ketika bayar, nomor token langsung muncul seketika. kecepatan memunculkan nomor token sangat penting bagi pelanggan pra bayar pln pada umumnya.... Terima kasih..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-09 04:53:06",
    "text": "bagi saya sangat bermanfaat sekali .sangat membantu ..prosesnya juga sangat cepat andaikan ada bintang 100 saya kasih bintang seratus ..jujur dari saya karena posisi saya dirumah sendri sampai bingung....Alhamdulillah sangat sangat membantu...barokalloh matur nuwun",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-09 03:50:26",
    "text": "Kenapa susah sekali masukan npwp. di bikin bingung. tertulis dibwah nya 16 digit. ketika selesai diharuskan 15 digit trus bagaimana masukn nya? kok semakin eror aplikasi nya. mending yang dulu",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-09 01:50:59",
    "text": "luar biasa mantap aplikasi ini, begitu di klik lapor gangguan, tidak berselang lama petugas sudah respon buat atasi gangguan. cangih cangih",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-09 00:19:27",
    "text": "Perlu berhati² buat para pengguna teliti sblum penggunakan fitur krn kalo refun dananya lumayan ribet n lama bgt, smoga bisa berbenah dan bisa refun secara online juga klo ada yg mudah ngapain yg susah dijaman yang udah serba canggih ini ",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-08 22:24:49",
    "text": "seharusnya ada catatan transaksi pembayaran setiap bulan supaya bisa kelihatan perbulannya antaran kenaikan pemakaian / turun, mohon di tambah fiturnya.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-08 05:46:52",
    "text": "Aplikasi pln mobile mudah di gunakan,menu nya lengkap dan pelayananya cepat,sekarang informasi tentang pln bisa di lihat di aplikasi pln mobile dan proses pasang baru,perubahan daya atau laporan gangguan bisa lewat aplikasi pln mobile",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-08 05:30:29",
    "text": "aplikasi PLN mobile menu nya lengkap, mudah digunakan dan sangat membantu terkait informasi PLN terbaru, semoga kedepanya aplikasi nya semangkin canggih dan bermanfaat欄",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-08 01:45:17",
    "text": "Aplikasi yang sangat sangat membantu. Baik untuk pembayaran maupun lainnya. terutama jika ada masalah bisa langsung ke menu pengaduan. Sudah 2x pakai fitur pengaduan dan gercep banget ga sampai 3 jam setelah pengaduan langsung ditindaklanjuti petugas datang kerumah tanpa dipungut biaya pula 拾 Terimakasih PLN ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-07 23:30:03",
    "text": "ada kekurangan yang cukup fatal di login, login seharusnya bisa menggunakan antara email ataupun WA agar jika salah satunya hilang maka bisa digunakan Nomor WA saya dulu hangus dan menggunakan email utama saya, ketika saya ingin Login ulang diharuskan memasukan Nomor yang sudah hangus tersebut, alhasil semua data yang ada dulu tidak bisa digunakan",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-07 11:49:45",
    "text": "Sudah pakai PLN Mobile lebih dari setahun, sangat puas! Semua kebutuhan listrik dari cek tagihan, pembelian token, sampai lapor gangguan bisa dilakukan dalam satu aplikasi. UI-nya juga semakin bagus dari waktu ke waktu. Mantap PLN! ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-07 10:15:06",
    "text": "Info padam maupun info nyala, sudah terinfokan secara continue. Pengajuan pasang baru juga mudah dan cepat malalui PLN MOBILE, selain pengajuan pasang baru, pengaduan gangguan pelanggan dan proses ubah daya juga sudah dapat di akses dengan mudah melalui PLN mobile, Terima kasih PLN ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-07 07:40:58",
    "text": "apk sangat membantu,,saya baru tambah daya lewat apk mobile pln sangat fast respon,juga ada diskon nya,,jadi sangat murah,pekerja nya juga gerak cepat,,di bandingkan sama calo,terus kembangkan lagi kedepan nya..ya terima kasih.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-07 07:23:10",
    "text": "makin update makin kaga beres ini aplikasi, gak semua pendaftaran harus di lokasi, tikor memang penting tp lebih bagus petugas pemasangan mencatat titik kordinat ketika pemasangan ",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-07 06:25:13",
    "text": "Aplikasi PLN Mobile sangat membantu kehidupan sehari-hari. Sekarang gak perlu repot lagi datang ke kantor PLN cuma buat urusan bayar tagihan atau tambah daya. Semua bisa lewat aplikasi ini, cepat dan praktis!",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-07 01:47:30",
    "text": "bermanfaat sekali aplikasi ini, pengalaman pribadi ada maslh listrik di rmh. pilih menu pengaduan selang beberapa menit langsung di hubungi sm petugas pln terdekat dan besoknya petugasnya datang kerumah dan tidak di pungut biaya perbaikan. terimakasih pln",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-06 15:03:22",
    "text": "Cek padam sekitar ga pernah berfungsi, jangankan berfungsi, tau tanda nyala apa kaga juga ga tau, semua warnanya biru padahal tempat saya mati lampu 藍",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-06 12:26:26",
    "text": "awal enjoi pake apk ini...pas mau pasang baru 900 watt malah dibuat ribet...orang mau pasang token malah suruh pascabayar...3 kali pengajuan suruh pake pascabayar....kalau gitu mending ngk usah dikasih pilihan pemasangan pascabayar atau prabayar aja seklian...(unit bantul) percuma tim verifikasinya...",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-06 06:07:35",
    "text": "Sangat mudah dan praktis, aplikasi PLN mobile memudahkan transaksi pembayaran tagihan PLN, pembelian token ,proses tambah saya , pasang baru dsb, pelaporan gangguan listrik jg bisa dilakukan dalam satu aplikasi, sangat memudahkan.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-05 18:04:12",
    "text": "aplikasi aneh. aku kira sekeren itu. tetapi diluar ekspektasi dalam pengaduan PLN. sudah melakukan pengaduan. cek kek gps penugasan regu. tapi ngga jalan2 tim nya. trus tiba2 udah datang . setelah ditangani. riwayat status \"\"dibatalkan\"\" alasan \"\"force majore/bencana alam\"\" 藍",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-05 16:34:10",
    "text": "alhamdulillah.. sejak hadir pln mobile pengaduan gangguan jaringan listrik jadi lebih mudah..sangat membantu untuk daerah daerah yang susah sinyal bts provider nasinal.. karena sekarang sudah tersebar jaringan wifi sampai ke pelosok ..menghubungi cal center tidak harus dengan telpon biasa .. bisa komunikasi dengan whatsap .. makasih pln mobile ..semoga jaya selalu kedepannya ..maju terus pln maju indonesia..",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-05 12:00:35",
    "text": "Semakin kereen, lagi seru serunya pembelian token listrik promo diskon 50% mudah dan cepat disini, petugas pelayanan gangguan dtang sangat cepat, Sangat memudahkan dalam pembelian token listrik, daftar pasang baru sangat cepat dan mudah prosesnya, pelaporan melalui live chat sangat cepat dan ramah, ada fitur notifikasi gangguan dan banyak fitur lainnya sangat lengkap , jaya selalu PLN",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-05 08:47:04",
    "text": "Dengan PLN Mobile semua menjadi lebih mudah dan efektif. Ada bebrapa hal yang membuat saya sangat terbantu 1. Membeli token listrik 2. Pelaporan gangguan listrik ( sangat cepat dan tanggap sekali ) 3. Melakukan tambah daya 4. Dan hal² lainnya, seperti penerangan ekstra, informasi² penting seperti diskon, dan kemaren alhamdulillah ada promo naik daya...",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-05 05:14:24",
    "text": "sangat membantu dan semakin mudah penggunaannya. fitur swacam pada menu catat meter memudahka pelanggan dalam mencatat angka stan meter, puas banget.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-05 04:49:21",
    "text": "menu pasang baru pada aplikasi pln mobile sangat memudahkan,tidak perlu datang ke kantor pln ,layanan dalam genggaman,aplikasi bagus.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-05 04:07:17",
    "text": "yg bintang 5 org dalam PLN semua 藍 jawaban nya template alias sama semua setiap akun, aplikasi apaan ini gak bisa masuk, di suruh buat pin, malah error ",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-04 10:11:24",
    "text": "Aplikasi lama pake email google bisa log in, yang sekarang gak bisa, tidak bisa terkoneksi server, daftar akun, isi password nya harus gimana, udah gabungan huruf besar kecil angka spesial pake telur masih dianggap error",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-04 06:57:31",
    "text": "Sudah 3 hari di aplikasi tulisannya \"\"pelaksanaan penyambungan\"\" untuk tambah daya, tapi sampai sekarang belum ada petugas yg ada datang, dan belum ada laporan apapun, dikomplain lewat aplikasi juga ngga ada respon, terus buat apa aplikasinya ",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-04 06:54:58",
    "text": "Saya sampai saat ini tidak menerima penjelasan dr Pihak PLN, bahwasanya saat mendownload aplikasi PLNMobile Identitas saya langsung otomatis terupload ke COIN CASH ! Artinya identitas saya dengan sengaja dibagikan ke Pihak yg lain, padahal dalam Aplikasi PLN Mobile tidak ada tertera pembayaran melalui COIN CASH ! COIN CASH Memiliki aplikasi tersendiri. Bagaimana penjelasan & penyelesaian dr Pihak PLN ??? Bahkan Pegawai PLN sendiri tidak bisa menjelaskan apa fungsi COIN CASH itu !",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-04 06:43:44",
    "text": "aplikasi yg sangat membantu para pengguna listrik dr mulai pasang baru tambah daya pesta dan permasalahan kelistrikan karena bisa di acces dr mana saja. terus tingkatkan",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-04 05:16:03",
    "text": "Apk Semakin Lengkap, Lebih mudah untuk segala transaksi dan info lengkap, saya bisa liat invoice pemakaian listrik pascabayar dan history pembelian pulsanya",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-04 04:40:56",
    "text": "Aplikasi ini adalah solusi modern untuk pelanggan PLN. Cek riwayat pemakaian, simulasi biaya, hingga pasang baru semua ada. Fiturnya terus ditingkatkan, dan tim pelayanannya selalu siap membantu. Jempol!",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-04 04:14:40",
    "text": "Aplikasi PLN Mobile sangat membantu! Sekarang beli token listrik jadi lebih mudah dan cepat, nggak perlu ke luar rumah. Fitur cek tagihan, histori pemakaian, dan pengaduan juga lengkap. Tampilan aplikasi makin modern dan mudah digunakan. Respon layanan pelanggan juga cukup cepat. Terima kasih PLN, semoga terus ditingkatkan ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-04 04:13:43",
    "text": "respon kurang baik, saat pemasangan kwh meter tidak sesuai dengan aplikasi pln mobil. status di pln mobile nyala dan pemasangan berhasil, namun setelah di cek belum nyala dan kwh meter belum berhasil terpasang.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-04 03:27:12",
    "text": "sangat mudah penggunaannya fitur2 nya juga  Apalagi sdh bisa pembelian token dan banyak promo menarik.. dan bisa melakukan pasang baru/tambah daya dari sini juga..Mantapp banget..",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-04 03:12:31",
    "text": "Pln mobil sangat penting dan bermanfaat untuk masalah listrik dan jos dan luar biasa dan serba mudah untuk mengakses masalah lisrik dan bayar lustrik",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-04 03:11:34",
    "text": "Aplikasi sangat membantu,sangat recommended sekali,kalo ada masalh listriktidak ribet sekali,,kalo ada masalh Pegadungan tingal lewat pln mobile..",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-04 02:40:44",
    "text": "Aplikasi ini sangat membantu. Kita bisa tau biaya nya. Mantap  tapi sayang ada menu yg kurang... Pada saat penyambungan barunya kode aktifasi token prepaidnya tidak ada... Meteran terpasang tapi blom aktif sempurna.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-04 01:26:15",
    "text": "Aplikasi PLN Mobile sangat bagus dan sangat membantu dalam masalah kelistrikan, pelayanannya cepat. Aplikasi nya mudah digunakan, banyak fitur-fitur nya yang memudahkan pelanggan dalam masalah kelistrikan tanpa harus keluar rumah, tentunya jadi hemat waktuuu. Mantaaap PLN",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-03 22:33:05",
    "text": "Mohon ditambahkan fitur peringatan bila penuh untuk pengisian SPKLU supaya tidak merugikan yang sedang mengantri. Dan kalau bisa ditambah sistem booking offline supaya tidak ada lagi penyerobotan antrian.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-03 17:47:56",
    "text": "aplikasi PLN sangat membantu skali. memudahkan saya dalam mengakses layanan PLN mulai dari cek tagihan. pasang baru. riwayat pemakaian pembelian token pokoknya sangat pleksibel dalam penggunaan aplikasi. semangat trus PLN buat masyarakat",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-03 15:48:38",
    "text": "baru ini ada aplikasi instansi pemerintah responnya cuepet poll. responsif juga. bukan pake auto jawab gtu.tp lagsung di wa donk. cepat tanggap dan ramah.朗朗朗",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-03 13:35:00",
    "text": "sayang nya untuk metode pembayaran QRIS tidak di dukung... padahal Indonesia sedang menggalakan penggunaan QRIS... sangat di sayangkan... Alat pembayaran QRIS adalah kebanggaan Indonesia... ini PLN yg punya negara atau swasta perorangan...?",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-03 12:41:38",
    "text": "gangguan di rumah saya di perbaiki dengan cepat dan juga sampai berfungsi normal kembali petugaa nya pun tidak memberi tips/imbalan kepada saya, saya menjadi puas dengan petugas' PLN karna mampu membantu saya sesegera mungkin 欄",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-03 10:39:33",
    "text": "di bagian daftar riwayat permohonan error kalau mau ngecek nanti muncul tulisan halaman tidak ditemukan udh chat cs juga blm bisa sampai sekarang sampai di uninstal dan instal lagi tetep ga bisa update yg bulan april kayaknya jadi nge bug gini anehhh anehh",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-03 10:27:52",
    "text": "Aplikasi ini ngebantu banget kaum rebahan kayak gw. Dari ngurus biaya berlangganan sampe laporan kerusakan kelistrikan jadi ga perlu ribet kesana kemari. Satu²nya aplikasi yg informatif & fast respons dalam memberikan pelayanan kelistrikan yg pasti handal & terbaik. Terimakasih PLN Mobile♥️",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-03 09:37:10",
    "text": "Aplikasi PLN Mobile sangat membantu untuk beli token, bayar tagihan, dan cek penggunaan listrik. Tampilan simpel dan mudah digunakan. Kadang agak lambat, tapi secara keseluruhan sangat praktis.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-03 09:17:26",
    "text": "Aplikasi sangat membantu memudahkan kita utk pembayaran tagihan listrik dan laporan pengaduan gangguan serta fitur fitur yg dihadiran mempermudah konsumen utk tambah daya pasang baru",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-03 08:12:51",
    "text": "aplikasi ini tuh membuat jarak antara pelanggan dan pln semakin dekat. keren sih, jadi mudah. dan ada banyak fitur fitur yang sudah di update loh. oiya aku rekomendasiin pln mobile jg ke temen2 dan sodara2, bahkan yang ada dikabupaten (bukan kotamadya ya) jadi mereka bisa menikmati fasilitas jg yg ada di pln mobile. terima kasih pln. gimana diskon tokennya gengs? hehe mantab jiwa yaaa ❤鹿",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-03 08:11:41",
    "text": "Aplikasinya mudah digunakan,bisa digunakan setiap saat,memudahkan untuk pengecekan tagihan bulanan skalian pembayarannya dan ada layanan baca meter mandiri juga sehingga memudahkan untuk mempersiapkan pembayarannya pada bulan berikutnya karena ada perkiraan pembayaran rekening bulan yang habis dibaca dan yang sangat penting memudahkan untuk laporan pengaduan kalau lagi ada gangguan listrik padam....Terima Kasih PLN sudah memberikan kemudahan",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-03 06:19:24",
    "text": "Dengan aplikasi pln mobile kami merasa terbantu sekali dengan fitur yang semakin keren semua menjadi mudah dan nyaman.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-03 05:44:13",
    "text": "saya menggunakan aplikasi ini untuk cek tagihan listrik, beli token dan lapor gangguan semua nya bisa dilakukan dengan mudah tanpa harus keluar rumah. antar mukanya simpel dan responsif",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-03 05:27:14",
    "text": "Saya menggunakan aplikasi ini untuk cek tagihan listrik, beli token, dan lapor gangguan—semuanya bisa dilakukan dengan mudah tanpa harus keluar rumah. Antarmukanya simpel dan responsif. - Fitur Riwayat Transaksi sangat berguna untuk mengontrol pemakaian listrik bulanan. - ⁠Proses pembelian token cepat dan selalu berhasil. Terima kasih PLN atas inovasinya, semoga ke depannya fitur-fitur terus ditingkatkan agar makin lengkap dan bermanfaat",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-03 05:18:04",
    "text": "Dengan ada nya aplikasi PLN mobile saya merasa sangat terbantu sekali dengan fitur yang sangat keren dan canggih, fitur pengaduan nya pun fast respon dan hasil pelaporan nya bisa kita lacak di aplikasi. Dan masih bnyk lagi fitur yang sangat membantu. PLN the best ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-03 05:08:23",
    "text": "Pln mobile sejauh ini sangat membantu untuk Pasang Baru, Tambah Daya, Bayar Tagihan dan Beli Token Listrik jadi lebih mudah hanya dalam satu aplikasi. Banyak Promo nya juga, pokoknya sukses selalu untuk PLN.  Mantap. Jaya Jaya Jaya ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-03 03:45:44",
    "text": "aplikasi ini makin kesini makin jelek, setelah diupdate malah makin merosot pelayannya, sy mengajukan pasang baru sudah hampir sebulan blm diverifikasi oleh unit tempat sy mendaftarnya, pokonya retingnya sy kasi 1 saja sangat2 buruk pelayannya setelah di update.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-03 02:51:25",
    "text": "Apk aneh, masuk dan daftar kyak sama aja. gua udah brapa kali nurutin tapi Stak disitu2 aja Harus nya pilihan login ga kyak gtu. gua udh punya akun sblm nya krn apk nya kehapus masa daftar lg kan dongo藍 udh gt gak ada kolom pin pulak seakan akan daftar akun baru...",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-03 02:45:47",
    "text": "aplikasi ini memudahkan pelanggan untuk aduan adanya ganguan listik padam atau gangguan pada instalasi pln...respon petugas cepat dan tanggap akan permasalahan serta cara mengatasi...petugas ramah dan sopan serta komunikasi baik terutama jika perlu waktu untuk perjalanan karena petugas mobile sedang menangani permasalahan di tempat lain..terimakasih",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-03 00:28:52",
    "text": "dftr psb dri tgl 29 blm diverifikasi, trs ajukan keluhan ke layanan pelanggan biar psb nya cpt di verifikasi pln unit blng nya iya aja nnti ditindaklanjuti, nnt dihubungi tapi uda sampe 4kali protes buat ulang laporan lagi ttp aja blm di verifikasi sampe sekarang. ditanya 'ini kalo sampe blm di verifikasi gmn?' katanya 'kami tindaklanjuti secepatnya' tp ttp aja smpe hari ini blm jg mending kalo uda lama gini langsung acc kalo ditolak itu buang buang waktu nunggunya. mana responnya template semua",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-02 21:35:10",
    "text": "update ke versi terbaru permohonan pasang baru jadi ribet masalah pengesahan,pembayaran no regis bisa di bayar jika sudah ada verifikasi dari pln unit,versi sebelumnya lebih nyaman,setelah permohonan di setujui no regis bisa di gunakan.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-06-02 15:51:55",
    "text": "Pelayanan maksimal , pertahankan untuk kedepannya , ui mudah dipahami dan sederhana",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-02 11:46:55",
    "text": "Aplikasi PLN Mobile sangat membantu saya dalam mengakses layanan kelistrikan dengan mudah dan cepat! Fitur Swacam sangat berguna untuk mencatat meter secara mandiri.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-02 11:22:24",
    "text": "untuk aplikasinya oke ya.. dan untuk pelayanan PLN datang ke rumah saya waktu lalu pun juga baik sekali,pekerja PLN nya ramah dan sangat membantu sekali..sangat baik dan oke. terimakasih PLN",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-02 10:31:50",
    "text": "dengan adanya apk PLN MOBILE..sangat membantu dan mudah cara penggunaan nya.sehingga bisa melakukan catat meter mandiri..kita bisa liat tagihan dan pemakaian kwh perbulan...",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-06-02 08:21:44",
    "text": "Aplikasi yg sangat bagus.. Menjadi solusi buat Pelanggan PLN yg ingin melakukan pendaftaran pasang baru dan perubahan daya..serta bisa jg untuk pengaduan listrik padam dan lainnya.. dengan PLN mobile smua jadi mudah",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-02 07:53:09",
    "text": "aplikasinya makin bagus aja.sekarang kalu mau buat laporan keluhan gampang banget.dan yg pasti lebih simpel dan bisa pantau progresnya.aplikasinya sudah makin banyak fiturnya.semoga akan semakin banyak tambahan fitur yg bisa mempermudah pelanggan sukses terus untuk pln mobile tambah daya juga lebih mudah.semua dalam satu gengaman.semoga selalu adaupdate terbaru yg lebih baik.mantap untuk splikasinnya.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-02 06:58:33",
    "text": "Aplikasi sangat membantu, pengaduan listrik mudah, dan sudah bisa dilakukan tracking progres pengaduan.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-06-02 05:59:22",
    "text": "Aplikasi Sagat bagus dan praktis, karna membarian kemudahan dan hemat waktu, cukup dari rumah sudah bisa bayar listrik ,pasang baru ,perubahan daya dan mengatasi keluha2n, Mantap..",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-02 05:51:51",
    "text": "Ga jelas kali aplikasi nya, ga bisa login menggunakan email harus dri nomor hp sementara nomor saya sudah tidak aktif. saya cek di FaQ ada instruksi login menggunakan email, tapi ketika di praktekin caranya berbeda dengan instruksi yang di FaQ. Di FaQ step terakhir ada opsi gunakan \"\"alamat email\"\" yg pada akhirnya di arahkan ke akun email untuk cek kode otp sementara setelah saya ikutin opsi tersebut tidak ada. saya sudah chat ke CSnya tapi responnya lambat dan belum ada hasil sampai sekarang.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-01 13:50:53",
    "text": "pelayanan yg cepat.. dan yg sangat penting.. semua gratis tanpa biaya aneh\"\" seperti dulu.. dulu ganti mcb sampai 200 rb.. skrng gratis.. cepat dan beres.. terimakasih",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-01 13:49:00",
    "text": "Aplikasi aneh, sering ditemui tulisan awal tidak ada tagihan, tapi ketika dicek ada tagihan blm terbayar. Menu pembayaran semuanya biaya admin lumayan gede... Mau login dibuat ribet, ada pilihan buat pin utk transaksi, muncul error. Dibuat tanpa pin, malah kembali ke awal",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-06-01 11:30:59",
    "text": "Customer Support ramah, Pelaporan keluhan ditangani dengan cepat & tepat, Implementasi aplikasi sangat baik, UI & UX nyaman dan menarik.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-01 07:44:25",
    "text": "aplikasi yang sangat membantu. ada fitur pengaduan yang super fast respond. tidak khawatir lg klo sewaktu2 ada gangguan.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-06-01 04:12:18",
    "text": "dengan apk pln mobile saya sangat terbantu sekali dengan fitur yg semakin keren semua menjadi mudah dan nyaman.fitur pengaduannya benar benar cepat memprosesnya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-31 23:40:08",
    "text": "Aplikasi bukannya berkembang ...malah mundur ke belakang....versi terbaru malah makin banyak persyaratannya kayak pinjol segala,kan sudah ada Instalatir, dan juga LIT pengamanannya udah ada di mereka juga ,pasang baru yang harusnya 1 hari beres sekarang bisa 4 hari...karena proses verifikasi pln unit yg lama",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-31 12:40:24",
    "text": "Dengan adanya aplikasi PLN Mobile, saya merasa sangat terbantu dengan adanya fitur-fitur yang keren dan mudah untuk digunakan. Semoga kedepannya semakin bagus lagi.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-31 07:00:07",
    "text": "pelayanan ramah, tanggap dan cepat.. saya di bantu pendaftaran tambah daya, jd urusan lebih mudah.. Terimakasih PLN. smg kedepannya sll inovatif, bermanfaat untuk masyarakat dan lebih baik seluruhnya..",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-31 05:40:07",
    "text": "Sangat membantu saat lapor gangguan fast respon, proses pasang baru dan permohonan tambah daya juga lebih mudah.. Semua dalam satu genggaman.. Semoga selalu ada update terbaru yang lebih baik.. trim",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-31 03:44:46",
    "text": "aplikasi memudahkan n bermanfaat bngt, cepet nanggepin,gercep/ gerak cepat.. good job pak PLN .. terimakasih  jdi keluh kesah terluapkan di sini sekian lama.. sya Bru tau aplikasi ini,kenapa tidak dari dulu ya來.. semoga TDK ada masalah n kendala lgi dri listriknya aamiin 爐",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-31 02:40:31",
    "text": "Sangat Membantu untuk semua kebutuhan tentang kelistrikan dirumah. Isi token ataupun bayar listrik tinggal dari hp saja, laporan gangguan listrik pun cepat. Ada layanan wifi nya jg.mantab dah",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-30 15:45:34",
    "text": "Ini bagaimana aplikasinya sih?! Mau mengajukan keluhan pemadaman listrik saat mau memasukkan alamat malah tidak bisa terus?!. Tulisannya \"\"Terjadi kesalahan pada server\"\" terus. Niat tidak sih buat aplikasinya?! Bukannya apa-apa, gimana kalau yang dirumah itu orang tua/sepuh yang gaptek. Sementara yang punya HP tidak dirumah atau merantau. Orang tua hanya bisa telpon kalau listrik mati tengah malam, tidak tau mau mengadu kesiapa atau kemana. Siapa tau sedang urgent, apa lagi orang tua.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-30 02:06:47",
    "text": "Sesungguhnya PLN sudah Sangat Maju dengan adanya Aplikasi PLN Mobile Versi 5.2.68, namun di tarik kembali Menjadi mundur Dalam penjualan arus khusus utk pasang baru dan migrasi , karena versi 5.2.70 sangat buruk dan menyulitkan pelanggan",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-29 15:23:28",
    "text": "masih blm sempurna kalo di pakai 2x yg ke2 nya loding ga mau muncul pas mau ketik no legester SLO nya. tolong sempurnakan agar akses nya lebih cepat masih mending versi yg lama ,cepat akses nya dan ga loding terus pas 2x nya",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-29 13:00:15",
    "text": "aplikasi pln mobile sangat membantu,dan ketika ada kendala tinggal pencet fitur pengaduan dan ini sangat membantu,pelayananya juga bagus dan cepat ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-29 12:32:32",
    "text": "terima kasih pln mobile atas aplikasi nya sangat membantu kami dalam mengatasi gangguan liskrik kapanpun dan melakukan pemasangan listrik baru,perubahan daya,dan mingrasi sangat mudah dilakukan",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-29 12:22:42",
    "text": "sangat praktis, mudah digunakan, fitur-fiturnya banyak.. mempermudah dalam transaksi. Semoga kedepan terus konsisten dan tambah baik lagi.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-29 12:05:39",
    "text": "aplikasi PLN MOBILE sering ERROR / BUG !!! percuma sering update juga bukanya makin bagus ni mah malah sering error / bug parah parah parah... !!! SPKLU EV / R2 jg sering error Why.... ???",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-29 10:50:32",
    "text": "Sangat Membantu dan Praktis! Aplikasi PLN Mobile sangat memudahkan saya dalam mengakses layanan listrik. Mulai dari cek tagihan, beli token listrik, hingga pelaporan gangguan—semua bisa dilakukan dalam satu aplikasi. Tampilan aplikasi juga user-friendly dan informatif. Respons petugas cepat saat saya melaporkan gangguan. Terima kasih PLN, semoga terus meningkatkan pelayanannya!",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-29 08:51:37",
    "text": "Aplikasi mobile ini dapat membantu dan mepermudah kita dimana dan kapan saja,dengan aplikasi ini kita mendapatkan informasi seperti,bisa melakukan pengaduan jika ada masalah,tagihan listrik setiap bulannya",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-29 07:16:03",
    "text": "Saat terjadi gangguan tidak perlu bingung, Bisa langsung menggunakan aplikasi ini untuk mengadukan masalh gangguan listrik, bisa di gunakan kapan saja dan dimana sja,langsung di respon dan di tangani dengan baik. Plm mobile kereeeen, mantaaabbbbb,",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-29 07:10:55",
    "text": "kesulitan dalam melakukan permohonan tanbah daya karena app mendetect umur 17th padahal data2 sudah disesuaikan di unit terdekat. dbantu solusi tercepat. terimakasih sudah tertangani",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-29 03:56:22",
    "text": "nggak ada guna nya aplikasi ini, percuma, pengaduan berkali-kali nggak ada tindakan sama sekali, buat kalian yg ada masalah kelistrikan mending benerin sendiri, kalau di laporin juga nggak akan ada penanganan apapun ,yang ada cuma janji\"\" doang.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-29 02:19:18",
    "text": "terima kasih PLN ,, pelayan via PLmobile sangat cepat dan tanggap ketika d meteran ada catatan periksa langsung ajukan pengaduan ke PLN mobile dan tidak menunggu lama langsung ada via wa untuk pemberitahuan dan penanganan ny. nuhun",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-29 01:56:00",
    "text": "pln mobile sangat membantu, terutama disaat terkendala dengan lokasi yg terpencil, terimakasih kasih pln mobile, semoga kedepannya lebih terupdate lgi dan semakin canggih lgi.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-28 15:58:40",
    "text": "App mudah digunakan, tidak ada iklan², tampilan mudah difahami untuk pemula dan mantap respond cepat dan baik. jaga terus performa kinerja yang baik seperti ini. terima kasih ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-28 14:24:10",
    "text": "Kembali saya kasih bintang 1 ya, parah bgt skrg setiap hari listrik mati, bahkan sehari bisa berkali2 dgn durasi yg lama berjam2 !! slow respon pula",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-28 12:40:40",
    "text": "햺헉헅헂헄햺헌헂 헇헒햺 헌햺헇헀햺헍 햻햺헀헎헌 햽햺헇 헆햾헆헉햾헋헆헎햽햺헁 헉햾헆햻햺헒햺헋햺헇 헄햺헉햺헇 햽햺헇 햽헂헆햺헇햺 헌햺헃햺. 햿헂헍헎헋 헇헒햺 헄햾헋햾헇 햽햺헇 헌햾헆햺헄헂헇 햼햺헇헀헀헂헁",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-28 12:16:03",
    "text": "pasang baru lebih mudah sekarang,,,sambil tiduran di rumah daftar kemarin besok langsung keluar,,,god job buat yg punya aplikasi+pelayanan juga transfaran",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-28 11:11:20",
    "text": "Bravo team IT dan Pengembang aplikasi PLN, compatible banget, user friendly, hampir semua kebutuhan listrik pelanggan sudah terpenuhi dalam aplikasi ini, next mungkin bs dikembangkan jg untuk perubahan tarif listrik dr (misal, dr tarif rt ke tarif bisnis, industri, dll) Edit : Aplikasinya agak sedikit ganggu nih, minta penilaian terus..",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-28 08:40:55",
    "text": "PLN Mobile telah berkembang menjadi SuperApp yang benar-benar mempermudah pelanggan dalam mengakses layanan kelistrikan. Fitur-fiturnya lengkap, antarmuka makin intuitif, dan performa aplikasinya jauh lebih stabil dibandingkan versi-versi sebelumnya.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-28 08:31:41",
    "text": "Aplikasi PLN Mobile mudah digunakan,menu nya lengkap dan pelayanan nya cepat. Sekarang informasi tentang PLN bisa dilihat di aplikasi PLN mobile dan proses Pasang baru,perubahan daya atau lapor gangguan bisa lewat aplikasi pln mobile",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-28 08:29:20",
    "text": "Aplikasi Pln Mobile sangat membantu sekali dg fitur yg semakin keren dan canggih. Fitur pengaduan nya fast respon dan hasil pelaporan juga bisa kita lacak di aplikasi nya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-28 07:38:35",
    "text": "Aplikasi sangat membantu sekali untuk pengaduan gangguan listrik, tambah daya, pasang baru dan lain² nya. sebagai pelanggan sangat terbantu dengan adanya aplikasi ini kita tidak perlu ke kantor PLN tinggal nunggu aja di rumah",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-28 07:20:08",
    "text": "pln mobile sangat membantu kami dalam mempermudah urusan kwh meter n tidak mesti harus melewati ke kantor lansug,lebih-lebih dlm daerah pelosok sekarang semakin mudah dengan adanya pln mobile.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-28 05:23:59",
    "text": "Ternyata sangat mempermudah, terutama untuk saya yang sering bertransaksi. Untuk membeli kebutuhan token listrik, transaksinya juga tidak ribet.. untuk program promo tambah daya nya bisa lebih sering ya....",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-28 03:24:56",
    "text": "aplikasi bikin emosi, buat pengaduan aja lama banget loadingnya mapsnya dan sering mati listrik hilangkan aja pilih titik lokasi kalau dana terbatas. langsung mengisi form aja",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-28 02:59:27",
    "text": "Aplikasi ini sangat berguna! Saya suka fitur-fiturnya yang lengkap dan antarmuka yang mudah digunakan. Aplikasi ini sangat membantu, Saya sangat merekomendasikan aplikasi ini kepada siapa saja yang membutuhkan.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-28 02:11:40",
    "text": "Aplikasi yang sangat user- friendly, Informatif dan fleksibel, sangat Recommended sekali biar ngurusin masalah kelistrikan gak pakai ribet. Kalau ada kendala pengaduan lewat aplikasi juga sangat fast response Service pelanggannya maksimal. Aplikasi membatu, saat adanya gangguan listrik bisa langsung tracking dan cepat penanganan, juga informasi terbaru terkait pemadaman listrik, migrasi, tambah daya,tagihan pasang baru dsb. Tingkatkan terus aplikasinya, good job PLN mobile",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-28 02:11:19",
    "text": "Aplikasi yang sangat user- friendly, Informatif dan fleksibel, sangat Recommended sekali biar ngurusin masalah kelistrikan gak pakai ribet. Kalau ada kendala pengaduan lewat aplikasi juga sangat fast response Service pelanggannya maksimal. Aplikasi membatu, saat adanya gangguan listrik bisa langsung tracking dan cepat penanganan, juga informasi terbaru terkait pemadaman listrik, migrasi, tambah daya,tagihan pasang baru dsb. Tingkatkan terus aplikasinya, Terimakasih.. ok",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-28 02:05:01",
    "text": "aplikasi pln mobile yang mempermudah bertransaksi,pembayaran tagihan listrik,swacam,migrasi,dan cepat tanggap pengaduan pada saat ada gangguan.dan banyak lagi fitur2 yang mudah diakses.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-28 01:31:32",
    "text": "sangat terbantu dengan pln mobile, kemarin laporan gangguan dengan cuaca extrim bisa tertangani dengan baik dan cepat, terimakasih PLN",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-27 23:20:43",
    "text": "sudah jalan 3 hari untuk pengajuan pemasangan baru masih belum di verifikasi.... gimana ini? harusnya pengajuan seperti ini lebih cepat karna persyaratan sudah lengkap.. namun sebaliknya bahkan sampai saat ini juga belum ada konfirmasi apapun... jangan kan realisasi pemasangan 5 hari kerja verifikasi oleh unit terdekat aja belum sampai sekarang... tolong ditindak lanjuti..",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-27 14:53:43",
    "text": "semakin gak bermutu dan gak bermanfaat sistem pln mobile sekarang.. semua serba dipersulit terutama pasang baru daya 900 sudah seperti zaman dulu kala saja pasang baru hari berhari bahkan berminggu baru di acc pln... bukanya semakin mudah, malah semakin sulit. saran saya pln gak usah pakai pakai aplikasi deh gak ada manfaatnya juga kepada pelanggan semoga pesan ini dilihat pimpinan pln salam gak waras buat pln",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-27 14:51:21",
    "text": "Pembayaran LSP tidak bisa mohon bantuannya karena pada saat masukan pin bank selesai keterangan gagal pembayaran. atau ini Cek kembali masa berlaku tagihan atau limit top-up akun e-wallet Anda. Silakan hubungi penyedia jasa untuk info lebih lanjut, ya",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-27 13:13:22",
    "text": "aplikasi yang sangat bagus, mudah digunakan dan sangat membantu jika terjadi listrik padam. pengaduan cepat di tanggapi dan petugasnya ramah. Terimakasih PLN",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-27 10:39:45",
    "text": "Aplikasi yang sangat membantu, memudah kan segala urusan listrik, trimakasih PLN mobile yang telah menyajikan aplikasi listrik jadi mudah urusan listrik dengan adanya PLN Mobile, sukses selalu, dan selalu menjadi aplikasi listrik terpercaya ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-27 10:05:27",
    "text": "Aplikasi yang sangat bermanfaat dalam hal kelistrikan, mulai dari proses pasang baru yg sat set, pengaduan keluhan yg sangat cepat, juga bisa melakukan pembayaran di satu aplikasi. Terimakasih PLN Mobile",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-27 10:05:14",
    "text": "Aplikasi yang sangat user-friendly, Informatif dan fleksibel, Recommended sekali biar ngurusin masalah kelistrikan gak pakai ribet. Kalau ada kendala pengaduan lewat aplikasi juga sangat fast response. Service pelanggannya maksimal. Aplikasi membatu, saat adanya gangguan listrik bisa langsung tracking dan cepat penanganan, juga informasi terbaru terkait pemadaman listrik, migrasi, tambah daya, tagihan pasang baru dsb. Aplikasi juga mudah digunakan,overall good",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-27 08:21:25",
    "text": "Aplikasinya makin bagus aja, Sekarang kalau mau buat laporan keluhan gampang banget, dan yang pasti lebih simpel dan bisa pantau progressnya. Aplikasinya sudah makin banyak fiturnya. Semoga akan semakin banyak tambahan fitur yang bisa mempermudah pelanggan. Sukses terus untuk PLN mantap untuk Aplikasinya ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-27 04:34:10",
    "text": "Makin kesini makin suka error, transaksi selalu pending padahal pulsa sudah tersedot. Dan juga lemott sekali khusus apps PLN",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-27 03:01:37",
    "text": "Bintang Lima buat PLN Mobile, karena sangat membantu pelanggang dalam hal tambah daya, pemasangan baru, membayar rekening listrik dan membeli token, Bahkan kita bisa membaca meter mandiri atau(Swacam) terbaik lah PLN MOBILE. #Jaya Terus PLN Mobile",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-27 02:01:13",
    "text": "sangat puas dengan layanan PLN Mobile! Aplikasinya sangat praktis dan user-friendly, memudahkan saya untuk cek tagihan listrik, beli token, dan lapor gangguan hanya dalam beberapa klik. Notifikasinya juga sangat membantu untuk mengingatkan jatuh tempo pembayaran. Respon terhadap pengaduan cepat dan petugasnya juga sigap. Aplikasi ini benar-benar membuat urusan kelistrikan jadi jauh lebih mudah dan efisien. Terima kasih PLN!",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-26 14:56:35",
    "text": "aplikasi PLN moblie ini membuat saya lebih menghemat waktu dan mudah dalam apapun dalam hal kelistikan tidak perlu lapor kerusakan kekantornya cukup melalu i pln mobile kami bisa lapor listrik disaat ada kerusan dan tidak perlu keluar rumah untuk beli token listrik dan tagihan cukup dengan dengan aplikasi ini lebih hemat waktu dan waktu saya bisa untuk pekerjaan lain nya. terimakasih pln mobile.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-26 14:34:43",
    "text": "Aplikasi sangat baik, responsif dan sangat membantu untuk transaksi dimana saja dan kapanpun serta memberikan kemudahan untuk pasang baru, tambah daya dan laporan gangguan. Pln mobile semakin inovatif.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-26 09:34:38",
    "text": "Aplikasi PLN Mobile sangat membantu! Saya bisa cek tagihan listrik, beli token, dan lapor gangguan hanya lewat HP. Prosesnya cepat dan mudah, tampilan aplikasi juga user-friendly. Terima kasih PLN, sekarang semuanya lebih praktis!”",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-26 08:50:22",
    "text": "Musim hujan jd salah satu kendala dan repot krna harus kluar untuk isi pulsa listrik ,ketika habis. Berkat aplikasi PLN Mobile semua terasa lebih mudah.pembelian token listrik,simulasi biaya tambah daya dan kemudahan lain dpt dinikmati dengan aplikasi ini.jd tidak perlu kluar rumah untuk isi pulsa listrik lagi Terimakasih PLN",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-26 08:05:36",
    "text": "praktis memberi banyak kemudahan dan hemat waktu. sangat membantu dalam masalah kelistrikan, seperti pengaduan listrik padam, pasang baru, tambah daya, pembayaran listrik dan pembelian token semuanya lebih mudah dengan PLN MOBILE",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-26 07:33:00",
    "text": "aplikasinya,parah banget,aku registrasi pemasangan baru,Saya masukan no sertifikat SLO,tanda titiknya selalu berubah,di edit untuk jadi normal GK bisa jg,tolong perbaiki aplikasinya,樂",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-26 07:08:16",
    "text": "Trima kasih PLN dengan Adanya aplikasi PLn mobile semua jadi lebih mudah dari pembayaran rekening listrik,pelaporan Gangguan listrik,pasang baru,perubahan Daya dll. Apalagi sekarang banyak fitur-fitur baru Pokoknya Luar biasa deh, Ayo kawan2 buruan pakai PLN Mobile segala urusan jadi Lebih Mudah dan cepat.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-26 05:24:35",
    "text": "Aplikasi yang sangat bermanfaat dan mudah dalam pengoperasiannya serta selalu up to date dan berkembang pesat..",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-26 03:50:40",
    "text": "makin di update, malah makin ribet fitur barunya. pasang baru makin ribet. sama halnya dengan apk sampah. gak ada menfaatnya kalau apk di update, bukannya makin update makin mudah dan gampang. eh malah makin ribet. kek mau jadi apk koruptor nih makin di update kedepannya.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-26 03:41:54",
    "text": "aplikasi ini membuat saya merasa nyaman dengan adanya aplikasi ini membuat saya semakin mudah untuk melakukan transaksi secara langsung Tampa hambatan masalah pln,trims apk pln mobile",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-26 03:28:30",
    "text": "aplikasinya sangat mempermudah pembayaran di mana dan kapan saja, jadi tidak perlu khawatir lagi jika token listrik akan habis. selain itu pihak pln mobile juga memberikan tutorial melakukan transaksi dengan jelas di yt! terima kasih untuk bantuannya!",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-26 02:52:25",
    "text": "senang rasanya setelah ada aplikasi PLN mobile, benar-benar sangat membantu dalam hal yang berhubungan dengan kelistrikan, fitur-fitur yang menarik dan memudahkan penggunanya, sukses dan terus berkembang PLN ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-26 02:41:47",
    "text": "Berbagai fitur yg tersedia. Urusan Listrik jadi lebih mudah dan cepat serta menghemat waktu dan biaya .Ada point yg dapat di tukar dgn berbagai hadiah. Tunggu apalagi ayo down load dan Update versi terbaru pln mobile.. PLN Terbaik. ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-26 02:18:04",
    "text": "sangat mudah di gunakan dan mudah untuk melakukan transaksi pembayaran listrik paskabayar atau prabayar dn pasang baru atau pun tambah daya.. mendapatkan info pemandaman dan pemakai perbulan",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-26 02:07:13",
    "text": "Permohonan pasang baru lebih cepat dan mempermudah dalam pembelian token dan pembayaran tagihan listrik dan berbagai manfaat lainnya menjadi lebih mudah (All in one), banyak hadiah menarik dan makin update. Mantap pokoknya.................",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-26 01:47:09",
    "text": "Terimakasih PLN , hadir nya pln mobile sangat membantu sekali untuk konsumen, mungkin ditingkatkan kembali untuk proses permohonan nya agar bisa dipercepat dan dipermudah.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-25 20:08:40",
    "text": "knp ya saya sdh pake aplikasi PLN mobile, tiap bulan selalu rutin melaporkan meteran saya (rumah) saya foto meteran saya kirim lewat aplikasi PLN mobile, tp hampir tiap bulan msh di datangi petugas PLN utk mencatat meteran di rumah saya.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-25 17:49:54",
    "text": "sangat membantu bagi pelanggan PLN di seluruh negeri terutama di bidang kelistrikan tapi setelah update baru baru ini saya agak sedikit kecewa karena fitur pasang baru semakin ribet terlalu banyak foto yg di upload jadi selalu gagal terus gak kayak tahun kemarin sangat mudah untuk layanan pasang baru listrik kalo bisa di perbarui lagi min supaya pelanggan lebih nyaman menggunakan nya terimakasih ",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-25 12:15:47",
    "text": "respon cepat, mantap sekali, klu mau pengaduan lampu padam atau ada bermasalah, sangat gampang, respon juga cepat, plis gini terus jgn berubah.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-25 06:46:32",
    "text": "Kenapa aplikasi ini dari kemarin gangguan boss,tolong segera di perbaiki boss Setelah update aplikasi nya lebih ruet gini,udah lemot Tolong segera di tindaklanjuti boss,biar aplikasinya bisa lancar kayak dulu lagi",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-25 03:43:19",
    "text": "Aneh... daftr online foto ktp segala hal hingga bayarnya online tapi tidak pernah ditindak lanjuti dan harus proses manual lagi., bawa syarat\"\" manual lagi ke kantor... lebih baik taunya manual aja...",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-25 03:10:23",
    "text": "aplikasi membantu, tapi berat nya minta ampun, saya membuat permohohonan pemasangan baru dari siang sampe malem terus saja loading di bagian pembelian token yang tidak muncul, setelah muncul muat ulang terus di bagian SLO, katanya bisa bikin SLO sekalian di aplikasi tapi sulit nya",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-25 01:38:33",
    "text": "sangat berbeda dengan versi lama..terlebih di fitur pasang baru. lemot saat masuk sesion per sesion..kembalikan saja ke versi lama..kecewa dengan versi baru ini",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-25 00:25:16",
    "text": "PENGAJUAN BARU PASANG LISTRIK DENGAN. PLN MOBILE DENGA VERSI TERBARU LEMOT BANGET INI. MAU PASANG BARU. APLIKASI NYA LEMOT BANGET. MENDINGAN VERSI YG LAMA. YG VERSI BARU INI INPUT DATA GA BISA BISA . KACAU. PADAHAL KONEKSI WIFI DAN DATA SAYA UNLIMILID DENGAN BANWITCH BESAR. DAN INTERNET NYA LANCAR...",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-24 14:08:14",
    "text": "saya mau pengajuan pemasangan satu pintu tapi dari aplikasi ada opsi yang tidak bisa untuk melanjutkan yaitu pendaftaran tampilan nomor 2 (koneksi untuk) tapi tidak ada tampilan nya",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-24 13:10:03",
    "text": "Malah gak bisa masuk akun yang lama dari email. Jadi ilfil sama aplikasinya. Cobalah konfirmasi dulu dari awal. Jadi kami bisa perbaharui akun kami menggunakan nomer handphone. Terus gimana dengan akun kami yang lama dan nomer handphone sudah terblokir. Tanggung jawabnya dong admin. Sekarang makin update makin susah dipakai aplikasinya..lola",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-24 12:56:49",
    "text": "terimakasih pln saya sudah beberapa kali mengatasi masalah yg seperti ini dan hasilnya berhasil tidak pernah gagal lewat apk ini, ini gercep bgt menanganinya ,",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-24 12:18:19",
    "text": "Aplikasi makin lama makin Parah. Laporan gangguan lama petugas datang.tp di status laporan pengaduan sudah nyala. Tdk sesuai apa yg ada di lapangan.Dan untuk aplikasi setelah beberapa kali update tidak tambah baik,malah tambah buruk. lemot sering ngeBug.untuk pengajuan perubahan daya saja ribet dan lama proses nya. mohon kami sebagai pengguna aplikasi dan pelanggan PLN. Untuk pelayanannya agar ditingkatkan lg",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-24 05:23:24",
    "text": "aplikasinua nge bug terus. capek nunggunya loading. knp ya kayak aplikasi bebasis pemerintahan semuanya gini. lemot ngga jelas",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-24 02:37:29",
    "text": "pengunaan baca meter mandiri keakuratannya lebih tepat dan sudah di ketahui berapa total biaya listrik yang akan di bayar, mantap tidak melulu soal pelayanan gangguan listrik ada hal2 lain yang patut di coba dalam aplikasi PLN mobile ini",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-24 02:18:21",
    "text": "masih bagusan versi sebelumnya, daftar meteran baru sering stuck , formulir tambah daya banyak bug, input NPWP harus 16 digit tidak mendukung npwp 15 digit, tidak mendukung karakter lain selain angka.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-23 12:49:59",
    "text": "kenapa sih skrng kalo mau transaksi harus verifikasi dari unit ULP. bikin lama bikin lelet bikin ribet. seharus nya dengan perkembangan skrng apa2 nya harusss cepetttt. ini tambah2 kayak pinjoll layanan nya.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-23 09:51:58",
    "text": "terima kasih pln mobile aplikasinya sangat membantu untuk pasang baru,gangguan keluhan,beli token listrik kapan saja dan di mana saja.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-23 07:51:09",
    "text": "aplikasi yg sangat membantu di saat kita kehabisan token listrik di tengah malam,dan jga saat kita mengalami gangguan listri,tinggal klik aplikasinya masalah terselesaikan",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-23 06:05:58",
    "text": "sangat membantu sekali aplikasi ini sehingga tidak menunggu lama seperti contoh fitur pengaduan di aplikasi ini petugas tidak sampai 30mnt langsng datang...terima kasih PLN mobile",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-23 03:59:24",
    "text": "Terima kasih PLN, semakin mudah dan cepat dalam pelaporan gangguan, informasi kelistrikan, promo tambah daya beli token listrik & keluhan cepat diatasi, terbaik ⭐️⭐️⭐️⭐️⭐️",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-23 03:27:06",
    "text": "sulit memesan tambah daya, sudah menyesuaikan nomor NIK, tapi pas mau pesan nomornya berubah sendiri jadi ga valid",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-23 03:26:59",
    "text": "mau pasang baru susah banget, di suruh milih penggunaan untuk apa. tapi tidak yang bisa di pilih. gitu aja terus. sekalinya ada pilihan, loading ke next step nya. gk ada bisa di apa apain lagi apk nya. mohon untuk di tingkatkan. terima kasih.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-23 02:43:54",
    "text": "kecewa saya transaksi sudah sukses pas saya cek di apk PLN MOBILE malah masih nunggu pembayaran saldo saya tidak dikembalikan juga lagi gimana si!!!!!!",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-23 01:33:28",
    "text": "mau beli token listrik aja susah betul tulisan nya server error tolong perbaiki lah kalau aplikasi gak bisa jalan dengan lancar ya gak usah di buat aja aplikasi nya",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-23 01:33:18",
    "text": "Terimakasih untuk PLN yang sudah mempermudah pelayanan,mulai dari penanganan gangguan,Rubah Daya bs menjadi lebih mudah,ada juga fitur swapcam yang mempermudah catat meter.. PLN terbaik",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-22 23:16:05",
    "text": "ditanggal 22 meni 2024 saya membeli vocer listrik disini, setelah pembayaran saldo langsung dipotong setelah semalaman kadaluarsa, tapi saldo tidak dikembalikan dan dijawab oleh tim PLN saya tidak ada pembelian ditanggal segitu, padahal bukti pembelian dan transfer sudah adaa, saya sangat kecewa",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-22 22:57:34",
    "text": "Sangat tidak puas dengan aplikasi ini. saya membeli token di pln mobile dengan metode pembayaran ovo. di aplikasi ovo pembayaran fix sudah berhasil. Tapi di aplikasi PLN MOBILE, transaksi token menunggu terus dan tidak berhasil. Saya benar benar kecewa, uang keluar, token tidak dapat",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-22 13:07:06",
    "text": "Tak kasih bintang 1 lagi sebab untuk proses verifikasi permohonan pasang baru sangat lama nunggunya,,masak dari tadi pagi belum juga di verifikasi, PLN mobile memang sangat merepotkan, dan memperlambat pekerjaan terimakasih",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-22 10:48:14",
    "text": "gak bisa Login, minta bantuan Customer Service via Live Chat gada penanganan, lewat Email malah terus² minta bukti screenshot pedahal udah 6 kali kirim tetep aja jawabannya kaya gtu, gak bisa memahami kendala, kaya ngobrol sama siatem gak nyambung.. parah..",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-22 07:36:27",
    "text": "updatean yg baru koq belum bisa dan untuk pemasangan baru pas bagian slonya masih acak acakan kapan bisa di perbaiki lagi",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-22 07:23:03",
    "text": "sangat membantu mempermudah akses yang berhubungan dg pln. tapi perifikasi akun sampai sukses agak susah ya. jadi harus sampe ke kantor cabang plnnya",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-22 05:41:59",
    "text": "aplikasi yang lengkap mulai dari pembayaran token hingga perubahan daya listrik bisa dilakukan dari handphone, sudah melakukan perubahan daya menggunakan aplikasi ini, jika ada kendala bisa dibantu oleh petugas di kantor pln terdekat",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-22 02:55:30",
    "text": "Mantappppppp, seru banget sosialisasi nya. sosialisasi terniat dan termodal, saya dapet parfum. Menambah pengetahuan saya juga tentang listrik dan saya bisa lebih berhati-hati saat sedang berhubungan dengan listrik",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-22 02:54:55",
    "text": "inii aplikasii baguss bangett dan sangatt bergunaa dalam mempermudah segala aktivitas, gaperlu ribet buat jauh' ke pln kalo mau melakukan pembayaran, gak usah lagi jauh' buat melakukan pengaduan",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-21 11:39:32",
    "text": "mati semingguan tiap hr. ada sehari mati hidup 20x. katanya mau diperbaiki. tapi hari ini mati lagi. awal2 kl pengaduan, masih ad update pekerjaan. sekarang boro2, ada dikerjakan atau tidak , hanya dia yg tau. setelah 5jam an baru hidup. pilih live chat awal2 msh direspon. skrg ud dimatiin kali live chatnya. selalu busy.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-21 10:52:32",
    "text": "dengan aplikasi pln mobile saya sebagai pelangan sangat terbantu dalam berbagai hal yang berkaitan dengan keluhan listrik dan tak perlu datang kekantor pln terdekat itulah kelebihan pln mobile dan semoga aplikasi ini semakin memudahkan pelangan pln",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-21 09:27:01",
    "text": "sangat praktis, mudah digunakan, fitur-fiturnya banyak.. mempermudah kalau ada pengaduan dan lain2. Semoga kedepan terus konsisten dan tambah baik lagi.. terimakasih pln",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-21 08:03:25",
    "text": "servernya sering eror/gangguan pada saat mau pasang baru, baru masukan 3 pelanggan setelah itu erorr trs, juga pulihnya lama sekali bisa smpai 1 hari",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-21 06:03:50",
    "text": "tolong dibantu saya mau cek nik untuk pemasangan baru ko kesalahan server terus ini gimana?? awal mau cek nik emg kesalahan nya saya pake mode prabayar pas diganti lagi jadi pascabayar nik nya jadi gk bisa dicek kesalahan server trs.. gimana benerin nya?? tolong dibantu",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-21 05:37:36",
    "text": "secara umum sudah bagus, namun ada masukan untuk riwayat transaksi sebaiknya diberikan tombol \"\"beli lagi\"\" untuk mempermudah pembelian token, karena id pelanggan yg terdaftar di aplikasi terbatas jumlahnya.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-21 05:06:10",
    "text": "Aplikasinya keren , mudah , kendala kelistrikan sekarang sudah mudah , terus bisa bayar , beli token pasang baru dan tambah daya dgn mudah",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-21 04:43:05",
    "text": "PLN mobile, Aplikasi yg sangat berguna di era modern ini,pengaduan masalah listrik sangat cepat, & bayar / beli token listrik sangat mudah. terimakasih PLN mobile.... maju terusssssssss",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-21 04:33:44",
    "text": "saya tidak bisa login akun pln mobile, sudah mencoba hubungi lewat live chat, setelah di cek alasan kenapa tidak bisa login,itu karna no yg saya gunakan terdaftar di dua email berbeda.sudah di komfirmasi melau email,dan sudah di beritaukan email mana yg saya gunakan. namun sampai saat ini belum juga bisa login pln mobile kembali. apa sesusah itu kah permasalahannya? hinda Sudah 1x24jam belum juga terselesaikan. apa kah keluhan saya benar\"\" di tindak lanjut, sampai saat ini saya blum bisa login",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-21 03:28:20",
    "text": "Kurang praktis.. Diminta foto KTP..masih hrs ngisi nomer KTP manual..diminta foto selfie dengan KTP jg.. Tidak nyaman.. Sudah gitu nunggu verifikasi 1x24 jam.. Hari gini verifikasi pake aplikasi mainnya lewat hari..",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-21 03:04:14",
    "text": "aplikasi pln mobile bisa daftar naik daya dan daftar baru secara praktis cepat dan tepat sasaran,pln mobile terbaik.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-21 03:00:11",
    "text": "setelah di-update ke versi terbaru, permohonan pasang baru tidak makin mudah,..malah tambah mempersulit..apalagi untuk verifikasi unit terkait, lama sekali pelayanannya...",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-21 02:33:37",
    "text": "Meski harus berulang2 mengisi data di aplikasi karena kurang mengerti. Tapi alhamdulillah akhirnya sukses juga dan tidak harus mengantri di PLN. Sangat membantu dan sangat memuaskan. Terima kasih",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-21 02:01:12",
    "text": "PLN Semakin Canggih,.... Cuma pakai aplikasi PLN Mobile semua Urusan keListrikan Tuntas... Mau Pasang Baru, Tambah Daya, Laporan Padam atau keluhan semua jadi satu Dalam Genggaman Aplikasi...  Serta banyak Promo² Discount nya juga Hebat PLN",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-21 01:54:48",
    "text": "Aplikasi yg sangat bagus, terus berkembang sesuai kebutuhan pelanggan. fitur semakin lengkap dan komunikatif, dan responsif, PLN mantap dan sangan memudahkan.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-20 16:06:36",
    "text": "Fitur semakin lengkap,cepat dan mudah. Untuk penanganan gangguan,listrik mati jam berapapun langsung di kerjakan",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-20 14:15:15",
    "text": "versi baru masalah baru, lebih enak versi sebelumnya. swacam bisa lebih dari 4 idpel, sangat membantu saya untuk memantau pemakaian listrik di toko2 saya lewat hp. ada diskon tambah daya, tapi persyaratan tambah dayanya dipersulit.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-20 13:51:24",
    "text": "Dapat banyak promo dan pelayanan yg instan dari aplikasi pln mobile, justru itu mengapresiasi sekali, smoga kedepan tambah lebih disiplin dan agresif tanpa ada kesulitan",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-20 09:29:29",
    "text": "aplikasi PLN mobile, sangat membantu sekali,,, banyak fitur yang ada seperti, pembayaran pengaduan pasang baru, perubahan daya dan migrasi dll, PLN mobile sungguh sangat membantu karena dapat menghemat waktu dan bisa tau info dan seputar kelistrikan terima kasih banyak 﫶",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-20 09:00:36",
    "text": "aplikasi pln mobile mudah dipahami, sangat berfungsi dengan menu yang di sediakan,tanpa perlu dtang ke kantor pln",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-20 08:54:28",
    "text": "Aplikasi sangat berguna, memberi banyak kemudahan dan menghemat waktu. memberikan kemudahan pengaduan gangguan, Padang baru, tambah daya dan banyak yang lain. Dengan PLN Mobile semua makin mudah",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-20 08:45:32",
    "text": "Aplikasi sangat membantu di kala susah dengan gangugan meter yang tiba2 mati tengah malam. Harapan agar cs xa lebih lembut lagi bila di hubungi,,, trimakasih",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-20 04:42:16",
    "text": "app bumn terkenal muter2 gk jelas atau busy, kadang gk singkron , tpi di pln ketika data/pembayaran telat singkron enak ada cs admin yg melayani tinggal chat beres, dan perbaiki bugs appnya harus rajin diupdate min,bumn harus terdepan biar masyarakat puas, hindari pembayaran via calo atau teknisi yg bukan tugasnya, pakai aplikasi lbh mudah, kl dirasa kesulitan hub cs admin app nya,..mantap",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-20 03:32:21",
    "text": "setelah update, malah semakin susah, moto nya yg kata nya \"\" lebih mudah \"\" tetapi malah menyulitkan pelanggan, apalagi pakai kk ktp dan foto dengan ktp, seperti mau pinjol saja... makin nggak beres, takut data2 di pakai pinjol belum lagi penginputan slo makin gak beres, KEMBALIKAN LAGI PLN MOBILE SEPERTI DULU",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-20 03:27:26",
    "text": "aplikasinya makin kesini makin di perbarui makin mempersulit masyarakat untuk pasang baru listrik. kita harus upload foto SMA KTP, upload rumah, upload Selfi berserta KTP. trus yang bikin lama prosesnya kita harus nunggu verifikasi dari unit pelayanan. gak kaya aplikasi seblumnya mempermudah dan dibuat simpel.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-20 00:57:15",
    "text": "hi admin, saya baru donwload aplikasi ini, kenapa ada notif registrasi Iconcash? apakah itu aplikasi rekanan PLN?karena jika itu aplikasi pinjaman, saya saya keberatan, nantinya bisa jadi akan ada penawaran dari telemarketing dan sangat mengganggu.dan jika iya saya mau dibatalkan untuk regiatrasi sepihak.trims",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-20 00:10:17",
    "text": "Aplikasi nya sangat bagus, dapat mempermudah kita dalam pembelian pulsa / token listrik dan lebih mudah ketika ingin menyampaikan keluhan kepada PLN. Aplikasinya sangat cocok di zaman serba digital seperti pada saat ini.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-19 23:34:29",
    "text": "setelah saya update sangat membebani kami. terlalu banyak harus ini lah itu lah. kami rakyat membayar.bukan meminta. kenapa harus di persulit untuk mengajukan pendaftaran.harus ada konfirmasi dari PLN. nah ini sudah hampir 1 Minggu siapa yg konfir. bikin resah saja..bilang saja butuh uang pelumas untuk melanjutkan psang baru..tidak juga kami di hubungi oleh pihak kantor. kita rakyat belum tentu di kampunya ada kantor PLN. harus ke kota dulu baru bisa pasang baru .merepotkan apa gunaxa app onli",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-19 15:34:03",
    "text": "aplikasi PLN mobile di aupgre malah bikin ribet kasian orang awam kalau mau permohonan PB maupun TD tidak bisa,,,persyaratan terlalu ribet...sebelum di upgrde aplikasi ini sangat2 membantu tpi apa setelah di upgrde terlalu ribet,,, kasian orang2 awam yang mau permohonan",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-19 13:53:04",
    "text": "sangat terbantu dg aplikasi ini, dlm hal pengaduan gangguan tidak usah bingung mencari kontak nomor petugas pln karena otomatis mereka yang langsung mengubungi",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-19 13:11:47",
    "text": "nambah daya aja susah nga jelas katanya diskon setelah bikin permohonan bolak balik disuruh foto dan tunggu 24 jam. besok di cek lagi begitu lagi kelamaan. ujung2nya bayar normal tapi jadi lebih cepat ANEHHHH",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-19 12:58:21",
    "text": "Aplikasi super yang sangat membantu untuk proses tambah daya dan pelaporan gangguan. Apalagi sering ada promo diskon tambah daya. Terus maju PLN.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-19 06:19:48",
    "text": "Aplikasi PLN Mobile sangat membantu! Sekarang saya bisa cek tagihan, beli token, dan lapor gangguan listrik dengan cepat dan mudah. Semuanya dalam satu aplikasi.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-19 06:18:12",
    "text": "sangat menyusahkan pakai foto selfie, kartu keluarga.. kayak mau pinjol aja.. verifikasi PLN juga terlalu lama.. sudah seminggu PLN blm verifikasi, padahal aturan PLN dulu kalau pelayanan PLN hanya 5 hari kerja saat setelah didaftarkan.. sangat merepotkan pelanggan",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-19 06:09:52",
    "text": "Katanya sisa perkiraan token masih 5 hari ke depan, eh. Malah udah bunyi di hari itu juga‍tolong diperbaiki lagi sistemnya. Sekelas pelayanan publik harus maksimal pelayanannya.... Terus sekarang mau daftar pasang baru juga di sistemnya lebih ribet peraturannya...tolong pasang notif pemberitahuan juga kalo mau ada pemadaman listrik jgn sampai mendadak",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-19 03:55:48",
    "text": "Tiap Update Makin bagus Makin percaya terus transaksi di PLN MOBILE , menu pembayarannya jg sekarang lebih mudah, fitur cari spklu jg oke bget Mantap gaess!!!",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-19 03:55:21",
    "text": "aplikasi yang sangat bagus dan tentunya rekomend untuk masalah kelistrikan, aplikasi yang mudah tentunya banyak fitur sperti pembayaran, pengaduan yang sangat cepat di respon.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-19 03:35:12",
    "text": "penggunaan buat pasang baru sangat bagus, tapi sedikit saran kalau bisa untuk administrasi nya jangan di persulit, soalnya takut bagi pelanggan yang kurang begitu paham soal pengoperasian pasang barunya, ujung2nya calo akan semakin berkeliaran lagi",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-19 02:56:33",
    "text": "aplikasi banyakan gak berfungsi, tambah rek bank ga bisa, mana it nya koq geblek banget buat aplikasi, sering lemot, lelet, bug",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-19 02:48:37",
    "text": "aplikasi sangat bersahabat, fitur lengkap, mudah digunakan, pelayanan cepat, petugas nya ramah, dengan pln mobile urusan kelistrikan semakin mudah.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-18 13:31:46",
    "text": "Lama sekali tanggapan Verifikasi pembayaran. Mohon maaf, aplikasi tidak memudahkan pelayanan masyarakat yang seharusnya. Semoga kedepannya aplikasi PLN mobile menjadi baik dan lebih baik. Sementara aku kasih bintang tiga Terima kasih ",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-18 11:59:38",
    "text": "setelah update yg terbaru byk persyaratan, padahal mau beli setrum aja intinya,tapi sudah kaya mau pinjol aja terutama daya 900 va, sangat mengecewakan,selain itu penginputan data SLO juga tdk singkron. bikin menghambat keluar registrasi aja",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-18 02:49:56",
    "text": "Bukannya mempernudah, malah Makin ribet..setelah update ke versi terbaru malah tidak bisa masuk pake nomor hp yg sdh terverifikasi sebelumnya. Notifikasinya akun anda perlu pengecekan. Live chat dg admin, gonta gnti admin, laporan yg sebelumnya mgkin tidak dicatat., harus mulai lg dr awal kita jelaskan problemnya. Rupanya belum siap nih....",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-18 00:50:50",
    "text": "sekarang pasang baru tambah daya jadi ribet harus ada selpy aploud photo KTP KK kalau orang awam seperti saya,atau orang tua belum tentu bisa. susah dan juga hp ada jg belum tentu mendukung.permudah dong bukanya jadi ribet",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-17 20:45:02",
    "text": "lampu tiba tiba mati..meteran eror..dengan aplikasi ini mantab gerak cepat.. pelayanan cepat walaupun sudah malam menjelang pagi..",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-17 14:33:20",
    "text": "pengajuan pasang baru, tambah daya serta migrasi versi terbaru pengajuan listrik seperti pinjol...udah g efektif dan cuma persulit pengajuan beda halnya seperti versi lama bukannya makin mudah malah makin sulit........",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-17 11:30:48",
    "text": "dr tgl 16 mei sy coba daftar PB R1T/900VA, tapi selalu eror di point 2 (pas pilih token). sy cb pilih paskabayar jg ttp eror. tp ketika saya coba ganti ke daya di atas 900VA, bs di lanjut. mohon di bantu solusinya, karena kami butuh nya daya 900 dan SLO jg daya 900 ",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-17 06:25:30",
    "text": "pada bagian pasang baru, saat menentukan token tidak dapat di pilih (bug) tulisannya Error. mempersulit saja, lebih baik aplikasi sebelumnya ketimbang saat ini, terlalu merepotkan. saya beri bintang 1 karena tidak membantu sama sekali",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-17 05:00:32",
    "text": "versi terbaru sangat bikin repot..mau Regis saja diharuskan turun lapangan untuk fto dokumentasi ini itu.. belum lagi proses verifikasinya lama sekali respon.. kita ini yg berada di Indonesia bagian timur masih banyak kendala tentang jaringan .. kalaupun harus turun lapangan untuk fto dokumentasi lalu diharuskan data langsung kirim saat itu juga.. bagaimana jadinya dg kami yg kendala di jaringan.. kemarin2 biasa Regis langsung ditempat yg ada jaringan.. sekarang bikin hidup makin susah..",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-17 03:50:33",
    "text": "update pln tolong di verifikasi otomatis karena data data untuk pasang baru daya 900va sudah di penuhi persyaratan nya. Permudah lah jalan masyarakat untuk pasang baru. jangan di persulit. gimana sih PLN skrg makin parah",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-17 03:35:23",
    "text": "saya mau tambah daya lewat app ini tpi malah ga bisa tulis email, jelas harus cantumkan email di data pengajuan tambah daya karna harus terverifikasi kode yg di kirim ke email.. ini malah kolom emailnya ga bisa di ketik/rubah.. iming2 diskon 50%nya itu palsu kali yah berarti.?",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-17 02:32:19",
    "text": "agak sedikit ribet dari yang sebelumnya, permohonan pasang baru harus disertai kk & foto bangunan & foto2 yg lain yg saat dimuat kb tidak mendukung, bukanmudah malah makin ribet",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-16 15:17:41",
    "text": "ini aplikasi udah baik, its oke harus melampirkan ini itu saat daftar pasang baru.. tp kenapa verifikasi ULP nya lamaaaaaaaa bangettt... ini mah beneran menguji kesabaran.. tolonglah yg sat set Das des... ",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-16 13:08:51",
    "text": "masih bintang 3 y kak krn ketika ingin ke customer service lemot skali dan menunggu layanannya lama sekali .. tingkatin lagi ya",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-16 12:04:26",
    "text": "gmna aplikasi pln mobile ini masak saya daftar udh 3 hari gk di verifikasi padahal data sudah saya lengkapin semua tinggal nunggu pln nya gk datang2 tolong dong segera di proses permohonan saya. kalo sudah di proses ranting akan saya naikan. terima kasih",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-16 10:32:59",
    "text": "Responnya sll gercep. Walaupun perbaikannya ga tau brp lama, at least sll ada team yg respon. Aplikasinya jg easy to use. BEST!",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-16 05:56:02",
    "text": "maaf ni ya ini masalah pasang baru,td,mugrasi,kenapa harus ada veripikasi dari pln unit,berarti memakan waktu berjam²untuk bisa/persetujuan dari pln unit,nah kalo sudah di veripikasi dan siap bayar skitar pukul 9 pagi itu KWH PB,TD,MIGRASI,tidak keluar karna sy bayar jam 9,ini saran sy bos jangan ada lagi jam bayar di batasin,dah di bikin ribet sudah bisa bayar malah ga keluar itu kwh,munkin bos²pln bisa cek pembayaran...heran sy,udah aja kaya yg kemarin²mudah dan simple...mohon di kaji lagi.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-16 05:01:05",
    "text": "semakin lengkap fitur2 nya.sangat membatu dan memberi kemudahan layanan .pasang baru .tambah daya dan info pemadaman listrik ada dalam aplikasi di tambah lagi peningkatan layanan yg langsung di respon cepat pokokx aplikasi mantap ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-16 03:53:47",
    "text": "waduh ribet amat ya versi terbaru nya PLN MOBILE versi 5.2.70 yg khusus permohonan penyambungan baru, terlalu banyak data dari pelanggan yg harus di masukkan di aplikasi permohonan nya, foto pelanggan lah beserta foto KTP DAN KARTU KELUARGA, ini kami mau bermohon listrik atau bermohon pinjol sih, semua data pelanggan di masukkan, jgn sampai di salah gunakan data dari pelanggan, oleh oknum yg tdk bertanggung jawab.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-16 02:25:28",
    "text": "Assalamualaikum Salam Sejahtera... menurut saya udah bagus tp tolong pembayaran nya jgn pake VA ( virtual account) agak ribet, Untung masih ada alternatif lain seperti gopay, dana dsb... Tingkatkan terus kualitas aplikasi nya, terima kasih",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-16 01:00:51",
    "text": "Sangat bagus sekali dan Luar Biasa karena sangat mempermudah pembayaran listrik dan pembelian token pulsa serta pembayaran lainnya .. PLN Mantap .. dan tetap Menyala terus menuju Indonesia terang benderang.. Thks PLN. ",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-15 20:24:30",
    "text": "pelayanan yang tepat waktu,langsung di tindaklanjutkan,terimakasih pokonya. dan untuk apk nya rekomend banget menurut saya,buat para orang² yang mageran hehehe,ga rempong harus keluar rumah.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-15 15:43:18",
    "text": "laporan melalui ini saja mas nyatanya sama saja tidak TL lama, hampir 4 jam padam lampu, BAYI DAN ANAK ANAK PADA KASIHAN.. TOLONG UNTUK UNIT BEKASI KOTA KABUPATEN JADI PERHATIAN.. KONSUMEN ANDA SANGAT MEMBUTUHKAN KENYAMANAN..",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-15 13:45:47",
    "text": "kenapa mau daftar pasang baru / tambah daya makin sulit... kenapa tidak dipermudah seperti versi sebelumnya... kan ujung2 nya sama tetap bayar juga , kecuali gratis",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-15 10:20:14",
    "text": "Banyak kemudahan dengan menggunakan PLN Mobile, mulai dari pengajuan pasang baru, tambah daya sampai pengaduan keluhan maupun gangguan dan beli token pun admin nya lebih murah bisa paylater jg lagi..terima kasih PLN",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-15 09:56:00",
    "text": "mantapp terus berkembang adakan chat wa agar pelanggar lebih mudah memahi untuk pemasangan via pln mobile sangat mudah dan juga murah dari pada lewat orang PLN dan prosesnya Cepat ...saya sarankan untuk segala urusan listrik terutama pemasangan baru lewat via aplikasi PLN MOBILE saja lebih efisien dan terhindar dari para oknum\"\" pemungutan Liar",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-15 08:30:08",
    "text": "semakin hari semakin buruk aplikasi nya, pengajuan pasang baru aja rumit benar, Dokumen nya sama seperti pinjol, Contoh seperti foto Selvi megang ktp dan KK dan foto bangunan,pada tahun 2024 tidak juga serumit ini,lebih baik di hapus aja aplikasi ini, Contoh aja di ULP Argamakmur Bengkulu Utara, sudah pengajuan pasang baru di aplikasi,malah disuruh kekantor lagi untuk ngantar berkas,, aplikasi ini bukan nya meringankan pelanggan malahan merepotkan pelanggan.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-15 07:54:16",
    "text": "aplikasi PLN mobile semenjak di update jadi sulit untuk daftar pasang baru dan sy sdh mengikuti panduannya sampai akhir dan pembayaran melalui bank blm jg dapat nomor VA dan itu pun masih menunggu verifikasi dari PLN setempat untuk bisa lanjut pembayarannya dan sampai saat ini blm juga di verifikasi PLN tlng di tinjau lg masalah aplikasinya,adanya aplikasi untuk mempermudah bukan mempersulit,dan kalau mau seperti itu ga usah aja ada aplikasi biar daftar pemasangan listriknya kembali ke PLN",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-15 06:49:02",
    "text": "Hi PLN, jujur saya mau kasih bintang 1. saya sudah buat laporan online 6x. 2x lewat pln mobile, 3x lewat email, 1x lewat DM IG. sejak bulan lalu blm ditangani. CS ramah & cukup fast respon. ternyata CS pusat yg ramah n aplikasi yg user friendly jg perlu dibarengi dg kinerja di lapangan yg bagus. Jika sekiranya laporan/pengaduan PLN belum mampu untuk merata, 1 pintu. mohon disertakan kontak kantor PLN terdekat yg bisa dihubungi vi WA. Atau buatlah CS perwilayah via WA yg infonya mudah di dapat.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-15 06:41:15",
    "text": "untuk aplikasi yg baru,ini jadi sulit,Teruma untuk pasang baru dan tambah daya,verifikasi di pln unit sangat lama,masih enakan yg lama.mohon untuk aplikasi pln mobil untuk di permudah kembali",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-15 04:55:01",
    "text": "Aplikasi yang joss makin lengkap dengan banyak promo menarik dan penanganan yang fast respon . Setiap update semakin banyak promo menariknya wuiiih mantap",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-15 04:31:21",
    "text": "Keren super kereeeeeen Media yang hi tech, sangat mudah penggunaannya, gak pakai lama, gak pakai antri, layanan petugas memandu sangat cepat, ramah dan responsif Sukses dan jaya selalu PLN",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-15 04:15:26",
    "text": "Aplikasi solusi terbaik , fitur banyak dan lengkap, serta pengaduan di pln jd lebih mudah, pelayanan sangat ramah jd terbantu sekali tanpa datang ke kantor PLN terdekat. beli token juga lebih gampang 殺, Trimakasih PLN Mobile.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-15 03:48:38",
    "text": "Aplikasi sangat baik,responsif dan sangat membantu untuk transaksi dimana saja dan kapanpun serta memberikan kemudahan utk pasang baru,tmbh daya dan laporan gangguan. Untuk komplain cepat di atasi.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-15 03:01:41",
    "text": "Aplikasi yang sangat memudahkan untuk informasi maupun laporan, bisa dimana-mana dan kapan saja, cepat dan mantap, PLN mantab mengikuti teknologi masa kini,ok mantap",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-15 02:23:09",
    "text": "aplikasi PLN mobile sangat membantu bagi kami,ketika kami kesulitan dalam bikin laporan gangguan listrik padam,ada aplikasi PLN mobile yg sangat membantu kami,laporannya cepat di proses dan petugas nya cepat merespon ⚡",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-15 02:06:20",
    "text": "setelah di update kenapa jadi semakin ribet dan mempersulit. harus ada KTP,KK,foto selfie dgn KTP udh kyk pinjol saja. setelah itu semua menunggu verifikasi PLN unit setempat baru bisa bayar. kalo saya ingin bangun perumahan 100 unit,apa harus selfie 100x juga? Indonesia apa2 serba di persulit,bukan dipermudah....",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-15 01:53:32",
    "text": "setelah di update ke versi terbaru bukan nya mempermudah proses tp mlah mempersulit pengajuan nya udh kya pinjol... versi terbaru harus nya di buat gampang bkn di persulit",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-15 01:25:35",
    "text": "Dulu psng baru lewat pln mobile ga ribet deh,sekarang musti ada foto KTP,KK,foto selfie pegang KTP sudah kyk pinjol. Sudah selesai itu semua harus nunggu verifikasi pln unit setempat untuk menunggu pembayaran nya,bagaimana sih......bukannya mempermudah malah mempersulit",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-15 01:07:08",
    "text": "sangat rumit untuk pelayanan pasang baru yang lewat biro untuk akses saja slo nya sesuai tapi input tidak bisa terbaca data nya masih baik PLN mobile yang belum update itu sudah mempermudah ini malah mempersulit",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-15 01:03:11",
    "text": "dari awal realesa masih banyak yg kendala..di PD email tidak bisa di ganti, sehingga tidak tau konfirmasi masuk ke email orang...kolom slo formatx gak sm dengan formatbslo dr lite...dan terlalublama dari senin samoai kanis blm clear jyga hh...padahal promo ada batasnya...semoga sj ada konpensasi perpanjangan waktu utk PD nya",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-14 22:50:53",
    "text": "makin lama aplikasi makin ribet. gk jelas sekali mempersulit pengguna aplikasi. mau melakukan penambahan daya aja super ribet. mending aplikasi versi sebelumnya. aplikasinya membantu. yg versi sekarang aplikasinya menyusahkan. aplikasi untuk mempermudah bukan mempersulit pengguna.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-14 11:53:42",
    "text": "amplikasi sangat jelek bagi versi yg lama kemarin sangat gampang peroses pasang baru dan Tamba daya, degan versi terbaru 2025 sangatla buruk.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-14 10:36:41",
    "text": "Untuk menu ubah data diri kolom NPWP yg bener pakai yg 16 digit atau 15 sih? diisi 16 data sudah muncul tp begitu disimpan minta yg 15 digit. diisi 15 digit minta 16 digit.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-14 09:25:05",
    "text": "Aplikasi setelah di update tanggal 10 malah tidak bisa untuk daftar pasang baru, setelah di coba berkali kali tetap tidak bisa, jadi terpaksa harus ke kantor PLN yang lumayan jauh.",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-14 09:09:30",
    "text": "terimanya kasih pln mobile, sdah memberikan kemudahan untuk mencegah masalah, tolong untuk pendaftaran pasang baru di perbaiki, setelah di update urus pemasangannya",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-14 09:04:44",
    "text": "Aplikasi yang mudah dan luar biasa.. saran saja kalau bisa utk Swacam buka di aplikasi mulai tgl 21 tiap bulan agar pencatatan tidak double dengan teman\"\" billman... Terima Kasih.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-14 07:06:29",
    "text": "aplikasi nya bgs...tpi kadang suka error koneksinya atw jaringannya gangguan,,, setelah ada pembaruan /update aplikasi knp jdi ribet aplikasinya,,terlalu bnyk yg tdk perlu yg harus di sertakan.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-14 06:59:09",
    "text": "kebanyakan bugnya setelah update. saya hanya ingin mendaftar pemasangan baru tapi ada halaman yg tidak bisa dilanjutkan dan itu sudah dari kemarin. entah error apa bagaimana. saya juga mau chat live sama admin di apk nya juga gak dikasih alesan sibuk. SANGAT TIDAK MEMBANTU!!!",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-14 06:12:44",
    "text": "hari ini sudah bisa update pln mobile. tapi di versi baru ini tidak bisa mengisi no sertifikat dengan benar. tanda titiknya tidak pada tempatnya dan menggagalkan proses berikutnya. mohon diperbaiki. terimakasih.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-14 04:23:33",
    "text": "sudah rilis versi v.5.2.70 tapi tetap ndak bisa tuk buat pasang baru aplikasi gagal gini kok di pertahankan pln aplikasi yg nyusah kan rakyat seluruh indonesia udah 1 minggu aplikasi ndak bisa di pakai kalau di dunia bisnis dan pelayana itu udah merah rapor nya udah. ndak bisa di andal kan lagi aplikasi yg. seperti pln mobile nya kembalikan ke lewat chorm yg seperti dulu jgn pakai mobile2an kalau teknologi dgn sdm tidak mendukung yg susah masarakat yg tinggal di pelosok",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-14 04:20:50",
    "text": "PLN Mobile, SEMUA MAKIN MUDAH dan MAKIN UPDATE !! Dengan memberikan layanan kelistrikan hanya dalam genggaman. Pasti mudah, Pasti cepat, Pasti jelas.. Salam SAFETY selalu buat para pejuang kelistrikan.. KEREN !!",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-14 04:12:44",
    "text": "sudah bagus, tinggal tambah pencarian berdasar id pelanggan pada riwayat transaksi,, dan juga opsi cetak rekening pada printer blutooth",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-14 03:04:56",
    "text": "setelah d perbaharui ke versi yg terbaru malah makin sulit mendaftar pasang baru apalagi tambah daya . gk puas menggunakan nya sangat tidak nyaman",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-14 02:52:55",
    "text": "aplikasi belum sempurna khususnya menu no sertifikat SLO tanda titik terisi otomatis tetapi tanda titik tidak sesuai dengan format di SLO sehingga permohonan tidak bisa dilanjutkan atau error.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-14 02:15:02",
    "text": "sappp.....! sappp.....! sappp.....! plnmobile sangat pintar mencuri hatikuu... sangat mudah untuk melakukan pengaduan² tentang kenyamanan pengguna listrik... promonya sangat membantu mencukupi kebutuhan fasilitas disetiap rumah.. ayo tingkatkan terus kenyamanan dan kemudahan dalam aplikasinya....",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-14 01:54:12",
    "text": "versi terbaru ( 5.2.70 ) bikin ruwet dan ribet...mohon ditingkatkan lg untuk kemudahan proses perubahan daya... dilapangan banyak yg kerepotan dengan aplikasi yg baru....harusnya semakin dibikin canggih mlh lebih mudah digunakan bukanya mlh tambah parah ky gini....trimakasih",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-14 01:32:43",
    "text": "Aplikasi keren, mudah digunakan dan sangat membantu ketika ada gangguan. Pengaduan cepat, petugasnya juga ramah2 dan respon cepat. Swacam nya juga sangat gampang dan theBest lah. Terimakasih PLN, sehat2 semua ya petugas Yantek dan pegawainya.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-14 01:22:43",
    "text": "Semakin lengkap fitur2 nya. Sangat membantu dan memberikan kemudahan layanan. Pasang baru, tambah daya dan info pemadaman ada dalam aplikasi ini. Ditambah lagi peningkatan fitur Payment, fitur SPLU, fitur SPKLU R2, fitur pasang baru subsidi, fitur permohonan balik nama, redesign fitur pasang baru layanan satu pintu +. Mantap. Semua semakin mudah.",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-05-14 01:12:43",
    "text": "sangat membantu memonitor pengeluaran Listrik bulanan saya. bukan cuman untuk pribadi saya tetapi untuk orang lain pun sangat membantu, ketika ada tetangga ingin cek tagihan listriknya.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-14 01:12:10",
    "text": "Waw.. sekarang aplikasi PLN mobile semakin banyak sekali manfaat nya...apalagi setelah saya update aplikasi nya...terimakasih bnyAk PLN selalu mempermudah kita dan membantu dari segi kebutuhan tentang Listrik...Benar2 MANTUL⚡",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-13 09:11:36",
    "text": "saya sudah update versi terbaru,,,masih banyak kendala di 5.2.70,,,waktu input no sertifikat slo terjadi ketidak susuaian no sertifikat yg di slo dan yg di PLNmobile itu regiatrasi pasang baru disaat registrasi perubahan daya waktu sesi kirim permohonan masih ada balasan himbauan update ke versi 5.2.70 padahal yg saya gunakan memang sudah 5.2.70",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-13 07:14:10",
    "text": "Mau nanya habis update versi terbaru kalo ketik tanda titik munculnya tdk sesuai tempatnya kadang tidak muncul tanda titik nya mau di hapus tirik yg di tenganh mlh jd kaya spasi",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-13 05:18:56",
    "text": "Di update versi terbaru 5.2.70 tolong untuk no. sertifikat SLO jangan otomatis / di tentukan letak titik nya karena tidak sesuai dengan no. sertifikat SLO yang terbit. SLO nya jadi tidak terbaca dan tidak bisa daftar pasang baru PLN .",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-13 03:14:52",
    "text": "Saya kesulitan proses pendaftaran pasang baru,mohon untuk perbaikan aplikasinya,sdh update aplikasi,aplikasi sdh terupdate tp pada menu isian SLO tdk sesuai dengan format SLO terbitnya sehingga aplikasi tidak dapat menemukan no SLOx",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-05-10 14:29:25",
    "text": "aplikasi selalu ada bug, mau bikin laporan masalah pemadaman selalu tidak bisa pilih titik lokasi / tidak bisa menambahkan ID meteran / tidak bisa memilih porvinsi, update berkali kali klik fitur tertentu tulisan yg muncul \"\"sedang dalam pemeliharaan\"\" padahal sebelum update bisa digunakan dan sangat membantu. padahal sinyal bagus, anehnya pilih lokasi di pengaduan tidak bisa tp pilih lokasi di edit profil bisa",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-05-10 07:56:54",
    "text": "saya butuh sambungan listrik baru, tapi gagal karena diharuskan update apk versi 70, sedangkan di hp saya masih versi 68 belum dpt di update, saya coba instal baru dibeberapa hp android dan IOS juga sama, masih versi 68. sudah clear chace spt yg disarankan, masih tetap sama☹️☹️",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-05-06 02:29:55",
    "text": "Tingkat kan terus menu\"\" aplikasinya. Biar semakin sempurna, kalau bisa saat penanganan keluhan / gangguan pelanggan.dan aplikasi ini sangat membantu dalam masalah kelistrikan.banyak fitur seperti pembayaran, pengaduan, pasang baru, tmbh daya dsb. jadi lebih mudah dengan PLN MOBILE.no slow respon dgn pelayanan yg cepat dan petugas nya yg ramah-ramah... Terbaik, semoga selalu handal",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-05-04 00:04:32",
    "text": "Aplikasi yang bikin bingung pengguna, dari awal masuk, tertulis masuk atau mendaftar, masukan no telepon atau email, tapi cuma ada kolom no telepon, lalu di giring suruh daptar, pas saya masukan email, terbaca mail sudah terdaftar, yang jadi pertanyaan, lewat mana kolom login nya? Baru belajar buat aplikasi jangan di publik dulu, Belajar bagaimana cara login dan daftar",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-04-28 05:11:56",
    "text": "Aplikasi PLN Mobile bisa sangat membantu sekali dengan Fitur yg semakin keren semua menjadi mudah dan nyaman. Fitur Pengaduannya juga fast respon seperti gangguan tengah malam dapat langsung diatasi dan hasil pelaporannya bisa kita lacak di aplikasi. Fitur yg disediakan pun sangat bagus dan memudahkan pelanggan. mantappp ",
    "sentiment": "positive",
    "rating": "5"
  },
  {
    "date": "2025-04-25 01:38:12",
    "text": "Bintang 1 karena aplikasi PLN Mobile semakin parah setelah adanya sistem Swacam. Dulu, saya bisa mengakses lebih dari 4 meter per satu email, tapi sekarang hanya bisa 4 meter saja. Sangat menyulitkan, apalagi kalau harus cek banyak meteran dalam satu waktu. Sangat kecewa dengan perubahan ini, harap segera diperbaiki.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-04-24 15:33:11",
    "text": "setelah di update, ke login single nomor handphone....udah sesuai dengan nomor hp, uda nerima otp melalui hp setelah dimasukan otp, selanjutnya bikin PIN....tp ini yg ada, \"\"Tunggu beberapa saat lagi atau hub call center\"\" gagal login terus berulang kali...di update malah kacau udah dicoba dari hari ke hari, dari siang coba malam tetap sama...jengkel",
    "sentiment": "negative",
    "rating": "1"
  },
  {
    "date": "2025-04-23 02:41:51",
    "text": "Alhamdulillah dengan adanya menu tambahan di skup yg berkaitan dengan penggunaan Mobil Listrik (Trip Planner). Jadi sangat memudahkan kita dalam merencanakan tujuan kita dan mengukur estimasi penggunaan batery mobil listrik serta titik2 spklu terdekat.",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-04-17 02:26:40",
    "text": "aplikasi sangat bagus sangat membantu dalam maslah kelistrikan....pelayanan cepat, petugas ramah,,,,aplikasi mudah di digunakan banyak fitur seperti pembayaran, pengaduan, ubah daya,,,sambung baru, dsbpokoknya sangat bermanfaat buat saya terima kasih PLN MOBILE,, semoga semakin sukses, terima kasih. 132 orang merasa ulasan ini berguna.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-04-15 05:28:03",
    "text": "Aplikasinya keren, mudah digunakan. dan sangat membantu bgt ketika listrik padam. pengaduan cepat ditanggapi dan pengerjaan juga slese tepat waktu. petugasnya ramah2 dan sangat membantu. Terima Kasih PLN jaya selalu, Promosi disc 50% bisa x diperpanjang lagi heheheh",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-04-11 01:59:20",
    "text": "maaf harus bintang 1 karena proses login tidak bisa dilakukan. setelah memasukkan otp saat login dengan nomor hp, valid. Tapi saat memasukkan OTP via email, selalu warna merah, padahal sudah diketikkan sesuai dengan OTP yg dikirim di email tertera.",
    "sentiment": "negative",
    "rating": "3"
  },
  {
    "date": "2025-03-26 01:40:28",
    "text": "aplikasi sangat bagus sangat membantu dalam maslah kelistrikan ....pelayanan cepat,petugas ramah,,,,aplikasi mudah di digunakan banyak fitur seperti pembayaran,pengaduan,ubah daya,,,sambung baru,dsbpokoknya sangat bermanfaat buat saya terima kasih PLN MOBILE ,,semoga semakin sukses,terima kasih.",
    "sentiment": "positive",
    "rating": "4"
  },
  {
    "date": "2025-03-14 10:26:08",
    "text": "Mungkin perlu di tingkatkan kembali aplikasinya di beberapa fitur, dan untuk promo2 dan reward mungkin perlu di perbanyak dan lebih jelas pop up nya.. Saya sdh melakukan beberapa transaksi namun tidak ada reward yg masuk, padahal di medsos sedang ada promo",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-03-11 12:48:10",
    "text": "Jujur... Aplikssi yang sangat kurang efektif..... sangat berat di HP.. kalah sama instagram sama tiktok sekalipun.... dan juga menu chat kurang bagus mobilitasnya.... lemot, lambat, dan ribet.... buat pengaduan listrik padam harus naik ke tempat tinggi karena sinyal selular setempat juga bts ikut padam juga",
    "sentiment": "negative",
    "rating": "2"
  },
  {
    "date": "2025-03-10 13:48:34",
    "text": "Tolong diperbaiki lagi aplikasi PLN mobile ini, Saya mau melakukan di menu verifikasi sejakbtadi siang belum berhasil hanya muncul black detai permohonan, dan berjalanan sangat lama tidak ada selesai nya.....!!!!!!! Semakin lama semakin buruk aplikasi PLN mobile ini. Sudah saya lakukan hapus data Chace dan data bahkan instalasi ulang tetap sama. Saya ingatkan jangan salahkan jaringan internet yang saya pergunakan karena untuk aplikasi lainnya lancar sekali tanpa hambatan!!!!!!!",
    "sentiment": "negative",
    "rating": "1"
  }
]


  // Fungsi untuk memuat data (simulasi pengambilan data dari database)
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      // Simulasi pengambilan data dari API/database
      try {
        // Dalam aplikasi nyata, ini akan berupa fetch ke API
        // const response = await fetch('/api/reviews');
        // const data = await response.json();
        
        // Untuk simulasi, gunakan data contoh
        setTimeout(() => {
          setReviews(sampleReviews);
          setFilteredReviews(sampleReviews);
          setLoading(false);
        }, 800);
      } catch (error) {
        console.error('Gagal memuat data:', error);
        setLoading(false);
      }
    };

    loadData();
  }, []);
  // Handler untuk perubahan filter sentimen
  const handleSentimentFilterChange = (filter: keyof typeof sentimentFilters) => {
    const newFilters = {
      ...sentimentFilters,
      [filter]: !sentimentFilters[filter]
    };
    setSentimentFilters(newFilters);
    applyFilters(searchQuery, newFilters, sortOrder);
  };

  // Handler untuk perubahan pencarian
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    applyFilters(query, sentimentFilters, sortOrder);
  };

  // Handler untuk perubahan urutan
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const order = e.target.value;
    setSortOrder(order);
    applyFilters(searchQuery, sentimentFilters, order);
  };

  // Fungsi untuk menerapkan filter dan sorting
  const applyFilters = (query: string, filters: typeof sentimentFilters, order: string) => {
    let result = [...reviews];
    
    // Filter berdasarkan sentimen
    if (!filters.positive || !filters.negative) {
      result = result.filter(review => {
        if (filters.positive && review.sentiment === 'positive') return true;
        if (filters.negative && review.sentiment === 'negative') return true;
        return false;
      });
    }
    
    // Filter berdasarkan pencarian
    if (query) {
      const lowerQuery = query.toLowerCase();
      result = result.filter(review => 
        review.text.toLowerCase().includes(lowerQuery)
      );
    }
    
    // Sorting
    result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      
      switch (order) {
        case 'newest':
          return dateB - dateA;
        case 'oldest':
          return dateA - dateB;
        case 'highest':
          return b.rating - a.rating;
        case 'lowest':
          return a.rating - b.rating;
        default:
          return dateB - dateA;
      }
    });
    
    setFilteredReviews(result);
    setCurrentPage(1); // Reset ke halaman pertama setelah filter
  };

  // Fungsi untuk mengekspor data ke Excel
  const exportToExcel = () => {
    // Dalam aplikasi nyata, ini akan mengunduh data sebagai file Excel
    console.log('Mengekspor data ke Excel:', filteredReviews);
    alert('Fitur ekspor ke Excel akan diimplementasikan di sini. Data siap diekspor.');
  };

  // Pagination
  const indexOfLastReview = currentPage * reviewsPerPage;
  const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
  const currentReviews = filteredReviews.slice(indexOfFirstReview, indexOfLastReview);
  const totalPages = Math.ceil(filteredReviews.length / reviewsPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  // Komponen Pagination yang Diperbaiki
  const Pagination = () => {
    const maxVisiblePages = 5; // Jumlah maksimum tombol halaman yang ditampilkan
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    // Sesuaikan startPage jika endPage mencapai batas
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return (
      <nav className="flex items-center justify-between border-t border-gray-200 pt-6 mt-6">
        <div className="flex flex-1 justify-between items-center flex-wrap gap-2">
          <button 
            className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
              currentPage === 1 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
            onClick={() => currentPage > 1 && paginate(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Sebelumnya
          </button>
          
          <div className="flex flex-wrap justify-center mx-2">
            {/* Tombol halaman pertama */}
            {startPage > 1 && (
              <>
                <button
                  className={`mx-1 relative inline-flex items-center px-3 py-2 border text-sm font-medium rounded-md ${
                    currentPage === 1
                      ? 'border-blue-500 bg-blue-500 text-white'
                      : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                  onClick={() => paginate(1)}
                >
                  1
                </button>
                {startPage > 2 && <span className="mx-1 inline-flex items-center px-2 py-2 text-gray-500">...</span>}
              </>
            )}
            
            {/* Tombol halaman yang terlihat */}
            {pages.map(page => (
              <button
                key={page}
                className={`mx-1 relative inline-flex items-center px-3 py-2 border text-sm font-medium rounded-md ${
                  currentPage === page
                    ? 'border-blue-500 bg-blue-500 text-white'
                    : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                }`}
                onClick={() => paginate(page)}
              >
                {page}
              </button>
            ))}
            
            {/* Tombol halaman terakhir */}
            {endPage < totalPages && (
              <>
                {endPage < totalPages - 1 && <span className="mx-1 inline-flex items-center px-2 py-2 text-gray-500">...</span>}
                <button
                  className={`mx-1 relative inline-flex items-center px-3 py-2 border text-sm font-medium rounded-md ${
                    currentPage === totalPages
                      ? 'border-blue-500 bg-blue-500 text-white'
                      : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                  onClick={() => paginate(totalPages)}
                >
                  {totalPages}
                </button>
              </>
            )}
          </div>
          
          <button 
            className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
              currentPage === totalPages 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
            onClick={() => currentPage < totalPages && paginate(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Berikutnya
          </button>
        </div>
      </nav>
    );
  };

  // Render bintang rating
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= rating ? 'text-yellow-400' : 'text-gray-300'}>
          ★
        </span>
      );
    }
    return <div className="flex">{stars}</div>;
  };

  // Format tanggal
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo/Title */}
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-800">
                Analisis Sentimen PLN Mobile
              </h1>
            </div>

            {/* Navigation Links */}
            <nav className="flex space-x-8">
              <a href="/" className="text-gray-600 hover:text-gray-800 transition-colors">
                Dashboard
              </a>
              <a href="/explorasi-ulasan" className="text-blue-600 font-semibold border-b-2 border-blue-600 pb-1">
                Eksplorasi Ulasan
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-1/4">
            {/* Sidebar Filter */}
            <div className="bg-white rounded-lg shadow-sm p-5 mb-6">
              <h5 className="font-semibold text-lg mb-4 text-black">Filter Ulasan</h5>
              
              {/* Search Box */}
              <div className="relative mb-4">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-black" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                  </svg>
                </div>
                <input 
                  type="text" 
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm" 
                  placeholder="Cari ulasan..." 
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
              </div>
              
              {/* Sentiment Filter */}
              <div className="mb-4">
                <div className="font-medium text-black mb-2">Sentimen</div>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input 
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" 
                      type="checkbox" 
                      id="filterPositive" 
                      checked={sentimentFilters.positive}
                      onChange={() => handleSentimentFilterChange('positive')}
                    />
                    <label htmlFor="filterPositive" className="ml-2 block text-sm text-gray-700">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Positif</span>
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input 
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" 
                      type="checkbox" 
                      id="filterNegative" 
                      checked={sentimentFilters.negative}
                      onChange={() => handleSentimentFilterChange('negative')}
                    />
                    <label htmlFor="filterNegative" className="ml-2 block text-sm text-gray-700">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Negatif</span>
                    </label>
                  </div>
                </div>
              </div>
              
              <button 
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                onClick={exportToExcel}
              >
                Ekspor ke Excel
              </button>
            </div>
            
            {/* Stats Summary */}
            <div className="bg-white rounded-lg shadow-sm p-5">
              <h5 className="font-semibold text-lg mb-3">Ringkasan</h5>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-3">
                <div className="text-sm text-green-800">Ulasan Positif</div>
                <div className="text-2xl font-bold text-green-700">
                  {reviews.filter(r => r.sentiment === 'positive').length}
                </div>
                <div className="text-xs text-green-600">
                  {reviews.length > 0 
                    ? `${((reviews.filter(r => r.sentiment === 'positive').length / reviews.length) * 100).toFixed(1)}% dari total`
                    : '0% dari total'
                  }
                </div>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="text-sm text-red-800">Ulasan Negatif</div>
                <div className="text-2xl font-bold text-red-700">
                  {reviews.filter(r => r.sentiment === 'negative').length}
                </div>
                <div className="text-xs text-red-600">
                  {reviews.length > 0 
                    ? `${((reviews.filter(r => r.sentiment === 'negative').length / reviews.length) * 100).toFixed(1)}% dari total`
                    : '0% dari total'
                  }
                </div>
              </div>
            </div>
          </div>
          
          <div className="w-full lg:w-3/4">
            {/* Main Content */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                <h4 className="text-xl font-semibold mb-2 sm:mb-0 text-black">Eksplorasi Data Ulasan</h4>
                <div className="flex items-center">
                  <span className="text-sm text-black mr-2">Urutkan:</span>
                  <select 
                    className="block w-full pl-3 pr-10 py-1 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md text-black"
                    value={sortOrder}
                    onChange={handleSortChange}
                  >
                    <option value="newest">Terbaru</option>
                    <option value="oldest">Terlama</option>
                    <option value="highest">Rating Tertinggi</option>
                    <option value="lowest">Rating Terendah</option>
                  </select>
                </div>
              </div>
              
              <p className="text-gray-500 mb-6">
                Telusuri setiap ulasan yang telah diklasifikasikan. Gunakan filter dan pencarian untuk menemukan ulasan spesifik dan memahami konteks di balik sentimen.
              </p>
              
              {loading ? (
                <div className="flex justify-center items-center h-40">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                </div>
              ) : (
                <>
                  {/* Review List */}
                  <div className="space-y-4">
                    {currentReviews.length > 0 ? (
                      currentReviews.map(review => (
                        <div 
                          key={review.id} 
                          className={`border-l-4 ${review.sentiment === 'positive' ? 'border-green-500' : 'border-red-500'} bg-white rounded-lg shadow-sm p-4`}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              review.sentiment === 'positive' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {review.sentiment === 'positive' ? 'Positif' : 'Negatif'}
                            </span>
                            {renderStars(review.rating)}
                          </div>
                          <p className="text-gray-800 mb-3">{review.text}</p>
                          <div className="flex justify-between items-center">
                            <small className="text-gray-500">{formatDate(review.date)}</small>
                            <button className="inline-flex items-center px-3 py-1 border border-blue-300 rounded-md text-sm font-medium text-blue-700 bg-white hover:bg-blue-50">
                              Detail
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-10">
                        <p className="text-gray-500">Tidak ada ulasan yang sesuai dengan filter yang dipilih.</p>
                      </div>
                    )}
                  </div>
                  
                  {/* Pagination */}
                  {filteredReviews.length > reviewsPerPage && (
                    <Pagination />
                  )}
                  
                  <div className="text-center text-gray-500 mt-4 text-sm">
                    Menampilkan {indexOfFirstReview + 1}-{Math.min(indexOfLastReview, filteredReviews.length)} dari {filteredReviews.length} ulasan
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewExploration;
