import { KPopGroupProfile } from '../src/types/library.ts';

export const KPOP_GROUPS: KPopGroupProfile[] = [
  {
    id: 'kpop-bts',
    name: 'BTS',
    koreanName: '방탄소년단 (Bangtan Sonyeondan)',
    debutYear: 2013,
    debutDate: '13 Juni 2013',
    agency: 'BIGHIT MUSIC (HYBE)',
    memberCount: '7 Anggota (RM, Jin, SUGA, j-hope, Jimin, V, Jung Kook)',
    fandomName: 'ARMY',
    tagline: 'Ikon musik global yang memperkenalkan pesan cinta diri, literasi budaya, dan lirik puitis ke panggung dunia.',
    summary:
      'BTS (Bangtan Sonyeondan) adalah grup vokal dan rap asal Seoul yang debut pada 2013 di bawah BIGHIT MUSIC. Dikenal karena keterlibatan aktif para anggotanya dalam menulis lirik dan memproduksi musik, BTS memadukan hip-hop, R&B, pop, hingga instrumen tradisional Korea sambil menyuarakan tema masa muda, kesehatan mental, dan mencintai diri sendiri.',
    imageUrl: '/src/assets/images/kpop_bts_illustration_1797476971975.jpg',
    accentGradient: 'from-[#102A43] via-[#1E4E79] to-[#0284C7]',
    profileFacts: [
      { label: 'Nama Grup', value: 'BTS · 방탄소년단 (Bangtan Sonyeondan)' },
      { label: 'Tanggal Debut', value: '13 Juni 2013 (Single "No More Dream")' },
      { label: 'Agensi', value: 'BIGHIT MUSIC (Bagian dari HYBE)' },
      { label: 'Formasi Anggota', value: '7 Anggota: RM, Jin, SUGA, j-hope, Jimin, V, Jung Kook' },
      { label: 'Nama Fandom', value: 'ARMY (Adorable Representative M.C. for Youth)' },
      { label: 'Gaya Musik', value: 'Hip-Hop, Pop, R&B, EDM, Rock Ballad' },
    ],
    funFacts: [
      'Banyak album BTS terinspirasi langsung dari karya sastra dan psikologi klasik, seperti "Demian" karya Hermann Hesse pada era "Wings" serta teori Carl Jung pada seri "Map of the Soul".',
      'Lagu "Idol" (2018) memasukkan bunyi instrumen tradisional Korea seperti janggu, kkwaenggwari, dan gakgung serta seruan khas pansori.',
      'Pada 2021, BTS diundang berbicara di Sidang Umum PBB sebagai Utusan Khusus Presiden untuk Generasi Masa Depan dan Kebudayaan.',
      'Komunitas penggemar ARMY dikenal sering menggalang donasi literasi, pelestarian lingkungan, dan kegiatan sosial di berbagai negara termasuk Indonesia.',
    ],
    careerJourney: [
      {
        year: '2013',
        title: 'Debut dengan Single Album "2 Cool 4 Skool"',
        description:
          'Memperkenalkan suara hip-hop bertema kritik sosial remaja dan meraih penghargaan Pendatang Baru Terbaik di beberapa ajang musik Korea.',
      },
      {
        year: '2015–2016',
        title: 'Era "The Most Beautiful Moment in Life" & "Wings"',
        description:
          'Meraih kemenangan acara musik mingguan pertama lewat "I Need U" serta memenangkan Daesang Album of the Year pertama dengan "Wings".',
      },
      {
        year: '2017–2019',
        title: 'Seri "Love Yourself" & Tur Stadion Dunia',
        description:
          'Menjadi artis Korea pertama yang memuncaki tangga album Billboard 200 dan menggelar tur stadion bertiket habis di Seoul, London, serta Amerika Serikat.',
      },
      {
        year: '2020–Sekarang',
        title: 'Fenomena "Dynamite", "Butter", & Babak Solo',
        description:
          'Mencapai peringkat #1 Billboard Hot 100 dengan "Dynamite", meraih 5 nominasi Grammy, lalu memperluas eksplorasi musik melalui proyek solo tiap anggota sambil bersiap menuju reuni penuh.',
      },
    ],
    discography: [
      {
        year: 2016,
        title: 'Wings',
        releaseType: 'Album Studio',
        highlightTrack: 'Blood Sweat & Tears',
        note: 'Menampilkan lagu solo masing-masing anggota dengan konsep artistik terinspirasi sastra.',
      },
      {
        year: 2018,
        title: 'Love Yourself: Tear',
        releaseType: 'Album Studio',
        highlightTrack: 'Fake Love',
        note: 'Album Korea pertama yang menempati peringkat #1 tangga album Billboard 200.',
      },
      {
        year: 2020,
        title: 'Map of the Soul: 7',
        releaseType: 'Album Studio',
        highlightTrack: 'ON / Black Swan',
        note: 'Merangkum tujuh tahun perjalanan karier melalui perpaduan orkestra, hip-hop, dan tari kontemporer.',
      },
      {
        year: 2022,
        title: 'Proof',
        releaseType: 'Album Antologi',
        highlightTrack: 'Yet To Come (The Most Beautiful Moment)',
        note: 'Koleksi tiga cakram yang mendokumentasikan sejarah musikal dan demo langka BTS.',
      },
    ],
    sources: [
      { label: 'BIGHIT MUSIC — Profil Resmi BTS', url: 'https://ibighit.com/bts/eng/' },
      { label: 'Korea.net — Portal Resmi Kebudayaan Korea Selatan', url: 'https://www.korea.net' },
      { label: 'Wikipedia — BTS Discography & History', url: 'https://en.wikipedia.org/wiki/BTS' },
    ],
    relatedBookIds: ['kr-kpop-profile-hallyu', 'kr-language-hangul-guide', 'kr-interesting-facts-101'],
  },
  {
    id: 'kpop-twice',
    name: 'TWICE',
    koreanName: '트와이스',
    debutYear: 2015,
    debutDate: '20 Oktober 2015',
    agency: 'JYP Entertainment',
    memberCount: '9 Anggota (Nayeon, Jeongyeon, Momo, Sana, Jihyo, Mina, Dahyun, Chaeyoung, Tzuyu)',
    fandomName: 'ONCE',
    tagline: 'Grup sembilan anggota pembawa energi ceria, koreografi ikonik, dan melodi pop yang menyatukan lintas generasi.',
    summary:
      'TWICE dibentuk melalui acara kompetisi "SIXTEEN" pada 2015 dan debut di bawah JYP Entertainment. Nama TWICE berarti grup yang menyentuh hati pendengar dua kali—sekali lewat telinga dan sekali lagi lewat mata. Dari era ceria "Cheer Up" hingga kedewasaan musikal "Feel Special", TWICE konsisten mencetak rekor penjualan album dan tur stadion global.',
    imageUrl: '/src/assets/images/kpop_twice_illustration_1797476971923.jpg',
    accentGradient: 'from-[#0369A1] via-[#0EA5E9] to-[#38BDF8]',
    profileFacts: [
      { label: 'Nama Grup', value: 'TWICE · 트와이스' },
      { label: 'Tanggal Debut', value: '20 Oktober 2015 ("Like OOH-AHH")' },
      { label: 'Agensi', value: 'JYP Entertainment' },
      { label: 'Formasi Anggota', value: '9 Anggota multinasional (Korea Selatan, Jepang, Taiwan)' },
      { label: 'Nama Fandom', value: 'ONCE (Jika kamu mencintai kami sekali, kami balas dua kali)' },
      { label: 'Gaya Musik', value: 'Color Pop, Dance-Pop, Synth-Pop, City Pop' },
    ],
    funFacts: [
      'TWICE memiliki keberagaman latar belakang anggota dari Korea Selatan (5 anggota), Jepang (3 anggota — unit MISAMO), dan Taiwan (1 anggota).',
      'Lagu "TT" dan "Cheer Up" pada 2016 mempopulerkan gerakan tangan sederhana yang langsung diikuti pelajar dan keluarga di seluruh Asia.',
      'Semua anggota telah memperbarui kontrak bersama JYP Entertainment pada 2022, mematahkan mitos "kutukan tujuh tahun" di industri K-Pop.',
      'Dahyun, Chaeyoung, Jihyo, Nayeon, dan anggota lainnya sering menulis lirik lagu B-side maupun lagu utama seperti "Celebrate" dan "Basics".',
    ],
    careerJourney: [
      {
        year: '2015',
        title: 'Terbentuk Lewat "SIXTEEN" & Debut "The Story Begins"',
        description:
          'Debut dengan "Like OOH-AHH" yang perlahan naik ke puncak tangga lagu berkat penampilan panggung penuh semangat.',
      },
      {
        year: '2016–2018',
        title: 'Gelombang Hit Beruntun: "Cheer Up", "TT", & "What is Love?"',
        description:
          'Meraih Song of the Year tiga tahun berturut-turut di MAMA dan dikenal luas sebagai "Nation’s Girl Group".',
      },
      {
        year: '2019–2021',
        title: 'Evolusi Musikal lewat "Fancy" & "Feel Special"',
        description:
          'Menghadirkan nuansa synth-pop elegan dan pesan dukungan emosional serta merilis single berbahasa Inggris pertama "The Feels".',
      },
      {
        year: '2022–Sekarang',
        title: 'Tur Stadion Global & Debut Solo/Sub-unit MISAMO',
        description:
          'Menjadi girl group K-Pop pertama yang menggelar konser stadion solo di SoFi Stadium dan Nissan Stadium serta meluncurkan karya solo Nayeon, Jihyo, dan Tzuyu.',
      },
    ],
    discography: [
      {
        year: 2016,
        title: 'PAGE TWO',
        releaseType: 'Mini Album (EP)',
        highlightTrack: 'Cheer Up',
        note: 'Mengukuhkan identitas musik "Color Pop" yang ceria dan penuh energi positif.',
      },
      {
        year: 2019,
        title: 'Feel Special',
        releaseType: 'Mini Album (EP)',
        highlightTrack: 'Feel Special',
        note: 'Ditulis sebagai bentuk penguatan antaranggota dan kepada penggemar ONCE.',
      },
      {
        year: 2021,
        title: 'Formula of Love: O+T=<3',
        releaseType: 'Album Studio',
        highlightTrack: 'Scientist',
        note: 'Memuat lagu unit pertama dan berbagai genre dari disco hingga R&B.',
      },
      {
        year: 2024,
        title: 'With YOU-th',
        releaseType: 'Mini Album (EP)',
        highlightTrack: 'ONE SPARK',
        note: 'Memuncaki Billboard 200 dengan tema persahabatan panjang sembilan anggota.',
      },
    ],
    sources: [
      { label: 'JYP Entertainment — Situs Resmi TWICE', url: 'https://twice.jype.com' },
      { label: 'Wikipedia — TWICE Profile & Discography', url: 'https://en.wikipedia.org/wiki/Twice' },
      { label: 'Korea.net — K-Pop Global Wave', url: 'https://www.korea.net' },
    ],
    relatedBookIds: ['kr-kpop-profile-hallyu', 'kr-lifestyle-cafe-ppalli', 'kr-tourism-seoul-busan-jeju'],
  },
  {
    id: 'kpop-straykids',
    name: 'Stray Kids',
    koreanName: '스트레이 키즈',
    debutYear: 2018,
    debutDate: '25 Maret 2018',
    agency: 'JYP Entertainment',
    memberCount: '8 Anggota (Bang Chan, Lee Know, Changbin, Hyunjin, HAN, Felix, Seungmin, I.N)',
    fandomName: 'STAY',
    tagline: 'Grup self-producing dengan karakter musik energik, eksperimen suara unik, dan pesan keberanian menemukan jati diri.',
    summary:
      'Stray Kids debut pada Maret 2018 di bawah JYP Entertainment dengan ciri khas utama sebagai grup yang memproduksi musiknya sendiri. Tim produser internal mereka, 3RACHA (Bang Chan, Changbin, dan HAN), merancang hampir seluruh komposisi, aransemen, dan lirik lagu dengan gaya vokal dinamis serta produksi panggung berskala festival.',
    imageUrl: '/src/assets/images/kpop_straykids_illustration_1797476972954.jpg',
    accentGradient: 'from-[#0F172A] via-[#102A43] to-[#0369A1]',
    profileFacts: [
      { label: 'Nama Grup', value: 'Stray Kids · 스트레이 키즈 (SKZ)' },
      { label: 'Tanggal Debut', value: '25 Maret 2018 ("District 9")' },
      { label: 'Agensi', value: 'JYP Entertainment' },
      { label: 'Formasi Anggota', value: '8 Anggota: Bang Chan, Lee Know, Changbin, Hyunjin, HAN, Felix, Seungmin, I.N' },
      { label: 'Tim Produksi Internal', value: '3RACHA (Bang Chan, Changbin, HAN)' },
      { label: 'Nama Fandom', value: 'STAY (Alasan Stray Kids tetap bertahan dan melangkah)' },
    ],
    funFacts: [
      'Stray Kids memiliki tiga unit internal kreatif: 3RACHA (penulis lagu & produser), DANCE RACHA (koreografi), dan VOCAL RACHA (vokal harmonis).',
      'Lagu "God’s Menu" (2020) memadukan metafora memasak hidangan Korea dengan efek suara perkusi dapur sehingga mudah dikenali dalam sekali dengar.',
      'Pada lagu "Thunderous" (2021), mereka memadukan bunyi alat musik tiup dan perkusi tradisional Korea dalam video musik berlatar arsitektur Hanok.',
      'Grup ini mencetak sejarah dengan beberapa album berturut-turut menempati posisi #1 debut di tangga album Billboard 200 Amerika Serikat.',
    ],
    careerJourney: [
      {
        year: '2017–2018',
        title: 'Program Survival & Debut "I am NOT"',
        description:
          'Bang Chan memilih sendiri rekan timnya sebelum debut resmi pada Maret 2018 dengan lagu ciptaan mandiri "District 9".',
      },
      {
        year: '2019–2020',
        title: 'Terobosan "MIROH" & Era "God’s Menu"',
        description:
          'Meraih kemenangan acara musik pertama lewat "MIROH" dan memperkenalkan identitas "Mala Taste Music" lewat album "GO LIVE".',
      },
      {
        year: '2021–2022',
        title: 'Juara "Kingdom" & #1 Billboard 200 Pertama ("ODDINARY")',
        description:
          'Menjuarai kompetisi panggung "Kingdom: Legendary War" dan mencapai peringkat pertama Billboard 200 dengan mini album "ODDINARY".',
      },
      {
        year: '2023–Sekarang',
        title: 'Headliner Festival Dunia & Tur Stadion "dominATE"',
        description:
          'Tampil sebagai penampil utama di Lollapalooza Paris, BST Hyde Park London, dan merilis seri album "ATE" serta tur stadion dunia.',
      },
    ],
    discography: [
      {
        year: 2020,
        title: 'GO LIVE (GO生)',
        releaseType: 'Album Studio',
        highlightTrack: 'God’s Menu',
        note: 'Album penuh pertama yang mengokohkan gaya produksi unik tim 3RACHA.',
      },
      {
        year: 2021,
        title: 'NOEASY',
        releaseType: 'Album Studio',
        highlightTrack: 'Thunderous',
        note: 'Permainan kata penuh humor antara "Noisy" dan "No Easy" dengan sentuhan budaya tradisional.',
      },
      {
        year: 2022,
        title: 'ODDINARY',
        releaseType: 'Mini Album (EP)',
        highlightTrack: 'MANIAC',
        note: 'Mengantarkan Stray Kids pertama kali ke peringkat #1 Billboard 200.',
      },
      {
        year: 2023,
        title: '★★★★★ (5-STAR)',
        releaseType: 'Album Studio',
        highlightTrack: 'S-Class',
        note: 'Mencetak rekor pre-order jutaan kopi dan kemenangan panggung internasional.',
      },
    ],
    sources: [
      { label: 'JYP Entertainment — Situs Resmi Stray Kids', url: 'https://straykids.jype.com' },
      { label: 'Wikipedia — Stray Kids Overview', url: 'https://en.wikipedia.org/wiki/Stray_Kids' },
      { label: 'Korea.net — Budaya Musik Kontemporer Korea', url: 'https://www.korea.net' },
    ],
    relatedBookIds: ['kr-kpop-profile-hallyu', 'kr-culture-hanbok-hanok', 'kr-interesting-facts-101'],
  },
  {
    id: 'kpop-seventeen',
    name: 'SEVENTEEN',
    koreanName: '세븐틴',
    debutYear: 2015,
    debutDate: '26 Mei 2015',
    agency: 'PLEDIS Entertainment (HYBE)',
    memberCount: '13 Anggota (S.Coups, Jeonghan, Joshua, Jun, Hoshi, Wonwoo, Woozi, THE 8, Mingyu, DK, Seungkwan, Vernon, Dino)',
    fandomName: 'CARAT',
    tagline: 'Grup 13 anggota yang dijuluki "Self-Producing Idols" dengan sinkronisasi koreografi luar biasa dan tiga unit kreatif.',
    summary:
      'SEVENTEEN debut pada Mei 2015 di bawah PLEDIS Entertainment dengan rumus unik: 13 anggota + 3 unit (Hip-Hop, Vocal, Performance) + 1 tim = 17. Sejak hari pertama, anggota seperti Woozi (komposisi musik), Hoshi & Dino (koreografi), serta tim lirik berperan langsung membentuk identitas musikal yang hangat, ceria, dan penuh daya tarik panggung.',
    imageUrl: '/src/assets/images/kpop_seventeen_illustration_1797476973050.jpg',
    accentGradient: 'from-[#0284C7] via-[#38BDF8] to-[#7DD3FC]',
    profileFacts: [
      { label: 'Nama Grup', value: 'SEVENTEEN · 세븐틴 (SVT)' },
      { label: 'Tanggal Debut', value: '26 Mei 2015 ("Adore U")' },
      { label: 'Agensi', value: 'PLEDIS Entertainment (HYBE)' },
      { label: 'Formasi Anggota', value: '13 Anggota dalam 3 Unit: Hip-Hop, Vocal, & Performance' },
      { label: 'Nama Fandom', value: 'CARAT (Penggemar yang membuat berlian SEVENTEEN bersinar)' },
      { label: 'Julukan Terkenal', value: 'Self-Producing Idols & Raja Sinkronisasi Tari' },
    ],
    funFacts: [
      'Meski bernama SEVENTEEN, jumlah anggotanya adalah 13 orang—angka 17 berasal dari 13 anggota + 3 sub-unit + 1 grup utuh.',
      'Acara ragam mandiri mereka, "Going Seventeen", sangat populer bahkan di kalangan non-penggemar karena konsep permainannya yang kreatif dan ramah tontonan.',
      'Lagu "Very Nice" (AJU NICE) terkenal dengan tradisi konser "Never Ending AJU NICE" di mana encore bisa diulang belasan kali bersama penonton.',
      'Pada 2024, UNESCO menunjuk SEVENTEEN sebagai Goodwill Ambassador for Youth pertama dari kalangan artis K-Pop.',
    ],
    careerJourney: [
      {
        year: '2015',
        title: 'Debut Mandiri "17 Carat"',
        description:
          'Memperkenalkan lagu "Adore U" yang dikomposisi Woozi dan dikoreografikan Hoshi dengan penuh keceriaan.',
      },
      {
        year: '2016–2018',
        title: 'Era "Very Nice" & "Don’t Wanna Cry"',
        description:
          'Mencuri perhatian lewat presisi formasi 13 penari yang tampak seperti satu kesatuan gerak harmonis.',
      },
      {
        year: '2019–2022',
        title: 'Album Jutaan Kopi ("An Ode" & "Face the Sun")',
        description:
          'Menembus status million-seller lewat beberapa rilisan berturut-turut dan menggelar tur dunia "Be The Sun".',
      },
      {
        year: '2023–Sekarang',
        title: 'Rekor "FML", Festival Glastonbury, & Duta Pemuda UNESCO',
        description:
          'Menjadi grup K-Pop pertama yang tampil di panggung utama Pyramid Stage Glastonbury serta aktif mengampanyekan solidaritas pemuda bersama UNESCO.',
      },
    ],
    discography: [
      {
        year: 2016,
        title: 'Love & Letter (Repackage)',
        releaseType: 'Album Studio',
        highlightTrack: 'VERY NICE (아주 NICE)',
        note: 'Lagu perayaan penuh energi yang menjadi lagu penutup wajib di setiap konser.',
      },
      {
        year: 2017,
        title: 'Al1',
        releaseType: 'Mini Album (EP)',
        highlightTrack: 'Don’t Wanna Cry',
        note: 'Menampilkan koreografi artistik bertema kehilangan dengan formasi bertingkat.',
      },
      {
        year: 2022,
        title: 'Face the Sun',
        releaseType: 'Album Studio',
        highlightTrack: 'HOT',
        note: 'Simbol keberanian mengejar mimpi paling terang bersama seluruh anggota.',
      },
      {
        year: 2023,
        title: 'FML',
        releaseType: 'Mini Album (EP)',
        highlightTrack: 'Super (손오공)',
        note: 'Memadukan energi orkestra dan koreografi masif beranggotakan ratusan penari latar.',
      },
    ],
    sources: [
      { label: 'PLEDIS Entertainment — Profil SEVENTEEN', url: 'https://www.pledis.co.kr/html/artist/seventeen' },
      { label: 'UNESCO — SEVENTEEN Youth Goodwill Ambassador', url: 'https://www.unesco.org' },
      { label: 'Wikipedia — SEVENTEEN (South Korean band)', url: 'https://en.wikipedia.org/wiki/Seventeen_(South_Korean_band)' },
    ],
    relatedBookIds: ['kr-kpop-profile-hallyu', 'kr-kpop-variety-ost', 'kr-interesting-facts-101'],
  },
  {
    id: 'kpop-blackpink',
    name: 'BLACKPINK',
    koreanName: '블랙핑크',
    debutYear: 2016,
    debutDate: '8 Agustus 2016',
    agency: 'YG Entertainment',
    memberCount: '4 Anggota (Jisoo, Jennie, Rosé, Lisa)',
    fandomName: 'BLINK',
    tagline: 'Kuartet penuh karisma yang memadukan estetika panggung berani, pop modern, dan rekor festival musik dunia.',
    summary:
      'BLACKPINK debut pada Agustus 2016 di bawah YG Entertainment dengan dua single langsung ("Whistle" dan "Boombayah"). Nama BLACKPINK melambangkan dua sisi pesona—ketegasan dan keceriaan—yang tercermin dalam musik hip-hop pop penuh energi, visual artistik, dan kekuatan empat anggota dengan karakter vokal serta rap yang khas.',
    imageUrl: '/src/assets/images/kpop_blackpink_illustration_1797476973103.jpg',
    accentGradient: 'from-[#102A43] via-[#1B3B5F] to-[#0284C7]',
    profileFacts: [
      { label: 'Nama Grup', value: 'BLACKPINK · 블랙핑크' },
      { label: 'Tanggal Debut', value: '8 Agustus 2016 ("Whistle" & "Boombayah")' },
      { label: 'Agensi', value: 'YG Entertainment' },
      { label: 'Formasi Anggota', value: '4 Anggota: Jisoo, Jennie, Rosé, Lisa' },
      { label: 'Nama Fandom', value: 'BLINK (Gabungan "Black" dan "Pink")' },
      { label: 'Gaya Musik', value: 'EDM-Pop, Hip-Hop, Trap, Ballad Pop' },
    ],
    funFacts: [
      'BLACKPINK menjadi grup K-Pop pertama yang tampil sebagai penampil utama (headliner) di Festival Coachella pada 2023 setelah debut di festival tersebut pada 2019.',
      'Pada video musik "How You Like That" (2020), keempat anggota mengenakan busana terinspirasi Hanbok modern sehingga memicu lonjakan minat global terhadap pakaian tradisional Korea.',
      'Mereka tidak memiliki satu pemimpin resmi karena keempat anggota saling berbagi tanggung jawab melalui persahabatan erat sejak masa trainee.',
      'Lagu "Pink Venom" (2022) dibuka dengan alunan alat musik petik tradisional Korea bernama geomungo.',
    ],
    careerJourney: [
      {
        year: '2016',
        title: 'Debut Ganda "Square One"',
        description:
          'Mencetak rekor "Perfect All-Kill" di tangga lagu Korea lewat single debut "Whistle" dalam waktu singkat.',
      },
      {
        year: '2018–2019',
        title: 'Ledakan Global "DDU-DU DDU-DU" & Debut Coachella',
        description:
          'Menjadi girl group Korea pertama di panggung Coachella dan menggelar tur arena lintas benua "In Your Area".',
      },
      {
        year: '2020–2021',
        title: 'Rilis "THE ALBUM" & Era Solo Anggota',
        description:
          'Album studio penuh pertama menembus peringkat #2 Billboard 200 diikuti proyek solo sukses dari Rosé dan Lisa setelah Jennie sebelumnya.',
      },
      {
        year: '2022–Sekarang',
        title: '"BORN PINK", Tur Dunia Masif, & Proyek Individu',
        description:
          'Menembus posisi #1 Billboard 200 lewat "BORN PINK", menggelar tur dunia berpenonton terbanyak untuk grup wanita Asia, dan berkarya di musik maupun seni peran.',
      },
    ],
    discography: [
      {
        year: 2018,
        title: 'Square Up',
        releaseType: 'Mini Album (EP)',
        highlightTrack: 'DDU-DU DDU-DU',
        note: 'Menjadi titik balik popularitas internasional BLACKPINK di Amerika dan Eropa.',
      },
      {
        year: 2020,
        title: 'THE ALBUM',
        releaseType: 'Album Studio',
        highlightTrack: 'How You Like That / Lovesick Girls',
        note: 'Menghadirkan kolaborasi musik lintas budaya dan Hanbok modern di atas panggung.',
      },
      {
        year: 2022,
        title: 'BORN PINK',
        releaseType: 'Album Studio',
        highlightTrack: 'Pink Venom / Shut Down',
        note: 'Memadukan geomungo tradisional Korea dengan musik klasik Paganini dalam balutan hip-hop.',
      },
    ],
    sources: [
      { label: 'YG Entertainment — Profil Resmi BLACKPINK', url: 'https://www.ygfamily.com' },
      { label: 'Wikipedia — BLACKPINK History & Achievements', url: 'https://en.wikipedia.org/wiki/Blackpink' },
      { label: 'Korea.net — Modern Hanbok & K-Pop Culture', url: 'https://www.korea.net' },
    ],
    relatedBookIds: ['kr-kpop-profile-hallyu', 'kr-culture-hanbok-hanok', 'kr-tourism-seoul-busan-jeju'],
  },
  {
    id: 'kpop-newjeans',
    name: 'NewJeans',
    koreanName: '뉴진스',
    debutYear: 2022,
    debutDate: '22 Juli 2022',
    agency: 'ADOR (HYBE)',
    memberCount: '5 Anggota (Minji, Hanni, Danielle, Haerin, Hyein)',
    fandomName: 'Bunnies (Tokki / 토끼)',
    tagline: 'Grup lima anggota yang membawa nuansa R&B 90-an/Y2K segar, melodi santai yang mudah didengar, dan estetika retro ceria.',
    summary:
      'NewJeans mencuri perhatian dunia saat merilis video musik "Attention" tanpa teaser terlebih dahulu pada Juli 2022. Nama NewJeans mengandung makna ganda: musik pop layaknya celana jeans baru yang nyaman dipakai setiap hari, sekaligus permainan kata dari "New Genes" sebagai generasi baru musik pop Korea yang ramah telinga berbagai usia.',
    imageUrl: '/src/assets/images/kpop_newjeans_illustration_1797476971793.jpg',
    accentGradient: 'from-[#0EA5E9] via-[#38BDF8] to-[#BAE6FD]',
    profileFacts: [
      { label: 'Nama Grup', value: 'NewJeans · 뉴진스' },
      { label: 'Tanggal Debut', value: '22 Juli 2022 (Kejutan MV "Attention")' },
      { label: 'Agensi', value: 'ADOR (HYBE)' },
      { label: 'Formasi Anggota', value: '5 Anggota: Minji, Hanni, Danielle, Haerin, Hyein' },
      { label: 'Nama Fandom', value: 'Bunnies (토끼 / Tokki)' },
      { label: 'Gaya Musik', value: 'R&B 90s/2000s, UK Garage, Jersey Club, Pop' },
    ],
    funFacts: [
      'Berbeda dari tradisi teaser panjang K-Pop, NewJeans debut dengan langsung merilis video musik "Attention" secara mendadak.',
      'Pada 2024, NewJeans ditunjuk sebagai duta kehormatan pariwisata Seoul dan mempromosikan wisata warisan Hanok hingga kuliner Korea.',
      'Mereka juga pernah berkolaborasi mempromosikan Hanji (kertas tradisional Korea) agar dikenal lebih luas oleh generasi muda.',
      'Gaya musik mereka dikenal sebagai "easy-listening" yang memadukan ritme UK Garage dan R&B lembut sehingga digemari pendengar umum maupun pelajar.',
    ],
    careerJourney: [
      {
        year: '2022',
        title: 'Debut Kejutan dengan "Attention" & "Hype Boy"',
        description:
          'Langsung memuncaki tangga lagu domestik dan viral global berkat koreografi ceria serta nuansa retro Y2K yang autentik.',
      },
      {
        year: '2023 (Awal)',
        title: 'Single "Ditto" & "OMG" Pecahkan Rekor Tangga Lagu',
        description:
          'Menjadikan "Ditto" lagu dengan jumlah jam peringkat #1 terlama sepanjang sejarah tangga lagu Melon Korea.',
      },
      {
        year: '2023 (Pertengahan)',
        title: 'EP "Get Up" & Debut Panggung Lollapalooza Chicago',
        description:
          'Memuncaki Billboard 200 dalam satu tahun sejak debut dan tampil dengan iringan live band di hadapan puluhan ribu penonton festival.',
      },
      {
        year: '2024–Sekarang',
        title: 'Duta Pariwisata Seoul & Fanmeeting Tokyo Dome',
        description:
          'Menggelar pertemuan penggemar berkapasitas besar di Tokyo Dome dan memperkenalkan keunikan budaya Seoul melalui kampanye wisata resmi.',
      },
    ],
    discography: [
      {
        year: 2022,
        title: 'New Jeans',
        releaseType: 'Mini Album Debut',
        highlightTrack: 'Attention / Hype Boy',
        note: 'Memperkenalkan warna musik segar yang minim efek berat dan fokus pada harmoni vokal.',
      },
      {
        year: 2023,
        title: 'OMG',
        releaseType: 'Single Album',
        highlightTrack: 'Ditto',
        note: 'Menghadirkan atmosfer musim dingin sekolah Korea yang nostalgik bersama ritme Baltimore club.',
      },
      {
        year: 2023,
        title: 'Get Up',
        releaseType: 'Mini Album (EP)',
        highlightTrack: 'Super Shy / ETA',
        note: 'Meraih peringkat #1 Billboard 200 dengan enam lagu berdurasi ringkas dan adiktif.',
      },
    ],
    sources: [
      { label: 'ADOR — Profil Resmi NewJeans', url: 'https://ador.world' },
      { label: 'Visit Seoul — Kampanye Wisata Seoul', url: 'https://english.visitseoul.net' },
      { label: 'Wikipedia — NewJeans Profile & Discography', url: 'https://en.wikipedia.org/wiki/NewJeans' },
    ],
    relatedBookIds: ['kr-kpop-profile-hallyu', 'kr-tourism-seoul-busan-jeju', 'kr-lifestyle-cafe-ppalli'],
  },
];

export function listKPopGroups(): KPopGroupProfile[] {
  return KPOP_GROUPS;
}

export function getKPopGroupById(id: string): KPopGroupProfile | undefined {
  return KPOP_GROUPS.find((g) => g.id === id);
}
