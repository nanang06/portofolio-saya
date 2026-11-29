const PORTFOLIO_DATA = {
  // 1. IDENTITAS & HERO
  profile: {
    initials: "MN",
    name: "Muh. Nanang Wiraalifuddin",
    location: "Jakarta Selatan, Indonesia",
    badge: "Terbuka untuk Peluang!",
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
        icon: "✦",
        title: "4 bidang utama",
        desc: "Web & sistem, data, administrasi, dan IT support",
      },
      {
        icon: "↗",
        title: "Pengalaman kerja",
        desc: "BPS Jakarta Barat, administrasi perusahaan, & lapangan",
      },
      {
        icon: "⌘",
        title: "Tersertifikasi",
        desc: "BNSP Analisis Program, ITIL, Kominfo, & Kemnaker",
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
        title: "Web dan Sistem",
        desc: "Pengembangan aplikasi berbasis web, pemodelan UML, UI/UX, dan pengelolaan basis data MySQL.",
      },
      {
        number: "02",
        title: "Data & Administrasi",
        desc: "Verifikasi, validasi, rekapitulasi data statistik, serta pengarsipan dokumen terstruktur.",
      },
      {
        number: "03",
        title: "IT Support & Teknis",
        desc: "IT Service Management (ITIL), administrasi jaringan dasar, ERP Odoo, dan otomasi PLC.",
      },
    ],
  },

  // 3. KEAHLIAN (Marquee berjalan + Kategori Expandable)
  marqueeSkills: [
    { code: "5", name: "HTML5", color: "#E34F26" },
    { code: "CSS", name: "CSS3", color: "#1572B6" },
    { code: "JS", name: "JavaScript", color: "#D97706" },
    { code: "PHP", name: "PHP", color: "#777BB4" },
    { code: "SQL", name: "MySQL", color: "#00758F" },
    { code: "TW", name: "Tailwind CSS", color: "#0EA5E9" },
    { code: "UI", name: "UI/UX Design", color: "#EC4899" },
    { code: "ERP", name: "Odoo ERP", color: "#714B67" },
    { code: "ITIL", name: "ITIL Service", color: "#0284C7" },
    { code: "XL", name: "MS Office & Excel", color: "#16A34A" },
    { code: "Git", name: "Git & GitHub", color: "#F05032" },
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
      role: "IPDS",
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

  // 5. PROYEK PILIHAN
  projects: [
    {
      shortTitle: "SIPAK PESANGGRAHAN",
      title: "Sistem Informasi Pelayanan Administrasi Kependudukan",
      category: "Sistem Web · Skripsi",
      year: "2026",
      image: "",
      description:
        "Aplikasi berbasis web untuk mempermudah pengajuan dan pengelolaan layanan administrasi kependudukan di Kelurahan Pesanggrahan, Jakarta Selatan, lengkap dengan perancangan UML dan database relasional.",
      tags: ["PHP", "MySQL", "HTML/CSS", "UML"],
    },
    {
      shortTitle: "PERPUS SERKOM",
      title: "Sistem Basis Data & Autentikasi Perpustakaan",
      category: "Aplikasi Web & Database",
      year: "2026",
      image: "",
      description:
        "Implementasi skema basis data relasional perpustakaan di MySQL serta modul autentikasi pengguna berbasis PHP untuk uji kompetensi skema Analisis Program.",
      tags: ["PHP", "MySQL", "phpMyAdmin", "Database"],
    },
  ],

  // 6. PENDIDIKAN
  education: [
    {
      year: "2026",
      institution: "Universitas Bina Sarana Informatika (UBSI)",
      major: "S1 Sistem Informasi",
    },
  ],

  // 7. SERTIFIKASI, SERTIFIKAT & PELATIHAN (12 DOKUMEN LENGKAP)
  // Pastikan nama file & ekstensi (.pdf / .jpg / .png) di folder assets/sertifikat/ sama persis!
  documents: [
    {
      title: "Sertifikasi Kompetensi — Analisis Program",
      categories: ["Sertifikasi"],
      issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
      date: "2026",
      file: "assets/sertifikat/SERTIFIKAT KOMPETENSI ANALISIS PROGRAM.pdf",
    },
    {
      title: "Sertifikat Magang Badan Pusat Statistik",
      categories: ["Sertifikat"],
      issuer: "Badan Pusat Statistik Kota Jakarta Barat",
      date: "2026",
      file: "assets/sertifikat/Sertif Magang BPS Nanang.pdf",
    },
    {
      title: "ITIL Foundation Certificate in IT Service Management",
      categories: ["Sertifikat"],
      issuer: "ITIL Foundation Certificate in IT",
      date: "2026",
      file: "assets/sertifikat/ITIL Foundation Certificate in IT Nanang.pdf",
    },
    {
      title: "Sertifikat TOEFL",
      categories: ["Sertifikat"],
      issuer: "Lembaga Bahasa Universitas Bina Sarana Informatika",
      date: "2026",
      file: "assets/sertifikat/Surat_ TOEFL.pdf",
    },
    {
      title: "Instalasi dan Navigasi Odoo",
      categories: ["Sertifikat"],
      issuer: "PT. CTECH ERP INDONESIA",
      date: "2025",
      file: "assets/sertifikat/Instalasi dan Navigasi Odoo Nanang.pdf",
    },
    {
      title: "Pelatihan Junior Web Developer",
      categories: ["Sertifikat", "Pelatihan"],
      issuer: "Kementerian Komunikasi dan Informatika",
      date: "2023",
      file: "assets/sertifikat/Sertifikat-pelatihan-junior-web-developer Nanang.pdf",
    },
    {
      title: "Data Scientist",
      categories: ["Sertifikat"],
      issuer: "Kementerian Ketenagakerjaan Republik Indonesia",
      date: "2023",
      file: "assets/sertifikat/Kemnaker Nanang.pdf",
    },
    {
      title: "Database Systems",
      categories: ["Sertifikat"],
      issuer: "Ikatan Ahli Informatika Indonesia (IAII)",
      date: "2023",
      file: "assets/sertifikat/Sertifikat_IAII.pdf",
    },
    {
      title: "IN4MATICS CREATIVITY: UI/UX Design Competition",
      categories: ["Sertifikat"],
      issuer: "Universitas Yarsi",
      date: "2023",
      file: "assets/sertifikat/SERTIFIKAT LOMBA UI-UX NANANG.pdf",
    },
    {
      title: "Basic Network Administration Skill",
      categories: ["Sertifikat"],
      issuer: "CV. ATSWA INDONESIA",
      date: "2023",
      file: "assets/sertifikat/Basic Network Nanang.pdf",
    },
    {
      title: "Operator Otomasi PLC",
      categories: ["Pelatihan"],
      issuer: "Kementerian Ketenagakerjaan Republik Indonesia",
      date: "2020",
      file: "assets/sertifikat/Sertifikat BLK Listrik Nanang.pdf",
    },
    {
      title: "Teknik Instalasi Listrik",
      categories: ["Sertifikasi", "Pelatihan"],
      issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
      date: "2019",
      file: "assets/sertifikat/Sertifikat BNSP Listrik Nanang.pdf",
    },
  ],
};
