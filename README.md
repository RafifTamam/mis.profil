# Web Profil & Portofolio — Muhammad Rafif Tamam

Portofolio developer bilingual (**EN | ID**) bergaya *GitHub-inspired Developer Dashboard* dengan tema **Midnight Dark + Violet Accent**, dibangun menggunakan **React + Vite + Tailwind CSS + `lucide-react`**.

---

## 1. Menjalankan Proyek Secara Lokal

Pastikan **Node.js 20+** sudah terpasang, lalu jalankan perintah berikut di terminal:

```bash
# 1. Pasang seluruh dependensi
npm install

# 2. Jalankan server pengembangan lokal (hot-reload)
npm run dev

# 3. Bangun paket produksi statis ke folder dist/
npm run build

# (Opsional) Pratinjau hasil build produksi secara lokal
npm run preview
```

---

## 2. Memperbarui Konten Profil, Proyek, Sertifikasi, & Tautan

Seluruh teks bilingual (**Inggris `en`** & **Indonesia `id`**) dikelola terpusat di **satu file saja** tanpa perlu mengubah komponen React:

- **`src/data/content.js`**
  - `sharedProfile`: Nama, username GitHub, lokasi, zona waktu (`Asia/Jakarta`), konfigurasi avatar, tautan profesional (**GitHub, LinkedIn, Email**), serta sosial media personal (**Instagram, TikTok**).
  - `content.en` & `content.id`:
    - `hero`: Teks sapaan terminal, subjudul institusi, *interest pills*, dan *split badges*.
    - `about`: Paragraf profil singkat beserta sorotan akademik, organisasi, dan aktivitas menulis.
    - `projects`: Daftar proyek (judul, kategori, peran, deskripsi singkat & lengkap, poin fitur/sorotan teknis, *tech stack*, `repoUrl`, `demoUrl`, dan tema ilustrasi).
    - `certifications`: Daftar sertifikasi/pelatihan beserta penyelenggara, tahun, tag topik, dan tautan `credentialUrl`.

> **Tips:** Cari komentar `// TODO:` di dalam `src/data/content.js` untuk menemukan seluruh data *placeholder* yang siap diganti dengan data asli Anda.

---

## 3. Mengganti Foto Profil & Memperbarui URL SEO

### A. Mengganti Foto Profil / Avatar
1. Timpa file **`public/foto.jpg`** dengan foto atau ilustrasi baru (disarankan rasio `1:1` persegi, mis. `400×400 px` atau `512×512 px`).
2. Jika ingin memakai nama atau format file lain (misalnya `public/avatar-pixel.png`), cukup ubah nilai `avatar.src` pada `sharedProfile` di `src/data/content.js` menjadi `'/avatar-pixel.png'`. Jika gambar gagal dimuat, avatar otomatis menampilkan inisial fallback **`RT`**.

### B. Memperbarui URL SEO & Social Preview (`index.html`)
Setelah memiliki URL GitHub Pages asli (misalnya `https://rafiftamam.github.io/` atau `https://rafiftamam.github.io/nama-repo/`), buka **`index.html`** dan perbarui bagian bertanda `<!-- TODO: ... -->`:
- `<link rel="canonical" href="..." />`
- `<meta property="og:url" content="..." />`
- `<meta property="og:image" content=".../foto.jpg" />`
- `<meta name="twitter:image" content=".../foto.jpg" />`
- Properti `"url"`, `"image"`, dan URL GitHub di dalam `"sameAs"` pada blok `<script type="application/ld+json">`.

> **Catatan:** `vite.config.js` sudah menggunakan `base: './'` sehingga aset aplikasi tetap berjalan aman baik di root domain (`username.github.io`) maupun di subpath repositori (`username.github.io/nama-repo/`).

---

## 4. Mengaktifkan Auto-Deploy ke GitHub Pages

Workflow deployment otomatis sudah tersedia di **`.github/workflows/deploy.yml`**. Untuk mengaktifkannya di repositori GitHub Anda:

1. Push repositori ini ke GitHub pada branch **`main`**.
2. Buka halaman repositori di GitHub, lalu masuk ke menu **Settings → Pages**.
3. Pada bagian **Build and deployment → Source**, ubah pilihan menjadi **GitHub Actions**.
4. Setiap kali ada `git push` ke branch `main` (atau dijalankan manual lewat tab **Actions → Deploy to GitHub Pages → Run workflow**), GitHub Actions akan otomatis menjalankan `npm ci` dan `npm run build`, lalu menerbitkan isi folder `dist/` ke GitHub Pages.
