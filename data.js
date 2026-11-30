const PORTFOLIO_DATA = {
  // 1. IDENTITAS & HERO
  profile: {
    initials: "MN",
    name: "Muh. Nanang Wiraalifuddin",
    location: "Jakarta Selatan, Indonesia",
    badge: "Terbuka untuk Peluang Kerja & Kolaborasi",
    roles: [
      "Web & System Developer",
      "Administrasi & Data",
      "IT & Technical Support",
    ],
    summary:
      "Lulusan S1 Sistem Informasi dengan pengalaman di bidang pengelolaan administrasi, validasi data statistik, pengembangan aplikasi web, serta operasional teknis lapangan. Terbiasa bekerja teliti sesuai SOP, rapi dalam dokumentasi, dan berorientasi pada solusi.",
    photo: "assets/foto-profil.jpeg",
    cvFile: "assets/cv-saya.pdf",
    email: "arilnanang99@gmail.com",
    phone: "+62 822-4730-9260",
    github: "https://github.com/nanang06",
    highlights: [
      {
        icon: "layers",
        title: "4 Bidang Keahlian",
        desc: "Web & sistem informasi, pengolahan data, administrasi, dan IT support.",
      },
      {
        icon: "briefcase",
        title: "Pengalaman Teruji",
        desc: "BPS Jakarta Barat, administrasi korporasi, serta operasional lapangan.",
      },
      {
        icon: "award",
        title: "Tersertifikasi Resmi",
        desc: "BNSP Analisis Program, ITIL Foundation, Kominfo, & Kemnaker.",
      },
    ],
  },

  // 2. TENTANG SAYA
  about: {
    description:
      "Lulusan S1 Sistem Informasi Universitas Bina Sarana Informatika yang memadukan kemampuan teknis pengembangan sistem informasi, analisis basis data, dan layanan IT dengan pengalaman kerja nyata di bidang pengolahan data statistik serta administrasi operasional. Terbiasa mengolah data secara akurat, menyusun laporan terstruktur, dan merancang aplikasi berbasis web yang fungsional.",
    pillars: [
      {
        number: "01",
        title: "Web & Pengembangan Sistem",
        desc: "Perancangan aplikasi berbasis web, pemodelan UML, desain antarmuka UI/UX, serta pengelolaan basis data relasional MySQL.",
      },
      {
        number: "02",
        title: "Data & Administrasi",
        desc: "Verifikasi, validasi, rekapitulasi data statistik survei, pelaporan berkala, dan pengarsipan dokumen terstruktur.",
      },
      {
        number: "03",
        title: "IT Support & Teknis",
        desc: "IT Service Management (ITIL), administrasi jaringan dasar, navigasi ERP Odoo, serta otomasi PLC.",
      },
    ],
  },

  // 3. KEAHLIAN (Marquee berjalan + Kategori Expandable)
  marqueeSkills: [
    { code: "5", name: "HTML5", color: "#E34F26" },
    { code: "CSS", name: "CSS3", color: "#1572B6" },
    { code: "JS", name: "JavaScript", color: "#D97706" },
    { code: "PHP", name: "PHP", color: "#6366F1" },
    { code: "SQL", name: "MySQL", color: "#0284C7" },
    { code: "TW", name: "Tailwind CSS", color: "#0EA5E9" },
    { code: "UI", name: "UI/UX Design", color: "#EC4899" },
    { code: "ERP", name: "Odoo ERP", color: "#7C3AED" },
    { code: "ITIL", name: "ITIL Service", color: "#2563EB" },
    { code: "XL", name: "MS Office & Excel", color: "#16A34A" },
    { code: "Git", name: "Git & GitHub", color: "#EA580C" },
    { code: "PLC", name: "Otomasi PLC", color: "#4F46E5" },
  ],
  skillCategories: [
    {
      title: "Web & Pengembangan Sistem",
      items: [
        "HTML5 & CSS3",
        "Tailwind CSS & Bootstrap",
        "JavaScript",
        "PHP",
        "MySQL",
        "UI/UX Design",
        "Notifikasi SMTP",
      ],
    },
    {
      title: "Analisis Sistem & Basis Data",
      items: [
        "Perancangan ERD & LRS",
        "Diagram UML",
        "Database Systems (IAII)",
        "phpMyAdmin & XAMPP",
        "Analisis Program (BNSP)",
      ],
    },
    {
      title: "IT Support, Jaringan & ERP",
      items: [
        "ITIL Foundation Service Management",
        "Basic Network Administration",
        "Instalasi & Navigasi Odoo ERP",
        "Git & GitHub",
        "Dokumentasi Teknis",
      ],
    },
    {
      title: "Administrasi & Pengolahan Data",
      items: [
        "Microsoft Office (Word, Excel, PowerPoint)",
        "Verifikasi & Validasi Data",
        "Rekapitulasi Data Survei",
        "Data Science Dasar",
        "Pengarsipan Dokumen",
      ],
    },
    {
      title: "Teknis, Otomasi & K3",
      items: [
        "Operator Otomasi PLC",
        "Teknik Instalasi Listrik (BNSP)",
        "Sampling & Preparasi Sampel",
        "Kepatuhan SOP & K3",
      ],
    },
    {
      title: "Bahasa & Kolaborasi",
      items: [
        "Bahasa Indonesia",
        "Bahasa Inggris (TOEFL)",
        "Koordinasi Tim",
        "Pelayanan Data Publik",
        "Problem Solving",
      ],
    },
  ],

  // 4. PENGALAMAN KERJA (Urut kronologis terbaru ke terlama)
  experiences: [
    {
      period: "03 November 2025 – 30 Januari 2026",
      category: "Statistik & Data",
      role: "IPDS (Integrasi Pengolahan dan Diseminasi Statistik)",
      organization: "Badan Pusat Statistik (BPS) Jakarta Barat · Jakarta Barat",
      description:
        "Membantu proses verifikasi, validasi, dan pengolahan data statistik wilayah Jakarta Barat, melakukan rekapitulasi data survei, menyusun laporan kegiatan operasional, serta mendukung pelayanan data publik.",
      tags: [
        "Validasi Data",
        "Pengolahan Statistik",
        "Rekap Survei",
        "Pelayanan Publik",
      ],
    },
    {
      period: "September 2022 – September 2026",
      category: "Administrasi & Operasional",
      role: "Staff Admin",
      organization: "PT Parama Tunas Agro · Jakarta Selatan",
      description:
        "Mengelola dan mengorganisir dokumen administrasi kantor serta arsip data operasional secara terstruktur, menyusun laporan berkala, menginput data transaksi harian menggunakan MS Office, serta berkoordinasi dengan tim internal dan eksternal.",
      tags: [
        "Administrasi Kantor",
        "MS Office",
        "Pengarsipan Data",
        "Koordinasi Tim",
      ],
    },
    {
      period: "Juli 2021 – Juli 2022",
      category: "Lapangan & Quality Control",
      role: "Sampler",
      organization: "PT Carsurin · Kendari",
      description:
        "Melakukan pengambilan sampel (sampling) nikel di area lapangan sesuai SOP dan standar keselamatan kerja, melaksanakan preparasi sampel sebelum analisis laboratorium, serta mendokumentasikan laporan hasil sampling secara sistematis.",
      tags: [
        "Sampling Lapangan",
        "Preparasi Sampel",
        "SOP & K3",
        "Dokumentasi Laporan",
      ],
    },
  ],

  // 5. PROYEK PILIHAN (Jalur folder sesuai repo: assets/project/)
  projects: [
    {
      shortTitle: "SIP PESANGGRAHAN",
      title: "SIP Pesanggrahan — Sistem Informasi Pelayanan Kelurahan",
      category: "Sistem Web · Layanan Publik",
      year: "2026",
      image: "assets/project/poster-sip-pesanggrahan.jpg",
      shortDesc:
        "Portal layanan digital Kelurahan Pesanggrahan untuk informasi UMKM, pengajuan & unduh surat mandiri, serta notifikasi email otomatis.",
      description:
        "Website dan aplikasi pelayanan publik digital untuk Kelurahan Pesanggrahan, Jakarta Selatan. Memuat portal informasi UMKM dan berita kelurahan, pengajuan serta pengunduhan surat administrasi secara digital 24/7, pelacakan status pengajuan secara real-time, keamanan login berbasis NIK, serta notifikasi otomatis ke email warga saat pengajuan disetujui.",
      features: [
        "Portal informasi UMKM, berita, dan profil layanan Kelurahan Pesanggrahan",
        "Pengajuan dan pengunduhan surat administrasi warga secara digital 24/7",
        "Sistem pelacakan status pengajuan real-time dengan autentikasi NIK",
        "Notifikasi status pengajuan otomatis ke email warga melalui protokol SMTP",
      ],
      tags: ["PHP", "MySQL", "SMTP Email", "Layanan Publik"],
    },
    {
      shortTitle: "MABAR COFFEE",
      title: "Mabar Coffee — Website Pemesanan & Pembayaran Digital",
      category: "Web App · F&B Ordering",
      year: "2025",
      image: "assets/project/poster-mabar-coffe.jpg",
      shortDesc:
        "Website pemesanan menu kafe langsung dari browser tanpa instal aplikasi, mendukung Dine-In, Take-Away, dan pembayaran QRIS/E-Wallet.",
      description:
        "Platform pemesanan dan pembayaran digital berbasis web untuk kafe yang dapat diakses langsung melalui scan QR atau browser tanpa perlu mengunduh aplikasi tambahan. Mendukung pemesanan Dine-In (dengan pemilihan nomor meja) maupun Take-Away, pengelolaan keranjang belanja interaktif, serta integrasi pembayaran digital instan.",
      features: [
        "Akses instan lewat scan QR atau browser tanpa perlu unduh aplikasi",
        "Pilihan layanan Dine-In (input nomor meja) dan Take-Away",
        "Katalog menu terstruktur (Coffee, Non-Coffee, Snacks, Meals) & keranjang belanja",
        "Pembayaran online instan mendukung QRIS, GoPay, ShopeePay, dan DANA",
      ],
      tags: ["Web Ordering", "Dine-In & Take-Away", "QRIS & E-Wallet", "UI/UX"],
    },
    {
      shortTitle: "EDUHADIR · UI/UX",
      title: "EduHadir — IN4MATICS CREATIVITY: UI/UX Design Competition",
      category: "UI/UX Design · Kompetisi Nasional",
      year: "2023",
      image: "assets/project/poster-lomba-uiux.jpg",
      shortDesc:
        "Desain UI/UX aplikasi absensi QR Code bertema Pendidikan & Teknologi pada kompetisi nasional HIMFO FTI Universitas YARSI.",
      description:
        "Karya desain antarmuka dan pengalaman pengguna (UI/UX) pada ajang kompetisi tingkat nasional IN4MATICS CREATIVITY: UI/UX Design Competition yang diselenggarakan oleh Himpunan Mahasiswa Teknik Informatika (HIMFO), Fakultas Teknologi Informasi, Universitas YARSI. Mengusung tema Pendidikan & Teknologi lewat solusi sistem absensi berbasis QR Code yang cepat, praktis, dan ramah pengguna.",
      features: [
        "Kompetisi desain UI/UX tingkat nasional oleh HIMFO FTI Universitas YARSI",
        "Alur pengalaman pengguna lengkap: Onboarding, Dashboard Jadwal, & QR Scanner",
        "Pemindaian QR Code real-time untuk mencatat kehadiran siswa dalam hitungan detik",
        "Design system konsisten dengan tipografi modern serta dukungan mode terang & gelap",
      ],
      tags: ["UI/UX Design", "Design System", "Mobile Prototype", "Kompetisi"],
    },
  ],

  // 6. PENDIDIKAN
  education: [
    {
      year: "2022 – 2026",
      institution: "Universitas Bina Sarana Informatika (UBSI)",
      major: "S1 Sistem Informasi",
    },
  ],

  // 7. SERTIFIKASI, SERTIFIKAT & PELATIHAN (12 DOKUMEN LENGKAP)
  documents: [
    {
      title: "Sertifikasi Kompetensi — Analisis Program",
      categories: ["Sertifikasi"],
      issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
      date: "2026",
      file: "assets/certificate/SERTIFIKAT KOMPETENSI ANALISIS PROGRAM.pdf",
    },
    {
      title: "Sertifikat Magang Badan Pusat Statistik",
      categories: ["Sertifikat"],
      issuer: "Badan Pusat Statistik Kota Jakarta Barat",
      date: "2026",
      file: "assets/certificate/Sertif Magang BPS Nanang.pdf",
    },
    {
      title: "ITIL Foundation Certificate in IT Service Management",
      categories: ["Sertifikat"],
      issuer: "ITIL Foundation Certificate in IT",
      date: "2026",
      file: "assets/certificate/ITIL Foundation Certificate in IT Nanang.pdf",
    },
    {
      title: "Sertifikat TOEFL",
      categories: ["Sertifikat"],
      issuer: "Lembaga Bahasa Universitas Bina Sarana Informatika",
      date: "2026",
      file: "assets/certificate/Surat_ TOEFL.pdf",
    },
    {
      title: "Instalasi dan Navigasi Odoo",
      categories: ["Sertifikat"],
      issuer: "PT. CTECH ERP INDONESIA",
      date: "2025",
      file: "assets/certificate/Instalasi dan Navigasi Odoo Nanang.pdf",
    },
    {
      title: "Pelatihan Junior Web Developer",
      categories: ["Sertifikat", "Pelatihan"],
      issuer: "Kementerian Komunikasi dan Informatika",
      date: "2023",
      file: "assets/certificate/Sertifikat-pelatihan-junior-web-developer Nanang.pdf",
    },
    {
      title: "Data Scientist",
      categories: ["Sertifikat"],
      issuer: "Kementerian Ketenagakerjaan Republik Indonesia",
      date: "2023",
      file: "assets/certificate/Kemnaker Nanang.pdf",
    },
    {
      title: "Database Systems",
      categories: ["Sertifikat"],
      issuer: "Ikatan Ahli Informatika Indonesia (IAII)",
      date: "2023",
      file: "assets/certificate/Sertifikat_IAII.pdf",
    },
    {
      title: "IN4MATICS CREATIVITY: UI/UX Design Competition",
      categories: ["Sertifikat"],
      issuer: "Universitas Yarsi",
      date: "2023",
      file: "assets/certificate/SERTIFIKAT LOMBA UI-UX NANANG.pdf",
    },
    {
      title: "Basic Network Administration Skill",
      categories: ["Sertifikat"],
      issuer: "CV. ATSWA INDONESIA",
      date: "2023",
      file: "assets/certificate/Basic Network Nanang.pdf",
    },
    {
      title: "Operator Otomasi PLC",
      categories: ["Pelatihan"],
      issuer: "Kementerian Ketenagakerjaan Republik Indonesia",
      date: "2020",
      file: "assets/certificate/Sertifikat BLK Listrik Nanang.pdf",
    },
    {
      title: "Teknik Instalasi Listrik",
      categories: ["Sertifikasi", "Pelatihan"],
      issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
      date: "2019",
      file: "assets/certificate/Sertifikat BNSP Listrik Nanang.pdf",
    },
  ],
};
