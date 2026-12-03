# Airin Aulia Rachman — Personal Portfolio

Website portofolio pribadi untuk **Airin Aulia Rachman** (Mahasiswi Sistem Informasi Universitas Pamulang & Administrasi Keuangan/Teknologi), disusun dengan struktur standar **GitHub Pages** yang ringan, responsif, dan mudah dikustomisasi.

## Struktur Folder

```text
airin-portfolio/
├── index.html          # Halaman utama (entry point GitHub Pages)
├── css/
│   └── style.css       # Stylesheet modular (tema dark cosmic, responsif)
├── js/
│   └── main.js         # Interaktivitas (bilingual EN/ID, filter proyek, modal studi kasus, salin email, form mailto)
├── assets/
│   ├── profile.png     # Foto profil (diekstrak dari file HTML lama agar loading cepat)
│   └── favicon.svg     # Ikon monogram AR
├── .nojekyll           # Menonaktifkan build Jekyll agar file statis langsung disajikan
└── README.md           # Dokumentasi proyek
```

## Cara Deploy ke GitHub Pages

1. Buat repository baru di GitHub (contoh: `portofolio` atau `<username>.github.io`).
2. Upload seluruh isi folder `airin-portfolio/` (pastikan `index.html` berada tepat di root repository, bukan di dalam subfolder).
3. Buka tab **Settings** → **Pages**.
4. Pada bagian **Build and deployment**, pilih:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` dan folder `/ (root)`
5. Klik **Save**, tunggu ±1–2 menit hingga tautan GitHub Pages aktif.

## Cara Mengubah Konten

- **Ganti foto:** Timpa file `assets/profile.png` dengan foto baru berformat PNG (latar transparan disarankan).
- **Tambah LinkedIn / GitHub:** Tambahkan elemen `<a class="lk" ...>` baru di bagian `#contact` pada `index.html`.
- **Edit proyek atau detail studi kasus:** Ubah objek `projectDetails` di `js/main.js` dan kartu proyek di `index.html`.
