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
  username: 'RafifTamam',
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
      handle: '@RafifTamam',
      url: 'https://github.com/RafifTamam',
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

    projects: [
      {
        id: 'kerjakan-yuk',
        code: 'PROJECT / 01',
        title: 'Kerjakan-Yuk',
        category: 'Browser Extension / Productivity',
        role: 'Creator & Developer',
        shortDesc:
          'Local-first Brave browser extension (Manifest V3) for managing daily tasks privately without cloud dependencies.',
        fullDesc:
          'A Manifest V3 browser extension built for Brave to handle daily task management entirely locally without the cloud. All task data is stored directly inside chrome.storage.local within the user’s browser profile—requiring no account, no external server, no telemetry, and no network connection.',
        highlights: [
          'Built on the Manifest V3 extension architecture specifically targeted for the Brave browser.',
          'Stores all daily task data directly in chrome.storage.local inside the user’s local browser profile.',
          'Operates strictly offline and locally with zero accounts, servers, telemetry, or network requests.',
        ],
        techStack: ['TypeScript', 'Rust', 'CSS', 'JavaScript'],
        repoUrl: 'https://github.com/RafifTamam/Kerjakan-Yuk',
        demoUrl: '',
        themeVariant: 'violet-grid',
      },
      {
        id: 'watchspin',
        code: 'PROJECT / 02',
        title: 'WatchSpin',
        category: 'Web Application / Entertainment',
        role: 'Creator & Developer',
        shortDesc:
          'Web application for saving a movie and series wishlist and picking tonight’s watch through a weighted card roulette.',
        fullDesc:
          'A web application built to store personal movie and series wishlists while making it effortless to choose what to watch tonight using an interactive weighted card roulette mechanism.',
        highlights: [
          'Manages personal watch wishlists covering both movies and series in one clean web interface.',
          'Selects tonight’s watch from the saved list through an interactive weighted card roulette mechanism.',
          'Crafted as a fast, lightweight client-side web application using vanilla JavaScript, CSS, and HTML.',
        ],
        techStack: ['JavaScript', 'CSS', 'HTML'],
        repoUrl: 'https://github.com/RafifTamam/WatchSpin',
        demoUrl: 'https://watchspin.vercel.app/',
        themeVariant: 'nebula-circuit',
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
        'Selected software projects and practical technical builds.',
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

    projects: [
      {
        id: 'kerjakan-yuk',
        code: 'PROJECT / 01',
        title: 'Kerjakan-Yuk',
        category: 'Ekstensi Browser / Produktivitas',
        role: 'Creator & Developer',
        shortDesc:
          'Ekstensi browser Brave (Manifest V3) untuk manajemen tugas harian secara lokal sepenuhnya tanpa ketergantungan cloud.',
        fullDesc:
          'Ekstensi browser Brave berbasis Manifest V3 yang dirancang untuk manajemen tugas harian secara lokal tanpa cloud. Seluruh data tugas disimpan langsung di chrome.storage.local pada profil browser pengguna — bekerja sepenuhnya mandiri tanpa akun, tanpa server, tanpa telemetri, dan tanpa koneksi jaringan.',
        highlights: [
          'Dibangun menggunakan arsitektur ekstensi Manifest V3 yang ditujukan untuk browser Brave.',
          'Menyimpan seluruh data tugas harian secara lokal melalui chrome.storage.local langsung pada profil browser pengguna.',
          'Beroperasi privat tanpa cloud: tanpa registrasi akun, tanpa server eksternal, tanpa telemetri, dan tanpa koneksi jaringan.',
        ],
        techStack: ['TypeScript', 'Rust', 'CSS', 'JavaScript'],
        repoUrl: 'https://github.com/RafifTamam/Kerjakan-Yuk',
        demoUrl: '',
        themeVariant: 'violet-grid',
      },
      {
        id: 'watchspin',
        code: 'PROJECT / 02',
        title: 'WatchSpin',
        category: 'Aplikasi Web / Hiburan',
        role: 'Creator & Developer',
        shortDesc:
          'Aplikasi web untuk menyimpan wishlist film dan series serta memilih tontonan malam ini menggunakan weighted card roulette.',
        fullDesc:
          'Aplikasi web untuk menyimpan dan merapikan daftar keinginan (wishlist) film maupun series, lalu membantu memilih tontonan malam ini secara interaktif menggunakan mekanisme weighted card roulette.',
        highlights: [
          'Menyimpan dan mengelola daftar wishlist tontonan untuk kategori film dan series dalam satu antarmuka web.',
          'Menentukan pilihan tontonan malam ini dari daftar yang tersimpan menggunakan mekanisme weighted card roulette.',
          'Dibangun ringan di sisi klien menggunakan JavaScript murni, CSS, dan HTML.',
        ],
        techStack: ['JavaScript', 'CSS', 'HTML'],
        repoUrl: 'https://github.com/RafifTamam/WatchSpin',
        demoUrl: 'https://watchspin.vercel.app/',
        themeVariant: 'nebula-circuit',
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
        'Kumpulan proyek perangkat lunak dan eksplorasi teknis pilihan.',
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
