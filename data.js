const PORTFOLIO_DATA = {
  // 1. IDENTITAS & HERO
  profile: {
    initials: "NA", // Inisial logo di pojok kiri atas
    name: "Muh. Nanang Wiraalifuddin",
    location: "Jakarta, Indonesia",
    badge: "Terbuka untuk Peluang!",
    roles: ["IT Support", "Pengembangan Web", "Data & Survey"],
    summary:
      "Saya memadukan dukungan teknis, pengembangan aplikasi web, dan pengolahan data untuk membantu pekerjaan menjadi lebih praktis, rapi, dan mudah digunakan.",
    photo: "assets/foto-profil.jpeg",
    cvFile: "assets/cv-saya.pdf", // Bisa diganti file PDF CV terbaru kapan saja
    email: "arilnanang99@gmail.com",
    phone: "+62 822-4730-9260",
    github: "https://github.com/nanang06",
    highlights: [
      {
        icon: "✦",
        title: "Bidang Utama",
        desc: "Teknis, web, visual, dan data",
      },
      {
        icon: "↗",
        title: "Pengalaman",
        desc: "Proyek sistem & pengolahan data",
      },
      {
        icon: "⌘",
        title: "Berorientasi Solusi",
        desc: "Teliti, adaptif, dan kolaboratif",
      },
    ],
  },

  // 2. TENTANG SAYA & 3 PILAR UTAMA
  about: {
    description:
      "Saya tertarik pada pekerjaan yang menggabungkan teknologi, kreativitas, dan pemecahan masalah. Terbiasa bekerja dengan data terstruktur, membangun antarmuka web yang responsif, serta menyusun dokumentasi teknis yang mudah dipahami.",
    pillars: [
      {
        number: "01",
        title: "Dukungan Teknis",
        desc: "Pemeriksaan kendala sistem, bantuan pengguna, dan dokumentasi teknis.",
      },
      {
        number: "02",
        title: "Web dan Sistem",
        desc: "Antarmuka responsif, pengelolaan database, dan aplikasi berbasis web.",
      },
      {
        number: "03",
        title: "Desain dan Data",
        desc: "Visual komunikasi, validasi data, dan dukungan operasional.",
      },
    ],
  },

  // 3. KEAHLIAN (Marquee berjalan + Kategori Expandable)
  marqueeSkills: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "PHP",
    "Laravel",
    "MySQL",
    "Tailwind CSS",
    "Figma",
    "Excel",
    "Git",
  ],
  skillCategories: [
    {
      title: "Web & Pengembangan Sistem",
      items: [
        "HTML5 & CSS3",
        "Tailwind CSS & Bootstrap",
        "JavaScript",
        "PHP & Laravel",
        "MySQL",
      ],
    },
    {
      title: "IT Support & Dev Tools",
      items: [
        "Visual Studio Code",
        "Git & GitHub",
        "Postman",
        "Troubleshooting",
        "Dokumentasi Teknis",
      ],
    },
    {
      title: "Data & Basis Data",
      items: [
        "Microsoft Excel",
        "Google Sheets",
        "MySQL",
        "Validasi & Rekap Data",
      ],
    },
    {
      title: "Desain & Visual",
      items: ["Figma", "Canva", "Adobe Photoshop", "Tata Letak UI"],
    },
  ],

  // 4. PENGALAMAN KERJA / ORGANISASI
  experiences: [
    {
      period: "2025 — Sekarang",
      category: "Web & Sistem",
      role: "Web Developer (Proyek)",
      organization: "Instansi / Perusahaan",
      description:
        "Merancang dan membangun sistem informasi berbasis web untuk mempermudah pelayanan administrasi dan rekapitulasi data.",
      tags: ["PHP", "MySQL", "Bootstrap", "Analisis Sistem"],
    },
    {
      period: "2024",
      category: "Statistik & Data",
      role: "Petugas Pendataan & Validasi",
      organization: "Kegiatan Survei Lapangan",
      description:
        "Melakukan wawancara responden, pemeriksaan kelengkapan berkas, serta validasi konsistensi data sesuai pedoman.",
      tags: ["Pendataan", "Validasi Data", "Koordinasi"],
    },
  ],

  // 5. PROYEK PILIHAN
  projects: [
    {
      title: "Sistem Informasi Pelayanan Web",
      category: "Sistem Web",
      year: "2026",
      image: "assets/proyek/proyek-1.png",
      description:
        "Aplikasi berbasis web untuk pengelolaan pengajuan layanan, database terpusat, dan pemantauan status secara real-time.",
      tags: ["PHP", "MySQL", "Tailwind CSS"],
    },
  ],

  // 6. PENDIDIKAN
  education: [
    {
      year: "2026",
      institution: "Universitas Bina Sarana Informatika",
      major: "Sistem Informasi",
    },
    {
      year: "2017 — 2020",
      institution: "SMK / SMA Anda",
      major: "Jurusan Anda",
    },
  ],

  // 7. SERTIFIKASI, SERTIFIKAT & PELATIHAN (DINAMIS!)
  // Cukup copy-paste blok di bawah untuk menambah berkas baru.
  // Kategori harus salah satu dari: "Sertifikasi", "Sertifikat", atau "Pelatihan"
  // File mendukung format .pdf maupun gambar (.jpg, .png, .webp)
  documents: [
    {
      title: "BNSP Program Analyst",
      category: "Sertifikasi",
      issuer: "LSP Universitas Bina Sarana Informatika",
      date: "06 Maret 2026 · Berlaku 3 tahun",
      file: "assets/sertifikat/sertifikat-bnsp.pdf",
    },
    {
      title: "Sertifikat Penghargaan Proyek",
      category: "Sertifikat",
      issuer: "Instansi Penyelenggara",
      date: "25 Agustus 2026",
      file: "assets/sertifikat/sertifikat-pelatihan.jpg",
    },
    {
      title: "Pelatihan Junior Web Developer",
      category: "Pelatihan",
      issuer: "Kominfo / BPPTIK",
      date: "19 Januari 2023",
      file: "assets/sertifikat/sertifikat-bnsp.pdf",
    },
  ],
};
