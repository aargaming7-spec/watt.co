# ✦ INKCRAFT — Custom Merchandise Studio Website

Website vendor custom merchandise untuk tugas kuliah Komunikasi Multimedia.

---

## 📁 Struktur File

```
merch-vendor/
├── index.html      → Struktur halaman utama (semua section)
├── style.css       → Stylesheet (tema hitam + aksen kuning)
├── script.js       → JavaScript: data, animasi, form, filter
├── images/         → Folder gambar (gunakan placeholder online)
└── README.md       → Panduan ini
```

---

## 🚀 Cara Menjalankan di Lokal

### Opsi 1: Buka langsung di browser
1. Ekstrak/buka folder project
2. Double-click `index.html`
3. Otomatis terbuka di browser defaultmu

### Opsi 2: Gunakan Live Server (VSCode) — RECOMMENDED
1. Install extension **Live Server** di VSCode
2. Klik kanan `index.html` → **Open with Live Server**
3. Browser otomatis buka di `http://127.0.0.1:5500`
4. Perubahan tersimpan → halaman auto-refresh

### Opsi 3: Python HTTP Server
```bash
# Python 3
cd merch-vendor
python -m http.server 8000
# Buka: http://localhost:8000
```

---

## 📤 Cara Upload ke GitHub (Step by Step)

### Langkah 1: Install Git
- Download di [git-scm.com](https://git-scm.com)
- Ikuti instalasi default

### Langkah 2: Buat akun GitHub
- Daftar di [github.com](https://github.com) jika belum punya

### Langkah 3: Buat Repository baru
1. Login ke GitHub
2. Klik tombol **+** → **New repository**
3. Isi nama repo: `inkcraft-merchandise-website`
4. Set ke **Public**
5. Jangan centang "Add a README file" (kita sudah punya)
6. Klik **Create repository**

### Langkah 4: Upload via Command Line
Buka Terminal / Git Bash di dalam folder project, lalu jalankan:

```bash
# Inisialisasi git di folder project
git init

# Tambahkan semua file
git add .

# Commit pertama
git commit -m "Initial commit: INKCRAFT merchandise website"

# Hubungkan ke repository GitHub
# Ganti USERNAME dengan username GitHub kamu
git remote add origin https://github.com/USERNAME/inkcraft-merchandise-website.git

# Push ke GitHub
git branch -M main
git push -u origin main
```

### Langkah 5: Deploy ke GitHub Pages (buat live!)
1. Buka repository di GitHub
2. Klik **Settings** (tab atas)
3. Di sidebar kiri, klik **Pages**
4. Di "Source", pilih **Deploy from a branch**
5. Branch: pilih **main**, folder: **/ (root)**
6. Klik **Save**
7. Tunggu 1-2 menit
8. Website live di: `https://USERNAME.github.io/inkcraft-merchandise-website`

---

## ✨ Fitur yang Ada

| Fitur | Keterangan |
|-------|------------|
| 🏠 Hero Section | Landing page dengan animasi fade-in |
| 📦 Produk | 5 jenis produk dari JavaScript array |
| 📝 Custom Order Form | Validasi lengkap + simulasi submit |
| 🖼️ Portfolio | Filter berdasarkan kategori |
| 💬 Testimoni | 4 review pelanggan |
| 📞 Kontak | WA, Instagram, Email, Lokasi |
| 📱 Responsive | Mobile & desktop |
| 🖱️ Custom Cursor | Cursor animasi (desktop only) |
| 🔝 Back to Top | Tombol kembali ke atas |
| 💡 Animasi | Fade-up, hover effects, counter |

---

## 🎨 Teknologi yang Digunakan

- **HTML5** — Struktur semantik
- **CSS3** — Custom properties, Grid, Flexbox, animasi
- **JavaScript (Vanilla)** — DOM manipulation, IntersectionObserver
- **Google Fonts** — Syne + DM Sans
- **Lucide Icons** — via CDN
- **Placehold.co** — Placeholder images

---

## 📞 Info Kontak (Demo)
- WhatsApp: +62 812-3456-7890
- Instagram: @inkcraft.studio
- Email: halo@inkcraft.studio
- Lokasi: Bandung, Jawa Barat

*Ganti dengan info kontak asli sesuai kebutuhan.*

---

Made with ♥ for Komunikasi Multimedia course assignment.
