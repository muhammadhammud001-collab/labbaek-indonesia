/* ==========================================================================
   PT. LABBAEK INDONESIA GROUP — Verified Bilingual Content Store (ID + AR)
   Strict factual data from Business Research Report & labbaekindonesia.id
   ========================================================================== */

window.getBase = function () {
  return (document.body && document.body.dataset.base) || "./";
};

window.asset = function (relPath) {
  return window.getBase() + relPath.replace(/^\/+/, "");
};

window.pageHref = function (route) {
  const base = window.getBase();
  const clean = route.replace(/^\/+/, "");
  return clean ? base + clean : base;
};

window.LABBAEK_COMPANY = {
  legalName: "PT. LABBAEK INDONESIA GROUP",
  whatsappNumber: "6285959844222",
  whatsappDisplay: "+62 859-5984-4222",
  whatsappUrl: "https://wa.me/6285959844222",
  catalogUrl: "https://wa.me/labbaek_indonesia",
  email: "info@labbaekindonesia.id",
  website: "https://labbaekindonesia.id",
  instagram: "https://www.instagram.com/labbaek_indonesia/",
  tiktok: "https://www.tiktok.com/@labbaek_indonesia",
  mapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Arjuna+Sel.+No.37+Kebon+Jeruk+Jakarta+Barat+11530"
};

window.LABBAEK_I18N = {
  id: {
    langName: "Indonesia",
    brandNav: "Labbaek",
    heroWordmark: "Labbaek",
    nav: {
      home: "Beranda",
      destination: "Destinasi",
      package: "Paket",
      about: "Tentang",
      contact: "Kontak",
      cta: "Mulai Jelajah"
    },
    home: {
      title: "Labbaek Indonesia | Wisata Halal Privat & Vila Mewah — PT. LABBAEK INDONESIA GROUP",
      heroHeading: "Perjalanan halal privat bagi keluarga yang mengutamakan kenyamanan penuh.",
      heroBtn: "Jelajahi Destinasi",
      heroCardTitle: "Rencanakan liburan VIP Anda",
      heroCardSub: "Paket wisata keluarga halal, vila kolam renang tertutup, dan layanan sopir berbahasa Arab 24/7",
      aboutLead: "Labbaek Indonesia merancang pengalaman wisata halal personal bagi keluarga Timur Tengah yang mendambakan perencanaan rapi, vila kolam renang tertutup, transportasi privat, dan pendampingan sopir berbahasa Arab.",
      aboutBtn: "Tentang Labbaek",
      stats: [
        { target: "41", suffix: "K+", label: "Pengikut Komunitas Instagram" },
        { target: "159", suffix: "+", label: "Ulasan Rating 4.9 Google Maps" },
        { target: "10", suffix: "+", label: "Tahun Pengalaman Wisata Halal" }
      ],
      destHeading: "Destinasi Pilihan Untuk Momen Tak Terlupakan.",
      destSub: "Dari kabut sejuk perkebunan teh Puncak hingga vila privat tertutup di Bali, Lombok, dan Pulau Bintan.",
      destBtn: "Jelajahi Destinasi",
      pkgBadge: "Paket Wisata Kami",
      pkgHeading: "Paket Wisata Halal Terkurasi Dengan Fleksibilitas Penuh.",
      pkgSub: "Pilih paket perjalanan unggulan untuk pasangan maupun keluarga, lalu sesuaikan durasi, tipe vila tertutup, rute destinasi, dan kebutuhan khusus Anda.",
      pkgBtn: "Lihat Semua Paket",
      serviceBadge: "Layanan Kami",
      serviceHeading: "Layanan wisata halal satu pintu untuk setiap perjalanan bermakna.",
      services: [
        { num: "01", title: "Paket Wisata Keluarga VIP (Halal Family Tours)", desc: "Paket liburan keluarga privat kombinasi Jakarta – Puncak – Bali (7, 8, 9, hingga 10 hari) lengkap dengan transfer bandara, tiket domestik, sarapan harian, dan SIM internet lokal.", img: "assets/images/puncak-tea.jpg" },
        { num: "02", title: "Paket Bulan Madu & Perjalanan Romantis", desc: "Dirancang khusus bagi pasangan pengantin baru Timur Tengah yang memadukan ketenangan kabut Puncak, terasering sawah Ubud, makan malam halal senja, dan privasi penuh.", img: "assets/images/halal-dining.jpg" },
        { num: "03", title: "Penyewaan Vila Tertutup & Resor Bintang Lima", desc: "Pemesanan vila mewah berkolam renang pribadi yang tertutup rapat (hijab-friendly) di Puncak, Bali, Lombok/Gili, dan Pulau Bintan untuk kenyamanan keluarga Muslim.", img: "assets/images/bali-villa.jpg" },
        { num: "04", title: "Sewa Mobil + Sopir Bahasa Arab & Kemitraan B2B", desc: "Armada kendaraan keluarga privat dengan sopir ramah berbahasa Arab serta layanan Land Operator / DMC resmi PT. LABBAEK INDONESIA GROUP bagi agen perjalanan di kawasan Teluk (GCC).", img: "assets/images/vip-chauffeur.jpg" }
      ],
      expBadge: "Pengalaman Wisata",
      expHeading: "Pilih suasana liburan yang ingin selalu Anda kenang.",
      expSub: "Setiap keluarga memiliki alasan tersendiri saat berlibur ke Indonesia. Pilih pengalaman favorit Anda dan tim kami akan merancang seluruh detailnya.",
      experiences: [
        { num: "Card 01", title: "Vila Kolam Tertutup", desc: "Privasi mutlak dengan dinding taman rimbun agar keluarga dan wanita berhijab bebas berenang dengan tenang.", img: "assets/images/bali-villa.jpg" },
        { num: "Card 02", title: "Alam Sejuk Pegunungan", desc: "Udara segar perkebunan teh berkabut di Puncak dan Kawah Putih Bandung jauh dari terik perkotaan.", img: "assets/images/puncak-tea.jpg" },
        { num: "Card 03", title: "Kuliner 100% Halal", desc: "Sajian autentik Timur Tengah dan Nusantara bersertifikat halal serta kemudahan fasilitas ibadah di setiap rute.", img: "assets/images/halal-dining.jpg" },
        { num: "Card 04", title: "Eksotisme Pulau Halal", desc: "Pantai pasir putih jernih di Pulau Seribu Masjid Lombok, Kepulauan Gili, Bali, hingga laguna Pulau Bintan.", img: "assets/images/lombok-gili.jpg" },
        { num: "Card 05", title: "Kemewahan Urban Jakarta", desc: "Wisata spiritual Masjid Istiqlal, butik mewah Plaza Indonesia & Grand Indonesia, serta rekreasi keluarga Ancol.", img: "assets/images/jakarta-city.jpg" },
        { num: "Card 06", title: "Chauffeur Bahasa Arab", desc: "Didampingi sopir dan pemandu ramah yang fasih berbahasa Arab serta menguasai medan wisata terbaik.", img: "assets/images/vip-chauffeur.jpg" }
      ],
      chooseBadge: "Mengapa Memilih Kami",
      chooseHeading: "Ketenangan dan privasi keluarga di setiap langkah perjalanan.",
      chooseSub: "Slogan kami «You Are Happy, Our Priority» diwujudkan lewat pelayanan berkelas dan komunikasi aktif sepanjang liburan.",
      chooseBtn: "Jelajahi Paket",
      chooseItems: [
        { title: "Privasi Keluarga & Wanita Berhijab", desc: "Pilihan vila mewah dengan kolam renang pribadi yang tertutup rapat tanpa gangguan pandangan luar." },
        { title: "Sopir & Pemandu Berbahasa Arab", desc: "Tim lapangan ramah yang fasih berbahasa Arab dan menguasai rute Puncak, Jakarta, Bandung, Bali, & Lombok." },
        { title: "Layanan Satu Pintu 24/7 Lintas Waktu", desc: "Mulai dari tiket domestik, hotel/vila, SIM lokal gratis, hingga konsultasi WhatsApp 24 jam penuh." },
        { title: "Rating 4.9/5 dari 159+ Ulasan Maps", desc: "Reputasi terpercaya melayani keluarga Timur Tengah dan mitra agen perjalanan B2B di bawah PT resmi." }
      ],
      galleryBadge: "Galeri Kami",
      galleryHeading: "Momen hangat yang membuat perjalanan terasa begitu personal.",
      gallerySlides: [
        { img: "assets/images/puncak-tea.jpg", badge: "Puncak Highland" },
        { img: "assets/images/bali-villa.jpg", badge: "Vila Tertutup Bali" },
        { img: "assets/images/lombok-gili.jpg", badge: "Kepulauan Gili" },
        { img: "assets/images/bintan-resort.jpg", badge: "Laguna Pulau Bintan" },
        { img: "assets/images/jakarta-city.jpg", badge: "Masjid Istiqlal Jakarta" },
        { img: "assets/images/halal-dining.jpg", badge: "Fine Dining Halal" },
        { img: "assets/images/nusa-penida.jpg", badge: "Nusa Penida Bali" }
      ],
      testiBadge: "Ulasan Pelanggan",
      testiHeading: "Dari konsultasi pertama hingga kenangan kepulangan."
    },
    destPage: {
      title: "Destinasi Wisata Halal Indonesia | Labbaek Indonesia",
      heroTitle: "Temukan Destinasi Halal Terbaik di Indonesia",
      heroSub: "Jelajahi pegunungan hijau berkabut, pulau tropis berair jernih, dan vila kolam renang tertutup yang dirancang khusus untuk kenyamanan keluarga Anda.",
      heroBtn: "Telusuri Destinasi",
      badge: "Semua Destinasi",
      heading: "Jelajahi Seluruh Destinasi",
      sub: "Pilih kawasan destinasi terkurasi kami di Indonesia yang paling sesuai dengan impian liburan keluarga maupun bulan madu Anda.",
      tabs: [
        { id: "all", label: "Semua" },
        { id: "jawa", label: "Jawa & Puncak" },
        { id: "bali", label: "Bali & Nusa Penida" },
        { id: "kepulauan", label: "Lombok & Bintan" }
      ],
      detailHeroBtn: "Lihat Semua Paket",
      detailFeaturesHeading: "Fasilitas & Layanan yang Termasuk:",
      detailBestTimeHeading: "Waktu terbaik untuk berkunjung",
      detailMoreHeading: "Jelajahi Destinasi Menakjubkan Lainnya"
    },
    pkgPage: {
      title: "Paket Wisata Halal VIP & Honeymoon | Labbaek Indonesia",
      heroTitle: "Temukan Paket Perjalanan Halal Sempurna Anda",
      heroSub: "Jelajahi paket liburan keluarga VIP, bulan madu romantis, dan penyewaan vila kolam renang tertutup di Jakarta, Puncak, Bali, Lombok, hingga Pulau Bintan.",
      heroBtn: "Tentang Labbaek Kami",
      badge: "Paket Perjalanan",
      heading: "Jelajahi Paket Wisata Halal Kami",
      sub: "Seluruh paket mencakup akomodasi mewah pilihan, kendaraan privat dengan sopir berbahasa Arab, sarapan harian, dan kartu SIM internet lokal gratis.",
      cardBtn: "Lihat Detail Paket",
      detailDestBtn: "Lihat Semua Destinasi",
      detailWaBtn: "Pesan via WhatsApp",
      detailJourneyBadge: "Keunggulan Paket",
      detailJourneyHeading: "Perjalanan ini sangat ideal bagi tamu yang menginginkan:",
      detailJourneyBtn: "Jelajahi Destinasi",
      detailRelatedHeading: "Paket Terkait Lainnya"
    },
    aboutPage: {
      title: "Tentang Kami — PT. LABBAEK INDONESIA GROUP | Wisata Halal & DMC B2B",
      heroBadge: "Tentang Labbaek Indonesia",
      heroTitle: "Kebahagiaan Anda adalah prioritas kami",
      heroSub: "«سعادتكم أولويتنا | You Are Happy, Our Priority» — Dari perencanaan hingga kepulangan, tim PT. LABBAEK INDONESIA GROUP menangani setiap detail agar keluarga Anda cukup menikmati perjalanan.",
      heroBtn1: "Hubungi Kami",
      heroBtn2: "Jelajahi Destinasi",
      storyBadge: "Profil Perusahaan",
      storyHeading: "Operator tur resmi di Jakarta untuk pengalaman wisata halal berkelas.",
      storyP1: "Berbadan hukum resmi PT. LABBAEK INDONESIA GROUP dan berkantor pusat di Jl. Arjuna Selatan No. 37, Kebon Jeruk, Jakarta Barat, Labbaek Indonesia (لبيك إندونيسيا للسفر والسياحة) mengkhususkan diri dalam layanan inbound tour bagi tamu dan keluarga dari kawasan Timur Tengah (Arab Saudi, UEA, Kuwait, Qatar, Bahrain, dan Oman).",
      storyP2: "Dengan pengalaman lebih dari 10 tahun, kami menggabungkan jaminan kuliner 100% halal, vila mewah berkolam renang pribadi yang tertutup rapat (hijab-friendly), armada kendaraan nyaman dengan sopir berbahasa Arab, serta kemitraan resmi Destination Management Company (DMC / B2B) untuk biro perjalanan luar negeri.",
      storyBtn: "Lihat Paket Wisata",
      catBadge: "Kategori Layanan",
      catHeading: "Temukan gaya perjalanan halal yang paling sesuai bagi Anda.",
      catSub: "Mulai dari liburan keluarga besar lintas pulau, bulan madu intim, hingga kemitraan B2B agen perjalanan Timur Tengah.",
      catBtn: "Jelajahi Layanan",
      categories: [
        { num: "01", title: "Wisata Keluarga VIP", desc: "Paket liburan keluarga 7–10 hari ke Jakarta, Puncak, dan Bali dengan mobil eksklusif serta sopir berbahasa Arab.", img: "assets/images/family-highland.jpg", route: "package/7-day-bali-wellness-journey/?slug=8-day-jakarta-puncak-bali-vip" },
        { num: "02", title: "Bulan Madu Halal", desc: "Perjalanan romantis pasangan pengantin baru dengan vila kolam renang privat tertutup dan makan malam senja halal.", img: "assets/images/halal-dining.jpg", route: "package/7-day-bali-wellness-journey/?slug=9-day-puncak-bali-honeymoon" },
        { num: "03", title: "Vila Kolam Tertutup", desc: "Kurasi vila mewah tertutup penuh (hijab-friendly) di Puncak, Ubud Bali, Lombok/Gili, dan Pulau Bintan.", img: "assets/images/bali-villa.jpg", route: "package/7-day-bali-wellness-journey/?slug=private-villas-chauffeur-b2b" },
        { num: "04", title: "Dataran Tinggi Sejuk", desc: "Petualangan Taman Safari, kebun teh Puncak, Telaga Warna, hingga Kawah Putih Ciwidey Bandung.", img: "assets/images/puncak-tea.jpg", route: "destination/santorini-private-escape/?slug=puncak-highland-private-escape" },
        { num: "05", title: "Pulau & Pantai Tropis", desc: "Menjelajahi Pulau Seribu Masjid Lombok, Kepulauan Gili, Nusa Penida Bali, dan laguna Pulau Bintan.", img: "assets/images/lombok-gili.jpg", route: "destination/santorini-private-escape/?slug=lombok-gili-halal-haven" },
        { num: "06", title: "Mitra DMC & B2B GCC", desc: "Kerjasama resmi Land Operator di Indonesia bagi agen perjalanan wisata di Arab Saudi, UEA, Kuwait, & Qatar.", img: "assets/images/vip-chauffeur.jpg", route: "contact/" }
      ],
      marqueeText: "Puncak ✦ Bali ✦ Lombok ✦ Bintan ✦ Jakarta ✦ Bandung ✦",
      routeBadge: "Alur Perjalanan Anda",
      routeHeading: "Bagaimana perjalanan Anda berlangsung, selangkah demi selangkah.",
      routeSub: "Gulir atau pilih setiap tahap perjalanan. Setiap perhentian menyala mengikuti langkah liburan Anda.",
      stops: [
        { num: "01", eyebrow: "Stop 01 · Konsultasi", title: "Diskusi via WhatsApp", img: "assets/images/jakarta-city.jpg" },
        { num: "02", eyebrow: "Stop 02 · Rancang", title: "Susun Vila & Rute", img: "assets/images/bali-villa.jpg" },
        { num: "03", eyebrow: "Stop 03 · Kedatangan", title: "Penjemputan Bandara VIP", img: "assets/images/vip-chauffeur.jpg" },
        { num: "04", eyebrow: "Stop 04 · Eksplorasi", title: "Nikmati Wisata Halal", img: "assets/images/puncak-tea.jpg" },
        { num: "05", eyebrow: "Stop 05 · Kenangan", title: "Pulang Penuh Bahagia", img: "assets/images/family-highland.jpg" }
      ],
      whyBadge: "Mengapa Labbaek",
      whyHeading: "Alasan keluarga Timur Tengah mempercayai Labbaek Indonesia",
      whySub: "Rating 4.9/5.0 dari 159 ulasan pelanggan di Google Maps membuktikan dedikasi kami pada keramahan, ketepatan jadwal, dan privasi keluarga.",
      whyBtn: "Lihat Paket Wisata",
      whyCards: [
        { title: "Privasi Mutlak, Bukan Tur Massal", desc: "Kendaraan privat eksklusif dan vila berkolam renang tertutup yang dirancang khusus menjaga kenyamanan keluarga Anda." },
        { title: "Sopir & Tim Berbahasa Arab", desc: "Komunikasi lancar dalam bahasa Arab dari konsultasi awal WhatsApp hingga pendampingan harian di lapangan." },
        { title: "Kurasi Vila & Kuliner Halal", desc: "Setiap hotel bintang lima, vila privat, dan restoran halal dipilih secara ketat demi ketenangan ibadah dan istirahat." },
        { title: "Resmi PT & Siaga 24 Jam", desc: "Legalitas PT. LABBAEK INDONESIA GROUP di Jakarta dengan layanan koordinasi 24/7 lintas zona waktu Indonesia–GCC." }
      ],
      journeysBadge: "Rangkaian Perjalanan",
      journeysHeading: "Suasana liburan yang paling kami cintai untuk dirancang",
      journeysSub: "Menghadirkan keindahan alam hijau Indonesia dengan keramahtamahan Islami kelas dunia.",
      journeys: [
        { title: "Kabut Pagi Puncak", desc: "Kebun teh hijau, Telaga Warna, dan udara sejuk pegunungan Bogor.", img: "assets/images/puncak-tea.jpg", route: "destination/santorini-private-escape/?slug=puncak-highland-private-escape" },
        { title: "Vila Tertutup Bali", desc: "Kolam renang pribadi tertutup di tengah rimbunnya lembah Ubud.", img: "assets/images/bali-villa.jpg", route: "destination/santorini-private-escape/?slug=ubud-bali-secluded-villa" },
        { title: "Suaka Pantai Halal", desc: "Pasir putih Kepulauan Gili, Lombok, dan laguna kristal Pulau Bintan.", img: "assets/images/lombok-gili.jpg", route: "destination/santorini-private-escape/?slug=lombok-gili-halal-haven" },
        { title: "Kemegahan Jakarta", desc: "Masjid Istiqlal, butik mewah pusat kota, dan kuliner bintang lima.", img: "assets/images/jakarta-city.jpg", route: "destination/santorini-private-escape/?slug=jakarta-urban-vip-istiqlal" }
      ]
    },
    contactPage: {
      title: "Kontak & Kemitraan B2B | Labbaek Indonesia — Kebon Jeruk, Jakarta Barat",
      heroBadge: "Hubungi Kami",
      heroTitle: "Mari rencanakan perjalanan halal Anda",
      heroSub: "Konsultasikan rencana liburan keluarga, bulan madu privat, atau kerjasama kemitraan agen perjalanan B2B. Tim berbahasa Arab, Inggris, dan Indonesia kami siap merespons 24 jam.",
      heroBtn: "Kirim Pesan",
      touchBadge: "Jalur Komunikasi",
      touchHeading: "Kami siap mendengarkan rencana perjalanan Anda.",
      touchSub: "Hubungi tim konsultasi PT. LABBAEK INDONESIA GROUP kapan saja melalui kanal resmi di bawah ini.",
      cards: [
        { label: "WHATSAPP & TELEPON", value: "+62 859-5984-4222", note: "Konsultasi AR / EN / ID · 24 Jam", linkText: "Chat WhatsApp →", href: "https://wa.me/6285959844222", external: true },
        { label: "EMAIL & KATALOG RESMI", value: "info@labbaekindonesia.id", note: "Katalog WA: wa.me/labbaek_indonesia", linkText: "Kirim Email →", href: "mailto:info@labbaekindonesia.id", featured: true },
        { label: "KANTOR PUSAT", value: "Jl. Arjuna Sel. No.37, Kebon Jeruk", note: "Jakarta Barat, DKI Jakarta 11530", linkText: "Petunjuk Arah →", href: "https://www.google.com/maps/search/?api=1&query=Jl.+Arjuna+Sel.+No.37+Kebon+Jeruk+Jakarta+Barat+11530", external: true },
        { label: "JAM LAYANAN", value: "Senin – Minggu, 24 Jam", note: "Siaga Lintas Zona Waktu GCC", linkText: "Jadwalkan Konsultasi →", href: "#Contact" }
      ],
      mapTopChip: "Lokasi Kantor Pusat (المركز الرئيسي)",
      mapRoadLabel: "Koridor Tol Kebon Jeruk · Jl. Arjuna Selatan",
      mapCityLabel: "Jakarta Barat 11530",
      mapBottomSub: "Jl. Arjuna Sel. No.37, Kebon Jeruk, Jakarta Barat",
      officeBadge: "Kantor Pusat",
      officeHeading: "Kunjungi kantor pusat kami di Jakarta Barat.",
      officeSub: "Berlokasi strategis di koridor Jl. Arjuna Selatan No. 37, Kebon Jeruk, Jakarta Barat, kantor pusat kami melayani koordinasi operasional tamu VIP keluarga maupun kunjungan kemitraan agen perjalanan B2B.",
      officeHours: [
        ["Senin – Jumat (Operasional & WA)", "Buka 24 Jam"],
        ["Sabtu – Minggu (Koordinasi Tur & VIP)", "Buka 24 Jam"],
        ["Bahasa Layanan", "Arab · Inggris · Indonesia"]
      ],
      officeBtn: "Buka di Google Maps",
      formTitle: "Siap merancang perjalanan halal yang benar-benar personal?",
      formSub: "Mulai dari pemilihan vila kolam renang tertutup, tiket domestik, sopir berbahasa Arab, hingga kemitraan B2B—setiap detail disiapkan dengan sepenuh hati.",
      fFirst: "Nama Depan",
      fFirstPh: "Masukkan nama depan Anda",
      fLast: "Nama Keluarga / Instansi*",
      fLastPh: "Nama keluarga atau agen B2B",
      fDate: "Rencana Periode Perjalanan*",
      fDateOpts: ["Pilih perkiraan bulan...", "Musim Panas (Mei – Agustus)", "Musim Gugur (September – November)", "Akhir Tahun / Musim Dingin (Des – Feb)", "Libur Hari Raya / Fleksibel"],
      fContact: "Email atau Nomor WhatsApp*",
      fContactPh: "contoh@email.com / +966...",
      fType: "Jenis Layanan*",
      fTypeOpts: ["Pilih layanan yang diinginkan...", "Paket Wisata Keluarga VIP (Halal Family Tour)", "Paket Bulan Madu Privat (Honeymoon)", "Penyewaan Vila Kolam Renang Tertutup", "Sewa Mobil + Sopir Berbahasa Arab", "Kerjasama Mitra Agen Travel B2B (DMC)"],
      fBudget: "Pilihan Paket / Estimasi*",
      fBudgetOpts: ["Pilih paket referensi...", "Paket 7H6M — Mulai 3.956 SAR", "Paket 8H7M — Mulai 4.249 SAR", "Paket Honeymoon 9H8M — Mulai 4.751 SAR", "Paket Populer 10H9M — Mulai 4.950 SAR", "Custom Keluarga Besar / Tarif Mitra B2B"],
      fMsg: "Catatan Tambahan",
      fMsgPh: "Tuliskan jumlah peserta, kota asal, destinasi impian (Puncak, Bali, Lombok, Bintan, Jakarta, Bandung), atau kebutuhan khusus keluarga Anda...",
      fSubmit: "Jadwalkan Konsultasi Gratis",
      fSuccessPrefix: "Terima kasih,",
      fSuccessBody: "Permintaan konsultasi Anda telah siap.",
      fSuccessWaCta: "Lanjutkan Chat Langsung di WhatsApp (+62 859-5984-4222) →"
    },
    cta: {
      heading: "Momen hangat yang membuat perjalanan terasa begitu personal.",
      sub: "PT. Labbaek Indonesia Group merancang perjalanan wisata halal VIP, vila kolam renang tertutup, dan pendampingan sopir berbahasa Arab di destinasi terbaik Indonesia.",
      btn: "Konsultasi WhatsApp"
    },
    footer: {
      newsletterLabel: "Katalog Paket & Info Promo Halal VIP",
      newsletterPh: "Masukkan alamat email Anda",
      newsletterBtn: "Kirim",
      newsletterDone: "Terima kasih! Tim Labbaek Indonesia akan mengirimkan katalog terbaru ke email Anda.",
      copyright: "© 2026 PT. LABBAEK INDONESIA GROUP (Labbaek Indonesia · لبيك إندونيسيا للسفر والسياحة). Seluruh Hak Cipta Dilindungi.",
      locLink: "Kebon Jeruk, Jakarta Barat",
      catLink: "WhatsApp Catalog",
      b2bLink: "Mitra B2B DMC",
      waSocial: "WhatsApp 24/7"
    },
    faqBadge: "FAQs",
    faqHeading: "Pertanyaan yang Sering Diajukan",
    faqs: [
      { q: "Apakah makanan dan fasilitas selama perjalanan dijamin 100% halal?", a: "Ya, tentu saja. Kami sangat memahami pentingnya kebutuhan kuliner halal dan kenyamanan ibadah keluarga Anda. Kami memilih restoran bersertifikat halal secara ketat serta selalu memastikan akses mudah ke masjid atau fasilitas ibadah yang bersih di setiap destinasi." },
      { q: "Apakah sopir dan pemandu wisata dapat berkomunikasi dalam bahasa Arab?", a: "Tentu. Anda akan didampingi oleh sopir pribadi yang ramah serta pemandu wisata profesional yang fasih berbahasa Arab (serta bahasa Inggris dan Indonesia), menjamin komunikasi yang hangat, lancar, dan bebas hambatan sepanjang liburan." },
      { q: "Bagaimana privasi keluarga dan wanita berhijab dijaga selama liburan?", a: "Privasi keluarga Anda adalah prioritas utama kami. Kami menyediakan kendaraan privat eksklusif hanya untuk rombongan Anda, serta pilihan hotel bintang lima dan vila mewah dengan kolam renang pribadi yang tertutup rapat dari pandangan luar (secluded private pool)." },
      { q: "Apa saja yang sudah termasuk dalam harga paket wisata Labbaek Indonesia?", a: "Harga paket kami (seperti paket mulai 3.956 SAR hingga 4.950 SAR untuk 2 orang) umumnya sudah mencakup akomodasi hotel/vila mewah, mobil privat eksklusif dengan sopir berbahasa Arab, tiket pesawat domestik (sesuai rute program), sarapan harian, dan kartu SIM lokal gratis untuk internet." },
      { q: "Apakah jadwal perjalanan (itinerary) dapat disesuaikan secara custom?", a: "Sangat bisa. Seluruh paket di Jakarta, Puncak, Bandung, Bali, Lombok/Gili, hingga Pulau Bintan dapat disesuaikan berdasarkan jumlah anggota keluarga, usia anak-anak, durasi menginap, serta preferensi tipe vila yang Anda inginkan." },
      { q: "Bagaimana cara memesan paket atau menjalin kemitraan agen travel B2B?", a: "Anda dapat langsung menghubungi tim konsultasi 24 jam kami melalui tombol WhatsApp (+62 859-5984-4222) atau formulir di halaman Kontak dalam bahasa Arab, Inggris, maupun Indonesia. PT. LABBAEK INDONESIA GROUP juga membuka kerjasama resmi DMC/B2B bagi biro perjalanan wisata di kawasan Timur Tengah (GCC)." }
    ],
    testimonials: [
      { quote: "“Sangat membantu dan komunikatif sepanjang perjalanan, serta jadwal perjalanan yang sangat indah penuh petualangan dan mengunjungi tempat-tempat terbaik di Indonesia.”", secondary: "«متساعد ومتواصل على طول الرحلة وجداول جميلة جداً مليء بالمغامرات وزيارة أفضل الأماكن داخل أندونيسيا»", author: "Tamu Keluarga Timur Tengah", role: "Ulasan Terverifikasi Google Maps · Juli 2024 (★ 5.0)", img: "assets/images/family-highland.jpg" },
      { quote: "“Travel paling ter the best, pelayanannya bagus, driver ramah2 dan menguasai tempat2 wisata di puncak, Bandung dan jakarta.”", secondary: "Rating 4.9 / 5.0 dari 159 Ulasan Pelanggan di Google Maps", author: "Pelanggan Wisata Keluarga", role: "Ulasan Terverifikasi Google Maps · Juli 2024 (★ 5.0)", img: "assets/images/puncak-tea.jpg" },
      { quote: "“Very recomended.. Labbaek Indonesia ini sangat bagus pelayanannya selama bersama kami menjadi couch/ guide tourist visit to Indonesian.”", secondary: "لبيك إندونيسيا للسفر والسياحة — سعادتكم أولويتنا", author: "Tamu Internasional VIP", role: "Ulasan Terverifikasi Google Maps · Juli 2024 (★ 5.0)", img: "assets/images/vip-chauffeur.jpg" }
    ],
    destinations: [
      {
        slug: "puncak-highland-private-escape", legacySlug: "santorini-private-escape",
        title: "Puncak Highland Private Escape", location: "Puncak, Bogor", category: "jawa", rating: "4.9",
        image: "assets/images/puncak-tea.jpg", heroImage: "assets/images/hero-puncak.jpg", secondaryImage: "assets/images/family-highland.jpg",
        summary: "Nikmati kesejukan pegunungan Puncak dengan vila kolam renang tertutup, hamparan kebun teh berkabut, Taman Safari, dan Telaga Warna bersama sopir berbahasa Arab.",
        bestDay: "Setiap Hari · Udara Sejuk 18°C–24°C", serviceType: "Vila Tertutup & Sopir Bahasa Arab",
        articleHeading: "Destinasi pegunungan hijau yang dirancang untuk pagi berkabut yang sejuk dan privasi keluarga.",
        articleP1: "Puncak (Bogor) adalah destinasi favorit utama bagi keluarga dan pasangan dari Timur Tengah yang merindukan udara pegunungan yang dingin, gemericik air pegunungan, dan lanskap kebun teh hijau yang menenangkan hanya beberapa jam dari Bandara Internasional Soekarno-Hatta Jakarta.",
        articleP2: "Bersama PT. Labbaek Indonesia Group, seluruh akomodasi keluarga Anda dikurasi secara khusus pada vila mewah berkolam renang privat yang tertutup rapat (hijab-friendly), dilengkapi layanan mobil eksklusif serta sopir dan pemandu wisata yang fasih berbahasa Arab untuk mengunjungi Taman Safari Indonesia, Telaga Warna, hingga restoran halal khas Timur Tengah dan Nusantara.",
        features: ["Penjemputan VIP Bandara Soekarno-Hatta & transfer privat", "Sopir berpengalaman & pemandu wisata berbahasa Arab", "Akomodasi vila mewah dengan kolam renang pribadi tertutup", "Kurasi restoran 100% halal & kemudahan akses masjid"],
        seasons: [
          { period: "Mei — Agustus", price: "Mulai 4.249 SAR", note: "Musim liburan musim panas favorit keluarga Teluk (GCC) dengan udara puncak yang segar.", img: "assets/images/puncak-tea.jpg" },
          { period: "September — November", price: "Mulai 3.956 SAR", note: "Suasana pegunungan yang lebih tenang, ideal untuk bulan madu dan istirahat privat.", img: "assets/images/family-highland.jpg" },
          { period: "Desember — April", price: "Mulai 4.751 SAR", note: "Pesona kabut pagi hijau zamrud dan air terjun pegunungan yang menyegarkan.", img: "assets/images/hero-puncak.jpg" }
        ]
      },
      {
        slug: "ubud-bali-secluded-villa",
        title: "Ubud Secluded Pool Villa", location: "Ubud, Bali", category: "bali", rating: "4.9",
        image: "assets/images/bali-villa.jpg", heroImage: "assets/images/bali-villa.jpg", secondaryImage: "assets/images/halal-dining.jpg",
        summary: "Perpaduan vila kolam renang pribadi yang tertutup penuh di tengah terasering sawah Ubud, makan malam romantis halal, dan petualangan alam tropis Bali.",
        bestDay: "Sepanjang Tahun · Tropis Nyaman", serviceType: "100% Privasi Hijab-Friendly",
        articleHeading: "Ketenangan tropis pulau Bali dengan jaminan privasi vila tertutup dan layanan halal penuh.",
        articleP1: "Bali menawarkan keindahan terasering sawah hijau, tebing samudra yang memukau, serta keramahtamahan kelas dunia. Labbaek Indonesia memastikan keluarga Muslim dan pasangan bulan madu dapat menikmati seluruh pesona Bali tanpa kekhawatiran soal privasi maupun makanan halal.",
        articleP2: "Setiap vila pilihan kami di Ubud maupun pesisir selatan Bali memiliki dinding pembatas dan taman tropis rimbun yang menutup area kolam renang pribadi sepenuhnya dari pandangan luar, sehingga keluarga dan wanita berhijab dapat bersantai dengan bebas dan nyaman.",
        features: ["Vila privat tertutup penuh (secluded private pool villa)", "Kendaraan eksklusif + sopir ramah berbahasa Arab di Bali", "Pilihan fine dining & restoran bersertifikat 100% halal", "Tiket penerbangan domestik Jakarta–Bali sesuai paket"],
        seasons: [
          { period: "Mei — Agustus", price: "Mulai 4.249 SAR", note: "Cuaca cerah keemasan terbaik untuk eksplorasi pantai Bali dan terasering Ubud.", img: "assets/images/bali-villa.jpg" },
          { period: "September — November", price: "Mulai 4.751 SAR", note: "Momen paling romantis dan tenang untuk paket bulan madu pasangan.", img: "assets/images/halal-dining.jpg" },
          { period: "Desember — April", price: "Mulai 3.956 SAR", note: "Lanskap tropis Ubud yang sangat hijau dengan suasana resor yang damai.", img: "assets/images/cta-sunset.jpg" }
        ]
      },
      {
        slug: "lombok-gili-halal-haven",
        title: "Lombok & Gili Halal Haven", location: "Kepulauan Gili, Lombok", category: "kepulauan", rating: "4.9",
        image: "assets/images/lombok-gili.jpg", heroImage: "assets/images/lombok-gili.jpg", secondaryImage: "assets/images/bintan-resort.jpg",
        summary: "Dijuluki Pulau Seribu Masjid dan pemenang destinasi wisata halal terbaik dunia, menghadirkan pantai pasir putih Gili dan air terjun kaki Gunung Rinjani.",
        bestDay: "April – Oktober · Laut Jernih", serviceType: "Destinasi Wisata Halal Terbaik",
        articleHeading: "Permata halal tropis dengan ribuan masjid megah, air terjun jernih, dan pantai Gili bebas polusi.",
        articleP1: "Terletak tepat di sebelah timur Bali, Pulau Lombok dikenal luas sebagai Pulau Seribu Masjid dan peraih penghargaan internasional sebagai destinasi wisata halal terbaik dunia. Keluarga Anda dapat menemukan masjid megah dan ratusan sajian kuliner halal autentik dengan sangat mudah.",
        articleP2: "Tim Labbaek Indonesia mengatur penyeberangan privat ke Kepulauan Gili untuk menginap di vila tepi pantai yang tenang tanpa kebisingan kendaraan bermotor, serta perjalanan menyegarkan menuju Air Terjun Tiu Kelep dan Sendang Gile di kaki Gunung Rinjani.",
        features: ["Resor & vila pantai tertutup di Lombok dan Kepulauan Gili", "Eksplorasi Air Terjun Tiu Kelep & Sendang Gile Rinjani", "100% kuliner lokal & internasional halal terjamin", "Pendampingan penuh sopir & pemandu berbahasa Arab"],
        seasons: [
          { period: "April — Juni", price: "Paket Custom VIP", note: "Air laut sebening kristal di Kepulauan Gili dan perbukitan Lombok yang masih hijau.", img: "assets/images/lombok-gili.jpg" },
          { period: "Juli — September", price: "Paket Custom VIP", note: "Musim kemarau ideal untuk wisata pulau bersama keluarga besar.", img: "assets/images/nusa-penida.jpg" },
          { period: "Oktober — Maret", price: "Paket Custom VIP", note: "Suasana resor pantai yang sangat eksklusif dan tenang jauh dari keramaian.", img: "assets/images/bali-villa.jpg" }
        ]
      },
      {
        slug: "bintan-lagoon-luxury-retreat",
        title: "Bintan Lagoon Luxury Retreat", location: "Treasure Bay, Pulau Bintan", category: "kepulauan", rating: "4.9",
        image: "assets/images/bintan-resort.jpg", heroImage: "assets/images/bintan-resort.jpg", secondaryImage: "assets/images/lombok-gili.jpg",
        summary: "Hanya 45 menit feri eksklusif dari Singapura, menawarkan resor ultra-mewah berkolam renang tertutup, Treasure Bay Crystal Lagoon, dan budaya Melayu 100% halal.",
        bestDay: "45 Menit Feri dari Singapura", serviceType: "VIP Ferry Terminal Pickup",
        articleHeading: "Suaka pesisir ultra-mewah yang memadukan akar budaya Melayu Islami dan laguna kristal.",
        articleP1: "Pulau Bintan merupakan pilihan sempurna bagi keluarga yang ingin mengombinasikan perjalanan Singapura dengan ketenangan tropis Indonesia. Hanya berjarak 45 menit perjalanan feri kelas eksekutif, Bintan menyambut Anda dengan pantai pasir putih yang terisolasi dari keramaian turis massal.",
        articleP2: "Anak-anak dapat bermain dengan aman di Treasure Bay—laguna air asin buatan terbesar di Asia Tenggara—sementara orang tua menikmati privasi penuh di vila berkolam renang tertutup serta hidangan laut segar di restoran halal berakar budaya Melayu.",
        features: ["Penjemputan VIP eksklusif langsung di terminal feri Bintan", "Vila resor mewah dengan kolam renang pribadi tertutup", "Akses aktivitas keluarga aman di Treasure Bay Crystal Lagoon", "Hidangan laut segar 100% halal & tur hutan mangrove"],
        seasons: [
          { period: "Maret — Juni", price: "Paket Custom VIP", note: "Laguna tenang dan angin pantai lembut yang sempurna untuk rekreasi air anak-anak.", img: "assets/images/bintan-resort.jpg" },
          { period: "Juli — Oktober", price: "Paket Custom VIP", note: "Kombinasi liburan musim panas favorit rute Singapura – Pulau Bintan.", img: "assets/images/lombok-gili.jpg" },
          { period: "November — Februari", price: "Paket Custom VIP", note: "Istirahat privat di vila taman tropis dengan layanan kamar bintang lima.", img: "assets/images/cta-sunset.jpg" }
        ]
      },
      {
        slug: "jakarta-urban-vip-istiqlal",
        title: "Jakarta Urban VIP & Istiqlal", location: "Jakarta Pusat, DKI Jakarta", category: "jawa", rating: "4.9",
        image: "assets/images/jakarta-city.jpg", heroImage: "assets/images/jakarta-city.jpg", secondaryImage: "assets/images/vip-chauffeur.jpg",
        summary: "Gerbang kemewahan ibu kota: kunjungan spiritual ke Masjid Istiqlal, belanja butik dunia di Plaza Indonesia & Grand Indonesia, serta hiburan keluarga Ancol.",
        bestDay: "Layanan Chauffeur VIP 24/7", serviceType: "Hotel Bintang 5 & Fine Dining Halal",
        articleHeading: "Gerbang kemewahan modern Indonesia dengan warisan Islam megah dan belanja kelas dunia.",
        articleP1: "Sebagai ibu kota dan pintu masuk utama penerbangan internasional dari Timur Tengah, Jakarta melengkapi liburan alam Anda dengan kenyamanan urban bintang lima—baik saat ketibaan maupun sebelum penerbangan kembali ke tanah air.",
        articleP2: "Sopir berbahasa Arab kami mengantar keluarga Anda dengan MPV eksekutif yang nyaman mengunjungi kemegahan Masjid Istiqlal (masjid terbesar di Asia Tenggara), berbelanja merek internasional di Grand Indonesia dan Plaza Indonesia, rekreasi keluarga di Seaworld Ancol, hingga santap malam fine dining Timur Tengah 100% halal.",
        features: ["Armada mobil keluarga VIP privat bebas repot kemacetan", "Wisata religi Masjid Istiqlal & belanja mal premium Jakarta", "Rekreasi keluarga modern & aman di Seaworld dan Ancol", "Hotel bintang lima pusat kota & fine dining halal autentik"],
        seasons: [
          { period: "Sepanjang Tahun", price: "Termasuk Paket 7H–10H", note: "Kenyamanan belanja ber-AC, kuliner halal bintang lima, dan hotel premium setiap musim.", img: "assets/images/jakarta-city.jpg" },
          { period: "Musim Liburan Sekolah", price: "Mulai 3.956 SAR", note: "Sangat cocok dikombinasikan dengan rute pegunungan Puncak dan pulau Bali.", img: "assets/images/vip-chauffeur.jpg" },
          { period: "Transit & Belanja VIP", price: "Chauffeur Harian", note: "Layanan sewa mobil + sopir berbahasa Arab fleksibel di seluruh area Jakarta.", img: "assets/images/halal-dining.jpg" }
        ]
      },
      {
        slug: "bandung-ciwidey-highland",
        title: "Bandung Kawah Putih & Pine Retreat", location: "Ciwidey & Lembang, Bandung", category: "jawa", rating: "4.9",
        image: "assets/images/bandung-crater.jpg", heroImage: "assets/images/bandung-crater.jpg", secondaryImage: "assets/images/puncak-tea.jpg",
        summary: "Danau kawah vulkanik biru kehijauan, hutan pinus sejuk Lembang & Ciwidey, serta wisata keluarga dengan sopir ramah yang menguasai medan Jawa Barat.",
        bestDay: "Mei – Oktober · Udara Dingin", serviceType: "Rute Favorit Jakarta–Puncak–Bandung",
        articleHeading: "Panorama kawah pegunungan dan hutan pinus Jawa Barat yang ramah keluarga.",
        articleP1: "Ulasan tamu Labbaek Indonesia di Google Maps secara konsisten memuji keramahan sopir kami serta penguasaan rute wisata terbaik yang menghubungkan Jakarta, Puncak, hingga dataran tinggi Bandung.",
        articleP2: "Nikmati panorama eksotis Kawah Putih Ciwidey, perkebunan teh Rancabali, pemandian air panas privat, serta ragam wisata alam keluarga di Lembang dengan udara sejuk dan sajian kuliner Sunda halal yang lezat.",
        features: ["Rute darat nyaman Jakarta – Puncak – Bandung dengan MPV privat", "Sopir ramah & sangat menguasai destinasi populer Bandung", "Eksplorasi Kawah Putih, kebun teh Ciwidey & wisata Lembang", "Pilihan resor pegunungan sejuk & restoran keluarga halal"],
        seasons: [
          { period: "Mei — September", price: "Paket Custom Keluarga", note: "Langit cerah di atas danau Kawah Putih dengan suhu pegunungan yang sejuk.", img: "assets/images/bandung-crater.jpg" },
          { period: "Oktober — Januari", price: "Paket Custom Keluarga", note: "Suasana kabut hutan pinus romantis dan wisata kuliner hangat khas Bandung.", img: "assets/images/puncak-tea.jpg" },
          { period: "Februari — April", price: "Paket Custom Keluarga", note: "Perjalanan santai bebas keramaian bersama keluarga dan anak-anak.", img: "assets/images/family-highland.jpg" }
        ]
      },
      {
        slug: "nusa-penida-coastal-escape",
        title: "Nusa Penida Cliff & Cove Tour", location: "Nusa Penida, Bali", category: "bali", rating: "4.9",
        image: "assets/images/nusa-penida.jpg", heroImage: "assets/images/nusa-penida.jpg", secondaryImage: "assets/images/bali-villa.jpg",
        summary: "Tebing batu kapur ikonik di atas samudra pirus jernih yang menjadi sorotan utama dalam Paket Populer 10 Hari 9 Malam Labbaek Indonesia.",
        bestDay: "Termasuk Paket Populer 10H9M", serviceType: "Fast Boat & Tur Privat Pulau",
        articleHeading: "Keajaiban tebing samudra pirus yang menyempurnakan petualangan romantis Anda di Bali.",
        articleP1: "Nusa Penida menghadirkan lanskap pesisir paling dramatis di Asia Tenggara. Destinasi ini menjadi bagian istimewa dalam Paket Populer 10 Hari 9 Malam Labbaek Indonesia untuk pasangan dan keluarga pencinta panorama laut.",
        articleP2: "Seluruh penyeberangan kapal cepat, kendaraan privat di pulau, titik foto terbaik di Kelingking Cliff dan Broken Beach, hingga makan siang halal diatur rapi oleh tim pendamping kami.",
        features: ["Tiket kapal cepat PP & mobil privat eksklusif di Nusa Penida", "Pendampingan penuh tim profesional berbahasa Arab", "Kunjungan spot panorama terbaik dengan jadwal nyaman", "Tersedia dalam Paket Populer 10 Hari 9 Malam (4.950 SAR)"],
        seasons: [
          { period: "April — Oktober", price: "Paket 10H9M · 4.950 SAR", note: "Perairan tenang dan warna laut pirus paling cerah untuk tur pesisir Nusa Penida.", img: "assets/images/nusa-penida.jpg" },
          { period: "Mei — Agustus", price: "Paket 10H9M · 4.950 SAR", note: "Favorit utama pasangan bulan madu dari Arab Saudi, UEA, Kuwait, dan Qatar.", img: "assets/images/cta-sunset.jpg" },
          { period: "November — Maret", price: "Paket Custom Bali", note: "Dapat disesuaikan fleksibel dengan cuaca dan kenyamanan perjalanan Anda.", img: "assets/images/bali-villa.jpg" }
        ]
      },
      {
        slug: "telaga-warna-safari-bogor",
        title: "Telaga Warna & Taman Safari VIP", location: "Cisarua, Puncak Bogor", category: "jawa", rating: "4.8",
        image: "assets/images/family-highland.jpg", heroImage: "assets/images/puncak-tea.jpg", secondaryImage: "assets/images/hero-puncak.jpg",
        summary: "Petualangan ramah anak melihat satwa dunia dari mobil privat di Taman Safari Indonesia dilanjutkan ketenangan danau zamrud Telaga Warna.",
        bestDay: "Favorit Keluarga & Anak-Anak", serviceType: "Termasuk Paket 7H / 8H / 9H",
        articleHeading: "Perpaduan edukasi satwa kelas dunia dan ketenangan danau pegunungan berkabut.",
        articleP1: "Kawasan Cisarua Puncak menawarkan pengalaman tak terlupakan bagi anak-anak maupun orang dewasa melalui safari satwa langsung dari kenyamanan kendaraan privat keluarga Anda.",
        articleP2: "Setelah menjelajahi Taman Safari, perjalanan berlanjut menyusuri perkebunan teh hijau menuju Telaga Warna yang dikelilingi hutan pegunungan asri serta makan siang halal dengan pemandangan lembah.",
        features: ["Safari satwa nyaman dari dalam kendaraan keluarga privat", "Wisata alam danau Telaga Warna & hamparan kebun teh", "Dekat dengan deretan restoran Arab & Nusantara halal di Puncak", "Pendampingan sopir sabar dan berpengalaman melayani keluarga"],
        seasons: [
          { period: "Juni — Agustus", price: "Mulai 3.956 SAR", note: "Liburan sekolah musim panas terbaik untuk anak-anak dan keluarga besar.", img: "assets/images/family-highland.jpg" },
          { period: "September — Desember", price: "Mulai 4.249 SAR", note: "Udara dingin berkabut dengan pemandangan kebun teh yang segar.", img: "assets/images/puncak-tea.jpg" },
          { period: "Januari — Mei", price: "Mulai 3.956 SAR", note: "Lalu lintas lebih lengang dengan suasana alam pegunungan yang tenang.", img: "assets/images/hero-puncak.jpg" }
        ]
      },
      {
        slug: "bali-sunset-halal-dining",
        title: "Bali Cliffside Sunset & Halal Dining", location: "Uluwatu & Jimbaran, Bali", category: "bali", rating: "5.0",
        image: "assets/images/halal-dining.jpg", heroImage: "assets/images/cta-sunset.jpg", secondaryImage: "assets/images/bali-villa.jpg",
        summary: "Sore keemasan di pesisir selatan Bali dengan jamuan hidangan laut halal segar, mocktail tropis bebas alkohol, dan vila tebing menghadap samudra.",
        bestDay: "Momen Romantis Senja", serviceType: "100% Halal Fine Dining",
        articleHeading: "Jamuan senja romantis di atas tebing dan lembah hijau Bali dengan jaminan 100% halal.",
        articleP1: "Bagi pasangan bulan madu dari Timur Tengah, momen makan malam privat saat matahari terbenam adalah puncak kemewahan perjalanan di Pulau Dewata.",
        articleP2: "Labbaek Indonesia menyiapkan reservasi eksklusif pada teras vila privat maupun restoran tepi pantai terpilih yang menyajikan hidangan laut segar dan menu halal bebas alkohol dalam suasana penuh privasi.",
        features: ["Jamuan makan malam halal romantis & minuman non-alkohol", "Vila infinity pool privat menghadap lembah atau samudra", "Antar-jemput eksklusif dengan sopir pribadi berbahasa Arab", "Pengaturan kejutan bulan madu (honeymoon setup) sesuai permintaan"],
        seasons: [
          { period: "Mei — Oktober", price: "Paket 9H8M · 4.751 SAR", note: "Langit senja jingga keemasan terbaik di sepanjang pesisir selatan Bali.", img: "assets/images/cta-sunset.jpg" },
          { period: "Sepanjang Tahun", price: "Mulai 4.249 SAR", note: "Teras makan malam tertutup di Ubud yang nyaman di segala musim.", img: "assets/images/halal-dining.jpg" },
          { period: "Paket Custom Couple", price: "Konsultasi WhatsApp", note: "Dapat dirancang khusus sesuai tanggal pernikahan dan preferensi vila Anda.", img: "assets/images/bali-villa.jpg" }
        ]
      }
    ],
    packages: [
      {
        slug: "8-day-jakarta-puncak-bali-vip", legacySlug: "7-day-bali-wellness-journey",
        title: "Paket VIP 8H7M Jakarta – Puncak – Bali", shortMeta: "8 Hari 7 Malam · Puncak, Bali & Jakarta",
        price: "Mulai 4.249 SAR", priceDetail: "4.249 SAR (Untuk 2 Orang)", idealFor: "Ideal untuk Keluarga VIP & Privasi Halal",
        rating: "4.90 (159)", tag: "Favorit Keluarga GCC",
        image: "assets/images/bali-villa.jpg", heroImage: "assets/images/hero-puncak.jpg", overviewImage: "assets/images/family-highland.jpg",
        summary: "Perpaduan sejuknya pegunungan Puncak, pesona pantai dan vila tertutup di Bali, serta wisata belanja & Masjid Istiqlal di Jakarta dengan pendampingan penuh tim berbahasa Arab.",
        overviewHeading: "Liburan lintas pulau yang tenang, terstruktur rapi, dan mengutamakan privasi keluarga Anda.",
        overviewText: "Dirancang khusus oleh PT. Labbaek Indonesia Group selama 8 hari 7 malam untuk 2 orang (dan dapat disesuaikan untuk keluarga besar), paket VIP ini menggabungkan kesegaran kabut pagi Puncak, petualangan budaya serta vila kolam renang tertutup di Bali, hingga kemewahan urban Jakarta. Termasuk akomodasi hotel/vila mewah, kendaraan privat eksklusif dengan sopir berbahasa Arab, tiket penerbangan domestik sesuai program, sarapan harian, dan kartu SIM internet lokal gratis.",
        itineraryHeading: "Rangkaian perjalanan 8 hari Jakarta, Puncak & Bali",
        days: [
          { day: "Hari -01", title: "Penjemputan VIP Jakarta & Menuju Puncak", desc: "Penyambutan hangat oleh pemandu berbahasa Arab di Bandara Soekarno-Hatta, pembagian SIM lokal, dan perjalanan nyaman menuju vila sejuk Puncak.", img: "assets/images/vip-chauffeur.jpg" },
          { day: "Hari -02", title: "Taman Safari, Kebun Teh & Telaga Warna", desc: "Eksplorasi satwa dari mobil privat di Taman Safari Indonesia, hamparan kebun teh hijau, dan danau zamrud Telaga Warna dengan santap halal.", img: "assets/images/puncak-tea.jpg" },
          { day: "Hari -03", title: "Penerbangan ke Bali & Check-in Vila Privat", desc: "Transfer menuju bandara untuk penerbangan domestik ke Pulau Bali, dilanjutkan istirahat privat di vila berkolam renang tertutup penuh.", img: "assets/images/bali-villa.jpg" },
          { day: "Hari -04", title: "Terasering Ubud & Air Terjun Tropis", desc: "Menikmati udara segar persawahan Ubud, wisata alam air terjun jernih, ayunan lembah tropis, dan kuliner bersertifikat halal pilihan.", img: "assets/images/family-highland.jpg" },
          { day: "Hari -05", title: "Pantai Selatan Bali & Jamuan Senja Halal", desc: "Bersantai di pesisir pasir putih Bali, aktivitas air bahari keluarga, dan makan malam hidangan laut halal menghadap matahari terbenam.", img: "assets/images/halal-dining.jpg" },
          { day: "Hari -06", title: "Kembali ke Jakarta, Istiqlal & Mal Mewah", desc: "Terbang kembali ke Jakarta (Hari 6–8), mengunjungi kemegahan Masjid Istiqlal, belanja di Grand Indonesia/Plaza Indonesia, hingga pengantaran bandara.", img: "assets/images/jakarta-city.jpg" }
        ],
        highlights: [
          { title: "Privasi vila kolam tertutup", desc: "Akomodasi aman dan tertutup rapat yang menjamin kenyamanan penuh bagi keluarga dan wanita berhijab." },
          { title: "Sopir fasih berbahasa Arab", desc: "Komunikasi hangat tanpa kendala bahasa sepanjang perjalanan di Jakarta, Puncak, hingga Bali." },
          { title: "100% makanan halal & ibadah", desc: "Kurasi restoran halal terpercaya serta kemudahan akses masjid bersih di setiap rute wisata." },
          { title: "Tiket domestik & SIM gratis", desc: "Termasuk koordinasi penerbangan domestik Jakarta–Bali, sarapan harian, dan kartu SIM internet lokal." }
        ]
      },
      {
        slug: "9-day-puncak-bali-honeymoon",
        title: "Paket Honeymoon 9H8M Puncak & Bali", shortMeta: "9 Hari 8 Malam · Puncak, Bali & Jakarta",
        price: "Mulai 4.751 SAR", priceDetail: "4.751 SAR (Untuk 2 Orang)", idealFor: "Ideal untuk Pasangan Pengantin Baru",
        rating: "4.95 (159)", tag: "Honeymoon Eksklusif",
        image: "assets/images/halal-dining.jpg", heroImage: "assets/images/cta-sunset.jpg", overviewImage: "assets/images/halal-dining.jpg",
        summary: "Perjalanan romantis 9 hari 8 malam khusus pasangan yang memadukan kabut sejuk pegunungan Puncak, vila kolam renang privat di Ubud Bali, dan kenyamanan bintang lima Jakarta.",
        overviewHeading: "Momen bulan madu tropis yang intim, tenang, dan terjaga sepenuhnya dalam balutan layanan halal.",
        overviewText: "Paket 9 hari 8 malam seharga 4.751 Riyal Saudi (SAR) untuk 2 orang ini dirancang khusus bagi pasangan pengantin baru dari Timur Tengah. Ritme perjalanan dibuat santai tanpa terburu-buru, memprioritaskan vila romantis berkolam renang pribadi yang tertutup penuh, transportasi privat yang aman, serta pengalaman makan malam senja bebas alkohol.",
        itineraryHeading: "Rangkaian bulan madu 9 hari Puncak, Bali & Jakarta",
        days: [
          { day: "Hari -01", title: "Ketibaan Romantis & Dataran Tinggi Puncak", desc: "Penjemputan privat di Bandara Soekarno-Hatta menuju resor pegunungan sejuk di Puncak dengan suasana kabut sore.", img: "assets/images/vip-chauffeur.jpg" },
          { day: "Hari -02", title: "Perkebunan Teh & Danau Pegunungan", desc: "Jalan santai berdua di hamparan kebun teh hijau Puncak, Telaga Warna, dan makan siang halal menghadap lembah.", img: "assets/images/family-highland.jpg" },
          { day: "Hari -03", title: "Terbang ke Bali & Vila Kolam Privat Ubud", desc: "Penerbangan menuju Bali dan sambutan hangat di vila bulan madu tertutup dengan kolam renang pribadi.", img: "assets/images/bali-villa.jpg" },
          { day: "Hari -04", title: "Pagi Santai di Vila & Panorama Sawah Ubud", desc: "Menikmati privasi penuh di kolam renang vila, dilanjutkan tur sore ke terasering sawah hijau dan air terjun.", img: "assets/images/puncak-tea.jpg" },
          { day: "Hari -05", title: "Senja Tebing Samudra & Halal Candlelight", desc: "Menjelajahi pantai pesisir selatan Bali ditutup dengan makan malam halal romantis di saat matahari terbenam.", img: "assets/images/halal-dining.jpg" },
          { day: "Hari -06", title: "Belanja Mewah Jakarta & Kepulangan VIP", desc: "Melanjutkan Hari 6–9 dengan waktu santai di Bali, terbang ke Jakarta untuk belanja butik Plaza Indonesia & pengantaran bandara.", img: "assets/images/jakarta-city.jpg" }
        ],
        highlights: [
          { title: "Suasana bulan madu intim", desc: "Jadwal santai tidak melelahkan dengan waktu luang lebih panjang untuk menikmati vila privat berdua." },
          { title: "Kolam renang tertutup penuh", desc: "Privasi mutlak bagi pasangan Muslim tanpa gangguan pandangan dari luar vila." },
          { title: "Jamuan halal romantis", desc: "Rekomendasi fine dining halal dan hidangan laut segar dengan pemandangan lembah serta pantai." },
          { title: "Pendampingan VIP 24/7", desc: "Sopir pribadi berbahasa Arab dan tim layanan pelanggan yang siaga setiap saat." }
        ]
      },
      {
        slug: "7-day-puncak-bali-jakarta",
        title: "Paket Eksklusif 7H6M Puncak – Bali – Jakarta", shortMeta: "7 Hari 6 Malam · Puncak, Bali & Jakarta",
        price: "Mulai 3.956 SAR", priceDetail: "3.956 SAR (Untuk 2 Orang)", idealFor: "Ideal untuk Liburan Ringkas 3 Destinasi",
        rating: "4.90 (159)", tag: "Best Value VIP",
        image: "assets/images/puncak-tea.jpg", heroImage: "assets/images/puncak-tea.jpg", overviewImage: "assets/images/bali-villa.jpg",
        summary: "Eksplorasi ringkas dan eksklusif selama 7 hari 6 malam mencakup tiga ikon utama Indonesia: kesejukan Puncak, pesona tropis Bali, dan kemegahan ibu kota Jakarta.",
        overviewHeading: "Tiga destinasi terbaik Indonesia dalam satu rangkaian perjalanan 7 hari yang efisien dan nyaman.",
        overviewText: "Dengan harga resmi mulai 3.956 Riyal Saudi (SAR) untuk 2 orang, paket 7 hari 6 malam ini memberikan pengalaman komplit tanpa repot mengurus transportasi maupun penerbangan antarpulau sendiri. Seluruh detail hotel/vila, sopir berbahasa Arab, dan kebutuhan halal keluarga telah disiapkan.",
        itineraryHeading: "Rangkaian perjalanan 7 hari Puncak, Bali & Jakarta",
        days: [
          { day: "Hari -01", title: "Tiba di Jakarta & Menuju Puncak", desc: "Penjemputan VIP di bandara internasional Jakarta, kartu SIM gratis, dan transfer langsung menuju udara sejuk Puncak.", img: "assets/images/vip-chauffeur.jpg" },
          { day: "Hari -02", title: "Wisata Alam Puncak & Kebun Teh", desc: "Menikmati panorama hijau perkebunan teh, air terjun/danau pegunungan, dan santap kuliner halal Timur Tengah/Lokal.", img: "assets/images/puncak-tea.jpg" },
          { day: "Hari -03", title: "Penerbangan Domestik menuju Pulau Bali", desc: "Perjalanan menuju bandara Jakarta untuk terbang ke Bali dan check-in di akomodasi pilihan yang nyaman & privat.", img: "assets/images/bali-villa.jpg" },
          { day: "Hari -04", title: "Eksplorasi Budaya & Alam Hijau Bali", desc: "Mengunjungi lanskap terasering Ubud, dataran tinggi Kintamani/air terjun, serta pusat kerajinan dan kuliner halal.", img: "assets/images/family-highland.jpg" },
          { day: "Hari -05", title: "Pesisir Pantai Bali & Terbang ke Jakarta", desc: "Menikmati pantai selatan Bali sebelum penerbangan sore kembali menuju hotel bintang lima di pusat kota Jakarta.", img: "assets/images/cta-sunset.jpg" },
          { day: "Hari -06", title: "Wisata Kota Jakarta & Kepulangan (Hari 6–7)", desc: "Kunjungan ke Masjid Istiqlal, belanja oleh-oleh premium di Grand Indonesia, dan transfer tepat waktu ke bandara.", img: "assets/images/jakarta-city.jpg" }
        ],
        highlights: [
          { title: "3 ikon wisata dalam 7 hari", desc: "Mencakup pegunungan Puncak, pantai Pulau Bali, dan pusat perbelanjaan mewah Jakarta." },
          { title: "Harga transparan & kompetitif", desc: "Mulai dari 3.956 SAR untuk 2 orang termasuk hotel/vila, mobil privat, dan sarapan harian." },
          { title: "Ramah keluarga Muslim", desc: "Waktu salat dan pilihan restoran halal selalu menjadi prioritas dalam susunan jadwal harian." },
          { title: "Komunikasi bahasa Arab lancar", desc: "Didampingi sopir dan tim profesional yang memahami budaya serta bahasa tamu Timur Tengah." }
        ]
      },
      {
        slug: "10-day-puncak-bali-nusa-penida",
        title: "Paket Royal 10H9M Bali & Nusa Penida", shortMeta: "10 Hari 9 Malam · Puncak, Bali, Nusa Penida & Jakarta",
        price: "Mulai 4.950 SAR", priceDetail: "4.950 SAR (Untuk 2 Orang)", idealFor: "Paket Terpopuler · Eksplorasi Menyeluruh",
        rating: "5.00 (Populer)", tag: "Paket Terpopuler",
        image: "assets/images/nusa-penida.jpg", heroImage: "assets/images/nusa-penida.jpg", overviewImage: "assets/images/cta-sunset.jpg",
        summary: "Paket populer 10 hari 9 malam dari Labbaek Indonesia yang memadukan kesejukan Puncak, vila privat Bali, penjelajahan eksotis Pulau Nusa Penida, dan kemewahan Jakarta.",
        overviewHeading: "Petualangan tropis paling lengkap termasuk tur eksklusif tebing samudra Pulau Nusa Penida.",
        overviewText: "Berlabel POPULAR di katalog resmi Labbaek Indonesia (4.950 SAR untuk 2 orang), perjalanan 10 hari 9 malam ini memberi keleluasaan penuh bagi pasangan maupun keluarga untuk menikmati Puncak secara mendalam, bersantai di vila privat Bali, menyeberang ke surga pesisir Nusa Penida, serta berbelanja nyaman di Jakarta.",
        itineraryHeading: "Sorotan perjalanan 10 hari Puncak, Bali & Nusa Penida",
        days: [
          { day: "Hari -01", title: "Penyambutan Bandara & Istirahat di Puncak", desc: "Ketibaan VIP di Jakarta dan transfer menuju vila pegunungan Puncak untuk melepas penat penerbangan.", img: "assets/images/vip-chauffeur.jpg" },
          { day: "Hari -02", title: "Eksplorasi Penuh Taman Safari & Puncak", desc: "Dua hari penuh (Hari 2–3) menikmati Taman Safari, Telaga Warna, kebun teh, dan air terjun sejuk Bogor.", img: "assets/images/puncak-tea.jpg" },
          { day: "Hari -03", title: "Terbang ke Bali & Vila Kolam Renang Tertutup", desc: "Penerbangan menuju Bali (Hari 4–5) dilanjutkan bersantai di vila kolam renang privat dan tur alam Ubud.", img: "assets/images/bali-villa.jpg" },
          { day: "Hari -04", title: "Ekspedisi Privat Pulau Nusa Penida", desc: "Penyeberangan kapal cepat menuju Pulau Nusa Penida (Hari 6) menikmati panorama tebing Kelingking & teluk pirus.", img: "assets/images/nusa-penida.jpg" },
          { day: "Hari -05", title: "Hari Bebas di Vila & Kuliner Senja Bali", desc: "Waktu santai menikmati fasilitas vila privat, spa halal, dan makan malam tepi pantai Bali (Hari 7–8).", img: "assets/images/halal-dining.jpg" },
          { day: "Hari -06", title: "Jakarta Luxury Shopping & Kepulangan", desc: "Terbang ke Jakarta (Hari 9–10) untuk wisata Masjid Istiqlal, Ancol/mal bintang lima, dan pengantaran bandara.", img: "assets/images/jakarta-city.jpg" }
        ],
        highlights: [
          { title: "Termasuk Pulau Nusa Penida", desc: "Menjelajahi ikon pantai tebing kapur paling terkenal di Bali dengan pengaturan kapal & mobil privat." },
          { title: "Durasi 10 hari yang leluasa", desc: "Kombinasi seimbang antara petualangan alam dan waktu istirahat tenang di vila privat." },
          { title: "Layanan VIP dari awal-akhir", desc: "Tim kami memantau kenyamanan Anda 24 jam penuh sejak mendarat hingga kembali terbang pulang." },
          { title: "Fleksibel tambah anggota", desc: "Dapat disesuaikan untuk pasangan maupun keluarga dengan anak-anak dan kendaraan van besar." }
        ]
      },
      {
        slug: "private-villas-chauffeur-b2b",
        title: "Vila Kolam Tertutup, Sopir Arab & Mitra B2B", shortMeta: "Layanan Custom · Puncak, Bali, Lombok, Bintan & Bandung",
        price: "Penawaran Custom", priceDetail: "Harga Fleksibel & Tarif Mitra B2B", idealFor: "Keluarga Besar, Sewa Harian & Agen Travel GCC",
        rating: "4.95 (VIP & DMC)", tag: "Custom & Mitra B2B",
        image: "assets/images/vip-chauffeur.jpg", heroImage: "assets/images/bintan-resort.jpg", overviewImage: "assets/images/lombok-gili.jpg",
        summary: "Pemesanan khusus vila mewah berkolam renang tertutup penuh, sewa armada MPV + sopir berbahasa Arab, serta kemitraan resmi Land Operator / DMC bagi biro perjalanan Timur Tengah.",
        overviewHeading: "Solusi fleksibel untuk penyewaan vila tertutup, armada sopir berbahasa Arab, dan kemitraan B2B resmi.",
        overviewText: "Selain paket lengkap, PT. Labbaek Indonesia Group melayani kebutuhan modular bagi keluarga mandiri maupun kemitraan Business-to-Business (فرصة تعاون سياحي B2B في إندونيسيا) untuk agen perjalanan di Arab Saudi, UEA, Kuwait, Qatar, Bahrain, dan Oman dengan dukungan badan hukum PT resmi di Jakarta.",
        itineraryHeading: "Cakupan layanan modular VIP & kemitraan DMC",
        days: [
          { day: "Layanan -01", title: "Vila Kolam Renang Tertutup (Hijab-Friendly)", desc: "Kurasi vila privat dengan kolam renang tertutup rapat di Puncak, Ubud/Seminyak Bali, Lombok/Gili, dan Pulau Bintan.", img: "assets/images/bali-villa.jpg" },
          { day: "Layanan -02", title: "Armada Mobil Keluarga & Sopir Bahasa Arab", desc: "Penyediaan MPV/van wisata bersih dan nyaman dengan sopir ramah yang fasih berbahasa Arab & menguasai medan.", img: "assets/images/vip-chauffeur.jpg" },
          { day: "Layanan -03", title: "Ekstensi Pulau Lombok & Kepulauan Gili", desc: "Pengaturan liburan halal di Pulau Seribu Masjid Lombok, vila pantai Gili, dan air terjun kaki Gunung Rinjani.", img: "assets/images/lombok-gili.jpg" },
          { day: "Layanan -04", title: "Ekstensi Resor Mewah Pulau Bintan", desc: "Penjemputan VIP terminal feri dari Singapura, vila resor tertutup, dan rekreasi keluarga Treasure Bay Bintan.", img: "assets/images/bintan-resort.jpg" },
          { day: "Layanan -05", title: "Rute Darat Jakarta – Puncak – Bandung", desc: "Perjalanan darat fleksibel menjelajahi Kawah Putih Ciwidey, Lembang Bandung, Puncak Bogor, dan belanja Jakarta.", img: "assets/images/bandung-crater.jpg" },
          { day: "Layanan -06", title: "Ground Handling B2B Agen Travel GCC", desc: "Layanan DMC satu pintu berbadan hukum PT. LABBAEK INDONESIA GROUP dengan tarif kompetitif & bantuan lapangan 24/7.", img: "assets/images/jakarta-city.jpg" }
        ],
        highlights: [
          { title: "Badan hukum PT resmi", desc: "Operasional legal di bawah PT. LABBAEK INDONESIA GROUP yang berkantor pusat di Kebon Jeruk, Jakarta Barat." },
          { title: "Kurasi vila terverifikasi", desc: "Tim kami memastikan tingkat privasi kolam renang sehingga benar-benar aman bagi keluarga konservatif." },
          { title: "Armada & sopir teruji", desc: "Dipuji langsung dalam 159+ ulasan Google Maps karena keramahan dan penguasaan rute wisata." },
          { title: "Dukungan mitra B2B 24 jam", desc: "Penanganan tamu VIP atas nama agen perjalanan mitra dari negara-negara Teluk secara profesional." }
        ]
      }
    ]
  },

  /* ========================================================================
     ARABIC TRANSLATION (العربية — RTL Authentic Gulf Hospitality Copy)
     ======================================================================== */
  ar: {
    langName: "العربية",
    brandNav: "لبيك إندونيسيا",
    heroWordmark: "لبيك",
    nav: {
      home: "الرئيسية",
      destination: "الوجهات",
      package: "الباقات",
      about: "من نحن",
      contact: "اتصل بنا",
      cta: "ابدأ الاستكشاف"
    },
    home: {
      title: "لبيك إندونيسيا للسفر والسياحة | سياحة عائلية حلال فاخرة في إندونيسيا",
      heroHeading: "رحلات حلال خاصة صُممت لعائلات الشرق الأوسط الباحثة عن الفخامة والخصوصية.",
      heroBtn: "استكشف الوجهات",
      heroCardTitle: "خطط لعطلتك الفاخرة (VIP)",
      heroCardSub: "باقات سياحية عائلية حلال، فلل بمسابح مغلقة، وسائقون يتحدثون العربية على مدار الساعة",
      aboutLead: "تقدم شركة لبيك إندونيسيا (PT. LABBAEK INDONESIA GROUP) تجارب سفر حلال حصرية لضيوفنا الكرام من الخليج والشرق الأوسط، مع أولوية مطلقة لخصوصية العائلة وفلل مغلقة ومرافقة فريق يتقن العربية.",
      aboutBtn: "عن لبيك إندونيسيا",
      stats: [
        { target: "41", suffix: "K+", label: "متابع عبر إنستغرام" },
        { target: "159", suffix: "+", label: "تقييم 4.9 في خرائط جوجل" },
        { target: "10", suffix: "+", label: "سنوات خبرة في السياحة الحلال" }
      ],
      destHeading: "وجهات ساحرة لرحلات عائلية لا تُنسى.",
      destSub: "من نسمات الجبال الباردة في بونشاك إلى الفلل المغلقة في بالي ولومبوك وجزيرة بنتان.",
      destBtn: "استكشف الوجهات",
      pkgBadge: "باقاتنا السياحية",
      pkgHeading: "باقات سياحية فاخرة مع مرونة كاملة في التفاصيل.",
      pkgSub: "اختر من باقاتنا الحصرية المصممة للعائلات والأزواج، وخصص المدة ونوع الفلل والأنشطة لتناسب تفضيلاتك بكل راحة.",
      pkgBtn: "تصفح جميع الباقات",
      serviceBadge: "خدماتنا",
      serviceHeading: "خدمات سياحية متكاملة في مكان واحد لكل رحلة استثنائية.",
      services: [
        { num: "01", title: "باقات سياحية عائلية فاخرة (VIP Halal Family Tours)", desc: "باقات عائلية خاصة تجمع بين بونشاك وبالي وجاكرتا (7 و8 و9 و10 أيام) شاملة الاستقبال بالمطار، الطيران الداخلي، الإفطار اليومي، وشريحة إنترنت محلية.", img: "assets/images/puncak-tea.jpg" },
        { num: "02", title: "باقات شهر العسل والرحلات الرومانسية الخاصة", desc: "مصممة خصيصاً للعرسان من الشرق الأوسط، تجمع بين هدوء جبال بونشاك ومدرجات أوبود وفلل المسابح الخاصة المغلقة وعشاء رومانسي حلال.", img: "assets/images/halal-dining.jpg" },
        { num: "03", title: "تأجير الفلل المغلقة والمنتجعات الفاخرة", desc: "توفير فلل فخمة بمسابح خاصة ومغلقة بالكامل عن الأنظار في بونشاك وبالي ولومبوك وجزر جيلي وبنتان لضمان راحة العائلات والمحجبات.", img: "assets/images/bali-villa.jpg" },
        { num: "04", title: "سيارة خاصة مع سائق عربي وتعاون وكالات B2B", desc: "أسطول سيارات عائلية فخمة مع سائقين ومرشدين يتقنون العربية، بالإضافة إلى شراكات B2B رسمية مع مكاتب السياحة في السعودية والإمارات والكويت وقطر.", img: "assets/images/vip-chauffeur.jpg" }
      ],
      expBadge: "تجارب السفر",
      expHeading: "اختر أجواء العطلة التي تتوق لعيشها مع أحبائك.",
      expSub: "لكل عائلة حلم مختلف في السفر. اختر التجربة الأقرب لقلبك وسنتولى ترتيب كافة التفاصيل بإتقان.",
      experiences: [
        { num: "01", title: "فلل بمسابح مغلقة تماماً", desc: "خصوصية مطلقة بحدائق وأسوار عالية تمنح العائلات والنساء المحجبات حرية كاملة للاسترخاء والسباحة.", img: "assets/images/bali-villa.jpg" },
        { num: "02", title: "الفردوس الأخضر والجبال", desc: "هواء بارد وضباب صباحي فوق مزارع الشاي في بونشاك وكاواه بوتيه في باندونغ بعيداً عن حرارة المدن.", img: "assets/images/puncak-tea.jpg" },
        { num: "03", title: "ضمان الحلال 100%", desc: "مطاعم معتمدة حلال ومأكولات شرقية وإندونيسية شهية مع سهولة الوصول للمساجد والمصليات في كل وجهة.", img: "assets/images/halal-dining.jpg" },
        { num: "04", title: "جزر وشواطئ حلال هادئة", desc: "رمال بيضاء نقية ومياه فيروزية في لومبوك (جزيرة الألف مسجد) وجزر جيلي وبالي وبحيرة بنتان.", img: "assets/images/lombok-gili.jpg" },
        { num: "05", title: "فخامة جاكرتا والتسوق", desc: "زيارة مسجد الاستقلال، وأرقى المجمعات التجارية مثل بلازا وغراند إندونيسيا، وترفيه أنشول العائلي.", img: "assets/images/jakarta-city.jpg" },
        { num: "06", title: "سائق ومرشد يتحدث العربية", desc: "سائقون ودودون يتقنون العربية ويعرفون أفضل الوجهات والمسارات في جميع أنحاء إندونيسيا.", img: "assets/images/vip-chauffeur.jpg" }
      ],
      chooseBadge: "لماذا نحن",
      chooseHeading: "الطمأنينة والخصوصية العائلية في كل لحظة من رحلتك.",
      chooseSub: "شعارنا «سعادتكم أولويتنا» نترجمه بتعامل راقٍ وتواصل مستمر على مدار الساعة طوال فترة إقامتكم في إندونيسيا.",
      chooseBtn: "استكشف الباقات",
      chooseItems: [
        { title: "خصوصية مطلقة للعائلات والمحجبات", desc: "نضع خصوصية عائلتك في المقام الأول من خلال فلل ذات مسابح خاصة مغلقة بالكامل ووسائل نقل حصرية." },
        { title: "سائقون ومرشدون يتقنون العربية", desc: "تواصل دافئ وواضح وسلس باللغة العربية منذ لحظة استقبالك في المطار وحتى مغادرتك." },
        { title: "خدمة شاملة 24/7 في كل الأوقات", desc: "ترتيب الطيران الداخلي والفنادق والفلل وشريحة الإنترنت المجانية مع دعم فوري عبر واتساب 24 ساعة." },
        { title: "تقييم 4.9/5 من 159+ مراجعة موثقة", desc: "سمعة ممتازة في خرائط جوجل وثقة متواصلة من العائلات الخليجية ووكالات السفر الشريكة." }
      ],
      galleryBadge: "معرض الصور",
      galleryHeading: "لحظات استثنائية تجعل رحلتك في إندونيسيا لا تُنسى.",
      gallerySlides: [
        { img: "assets/images/puncak-tea.jpg", badge: "مرتفعات بونشاك" },
        { img: "assets/images/bali-villa.jpg", badge: "فلل بالي المغلقة" },
        { img: "assets/images/lombok-gili.jpg", badge: "جزر جيلي ولومبوك" },
        { img: "assets/images/bintan-resort.jpg", badge: "بحيرة جزيرة بنتان" },
        { img: "assets/images/jakarta-city.jpg", badge: "مسجد الاستقلال جاكرتا" },
        { img: "assets/images/halal-dining.jpg", badge: "مطاعم حلال فاخرة" },
        { img: "assets/images/nusa-penida.jpg", badge: "جزيرة نوسا بينيدا" }
      ],
      testiBadge: "آراء ضيوفنا",
      testiHeading: "من أول استشارة حتى عودتكم بأجمل الذكريات."
    },
    destPage: {
      title: "وجهات السياحة الحلال في إندونيسيا | لبيك إندونيسيا",
      heroTitle: "اكتشف أروع الوجهات الحلال في إندونيسيا",
      heroSub: "استكشف الجبال الخضراء الباردة، والجزر الاستوائية الصافية، والفلل ذات المسابح المغلقة المصممة لراحة عائلتك.",
      heroBtn: "تصفح الوجهات",
      badge: "جميع الوجهات",
      heading: "استكشف جميع وجهاتنا",
      sub: "اختر المنطقة التي تناسب حلم عطلتك القادمة من بين أبرز وجهات السياحة العائلية وشهر العسل في إندونيسيا.",
      tabs: [
        { id: "all", label: "الكل" },
        { id: "jawa", label: "جاوة وبونشاك" },
        { id: "bali", label: "بالي ونوسا بينيدا" },
        { id: "kepulauan", label: "لومبوك وبنتان" }
      ],
      detailHeroBtn: "عرض جميع الباقات",
      detailFeaturesHeading: "المزايا والخدمات المشمولة:",
      detailBestTimeHeading: "أفضل أوقات الزيارة",
      detailMoreHeading: "اكتشف المزيد من الوجهات الساحرة"
    },
    pkgPage: {
      title: "باقات السياحة الحلال وشهر العسل | لبيك إندونيسيا",
      heroTitle: "اختر باقة السفر المثالية لعطلتك في إندونيسيا",
      heroSub: "باقات VIP عائلية وشهر عسل بأسعار واضحة بالريال السعودي، شاملة الفنادق والفلل الخاصة والسيارة والسائق المتحدث بالعربية.",
      heroBtn: "تعرف علينا",
      badge: "باقات السفر",
      heading: "استكشف باقاتنا السياحية الفاخرة",
      sub: "تشمل باقاتنا عموماً الإقامة الفاخرة، سيارة خاصة مع سائق يتحدث العربية، الطيران الداخلي حسب البرنامج، الإفطار اليومي، وشريحة إنترنت مجانية.",
      cardBtn: "عرض تفاصيل الباقة",
      detailDestBtn: "عرض جميع الوجهات",
      detailWaBtn: "احجز عبر واتساب",
      detailJourneyBadge: "مميزات الباقة",
      detailJourneyHeading: "هذه الباقة مثالية للمسافرين الذين يبحثون عن:",
      detailJourneyBtn: "استكشف الوجهات",
      detailRelatedHeading: "باقات أخرى قد تعجبك"
    },
    aboutPage: {
      title: "من نحن — PT. LABBAEK INDONESIA GROUP | لبيك إندونيسيا للسياحة",
      heroBadge: "عن لبيك إندونيسيا",
      heroTitle: "سعادتكم أولويتنا في كل خطوة",
      heroSub: "«سعادتكم أولويتنا | You Are Happy, Our Priority» — من التخطيط المسبق حتى المغادرة، يتولى فريق شركة لبيك إندونيسيا كافة التفاصيل لتنعم وعائلتك برحلة هادئة ومترفة.",
      heroBtn1: "تواصل معنا",
      heroBtn2: "استكشف الوجهات",
      storyBadge: "قصتنا وهويتنا",
      storyHeading: "شركة سياحة رسمية في جاكرتا متخصصة في خدمة ضيوف الشرق الأوسط.",
      storyP1: "نحن شركة سياحية رسمية مسجلة تحت كيان PT. LABBAEK INDONESIA GROUP ومقرنا الرئيسي في كيبون جيروك – غرب جاكرتا. نكرس جهودنا لخدمة العائلات والأزواج من المملكة العربية السعودية والإمارات والكويت وقطر والبحرين وعُمان.",
      storyP2: "مع خبرة تتجاوز عشر سنوات في قطاع الضيافة والسياحة الحلال، نوفر فللًا خاصة بمسابح مغلقة، سيارات عائلية حديثة مع سائقين يتحدثون العربية بطلاقة، بالإضافة إلى خدمات التعاون السياحي (B2B / DMC) لوكالات السفر في دول الخليج.",
      storyBtn: "استكشف الباقات",
      catBadge: "فئات خدماتنا",
      catHeading: "اختر نمط الرحلة الذي يناسب عائلتك وتطلعاتك.",
      catSub: "من الباقات العائلية الفاخرة وشهر العسل إلى الفلل المغلقة وشراكات مكاتب السفر الخليجية.",
      catBtn: "استكشف هذه الخدمة",
      categories: [
        { num: "01", title: "سياحة عائلية VIP", desc: "برامج عائلية من 7 إلى 10 أيام تشمل بونشاك وبالي وجاكرتا مع سيارة حصرية وسائق يتحدث العربية.", img: "assets/images/family-highland.jpg", route: "package/7-day-bali-wellness-journey/?slug=8-day-jakarta-puncak-bali-vip" },
        { num: "02", title: "باقات شهر العسل", desc: "رحلات رومانسية خاصة للعرسان بفلل مسابح مغلقة وإطلالات جبلية واستوائية ساحرة وعشاء حلال فاخر.", img: "assets/images/halal-dining.jpg", route: "package/7-day-bali-wellness-journey/?slug=9-day-puncak-bali-honeymoon" },
        { num: "03", title: "فلل بمسابح مغلقة", desc: "مجموعة مختارة من أفخم الفلل المغلقة تماماً لضمان الخصوصية الكاملة في بونشاك وبالي ولومبوك وبنتان.", img: "assets/images/bali-villa.jpg", route: "package/7-day-bali-wellness-journey/?slug=private-villas-chauffeur-b2b" },
        { num: "04", title: "جبال بونشاك وباندونغ", desc: "حديقة سفاري ومزارع الشاي وبحيرة تيلاجا وارنا في بونشاك وفوهة كاواه بوتيه الباردة في باندونغ.", img: "assets/images/puncak-tea.jpg", route: "destination/santorini-private-escape/?slug=puncak-highland-private-escape" },
        { num: "05", title: "جزر لومبوك وبنتان", desc: "أفضل وجهة سياحية حلال في العالم بجزيرة لومبوك وجزر جيلي ومنتجعات جزيرة بنتان الفاخرة.", img: "assets/images/lombok-gili.jpg", route: "destination/santorini-private-escape/?slug=lombok-gili-halal-haven" },
        { num: "06", title: "شراكات B2B للوكالات", desc: "فرصة تعاون سياحي B2B في إندونيسيا لمكاتب وشركات السياحة الخليجية بأسعار تنافسية وتشغيل رسمي.", img: "assets/images/vip-chauffeur.jpg", route: "contact/" }
      ],
      marqueeText: "بونشاك ✦ بالي ✦ لومبوك ✦ بنتان ✦ جاكرتا ✦ باندونغ ✦",
      routeBadge: "مسار رحلتك معنا",
      routeHeading: "كيف تنطلق رحلتك مع لبيك، خطوة بخطوة.",
      routeSub: "مرر للأسفل أو اختر أي محطة لمتابعة تفاصيل تجربتك السلسة من أول رسالة حتى العودة بسلام.",
      stops: [
        { num: "01", eyebrow: "المحطة 01 · الاستشارة", title: "تواصل فوري عبر واتساب", img: "assets/images/jakarta-city.jpg" },
        { num: "02", eyebrow: "المحطة 02 · التخطيط", title: "تخصيص الفلل والجدول", img: "assets/images/bali-villa.jpg" },
        { num: "03", eyebrow: "المحطة 03 · الوصول", title: "استقبال VIP في المطار", img: "assets/images/vip-chauffeur.jpg" },
        { num: "04", eyebrow: "المحطة 04 · الاستمتاع", title: "جولات حلال ممتعة", img: "assets/images/puncak-tea.jpg" },
        { num: "05", eyebrow: "المحطة 05 · الذكريات", title: "عودة مليئة بالسعادة", img: "assets/images/family-highland.jpg" }
      ],
      whyBadge: "لماذا لبيك إندونيسيا",
      whyHeading: "لماذا يختار المسافرون من الخليج لبيك إندونيسيا",
      whySub: "تقييم 4.9 من 5 بناءً على 159 مراجعة في خرائط جوجل يعكس التزامنا بالتعامل الراقي والدقة والخصوصية.",
      whyBtn: "تصفح الباقات",
      whyCards: [
        { title: "خصوصية كاملة وليست رحلات جماعية", desc: "سيارات عائلية خاصة بكم فقط وفلل مغلقة تمنحكم راحة تامة طوال أيام العطلة." },
        { title: "فريق وسائقون يتحدثون العربية", desc: "تواصل سهل وواضح باللغة العربية من مرحلة الحجز وحتى نهاية الرحلة." },
        { title: "اختيار دقيق للفلل والمطاعم الحلال", desc: "نتحقق من معايير الحلال ونظافة أماكن الصلاة ومستوى الفنادق والفلل في كل مدينة." },
        { title: "شركة مرخصة ودعم 24 ساعة", desc: "كيان قانوني رسمي PT. LABBAEK INDONESIA GROUP في جاكرتا مع خدمة عملاء على مدار الساعة." }
      ],
      journeysBadge: "رحلات نصممها بشغف",
      journeysHeading: "أجواء استوائية وجبلية نصنع منها ذكرياتك",
      journeysSub: "نجمع بين جمال الطبيعة الإندونيسية الساحرة وأصالة الضيافة الإسلامية الراقية.",
      journeys: [
        { title: "ضباب الصباح في بونشاك", desc: "مزارع الشاي الخضراء وبحيرة تيلاجا وارنا ونسيم الجبال البارد.", img: "assets/images/puncak-tea.jpg", route: "destination/santorini-private-escape/?slug=puncak-highland-private-escape" },
        { title: "فلل أوبود المغلقة", desc: "مسابح خاصة محاطة بالطبيعة الخضراء مع خصوصية كاملة في بالي.", img: "assets/images/bali-villa.jpg", route: "destination/santorini-private-escape/?slug=ubud-bali-secluded-villa" },
        { title: "جزر حلال هادئة", desc: "رمال جزر جيلي ولومبوك البيضاء وبحيرة تريجر باي في جزيرة بنتان.", img: "assets/images/lombok-gili.jpg", route: "destination/santorini-private-escape/?slug=lombok-gili-halal-haven" },
        { title: "فخامة العاصمة جاكرتا", desc: "مسجد الاستقلال وأرقى مراكز التسوق وفنادق الخمس نجوم والمطاعم الحلال.", img: "assets/images/jakarta-city.jpg", route: "destination/santorini-private-escape/?slug=jakarta-urban-vip-istiqlal" }
      ]
    },
    contactPage: {
      title: "اتصل بنا وتعاون B2B | لبيك إندونيسيا — جاكرتا الغربية",
      heroBadge: "اتصل بنا",
      heroTitle: "لنخطط لرحلتك القادمة في إندونيسيا",
      heroSub: "سواء كنت تخطط لعطلة عائلية أو شهر عسل أو تبحث عن تعاون سياحي B2B في إندونيسيا، فريقنا الناطق بالعربية مستعد للرد عليك على مدار 24 ساعة.",
      heroBtn: "أرسل استفسارك",
      touchBadge: "قنوات التواصل",
      touchHeading: "يسعدنا سماع تفاصيل رحلتك القادمة.",
      touchSub: "تواصل مع المقر الرئيسي لشركة PT. LABBAEK INDONESIA GROUP في أي وقت عبر القنوات الرسمية.",
      cards: [
        { label: "واتساب والهاتف", value: "+62 859-5984-4222", note: "استشارة بالعربية والإنجليزية · 24 ساعة", linkText: "تواصل عبر واتساب ←", href: "https://wa.me/6285959844222", external: true },
        { label: "البريد والكتالوج الرسمي", value: "info@labbaekindonesia.id", note: "كتالوج واتساب: wa.me/labbaek_indonesia", linkText: "أرسل بريداً إلكترونياً ←", href: "mailto:info@labbaekindonesia.id", featured: true },
        { label: "المقر الرئيسي في جاكرتا", value: "Jl. Arjuna Sel. No.37, Kebon Jeruk", note: "غرب جاكرتا، إندونيسيا 11530", linkText: "عرض الموقع على الخريطة ←", href: "https://www.google.com/maps/search/?api=1&query=Jl.+Arjuna+Sel.+No.37+Kebon+Jeruk+Jakarta+Barat+11530", external: true },
        { label: "ساعات العمل", value: "طوال الأسبوع، 24 ساعة", note: "تنسيق فوري بتوقيت دول الخليج", linkText: "احجز استشارة ←", href: "#Contact" }
      ],
      mapTopChip: "موقع المقر الرئيسي (المركز الرئيسي)",
      mapRoadLabel: "طريق كيبون جيروك · Jl. Arjuna Selatan",
      mapCityLabel: "غرب جاكرتا 11530",
      mapBottomSub: "شارع أرجونا سيلاتان رقم 37، كيبون جيروك، جاكرتا",
      officeBadge: "مكتبنا الرئيسي",
      officeHeading: "تفضل بزيارة مقرنا الرئيسي في غرب جاكرتا.",
      officeSub: "يقع المقر الرئيسي لشركة PT. LABBAEK INDONESIA GROUP في موقع استراتيجي في كيبون جيروك – غرب جاكرتا لتنسيق رحلات كبار الشخصيات واستقبال شركاء وكالات السفر B2B.",
      officeHours: [
        ["الإثنين – الجمعة (العمليات وواتساب)", "مفتوح 24 ساعة"],
        ["السبت – الأحد (متابعة الرحلات VIP)", "مفتوح 24 ساعة"],
        ["لغات الخدمة", "العربية · الإنجليزية · الإندونيسية"]
      ],
      officeBtn: "افتح في خرائط جوجل",
      formTitle: "مستعد لتصميم رحلة حلال فاخرة تناسب عائلتك؟",
      formSub: "من اختيار الفلل المغلقة والطيران الداخلي والسائق العربي وحتى عروض وكالات B2B، نعتني بكل تفصيلة بدقة.",
      fFirst: "الاسم الأول",
      fFirstPh: "أدخل اسمك الأول",
      fLast: "اسم العائلة أو المكتب*",
      fLastPh: "اسم العائلة أو وكالة السفر",
      fDate: "موعد السفر المتوقع*",
      fDateOpts: ["اختر الفترة المناسبة...", "إجازة الصيف (مايو – أغسطس)", "فصل الخريف (سبتمبر – نوفمبر)", "إجازة الشتاء (ديسمبر – فبراير)", "إجازة العيد / تاريخ مرن"],
      fContact: "البريد الإلكتروني أو رقم الواتساب*",
      fContactPh: "example@email.com / +966...",
      fType: "نوع الخدمة المطلوبة*",
      fTypeOpts: ["اختر الخدمة...", "باقة سياحية عائلية فاخرة (VIP)", "باقة شهر عسل خاصة (Honeymoon)", "حجز فيلا بمسبح خاص مغلق", "سيارة خاصة مع سائق يتحدث العربية", "تعاون سياحي B2B لوكالات السفر"],
      fBudget: "الباقة المفضلة / الميزانية*",
      fBudgetOpts: ["اختر الباقة المرجعية...", "باقة 7 أيام لشخصين — 3,956 ريال", "باقة 8 أيام لشخصين — 4,249 ريال", "باقة شهر العسل 9 أيام — 4,751 ريال", "الباقة الأكثر طلباً 10 أيام — 4,950 ريال", "برنامج عائلي مخصص / أسعار B2B"],
      fMsg: "ملاحظات وتفاصيل إضافية",
      fMsgPh: "أخبرنا بعدد الأفراد والوجهات المفضلة (بونشاك، بالي، لومبوك، بنتان، جاكرتا، باندونغ) وأي متطلبات خاصة بعائلتك...",
      fSubmit: "احجز استشارة مجانية الآن",
      fSuccessPrefix: "شكراً لتواصلك،",
      fSuccessBody: "تم تجهيز طلب الاستشارة الخاص بك بنجاح.",
      fSuccessWaCta: "أكمل المحادثة مباشرة عبر واتساب (+62 859-5984-4222) ←"
    },
    cta: {
      heading: "لحظات دافئة تجعل عطلة عائلتك تجربة استثنائية.",
      sub: "شركة لبيك إندونيسيا (PT. LABBAEK INDONESIA GROUP) تصمم رحلات حلال فاخرة وفلل مغلقة بمرافقة سائقين يتحدثون العربية في أروع وجهات إندونيسيا.",
      btn: "تواصل عبر واتساب"
    },
    footer: {
      newsletterLabel: "احصل على أحدث كتالوج للباقات العائلية الحلال",
      newsletterPh: "أدخل بريدك الإلكتروني",
      newsletterBtn: "إرسال",
      newsletterDone: "شكراً لك! سيرسل فريق لبيك إندونيسيا أحدث الكتالوجات إلى بريدك الإلكتروني.",
      copyright: "© 2026 PT. LABBAEK INDONESIA GROUP (لبيك إندونيسيا للسفر والسياحة). جميع الحقوق محفوظة.",
      locLink: "كيبون جيروك، جاكرتا الغربية",
      catLink: "كتالوج واتساب",
      b2bLink: "شراكات B2B",
      waSocial: "واتساب 24/7"
    },
    faqBadge: "الأسئلة الشائعة",
    faqHeading: "الأسئلة الأكثر شيوعاً",
    faqs: [
      { q: "هل الطعام والمرافق خلال الرحلة مضمونة حلال بنسبة 100%؟", a: "نعم، بكل تأكيد. نحن نتفهم تماماً أهمية المتطلبات الغذائية الحلال واحتياجات العبادة. نختار المطاعم المعتمدة حلال بدقة، ونضمن لك دائماً سهولة الوصول إلى مساجد ومصليات نظيفة في كل وجهة." },
      { q: "هل المرشدون والسائقون يتحدثون اللغة العربية بطلاقة؟", a: "بالطبع. سيرافقك سائقنا الخاص ومرشدنا السياحي المحترف الذي يتقن اللغة العربية بطلاقة، لضمان تواصل دافئ وسلس وبدون أي عوائق طوال فترة إقامتك في إندونيسيا." },
      { q: "كيف يتم الحفاظ على خصوصية عائلتنا والنساء المحجبات أثناء العطلة؟", a: "خصوصية عائلتك هي على رأس أولوياتنا. نوفر سيارات خاصة وحصرية لعائلتك فقط، وفنادق فاخرة وفللًا ذات مسابح خاصة مغلقة تماماً عن الأنظار، مما يضمن بيئة آمنة ومريحة جداً." },
      { q: "ماذا يشمل سعر الباقة السياحية لدى لبيك إندونيسيا؟", a: "تشمل أسعار باقاتنا (ابتداءً من 3,956 ريال حتى 4,950 ريال لشخصين) عموماً الإقامة في فنادق وفلل فاخرة، سيارة خاصة حصرية مع سائق يتحدث العربية، تذاكر الطيران الداخلي ضمن البرنامج، الإفطار اليومي، وشريحة اتصال محلية مجانية للإنترنت." },
      { q: "هل يمكن تخصيص الجدول السياحي وعدد الأفراد حسب رغبتنا؟", a: "بكل سرور. يمكن تعديل جميع برامج بونشاك وبالي وجاكرتا ولومبوك وبنتان وباندونغ بما يتناسب مع عدد أفراد الأسرة وأعمار الأطفال وعدد الليالي ومستوى الفلل المطلوب." },
      { q: "كيف يمكنني الحجز أو بدء تعاون B2B لوكالات السفر؟", a: "يمكنك التواصل معنا مباشرة عبر زر الواتساب (+62 859-5984-4222) أو نموذج صفحة اتصل بنا باللغة العربية أو الإنجليزية على مدار 24 ساعة. كما نرحب بشراكات B2B الرسمية مع وكالات السفر الخليجية." }
    ],
    testimonials: [
      { quote: "«متساعد ومتواصل على طول الرحلة وجداول جميلة جداً مليء بالمغامرات وزيارة أفضل الأماكن داخل أندونيسيا»", secondary: "تقييم 5.0 نجوم — ضيف عائلي من الشرق الأوسط عبر خرائط جوجل", author: "ضيف عائلي من الخليج", role: "مراجعة موثقة في خرائط جوجل · يوليو 2024 (★ 5.0)", img: "assets/images/family-highland.jpg" },
      { quote: "«أفضل شركة سياحة، الخدمة ممتازة والسائقون ودودون جداً ويعرفون جميع المعالم السياحية في بونشاك وباندونغ وجاكرتا.»", secondary: "تقييم إجمالي 4.9 / 5.0 من 159 مراجعة عملاء في خرائط جوجل", author: "عميل سياحة عائلية", role: "مراجعة موثقة في خرائط جوجل · يوليو 2024 (★ 5.0)", img: "assets/images/puncak-tea.jpg" },
      { quote: "«موصى به بشدة.. خدمة لبيك إندونيسيا رائعة للغاية طوال مرافقتهم لنا كمرشدين سياحيين خلال زيارتنا لإندونيسيا.»", secondary: "لبيك إندونيسيا للسفر والسياحة — سعادتكم أولويتنا", author: "ضيف دولي VIP", role: "مراجعة موثقة في خرائط جوجل · يوليو 2024 (★ 5.0)", img: "assets/images/vip-chauffeur.jpg" }
    ],
    destinations: [
      {
        slug: "puncak-highland-private-escape", legacySlug: "santorini-private-escape",
        title: "ملاذ مرتفعات بونشاك الخاص", location: "بونشاك، بوغور", category: "jawa", rating: "4.9",
        image: "assets/images/puncak-tea.jpg", heroImage: "assets/images/hero-puncak.jpg", secondaryImage: "assets/images/family-highland.jpg",
        summary: "استمتع بنسمات الجبال الباردة في بونشاك مع فلل بمسابح مغلقة، ومزارع الشاي الضبابية، وحديقة سفاري، وبحيرة تيلاجا وارنا برفقة سائق يتحدث العربية.",
        bestDay: "طوال العام · طقس جبلي 18°–24°", serviceType: "فلل مغلقة وسائق يتحدث العربية",
        articleHeading: "وجهة الجبال الخضراء المصممة لصباحات الضباب المنعش وخصوصية العائلة التامة.",
        articleP1: "تُعد مرتفعات بونشاك (بوغور) الوجهة الأولى المفضلة للعائلات والأزواج من دول الخليج العربي الباحثين عن النسيم الجبلي البارد والمناظر الطبيعية الخضراء ومزارع الشاي الممتدة على بُعد ساعات قليلة من مطار جاكرتا الدولي.",
        articleP2: "مع شركة لبيك إندونيسيا، نختار لعائلتك أفخم الفلل ذات المسابح الخاصة المغلقة بالكامل، مع سيارة عائلية خاصة وسائق متمرس يتحدث العربية لزيارة حديقة تامان سفاري وبحيرة تيلاجا وارنا وأشهى المطاعم العربية والحلال.",
        features: ["استقبال VIP من مطار جاكرتا ونقل خاص مريح", "سائق خبير ومرشد سياحي يتقن اللغة العربية", "إقامة في فلل فاخرة بمسابح خاصة مغلقة بالكامل", "مطاعم حلال 100% وسهولة الوصول للمساجد"],
        seasons: [
          { period: "مايو — أغسطس", price: "تبدأ من 4,249 ريال", note: "موسم عطلات الصيف المفضل لعائلات الخليج العربي بأجواء جبلية باردة ومنعشة.", img: "assets/images/puncak-tea.jpg" },
          { period: "سبتمبر — نوفمبر", price: "تبدأ من 3,956 ريال", note: "هدوء استثنائي مثالي لشهر العسل والاسترخاء العائلي في الفلل الخاصة.", img: "assets/images/family-highland.jpg" },
          { period: "ديسمبر — أبريل", price: "تبدأ من 4,751 ريال", note: "طبيعة خضراء زمردية وضباب صباحي ساحر وشلالات جبلية غزيرة.", img: "assets/images/hero-puncak.jpg" }
        ]
      },
      {
        slug: "ubud-bali-secluded-villa",
        title: "فلل أوبود المغلقة الخاصة", location: "أوبود، جزيرة بالي", category: "bali", rating: "4.9",
        image: "assets/images/bali-villa.jpg", heroImage: "assets/images/bali-villa.jpg", secondaryImage: "assets/images/halal-dining.jpg",
        summary: "فلل فاخرة بمسابح خاصة مغلقة تماماً وسط مدرجات الأرز الخضراء في أوبود، مع عشاء رومانسي حلال وجولات استوائية خاصة.",
        bestDay: "طوال العام · طبيعة استوائية", serviceType: "خصوصية 100% للمحجبات والعائلات",
        articleHeading: "هدوء جزيرة بالي الاستوائي بضمان كامل للخصوصية والخدمات الحلال.",
        articleP1: "تجمع جزيرة بالي بين سحر مدرجات الأرز الخضراء والشواطئ الذهبية والمنتجعات العالمية. وتضمن لبيك إندونيسيا للعائلات المسلمة وعرسان شهر العسل الاستمتاع بجمال بالي دون أي قلق بشأن الخصوصية أو الطعام الحلال.",
        articleP2: "تتميز فللنا المختارة في أوبود وجنوب بالي بأسوار حجرية وحدائق استوائية كثيفة تغطي المسبح الخاص بالكامل عن الأنظار، لتمنح عائلتك حرية وراحة تامة.",
        features: ["فلل خاصة بمسابح مغلقة تماماً عن الأنظار", "سيارة حصرية مع سائق ودود يتحدث العربية في بالي", "خيارات مطاعم راقية معتمدة حلال بنسبة 100%", "تذاكر الطيران الداخلي جاكرتا – بالي ضمن الباقات"],
        seasons: [
          { period: "مايو — أغسطس", price: "تبدأ من 4,249 ريال", note: "أجواء مشمسة مثالية لاستكشاف شواطئ بالي ومدرجات أوبود الخضراء.", img: "assets/images/bali-villa.jpg" },
          { period: "سبتمبر — نوفمبر", price: "تبدأ من 4,751 ريال", note: "أفضل توقيت هادئ ورومانسي لباقات شهر العسل الفاخرة.", img: "assets/images/halal-dining.jpg" },
          { period: "ديسمبر — أبريل", price: "تبدأ من 3,956 ريال", note: "أجواء استوائية خضراء ومنتجعات هادئة بعيداً عن الزحام.", img: "assets/images/cta-sunset.jpg" }
        ]
      },
      {
        slug: "lombok-gili-halal-haven",
        title: "لومبوك وجزر جيلي الحلال", location: "جزر جيلي، لومبوك", category: "kepulauan", rating: "4.9",
        image: "assets/images/lombok-gili.jpg", heroImage: "assets/images/lombok-gili.jpg", secondaryImage: "assets/images/bintan-resort.jpg",
        summary: "تُعرف بجزيرة الألف مسجد والفائزة بجوائز عالمية كأفضل وجهة سياحة حلال، مع شواطئ جزر جيلي الصافية وشلالات جبل رينجاني.",
        bestDay: "أبريل – أكتوبر · بحر فيروزي", serviceType: "أفضل وجهة سياحة حلال عالمياً",
        articleHeading: "الجوهرة الحلال ذات الجمال الاستوائي الهادئ والمساجد الشامخة.",
        articleP1: "تقع جزيرة لومبوك بجوار بالي وتشتهر بلقب «جزيرة الألف مسجد» وحصدت جوائز عالمية كأفضل وجهة للسياحة الحلال، حيث تتوفر المساجد الفخمة ومئات خيارات الطعام الحلال 100% في كل مكان.",
        articleP2: "نرتب لعائلتك الإقامة في منتجعات وفلل شاطئية خاصة ومغلقة في جزر جيلي البعيدة عن ضجيج المركبات، إضافةً إلى جولات منعشة لشلالات تيو كيليب وسيندانج جيلي عند سفوح جبل رينجاني.",
        features: ["فلل ومنتجعات شاطئية خاصة ومغلقة في لومبوك وجيلي", "زيارة شلالات تيو كيليب وسيندانج جيلي المهيبة", "مأكولات محلية وعالمية مضمونة حلال بنسبة 100%", "سيارة خاصة ومرشد سياحي يتقن العربية طوال الرحلة"],
        seasons: [
          { period: "أبريل — يونيو", price: "باقة VIP مخصصة", note: "مياه صافية كالكريستال في جزر جيلي وجبال خضراء ساحرة.", img: "assets/images/lombok-gili.jpg" },
          { period: "يوليو — سبتمبر", price: "باقة VIP مخصصة", note: "طقس جاف ومثالي للرحلات البحرية والعائلية في الجزر.", img: "assets/images/nusa-penida.jpg" },
          { period: "أكتوبر — مارس", price: "باقة VIP مخصصة", note: "أجواء شاطئية هادئة وخصوصية فائقة في المنتجعات.", img: "assets/images/bali-villa.jpg" }
        ]
      },
      {
        slug: "bintan-lagoon-luxury-retreat",
        title: "ملاذ جزيرة بنتان الفاخر", location: "تريجر باي، جزيرة بنتان", category: "kepulauan", rating: "4.9",
        image: "assets/images/bintan-resort.jpg", heroImage: "assets/images/bintan-resort.jpg", secondaryImage: "assets/images/lombok-gili.jpg",
        summary: "على بُعد 45 دقيقة فقط بعبّارة حصرية من سنغافورة، وتضم فللًا فاخرة بمسابح مغلقة، وبحيرة تريجر باي الكريستالية، ومطبخاً حلالاً 100%.",
        bestDay: "45 دقيقة بالعبّارة من سنغافورة", serviceType: "استقبال VIP في محطة العبّارات",
        articleHeading: "الملاذ الساحلي الفاخر الذي يجمع جذور الثقافة الملايوية الإسلامية بمنتجعات عالمية.",
        articleP1: "تُعد جزيرة بنتان الخيار الأمثل للعائلات التي ترغب في الجمع بين حيوية سنغافورة وهدوء الطبيعة الاستوائية الإندونيسية، مع شواطئ رملية بيضاء معزولة عن حشود السياحة الجماعية.",
        articleP2: "دلّل أطفالك في «تريجر باي» أكبر بحيرة مياه مالحة اصطناعية في جنوب شرق آسيا، واستمتع بالخصوصية المطلقة في فلل المسابح المغلقة وأشهى المأكولات البحرية الحلال.",
        features: ["استقبال حصري VIP في محطة عبّارات بنتان", "فلل فاخرة بمسابح خاصة ومغلقة بالكامل للمحجبات", "ترفيه عائلي آمن في بحيرة تريجر باي الكريستالية", "طعام حلال 100% وجولات غابات المانغروف الهادئة"],
        seasons: [
          { period: "مارس — يونيو", price: "باقة VIP مخصصة", note: "مياه بحيرة هادئة وأجواء شاطئية لطيفة جداً للأطفال.", img: "assets/images/bintan-resort.jpg" },
          { period: "يوليو — أكتوبر", price: "باقة VIP مخصصة", note: "الموسم المفضل لرحلات الصيف المشتركة بين سنغافورة وبنتان.", img: "assets/images/lombok-gili.jpg" },
          { period: "نوفمبر — فبراير", price: "باقة VIP مخصصة", note: "استجمام فاخر في الفلل المغلقة وسط الغابات الساحلية.", img: "assets/images/cta-sunset.jpg" }
        ]
      },
      {
        slug: "jakarta-urban-vip-istiqlal",
        title: "جاكرتا الفاخرة ومسجد الاستقلال", location: "وسط جاكرتا، إندونيسيا", category: "jawa", rating: "4.9",
        image: "assets/images/jakarta-city.jpg", heroImage: "assets/images/jakarta-city.jpg", secondaryImage: "assets/images/vip-chauffeur.jpg",
        summary: "بوابة الفخامة الحضرية: زيارة مسجد الاستقلال العظيم، التسوق في بلازا وغراند إندونيسيا، وترفيه أنشول العائلي بسيارة خاصة.",
        bestDay: "خدمة سائق خاص VIP 24/7", serviceType: "فنادق 5 نجوم ومطاعم حلال راقية",
        articleHeading: "بوابة الفخامة الحضرية في إندونيسيا بعظمة التراث الإسلامي والتسوق العالمي.",
        articleP1: "بصفتها العاصمة والبوابة الرئيسية لعجائب الطبيعة في إندونيسيا، تمنحك جاكرتا سواء عند الوصول أو قبل العودة للوطن راحة كبار الشخصيات وأرقى أسلوب حياة عصري.",
        articleP2: "نأخذك بسيارة خاصة وسائق عربي لزيارة مسجد الاستقلال (أكبر مسجد في جنوب شرق آسيا)، والتسوق في بلازا إندونيسيا وغراند إندونيسيا، وترفيه الأطفال في سي وورلد أنشول مع أشهى المطاعم الحلال الفاخرة.",
        features: ["سيارة عائلية VIP مريحة للتنقل بسلاسة في العاصمة", "زيارة مسجد الاستقلال وأفخم مجمعات التسوق العالمية", "أنشطة عائلية آمنة في سي وورلد ومنتزه أنشول الساحلي", "فنادق خمس نجوم ومطاعم شرق أوسطية حلال 100%"],
        seasons: [
          { period: "طوال العام", price: "مشمولة في باقات 7–10 أيام", note: "تجربة تسوق فاخرة ومطاعم حلال وفنادق خمس نجوم في كل الفصول.", img: "assets/images/jakarta-city.jpg" },
          { period: "موسم الإجازات", price: "تبدأ من 3,956 ريال", note: "بداية ونهاية مثالية لبرامج بونشاك وجزيرة بالي العائلية.", img: "assets/images/vip-chauffeur.jpg" },
          { period: "جولات التسوق والترانزيت", price: "سائق يومي خاص", note: "خدمة سيارة خاصة مع سائق عربي بمرونة كاملة داخل جاكرتا.", img: "assets/images/halal-dining.jpg" }
        ]
      },
      {
        slug: "bandung-ciwidey-highland",
        title: "باندونغ وكاواه بوتيه الجبلية", location: "تشيودي وليمبانغ، باندونغ", category: "jawa", rating: "4.9",
        image: "assets/images/bandung-crater.jpg", heroImage: "assets/images/bandung-crater.jpg", secondaryImage: "assets/images/puncak-tea.jpg",
        summary: "بحيرة الفوهة البركانية الفيروزية كاواه بوتيه وغابات الصنوبر الباردة في باندونغ برفقة سائقين خبراء بمسارات جاوة الغربية.",
        bestDay: "مايو – أكتوبر · طقس جبلي بارد", serviceType: "مسار جاكرتا – بونشاك – باندونغ",
        articleHeading: "سحر البحيرات البركانية وغابات الصنوبر الباردة للعائلات المحبة للطبيعة.",
        articleP1: "يشيد ضيوفنا في خرائط جوجل باستمرار بودّ سائقينا وإتقانهم التام لمعالم السياحة الرائعة التي تربط جاكرتا وبونشاك ومرتفعات باندونغ الساحرة.",
        articleP2: "استمتع بإطلالات بحيرة كاواه بوتيه ومزارع شاي رانتشابالي ومنتجعات ليمبانغ العائلية في أجواء باردة ومطاعم حلال شهية.",
        features: ["رحلة برية مريحة جاكرتا – بونشاك – باندونغ بسيارة خاصة", "سائقون خبراء ومتعاونون في جميع معالم باندونغ", "زيارة كاواه بوتيه ومزارع الشاي وحدائق ليمبانغ العائلية", "منتجعات جبلية هادئة ومأكولات حلال معتمدة"],
        seasons: [
          { period: "مايو — سبتمبر", price: "باقة عائلية مخصصة", note: "سماء صافية فوق بحيرة كاواه بوتيه وأجواء جبلية باردة.", img: "assets/images/bandung-crater.jpg" },
          { period: "أكتوبر — يناير", price: "باقة عائلية مخصصة", note: "ضباب ساحر فوق غابات الصنوبر وتجارب ضيافة جبلية دافئة.", img: "assets/images/puncak-tea.jpg" },
          { period: "فبراير — أبريل", price: "باقة عائلية مخصصة", note: "هدوء طبيعي بعيد عن ازدحام المواسم لعائلات الأطفال.", img: "assets/images/family-highland.jpg" }
        ]
      },
      {
        slug: "nusa-penida-coastal-escape",
        title: "جولة منحدرات جزيرة نوسا بينيدا", location: "نوسا بينيدا، بالي", category: "bali", rating: "4.9",
        image: "assets/images/nusa-penida.jpg", heroImage: "assets/images/nusa-penida.jpg", secondaryImage: "assets/images/bali-villa.jpg",
        summary: "المنحدرات الساحلية الأيقونية والمياه الفيروزية الساحرة المشمولة في الباقة الأكثر طلباً لمدة 10 أيام و9 ليالٍ من لبيك إندونيسيا.",
        bestDay: "مشمولة في باقة 10 أيام الشهيرة", serviceType: "قارب سريع وجولة خاصة بالجزيرة",
        articleHeading: "إطلالات المحيط الفيروزية الأجمل التي تتوّج مغامرتك في جزيرة بالي.",
        articleP1: "تقدم جزيرة نوسا بينيدا أحد أكثر المشاهد الساحلية إبهاراً في جنوب شرق آسيا، وهي إحدى أبرز محطات الباقة الأكثر طلباً لمدة 10 أيام و9 ليالٍ لدى لبيك إندونيسيا.",
        articleP2: "نرتب لك القارب السريع والسيارة الخاصة داخل الجزيرة وزيارة أجمل المنصات البانورامية ووجبة الغداء الحلال بكل سلاسة وراحة.",
        features: ["قارب سريع ذهاب وعودة وسيارة خاصة في نوسا بينيدا", "مرافقة وتنظيم كامل من فريق لبيك المحترف", "زيارة أجمل المنحدرات والشواطئ الفيروزية براحة تامة", "متاحة ضمن باقة 10 أيام الشهيرة (4,950 ريال)"],
        seasons: [
          { period: "أبريل — أكتوبر", price: "باقة 10 أيام · 4,950 ريال", note: "بحر هادئ ولون فيروزي فائق النقاء لجولات الجزيرة الساحلية.", img: "assets/images/nusa-penida.jpg" },
          { period: "مايو — أغسطس", price: "باقة 10 أيام · 4,950 ريال", note: "الوجهة الأكثر طلباً لدى عرسان وعائلات الخليج في الصيف.", img: "assets/images/cta-sunset.jpg" },
          { period: "نوفمبر — مارس", price: "باقة بالي المخصصة", note: "تنظيم مرن يتكيف مع أفضل أوقات الطقس والراحة العائلية.", img: "assets/images/bali-villa.jpg" }
        ]
      },
      {
        slug: "telaga-warna-safari-bogor",
        title: "بحيرة تيلاجا وارنا وتامان سفاري VIP", location: "تشيشاروا، بونشاك بوغور", category: "jawa", rating: "4.8",
        image: "assets/images/family-highland.jpg", heroImage: "assets/images/puncak-tea.jpg", secondaryImage: "assets/images/hero-puncak.jpg",
        summary: "مغامرة عائلية ممتعة للأطفال لمشاهدة الحيوانات من داخل السيارة الخاصة في تامان سفاري تليها سكينة بحيرة تيلاجا وارنا الخضراء.",
        bestDay: "المفضلة لدى العائلات والأطفال", serviceType: "مشمولة في باقات 7 و8 و9 أيام",
        articleHeading: "مزيج رائع بين مغامرة السفاري العائلية وهدوء البحيرات الجبلية الضبابية.",
        articleP1: "توفر منطقة تشيشاروا في بونشاك متعة استثنائية للأطفال والكبار عبر جولة تامان سفاري المريحة من داخل سيارتكم العائلية الخاصة.",
        articleP2: "يليها الاستمتاع بمزارع الشاي وبحيرة تيلاجا وارنا وسط الغابات الجبلية مع خيارات واسعة من المطاعم العربية والحلال القريبة.",
        features: ["جولة تامان سفاري مريحة من داخل السيارة الخاصة", "زيارة بحيرة تيلاجا وارنا ومزارع الشاي الخضراء", "قريبة من أشهر المطاعم العربية والحلال في بونشاك", "سائقون صبورون وودودون جداً مع العائلات والأطفال"],
        seasons: [
          { period: "يونيو — أغسطس", price: "تبدأ من 3,956 ريال", note: "إجازة الصيف المدرسية الأجمل للعائلات والأطفال في بونشاك.", img: "assets/images/family-highland.jpg" },
          { period: "سبتمبر — ديسمبر", price: "تبدأ من 4,249 ريال", note: "أجواء باردة ضبابية وإطلالات مزارع شاي ساحرة.", img: "assets/images/puncak-tea.jpg" },
          { period: "يناير — مايو", price: "تبدأ من 3,956 ريال", note: "طرق هادئة وأجواء طبيعية مريحة بعيداً عن الذروة.", img: "assets/images/hero-puncak.jpg" }
        ]
      },
      {
        slug: "bali-sunset-halal-dining",
        title: "غروب شمس بالي وعشاء حلال فاخر", location: "أولواتو وجيمباران، بالي", category: "bali", rating: "5.0",
        image: "assets/images/halal-dining.jpg", heroImage: "assets/images/cta-sunset.jpg", secondaryImage: "assets/images/bali-villa.jpg",
        summary: "أمسية ذهبية على سواحل جنوب بالي مع مأكولات بحرية طازجة حلال ومشروبات استوائية خالية من الكحول وفلل مطلة على المحيط.",
        bestDay: "أجواء غروب رومانسية ساحرة", serviceType: "عشاء فاخر حلال 100%",
        articleHeading: "أمسيات غروب رومانسية على تلال وشواطئ بالي بضمان كامل للطعام الحلال.",
        articleP1: "لأزواج شهر العسل من الشرق الأوسط، تمثل لحظات العشاء الخاص وقت الغروب ذروة الفخامة والسكينة في جزيرة بالي.",
        articleP2: "نرتب لك حجوزات حصرية على تراس فيلتك الخاصة أو مطاعم مختارة تقدم أشهى المأكولات الحلال والمشروبات الطبيعية المنعشة وسط أجواء خصوصية عالية.",
        features: ["عشاء رومانسي حلال 100% ومشروبات غير كحولية", "فلل فاخرة بإطلالات خلابة على الوادي أو المحيط", "توصيل خاص ذهاب وعودة مع سائق يتحدث العربية", "تجهيزات خاصة للعرسان وشهر العسل حسب الطلب"],
        seasons: [
          { period: "مايو — أكتوبر", price: "باقة 9 أيام · 4,751 ريال", note: "ألوان غروب ذهبية ساحرة على طول الساحل الجنوبي لبالي.", img: "assets/images/cta-sunset.jpg" },
          { period: "طوال العام", price: "تبدأ من 4,249 ريال", note: "تراس عشاء خاص ومغطى في أوبود مناسب لجميع المواسم.", img: "assets/images/halal-dining.jpg" },
          { period: "باقة عرسان مخصصة", price: "استشارة عبر واتساب", note: "نصمم التفاصيل وفق تاريخ زواجك وتفضيلاتك الخاصة.", img: "assets/images/bali-villa.jpg" }
        ]
      }
    ],
    packages: [
      {
        slug: "8-day-jakarta-puncak-bali-vip", legacySlug: "7-day-bali-wellness-journey",
        title: "باقة VIP لمدة 8 أيام (بونشاك – بالي – جاكرتا)", shortMeta: "8 أيام و7 ليالٍ · بونشاك وبالي وجاكرتا",
        price: "4,249 ريال", priceDetail: "4,249 ريال سعودي (لشخصين)", idealFor: "مثالية للعائلات VIP والخصوصية الحلال",
        rating: "4.90 (159)", tag: "المفضلة لعائلات الخليج",
        image: "assets/images/bali-villa.jpg", heroImage: "assets/images/hero-puncak.jpg", overviewImage: "assets/images/family-highland.jpg",
        summary: "استمتع بمزيج ساحر يجمع بين نسمات الجبال المنعشة في بونشاك، والسحر الثقافي والفلل المغلقة في بالي، وأجواء جاكرتا المفعمة بالحيوية مع مرافقة كاملة من فريقنا.",
        overviewHeading: "عطلة عائلية مريحة وخاصة لا تُنسى بين أبرز ثلاث وجهات في إندونيسيا.",
        overviewText: "صُممت باقة كبار الشخصيات (VIP) لمدة 8 أيام و7 ليالٍ لشخصين (مع إمكانية تعديلها للعائلات الكبيرة) بعناية فائقة لتضمن لك أقصى درجات الراحة والخصوصية. تشمل الإقامة في فنادق وفلل فاخرة، سيارة خاصة مع سائق يتحدث العربية، تذاكر الطيران الداخلي ضمن البرنامج، الإفطار اليومي، وشريحة إنترنت محلية مجانية.",
        itineraryHeading: "نموذج جدول الرحلة لمدة 8 أيام في إندونيسيا",
        days: [
          { day: "اليوم -01", title: "استقبال VIP في جاكرتا والتوجه إلى بونشاك", desc: "ترحيب حار من مرشدنا الناطق بالعربية في مطار جاكرتا، تسليم شريحة الإنترنت، والانطلاق إلى أجواء بونشاك الجبلية الباردة.", img: "assets/images/vip-chauffeur.jpg" },
          { day: "اليوم -02", title: "حديقة سفاري ومزارع الشاي وتيلاجا وارنا", desc: "مغامرة سفاري من السيارة الخاصة، جولة بين مزارع الشاي الخضراء وبحيرة تيلاجا وارنا، مع وجبات حلال شهية.", img: "assets/images/puncak-tea.jpg" },
          { day: "اليوم -03", title: "السفر إلى بالي واستلام الفيلا الخاصة", desc: "التوصيل للمطار للرحلة الداخلية نحو جزيرة بالي، والاسترخاء في فيلا فاخرة بمسبح خاص مغلق تماماً.", img: "assets/images/bali-villa.jpg" },
          { day: "اليوم -04", title: "مدرجات أوبود والشلالات الاستوائية", desc: "استكشاف طبيعة أوبود الساحرة والشلالات النقية ومطاعم حلال مختارة وسط الإطلالات الخضراء.", img: "assets/images/family-highland.jpg" },
          { day: "اليوم -05", title: "شواطئ جنوب بالي وعشاء غروب حلال", desc: "وقت ممتع على الشواطئ الرملية والأنشطة البحرية يختتم بعشاء مأكولات بحرية طازجة حلال وقت الغروب.", img: "assets/images/halal-dining.jpg" },
          { day: "اليوم -06", title: "العودة لجاكرتا ومسجد الاستقلال والتسوق", desc: "الأيام 6–8: العودة لجاكرتا، زيارة مسجد الاستقلال، التسوق في غراند وبلازا إندونيسيا، ثم التوصيل للمطار بسلام.", img: "assets/images/jakarta-city.jpg" }
        ],
        highlights: [
          { title: "فلل بمسابح خاصة مغلقة", desc: "بيئة آمنة ومغلقة بالكامل تضمن الراحة والخصوصية للعائلات والنساء المحجبات." },
          { title: "سائق يتحدث العربية بطلاقة", desc: "تواصل سلس ومرافقة ودودة طوال الرحلة في بونشاك وبالي وجاكرتا." },
          { title: "مطاعم حلال ومصليات نظيفة", desc: "اختيار دقيق للمطاعم المعتمدة حلال مع مراعاة أوقات الصلاة في كل محطة." },
          { title: "طيران داخلي وشريحة مجانية", desc: "تنظيم كامل للتنقلات بين الجزر والإفطار اليومي وشريحة إنترنت محلية." }
        ]
      },
      {
        slug: "9-day-puncak-bali-honeymoon",
        title: "باقة شهر العسل 9 أيام (بونشاك وبالي وجاكرتا)", shortMeta: "9 أيام و8 ليالٍ · بونشاك وبالي وجاكرتا",
        price: "4,751 ريال", priceDetail: "4,751 ريال سعودي (لشخصين)", idealFor: "مصممة خصيصاً للعرسان وشهر العسل",
        rating: "4.95 (159)", tag: "شهر عسل فاخر",
        image: "assets/images/halal-dining.jpg", heroImage: "assets/images/cta-sunset.jpg", overviewImage: "assets/images/halal-dining.jpg",
        summary: "خطط لرحلة العمر المثالية لك ولشريكك لمدة 9 أيام و8 ليالٍ تجمع بين برودة جبال بونشاك ورومانسية الفلل المغلقة في بالي وراحة فنادق جاكرتا.",
        overviewHeading: "أجواء شهر عسل استوائية حالمة بخصوصية تامة وخدمات حلال راقية.",
        overviewText: "صُممت هذه الباقة الحصرية بسعر 4,751 ريال سعودي لشخصين خصيصاً للأزواج الجدد، بوتيرة مريحة تمنحكم وقتاً وفيراً للاستمتاع بالفلل المغلقة والمغامرات الرومانسية في بالي وبونشاك بمرافقة فريقنا المحترف.",
        itineraryHeading: "نموذج جدول شهر العسل لمدة 9 أيام",
        days: [
          { day: "اليوم -01", title: "استقبال العرسان والانطلاق لبونشاك", desc: "استقبال خاص في المطار والانتقال المريح إلى منتجع جبلي هادئ وسط ضباب بونشاك.", img: "assets/images/vip-chauffeur.jpg" },
          { day: "اليوم -02", title: "مزارع الشاي وبحيرة الجبال", desc: "جولة رومانسية هادئة بين التلال الخضراء وبحيرة تيلاجا وارنا وغداء حلال بإطلالة خلابة.", img: "assets/images/family-highland.jpg" },
          { day: "اليوم -03", title: "الطيران لبالي واستلام فيلا شهر العسل", desc: "الوصول إلى بالي واستلام فيلا خاصة بمسبح مغلق بالكامل وتجهيزات ترحيبية دافئة.", img: "assets/images/bali-villa.jpg" },
          { day: "اليوم -04", title: "صباح هادئ في الفيلا وجمال أوبود", desc: "استمتاع بخصوصية المسبح الخاص صباحاً ثم جولة مسائية في مدرجات الأرز والشلالات.", img: "assets/images/puncak-tea.jpg" },
          { day: "اليوم -05", title: "غروب الشاطئ وعشاء رومانسي حلال", desc: "زيارة سواحل بالي الجميلة تليها أمسية عشاء فاخر حلال على أضواء الشموع.", img: "assets/images/halal-dining.jpg" },
          { day: "اليوم -06", title: "أيام حرة وتسوق فاخر في جاكرتا", desc: "الأيام 6–9: استرخاء إضافي في بالي ثم الطيران لجاكرتا للتسوق الفاخر والتوصيل للمطار.", img: "assets/images/jakarta-city.jpg" }
        ],
        highlights: [
          { title: "إيقاع رومانسي غير مرهق", desc: "مساحة زمنية كافية للاسترخاء في الفيلا والاستمتاع بالطبيعة دون استعجال." },
          { title: "مسابح خاصة مغلقة 100%", desc: "أعلى معايير الخصوصية لضمان راحة الزوجين طوال فترة الإقامة." },
          { title: "عشاء حلال فاخر", desc: "مطاعم مختارة خالية من الكحول بأجواء شاعرية مطلة على الغابات أو البحر." },
          { title: "مرافقة VIP على مدار الساعة", desc: "سائق خاص متحدث بالعربية وخدمة عملاء متواصلة معكم طوال الرحلة." }
        ]
      },
      {
        slug: "7-day-puncak-bali-jakarta",
        title: "باقة 7 أيام الحصرية (بونشاك – بالي – جاكرتا)", shortMeta: "7 أيام و6 ليالٍ · بونشاك وبالي وجاكرتا",
        price: "3,956 ريال", priceDetail: "3,956 ريال سعودي (لشخصين)", idealFor: "رحلة مركزة تجمع أبرز 3 وجهات",
        rating: "4.90 (159)", tag: "أفضل قيمة VIP",
        image: "assets/images/puncak-tea.jpg", heroImage: "assets/images/puncak-tea.jpg", overviewImage: "assets/images/bali-villa.jpg",
        summary: "استمتع برحلة حصرية لمدة 7 أيام و6 ليالٍ لاستكشاف ثلاث من أبرز وجهات إندونيسيا: أجواء بونشاك الجبلية، وسحر بالي، وحيوية العاصمة جاكرتا.",
        overviewHeading: "ثلاث أيقونات سياحية إندونيسية في برنامج متقن ومريح لمدة أسبوع.",
        overviewText: "بسعر رسمي 3,956 ريال سعودي لشخصين، تمنحك هذه الباقة تجربة متكاملة تشمل الإقامة الراقية، والسيارة الخاصة مع السائق الناطق بالعربية، والإفطار اليومي، وشريحة الإنترنت دون أي عناء في الترتيب.",
        itineraryHeading: "نموذج جدول الرحلة لمدة 7 أيام",
        days: [
          { day: "اليوم -01", title: "الوصول لجاكرتا والانتقال إلى بونشاك", desc: "استقبال VIP في المطار، شريحة إنترنت مجانية، والتوجه مباشرة لهواء بونشاك المنعش.", img: "assets/images/vip-chauffeur.jpg" },
          { day: "اليوم -02", title: "معالم بونشاك ومزارع الشاي", desc: "يوم كامل بين الشلالات ومزارع الشاي الخضراء والمطاعم العربية والحلال المميزة.", img: "assets/images/puncak-tea.jpg" },
          { day: "اليوم -03", title: "الطيران الداخلي إلى جزيرة بالي", desc: "السفر إلى بالي واستلام الفندق أو الفيلا الخاصة بمساعدة فريقنا.", img: "assets/images/bali-villa.jpg" },
          { day: "اليوم -04", title: "استكشاف أوبود والطبيعة الاستوائية", desc: "جولة شاملة في مرتفعات ومدرجات أوبود والشلالات وأسواق الهدايا التذكارية.", img: "assets/images/family-highland.jpg" },
          { day: "اليوم -05", title: "شواطئ بالي والعودة إلى جاكرتا", desc: "زيارة شواطئ بالي الساحرة قبل رحلة الطيران المسائية نحو فندق خمس نجوم في جاكرتا.", img: "assets/images/cta-sunset.jpg" },
          { day: "اليوم -06", title: "جولة جاكرتا والمغادرة (الأيام 6–7)", desc: "زيارة مسجد الاستقلال ومراكز التسوق الفاخرة ثم التوصيل للمطار في الموعد المحدد.", img: "assets/images/jakarta-city.jpg" }
        ],
        highlights: [
          { title: "3 وجهات كبرى في أسبوع", desc: "تجمع الجبل والجزيرة والعاصمة بترتيب زمني مدروس." },
          { title: "سعر واضح وتنافسي", desc: "3,956 ريال لشخصين شاملة الإقامة والسيارة الخاصة والسائق العربي." },
          { title: "راحة تامة للعائلة المسلمة", desc: "التزام كامل بالمطاعم الحلال وتيسير أوقات الصلاة يومياً." },
          { title: "تواصل عربي بلا حواجز", desc: "سائق ومرشد متعاون يتقن العربية ويفهم احتياجات الضيف الخليجي." }
        ]
      },
      {
        slug: "10-day-puncak-bali-nusa-penida",
        title: "الباقة الملكية 10 أيام (بونشاك – بالي – نوسا بينيدا)", shortMeta: "10 أيام و9 ليالٍ · بونشاك وبالي ونوسا بينيدا وجاكرتا",
        price: "4,950 ريال", priceDetail: "4,950 ريال سعودي (لشخصين)", idealFor: "الأكثر طلباً · استكشاف شامل وفاخر",
        rating: "5.00 (الأكثر طلباً)", tag: "الأكثر طلباً POPULAR",
        image: "assets/images/nusa-penida.jpg", heroImage: "assets/images/nusa-penida.jpg", overviewImage: "assets/images/cta-sunset.jpg",
        summary: "الباقة الأكثر طلباً لمدة 10 أيام و9 ليالٍ تجمع بين بونشاك الباردة وسحر بالي واستكشاف جزيرة نوسا بينيدا المذهلة وأجواء جاكرتا الفاخرة.",
        overviewHeading: "المغامرة الاستوائية الأشمل متضمنة رحلة خاصة لجزيرة نوسا بينيدا الأيقونية.",
        overviewText: "تحمل هذه الباقة وسام (POPULAR) بسعر 4,950 ريال سعودي لشخصين، وتوفر وقتاً مثالياً للاستمتاع ببونشاك، والإقامة المترفة في بالي، والإبحار لاستكشاف منحدرات جزيرة نوسا بينيدا، والتسوق في جاكرتا بمرافقة VIP كاملة.",
        itineraryHeading: "أبرز محطات رحلة الـ 10 أيام الشاملة",
        days: [
          { day: "اليوم -01", title: "استقبال المطار والراحة في بونشاك", desc: "استقبال كبار الشخصيات والانطلاق للراحة وسط أجواء بونشاك الجبلية الباردة.", img: "assets/images/vip-chauffeur.jpg" },
          { day: "اليوم -02", title: "تامان سفاري والطبيعة الجبلية", desc: "يومان كاملان (2–3) لاستكشاف تامان سفاري وبحيرة تيلاجا وارنا ومزارع الشاي.", img: "assets/images/puncak-tea.jpg" },
          { day: "اليوم -03", title: "بالي والفيلا الخاصة المغلقة", desc: "الأيام 4–5: الطيران لبالي، الاستمتاع بالفيلا المغلقة وجولات طبيعة أوبود الساحرة.", img: "assets/images/bali-villa.jpg" },
          { day: "اليوم -04", title: "مغامرة جزيرة نوسا بينيدا الخاصة", desc: "اليوم 6: رحلة بالقارب السريع لاستكشاف منحدرات وشواطئ نوسا بينيدا الفيروزية.", img: "assets/images/nusa-penida.jpg" },
          { day: "اليوم -05", title: "استجمام بالفيلا وعشاء الشاطئ", desc: "الأيام 7–8: وقت حر للاستجمام والسبا الحلال وعشاء بحري فاخر وقت الغروب.", img: "assets/images/halal-dining.jpg" },
          { day: "اليوم -06", title: "فخامة جاكرتا والعودة للوطن", desc: "الأيام 9–10: الطيران لجاكرتا لزيارة مسجد الاستقلال والتسوق ثم التوصيل للمطار.", img: "assets/images/jakarta-city.jpg" }
        ],
        highlights: [
          { title: "شاملة جزيرة نوسا بينيدا", desc: "تجربة بحرية مرتبة بالكامل لأشهر معالم الشواطئ الفيروزية في بالي." },
          { title: "10 أيام بمرونة وهدوء", desc: "توازن مثالي بين المغامرة والاسترخاء داخل الفلل الخاصة." },
          { title: "رعاية VIP من لحظة الوصول", desc: "متابعة مستمرة 24 ساعة لضمان تجربة خالية من أي متاعب." },
          { title: "قابلة للتخصيص العائلي", desc: "يمكن تكييفها للعائلات الكبيرة مع سيارات عائلية واسعة." }
        ]
      },
      {
        slug: "private-villas-chauffeur-b2b",
        title: "فلل مسابح مغلقة، سائق عربي وتعاون B2B", shortMeta: "خدمات مخصصة · بونشاك، بالي، لومبوك، بنتان وباندونغ",
        price: "عرض سعر مخصص", priceDetail: "أسعار مرنة وتعرفة خاصة للوكالات B2B", idealFor: "العائلات الكبيرة ووكالات السفر الخليجية",
        rating: "4.95 (VIP & DMC)", tag: "تخصيص وتعاون B2B",
        image: "assets/images/vip-chauffeur.jpg", heroImage: "assets/images/bintan-resort.jpg", overviewImage: "assets/images/lombok-gili.jpg",
        summary: "حجز خاص لفلل المسابح المغلقة بالكامل، تأجير سيارات مع سائقين يتحدثون العربية، وفرصة تعاون سياحي B2B رسمية في إندونيسيا لوكالات السفر.",
        overviewHeading: "حلول مرنة لتأجير الفلل المغلقة والسائقين العرب وخدمات التشغيل الأرضي (DMC / B2B).",
        overviewText: "بالإضافة للباقات المتكاملة، توفر شركة PT. LABBAEK INDONESIA GROUP خدمات مفصلة للعائلات المستقلة، وتدعو وكالات السفر في السعودية والإمارات والكويت وقطر لتعاون سياحي رسمي B2B بدعم ميداني متواصل 24/7.",
        itineraryHeading: "نطاق خدمات التخصيص وشراكات B2B",
        days: [
          { day: "خدمة -01", title: "فلل بمسابح خاصة ومغلقة بالكامل", desc: "اختيار مضمون لفلل عالية الخصوصية في بونشاك وبالي ولومبوك وجزر جيلي وبنتان.", img: "assets/images/bali-villa.jpg" },
          { day: "خدمة -02", title: "تأجير سيارات حديثة مع سائق عربي", desc: "سيارات عائلية مريحة ومكيفة مع سائقين ودودين يتحدثون العربية ويعرفون كل الوجهات.", img: "assets/images/vip-chauffeur.jpg" },
          { day: "خدمة -03", title: "برامج جزيرة لومبوك وجزر جيلي", desc: "رحلات حلال هادئة إلى جزيرة الألف مسجد وشواطئ جيلي وشلالات جبل رينجاني.", img: "assets/images/lombok-gili.jpg" },
          { day: "خدمة -04", title: "برامج منتجعات جزيرة بنتان الفاخرة", desc: "استقبال VIP من محطة العبّارات القادمة من سنغافورة وفلل مغلقة وتريجر باي.", img: "assets/images/bintan-resort.jpg" },
          { day: "خدمة -05", title: "جولات جاكرتا – بونشاك – باندونغ", desc: "برامج برية مرنة تشمل كاواه بوتيه وليمبانغ وبونشاك والتسوق في جاكرتا.", img: "assets/images/bandung-crater.jpg" },
          { day: "خدمة -06", title: "تشغيل أرضي B2B لمكاتب السياحة الخليجية", desc: "شريكك الرسمي في إندونيسيا (DMC) بأسعار B2B تنافسية وجودة خدمة تليق بعملائك.", img: "assets/images/jakarta-city.jpg" }
        ],
        highlights: [
          { title: "شركة مرخصة رسمياً (PT)", desc: "نعمل تحت مظلة PT. LABBAEK INDONESIA GROUP القانونية في جاكرتا." },
          { title: "فحص فعلي لخصوصية الفلل", desc: "نضمن أن المسابح مغلقة تماماً لتناسب الأسر المحافظة والمحجبات." },
          { title: "سائقون مشهود لهم بالتميز", desc: "إشادة متكررة من 159+ عميل في خرائط جوجل بدماثة الخلق والخبرة." },
          { title: "دعم شركاء B2B على مدار الساعة", desc: "إشراف ميداني كامل على ضيوف وكالات السفر الشريكة بأعلى احترافية." }
        ]
      }
    ]
  }
};
