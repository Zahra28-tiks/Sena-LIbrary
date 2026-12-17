import { Book } from '../src/types/library.ts';

export const SEED_BOOKS: Book[] = [
  {
    id: 'kr-kpop-profile-hallyu',
    title: 'Ekosistem K-Pop & Gelombang Hallyu: Dari Ruang Latihan ke Panggung Dunia',
    author: 'Tim Kurasi Budaya SENA',
    category: 'K-Pop dan Entertainment',
    contentType: 'Monograf',
    koreanName: '케이팝과 한류 (K-Pop & Hallyu)',
    year: 2026,
    isbn: 'KR-ENT-001',
    publisher: 'SENA Music Press',
    language: 'Bahasa Indonesia',
    pages: 64,
    totalCopies: 8,
    availableCopies: 7,
    coverUrl: '/src/assets/images/korea_kpop_culture_1797462308980.jpg',
    coverTone: 'navy-sky',
    accessibilityFeatures: ['Ramah Disleksia', 'Teks Besar', 'Struktur Bab Jelas', 'Ringkasan Suara'],
    synopsis:
      'Mengenal bagaimana industri musik pop Korea Selatan membangun sistem pelatihan terstruktur, konsep album fisik kreatif, lightstick konser interaktif, hingga budaya penggemar yang positif dan penuh solidaritas.',
    profileFacts: [
      { label: 'Istilah Resmi', value: 'Hallyu (한류 — Gelombang Korea)' },
      { label: 'Pusat Industri', value: 'Seoul (Distrik Gangnam, Mapo, Yongsan)' },
      { label: 'Tonggak Modern', value: 'Seo Taiji and Boys (1992)' },
      { label: 'Simbol Konser', value: 'Official Lightstick (응원봉)' },
      { label: 'Ciri Khas Musik', value: 'Perpaduan Pop, Hip-Hop, R&B, & Koreografi Sinkron' },
    ],
    funFacts: [
      'Setiap grup K-Pop biasanya memiliki warna resmi dan desain lightstick unik yang bisa tersambung Bluetooth saat konser sehingga stadion berubah menjadi lautan cahaya serentak.',
      'Di Korea Selatan, acara musik mingguan di TV seperti Music Bank dan Inkigayo menjadi panggung promosi langsung sekaligus ajang perayaan antara artis dan penggemar.',
      'Banyak album K-Pop dikemas seperti kotak koleksi berisi photobook, lirik, stiker, hingga photocard acak yang mendorong kreativitas komunitas bertukar koleksi.',
    ],
    sources: [
      { label: 'Korea.net — Hallyu & K-Pop Overview', url: 'https://www.korea.net/AboutKorea/Culture-and-the-Arts/Hallyu' },
      { label: 'Visit Korea — K-Pop Culture Guide', url: 'https://english.visitkorea.or.kr/' },
    ],
    featured: true,
    readCount: 342,
    createdAt: '2026-03-18T08:00:00.000Z',
    chapters: [
      {
        id: 'ch-1',
        title: 'Bab 1: Sistem Trainee dan Kreativitas Panggung',
        estimatedMinutes: 4,
        paragraphs: [
          'Di balik penampilan energik berdurasi tiga menit di atas panggung, industri K-Pop berdiri di atas proses pembinaan yang dikenal sebagai sistem trainee. Para calon penyanyi belajar vokal, tarian, bahasa asing, hingga etika berkomunikasi secara terpadu.',
          'Keunikan lain dari hiburan Korea adalah kekuatan konsep visual. Satu album tidak hanya menghadirkan lagu, melainkan juga cerita tematik, koreografi yang mudah dikenali, serta kostum panggung yang dirancang selaras dengan pesan musiknya.',
          'Selain grup idola, dunia hiburan Korea Selatan juga mencakup K-Drama, variety show yang hangat, serta musik indie dan OST yang memperkaya lanskap budaya pop global.'
        ]
      },
      {
        id: 'ch-2',
        title: 'Bab 2: Komunitas Penggemar dan Budaya Fanchant',
        estimatedMinutes: 4,
        paragraphs: [
          'Salah satu pengalaman paling berkesan dalam pertunjukan K-Pop adalah fanchant—seruan serentak dari penonton pada jeda tertentu dalam sebuah lagu. Hal ini membuat konser terasa seperti dialog gembira antara penampil dan pendengar.',
          'Kini, banyak komunitas penggemar juga aktif menggalang kegiatan sosial seperti menanam hutan, donasi buku, hingga aksi lingkungan atas nama idola favorit mereka.'
        ]
      }
    ]
  },
  {
    id: 'kr-food-banchan-story',
    title: 'Filosofi Meja Makan Banchan, Bibimbap, dan Seni Fermentasi Kimchi',
    author: 'Nadia Putri & Dapur Seoul',
    category: 'Korean Food',
    contentType: 'Buku Digital',
    koreanName: '한식과 반찬 (Hansik & Banchan)',
    year: 2026,
    isbn: 'KR-FOOD-002',
    publisher: 'SENA Culinary Library',
    language: 'Bahasa Indonesia',
    pages: 52,
    totalCopies: 7,
    availableCopies: 6,
    coverUrl: '/src/assets/images/korea_food_banchan_1797462310253.jpg',
    coverTone: 'sky-ice',
    accessibilityFeatures: ['Ramah Disleksia', 'Teks Besar', 'Struktur Bab Jelas', 'Ringkasan Suara'],
    synopsis:
      'Mengapa satu porsi nasi di Korea Selatan selalu ditemani banyak piring kecil? Kenali filosofi keseimbangan warna, teknik fermentasi kimchi, serta sejarah jajanan kaki lima tteokbokki yang digemari lintas generasi.',
    profileFacts: [
      { label: 'Sebutan Kuliner', value: 'Hansik (한식 — Masakan Tradisional Korea)' },
      { label: 'Menu Ikonik', value: 'Bibimbap, Kimchi, Bulgogi, Tteokbokki' },
      { label: 'Teknik Kunci', value: 'Fermentasi Alami (Onggi / Guci Tanah Liat)' },
      { label: 'Konsep Penyajian', value: 'Berbagi Meja Bersama dengan Banchan' },
      { label: 'Pengakuan UNESCO', value: 'Kimjang (Tradisi Membuat Kimchi, 2013)' },
    ],
    funFacts: [
      'Terdapat lebih dari 180 jenis kimchi di Korea Selatan, tidak semuanya pedas—ada pula Baek Kimchi (kimchi putih) yang segar tanpa cabai merah.',
      'Bibimbap tradisional menerapkan prinsip Obangsaek (lima warna alami: putih, hitam, hijau, merah, dan kuning) yang melambangkan keseimbangan gizi dan harmoni.',
      'Di banyak rumah tangga Korea modern, tersedia kulkas khusus kimchi yang menjaga suhu stabil agar fermentasi berlangsung perlahan dan renyah.',
    ],
    sources: [
      { label: 'UNESCO Intangible Cultural Heritage — Kimjang', url: 'https://ich.unesco.org/en/RL/kimjang-making-and-sharing-kimchi-in-the-republic-of-korea-00881' },
      { label: 'Korean Food Promotion Institute', url: 'https://www.hansik.or.kr/' },
    ],
    featured: true,
    readCount: 298,
    createdAt: '2026-03-16T09:00:00.000Z',
    chapters: [
      {
        id: 'ch-1',
        title: 'Bab 1: Kehangatan Berbagi lewat Banchan',
        estimatedMinutes: 4,
        paragraphs: [
          'Saat berkunjung ke rumah makan Korea, meja biasanya langsung dipenuhi berbagai piring kecil berisi sayuran berbumbu wijen, acar lobak, tumis ikan teri, dan tentu saja kimchi. Inilah yang disebut banchan.',
          'Banchan bukan sekadar pelengkap, melainkan simbol keramahtamahan. Dalam budaya Korea, makan bersama dari lauk yang diletakkan di tengah meja menumbuhkan rasa kedekatan keluarga dan persahabatan.'
        ]
      },
      {
        id: 'ch-2',
        title: 'Bab 2: Dari Pasar Malam ke Seluruh Dunia',
        estimatedMinutes: 3,
        paragraphs: [
          'Di distrik pasar tradisional seperti Gwangjang Market di Seoul, aroma tteokbokki (kue beras kenyal berbumbu gochujang manis pedas) dan odeng hangat menyambut siapa saja sejak sore hari.',
          'Kini kuliner Korea sangat mudah dijumpai di berbagai negara, bahkan banyak variasi ramah vegetarian maupun halal yang tetap mempertahankan cita rasa autentiknya.'
        ]
      }
    ]
  },
  {
    id: 'kr-culture-hanbok-hanok',
    title: 'Arsitektur Hanok, Sistem Ondol, dan Keharmonisan Busana Hanbok',
    author: 'Dr. Minji Seo & Tim SENA',
    category: 'Culture and Traditions',
    contentType: 'Monograf',
    koreanName: '한복과 한옥 (Hanbok & Hanok)',
    year: 2025,
    isbn: 'KR-CUL-003',
    publisher: 'SENA Heritage Press',
    language: 'Bahasa Indonesia',
    pages: 78,
    totalCopies: 6,
    availableCopies: 5,
    coverUrl: '/src/assets/images/korea_hanok_heritage_1797462309490.jpg',
    coverTone: 'cobalt-cloud',
    accessibilityFeatures: ['Teks Besar', 'Struktur Bab Jelas', 'Ringkasan Suara'],
    synopsis:
      'Menjelajahi keindahan busana tradisional Hanbok yang anggun dan ramah gerak, sistem pemanas lantai tradisional Ondol, serta etika kesopanan sehari-hari dalam masyarakat Korea Selatan.',
    profileFacts: [
      { label: 'Busana Tradisional', value: 'Hanbok (한복 — Jeogori & Chima/Baji)' },
      { label: 'Rumah Tradisional', value: 'Hanok (한옥 — Kayu, Tanah, Atap Giwa)' },
      { label: 'Perayaan Utama', value: 'Seollal (Tahun Baru) & Chuseok (Panen)' },
      { label: 'Sistem Pemanas', value: 'Ondol (Lantai Hangat dari Aliran Asap Dapur)' },
      { label: 'Nilai Sosial', value: 'Jeong (정 — Kehangatan & Kepedulian Bersama)' },
    ],
    funFacts: [
      'Memakai Hanbok saat mengunjungi istana kerajaan besar di Seoul seperti Gyeongbokgung memberikan akses masuk gratis bagi pengunjung lokal maupun wisatawan.',
      'Rumah Hanok dibangun tanpa paku besi di banyak sambungan kayunya; teknik pasak kayu membuat bangunan lentur terhadap perubahan musim.',
      'Sistem pemanas lantai Ondol yang berusia lebih dari 2.000 tahun menjadi inspirasi pemanas lantai modern di hampir seluruh apartemen Korea masa kini.',
    ],
    sources: [
      { label: 'Korea Heritage Service — Hanok & Traditional Culture', url: 'https://english.cha.go.kr/' },
      { label: 'Korea.net — Clothing & Housing', url: 'https://www.korea.net/AboutKorea/Korean-Life/Clothing' },
    ],
    featured: true,
    readCount: 256,
    createdAt: '2026-03-14T10:30:00.000Z',
    chapters: [
      {
        id: 'ch-1',
        title: 'Bab 1: Garis Lengkung Hanbok dan Warna Alam',
        estimatedMinutes: 4,
        paragraphs: [
          'Hanbok dikenal dengan perpaduan atasan pendek bernama jeogori dan rok mengembang chima atau celana longgar baji. Potongannya dirancang agar nyaman dipakai bergerak sambil tetap memancarkan keanggunan.',
          'Saat ini banyak desainer muda Korea menciptakan Modern Hanbok yang ringan dan praktis sehingga nyaman dipakai ke sekolah, kafe, atau acara santai.'
        ]
      },
      {
        id: 'ch-2',
        title: 'Bab 2: Rumah yang Bernapas Bersama Musim',
        estimatedMinutes: 4,
        paragraphs: [
          'Arsitektur Hanok menggabungkan dua sistem cerdas: lantai kayu terbuka bernama daecheongmaru yang sejuk saat musim panas, serta ruangan berlantai batu ondol yang tetap hangat di tengah salju musim dingin.'
        ]
      }
    ]
  },
  {
    id: 'kr-language-hangul-guide',
    title: 'Buku Panduan Aksara Hangul: Sejarah Ilmiah & Bahasa Korea Dasar',
    author: 'Hana Kim & Ruang Bahasa',
    category: 'Korean Language',
    contentType: 'Buku Panduan',
    koreanName: '한글 (Hangeul)',
    year: 2026,
    isbn: 'KR-LNG-004',
    publisher: 'SENA Lingua Press',
    language: 'Bahasa Indonesia',
    pages: 58,
    totalCopies: 9,
    availableCopies: 8,
    coverUrl: '/src/assets/images/korea_lifestyle_cafe_1797462310664.jpg',
    coverTone: 'ocean-breeze',
    accessibilityFeatures: ['Ramah Disleksia', 'Teks Besar', 'Struktur Bab Jelas', 'Ringkasan Suara'],
    synopsis:
      'Panduan ramah pemula memahami sejarah penciptaan aksara Hangul oleh Raja Sejong Agung, bentuk huruf yang meniru posisi lidah dan bibir, serta ungkapan sapaan harian yang berguna.',
    profileFacts: [
      { label: 'Nama Aksara', value: 'Hangeul (한글) / Hunminjeongeum' },
      { label: 'Tahun Penciptaan', value: '1443 (Diresmikan Tahun 1446)' },
      { label: 'Pencipta', value: 'Raja Sejong Agung & Akademi Jiphyeonjeon' },
      { label: 'Jumlah Huruf Dasar', value: '14 Konsonan Dasar & 10 Vokal Dasar' },
      { label: 'Hari Peringatan', value: 'Hari Hangul — Setiap 9 Oktober' },
    ],
    funFacts: [
      'Bentuk konsonan dasar Hangul (ㄱ, ㄴ, ㅁ, ㅅ, ㅇ) terinspirasi langsung dari bentuk alat ucap manusia seperti pangkal lidah, ujung lidah, bibir, gigi, dan tenggorokan.',
      'Vokal Hangul dibuat dari tiga unsur filosofis sederhana: titik bulat melambangkan langit, garis horizontal untuk bumi, dan garis vertikal untuk manusia.',
      'Banyak ahli linguistik dunia menyebut Hangul sebagai salah satu sistem tulisan paling logis karena pemula dapat belajar membaca bunyinya hanya dalam beberapa jam.',
    ],
    sources: [
      { label: 'National Hangeul Museum', url: 'https://www.hangeul.go.kr/lang/en/' },
      { label: 'King Sejong Institute Foundation', url: 'https://www.ksif.or.kr/' },
    ],
    featured: true,
    readCount: 289,
    createdAt: '2026-03-12T11:15:00.000Z',
    chapters: [
      {
        id: 'ch-1',
        title: 'Bab 1: Aksara Inklusif untuk Rakyat Biasa',
        estimatedMinutes: 4,
        paragraphs: [
          'Sebelum abad ke-15, masyarakat Korea harus mempelajari ribuan karakter Hanja yang sulit dan memakan waktu bertahun-tahun, sehingga hanya kalangan terbatas yang bisa membaca dan menulis.',
          'Pada tahun 1443, Raja Sejong Agung menciptakan sistem alfabet baru bernama Hunminjeongeum yang berarti "bunyi yang tepat untuk mengajari rakyat". Tujuannya sederhana namun revolusioner: agar setiap warga dari berbagai lapisan dapat membaca dan mengungkapkan isi pikirannya.'
        ]
      },
      {
        id: 'ch-2',
        title: 'Bab 2: Kosakata Hangul Praktis Sehari-hari',
        estimatedMinutes: 3,
        paragraphs: [
          'Beberapa sapaan dasar yang ramah untuk pemula antara lain: Annyeonghaseyo (안녕하세요 — Halo/Apa kabar), Gamsahamnida (감사합니다 — Terima kasih), dan Jal jinaesseoyo? (잘 지냈어요? — Apakah Anda baik-baik saja?).',
          'Setiap suku kata Hangul disusun dalam satu blok kotak yang rapi sehingga mata mudah mengenali pola hurufnya.'
        ]
      }
    ]
  },
  {
    id: 'kr-history-joseon-seoul',
    title: 'Ensiklopedia Ringkas Sejarah Korea: Tiga Kerajaan hingga Seoul Modern',
    author: 'Prof. Darmawan & Arsip Asia',
    category: 'History',
    contentType: 'Ensiklopedia',
    koreanName: '한국의 역사 (Hanguk-ui Yeoksa)',
    year: 2025,
    isbn: 'KR-HIS-005',
    publisher: 'SENA Archive Press',
    language: 'Bahasa Indonesia',
    pages: 96,
    totalCopies: 5,
    availableCopies: 5,
    coverUrl: '/src/assets/images/korea_hanok_heritage_1797462309490.jpg',
    coverTone: 'navy-sky',
    accessibilityFeatures: ['Struktur Bab Jelas', 'Teks Besar'],
    synopsis:
      'Ringkasan linimasa sejarah Semenanjung Korea yang mudah diikuti—mulai dari era Gojoseon, kejayaan Tiga Kerajaan (Goguryeo, Baekje, Silla), Dinasti Goryeo, Dinasti Joseon, hingga Keajaiban Sungai Han.',
    profileFacts: [
      { label: 'Era Tiga Kerajaan', value: 'Goguryeo, Baekje, & Silla (57 SM – 668 M)' },
      { label: 'Asal Nama "Korea"', value: 'Dinasti Goryeo (고려, 918 – 1392)' },
      { label: 'Dinasti Joseon', value: '1392 – 1897 (Ibu Kota: Hanyang / Seoul)' },
      { label: 'Penemuan Bersejarah', value: 'Jikji (Buku Cetak Logam Tertua, 1377)' },
      { label: 'Transformasi Modern', value: 'Miracle on the Han River (Abad ke-20)' },
    ],
    funFacts: [
      'Nama internasional "Korea" berasal dari Dinasti Goryeo yang dikenal oleh para pedagang Jalur Sutra di Eropa dan Timur Tengah pada abad pertengahan.',
      'Pada tahun 1377, Korea telah mencetak buku menggunakan huruf logam bergerak bernama Jikji—lebih dari 70 tahun sebelum mesin cetak Gutenberg di Eropa.',
      'Istana Gyeongbokgung di pusat kota Seoul masih mempertahankan gerbang utama Gwanghwamun yang langsung menghadap jalan raya modern kota.',
    ],
    sources: [
      { label: 'National Museum of Korea — History Collection', url: 'https://www.museum.go.kr/site/eng/home' },
      { label: 'UNESCO Memory of the World — Jikji', url: 'https://www.unesco.org/en/memory-world' },
    ],
    featured: false,
    readCount: 174,
    createdAt: '2026-03-09T09:30:00.000Z',
    chapters: [
      {
        id: 'ch-1',
        title: 'Bab 1: Warisan Ilmu dan Seni Dinasti Goryeo dan Joseon',
        estimatedMinutes: 5,
        paragraphs: [
          'Dinasti Goryeo mewariskan keramik celadon berwarna biru kehijauan lembut serta tradisi percetakan kayu dan logam yang sangat maju. Pada masa inilah berbagai karya sastra dan catatan sejarah disusun rapi.',
          'Berikutnya, Dinasti Joseon menetapkan Seoul (dulu bernama Hanyang) sebagai ibu kota pada tahun 1394. Tata kota dirancang mengikuti kontur gunung dan sungai, lengkap dengan lima istana agung yang masih dapat dikunjungi hingga hari ini.'
        ]
      }
    ]
  },
  {
    id: 'kr-tourism-seoul-busan-jeju',
    title: 'Buku Panduan Wisata Ramah & Aksesibel: Seoul, Busan, Pulau Jeju',
    author: 'Raka Pratama & Travel Desk',
    category: 'Tourism',
    contentType: 'Buku Panduan',
    koreanName: '한국 여행 가이드 (Panduan Wisata Korea)',
    year: 2026,
    isbn: 'KR-TRV-006',
    publisher: 'SENA Travel Library',
    language: 'Bahasa Indonesia',
    pages: 72,
    totalCopies: 6,
    availableCopies: 6,
    coverUrl: '/src/assets/images/hero_korea_sena_1797462310211.jpg',
    coverTone: 'sky-ice',
    accessibilityFeatures: ['Ramah Disleksia', 'Teks Besar', 'Struktur Bab Jelas', 'Ringkasan Suara'],
    synopsis:
      'Mengenal destinasi paling ramah pejalan kaki dan aksesibel di Korea Selatan: mulai dari Sungai Cheonggyecheon dan Namsan Tower di Seoul, pantai warna-warni di Busan, hingga jalur alam Pulau Jeju.',
    profileFacts: [
      { label: 'Ibu Kota', value: 'Seoul (서울) — Perpaduan Istana & Kota Cerdas' },
      { label: 'Kota Pelabuhan', value: 'Busan (부산) — Pantai Haeundae & Gamcheon' },
      { label: 'Pulau Alam', value: 'Jeju (제주도) — Gunung Hallasan & Olle Trail' },
      { label: 'Transportasi Umum', value: 'Kartu T-Money, Kereta Cepat KTX, & Subway Aksesibel' },
      { label: 'Musim Favorit', value: 'Semi (Apr–Mei) & Gugur (Sep–Nov)' },
    ],
    funFacts: [
      'Hampir seluruh stasiun kereta bawah tanah di Seoul memiliki lift, jalur pemandu tunanetra, layar pengumuman multi-bahasa, serta pintu pengaman peron di setiap stasiun.',
      'Di pusat kota Seoul mengalir Sungai Cheonggyecheon sepanjang hampir 11 km yang dulunya tertutup jalan layang, lalu dipulihkan menjadi taman sungai yang sejuk.',
      'Pulau Jeju memiliki jalur jalan kaki bernama Jeju Olle Trail yang ramah keluarga, lengkap dengan petunjuk arah pita biru dan oranye yang jelas.',
    ],
    sources: [
      { label: 'Visit Korea — Accessible Travel & Destinations', url: 'https://english.visitkorea.or.kr/' },
      { label: 'Visit Seoul Official Guide', url: 'https://english.visitseoul.net/' },
    ],
    featured: true,
    readCount: 231,
    createdAt: '2026-03-07T14:00:00.000Z',
    chapters: [
      {
        id: 'ch-1',
        title: 'Bab 1: Menjelajah Seoul dengan Transportasi Ramah Pengguna',
        estimatedMinutes: 4,
        paragraphs: [
          'Berkeliling Korea Selatan terasa mudah bahkan bagi pelancong pemula. Papan petunjuk stasiun menggunakan kode warna dan nomor stasiun, sehingga siapa pun dapat membaca rute tanpa harus menghafal huruf Hangul terlebih dahulu.',
          'Salah satu sudut wajib di Seoul adalah Starfield Library di COEX maupun taman baca terbuka di depan Balai Kota Seoul saat musim semi dan gugur.'
        ]
      }
    ]
  },
  {
    id: 'kr-lifestyle-cafe-ppalli',
    title: 'Gaya Hidup Korea Modern: Budaya Kafe, Perpustakaan Kota, & Harmoni',
    author: 'Yuna Park & Sena Editorial',
    category: 'Lifestyle',
    contentType: 'Buku Digital',
    koreanName: '한국의 라이프스타일 (Korean Lifestyle)',
    year: 2026,
    isbn: 'KR-LIF-007',
    publisher: 'SENA Culture Press',
    language: 'Bahasa Indonesia',
    pages: 48,
    totalCopies: 7,
    availableCopies: 7,
    coverUrl: '/src/assets/images/korea_lifestyle_cafe_1797462310664.jpg',
    coverTone: 'ocean-breeze',
    accessibilityFeatures: ['Ramah Disleksia', 'Teks Besar', 'Ringkasan Suara'],
    synopsis:
      'Mengintip keseharian masyarakat Korea Selatan masa kini—dari menjamurnya kafe tematik dan ruang belajar tenang, tren perawatan diri, hingga gerakan "Sobak" yang menghargai ketenangan hidup.',
    profileFacts: [
      { label: 'Budaya Hangat', value: 'Kafe Komunitas & Study Cafe (스터디카페)' },
      { label: 'Etos Kerja Cepat', value: 'Ppalli-ppalli (빨리빨리 — Serba Cepat & Efisien)' },
      { label: 'Keseimbangan Baru', value: 'Sohwakhaeng (소확행 — Kebahagiaan Kecil Harian)' },
      { label: 'Minuman Populer', value: 'Iced Americano, Matcha Cream, & Teh Omija' },
      { label: 'Fasilitas Publik', value: 'Taman Sungai Han & Perpustakaan Terbuka' },
    ],
    funFacts: [
      'Di Korea Selatan terdapat istilah "Eoljuka" (얼죽아), singkatan lucu untuk orang yang tetap memilih minum es kopi meskipun suhu musim dingin sedang bersalju.',
      'Banyak taman kota di sepanjang Sungai Han menyediakan tempat penyewaan tikar piknik ramah lingkungan dan sudut baca umum di udara terbuka.',
      'Masyarakat Korea sangat menyukai konsep "Sohwakhaeng"—menemukan kebahagiaan sederhana lewat secangkir kopi hangat, jalan sore, atau membaca satu bab buku sebelum tidur.',
    ],
    sources: [
      { label: 'Korea.net — Contemporary Korean Lifestyle', url: 'https://www.korea.net/AboutKorea/Korean-Life' },
    ],
    featured: false,
    readCount: 196,
    createdAt: '2026-03-04T12:15:00.000Z',
    chapters: [
      {
        id: 'ch-1',
        title: 'Bab 1: Dari Kecepatan Kota ke Kebahagiaan Kecil',
        estimatedMinutes: 4,
        paragraphs: [
          'Seoul memang dikenal sebagai kota berkecepatan tinggi dengan internet super cepat dan layanan pengiriman 24 jam. Namun di sela kesibukan itu, warga Korea menciptakan ruang-ruang tenang untuk bernapas sejenak.',
          'Kafe di sudut perumahan sering berfungsi sebagai ruang baca sekaligus tempat berkarya bagi mahasiswa, pekerja jarak jauh, dan komunitas hobi.'
        ]
      }
    ]
  },
  {
    id: 'kr-interesting-facts-101',
    title: 'Kompendium Fakta Unik & Kebiasaan Sehari-hari Korea Selatan',
    author: 'Tim Riset Fakta SENA',
    category: 'Interesting Facts',
    contentType: 'Ensiklopedia',
    koreanName: '한국의 흥미로운 사실 (Fakta Menarik Korea)',
    year: 2026,
    isbn: 'KR-FAC-008',
    publisher: 'SENA Reference Press',
    language: 'Bahasa Indonesia',
    pages: 44,
    totalCopies: 10,
    availableCopies: 10,
    coverUrl: '/src/assets/images/korea_kpop_culture_1797462308980.jpg',
    coverTone: 'cobalt-cloud',
    accessibilityFeatures: ['Ramah Disleksia', 'Teks Besar', 'Struktur Bab Jelas', 'Ringkasan Suara'],
    synopsis:
      'Buku referensi ringkas berisi fakta unik, seru, dan mengejutkan seputar Korea Selatan—mulai dari cara menghitung umur tradisional, arti nama marga populer, Wi-Fi di bawah tanah, hingga tradisi memberi hadiah di hari spesial.',
    profileFacts: [
      { label: 'Jenis Koleksi', value: 'Ensiklopedia & Trivia Terkurasi' },
      { label: 'Jumlah Fakta Utama', value: '15+ Fakta Unik Terverifikasi' },
      { label: 'Topik Populer', value: 'Umur Korea, Marga Kim/Lee/Park, & Inovasi Kota' },
      { label: 'Bahasa Sapaan', value: 'Hangul & Romanisasi Mudah Dibaca' },
      { label: 'Cocok Untuk', value: 'Semua Usia & Pembaca Pemula' },
    ],
    funFacts: [
      'Di masa lalu, perhitungan usia tradisional Korea membuat bayi langsung dianggap berumur 1 tahun saat lahir; namun sejak Juni 2023 Korea resmi memakai sistem usia internasional untuk dokumen sipil.',
      'Lebih dari 44% penduduk Korea Selatan memiliki salah satu dari tiga marga terpopuler: Kim (김), Lee (이), atau Park (박).',
      'Saat pindah rumah baru di Korea, sahabat dan keluarga sering membawa tisu gulung atau deterjen sebagai hadiah simbolis agar rezeki dan urusan pemilik rumah mengalir lancar dan berlimpah.',
      'Tinta merah biasanya dihindari untuk menulis nama orang yang masih hidup dalam budaya tradisional Korea karena secara historis dikaitkan dengan catatan leluhur.',
      'Kereta bawah tanah di Seoul dilengkapi kursi penghangat otomatis saat musim dingin dan sistem pendingin di musim panas.',
    ],
    sources: [
      { label: 'Korea.net — Facts about Korea', url: 'https://www.korea.net/AboutKorea/Korea-at-a-Glance/Facts-about-Korea' },
      { label: 'Statistics Korea (KOSTAT)', url: 'https://kostat.go.kr/ansk/' },
    ],
    featured: true,
    readCount: 315,
    createdAt: '2026-03-02T08:30:00.000Z',
    chapters: [
      {
        id: 'ch-1',
        title: 'Bab 1: Fakta Unik Sehari-hari di Korea Selatan',
        estimatedMinutes: 3,
        paragraphs: [
          'Tahukah kamu bahwa angka 4 sering diganti dengan huruf "F" di beberapa tombol lift gedung tua di Korea? Hal ini karena pelafalan angka empat (sa) mirip dengan kata kematian dalam akar kata Sino-Korea.',
          'Fakta menarik lainnya: di Korea Selatan hampir semua tempat umum seperti kafe, stasiun kereta, hingga taman kota menyediakan akses Wi-Fi berkecepatan tinggi, dan sebagian besar restoran menyediakan air minum gratis di setiap meja.',
          'Selain itu, tradisi menghormati orang yang lebih tua terlihat dari penggunaan dua tangan saat menerima atau menyerahkan barang—sebuah kebiasaan sederhana yang membuat interaksi sosial terasa hangat.'
        ]
      }
    ]
  },
  {
    id: 'kr-kpop-variety-ost',
    title: 'Sinema, K-Drama & Harmoni OST Layar Kaca Korea',
    author: 'Clara Wijaya',
    category: 'K-Pop dan Entertainment',
    contentType: 'Buku Digital',
    koreanName: '한국 드라마와 예능 (K-Drama & Variety)',
    year: 2025,
    isbn: 'KR-ENT-009',
    publisher: 'SENA Media Library',
    language: 'Bahasa Indonesia',
    pages: 46,
    totalCopies: 5,
    availableCopies: 5,
    coverUrl: '/src/assets/images/korea_kpop_culture_1797462308980.jpg',
    coverTone: 'navy-sky',
    accessibilityFeatures: ['Teks Besar', 'Struktur Bab Jelas'],
    synopsis:
      'Mengapa drama Korea dan variety show seperti acara memasak pedesaan maupun permainan tim begitu dicintai dunia? Simak profil produksi, peran lagu tema (OST), dan nilai keluarga di dalamnya.',
    profileFacts: [
      { label: 'Format Populer', value: 'Miniseri 12–16 Episode & Variety Mingguan' },
      { label: 'Kekuatan Cerita', value: 'Healing Drama, Slice of Life, & Sejarah (Sageuk)' },
      { label: 'Ciri Visual', value: 'Subtitle Kreatif & Efek Grafis Lucu di Variety Show' },
      { label: 'Peran Musik', value: 'OST Khusus yang Diciptakan per Adegan' },
    ],
    funFacts: [
      'Variety show Korea mempelopori gaya teks komentar jenaka di layar (jamak disebut caption editing) yang memperjelas emosi dan membuat penonton ikut tertawa.',
      'Banyak lokasi syuting K-Drama di kota kecil berubah menjadi taman wisata ramah keluarga yang membantu ekonomi warga setempat.',
    ],
    sources: [
      { label: 'Korean Film Council (KOFIC)', url: 'https://www.koreanfilm.or.kr/' },
    ],
    featured: false,
    readCount: 162,
    createdAt: '2026-02-25T10:00:00.000Z',
    chapters: [
      {
        id: 'ch-1',
        title: 'Bab 1: Cerita Ringan yang Dekat dengan Keseharian',
        estimatedMinutes: 3,
        paragraphs: [
          'Daya tarik utama K-Drama modern terletak pada kemampuannya mengangkat kisah orang biasa—pemilik kedai kecil, pustakawan desa, atau pekerja kantoran—dengan sinematografi yang lembut dan penuh empati.',
          'Dipadukan dengan lagu tema (OST) yang menyentuh, cerita tersebut kerap memberi rasa hangat dan semangat baru bagi penontonnya.'
        ]
      }
    ]
  },
  {
    id: 'kr-food-street-snacks',
    title: 'Katalog Jajanan Kaki Lima Korea: Bungeoppang, Hotteok, dan Bingsu',
    author: 'Nadia Putri',
    category: 'Korean Food',
    contentType: 'Buku Panduan',
    koreanName: '길거리 음식 (Street Food Korea)',
    year: 2026,
    isbn: 'KR-FOOD-010',
    publisher: 'SENA Culinary Library',
    language: 'Bahasa Indonesia',
    pages: 42,
    totalCopies: 6,
    availableCopies: 6,
    coverUrl: '/src/assets/images/korea_food_banchan_1797462310253.jpg',
    coverTone: 'sky-ice',
    accessibilityFeatures: ['Ramah Disleksia', 'Teks Besar', 'Ringkasan Suara'],
    synopsis:
      'Buku panduan kuliner musiman Korea Selatan yang paling dinantikan: kue ikan manis Bungeoppang saat musim dingin, pancake kayu manis Hotteok, serta es serut lembut Bingsu saat musim panas.',
    profileFacts: [
      { label: 'Kudapan Musim Dingin', value: 'Bungeoppang (붕어빵) & Hotteok (호떡)' },
      { label: 'Kudapan Musim Panas', value: 'Patbingsu (팥빙수 — Es Serut Kacang Merah)' },
      { label: 'Harga Umum', value: 'Ramah Kantong Pelajar (Pojangmacha)' },
      { label: 'Fakta Rasa', value: 'Perpaduan Manis Hangat & Tekstur Renyah' },
    ],
    funFacts: [
      'Di Korea Selatan ada perdebatan ringan yang sangat terkenal: apakah kamu tim yang makan Bungeoppang dari bagian kepala lebih dulu atau dari ekornya lebih dulu?',
      'Patbingsu awalnya hanyalah es serut sederhana dengan kacang merah manis pada masa Dinasti Joseon, lalu berkembang menjadi dessert es susu lembut aneka buah.',
    ],
    sources: [
      { label: 'Visit Korea — Korean Street Food Guide', url: 'https://english.visitkorea.or.kr/' },
    ],
    featured: false,
    readCount: 188,
    createdAt: '2026-02-20T15:00:00.000Z',
    chapters: [
      {
        id: 'ch-1',
        title: 'Bab 1: Kudapan Hangat di Tengah Angin Musim Dingin',
        estimatedMinutes: 3,
        paragraphs: [
          'Ketika udara dingin mulai menyapa di bulan November, gerobak kecil penjual Bungeoppang bermunculan di dekat pintu keluar stasiun kereta. Kue berbentuk ikan berisi pasta kacang merah manis atau krim custard ini langsung menghangatkan tangan maupun hati.',
          'Sementara di musim panas, kafe-kafe menyajikan Bingsu dengan serutan es susu sehalus salju yang ditaburi buah mangga, stroberi, atau bubuk kacang kedelai panggang injeolmi.'
        ]
      }
    ]
  }
];
