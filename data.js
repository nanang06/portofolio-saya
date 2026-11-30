const PORTFOLIO_DATA = {
  // 1. IDENTITAS & HERO
  profile: {
    initials: "MNW",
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
        title: "6 Bidang Keahlian IT",
        desc: "Web & sistem informasi, basis data, jaringan, data analytics, ERP, & otomasi.",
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

  // 3. KEAHLIAN (Marquee berjalan berikon SVG + 6 Kategori Bidang IT)
  marqueeSkills: [
    { name: "HTML5 & CSS3", icon: "code", code: "HTML", color: "#e34f26" },
    { name: "JavaScript", icon: "js", code: "JS", color: "#eab308" },
    { name: "PHP & Web App", icon: "php", code: "PHP", color: "#777bb4" },
    {
      name: "Tailwind & Bootstrap",
      icon: "palette",
      code: "CSS",
      color: "#06b6d4",
    },
    {
      name: "MySQL & Database",
      icon: "database",
      code: "SQL",
      color: "#00758f",
    },
    {
      name: "Analisis Sistem (UML)",
      icon: "diagram",
      code: "UML",
      color: "#6366f1",
    },
    { name: "REST API & SMTP", icon: "api", code: "API", color: "#10b981" },
    { name: "Git & GitHub", icon: "git", code: "GIT", color: "#f05032" },
    { name: "Odoo ERP", icon: "erp", code: "ERP", color: "#714b67" },
    {
      name: "ITIL Service Mgmt",
      icon: "shield",
      code: "ITIL",
      color: "#2563eb",
    },
    {
      name: "Jaringan & MikroTik",
      icon: "network",
      code: "NET",
      color: "#0ea5e9",
    },
    {
      name: "RapidMiner & Data",
      icon: "chart",
      code: "DATA",
      color: "#f97316",
    },
    {
      name: "Zapier Automation",
      icon: "bolt",
      code: "AUTO",
      color: "#ff4f00",
    },
    { name: "UI/UX & Figma", icon: "figma", code: "UI", color: "#ec4899" },
    {
      name: "MS Office & Excel",
      icon: "spreadsheet",
      code: "XLS",
      color: "#16a34a",
    },
    { name: "Otomasi PLC", icon: "cpu", code: "PLC", color: "#4f46e5" },
  ],
  skillCategories: [
    {
      title: "Web & Full-Stack Development",
      icon: "globe",
      accent: "indigo",
      items: [
        "HTML5 & CSS3",
        "JavaScript (ES6+)",
        "PHP Native & Framework",
        "Tailwind CSS & Bootstrap",
        "REST API & JSON",
        "Notifikasi Email SMTP",
        "Responsive Web Design",
      ],
    },
    {
      title: "Analisis Sistem & Basis Data",
      icon: "database",
      accent: "blue",
      items: [
        "Perancangan ERD & LRS",
        "Diagram UML (Use Case, Activity, Sequence)",
        "Database Systems (IAII)",
        "MySQL & Query Optimization",
        "phpMyAdmin & XAMPP",
        "Analisis Program (BNSP)",
        "SDLC Waterfall & Agile",
      ],
    },
    {
      title: "IT Infrastructure, Jaringan & Cloud",
      icon: "network",
      accent: "cyan",
      items: [
        "Basic Network Administration (TCP/IP, LAN/WAN)",
        "Konfigurasi Router & MikroTik Dasar",
        "ITIL Foundation Service Management",
        "Troubleshooting Hardware & OS",
        "Deployment Hosting & cPanel",
        "Git & GitHub Version Control",
        "Keamanan Informasi Dasar",
      ],
    },
    {
      title: "Data Analytics, BI & Automasi AI",
      icon: "chart",
      accent: "amber",
      items: [
        "Pengolahan & Validasi Data Statistik",
        "Data Mining (RapidMiner)",
        "Microsoft Excel (Pivot Table, XLOOKUP)",
        "Visualisasi Data & Dashboard",
        "Workflow Automation (Zapier)",
        "AI Productivity & Prompt Engineering",
      ],
    },
    {
      title: "Enterprise System (ERP) & Dokumentasi",
      icon: "erp",
      accent: "purple",
      items: [
        "Instalasi & Navigasi Odoo ERP",
        "Konfigurasi Modul Bisnis & Inventory",
        "Penyusunan SOP & Dokumentasi Teknis",
        "User Acceptance Testing (UAT)",
        "MS Word & PowerPoint Profesional",
      ],
    },
    {
      title: "UI/UX Design & Otomasi Industri",
      icon: "cpu",
      accent: "rose",
      items: [
        "UI/UX Wireframing & Prototyping",
        "Desain Grafis, Poster & Flyer (Canva)",
        "Operator Otomasi PLC (BLK Kendari)",
        "Ladder Diagram & Kontrol Industri",
        "Teknik Instalasi Listrik (BNSP)",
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
