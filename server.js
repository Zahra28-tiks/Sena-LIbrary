// server.ts
import express2 from "express";
import fs2 from "fs";
import path2 from "path";
import { createServer as createViteServer } from "vite";

// server/app.ts
import crypto2 from "crypto";
import dotenv from "dotenv";
import express from "express";

// server/db.ts
import crypto from "crypto";
import fs from "fs";
import os from "os";
import path from "path";

// server/seedBooks.ts
var SEED_BOOKS = [
  {
    id: "kr-kpop-profile-hallyu",
    title: "Ekosistem K-Pop & Gelombang Hallyu: Dari Ruang Latihan ke Panggung Dunia",
    author: "Tim Kurasi Budaya SENA",
    category: "K-Pop dan Entertainment",
    contentType: "Monograf",
    koreanName: "\uCF00\uC774\uD31D\uACFC \uD55C\uB958 (K-Pop & Hallyu)",
    year: 2026,
    isbn: "KR-ENT-001",
    publisher: "SENA Music Press",
    language: "Bahasa Indonesia",
    pages: 64,
    totalCopies: 8,
    availableCopies: 7,
    coverUrl: "/src/assets/images/korea_kpop_culture_1797462308980.jpg",
    coverTone: "navy-sky",
    accessibilityFeatures: ["Ramah Disleksia", "Teks Besar", "Struktur Bab Jelas", "Ringkasan Suara"],
    synopsis: "Mengenal bagaimana industri musik pop Korea Selatan membangun sistem pelatihan terstruktur, konsep album fisik kreatif, lightstick konser interaktif, hingga budaya penggemar yang positif dan penuh solidaritas.",
    profileFacts: [
      { label: "Istilah Resmi", value: "Hallyu (\uD55C\uB958 \u2014 Gelombang Korea)" },
      { label: "Pusat Industri", value: "Seoul (Distrik Gangnam, Mapo, Yongsan)" },
      { label: "Tonggak Modern", value: "Seo Taiji and Boys (1992)" },
      { label: "Simbol Konser", value: "Official Lightstick (\uC751\uC6D0\uBD09)" },
      { label: "Ciri Khas Musik", value: "Perpaduan Pop, Hip-Hop, R&B, & Koreografi Sinkron" }
    ],
    funFacts: [
      "Setiap grup K-Pop biasanya memiliki warna resmi dan desain lightstick unik yang bisa tersambung Bluetooth saat konser sehingga stadion berubah menjadi lautan cahaya serentak.",
      "Di Korea Selatan, acara musik mingguan di TV seperti Music Bank dan Inkigayo menjadi panggung promosi langsung sekaligus ajang perayaan antara artis dan penggemar.",
      "Banyak album K-Pop dikemas seperti kotak koleksi berisi photobook, lirik, stiker, hingga photocard acak yang mendorong kreativitas komunitas bertukar koleksi."
    ],
    sources: [
      { label: "Korea.net \u2014 Hallyu & K-Pop Overview", url: "https://www.korea.net/AboutKorea/Culture-and-the-Arts/Hallyu" },
      { label: "Visit Korea \u2014 K-Pop Culture Guide", url: "https://english.visitkorea.or.kr/" }
    ],
    featured: true,
    readCount: 342,
    createdAt: "2026-03-18T08:00:00.000Z",
    chapters: [
      {
        id: "ch-1",
        title: "Bab 1: Sistem Trainee dan Kreativitas Panggung",
        estimatedMinutes: 4,
        paragraphs: [
          "Di balik penampilan energik berdurasi tiga menit di atas panggung, industri K-Pop berdiri di atas proses pembinaan yang dikenal sebagai sistem trainee. Para calon penyanyi belajar vokal, tarian, bahasa asing, hingga etika berkomunikasi secara terpadu.",
          "Keunikan lain dari hiburan Korea adalah kekuatan konsep visual. Satu album tidak hanya menghadirkan lagu, melainkan juga cerita tematik, koreografi yang mudah dikenali, serta kostum panggung yang dirancang selaras dengan pesan musiknya.",
          "Selain grup idola, dunia hiburan Korea Selatan juga mencakup K-Drama, variety show yang hangat, serta musik indie dan OST yang memperkaya lanskap budaya pop global."
        ]
      },
      {
        id: "ch-2",
        title: "Bab 2: Komunitas Penggemar dan Budaya Fanchant",
        estimatedMinutes: 4,
        paragraphs: [
          "Salah satu pengalaman paling berkesan dalam pertunjukan K-Pop adalah fanchant\u2014seruan serentak dari penonton pada jeda tertentu dalam sebuah lagu. Hal ini membuat konser terasa seperti dialog gembira antara penampil dan pendengar.",
          "Kini, banyak komunitas penggemar juga aktif menggalang kegiatan sosial seperti menanam hutan, donasi buku, hingga aksi lingkungan atas nama idola favorit mereka."
        ]
      }
    ]
  },
  {
    id: "kr-food-banchan-story",
    title: "Filosofi Meja Makan Banchan, Bibimbap, dan Seni Fermentasi Kimchi",
    author: "Nadia Putri & Dapur Seoul",
    category: "Korean Food",
    contentType: "Buku Digital",
    koreanName: "\uD55C\uC2DD\uACFC \uBC18\uCC2C (Hansik & Banchan)",
    year: 2026,
    isbn: "KR-FOOD-002",
    publisher: "SENA Culinary Library",
    language: "Bahasa Indonesia",
    pages: 52,
    totalCopies: 7,
    availableCopies: 6,
    coverUrl: "/src/assets/images/korea_food_banchan_1797462310253.jpg",
    coverTone: "sky-ice",
    accessibilityFeatures: ["Ramah Disleksia", "Teks Besar", "Struktur Bab Jelas", "Ringkasan Suara"],
    synopsis: "Mengapa satu porsi nasi di Korea Selatan selalu ditemani banyak piring kecil? Kenali filosofi keseimbangan warna, teknik fermentasi kimchi, serta sejarah jajanan kaki lima tteokbokki yang digemari lintas generasi.",
    profileFacts: [
      { label: "Sebutan Kuliner", value: "Hansik (\uD55C\uC2DD \u2014 Masakan Tradisional Korea)" },
      { label: "Menu Ikonik", value: "Bibimbap, Kimchi, Bulgogi, Tteokbokki" },
      { label: "Teknik Kunci", value: "Fermentasi Alami (Onggi / Guci Tanah Liat)" },
      { label: "Konsep Penyajian", value: "Berbagi Meja Bersama dengan Banchan" },
      { label: "Pengakuan UNESCO", value: "Kimjang (Tradisi Membuat Kimchi, 2013)" }
    ],
    funFacts: [
      "Terdapat lebih dari 180 jenis kimchi di Korea Selatan, tidak semuanya pedas\u2014ada pula Baek Kimchi (kimchi putih) yang segar tanpa cabai merah.",
      "Bibimbap tradisional menerapkan prinsip Obangsaek (lima warna alami: putih, hitam, hijau, merah, dan kuning) yang melambangkan keseimbangan gizi dan harmoni.",
      "Di banyak rumah tangga Korea modern, tersedia kulkas khusus kimchi yang menjaga suhu stabil agar fermentasi berlangsung perlahan dan renyah."
    ],
    sources: [
      { label: "UNESCO Intangible Cultural Heritage \u2014 Kimjang", url: "https://ich.unesco.org/en/RL/kimjang-making-and-sharing-kimchi-in-the-republic-of-korea-00881" },
      { label: "Korean Food Promotion Institute", url: "https://www.hansik.or.kr/" }
    ],
    featured: true,
    readCount: 298,
    createdAt: "2026-03-16T09:00:00.000Z",
    chapters: [
      {
        id: "ch-1",
        title: "Bab 1: Kehangatan Berbagi lewat Banchan",
        estimatedMinutes: 4,
        paragraphs: [
          "Saat berkunjung ke rumah makan Korea, meja biasanya langsung dipenuhi berbagai piring kecil berisi sayuran berbumbu wijen, acar lobak, tumis ikan teri, dan tentu saja kimchi. Inilah yang disebut banchan.",
          "Banchan bukan sekadar pelengkap, melainkan simbol keramahtamahan. Dalam budaya Korea, makan bersama dari lauk yang diletakkan di tengah meja menumbuhkan rasa kedekatan keluarga dan persahabatan."
        ]
      },
      {
        id: "ch-2",
        title: "Bab 2: Dari Pasar Malam ke Seluruh Dunia",
        estimatedMinutes: 3,
        paragraphs: [
          "Di distrik pasar tradisional seperti Gwangjang Market di Seoul, aroma tteokbokki (kue beras kenyal berbumbu gochujang manis pedas) dan odeng hangat menyambut siapa saja sejak sore hari.",
          "Kini kuliner Korea sangat mudah dijumpai di berbagai negara, bahkan banyak variasi ramah vegetarian maupun halal yang tetap mempertahankan cita rasa autentiknya."
        ]
      }
    ]
  },
  {
    id: "kr-culture-hanbok-hanok",
    title: "Arsitektur Hanok, Sistem Ondol, dan Keharmonisan Busana Hanbok",
    author: "Dr. Minji Seo & Tim SENA",
    category: "Culture and Traditions",
    contentType: "Monograf",
    koreanName: "\uD55C\uBCF5\uACFC \uD55C\uC625 (Hanbok & Hanok)",
    year: 2025,
    isbn: "KR-CUL-003",
    publisher: "SENA Heritage Press",
    language: "Bahasa Indonesia",
    pages: 78,
    totalCopies: 6,
    availableCopies: 5,
    coverUrl: "/src/assets/images/korea_hanok_heritage_1797462309490.jpg",
    coverTone: "cobalt-cloud",
    accessibilityFeatures: ["Teks Besar", "Struktur Bab Jelas", "Ringkasan Suara"],
    synopsis: "Menjelajahi keindahan busana tradisional Hanbok yang anggun dan ramah gerak, sistem pemanas lantai tradisional Ondol, serta etika kesopanan sehari-hari dalam masyarakat Korea Selatan.",
    profileFacts: [
      { label: "Busana Tradisional", value: "Hanbok (\uD55C\uBCF5 \u2014 Jeogori & Chima/Baji)" },
      { label: "Rumah Tradisional", value: "Hanok (\uD55C\uC625 \u2014 Kayu, Tanah, Atap Giwa)" },
      { label: "Perayaan Utama", value: "Seollal (Tahun Baru) & Chuseok (Panen)" },
      { label: "Sistem Pemanas", value: "Ondol (Lantai Hangat dari Aliran Asap Dapur)" },
      { label: "Nilai Sosial", value: "Jeong (\uC815 \u2014 Kehangatan & Kepedulian Bersama)" }
    ],
    funFacts: [
      "Memakai Hanbok saat mengunjungi istana kerajaan besar di Seoul seperti Gyeongbokgung memberikan akses masuk gratis bagi pengunjung lokal maupun wisatawan.",
      "Rumah Hanok dibangun tanpa paku besi di banyak sambungan kayunya; teknik pasak kayu membuat bangunan lentur terhadap perubahan musim.",
      "Sistem pemanas lantai Ondol yang berusia lebih dari 2.000 tahun menjadi inspirasi pemanas lantai modern di hampir seluruh apartemen Korea masa kini."
    ],
    sources: [
      { label: "Korea Heritage Service \u2014 Hanok & Traditional Culture", url: "https://english.cha.go.kr/" },
      { label: "Korea.net \u2014 Clothing & Housing", url: "https://www.korea.net/AboutKorea/Korean-Life/Clothing" }
    ],
    featured: true,
    readCount: 256,
    createdAt: "2026-03-14T10:30:00.000Z",
    chapters: [
      {
        id: "ch-1",
        title: "Bab 1: Garis Lengkung Hanbok dan Warna Alam",
        estimatedMinutes: 4,
        paragraphs: [
          "Hanbok dikenal dengan perpaduan atasan pendek bernama jeogori dan rok mengembang chima atau celana longgar baji. Potongannya dirancang agar nyaman dipakai bergerak sambil tetap memancarkan keanggunan.",
          "Saat ini banyak desainer muda Korea menciptakan Modern Hanbok yang ringan dan praktis sehingga nyaman dipakai ke sekolah, kafe, atau acara santai."
        ]
      },
      {
        id: "ch-2",
        title: "Bab 2: Rumah yang Bernapas Bersama Musim",
        estimatedMinutes: 4,
        paragraphs: [
          "Arsitektur Hanok menggabungkan dua sistem cerdas: lantai kayu terbuka bernama daecheongmaru yang sejuk saat musim panas, serta ruangan berlantai batu ondol yang tetap hangat di tengah salju musim dingin."
        ]
      }
    ]
  },
  {
    id: "kr-language-hangul-guide",
    title: "Buku Panduan Aksara Hangul: Sejarah Ilmiah & Bahasa Korea Dasar",
    author: "Hana Kim & Ruang Bahasa",
    category: "Korean Language",
    contentType: "Buku Panduan",
    koreanName: "\uD55C\uAE00 (Hangeul)",
    year: 2026,
    isbn: "KR-LNG-004",
    publisher: "SENA Lingua Press",
    language: "Bahasa Indonesia",
    pages: 58,
    totalCopies: 9,
    availableCopies: 8,
    coverUrl: "/src/assets/images/korea_lifestyle_cafe_1797462310664.jpg",
    coverTone: "ocean-breeze",
    accessibilityFeatures: ["Ramah Disleksia", "Teks Besar", "Struktur Bab Jelas", "Ringkasan Suara"],
    synopsis: "Panduan ramah pemula memahami sejarah penciptaan aksara Hangul oleh Raja Sejong Agung, bentuk huruf yang meniru posisi lidah dan bibir, serta ungkapan sapaan harian yang berguna.",
    profileFacts: [
      { label: "Nama Aksara", value: "Hangeul (\uD55C\uAE00) / Hunminjeongeum" },
      { label: "Tahun Penciptaan", value: "1443 (Diresmikan Tahun 1446)" },
      { label: "Pencipta", value: "Raja Sejong Agung & Akademi Jiphyeonjeon" },
      { label: "Jumlah Huruf Dasar", value: "14 Konsonan Dasar & 10 Vokal Dasar" },
      { label: "Hari Peringatan", value: "Hari Hangul \u2014 Setiap 9 Oktober" }
    ],
    funFacts: [
      "Bentuk konsonan dasar Hangul (\u3131, \u3134, \u3141, \u3145, \u3147) terinspirasi langsung dari bentuk alat ucap manusia seperti pangkal lidah, ujung lidah, bibir, gigi, dan tenggorokan.",
      "Vokal Hangul dibuat dari tiga unsur filosofis sederhana: titik bulat melambangkan langit, garis horizontal untuk bumi, dan garis vertikal untuk manusia.",
      "Banyak ahli linguistik dunia menyebut Hangul sebagai salah satu sistem tulisan paling logis karena pemula dapat belajar membaca bunyinya hanya dalam beberapa jam."
    ],
    sources: [
      { label: "National Hangeul Museum", url: "https://www.hangeul.go.kr/lang/en/" },
      { label: "King Sejong Institute Foundation", url: "https://www.ksif.or.kr/" }
    ],
    featured: true,
    readCount: 289,
    createdAt: "2026-03-12T11:15:00.000Z",
    chapters: [
      {
        id: "ch-1",
        title: "Bab 1: Aksara Inklusif untuk Rakyat Biasa",
        estimatedMinutes: 4,
        paragraphs: [
          "Sebelum abad ke-15, masyarakat Korea harus mempelajari ribuan karakter Hanja yang sulit dan memakan waktu bertahun-tahun, sehingga hanya kalangan terbatas yang bisa membaca dan menulis.",
          'Pada tahun 1443, Raja Sejong Agung menciptakan sistem alfabet baru bernama Hunminjeongeum yang berarti "bunyi yang tepat untuk mengajari rakyat". Tujuannya sederhana namun revolusioner: agar setiap warga dari berbagai lapisan dapat membaca dan mengungkapkan isi pikirannya.'
        ]
      },
      {
        id: "ch-2",
        title: "Bab 2: Kosakata Hangul Praktis Sehari-hari",
        estimatedMinutes: 3,
        paragraphs: [
          "Beberapa sapaan dasar yang ramah untuk pemula antara lain: Annyeonghaseyo (\uC548\uB155\uD558\uC138\uC694 \u2014 Halo/Apa kabar), Gamsahamnida (\uAC10\uC0AC\uD569\uB2C8\uB2E4 \u2014 Terima kasih), dan Jal jinaesseoyo? (\uC798 \uC9C0\uB0C8\uC5B4\uC694? \u2014 Apakah Anda baik-baik saja?).",
          "Setiap suku kata Hangul disusun dalam satu blok kotak yang rapi sehingga mata mudah mengenali pola hurufnya."
        ]
      }
    ]
  },
  {
    id: "kr-history-joseon-seoul",
    title: "Ensiklopedia Ringkas Sejarah Korea: Tiga Kerajaan hingga Seoul Modern",
    author: "Prof. Darmawan & Arsip Asia",
    category: "History",
    contentType: "Ensiklopedia",
    koreanName: "\uD55C\uAD6D\uC758 \uC5ED\uC0AC (Hanguk-ui Yeoksa)",
    year: 2025,
    isbn: "KR-HIS-005",
    publisher: "SENA Archive Press",
    language: "Bahasa Indonesia",
    pages: 96,
    totalCopies: 5,
    availableCopies: 5,
    coverUrl: "/src/assets/images/korea_hanok_heritage_1797462309490.jpg",
    coverTone: "navy-sky",
    accessibilityFeatures: ["Struktur Bab Jelas", "Teks Besar"],
    synopsis: "Ringkasan linimasa sejarah Semenanjung Korea yang mudah diikuti\u2014mulai dari era Gojoseon, kejayaan Tiga Kerajaan (Goguryeo, Baekje, Silla), Dinasti Goryeo, Dinasti Joseon, hingga Keajaiban Sungai Han.",
    profileFacts: [
      { label: "Era Tiga Kerajaan", value: "Goguryeo, Baekje, & Silla (57 SM \u2013 668 M)" },
      { label: 'Asal Nama "Korea"', value: "Dinasti Goryeo (\uACE0\uB824, 918 \u2013 1392)" },
      { label: "Dinasti Joseon", value: "1392 \u2013 1897 (Ibu Kota: Hanyang / Seoul)" },
      { label: "Penemuan Bersejarah", value: "Jikji (Buku Cetak Logam Tertua, 1377)" },
      { label: "Transformasi Modern", value: "Miracle on the Han River (Abad ke-20)" }
    ],
    funFacts: [
      'Nama internasional "Korea" berasal dari Dinasti Goryeo yang dikenal oleh para pedagang Jalur Sutra di Eropa dan Timur Tengah pada abad pertengahan.',
      "Pada tahun 1377, Korea telah mencetak buku menggunakan huruf logam bergerak bernama Jikji\u2014lebih dari 70 tahun sebelum mesin cetak Gutenberg di Eropa.",
      "Istana Gyeongbokgung di pusat kota Seoul masih mempertahankan gerbang utama Gwanghwamun yang langsung menghadap jalan raya modern kota."
    ],
    sources: [
      { label: "National Museum of Korea \u2014 History Collection", url: "https://www.museum.go.kr/site/eng/home" },
      { label: "UNESCO Memory of the World \u2014 Jikji", url: "https://www.unesco.org/en/memory-world" }
    ],
    featured: false,
    readCount: 174,
    createdAt: "2026-03-09T09:30:00.000Z",
    chapters: [
      {
        id: "ch-1",
        title: "Bab 1: Warisan Ilmu dan Seni Dinasti Goryeo dan Joseon",
        estimatedMinutes: 5,
        paragraphs: [
          "Dinasti Goryeo mewariskan keramik celadon berwarna biru kehijauan lembut serta tradisi percetakan kayu dan logam yang sangat maju. Pada masa inilah berbagai karya sastra dan catatan sejarah disusun rapi.",
          "Berikutnya, Dinasti Joseon menetapkan Seoul (dulu bernama Hanyang) sebagai ibu kota pada tahun 1394. Tata kota dirancang mengikuti kontur gunung dan sungai, lengkap dengan lima istana agung yang masih dapat dikunjungi hingga hari ini."
        ]
      }
    ]
  },
  {
    id: "kr-tourism-seoul-busan-jeju",
    title: "Buku Panduan Wisata Ramah & Aksesibel: Seoul, Busan, Pulau Jeju",
    author: "Raka Pratama & Travel Desk",
    category: "Tourism",
    contentType: "Buku Panduan",
    koreanName: "\uD55C\uAD6D \uC5EC\uD589 \uAC00\uC774\uB4DC (Panduan Wisata Korea)",
    year: 2026,
    isbn: "KR-TRV-006",
    publisher: "SENA Travel Library",
    language: "Bahasa Indonesia",
    pages: 72,
    totalCopies: 6,
    availableCopies: 6,
    coverUrl: "/src/assets/images/hero_korea_sena_1797462310211.jpg",
    coverTone: "sky-ice",
    accessibilityFeatures: ["Ramah Disleksia", "Teks Besar", "Struktur Bab Jelas", "Ringkasan Suara"],
    synopsis: "Mengenal destinasi paling ramah pejalan kaki dan aksesibel di Korea Selatan: mulai dari Sungai Cheonggyecheon dan Namsan Tower di Seoul, pantai warna-warni di Busan, hingga jalur alam Pulau Jeju.",
    profileFacts: [
      { label: "Ibu Kota", value: "Seoul (\uC11C\uC6B8) \u2014 Perpaduan Istana & Kota Cerdas" },
      { label: "Kota Pelabuhan", value: "Busan (\uBD80\uC0B0) \u2014 Pantai Haeundae & Gamcheon" },
      { label: "Pulau Alam", value: "Jeju (\uC81C\uC8FC\uB3C4) \u2014 Gunung Hallasan & Olle Trail" },
      { label: "Transportasi Umum", value: "Kartu T-Money, Kereta Cepat KTX, & Subway Aksesibel" },
      { label: "Musim Favorit", value: "Semi (Apr\u2013Mei) & Gugur (Sep\u2013Nov)" }
    ],
    funFacts: [
      "Hampir seluruh stasiun kereta bawah tanah di Seoul memiliki lift, jalur pemandu tunanetra, layar pengumuman multi-bahasa, serta pintu pengaman peron di setiap stasiun.",
      "Di pusat kota Seoul mengalir Sungai Cheonggyecheon sepanjang hampir 11 km yang dulunya tertutup jalan layang, lalu dipulihkan menjadi taman sungai yang sejuk.",
      "Pulau Jeju memiliki jalur jalan kaki bernama Jeju Olle Trail yang ramah keluarga, lengkap dengan petunjuk arah pita biru dan oranye yang jelas."
    ],
    sources: [
      { label: "Visit Korea \u2014 Accessible Travel & Destinations", url: "https://english.visitkorea.or.kr/" },
      { label: "Visit Seoul Official Guide", url: "https://english.visitseoul.net/" }
    ],
    featured: true,
    readCount: 231,
    createdAt: "2026-03-07T14:00:00.000Z",
    chapters: [
      {
        id: "ch-1",
        title: "Bab 1: Menjelajah Seoul dengan Transportasi Ramah Pengguna",
        estimatedMinutes: 4,
        paragraphs: [
          "Berkeliling Korea Selatan terasa mudah bahkan bagi pelancong pemula. Papan petunjuk stasiun menggunakan kode warna dan nomor stasiun, sehingga siapa pun dapat membaca rute tanpa harus menghafal huruf Hangul terlebih dahulu.",
          "Salah satu sudut wajib di Seoul adalah Starfield Library di COEX maupun taman baca terbuka di depan Balai Kota Seoul saat musim semi dan gugur."
        ]
      }
    ]
  },
  {
    id: "kr-lifestyle-cafe-ppalli",
    title: "Gaya Hidup Korea Modern: Budaya Kafe, Perpustakaan Kota, & Harmoni",
    author: "Yuna Park & Sena Editorial",
    category: "Lifestyle",
    contentType: "Buku Digital",
    koreanName: "\uD55C\uAD6D\uC758 \uB77C\uC774\uD504\uC2A4\uD0C0\uC77C (Korean Lifestyle)",
    year: 2026,
    isbn: "KR-LIF-007",
    publisher: "SENA Culture Press",
    language: "Bahasa Indonesia",
    pages: 48,
    totalCopies: 7,
    availableCopies: 7,
    coverUrl: "/src/assets/images/korea_lifestyle_cafe_1797462310664.jpg",
    coverTone: "ocean-breeze",
    accessibilityFeatures: ["Ramah Disleksia", "Teks Besar", "Ringkasan Suara"],
    synopsis: 'Mengintip keseharian masyarakat Korea Selatan masa kini\u2014dari menjamurnya kafe tematik dan ruang belajar tenang, tren perawatan diri, hingga gerakan "Sobak" yang menghargai ketenangan hidup.',
    profileFacts: [
      { label: "Budaya Hangat", value: "Kafe Komunitas & Study Cafe (\uC2A4\uD130\uB514\uCE74\uD398)" },
      { label: "Etos Kerja Cepat", value: "Ppalli-ppalli (\uBE68\uB9AC\uBE68\uB9AC \u2014 Serba Cepat & Efisien)" },
      { label: "Keseimbangan Baru", value: "Sohwakhaeng (\uC18C\uD655\uD589 \u2014 Kebahagiaan Kecil Harian)" },
      { label: "Minuman Populer", value: "Iced Americano, Matcha Cream, & Teh Omija" },
      { label: "Fasilitas Publik", value: "Taman Sungai Han & Perpustakaan Terbuka" }
    ],
    funFacts: [
      'Di Korea Selatan terdapat istilah "Eoljuka" (\uC5BC\uC8FD\uC544), singkatan lucu untuk orang yang tetap memilih minum es kopi meskipun suhu musim dingin sedang bersalju.',
      "Banyak taman kota di sepanjang Sungai Han menyediakan tempat penyewaan tikar piknik ramah lingkungan dan sudut baca umum di udara terbuka.",
      'Masyarakat Korea sangat menyukai konsep "Sohwakhaeng"\u2014menemukan kebahagiaan sederhana lewat secangkir kopi hangat, jalan sore, atau membaca satu bab buku sebelum tidur.'
    ],
    sources: [
      { label: "Korea.net \u2014 Contemporary Korean Lifestyle", url: "https://www.korea.net/AboutKorea/Korean-Life" }
    ],
    featured: false,
    readCount: 196,
    createdAt: "2026-03-04T12:15:00.000Z",
    chapters: [
      {
        id: "ch-1",
        title: "Bab 1: Dari Kecepatan Kota ke Kebahagiaan Kecil",
        estimatedMinutes: 4,
        paragraphs: [
          "Seoul memang dikenal sebagai kota berkecepatan tinggi dengan internet super cepat dan layanan pengiriman 24 jam. Namun di sela kesibukan itu, warga Korea menciptakan ruang-ruang tenang untuk bernapas sejenak.",
          "Kafe di sudut perumahan sering berfungsi sebagai ruang baca sekaligus tempat berkarya bagi mahasiswa, pekerja jarak jauh, dan komunitas hobi."
        ]
      }
    ]
  },
  {
    id: "kr-interesting-facts-101",
    title: "Kompendium Fakta Unik & Kebiasaan Sehari-hari Korea Selatan",
    author: "Tim Riset Fakta SENA",
    category: "Interesting Facts",
    contentType: "Ensiklopedia",
    koreanName: "\uD55C\uAD6D\uC758 \uD765\uBBF8\uB85C\uC6B4 \uC0AC\uC2E4 (Fakta Menarik Korea)",
    year: 2026,
    isbn: "KR-FAC-008",
    publisher: "SENA Reference Press",
    language: "Bahasa Indonesia",
    pages: 44,
    totalCopies: 10,
    availableCopies: 10,
    coverUrl: "/src/assets/images/korea_kpop_culture_1797462308980.jpg",
    coverTone: "cobalt-cloud",
    accessibilityFeatures: ["Ramah Disleksia", "Teks Besar", "Struktur Bab Jelas", "Ringkasan Suara"],
    synopsis: "Buku referensi ringkas berisi fakta unik, seru, dan mengejutkan seputar Korea Selatan\u2014mulai dari cara menghitung umur tradisional, arti nama marga populer, Wi-Fi di bawah tanah, hingga tradisi memberi hadiah di hari spesial.",
    profileFacts: [
      { label: "Jenis Koleksi", value: "Ensiklopedia & Trivia Terkurasi" },
      { label: "Jumlah Fakta Utama", value: "15+ Fakta Unik Terverifikasi" },
      { label: "Topik Populer", value: "Umur Korea, Marga Kim/Lee/Park, & Inovasi Kota" },
      { label: "Bahasa Sapaan", value: "Hangul & Romanisasi Mudah Dibaca" },
      { label: "Cocok Untuk", value: "Semua Usia & Pembaca Pemula" }
    ],
    funFacts: [
      "Di masa lalu, perhitungan usia tradisional Korea membuat bayi langsung dianggap berumur 1 tahun saat lahir; namun sejak Juni 2023 Korea resmi memakai sistem usia internasional untuk dokumen sipil.",
      "Lebih dari 44% penduduk Korea Selatan memiliki salah satu dari tiga marga terpopuler: Kim (\uAE40), Lee (\uC774), atau Park (\uBC15).",
      "Saat pindah rumah baru di Korea, sahabat dan keluarga sering membawa tisu gulung atau deterjen sebagai hadiah simbolis agar rezeki dan urusan pemilik rumah mengalir lancar dan berlimpah.",
      "Tinta merah biasanya dihindari untuk menulis nama orang yang masih hidup dalam budaya tradisional Korea karena secara historis dikaitkan dengan catatan leluhur.",
      "Kereta bawah tanah di Seoul dilengkapi kursi penghangat otomatis saat musim dingin dan sistem pendingin di musim panas."
    ],
    sources: [
      { label: "Korea.net \u2014 Facts about Korea", url: "https://www.korea.net/AboutKorea/Korea-at-a-Glance/Facts-about-Korea" },
      { label: "Statistics Korea (KOSTAT)", url: "https://kostat.go.kr/ansk/" }
    ],
    featured: true,
    readCount: 315,
    createdAt: "2026-03-02T08:30:00.000Z",
    chapters: [
      {
        id: "ch-1",
        title: "Bab 1: Fakta Unik Sehari-hari di Korea Selatan",
        estimatedMinutes: 3,
        paragraphs: [
          'Tahukah kamu bahwa angka 4 sering diganti dengan huruf "F" di beberapa tombol lift gedung tua di Korea? Hal ini karena pelafalan angka empat (sa) mirip dengan kata kematian dalam akar kata Sino-Korea.',
          "Fakta menarik lainnya: di Korea Selatan hampir semua tempat umum seperti kafe, stasiun kereta, hingga taman kota menyediakan akses Wi-Fi berkecepatan tinggi, dan sebagian besar restoran menyediakan air minum gratis di setiap meja.",
          "Selain itu, tradisi menghormati orang yang lebih tua terlihat dari penggunaan dua tangan saat menerima atau menyerahkan barang\u2014sebuah kebiasaan sederhana yang membuat interaksi sosial terasa hangat."
        ]
      }
    ]
  },
  {
    id: "kr-kpop-variety-ost",
    title: "Sinema, K-Drama & Harmoni OST Layar Kaca Korea",
    author: "Clara Wijaya",
    category: "K-Pop dan Entertainment",
    contentType: "Buku Digital",
    koreanName: "\uD55C\uAD6D \uB4DC\uB77C\uB9C8\uC640 \uC608\uB2A5 (K-Drama & Variety)",
    year: 2025,
    isbn: "KR-ENT-009",
    publisher: "SENA Media Library",
    language: "Bahasa Indonesia",
    pages: 46,
    totalCopies: 5,
    availableCopies: 5,
    coverUrl: "/src/assets/images/korea_kpop_culture_1797462308980.jpg",
    coverTone: "navy-sky",
    accessibilityFeatures: ["Teks Besar", "Struktur Bab Jelas"],
    synopsis: "Mengapa drama Korea dan variety show seperti acara memasak pedesaan maupun permainan tim begitu dicintai dunia? Simak profil produksi, peran lagu tema (OST), dan nilai keluarga di dalamnya.",
    profileFacts: [
      { label: "Format Populer", value: "Miniseri 12\u201316 Episode & Variety Mingguan" },
      { label: "Kekuatan Cerita", value: "Healing Drama, Slice of Life, & Sejarah (Sageuk)" },
      { label: "Ciri Visual", value: "Subtitle Kreatif & Efek Grafis Lucu di Variety Show" },
      { label: "Peran Musik", value: "OST Khusus yang Diciptakan per Adegan" }
    ],
    funFacts: [
      "Variety show Korea mempelopori gaya teks komentar jenaka di layar (jamak disebut caption editing) yang memperjelas emosi dan membuat penonton ikut tertawa.",
      "Banyak lokasi syuting K-Drama di kota kecil berubah menjadi taman wisata ramah keluarga yang membantu ekonomi warga setempat."
    ],
    sources: [
      { label: "Korean Film Council (KOFIC)", url: "https://www.koreanfilm.or.kr/" }
    ],
    featured: false,
    readCount: 162,
    createdAt: "2026-02-25T10:00:00.000Z",
    chapters: [
      {
        id: "ch-1",
        title: "Bab 1: Cerita Ringan yang Dekat dengan Keseharian",
        estimatedMinutes: 3,
        paragraphs: [
          "Daya tarik utama K-Drama modern terletak pada kemampuannya mengangkat kisah orang biasa\u2014pemilik kedai kecil, pustakawan desa, atau pekerja kantoran\u2014dengan sinematografi yang lembut dan penuh empati.",
          "Dipadukan dengan lagu tema (OST) yang menyentuh, cerita tersebut kerap memberi rasa hangat dan semangat baru bagi penontonnya."
        ]
      }
    ]
  },
  {
    id: "kr-food-street-snacks",
    title: "Katalog Jajanan Kaki Lima Korea: Bungeoppang, Hotteok, dan Bingsu",
    author: "Nadia Putri",
    category: "Korean Food",
    contentType: "Buku Panduan",
    koreanName: "\uAE38\uAC70\uB9AC \uC74C\uC2DD (Street Food Korea)",
    year: 2026,
    isbn: "KR-FOOD-010",
    publisher: "SENA Culinary Library",
    language: "Bahasa Indonesia",
    pages: 42,
    totalCopies: 6,
    availableCopies: 6,
    coverUrl: "/src/assets/images/korea_food_banchan_1797462310253.jpg",
    coverTone: "sky-ice",
    accessibilityFeatures: ["Ramah Disleksia", "Teks Besar", "Ringkasan Suara"],
    synopsis: "Buku panduan kuliner musiman Korea Selatan yang paling dinantikan: kue ikan manis Bungeoppang saat musim dingin, pancake kayu manis Hotteok, serta es serut lembut Bingsu saat musim panas.",
    profileFacts: [
      { label: "Kudapan Musim Dingin", value: "Bungeoppang (\uBD95\uC5B4\uBE75) & Hotteok (\uD638\uB5A1)" },
      { label: "Kudapan Musim Panas", value: "Patbingsu (\uD325\uBE59\uC218 \u2014 Es Serut Kacang Merah)" },
      { label: "Harga Umum", value: "Ramah Kantong Pelajar (Pojangmacha)" },
      { label: "Fakta Rasa", value: "Perpaduan Manis Hangat & Tekstur Renyah" }
    ],
    funFacts: [
      "Di Korea Selatan ada perdebatan ringan yang sangat terkenal: apakah kamu tim yang makan Bungeoppang dari bagian kepala lebih dulu atau dari ekornya lebih dulu?",
      "Patbingsu awalnya hanyalah es serut sederhana dengan kacang merah manis pada masa Dinasti Joseon, lalu berkembang menjadi dessert es susu lembut aneka buah."
    ],
    sources: [
      { label: "Visit Korea \u2014 Korean Street Food Guide", url: "https://english.visitkorea.or.kr/" }
    ],
    featured: false,
    readCount: 188,
    createdAt: "2026-02-20T15:00:00.000Z",
    chapters: [
      {
        id: "ch-1",
        title: "Bab 1: Kudapan Hangat di Tengah Angin Musim Dingin",
        estimatedMinutes: 3,
        paragraphs: [
          "Ketika udara dingin mulai menyapa di bulan November, gerobak kecil penjual Bungeoppang bermunculan di dekat pintu keluar stasiun kereta. Kue berbentuk ikan berisi pasta kacang merah manis atau krim custard ini langsung menghangatkan tangan maupun hati.",
          "Sementara di musim panas, kafe-kafe menyajikan Bingsu dengan serutan es susu sehalus salju yang ditaburi buah mangga, stroberi, atau bubuk kacang kedelai panggang injeolmi."
        ]
      }
    ]
  }
];

// server/db.ts
var DATA_DIR = process.env.VERCEL ? path.join(os.tmpdir(), "sena-korea-library-data") : path.resolve(process.cwd(), "data");
var DB_PATH = path.join(DATA_DIR, "sena-korea-library.json");
var SESSION_SECRET = process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16 ? process.env.SESSION_SECRET.trim() : crypto.randomBytes(32).toString("hex");
var DEFAULT_PREFS = {
  fontSize: 18,
  lineHeight: 1.85,
  theme: "light-blue",
  fontFamily: "serif",
  readingGuide: false
};
var dbCache = null;
function normalizeContentFormat(raw) {
  if (raw === "Buku Digital" || raw === "Monograf" || raw === "Ensiklopedia" || raw === "Buku Panduan") {
    return raw;
  }
  if (raw === "Profil") return "Monograf";
  if (raw === "Kumpulan Fakta") return "Ensiklopedia";
  return "Buku Digital";
}
function ensureDbLoaded() {
  if (dbCache) {
    return dbCache;
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (fs.existsSync(DB_PATH)) {
    try {
      const raw = fs.readFileSync(DB_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      const seedById = new Map(SEED_BOOKS.map((b) => [b.id, b]));
      const loadedBooks = Array.isArray(parsed.books) && parsed.books.length > 0 ? parsed.books.map((existing) => {
        const seed = seedById.get(existing.id);
        const normalizedType = normalizeContentFormat(String(existing.contentType || ""));
        if (!seed) {
          return { ...existing, contentType: normalizedType };
        }
        return {
          ...seed,
          availableCopies: existing.availableCopies ?? seed.availableCopies,
          totalCopies: existing.totalCopies ?? seed.totalCopies,
          readCount: existing.readCount ?? seed.readCount
        };
      }) : [...SEED_BOOKS];
      dbCache = {
        books: loadedBooks,
        users: Array.isArray(parsed.users) ? parsed.users : [],
        loans: Array.isArray(parsed.loans) ? parsed.loans : []
      };
      return dbCache;
    } catch {
    }
  }
  dbCache = {
    books: [...SEED_BOOKS],
    users: [],
    loans: []
  };
  persistDb(dbCache);
  return dbCache;
}
function persistDb(db) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = `${DB_PATH}.${process.pid}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), "utf-8");
  fs.renameSync(tmpPath, DB_PATH);
}
function hashPassword(password, existingSalt) {
  const salt = existingSalt || crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return { hash: derived, salt };
}
function verifyPassword(password, hash, salt) {
  const { hash: candidate } = hashPassword(password, salt);
  const a = Buffer.from(candidate, "hex");
  const b = Buffer.from(hash, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
function toPublicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
    accessibilityPrefs: user.accessibilityPrefs || { ...DEFAULT_PREFS },
    favorites: Array.isArray(user.favorites) ? user.favorites : [],
    readingProgress: user.readingProgress || {},
    createdAt: user.createdAt
  };
}
function createSessionToken(user) {
  const payload = {
    sub: user.id,
    role: user.role,
    exp: Date.now() + 1e3 * 60 * 60 * 24 * 7
    // 7 days
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto.createHmac("sha256", SESSION_SECRET).update(encoded).digest("base64url");
  return `${encoded}.${signature}`;
}
function verifySessionToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac("sha256", SESSION_SECRET).update(encoded).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const decoded = JSON.parse(Buffer.from(encoded, "base64url").toString("utf-8"));
    if (!decoded.sub || typeof decoded.exp !== "number" || Date.now() > decoded.exp) {
      return null;
    }
    return { sub: decoded.sub, role: decoded.role };
  } catch {
    return null;
  }
}
function getEnvAdminPasscode() {
  return (process.env.ADMIN_PASSCODE || "").trim();
}
function hasClaimedAdmin() {
  const db = ensureDbLoaded();
  return db.users.some((u) => u.role === "admin");
}
function getUserById(userId) {
  const db = ensureDbLoaded();
  return db.users.find((u) => u.id === userId);
}
function getUserByEmail(email) {
  const db = ensureDbLoaded();
  const norm = email.trim().toLowerCase();
  return db.users.find((u) => u.email.toLowerCase() === norm);
}
function createUser(input) {
  const db = ensureDbLoaded();
  const normEmail = input.email.trim().toLowerCase();
  const { hash, salt } = hashPassword(input.password);
  const newUser = {
    id: `usr-${crypto.randomUUID().slice(0, 8)}`,
    name: input.name.trim(),
    email: normEmail,
    passwordHash: hash,
    salt,
    role: input.role,
    status: "active",
    accessibilityPrefs: {
      ...DEFAULT_PREFS,
      ...input.accessibilityPrefs || {}
    },
    favorites: [],
    readingProgress: {},
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  db.users.push(newUser);
  persistDb(db);
  return toPublicUser(newUser);
}
function ensurePasscodeAdminUser() {
  const db = ensureDbLoaded();
  let admin = db.users.find((u) => u.id === "usr-env-admin");
  if (!admin) {
    const randomSeed = crypto.randomBytes(32).toString("hex");
    const { hash, salt } = hashPassword(randomSeed);
    admin = {
      id: "usr-env-admin",
      name: "Administrator SENA",
      email: "admin@senalibrary.id",
      passwordHash: hash,
      salt,
      role: "admin",
      status: "active",
      accessibilityPrefs: { ...DEFAULT_PREFS },
      favorites: [],
      readingProgress: {},
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    db.users.push(admin);
    persistDb(db);
  }
  return admin;
}
function updateUserPreferences(userId, prefs) {
  const db = ensureDbLoaded();
  const user = db.users.find((u) => u.id === userId);
  if (!user) return null;
  user.accessibilityPrefs = {
    ...user.accessibilityPrefs,
    ...prefs
  };
  persistDb(db);
  return toPublicUser(user);
}
function toggleFavorite(userId, bookId) {
  const db = ensureDbLoaded();
  const user = db.users.find((u) => u.id === userId);
  const book = db.books.find((b) => b.id === bookId);
  if (!user || !book) return null;
  const idx = user.favorites.indexOf(bookId);
  let added = false;
  if (idx >= 0) {
    user.favorites.splice(idx, 1);
  } else {
    user.favorites.push(bookId);
    added = true;
  }
  persistDb(db);
  return { favorites: [...user.favorites], added };
}
function listBooks(filters) {
  const db = ensureDbLoaded();
  let results = [...db.books];
  if (filters?.q && filters.q.trim()) {
    const q = filters.q.trim().toLowerCase();
    results = results.filter(
      (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.isbn.toLowerCase().includes(q) || b.category.toLowerCase().includes(q) || b.koreanName && b.koreanName.toLowerCase().includes(q) || b.synopsis.toLowerCase().includes(q) || b.funFacts.some((f) => f.toLowerCase().includes(q))
    );
  }
  if (filters?.category && filters.category !== "Semua") {
    results = results.filter((b) => b.category === filters.category);
  }
  if (filters?.contentType && filters.contentType !== "Semua") {
    results = results.filter((b) => b.contentType === filters.contentType);
  }
  if (filters?.availability === "available") {
    results = results.filter((b) => b.availableCopies > 0);
  } else if (filters?.availability === "borrowed") {
    results = results.filter((b) => b.availableCopies === 0);
  }
  if (filters?.accessibility && filters.accessibility !== "Semua") {
    results = results.filter(
      (b) => b.accessibilityFeatures.includes(filters.accessibility)
    );
  }
  if (filters?.sort === "title-asc") {
    results.sort((a, b) => a.title.localeCompare(b.title, "id"));
  } else if (filters?.sort === "popular") {
    results.sort((a, b) => b.readCount - a.readCount);
  } else {
    results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
  return results;
}
function getBookById(bookId) {
  const db = ensureDbLoaded();
  return db.books.find((b) => b.id === bookId);
}
function recordBookRead(bookId, userId, chapterIndex) {
  const db = ensureDbLoaded();
  const book = db.books.find((b) => b.id === bookId);
  if (!book) return null;
  if (typeof chapterIndex !== "number") {
    book.readCount += 1;
  }
  if (userId && typeof chapterIndex === "number") {
    const user = db.users.find((u) => u.id === userId);
    if (user) {
      user.readingProgress[bookId] = {
        chapterIndex: Math.max(0, Math.min(chapterIndex, Math.max(0, book.chapters.length - 1))),
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      };
    }
  }
  persistDb(db);
  return book;
}
function createBook(input) {
  const db = ensureDbLoaded();
  const book = {
    ...input,
    id: `bk-${crypto.randomUUID().slice(0, 8)}`,
    readCount: 0,
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  db.books.unshift(book);
  persistDb(db);
  return book;
}
function updateBook(bookId, patch) {
  const db = ensureDbLoaded();
  const idx = db.books.findIndex((b) => b.id === bookId);
  if (idx < 0) return null;
  const existing = db.books[idx];
  const nextTotal = typeof patch.totalCopies === "number" ? Math.max(1, patch.totalCopies) : existing.totalCopies;
  const activeLoansForBook = db.loans.filter((l) => l.bookId === bookId && l.status === "active").length;
  const nextAvailable = typeof patch.availableCopies === "number" ? Math.max(0, Math.min(nextTotal - activeLoansForBook, patch.availableCopies)) : Math.max(0, Math.min(nextTotal - activeLoansForBook, existing.availableCopies));
  const updated = {
    ...existing,
    ...patch,
    id: existing.id,
    createdAt: existing.createdAt,
    totalCopies: nextTotal,
    availableCopies: nextAvailable
  };
  db.books[idx] = updated;
  persistDb(db);
  return updated;
}
function deleteBook(bookId) {
  const db = ensureDbLoaded();
  const hasActiveLoans = db.loans.some((l) => l.bookId === bookId && l.status === "active");
  if (hasActiveLoans) {
    return { ok: false, error: "Buku sedang dipinjam anggota. Selesaikan pengembalian terlebih dahulu." };
  }
  const idx = db.books.findIndex((b) => b.id === bookId);
  if (idx < 0) {
    return { ok: false, error: "Buku tidak ditemukan." };
  }
  db.books.splice(idx, 1);
  for (const user of db.users) {
    user.favorites = user.favorites.filter((fid) => fid !== bookId);
  }
  persistDb(db);
  return { ok: true };
}
function getLoansForUser(userId) {
  const db = ensureDbLoaded();
  return db.loans.filter((l) => l.userId === userId).sort((a, b) => new Date(b.borrowedAt).getTime() - new Date(a.borrowedAt).getTime());
}
function borrowBook(userId, bookId) {
  const db = ensureDbLoaded();
  const user = db.users.find((u) => u.id === userId);
  const book = db.books.find((b) => b.id === bookId);
  if (!user) return { ok: false, error: "Akun anggota tidak ditemukan." };
  if (user.status === "suspended") return { ok: false, error: "Akun Anda sedang ditangguhkan." };
  if (!book) return { ok: false, error: "Buku tidak ditemukan." };
  if (book.availableCopies <= 0) {
    return { ok: false, error: "Semua eksemplar buku ini sedang dipinjam." };
  }
  const alreadyBorrowed = db.loans.some(
    (l) => l.userId === userId && l.bookId === bookId && l.status === "active"
  );
  if (alreadyBorrowed) {
    return { ok: false, error: "Anda masih memiliki peminjaman aktif untuk buku ini." };
  }
  const now = /* @__PURE__ */ new Date();
  const due = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1e3);
  const loan = {
    id: `ln-${crypto.randomUUID().slice(0, 8)}`,
    bookId: book.id,
    bookTitle: book.title,
    bookAuthor: book.author,
    bookCoverUrl: book.coverUrl,
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    borrowedAt: now.toISOString(),
    dueAt: due.toISOString(),
    status: "active",
    renewCount: 0
  };
  book.availableCopies = Math.max(0, book.availableCopies - 1);
  db.loans.unshift(loan);
  persistDb(db);
  return { ok: true, loan, book };
}
function renewLoan(loanId, userId) {
  const db = ensureDbLoaded();
  const loan = db.loans.find((l) => l.id === loanId);
  if (!loan) return { ok: false, error: "Data peminjaman tidak ditemukan." };
  if (loan.userId !== userId) return { ok: false, error: "Anda tidak memiliki akses ke peminjaman ini." };
  if (loan.status !== "active") return { ok: false, error: "Peminjaman sudah dikembalikan." };
  if (loan.renewCount >= 2) return { ok: false, error: "Batas perpanjangan maksimal (2 kali) telah tercapai." };
  const currentDue = new Date(loan.dueAt);
  const extended = new Date(currentDue.getTime() + 7 * 24 * 60 * 60 * 1e3);
  loan.dueAt = extended.toISOString();
  loan.renewCount += 1;
  persistDb(db);
  return { ok: true, loan };
}
function returnLoan(loanId, actorId, actorRole) {
  const db = ensureDbLoaded();
  const loan = db.loans.find((l) => l.id === loanId);
  if (!loan) return { ok: false, error: "Data peminjaman tidak ditemukan." };
  if (actorRole !== "admin" && loan.userId !== actorId) {
    return { ok: false, error: "Anda tidak memiliki akses untuk mengembalikan buku ini." };
  }
  if (loan.status === "returned") {
    return { ok: false, error: "Buku ini sudah dikembalikan sebelumnya." };
  }
  loan.status = "returned";
  loan.returnedAt = (/* @__PURE__ */ new Date()).toISOString();
  const book = db.books.find((b) => b.id === loan.bookId);
  if (book) {
    book.availableCopies = Math.min(book.totalCopies, book.availableCopies + 1);
  }
  persistDb(db);
  return { ok: true, loan, book };
}
function getAdminOverview() {
  const db = ensureDbLoaded();
  const members = db.users.map((u) => {
    const userLoans = db.loans.filter((l) => l.userId === u.id);
    return {
      ...toPublicUser(u),
      activeLoansCount: userLoans.filter((l) => l.status === "active").length,
      totalLoansCount: userLoans.length
    };
  }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const loans = [...db.loans].sort(
    (a, b) => new Date(b.borrowedAt).getTime() - new Date(a.borrowedAt).getTime()
  );
  return {
    stats: {
      totalTitles: db.books.length,
      totalCopies: db.books.reduce((sum, b) => sum + b.totalCopies, 0),
      availableCopies: db.books.reduce((sum, b) => sum + b.availableCopies, 0),
      totalMembers: db.users.filter((u) => u.role === "member").length,
      activeLoans: db.loans.filter((l) => l.status === "active").length,
      totalReads: db.books.reduce((sum, b) => sum + b.readCount, 0)
    },
    members,
    loans
  };
}
function updateMemberByAdmin(targetUserId, actorUserId, patch) {
  const db = ensureDbLoaded();
  const target = db.users.find((u) => u.id === targetUserId);
  if (!target) return { ok: false, error: "Anggota tidak ditemukan." };
  if (target.id === actorUserId) {
    return { ok: false, error: "Tidak dapat mengubah status atau peran akun Anda sendiri." };
  }
  if (patch.status === "active" || patch.status === "suspended") {
    target.status = patch.status;
  }
  if (patch.role === "member" || patch.role === "admin") {
    target.role = patch.role;
  }
  persistDb(db);
  return { ok: true, member: toPublicUser(target) };
}

// server/kpopGroups.ts
var KPOP_GROUPS = [
  {
    id: "kpop-bts",
    name: "BTS",
    koreanName: "\uBC29\uD0C4\uC18C\uB144\uB2E8 (Bangtan Sonyeondan)",
    debutYear: 2013,
    debutDate: "13 Juni 2013",
    agency: "BIGHIT MUSIC (HYBE)",
    memberCount: "7 Anggota (RM, Jin, SUGA, j-hope, Jimin, V, Jung Kook)",
    fandomName: "ARMY",
    tagline: "Ikon musik global yang memperkenalkan pesan cinta diri, literasi budaya, dan lirik puitis ke panggung dunia.",
    summary: "BTS (Bangtan Sonyeondan) adalah grup vokal dan rap asal Seoul yang debut pada 2013 di bawah BIGHIT MUSIC. Dikenal karena keterlibatan aktif para anggotanya dalam menulis lirik dan memproduksi musik, BTS memadukan hip-hop, R&B, pop, hingga instrumen tradisional Korea sambil menyuarakan tema masa muda, kesehatan mental, dan mencintai diri sendiri.",
    imageUrl: "/src/assets/images/kpop_bts_illustration_1797476971975.jpg",
    accentGradient: "from-[#102A43] via-[#1E4E79] to-[#0284C7]",
    profileFacts: [
      { label: "Nama Grup", value: "BTS \xB7 \uBC29\uD0C4\uC18C\uB144\uB2E8 (Bangtan Sonyeondan)" },
      { label: "Tanggal Debut", value: '13 Juni 2013 (Single "No More Dream")' },
      { label: "Agensi", value: "BIGHIT MUSIC (Bagian dari HYBE)" },
      { label: "Formasi Anggota", value: "7 Anggota: RM, Jin, SUGA, j-hope, Jimin, V, Jung Kook" },
      { label: "Nama Fandom", value: "ARMY (Adorable Representative M.C. for Youth)" },
      { label: "Gaya Musik", value: "Hip-Hop, Pop, R&B, EDM, Rock Ballad" }
    ],
    funFacts: [
      'Banyak album BTS terinspirasi langsung dari karya sastra dan psikologi klasik, seperti "Demian" karya Hermann Hesse pada era "Wings" serta teori Carl Jung pada seri "Map of the Soul".',
      'Lagu "Idol" (2018) memasukkan bunyi instrumen tradisional Korea seperti janggu, kkwaenggwari, dan gakgung serta seruan khas pansori.',
      "Pada 2021, BTS diundang berbicara di Sidang Umum PBB sebagai Utusan Khusus Presiden untuk Generasi Masa Depan dan Kebudayaan.",
      "Komunitas penggemar ARMY dikenal sering menggalang donasi literasi, pelestarian lingkungan, dan kegiatan sosial di berbagai negara termasuk Indonesia."
    ],
    careerJourney: [
      {
        year: "2013",
        title: 'Debut dengan Single Album "2 Cool 4 Skool"',
        description: "Memperkenalkan suara hip-hop bertema kritik sosial remaja dan meraih penghargaan Pendatang Baru Terbaik di beberapa ajang musik Korea."
      },
      {
        year: "2015\u20132016",
        title: 'Era "The Most Beautiful Moment in Life" & "Wings"',
        description: 'Meraih kemenangan acara musik mingguan pertama lewat "I Need U" serta memenangkan Daesang Album of the Year pertama dengan "Wings".'
      },
      {
        year: "2017\u20132019",
        title: 'Seri "Love Yourself" & Tur Stadion Dunia',
        description: "Menjadi artis Korea pertama yang memuncaki tangga album Billboard 200 dan menggelar tur stadion bertiket habis di Seoul, London, serta Amerika Serikat."
      },
      {
        year: "2020\u2013Sekarang",
        title: 'Fenomena "Dynamite", "Butter", & Babak Solo',
        description: 'Mencapai peringkat #1 Billboard Hot 100 dengan "Dynamite", meraih 5 nominasi Grammy, lalu memperluas eksplorasi musik melalui proyek solo tiap anggota sambil bersiap menuju reuni penuh.'
      }
    ],
    discography: [
      {
        year: 2016,
        title: "Wings",
        releaseType: "Album Studio",
        highlightTrack: "Blood Sweat & Tears",
        note: "Menampilkan lagu solo masing-masing anggota dengan konsep artistik terinspirasi sastra."
      },
      {
        year: 2018,
        title: "Love Yourself: Tear",
        releaseType: "Album Studio",
        highlightTrack: "Fake Love",
        note: "Album Korea pertama yang menempati peringkat #1 tangga album Billboard 200."
      },
      {
        year: 2020,
        title: "Map of the Soul: 7",
        releaseType: "Album Studio",
        highlightTrack: "ON / Black Swan",
        note: "Merangkum tujuh tahun perjalanan karier melalui perpaduan orkestra, hip-hop, dan tari kontemporer."
      },
      {
        year: 2022,
        title: "Proof",
        releaseType: "Album Antologi",
        highlightTrack: "Yet To Come (The Most Beautiful Moment)",
        note: "Koleksi tiga cakram yang mendokumentasikan sejarah musikal dan demo langka BTS."
      }
    ],
    sources: [
      { label: "BIGHIT MUSIC \u2014 Profil Resmi BTS", url: "https://ibighit.com/bts/eng/" },
      { label: "Korea.net \u2014 Portal Resmi Kebudayaan Korea Selatan", url: "https://www.korea.net" },
      { label: "Wikipedia \u2014 BTS Discography & History", url: "https://en.wikipedia.org/wiki/BTS" }
    ],
    relatedBookIds: ["kr-kpop-profile-hallyu", "kr-language-hangul-guide", "kr-interesting-facts-101"]
  },
  {
    id: "kpop-twice",
    name: "TWICE",
    koreanName: "\uD2B8\uC640\uC774\uC2A4",
    debutYear: 2015,
    debutDate: "20 Oktober 2015",
    agency: "JYP Entertainment",
    memberCount: "9 Anggota (Nayeon, Jeongyeon, Momo, Sana, Jihyo, Mina, Dahyun, Chaeyoung, Tzuyu)",
    fandomName: "ONCE",
    tagline: "Grup sembilan anggota pembawa energi ceria, koreografi ikonik, dan melodi pop yang menyatukan lintas generasi.",
    summary: 'TWICE dibentuk melalui acara kompetisi "SIXTEEN" pada 2015 dan debut di bawah JYP Entertainment. Nama TWICE berarti grup yang menyentuh hati pendengar dua kali\u2014sekali lewat telinga dan sekali lagi lewat mata. Dari era ceria "Cheer Up" hingga kedewasaan musikal "Feel Special", TWICE konsisten mencetak rekor penjualan album dan tur stadion global.',
    imageUrl: "/src/assets/images/kpop_twice_illustration_1797476971923.jpg",
    accentGradient: "from-[#0369A1] via-[#0EA5E9] to-[#38BDF8]",
    profileFacts: [
      { label: "Nama Grup", value: "TWICE \xB7 \uD2B8\uC640\uC774\uC2A4" },
      { label: "Tanggal Debut", value: '20 Oktober 2015 ("Like OOH-AHH")' },
      { label: "Agensi", value: "JYP Entertainment" },
      { label: "Formasi Anggota", value: "9 Anggota multinasional (Korea Selatan, Jepang, Taiwan)" },
      { label: "Nama Fandom", value: "ONCE (Jika kamu mencintai kami sekali, kami balas dua kali)" },
      { label: "Gaya Musik", value: "Color Pop, Dance-Pop, Synth-Pop, City Pop" }
    ],
    funFacts: [
      "TWICE memiliki keberagaman latar belakang anggota dari Korea Selatan (5 anggota), Jepang (3 anggota \u2014 unit MISAMO), dan Taiwan (1 anggota).",
      'Lagu "TT" dan "Cheer Up" pada 2016 mempopulerkan gerakan tangan sederhana yang langsung diikuti pelajar dan keluarga di seluruh Asia.',
      'Semua anggota telah memperbarui kontrak bersama JYP Entertainment pada 2022, mematahkan mitos "kutukan tujuh tahun" di industri K-Pop.',
      'Dahyun, Chaeyoung, Jihyo, Nayeon, dan anggota lainnya sering menulis lirik lagu B-side maupun lagu utama seperti "Celebrate" dan "Basics".'
    ],
    careerJourney: [
      {
        year: "2015",
        title: 'Terbentuk Lewat "SIXTEEN" & Debut "The Story Begins"',
        description: 'Debut dengan "Like OOH-AHH" yang perlahan naik ke puncak tangga lagu berkat penampilan panggung penuh semangat.'
      },
      {
        year: "2016\u20132018",
        title: 'Gelombang Hit Beruntun: "Cheer Up", "TT", & "What is Love?"',
        description: 'Meraih Song of the Year tiga tahun berturut-turut di MAMA dan dikenal luas sebagai "Nation\u2019s Girl Group".'
      },
      {
        year: "2019\u20132021",
        title: 'Evolusi Musikal lewat "Fancy" & "Feel Special"',
        description: 'Menghadirkan nuansa synth-pop elegan dan pesan dukungan emosional serta merilis single berbahasa Inggris pertama "The Feels".'
      },
      {
        year: "2022\u2013Sekarang",
        title: "Tur Stadion Global & Debut Solo/Sub-unit MISAMO",
        description: "Menjadi girl group K-Pop pertama yang menggelar konser stadion solo di SoFi Stadium dan Nissan Stadium serta meluncurkan karya solo Nayeon, Jihyo, dan Tzuyu."
      }
    ],
    discography: [
      {
        year: 2016,
        title: "PAGE TWO",
        releaseType: "Mini Album (EP)",
        highlightTrack: "Cheer Up",
        note: 'Mengukuhkan identitas musik "Color Pop" yang ceria dan penuh energi positif.'
      },
      {
        year: 2019,
        title: "Feel Special",
        releaseType: "Mini Album (EP)",
        highlightTrack: "Feel Special",
        note: "Ditulis sebagai bentuk penguatan antaranggota dan kepada penggemar ONCE."
      },
      {
        year: 2021,
        title: "Formula of Love: O+T=<3",
        releaseType: "Album Studio",
        highlightTrack: "Scientist",
        note: "Memuat lagu unit pertama dan berbagai genre dari disco hingga R&B."
      },
      {
        year: 2024,
        title: "With YOU-th",
        releaseType: "Mini Album (EP)",
        highlightTrack: "ONE SPARK",
        note: "Memuncaki Billboard 200 dengan tema persahabatan panjang sembilan anggota."
      }
    ],
    sources: [
      { label: "JYP Entertainment \u2014 Situs Resmi TWICE", url: "https://twice.jype.com" },
      { label: "Wikipedia \u2014 TWICE Profile & Discography", url: "https://en.wikipedia.org/wiki/Twice" },
      { label: "Korea.net \u2014 K-Pop Global Wave", url: "https://www.korea.net" }
    ],
    relatedBookIds: ["kr-kpop-profile-hallyu", "kr-lifestyle-cafe-ppalli", "kr-tourism-seoul-busan-jeju"]
  },
  {
    id: "kpop-straykids",
    name: "Stray Kids",
    koreanName: "\uC2A4\uD2B8\uB808\uC774 \uD0A4\uC988",
    debutYear: 2018,
    debutDate: "25 Maret 2018",
    agency: "JYP Entertainment",
    memberCount: "8 Anggota (Bang Chan, Lee Know, Changbin, Hyunjin, HAN, Felix, Seungmin, I.N)",
    fandomName: "STAY",
    tagline: "Grup self-producing dengan karakter musik energik, eksperimen suara unik, dan pesan keberanian menemukan jati diri.",
    summary: "Stray Kids debut pada Maret 2018 di bawah JYP Entertainment dengan ciri khas utama sebagai grup yang memproduksi musiknya sendiri. Tim produser internal mereka, 3RACHA (Bang Chan, Changbin, dan HAN), merancang hampir seluruh komposisi, aransemen, dan lirik lagu dengan gaya vokal dinamis serta produksi panggung berskala festival.",
    imageUrl: "/src/assets/images/kpop_straykids_illustration_1797476972954.jpg",
    accentGradient: "from-[#0F172A] via-[#102A43] to-[#0369A1]",
    profileFacts: [
      { label: "Nama Grup", value: "Stray Kids \xB7 \uC2A4\uD2B8\uB808\uC774 \uD0A4\uC988 (SKZ)" },
      { label: "Tanggal Debut", value: '25 Maret 2018 ("District 9")' },
      { label: "Agensi", value: "JYP Entertainment" },
      { label: "Formasi Anggota", value: "8 Anggota: Bang Chan, Lee Know, Changbin, Hyunjin, HAN, Felix, Seungmin, I.N" },
      { label: "Tim Produksi Internal", value: "3RACHA (Bang Chan, Changbin, HAN)" },
      { label: "Nama Fandom", value: "STAY (Alasan Stray Kids tetap bertahan dan melangkah)" }
    ],
    funFacts: [
      "Stray Kids memiliki tiga unit internal kreatif: 3RACHA (penulis lagu & produser), DANCE RACHA (koreografi), dan VOCAL RACHA (vokal harmonis).",
      'Lagu "God\u2019s Menu" (2020) memadukan metafora memasak hidangan Korea dengan efek suara perkusi dapur sehingga mudah dikenali dalam sekali dengar.',
      'Pada lagu "Thunderous" (2021), mereka memadukan bunyi alat musik tiup dan perkusi tradisional Korea dalam video musik berlatar arsitektur Hanok.',
      "Grup ini mencetak sejarah dengan beberapa album berturut-turut menempati posisi #1 debut di tangga album Billboard 200 Amerika Serikat."
    ],
    careerJourney: [
      {
        year: "2017\u20132018",
        title: 'Program Survival & Debut "I am NOT"',
        description: 'Bang Chan memilih sendiri rekan timnya sebelum debut resmi pada Maret 2018 dengan lagu ciptaan mandiri "District 9".'
      },
      {
        year: "2019\u20132020",
        title: 'Terobosan "MIROH" & Era "God\u2019s Menu"',
        description: 'Meraih kemenangan acara musik pertama lewat "MIROH" dan memperkenalkan identitas "Mala Taste Music" lewat album "GO LIVE".'
      },
      {
        year: "2021\u20132022",
        title: 'Juara "Kingdom" & #1 Billboard 200 Pertama ("ODDINARY")',
        description: 'Menjuarai kompetisi panggung "Kingdom: Legendary War" dan mencapai peringkat pertama Billboard 200 dengan mini album "ODDINARY".'
      },
      {
        year: "2023\u2013Sekarang",
        title: 'Headliner Festival Dunia & Tur Stadion "dominATE"',
        description: 'Tampil sebagai penampil utama di Lollapalooza Paris, BST Hyde Park London, dan merilis seri album "ATE" serta tur stadion dunia.'
      }
    ],
    discography: [
      {
        year: 2020,
        title: "GO LIVE (GO\u751F)",
        releaseType: "Album Studio",
        highlightTrack: "God\u2019s Menu",
        note: "Album penuh pertama yang mengokohkan gaya produksi unik tim 3RACHA."
      },
      {
        year: 2021,
        title: "NOEASY",
        releaseType: "Album Studio",
        highlightTrack: "Thunderous",
        note: 'Permainan kata penuh humor antara "Noisy" dan "No Easy" dengan sentuhan budaya tradisional.'
      },
      {
        year: 2022,
        title: "ODDINARY",
        releaseType: "Mini Album (EP)",
        highlightTrack: "MANIAC",
        note: "Mengantarkan Stray Kids pertama kali ke peringkat #1 Billboard 200."
      },
      {
        year: 2023,
        title: "\u2605\u2605\u2605\u2605\u2605 (5-STAR)",
        releaseType: "Album Studio",
        highlightTrack: "S-Class",
        note: "Mencetak rekor pre-order jutaan kopi dan kemenangan panggung internasional."
      }
    ],
    sources: [
      { label: "JYP Entertainment \u2014 Situs Resmi Stray Kids", url: "https://straykids.jype.com" },
      { label: "Wikipedia \u2014 Stray Kids Overview", url: "https://en.wikipedia.org/wiki/Stray_Kids" },
      { label: "Korea.net \u2014 Budaya Musik Kontemporer Korea", url: "https://www.korea.net" }
    ],
    relatedBookIds: ["kr-kpop-profile-hallyu", "kr-culture-hanbok-hanok", "kr-interesting-facts-101"]
  },
  {
    id: "kpop-seventeen",
    name: "SEVENTEEN",
    koreanName: "\uC138\uBE10\uD2F4",
    debutYear: 2015,
    debutDate: "26 Mei 2015",
    agency: "PLEDIS Entertainment (HYBE)",
    memberCount: "13 Anggota (S.Coups, Jeonghan, Joshua, Jun, Hoshi, Wonwoo, Woozi, THE 8, Mingyu, DK, Seungkwan, Vernon, Dino)",
    fandomName: "CARAT",
    tagline: 'Grup 13 anggota yang dijuluki "Self-Producing Idols" dengan sinkronisasi koreografi luar biasa dan tiga unit kreatif.',
    summary: "SEVENTEEN debut pada Mei 2015 di bawah PLEDIS Entertainment dengan rumus unik: 13 anggota + 3 unit (Hip-Hop, Vocal, Performance) + 1 tim = 17. Sejak hari pertama, anggota seperti Woozi (komposisi musik), Hoshi & Dino (koreografi), serta tim lirik berperan langsung membentuk identitas musikal yang hangat, ceria, dan penuh daya tarik panggung.",
    imageUrl: "/src/assets/images/kpop_seventeen_illustration_1797476973050.jpg",
    accentGradient: "from-[#0284C7] via-[#38BDF8] to-[#7DD3FC]",
    profileFacts: [
      { label: "Nama Grup", value: "SEVENTEEN \xB7 \uC138\uBE10\uD2F4 (SVT)" },
      { label: "Tanggal Debut", value: '26 Mei 2015 ("Adore U")' },
      { label: "Agensi", value: "PLEDIS Entertainment (HYBE)" },
      { label: "Formasi Anggota", value: "13 Anggota dalam 3 Unit: Hip-Hop, Vocal, & Performance" },
      { label: "Nama Fandom", value: "CARAT (Penggemar yang membuat berlian SEVENTEEN bersinar)" },
      { label: "Julukan Terkenal", value: "Self-Producing Idols & Raja Sinkronisasi Tari" }
    ],
    funFacts: [
      "Meski bernama SEVENTEEN, jumlah anggotanya adalah 13 orang\u2014angka 17 berasal dari 13 anggota + 3 sub-unit + 1 grup utuh.",
      'Acara ragam mandiri mereka, "Going Seventeen", sangat populer bahkan di kalangan non-penggemar karena konsep permainannya yang kreatif dan ramah tontonan.',
      'Lagu "Very Nice" (AJU NICE) terkenal dengan tradisi konser "Never Ending AJU NICE" di mana encore bisa diulang belasan kali bersama penonton.',
      "Pada 2024, UNESCO menunjuk SEVENTEEN sebagai Goodwill Ambassador for Youth pertama dari kalangan artis K-Pop."
    ],
    careerJourney: [
      {
        year: "2015",
        title: 'Debut Mandiri "17 Carat"',
        description: 'Memperkenalkan lagu "Adore U" yang dikomposisi Woozi dan dikoreografikan Hoshi dengan penuh keceriaan.'
      },
      {
        year: "2016\u20132018",
        title: 'Era "Very Nice" & "Don\u2019t Wanna Cry"',
        description: "Mencuri perhatian lewat presisi formasi 13 penari yang tampak seperti satu kesatuan gerak harmonis."
      },
      {
        year: "2019\u20132022",
        title: 'Album Jutaan Kopi ("An Ode" & "Face the Sun")',
        description: 'Menembus status million-seller lewat beberapa rilisan berturut-turut dan menggelar tur dunia "Be The Sun".'
      },
      {
        year: "2023\u2013Sekarang",
        title: 'Rekor "FML", Festival Glastonbury, & Duta Pemuda UNESCO',
        description: "Menjadi grup K-Pop pertama yang tampil di panggung utama Pyramid Stage Glastonbury serta aktif mengampanyekan solidaritas pemuda bersama UNESCO."
      }
    ],
    discography: [
      {
        year: 2016,
        title: "Love & Letter (Repackage)",
        releaseType: "Album Studio",
        highlightTrack: "VERY NICE (\uC544\uC8FC NICE)",
        note: "Lagu perayaan penuh energi yang menjadi lagu penutup wajib di setiap konser."
      },
      {
        year: 2017,
        title: "Al1",
        releaseType: "Mini Album (EP)",
        highlightTrack: "Don\u2019t Wanna Cry",
        note: "Menampilkan koreografi artistik bertema kehilangan dengan formasi bertingkat."
      },
      {
        year: 2022,
        title: "Face the Sun",
        releaseType: "Album Studio",
        highlightTrack: "HOT",
        note: "Simbol keberanian mengejar mimpi paling terang bersama seluruh anggota."
      },
      {
        year: 2023,
        title: "FML",
        releaseType: "Mini Album (EP)",
        highlightTrack: "Super (\uC190\uC624\uACF5)",
        note: "Memadukan energi orkestra dan koreografi masif beranggotakan ratusan penari latar."
      }
    ],
    sources: [
      { label: "PLEDIS Entertainment \u2014 Profil SEVENTEEN", url: "https://www.pledis.co.kr/html/artist/seventeen" },
      { label: "UNESCO \u2014 SEVENTEEN Youth Goodwill Ambassador", url: "https://www.unesco.org" },
      { label: "Wikipedia \u2014 SEVENTEEN (South Korean band)", url: "https://en.wikipedia.org/wiki/Seventeen_(South_Korean_band)" }
    ],
    relatedBookIds: ["kr-kpop-profile-hallyu", "kr-kpop-variety-ost", "kr-interesting-facts-101"]
  },
  {
    id: "kpop-blackpink",
    name: "BLACKPINK",
    koreanName: "\uBE14\uB799\uD551\uD06C",
    debutYear: 2016,
    debutDate: "8 Agustus 2016",
    agency: "YG Entertainment",
    memberCount: "4 Anggota (Jisoo, Jennie, Ros\xE9, Lisa)",
    fandomName: "BLINK",
    tagline: "Kuartet penuh karisma yang memadukan estetika panggung berani, pop modern, dan rekor festival musik dunia.",
    summary: 'BLACKPINK debut pada Agustus 2016 di bawah YG Entertainment dengan dua single langsung ("Whistle" dan "Boombayah"). Nama BLACKPINK melambangkan dua sisi pesona\u2014ketegasan dan keceriaan\u2014yang tercermin dalam musik hip-hop pop penuh energi, visual artistik, dan kekuatan empat anggota dengan karakter vokal serta rap yang khas.',
    imageUrl: "/src/assets/images/kpop_blackpink_illustration_1797476973103.jpg",
    accentGradient: "from-[#102A43] via-[#1B3B5F] to-[#0284C7]",
    profileFacts: [
      { label: "Nama Grup", value: "BLACKPINK \xB7 \uBE14\uB799\uD551\uD06C" },
      { label: "Tanggal Debut", value: '8 Agustus 2016 ("Whistle" & "Boombayah")' },
      { label: "Agensi", value: "YG Entertainment" },
      { label: "Formasi Anggota", value: "4 Anggota: Jisoo, Jennie, Ros\xE9, Lisa" },
      { label: "Nama Fandom", value: 'BLINK (Gabungan "Black" dan "Pink")' },
      { label: "Gaya Musik", value: "EDM-Pop, Hip-Hop, Trap, Ballad Pop" }
    ],
    funFacts: [
      "BLACKPINK menjadi grup K-Pop pertama yang tampil sebagai penampil utama (headliner) di Festival Coachella pada 2023 setelah debut di festival tersebut pada 2019.",
      'Pada video musik "How You Like That" (2020), keempat anggota mengenakan busana terinspirasi Hanbok modern sehingga memicu lonjakan minat global terhadap pakaian tradisional Korea.',
      "Mereka tidak memiliki satu pemimpin resmi karena keempat anggota saling berbagi tanggung jawab melalui persahabatan erat sejak masa trainee.",
      'Lagu "Pink Venom" (2022) dibuka dengan alunan alat musik petik tradisional Korea bernama geomungo.'
    ],
    careerJourney: [
      {
        year: "2016",
        title: 'Debut Ganda "Square One"',
        description: 'Mencetak rekor "Perfect All-Kill" di tangga lagu Korea lewat single debut "Whistle" dalam waktu singkat.'
      },
      {
        year: "2018\u20132019",
        title: 'Ledakan Global "DDU-DU DDU-DU" & Debut Coachella',
        description: 'Menjadi girl group Korea pertama di panggung Coachella dan menggelar tur arena lintas benua "In Your Area".'
      },
      {
        year: "2020\u20132021",
        title: 'Rilis "THE ALBUM" & Era Solo Anggota',
        description: "Album studio penuh pertama menembus peringkat #2 Billboard 200 diikuti proyek solo sukses dari Ros\xE9 dan Lisa setelah Jennie sebelumnya."
      },
      {
        year: "2022\u2013Sekarang",
        title: '"BORN PINK", Tur Dunia Masif, & Proyek Individu',
        description: 'Menembus posisi #1 Billboard 200 lewat "BORN PINK", menggelar tur dunia berpenonton terbanyak untuk grup wanita Asia, dan berkarya di musik maupun seni peran.'
      }
    ],
    discography: [
      {
        year: 2018,
        title: "Square Up",
        releaseType: "Mini Album (EP)",
        highlightTrack: "DDU-DU DDU-DU",
        note: "Menjadi titik balik popularitas internasional BLACKPINK di Amerika dan Eropa."
      },
      {
        year: 2020,
        title: "THE ALBUM",
        releaseType: "Album Studio",
        highlightTrack: "How You Like That / Lovesick Girls",
        note: "Menghadirkan kolaborasi musik lintas budaya dan Hanbok modern di atas panggung."
      },
      {
        year: 2022,
        title: "BORN PINK",
        releaseType: "Album Studio",
        highlightTrack: "Pink Venom / Shut Down",
        note: "Memadukan geomungo tradisional Korea dengan musik klasik Paganini dalam balutan hip-hop."
      }
    ],
    sources: [
      { label: "YG Entertainment \u2014 Profil Resmi BLACKPINK", url: "https://www.ygfamily.com" },
      { label: "Wikipedia \u2014 BLACKPINK History & Achievements", url: "https://en.wikipedia.org/wiki/Blackpink" },
      { label: "Korea.net \u2014 Modern Hanbok & K-Pop Culture", url: "https://www.korea.net" }
    ],
    relatedBookIds: ["kr-kpop-profile-hallyu", "kr-culture-hanbok-hanok", "kr-tourism-seoul-busan-jeju"]
  },
  {
    id: "kpop-newjeans",
    name: "NewJeans",
    koreanName: "\uB274\uC9C4\uC2A4",
    debutYear: 2022,
    debutDate: "22 Juli 2022",
    agency: "ADOR (HYBE)",
    memberCount: "5 Anggota (Minji, Hanni, Danielle, Haerin, Hyein)",
    fandomName: "Bunnies (Tokki / \uD1A0\uB07C)",
    tagline: "Grup lima anggota yang membawa nuansa R&B 90-an/Y2K segar, melodi santai yang mudah didengar, dan estetika retro ceria.",
    summary: 'NewJeans mencuri perhatian dunia saat merilis video musik "Attention" tanpa teaser terlebih dahulu pada Juli 2022. Nama NewJeans mengandung makna ganda: musik pop layaknya celana jeans baru yang nyaman dipakai setiap hari, sekaligus permainan kata dari "New Genes" sebagai generasi baru musik pop Korea yang ramah telinga berbagai usia.',
    imageUrl: "/src/assets/images/kpop_newjeans_illustration_1797476971793.jpg",
    accentGradient: "from-[#0EA5E9] via-[#38BDF8] to-[#BAE6FD]",
    profileFacts: [
      { label: "Nama Grup", value: "NewJeans \xB7 \uB274\uC9C4\uC2A4" },
      { label: "Tanggal Debut", value: '22 Juli 2022 (Kejutan MV "Attention")' },
      { label: "Agensi", value: "ADOR (HYBE)" },
      { label: "Formasi Anggota", value: "5 Anggota: Minji, Hanni, Danielle, Haerin, Hyein" },
      { label: "Nama Fandom", value: "Bunnies (\uD1A0\uB07C / Tokki)" },
      { label: "Gaya Musik", value: "R&B 90s/2000s, UK Garage, Jersey Club, Pop" }
    ],
    funFacts: [
      'Berbeda dari tradisi teaser panjang K-Pop, NewJeans debut dengan langsung merilis video musik "Attention" secara mendadak.',
      "Pada 2024, NewJeans ditunjuk sebagai duta kehormatan pariwisata Seoul dan mempromosikan wisata warisan Hanok hingga kuliner Korea.",
      "Mereka juga pernah berkolaborasi mempromosikan Hanji (kertas tradisional Korea) agar dikenal lebih luas oleh generasi muda.",
      'Gaya musik mereka dikenal sebagai "easy-listening" yang memadukan ritme UK Garage dan R&B lembut sehingga digemari pendengar umum maupun pelajar.'
    ],
    careerJourney: [
      {
        year: "2022",
        title: 'Debut Kejutan dengan "Attention" & "Hype Boy"',
        description: "Langsung memuncaki tangga lagu domestik dan viral global berkat koreografi ceria serta nuansa retro Y2K yang autentik."
      },
      {
        year: "2023 (Awal)",
        title: 'Single "Ditto" & "OMG" Pecahkan Rekor Tangga Lagu',
        description: 'Menjadikan "Ditto" lagu dengan jumlah jam peringkat #1 terlama sepanjang sejarah tangga lagu Melon Korea.'
      },
      {
        year: "2023 (Pertengahan)",
        title: 'EP "Get Up" & Debut Panggung Lollapalooza Chicago',
        description: "Memuncaki Billboard 200 dalam satu tahun sejak debut dan tampil dengan iringan live band di hadapan puluhan ribu penonton festival."
      },
      {
        year: "2024\u2013Sekarang",
        title: "Duta Pariwisata Seoul & Fanmeeting Tokyo Dome",
        description: "Menggelar pertemuan penggemar berkapasitas besar di Tokyo Dome dan memperkenalkan keunikan budaya Seoul melalui kampanye wisata resmi."
      }
    ],
    discography: [
      {
        year: 2022,
        title: "New Jeans",
        releaseType: "Mini Album Debut",
        highlightTrack: "Attention / Hype Boy",
        note: "Memperkenalkan warna musik segar yang minim efek berat dan fokus pada harmoni vokal."
      },
      {
        year: 2023,
        title: "OMG",
        releaseType: "Single Album",
        highlightTrack: "Ditto",
        note: "Menghadirkan atmosfer musim dingin sekolah Korea yang nostalgik bersama ritme Baltimore club."
      },
      {
        year: 2023,
        title: "Get Up",
        releaseType: "Mini Album (EP)",
        highlightTrack: "Super Shy / ETA",
        note: "Meraih peringkat #1 Billboard 200 dengan enam lagu berdurasi ringkas dan adiktif."
      }
    ],
    sources: [
      { label: "ADOR \u2014 Profil Resmi NewJeans", url: "https://ador.world" },
      { label: "Visit Seoul \u2014 Kampanye Wisata Seoul", url: "https://english.visitseoul.net" },
      { label: "Wikipedia \u2014 NewJeans Profile & Discography", url: "https://en.wikipedia.org/wiki/NewJeans" }
    ],
    relatedBookIds: ["kr-kpop-profile-hallyu", "kr-tourism-seoul-busan-jeju", "kr-lifestyle-cafe-ppalli"]
  }
];
function listKPopGroups() {
  return KPOP_GROUPS;
}
function getKPopGroupById(id) {
  return KPOP_GROUPS.find((g) => g.id === id);
}

// server/app.ts
dotenv.config();
var VALID_CATEGORIES = [
  "K-Pop dan Entertainment",
  "Korean Food",
  "Culture and Traditions",
  "Korean Language",
  "History",
  "Tourism",
  "Lifestyle",
  "Interesting Facts"
];
var VALID_FORMATS = [
  "Buku Digital",
  "Monograf",
  "Ensiklopedia",
  "Buku Panduan"
];
var VALID_ACCESSIBILITY = [
  "Ramah Disleksia",
  "Teks Besar",
  "Struktur Bab Jelas",
  "Ringkasan Suara"
];
function extractBearerToken(req) {
  const header = req.headers.authorization;
  if (!header || typeof header !== "string") return null;
  if (!header.startsWith("Bearer ")) return null;
  return header.slice(7).trim();
}
function attachAuthIfPresent(req, _res, next) {
  const token = extractBearerToken(req);
  if (token) {
    const claims = verifySessionToken(token);
    if (claims) {
      const user = getUserById(claims.sub);
      if (user && user.status === "active") {
        req.authUser = toPublicUser(user);
      }
    }
  }
  next();
}
function requireAuth(req, res, next) {
  const token = extractBearerToken(req);
  if (!token) {
    res.status(401).json({ error: "Silakan masuk terlebih dahulu untuk mengakses fitur ini." });
    return;
  }
  const claims = verifySessionToken(token);
  if (!claims) {
    res.status(401).json({ error: "Sesi Anda telah berakhir. Silakan masuk kembali." });
    return;
  }
  const user = getUserById(claims.sub);
  if (!user) {
    res.status(401).json({ error: "Akun tidak ditemukan." });
    return;
  }
  if (user.status === "suspended") {
    res.status(403).json({ error: "Akun anggota ini sedang ditangguhkan oleh administrator." });
    return;
  }
  req.authUser = toPublicUser(user);
  next();
}
function requireAdmin(req, res, next) {
  requireAuth(req, res, () => {
    if (req.authUser?.role !== "admin") {
      res.status(403).json({ error: "Akses khusus administrator." });
      return;
    }
    next();
  });
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function isValidHttpUrl(url) {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
function isValidCoverUrl(url) {
  if (!url) return false;
  if (url.startsWith("/src/assets/")) return true;
  return isValidHttpUrl(url);
}
function sanitizeProfileFacts(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (item) => Boolean(item) && typeof item.label === "string" && typeof item.value === "string" && item.label.trim().length > 0 && item.value.trim().length > 0
  ).slice(0, 8).map((item) => ({ label: item.label.trim(), value: item.value.trim() }));
}
function sanitizeFunFacts(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter((f) => typeof f === "string" && f.trim().length > 0).slice(0, 10).map((f) => f.trim());
}
function sanitizeSources(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (s) => Boolean(s) && typeof s.label === "string" && typeof s.url === "string" && s.label.trim().length > 0 && isValidHttpUrl(s.url.trim())
  ).slice(0, 6).map((s) => ({ label: s.label.trim(), url: s.url.trim() }));
}
function createApiApp() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });
  app.post("/api/auth/register", (req, res) => {
    const { name, email, password, accessibilityPrefs } = req.body ?? {};
    if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 80) {
      res.status(400).json({ error: "Nama lengkap minimal 2 karakter dan maksimal 80 karakter." });
      return;
    }
    if (typeof email !== "string" || !isValidEmail(email.trim())) {
      res.status(400).json({ error: "Format alamat email tidak valid." });
      return;
    }
    if (typeof password !== "string" || password.length < 6 || password.length > 100) {
      res.status(400).json({ error: "Kata sandi minimal 6 karakter." });
      return;
    }
    if (getUserByEmail(email)) {
      res.status(409).json({ error: "Alamat email ini sudah terdaftar. Silakan masuk." });
      return;
    }
    const user = createUser({
      name,
      email,
      password,
      role: "member",
      accessibilityPrefs: typeof accessibilityPrefs === "object" ? accessibilityPrefs : void 0
    });
    const token = createSessionToken({ id: user.id, role: user.role });
    res.status(201).json({ token, user });
  });
  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body ?? {};
    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
      res.status(400).json({ error: "Masukkan email dan kata sandi Anda." });
      return;
    }
    const user = getUserByEmail(email);
    if (!user || !verifyPassword(password, user.passwordHash, user.salt)) {
      res.status(401).json({ error: "Email atau kata sandi tidak sesuai." });
      return;
    }
    if (user.status === "suspended") {
      res.status(403).json({ error: "Akun anggota ini sedang ditangguhkan. Hubungi administrator." });
      return;
    }
    const token = createSessionToken({ id: user.id, role: user.role });
    res.json({ token, user: toPublicUser(user) });
  });
  app.get("/api/auth/me", requireAuth, (req, res) => {
    const loans = getLoansForUser(req.authUser.id);
    res.json({ user: req.authUser, loans });
  });
  app.patch("/api/auth/preferences", requireAuth, (req, res) => {
    const { fontSize, lineHeight, theme, fontFamily, readingGuide } = req.body ?? {};
    const sanitized = {};
    if (typeof fontSize === "number" && fontSize >= 14 && fontSize <= 28) sanitized.fontSize = fontSize;
    if (typeof lineHeight === "number" && lineHeight >= 1.4 && lineHeight <= 2.4) sanitized.lineHeight = lineHeight;
    if (theme === "light-blue" || theme === "white" || theme === "night-navy") sanitized.theme = theme;
    if (fontFamily === "serif" || fontFamily === "sans") sanitized.fontFamily = fontFamily;
    if (typeof readingGuide === "boolean") sanitized.readingGuide = readingGuide;
    const updated = updateUserPreferences(req.authUser.id, sanitized);
    if (!updated) {
      res.status(404).json({ error: "Pengguna tidak ditemukan." });
      return;
    }
    res.json({ user: updated });
  });
  app.get("/api/admin/bootstrap-status", (_req, res) => {
    const envPasscode = getEnvAdminPasscode();
    const envPasscodeConfigured = envPasscode.length > 0;
    const adminExists = hasClaimedAdmin();
    res.json({
      envPasscodeConfigured,
      adminClaimed: adminExists,
      needsInitialClaim: !envPasscodeConfigured && !adminExists
    });
  });
  app.post("/api/admin/claim", (req, res) => {
    const envPasscode = getEnvAdminPasscode();
    if (envPasscode.length > 0 || hasClaimedAdmin()) {
      res.status(409).json({ error: "Akun administrator sudah diaktifkan sebelumnya." });
      return;
    }
    const { name, email, password } = req.body ?? {};
    if (typeof name !== "string" || name.trim().length < 2) {
      res.status(400).json({ error: "Nama administrator minimal 2 karakter." });
      return;
    }
    if (typeof email !== "string" || !isValidEmail(email.trim())) {
      res.status(400).json({ error: "Masukkan alamat email administrator yang valid." });
      return;
    }
    if (typeof password !== "string" || password.length < 6) {
      res.status(400).json({ error: "Kata sandi administrator minimal 6 karakter." });
      return;
    }
    if (getUserByEmail(email)) {
      res.status(409).json({ error: "Email sudah digunakan oleh akun lain." });
      return;
    }
    const admin = createUser({ name, email, password, role: "admin" });
    const token = createSessionToken({ id: admin.id, role: "admin" });
    res.status(201).json({ token, user: admin });
  });
  app.post("/api/admin/passcode-login", (req, res) => {
    const expected = getEnvAdminPasscode();
    if (!expected) {
      res.status(400).json({ error: "Passcode lingkungan belum dikonfigurasi." });
      return;
    }
    const { passcode } = req.body ?? {};
    if (typeof passcode !== "string" || !passcode) {
      res.status(400).json({ error: "Masukkan passcode administrator." });
      return;
    }
    const a = Buffer.from(passcode);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto2.timingSafeEqual(a, b)) {
      res.status(401).json({ error: "Passcode administrator tidak sesuai." });
      return;
    }
    const adminUser = ensurePasscodeAdminUser();
    const token = createSessionToken({ id: adminUser.id, role: "admin" });
    res.json({ token, user: toPublicUser(adminUser) });
  });
  app.get("/api/books", (req, res) => {
    const q = typeof req.query.q === "string" ? req.query.q : void 0;
    const category = typeof req.query.category === "string" ? req.query.category : void 0;
    const contentType = typeof req.query.contentType === "string" ? req.query.contentType : void 0;
    const availability = typeof req.query.availability === "string" ? req.query.availability : void 0;
    const accessibility = typeof req.query.accessibility === "string" ? req.query.accessibility : void 0;
    const sort = typeof req.query.sort === "string" ? req.query.sort : void 0;
    const books = listBooks({ q, category, contentType, availability, accessibility, sort });
    res.json({ books });
  });
  app.get("/api/books/:id", (req, res) => {
    const book = getBookById(req.params.id);
    if (!book) {
      res.status(404).json({ error: "Konten tidak ditemukan dalam perpustakaan." });
      return;
    }
    res.json({ book });
  });
  app.get("/api/kpop-groups", (_req, res) => {
    res.json({ groups: listKPopGroups() });
  });
  app.get("/api/kpop-groups/:id", (req, res) => {
    const group = getKPopGroupById(req.params.id);
    if (!group) {
      res.status(404).json({ error: "Profil grup K-Pop tidak ditemukan." });
      return;
    }
    res.json({ group });
  });
  app.post("/api/books/:id/read", attachAuthIfPresent, (req, res) => {
    const chapterIndex = typeof req.body?.chapterIndex === "number" ? req.body.chapterIndex : void 0;
    const book = recordBookRead(req.params.id, req.authUser?.id, chapterIndex);
    if (!book) {
      res.status(404).json({ error: "Konten tidak ditemukan." });
      return;
    }
    res.json({ ok: true, readCount: book.readCount });
  });
  app.post("/api/books", requireAdmin, (req, res) => {
    const {
      title,
      author,
      category,
      contentType,
      koreanName,
      year,
      isbn,
      publisher,
      language,
      pages,
      totalCopies,
      coverUrl,
      coverTone,
      accessibilityFeatures,
      synopsis,
      profileFacts,
      funFacts,
      sources,
      featured,
      chapters
    } = req.body ?? {};
    if (typeof title !== "string" || title.trim().length < 2) {
      res.status(400).json({ error: "Judul buku wajib diisi (minimal 2 karakter)." });
      return;
    }
    if (typeof author !== "string" || author.trim().length < 2) {
      res.status(400).json({ error: "Nama penulis wajib diisi." });
      return;
    }
    const safeCategory = VALID_CATEGORIES.includes(category) ? category : "Interesting Facts";
    const safeFormat = VALID_FORMATS.includes(contentType) ? contentType : "Buku Digital";
    const safeYear = typeof year === "number" && year >= 1900 && year <= 2100 ? year : 2026;
    const safePages = typeof pages === "number" && pages >= 1 ? pages : 18;
    const safeCopies = typeof totalCopies === "number" && totalCopies >= 1 ? Math.min(totalCopies, 200) : 5;
    const safeCover = typeof coverUrl === "string" && isValidCoverUrl(coverUrl) ? coverUrl : "/src/assets/images/korea_hanok_heritage_1797462309490.jpg";
    const safeFeatures = Array.isArray(accessibilityFeatures) ? accessibilityFeatures.filter((f) => VALID_ACCESSIBILITY.includes(f)) : ["Teks Besar", "Struktur Bab Jelas"];
    const safeChapters = Array.isArray(chapters) && chapters.length > 0 ? chapters.map((ch, idx) => ({
      id: `ch-${idx + 1}`,
      title: typeof ch.title === "string" && ch.title.trim() ? ch.title.trim() : `Bagian ${idx + 1}`,
      estimatedMinutes: 3,
      paragraphs: Array.isArray(ch.paragraphs) && ch.paragraphs.length > 0 ? ch.paragraphs.filter((p) => typeof p === "string" && p.trim().length > 0) : [typeof synopsis === "string" && synopsis.trim() ? synopsis.trim() : "Isi artikel tersedia untuk dibaca."]
    })) : [
      {
        id: "ch-1",
        title: "Bagian 1: Pengantar",
        estimatedMinutes: 3,
        paragraphs: [
          typeof synopsis === "string" && synopsis.trim() ? synopsis.trim() : "Konten Korea Selatan ini telah ditambahkan ke SENA LIBRARY dan siap dijelajahi."
        ]
      }
    ];
    const safeProfileFacts = sanitizeProfileFacts(profileFacts);
    const safeFunFacts = sanitizeFunFacts(funFacts);
    const safeSources = sanitizeSources(sources);
    const created = createBook({
      title: title.trim(),
      author: author.trim(),
      category: safeCategory,
      contentType: safeFormat,
      koreanName: typeof koreanName === "string" && koreanName.trim() ? koreanName.trim() : void 0,
      year: safeYear,
      isbn: typeof isbn === "string" && isbn.trim() ? isbn.trim() : `KR-${Math.floor(100 + Math.random() * 899)}`,
      publisher: typeof publisher === "string" && publisher.trim() ? publisher.trim() : "SENA Korea Desk",
      language: typeof language === "string" && language.trim() ? language.trim() : "Bahasa Indonesia",
      pages: safePages,
      totalCopies: safeCopies,
      availableCopies: safeCopies,
      coverUrl: safeCover,
      coverTone: coverTone === "navy-sky" || coverTone === "sky-ice" || coverTone === "cobalt-cloud" || coverTone === "ocean-breeze" ? coverTone : "navy-sky",
      accessibilityFeatures: safeFeatures.length > 0 ? safeFeatures : ["Teks Besar"],
      synopsis: typeof synopsis === "string" && synopsis.trim() ? synopsis.trim() : "Artikel dan profil budaya Korea Selatan di SENA LIBRARY.",
      profileFacts: safeProfileFacts.length > 0 ? safeProfileFacts : [
        { label: "Kategori", value: safeCategory },
        { label: "Format", value: safeFormat }
      ],
      funFacts: safeFunFacts,
      sources: safeSources,
      featured: Boolean(featured),
      chapters: safeChapters.map((ch, idx) => ({
        ...ch,
        title: ch.title.startsWith("Bagian ") ? ch.title.replace(/^Bagian /, "Bab ") : ch.title || `Bab ${idx + 1}`
      }))
    });
    res.status(201).json({ book: created });
  });
  app.patch("/api/books/:id", requireAdmin, (req, res) => {
    const body = req.body ?? {};
    const patch = {};
    if (typeof body.title === "string" && body.title.trim()) patch.title = body.title.trim();
    if (typeof body.author === "string" && body.author.trim()) patch.author = body.author.trim();
    if (VALID_CATEGORIES.includes(body.category)) patch.category = body.category;
    if (VALID_FORMATS.includes(body.contentType)) patch.contentType = body.contentType;
    if (typeof body.koreanName === "string") patch.koreanName = body.koreanName.trim() || void 0;
    if (typeof body.year === "number" && body.year >= 1900 && body.year <= 2100) patch.year = body.year;
    if (typeof body.isbn === "string" && body.isbn.trim()) patch.isbn = body.isbn.trim();
    if (typeof body.publisher === "string" && body.publisher.trim()) patch.publisher = body.publisher.trim();
    if (typeof body.pages === "number" && body.pages >= 1) patch.pages = body.pages;
    if (typeof body.totalCopies === "number" && body.totalCopies >= 1) patch.totalCopies = body.totalCopies;
    if (typeof body.synopsis === "string" && body.synopsis.trim()) patch.synopsis = body.synopsis.trim();
    if (typeof body.featured === "boolean") patch.featured = body.featured;
    if (typeof body.coverUrl === "string" && isValidCoverUrl(body.coverUrl)) patch.coverUrl = body.coverUrl;
    if (Array.isArray(body.profileFacts)) patch.profileFacts = sanitizeProfileFacts(body.profileFacts);
    if (Array.isArray(body.funFacts)) patch.funFacts = sanitizeFunFacts(body.funFacts);
    if (Array.isArray(body.sources)) patch.sources = sanitizeSources(body.sources);
    if (Array.isArray(body.accessibilityFeatures)) {
      patch.accessibilityFeatures = body.accessibilityFeatures.filter(
        (f) => VALID_ACCESSIBILITY.includes(f)
      );
    }
    const updated = updateBook(req.params.id, patch);
    if (!updated) {
      res.status(404).json({ error: "Artikel tidak ditemukan." });
      return;
    }
    res.json({ book: updated });
  });
  app.delete("/api/books/:id", requireAdmin, (req, res) => {
    const result = deleteBook(req.params.id);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.json({ ok: true });
  });
  app.post("/api/favorites/:bookId", requireAuth, (req, res) => {
    const result = toggleFavorite(req.authUser.id, req.params.bookId);
    if (!result) {
      res.status(404).json({ error: "Artikel atau pengguna tidak ditemukan." });
      return;
    }
    res.json(result);
  });
  app.get("/api/loans", requireAuth, (req, res) => {
    const loans = getLoansForUser(req.authUser.id);
    res.json({ loans });
  });
  app.post("/api/loans", requireAuth, (req, res) => {
    const { bookId } = req.body ?? {};
    if (typeof bookId !== "string" || !bookId) {
      res.status(400).json({ error: "ID konten wajib disertakan." });
      return;
    }
    const result = borrowBook(req.authUser.id, bookId);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.status(201).json({ loan: result.loan, book: result.book });
  });
  app.post("/api/loans/:id/renew", requireAuth, (req, res) => {
    const result = renewLoan(req.params.id, req.authUser.id);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.json({ loan: result.loan });
  });
  app.post("/api/loans/:id/return", requireAuth, (req, res) => {
    const result = returnLoan(req.params.id, req.authUser.id, req.authUser.role);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.json({ loan: result.loan, book: result.book });
  });
  app.get("/api/admin/overview", requireAdmin, (_req, res) => {
    res.json(getAdminOverview());
  });
  app.patch("/api/admin/members/:id", requireAdmin, (req, res) => {
    const { status, role } = req.body ?? {};
    const result = updateMemberByAdmin(req.params.id, req.authUser.id, { status, role });
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.json({ member: result.member });
  });
  return app;
}

// server.ts
async function startServer() {
  const app = createApiApp();
  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path2.resolve(process.cwd(), "dist");
    app.use(express2.static(distDir));
    app.get("*", (_req, res) => {
      const indexFile = path2.join(distDir, "index.html");
      if (fs2.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Not found");
      }
    });
  }
  const PORT = Number(process.env.PORT) || 3e3;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SENA LIBRARY server listening on http://0.0.0.0:${PORT}`);
  });
}
startServer().catch((err) => {
  console.error("Failed to start SENA LIBRARY server:", err);
  process.exit(1);
});
