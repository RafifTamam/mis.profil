/**
 * Pusat Data Konten Bilingual (EN & ID)
 * ---------------------------------------------------------------------------
 * Seluruh teks profil, navigasi, hero banner, about, proyek, sertifikasi,
 * dan label antarmuka (UI strings) dikelola terpusat di file ini agar mudah
 * diperbarui tanpa perlu mengubah kode komponen React.
 */

export const DEFAULT_LANG = 'en';
export const SUPPORTED_LANGS = ['en', 'id'];

/**
 * Data identitas & tautan yang bersifat universal (dipakai bersama oleh EN & ID)
 */
export const sharedProfile = {
  name: 'Muhammad Rafif Tamam',
  username: 'rafiftamam', // TODO: ganti dengan username GitHub asli
  location: 'Jakarta, Indonesia',
  timezone: 'Asia/Jakarta',
  utcOffsetLabel: 'WIB / UTC+07:00',
  email: 'muhammadrafif.t5@gmail.com',

  // Konfigurasi avatar: saat ini memakai public/foto.jpg.
  // Catatan: siap diganti kapan saja ke file ilustrasi / pixel-art (mis. '/avatar-pixel.png')
  // tanpa perlu mengubah komponen Sidebar.
  avatar: {
    src: '/foto.jpg',
    fallbackInitials: 'RT',
    alt: {
      en: 'Profile photo of Muhammad Rafif Tamam',
      id: 'Foto profil Muhammad Rafif Tamam',
    },
  },

  // Prioritas Utama: Tautan Profesional (ditampilkan penuh di Sidebar)
  professionalLinks: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@rafiftamam', // TODO: ganti dengan username GitHub asli
      url: 'https://github.com/username', // TODO: ganti URL GitHub
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Muhammad Rafif Tamam',
      url: 'https://www.linkedin.com/in/muhammad-rafif-tamam-704664392',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'muhammadrafif.t5@gmail.com',
      url: 'mailto:muhammadrafif.t5@gmail.com',
      copyValue: 'muhammadrafif.t5@gmail.com',
    },
  ],

  // Prioritas Sekunder: Sosial Media Personal (ditampilkan halus/muted di bawah Sidebar)
  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@t_d_lrig',
      url: 'https://www.instagram.com/t_d_lrig/',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: '@urangngawi',
      url: 'https://www.tiktok.com/@urangngawi',
    },
  ],
};

export const content = {
  /* ==========================================================================
     ENGLISH (DEFAULT — 'en')
     ========================================================================== */
  en: {
    profile: {
      ...sharedProfile,
      avatarAlt: sharedProfile.avatar.alt.en,
      bio: 'Information Systems Student at UIN Syarif Hidayatullah Jakarta',
      institution: 'UIN Syarif Hidayatullah Jakarta',
      major: 'Information Systems',
    },

    nav: [
      { id: 'overview', label: 'Overview', href: '#overview' },
      { id: 'about', label: 'About', href: '#about' },
      { id: 'projects', label: 'Projects', href: '#projects' },
      { id: 'certifications', label: 'Certifications', href: '#certifications' },
    ],

    hero: {
      terminalPrompt: '> hello_world()',
      name: 'Muhammad Rafif Tamam',
      subtitle: 'Information Systems Student at UIN Syarif Hidayatullah Jakarta',
      interestPills: [
        'Information Systems',
        'Web Development',
        'System Analysis & Design',
        'Database & Process Modeling',
      ],
      splitBadges: [
        { label: 'focus', value: 'Web & Information Systems' },
        { label: 'campus', value: 'UIN Jakarta' },
        { label: 'status', value: 'Open to Collaboration' },
      ],
    },

    about: {
      sectionTitle: 'About Me',
      sectionCode: 'README.md',
      // TODO: Sesuaikan detail pengalaman organisasi atau topik tulisan spesifik Anda
      paragraphs: [
        'I am an Information Systems undergraduate at UIN Syarif Hidayatullah Jakarta with a strong interest in bridging business processes and practical software engineering. My academic journey focuses on understanding how structured data, clean interfaces, and well-designed workflows solve real operational problems.',
        'On the technical side, I actively explore modern frontend and web application development, relational database design, and system analysis using structured modeling tools. I value maintainable code, clear documentation, and user-centered digital products.',
        'Beyond technical coursework, I stay involved in student organization initiatives and collaborative campus activities while maintaining a habit of writing structured notes, technical summaries, and reflective articles to share knowledge clearly.',
      ],
      highlights: [
        {
          id: 'academic',
          label: 'Academic Core',
          value: 'Information Systems & System Analysis',
        },
        {
          id: 'organization',
          label: 'Campus & Organization',
          value: 'Team Collaboration & Event Operations', // TODO: ganti dengan nama organisasi/divisi asli
        },
        {
          id: 'writing',
          label: 'Writing & Documentation',
          value: 'Technical Notes, Specs & Essays', // TODO: ganti dengan fokus tulisan/publikasi asli
        },
      ],
    },

    // TODO: Ganti keempat proyek placeholder di bawah ini dengan proyek asli Anda
    projects: [
      {
        id: 'academic-workflow-portal',
        code: 'PROJECT / 01',
        title: 'Academic Workflow & Submission Portal',
        category: 'Information Systems Web App',
        role: 'System Analyst & Frontend Developer',
        shortDesc:
          'A centralized web portal streamlining student document submissions, advisor approvals, and status tracking.',
        fullDesc:
          'Designed to replace fragmented spreadsheet tracking in academic administration, this portal organizes student request forms, multi-step advisor reviews, and transparent status timelines in one clean dashboard.',
        highlights: [
          'Modeled end-to-end approval states and role-based views for students, advisors, and staff.',
          'Built responsive dashboard tables with instant status filtering and search.',
          'Standardized document checklists to reduce incomplete administrative submissions.',
        ],
        techStack: ['React', 'Tailwind CSS', 'PostgreSQL', 'REST API'],
        repoUrl: 'https://github.com/username/academic-workflow-portal', // TODO: ganti dengan URL repo asli
        demoUrl: '', // TODO: isi URL live demo jika tersedia (kosongkan jika tidak ada)
        themeVariant: 'violet-grid',
      },
      {
        id: 'umkm-inventory-pos',
        code: 'PROJECT / 02',
        title: 'SME Inventory & Sales Analytics System',
        category: 'Business Process & Data Dashboard',
        role: 'Full-Stack Developer',
        shortDesc:
          'Lightweight inventory monitoring and daily sales reporting dashboard tailored for small retail operations.',
        fullDesc:
          'An operational dashboard that helps small business owners record daily transactions, monitor low-stock alerts automatically, and review weekly revenue summaries without complex ERP overhead.',
        highlights: [
          'Designed normalized relational schema covering products, stock movements, and sales receipts.',
          'Implemented low-stock threshold indicators and concise daily/weekly performance summaries.',
          'Focused on fast keyboard-friendly transaction entry for cashier workflows.',
        ],
        techStack: ['JavaScript', 'Node.js', 'MySQL', 'Chart.js'],
        repoUrl: 'https://github.com/username/umkm-inventory-pos', // TODO: ganti dengan URL repo asli
        demoUrl: '',
        themeVariant: 'midnight-terminal',
      },
      {
        id: 'campus-event-hub',
        code: 'PROJECT / 03',
        title: 'Student Organization Event & Attendance Hub',
        category: 'Campus Organization Platform',
        role: 'Project Lead & Web Developer',
        shortDesc:
          'Event registration, participant verification, and digital certificate distribution hub for student seminars.',
        fullDesc:
          'Built to support campus organization committees in managing seminar registrations, quick check-in verification on event day, and structured post-event participant exports.',
        highlights: [
          'Streamlined participant registration flow with automated confirmation details.',
          'Created committee view for real-time attendance tracking and participant lookup.',
          'Reduced manual data cleaning before issuing participant certificates.',
        ],
        techStack: ['React', 'Vite', 'Supabase', 'Tailwind CSS'],
        repoUrl: 'https://github.com/username/campus-event-hub', // TODO: ganti dengan URL repo asli
        demoUrl: '',
        themeVariant: 'nebula-circuit',
      },
      {
        id: 'developer-portfolio-v2',
        code: 'PROJECT / 04',
        title: 'GitHub-Inspired Bilingual Developer Portfolio',
        category: 'Frontend Architecture & UI System',
        role: 'Designer & Frontend Engineer',
        shortDesc:
          'Personal digital identity dashboard built with a dark midnight-violet design system and instant EN/ID localization.',
        fullDesc:
          'A complete redesign of my personal profile from a single-column link page into a structured two-column developer portfolio featuring centralized bilingual content, accessible modal inspection, and automated GitHub Pages deployment.',
        highlights: [
          'Architected single-source bilingual data layer (EN/ID) decoupled from UI components.',
          'Crafted custom Midnight Dark + Violet token system with smooth keyboard-accessible interactions.',
          'Configured zero-backend static build ready for automated GitHub Pages CI/CD.',
        ],
        techStack: ['React', 'Vite', 'Tailwind CSS', 'GitHub Actions'],
        repoUrl: 'https://github.com/username/projek-profil', // TODO: ganti dengan URL repo asli
        demoUrl: 'https://username.github.io', // TODO: ganti dengan URL GitHub Pages asli
        themeVariant: 'lunar-horizon',
      },
    ],

    // TODO: Ganti keempat sertifikasi placeholder di bawah ini dengan sertifikasi asli Anda
    certifications: [
      {
        id: 'cert-web-foundations',
        title: 'Responsive Web Design & Modern Frontend Foundations',
        issuer: 'Dicoding Indonesia', // TODO: ganti penyelenggara asli
        year: '2025',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
        credentialUrl: 'https://example.com/verify/web-foundations', // TODO: ganti URL kredensial asli
      },
      {
        id: 'cert-sql-database',
        title: 'Relational Database Design & SQL Fundamentals',
        issuer: 'Oracle Academy / Coursera', // TODO: ganti penyelenggara asli
        year: '2025',
        tags: ['SQL', 'ERD', 'Data Modeling'],
        credentialUrl: 'https://example.com/verify/sql-database', // TODO: ganti URL kredensial asli
      },
      {
        id: 'cert-system-analysis',
        title: 'Information Systems Analysis & Business Process Modeling',
        issuer: 'Academic & Professional Workshop', // TODO: ganti penyelenggara asli
        year: '2024',
        tags: ['UML', 'BPMN', 'System Design'],
        credentialUrl: 'https://example.com/verify/system-analysis', // TODO: ganti URL kredensial asli
      },
      {
        id: 'cert-git-software',
        title: 'Version Control with Git & Collaborative Software Workflow',
        issuer: 'GitHub / Progate', // TODO: ganti penyelenggara asli
        year: '2024',
        tags: ['Git', 'GitHub', 'CI/CD Basics'],
        credentialUrl: 'https://example.com/verify/git-workflow', // TODO: ganti URL kredensial asli
      },
    ],

    ui: {
      languageToggleLabel: 'Switch language',
      localTimeLabel: 'Local time',
      professionalLinksTitle: 'Professional',
      socialLinksTitle: 'Elsewhere',
      copyEmail: 'Copy Email',
      copied: 'Copied!',
      projectsSectionTitle: 'Featured Projects',
      projectsSectionSubtitle:
        'Selected academic, organizational, and technical builds.',
      certificationsSectionTitle: 'Certifications & Training',
      certificationsSectionSubtitle:
        'Verified courses, workshops, and foundational credentials.',
      viewRepository: 'View repository',
      viewDetails: 'View details',
      liveDemo: 'Live Demo',
      verifyCredential: 'Verify Credential',
      close: 'Close',
      modalRoleLabel: 'Role & Contribution',
      modalHighlightsLabel: 'Key Highlights',
      modalTechStackLabel: 'Technologies',
      footerCopyright: '© 2026 Muhammad Rafif Tamam',
    },
  },

  /* ==========================================================================
     BAHASA INDONESIA ('id')
     ========================================================================== */
  id: {
    profile: {
      ...sharedProfile,
      avatarAlt: sharedProfile.avatar.alt.id,
      bio: 'Mahasiswa Sistem Informasi di UIN Syarif Hidayatullah Jakarta',
      institution: 'UIN Syarif Hidayatullah Jakarta',
      major: 'Sistem Informasi',
    },

    nav: [
      { id: 'overview', label: 'Ringkasan', href: '#overview' },
      { id: 'about', label: 'Tentang', href: '#about' },
      { id: 'projects', label: 'Proyek', href: '#projects' },
      { id: 'certifications', label: 'Sertifikasi', href: '#certifications' },
    ],

    hero: {
      terminalPrompt: '> hello_world()',
      name: 'Muhammad Rafif Tamam',
      subtitle: 'Mahasiswa Sistem Informasi di UIN Syarif Hidayatullah Jakarta',
      interestPills: [
        'Sistem Informasi',
        'Pengembangan Web',
        'Analisis & Desain Sistem',
        'Pemodelan Basis Data & Proses',
      ],
      splitBadges: [
        { label: 'fokus', value: 'Web & Sistem Informasi' },
        { label: 'kampus', value: 'UIN Jakarta' },
        { label: 'status', value: 'Terbuka untuk Kolaborasi' },
      ],
    },

    about: {
      sectionTitle: 'Tentang Saya',
      sectionCode: 'README.id.md',
      // TODO: Sesuaikan detail pengalaman organisasi atau topik tulisan spesifik Anda
      paragraphs: [
        'Saya adalah mahasiswa S1 Sistem Informasi di UIN Syarif Hidayatullah Jakarta yang memiliki ketertarikan kuat dalam menjembatani kebutuhan proses bisnis dengan rekayasa perangkat lunak yang fungsional. Fokus akademik saya berpusat pada bagaimana struktur data yang rapi, antarmuka yang bersih, dan alur sistem yang terukur dapat menyelesaikan masalah operasional nyata.',
        'Dari sisi teknis, saya aktif mendalami pengembangan aplikasi web modern, perancangan basis data relasional, serta analisis dan pemodelan sistem. Saya mengutamakan kode yang mudah dirawat, dokumentasi yang terstruktur, serta pengalaman pengguna yang jelas.',
        'Di luar perkuliahan teknis, saya turut aktif dalam kegiatan organisasi kemahasiswaan dan kolaborasi kepanitiaan kampus, sembari membangun kebiasaan menulis catatan teknis, rangkuman analisis, dan artikel reflektif untuk membagikan pengetahuan secara runtut.',
      ],
      highlights: [
        {
          id: 'academic',
          label: 'Fokus Akademik',
          value: 'Sistem Informasi & Analisis Sistem',
        },
        {
          id: 'organization',
          label: 'Organisasi & Kampus',
          value: 'Kolaborasi Tim & Operasional Kegiatan', // TODO: ganti dengan nama organisasi/divisi asli
        },
        {
          id: 'writing',
          label: 'Tulisan & Dokumentasi',
          value: 'Catatan Teknis, Spesifikasi & Esai', // TODO: ganti dengan fokus tulisan/publikasi asli
        },
      ],
    },

    // TODO: Ganti keempat proyek placeholder di bawah ini dengan proyek asli Anda
    projects: [
      {
        id: 'academic-workflow-portal',
        code: 'PROJECT / 01',
        title: 'Portal Alur Administrasi & Pengajuan Akademik',
        category: 'Aplikasi Web Sistem Informasi',
        role: 'System Analyst & Frontend Developer',
        shortDesc:
          'Portal web terpusat untuk merapikan pengajuan dokumen mahasiswa, persetujuan dosen pembimbing, dan pelacakan status.',
        fullDesc:
          'Dirancang untuk menggantikan pencatatan spreadsheet yang terpisah-pisah dalam administrasi akademik. Portal ini menyatukan formulir pengajuan mahasiswa, peninjauan bertahap, serta riwayat status yang transparan dalam satu antarmuka.',
        highlights: [
          'Memodelkan alur status persetujuan dan tampilan berbasis peran untuk mahasiswa, pembimbing, dan staf.',
          'Membangun tabel dashboard responsif dengan fitur pencarian dan filter status instan.',
          'Menstandarkan daftar kelengkapan berkas guna menekan kesalahan pengajuan administrasi.',
        ],
        techStack: ['React', 'Tailwind CSS', 'PostgreSQL', 'REST API'],
        repoUrl: 'https://github.com/username/academic-workflow-portal', // TODO: ganti dengan URL repo asli
        demoUrl: '', // TODO: isi URL live demo jika tersedia
        themeVariant: 'violet-grid',
      },
      {
        id: 'umkm-inventory-pos',
        code: 'PROJECT / 02',
        title: 'Sistem Inventaris & Analitik Penjualan UMKM',
        category: 'Proses Bisnis & Dashboard Data',
        role: 'Full-Stack Developer',
        shortDesc:
          'Dashboard pemantauan stok barang dan laporan penjualan harian yang ringan untuk operasional ritel skala kecil.',
        fullDesc:
          'Dashboard operasional yang membantu pelaku usaha kecil mencatat transaksi harian, memantau peringatan stok menipis secara otomatis, dan meninjau ringkasan pendapatan mingguan tanpa kerumitan sistem ERP besar.',
        highlights: [
          'Merancang skema basis data relasional ternormalisasi untuk produk, mutasi stok, dan nota penjualan.',
          'Mengimplementasikan indikator batas stok minimum serta ringkasan performa harian/mingguan.',
          'Mengoptimalkan kecepatan input transaksi agar nyaman digunakan pada alur kasir.',
        ],
        techStack: ['JavaScript', 'Node.js', 'MySQL', 'Chart.js'],
        repoUrl: 'https://github.com/username/umkm-inventory-pos', // TODO: ganti dengan URL repo asli
        demoUrl: '',
        themeVariant: 'midnight-terminal',
      },
      {
        id: 'campus-event-hub',
        code: 'PROJECT / 03',
        title: 'Sistem Registrasi & Presensi Kegiatan Organisasi',
        category: 'Platform Organisasi Kampus',
        role: 'Project Lead & Web Developer',
        shortDesc:
          'Pusat pendaftaran acara, verifikasi kehadiran peserta, dan pengelolaan data sertifikat seminar kemahasiswaan.',
        fullDesc:
          'Dibangun untuk mendukung panitia organisasi kampus dalam mengelola pendaftaran seminar, mempercepat verifikasi kehadiran saat hari acara, serta mengekspor data peserta secara rapi.',
        highlights: [
          'Menyederhanakan alur registrasi peserta lengkap dengan detail konfirmasi otomatis.',
          'Menyediakan tampilan panitia untuk pemantauan kehadiran real-time dan pencarian peserta.',
          'Mengurangi pekerjaan pembersihan data manual sebelum penerbitan sertifikat acara.',
        ],
        techStack: ['React', 'Vite', 'Supabase', 'Tailwind CSS'],
        repoUrl: 'https://github.com/username/campus-event-hub', // TODO: ganti dengan URL repo asli
        demoUrl: '',
        themeVariant: 'nebula-circuit',
      },
      {
        id: 'developer-portfolio-v2',
        code: 'PROJECT / 04',
        title: 'Portofolio Developer Bilingual Bergaya GitHub',
        category: 'Arsitektur Frontend & Sistem UI',
        role: 'Designer & Frontend Engineer',
        shortDesc:
          'Dashboard identitas digital personal dengan sistem desain gelap-ungu dan lokalisasi instan EN/ID.',
        fullDesc:
          'Perombakan menyeluruh web profil personal dari halaman tautan satu kolom menjadi portofolio developer dua kolom yang terstruktur, dilengkapi pusat data bilingual, modal detail proyek aksesibel, dan deployment otomatis GitHub Pages.',
        highlights: [
          'Merancang arsitektur lapisan data bilingual terpusat (EN/ID) yang terpisah dari komponen UI.',
          'Membangun sistem token warna Midnight Dark + Violet dengan interaksi halus dan ramah aksesibilitas.',
          'Mengonfigurasi build statis tanpa backend yang siap di-deploy otomatis via GitHub Actions.',
        ],
        techStack: ['React', 'Vite', 'Tailwind CSS', 'GitHub Actions'],
        repoUrl: 'https://github.com/username/projek-profil', // TODO: ganti dengan URL repo asli
        demoUrl: 'https://username.github.io', // TODO: ganti dengan URL GitHub Pages asli
        themeVariant: 'lunar-horizon',
      },
    ],

    // TODO: Ganti keempat sertifikasi placeholder di bawah ini dengan sertifikasi asli Anda
    certifications: [
      {
        id: 'cert-web-foundations',
        title: 'Responsive Web Design & Modern Frontend Foundations',
        issuer: 'Dicoding Indonesia', // TODO: ganti penyelenggara asli
        year: '2025',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
        credentialUrl: 'https://example.com/verify/web-foundations', // TODO: ganti URL kredensial asli
      },
      {
        id: 'cert-sql-database',
        title: 'Relational Database Design & SQL Fundamentals',
        issuer: 'Oracle Academy / Coursera', // TODO: ganti penyelenggara asli
        year: '2025',
        tags: ['SQL', 'ERD', 'Data Modeling'],
        credentialUrl: 'https://example.com/verify/sql-database', // TODO: ganti URL kredensial asli
      },
      {
        id: 'cert-system-analysis',
        title: 'Information Systems Analysis & Business Process Modeling',
        issuer: 'Workshop Akademik & Profesional', // TODO: ganti penyelenggara asli
        year: '2024',
        tags: ['UML', 'BPMN', 'System Design'],
        credentialUrl: 'https://example.com/verify/system-analysis', // TODO: ganti URL kredensial asli
      },
      {
        id: 'cert-git-software',
        title: 'Version Control with Git & Collaborative Software Workflow',
        issuer: 'GitHub / Progate', // TODO: ganti penyelenggara asli
        year: '2024',
        tags: ['Git', 'GitHub', 'CI/CD Basics'],
        credentialUrl: 'https://example.com/verify/git-workflow', // TODO: ganti URL kredensial asli
      },
    ],

    ui: {
      languageToggleLabel: 'Ganti bahasa',
      localTimeLabel: 'Waktu lokal',
      professionalLinksTitle: 'Profesional',
      socialLinksTitle: 'Sosial Media',
      copyEmail: 'Salin Email',
      copied: 'Tersalin!',
      projectsSectionTitle: 'Proyek Pilihan',
      projectsSectionSubtitle:
        'Kumpulan proyek akademik, organisasi, dan eksplorasi teknis.',
      certificationsSectionTitle: 'Sertifikasi & Pelatihan',
      certificationsSectionSubtitle:
        'Kursus terverifikasi, lokakarya, dan kredensial kompetensi dasar.',
      viewRepository: 'Lihat repositori',
      viewDetails: 'Lihat detail',
      liveDemo: 'Demo Langsung',
      verifyCredential: 'Verifikasi Kredensial',
      close: 'Tutup',
      modalRoleLabel: 'Peran & Kontribusi',
      modalHighlightsLabel: 'Sorotan Utama',
      modalTechStackLabel: 'Teknologi',
      footerCopyright: '© 2026 Muhammad Rafif Tamam',
    },
  },
};

export default content;
