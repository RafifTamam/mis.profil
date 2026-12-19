# Product Requirements Document (PRD)
## Redesign Web Profil & Portofolio — Muhammad Rafif Tamam

| Metadata | Detail |
| :--- | :--- |
| **Versi Dokumen** | 1.0 (Final Specification) |
| **Pemilik Proyek** | Muhammad Rafif Tamam |
| **Target Platform** | Web Statis — GitHub Pages |
| **Tech Stack** | React + Vite + Tailwind CSS + JavaScript (`.jsx`) + `lucide-react` |
| **Referensi Visual** | GitHub Dark Profile + Midnight Violet Aesthetic |

---

## 1. Ringkasan Eksekutif & Tujuan Produk

Proyek ini bertujuan merombak total web profil statis sebelumnya (yang masih berformat *link-in-bio* satu kolom) menjadi **web portofolio profesional bergaya *GitHub-inspired Developer Dashboard***.

Website ini dirancang sebagai pusat identitas digital yang serius untuk:
1. **Karier & Rekruter:** Memperkenalkan latar belakang mahasiswa Sistem Informasi (UIN Syarif Hidayatullah Jakarta) secara ringkas dan kredibel.
2. **Portofolio Proyek:** Menampilkan proyek teknis dalam format visual yang rapi beserta detail mendalam melalui modal interaktif.
3. **Kredensial & Aktivitas:** Merangkum sertifikasi/pelatihan terverifikasi, pengalaman organisasi, dan tulisan/publikasi.

### Kriteria Keberhasilan (v1.0)
- Pengunjung dapat memahami identitas, fokus bidang, dan proyek utama dalam waktu < 10 detik.
- Pergantian bahasa **Inggris (EN)** dan **Indonesia (ID)** berjalan instan tanpa *reload* halaman.
- Seluruh konten (teks, proyek, sertifikasi, tautan) terpusat di satu file `src/data/content.js` sehingga mudah diperbarui tanpa menyentuh kode komponen.
- Proyek lolos `npm run build` tanpa error dan ter-deploy otomatis ke GitHub Pages.

---

## 2. Sistem Desain & Identitas Visual

### 2.1 Palet Warna (Midnight Dark + Violet Accent)
Website menggunakan **Dark Mode eksklusif** (tanpa toggle Light Mode) demi menjaga ketajaman estetika malam dan kesederhanaan kode.

| Token / Peran | Hex | Penggunaan |
| :--- | :--- | :--- |
| **Canvas Background** | `#0d1117` | Latar belakang utama halaman |
| **Panel / Card Surface** | `#13161f` | Permukaan kanvas kanan, kartu proyek, dan modal |
| **Elevated Surface** | `#161b22` | Permukaan sidebar, navbar, dan badge gelap |
| **Border Subtle** | `#262b36` | Garis tepi panel, kartu, dan pemisah (*divider*) |
| **Primary Accent** | `#a855f7` | Tombol utama, *active state*, dan *hover glow* |
| **Secondary Accent** | `#c084fc` | Teks highlight, label kode, dan link aktif |
| **Banner Gradient** | `#1a1025` → `#2d1b4e` | Latar belakang Hero Banner bernuansa malam |
| **Text Primary** | `#f0f6fc` | Judul, nama, dan teks utama |
| **Text Muted** | `#8b949e` | Deskripsi, metadata, dan ikon sekunder |

### 2.2 Tipografi
- **UI & Body Font:** `Inter` (via Google Fonts) — untuk heading, paragraf, dan tombol.
- **Technical / Code Font:** `JetBrains Mono` (via Google Fonts) — untuk teks terminal (`> hello_world()`), nomor proyek (`PROJECT / 01`), jam lokal, tahun sertifikasi, dan *pill* teknologi.

### 2.3 Avatar & Hero Banner
- **Avatar Sidebar:** Menggunakan `public/foto.jpg` dalam bingkai lingkaran ber-border gelap-ungu (`#262b36` / `#a855f7` saat hover) lengkap dengan *fallback* inisial `RT`. Konfigurasi di `src/data/content.js` disiapkan agar kamu bisa dengan mudah mengganti `foto.jpg` ke file ilustrasi / *pixel-art* kapan saja tanpa mengubah komponen.
- **Hero Banner Ilustrasi Malam:** Panel lebar di bagian atas kanvas kanan yang menampilkan ilustrasi siluet malam & bulan bernuansa ungu (dibuat menggunakan inline SVG/CSS ringan agar tajam di semua layar tanpa membebani ukuran file), dipadukan dengan teks `> hello_world()`, nama lengkap, institusi, dan *pill* bidang fokus.

---

## 3. Arsitektur Informasi & Struktur Layout

Menggunakan **Layout 2 Kolom Asimetris ala GitHub** pada layar desktop (`>= 1024px`), dan otomatis menumpuk vertikal (*stacked*) pada layar tablet/mobile (`< 1024px`).

### 3.1 Top Navigation Bar (Sticky)
- **Kiri:** Tab navigasi *smooth-scroll* (`Overview`, `About`, `Projects`, `Certifications`) dengan indikator garis bawah ungu pada section yang sedang aktif.
- **Kanan:** Tombol toggle bahasa **`EN | ID`** yang ringkas.
- **Mobile:** Navigasi responsif yang tetap rapi dan mudah dijangkau ibu jari.

### 3.2 Left Sidebar (Sticky di Desktop)
- **Foto Profil / Avatar:** Lingkaran proporsional (`foto.jpg` / siap swap ke *pixel-art*).
- **Identitas:** Nama (`Muhammad Rafif Tamam`), handle GitHub, dan tagline singkat (*Information Systems Student at UIN Syarif Hidayatullah Jakarta*).
- **Metadata Real-Time:**
  - Lokasi: `Jakarta, Indonesia`
  - Jam Lokal *Real-Time*: Format `HH:mm (WIB / UTC+07:00)` yang diperbarui otomatis.
- **Hierarki Tautan Sosial (Menjaga Kesan Serius):**
  - **Prioritas Utama (Tautan Profesional):** Daftar tautan penuh dengan ikon dan label untuk **GitHub**, **LinkedIn**, dan **Email** (dilengkapi tombol salin email *one-click*).
  - **Sekunder (Sosial Media Personal):** Diletakkan secara halus di bagian bawah sidebar sebagai deretan ikon kecil berwarna redup (*muted*) untuk **Instagram** dan **TikTok**, sehingga tetap dapat diakses tanpa mengurangi fokus profesional.

### 3.3 Right Main Canvas (Panel Berbingkai)
Berisi urutan section berikut di dalam panel utama:

1. **Hero Banner (`#overview`)**
   - Ilustrasi malam bernuansa ungu-gelap + `> hello_world()` + Nama + Subtitle institusi + 3–4 *pill* minat utama.
2. **About Me (`#about`)**
   - 2–3 paragraf ringkas mengenai latar belakang Sistem Informasi, minat teknis, serta sorotan keterlibatan **organisasi** dan aktivitas **menulis/publikasi**.
3. **Featured Projects (`#projects`)**
   - **Grid 2 Kolom** di desktop (1 kolom di mobile).
   - Setiap kartu proyek menampilkan:
     - Label indeks (`PROJECT / 01`, `PROJECT / 02`, dst.).
     - Area visual/thumbnail bertema gelap-ungu yang seragam.
     - Judul proyek, kategori singkat, dan ringkasan 2 baris.
     - Tag teknologi (*monospace pills*).
     - Aksi klik kartu untuk membuka **Modal Detail Proyek**, plus tombol langsung ke **View Repository ↗**.
4. **Certifications & Training (`#certifications`)**
   - Daftar kartu horizontal minimalis yang rapi.
   - Setiap item menampilkan: Nama sertifikasi/pelatihan, penyelenggara (*issuer*), tahun/periode, dan tombol **`Verify Credential ↗`** (mengarah ke URL kredensial eksternal).
5. **Footer**
   - Teks ringkas: `© 2026 Muhammad Rafif Tamam`.

---

## 4. Persyaratan Fungsional (Functional Requirements)

| ID | Fitur | Spesifikasi Perilaku |
| :--- | :--- | :--- |
| **FR-01** | **Bilingual (`EN \| ID`)** | Default saat pertama kali dibuka adalah **Bahasa Inggris (`en`)**. Klik toggle mengubah seluruh teks UI dan konten secara instan dan menyimpan pilihan ke `localStorage`. |
| **FR-02** | **Interactive Project Modal** | Mengklik kartu proyek membuka modal terpusat dengan backdrop gelap (*blur*). Modal menampilkan visual proyek, deskripsi lengkap, peran/kontribusi, daftar fitur/sorotan teknis, tag teknologi, serta tombol **GitHub Repo** dan **Live Demo** (jika ada). Modal dapat ditutup via tombol `X`, klik area luar (*backdrop*), atau tombol keyboard `Escape`. |
| **FR-03** | **Copy-to-Clipboard Email** | Mengklik tombol salin pada alamat email (`muhammadrafif.t5@gmail.com`) menyalin teks ke clipboard dan menampilkan feedback visual **`Copied!`** selama 2 detik. |
| **FR-04** | **Active Scroll Spy** | Tab di Top Navigation Bar otomatis berpindah status aktifnya mengikuti section yang sedang berada di *viewport* menggunakan `IntersectionObserver`. |
| **FR-05** | **Live Local Clock** | Menampilkan waktu lokal zona `Asia/Jakarta` (`UTC+07:00`) di sidebar kiri menggunakan `Intl.DateTimeFormat`, diperbarui setiap menit. |
| **FR-06** | **Centralized Content Data** | Seluruh data bilingual (`en` & `id`), daftar proyek, sertifikasi, dan tautan disimpan di `src/data/content.js`. |

---

## 5. Animasi & Micro-Interactions (Halus & Instan)

Untuk menyeimbangkan kesan modern dengan kecepatan akses:
- **Prinsip Utama:** *Snappy & Subtle* — tidak ada animasi *loading* atau *staggered delay* panjang yang menghambat pembacaan.
- **Durasi Transisi:** `150ms – 200ms` (`ease-out`) untuk *hover glow* kartu proyek, perubahan warna border ungu, dan buka-tutup modal.
- **Aksesibilitas:** Wajib menghormati preferensi sistem `@media (prefers-reduced-motion: reduce)`.

---

## 6. Spesifikasi Teknis & Deployment (Paling Simpel)

### 6.1 Tech Stack & Dependensi
- **Core:** React 18+ dengan Vite (JavaScript `.jsx` — dipilih agar paling simpel, cepat dikembangkan, dan minim konfigurasi).
- **Styling:** Tailwind CSS.
- **Ikon:** `lucide-react` (menyeragamkan seluruh ikon dan menggantikan SVG lama yang rusak/tidak konsisten).

### 6.2 Struktur Folder Target
```text
projek-profil/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Auto-deploy ke GitHub Pages
├── public/
│   └── foto.jpg                # Foto profil lokal (siap diganti pixel-art)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Top bar sticky + scroll spy + toggle EN/ID
│   │   ├── Sidebar.jsx         # Profil sticky kiri + jam WIB + tautan sosial
│   │   ├── HeroBanner.jsx      # Banner ilustrasi malam + hello_world()
│   │   ├── About.jsx           # Profil singkat, organisasi, & tulisan
│   │   ├── Projects.jsx        # Grid 2 kolom kartu proyek
│   │   ├── ProjectModal.jsx    # Modal detail proyek interaktif
│   │   ├── Certifications.jsx  # Daftar sertifikasi + tombol Verify
│   │   └── Footer.jsx          # Footer ringkas
│   ├── data/
│   │   └── content.js          # Pusat seluruh data & teks bilingual (EN/ID)
│   ├── App.jsx                 # Layout 2 kolom + state bahasa & modal
│   ├── main.jsx                # Entry point React
│   └── index.css               # Konfigurasi Tailwind & token warna
├── index.html                  # Metadata SEO, Google Fonts, & favicon SVG RT
├── package.json
└── vite.config.js              # Konfigurasi base: './' untuk GitHub Pages
```

### 6.3 Data Awal yang Sudah Tersedia
- **Nama:** Muhammad Rafif Tamam
- **Institusi:** Information Systems Student at UIN Syarif Hidayatullah Jakarta
- **Email:** `muhammadrafif.t5@gmail.com`
- **LinkedIn:** `https://www.linkedin.com/in/muhammad-rafif-tamam-704664392`
- **Instagram:** `https://www.instagram.com/t_d_lrig/`
- **TikTok:** `https://www.tiktok.com/@urangngawi`
- **GitHub:** Placeholder `https://github.com/username` (mudah diganti di `content.js`)

### 6.4 Deployment & SEO Dasar
- **`vite.config.js`:** Menggunakan `base: './'` agar seluruh aset (JS, CSS, gambar) berjalan mulus baik di `username.github.io` maupun di subpath `username.github.io/nama-repo/`.
- **GitHub Actions:** File `.github/workflows/deploy.yml` standar untuk build dan deploy otomatis setiap kali ada `git push` ke branch `main`.
- **SEO & Keamanan:** Meta `title`, `description`, `og:title`, `og:description`, favicon inline SVG `RT`, serta atribut `rel="noopener noreferrer"` pada semua tautan eksternal.

---

## 7. Ruang Lingkup di Luar v1.0 (Out of Scope)
- Backend server, database, atau CMS eksternal.
- Formulir kontak berbasis server/SMTP.
- Light Mode toggle.
- Sistem blog internal multi-halaman.