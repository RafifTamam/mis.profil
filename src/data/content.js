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

  // Konfigurasi avatar: memakai ilustrasi pixel art di public/gambar.jpeg
  // (public/foto.jpg tetap disimpan sebagai backup).
  avatar: {
    src: '/gambar.jpeg',
    fallbackInitials: 'RT',
    alt: {
      en: 'Pixel art avatar of Muhammad Rafif Tamam',
      id: 'Avatar pixel art Muhammad Rafif Tamam',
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
      terminalPrompt: '> hello_world();',
      name: 'Muhammad Rafif Tamam',
      subtitle: 'Information Systems Student at UIN Syarif Hidayatullah Jakarta',
      interestPillsLabel: 'Focus areas and academic interests',
      interestPills: [
        { id: 'systems', label: 'Information Systems' },
        { id: 'web', label: 'Web Development' },
        { id: 'analysis', label: 'System Analysis & Design' },
        { id: 'database', label: 'Database & Process Modeling' },
      ],
      techPillsLabel: 'Technologies used across projects and explorations',
      techPillTitleSuffix: 'used in projects',
      techPills: ['TypeScript', 'JavaScript', 'Rust', 'HTML', 'CSS'],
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
        'I am an Information Systems undergraduate at UIN Syarif Hidayatullah Jakarta who enjoys understanding how business processes, structured data, and simple digital interfaces can work together to solve everyday operational problems.',
        'Alongside coursework in system analysis, database modeling, and workflow design, I actively explore web development by building practical prototypes, lightweight web apps, and local-first browser extensions—often experimenting with modern tooling and AI-assisted workflows to turn ideas into working tools while learning along the way.',
        'Outside of technical explorations, I stay involved in student organization initiatives and collaborative campus activities while maintaining a habit of writing structured study notes, process summaries, and reflective pieces to clarify what I learn.',
      ],
      highlights: [
        {
          id: 'tech-focus',
          label: 'FOCUS AREA',
          value: 'Information Systems & Web Prototyping',
        },
        {
          id: 'web-tools',
          label: 'PROJECT EXPLORATION',
          value: 'Web Apps & Local-First Extensions',
        },
        {
          id: 'currently-learning',
          label: 'CURRENTLY LEARNING',
          value: 'Web Fundamentals, Databases & Workflows',
        },
      ],
    },

    techStack: {
      sectionTitle: 'Technologies Used',
      sectionCode: 'stack.json',
      subtitle:
        "Languages, frameworks, and tools I've used across my projects and technical explorations.",
      categories: [
        {
          id: 'languages',
          title: 'Languages & Markup Used',
          items: [
            { id: 'typescript', name: 'TypeScript' },
            { id: 'javascript', name: 'JavaScript' },
            { id: 'rust', name: 'Rust' },
            { id: 'html5', name: 'HTML5' },
            { id: 'css3', name: 'CSS3' },
          ],
        },
        {
          id: 'tools',
          title: 'Frameworks & Tools Used',
          items: [
            { id: 'react', name: 'React' },
            { id: 'vite', name: 'Vite' },
            { id: 'tailwindcss', name: 'Tailwind CSS' },
            { id: 'git', name: 'Git' },
            { id: 'github', name: 'GitHub' },
            { id: 'vscode', name: 'VS Code' },
          ],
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

    // TODO: tambahkan objek sertifikasi di sini saat sudah siap
    /* { id, title, issuer, year, tags, credentialUrl } */
    certifications: [],

    ui: {
      languageToggleLabel: 'Switch language',
      localTimeLabel: 'Local time',
      professionalLinksTitle: 'Professional',
      socialLinksTitle: 'Elsewhere',
      copyEmail: 'Copy Email',
      copied: 'Copied!',
      projectsSectionTitle: 'Featured Projects',
      projectsSectionSubtitle:
        'Selected practical prototypes, web apps, and technical explorations.',
      certificationsSectionTitle: 'Certifications & Training',
      certificationsSectionSubtitle:
        'Verified courses, workshops, and foundational credentials.',
      certificationsEmptyTitle: 'Updating Soon',
      certificationsEmptyDescription:
        'Certifications & training records are currently being curated and will be added soon.',
      certificationsEmptyBadge: 'In Progress',
      viewRepository: 'View repository',
      viewDetails: 'View details',
      detailsShort: 'Details',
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
      terminalPrompt: '> hello_world();',
      name: 'Muhammad Rafif Tamam',
      subtitle: 'Mahasiswa Sistem Informasi di UIN Syarif Hidayatullah Jakarta',
      interestPillsLabel: 'Bidang fokus dan minat akademik',
      interestPills: [
        { id: 'systems', label: 'Sistem Informasi' },
        { id: 'web', label: 'Pengembangan Web' },
        { id: 'analysis', label: 'Analisis & Desain Sistem' },
        { id: 'database', label: 'Pemodelan Basis Data & Proses' },
      ],
      techPillsLabel: 'Teknologi yang digunakan dalam proyek dan eksplorasi',
      techPillTitleSuffix: 'digunakan di proyek',
      techPills: ['TypeScript', 'JavaScript', 'Rust', 'HTML', 'CSS'],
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
        'Saya adalah mahasiswa S1 Sistem Informasi di UIN Syarif Hidayatullah Jakarta yang tertarik memahami bagaimana proses bisnis, struktur data, dan antarmuka digital yang sederhana dapat saling terhubung untuk membantu menyelesaikan kebutuhan operasional sehari-hari.',
        'Di samping perkuliahan analisis sistem, pemodelan basis data, dan perancangan alur kerja, saya aktif bereksplorasi di bidang pengembangan web dengan membangun prototipe praktis, aplikasi web ringan, dan ekstensi browser local-first—termasuk memanfaatkan workflow eksploratif serta bantuan AI untuk mewujudkan ide sekaligus terus belajar di sepanjang prosesnya.',
        'Di luar eksplorasi teknis, saya turut aktif dalam kegiatan organisasi kemahasiswaan dan kolaborasi kepanitiaan kampus, sembari membiasakan diri menulis catatan belajar yang terstruktur, rangkuman proses, dan tulisan reflektif untuk memperjelas pemahaman.',
      ],
      highlights: [
        {
          id: 'tech-focus',
          label: 'FOKUS & MINAT',
          value: 'Sistem Informasi & Prototipe Web',
        },
        {
          id: 'web-tools',
          label: 'EKSPLORASI PROYEK',
          value: 'Aplikasi Web & Ekstensi Local-First',
        },
        {
          id: 'currently-learning',
          label: 'SEDANG DIPELAJARI',
          value: 'Dasar Web, Basis Data & Alur Proses',
        },
      ],
    },

    techStack: {
      sectionTitle: 'Teknologi yang Pernah Digunakan',
      sectionCode: 'stack.json',
      subtitle:
        'Bahasa, framework, dan tools yang pernah saya gunakan dalam pengembangan proyek dan eksplorasi teknis.',
      categories: [
        {
          id: 'languages',
          title: 'Bahasa & Markup yang Digunakan',
          items: [
            { id: 'typescript', name: 'TypeScript' },
            { id: 'javascript', name: 'JavaScript' },
            { id: 'rust', name: 'Rust' },
            { id: 'html5', name: 'HTML5' },
            { id: 'css3', name: 'CSS3' },
          ],
        },
        {
          id: 'tools',
          title: 'Framework & Tools yang Digunakan',
          items: [
            { id: 'react', name: 'React' },
            { id: 'vite', name: 'Vite' },
            { id: 'tailwindcss', name: 'Tailwind CSS' },
            { id: 'git', name: 'Git' },
            { id: 'github', name: 'GitHub' },
            { id: 'vscode', name: 'VS Code' },
          ],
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

    // TODO: tambahkan objek sertifikasi di sini saat sudah siap
    /* { id, title, issuer, year, tags, credentialUrl } */
    certifications: [],

    ui: {
      languageToggleLabel: 'Ganti bahasa',
      localTimeLabel: 'Waktu lokal',
      professionalLinksTitle: 'Profesional',
      socialLinksTitle: 'Sosial Media',
      copyEmail: 'Salin Email',
      copied: 'Tersalin!',
      projectsSectionTitle: 'Proyek Pilihan',
      projectsSectionSubtitle:
        'Kumpulan prototipe praktis, aplikasi web, dan eksplorasi teknis pilihan.',
      certificationsSectionTitle: 'Sertifikasi & Pelatihan',
      certificationsSectionSubtitle:
        'Kursus terverifikasi, lokakarya, dan kredensial kompetensi dasar.',
      certificationsEmptyTitle: 'Segera Menyusul',
      certificationsEmptyDescription:
        'Daftar sertifikasi & pelatihan sedang dalam proses kurasi dan akan segera menyusul.',
      certificationsEmptyBadge: 'Dalam Kurasi',
      viewRepository: 'Lihat repositori',
      viewDetails: 'Lihat detail',
      detailsShort: 'Detail',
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
