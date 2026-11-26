# Pecel Bu Dar — Authentic Indonesian Cuisine 🥗
> Platform E-Commerce Modern Kuliner Tradisional Indonesia (UMKM)

Selamat datang di repositori website resmi **Pecel Bu Dar — Authentic Indonesian Cuisine**. Website ini dirancang khusus untuk mempromosikan masakan tradisional khas Jawa Timur, memudahkan pelanggan menjelajahi menu hidangan, mengelola keranjang belanja interaktif, dan melakukan pemesanan online secara langsung terhubung ke WhatsApp penjual.

---

## 🎨 Desain & Identitas Visual (Branding)

Desain website mengusung gaya **Modern Minimalist Nusantara**, memadukan estetika hangat budaya kuliner tradisional Indonesia dengan standar antarmuka web modern kelas dunia:

- **Cream (`#F8F3E8`)**: Latar belakang utama yang hangat, bersih, dan ramah.
- **Dark Brown (`#6B4226` / `#462A17`)**: Tipografi utama dan aksen elemen yang kokoh dan elegan.
- **Leaf Green (`#526B3B` / `#3B4D2A`)**: Aksen tombol pesanan, badge kesegaran sayur, dan elemen interaktif.
- **Gold (`#C9A45C` / `#DEC07E`)**: Sentuhan dekoratif premium, garis batas, dan rating bintang.
- **Tipografi**:
  - Headings & Judul: **Playfair Display** (Elegan, otentik, berkarakter)
  - Isi Teks & UI: **DM Sans** (Sangat mudah dibaca dan modern)

---

## 🚀 Teknologi yang Digunakan

1. **Next.js (App Router)**: Framework React full-stack performa tinggi dengan arsitektur server & client components yang terpisah rapi.
2. **React.js & TypeScript**: Kode yang aman, bertipe data jelas (`types/index.ts`), dan modular.
3. **Tailwind CSS**: Styling modern dengan responsivitas mobile-first, transisi halus, dan custom color tokens.
4. **React Context API (`context/CartContext.tsx`)**: Manajemen state keranjang belanja global yang reaktif.
5. **Local Storage Persistence**: Keranjang belanja tersimpan secara persisten di browser pengguna sehingga tidak hilang saat halaman di-refresh.
6. **WhatsApp Online Ordering Integration**: Pembuatan pesan pesanan terstruktur otomatis dengan emoji, rincian produk, subtotal, ongkos kirim, dan direct redirect ke nomor WhatsApp penjual via tautan `wa.me`.

---

## 📂 Struktur Folder Proyek

```text
pecel-bu-dar/
├── app/
│   ├── layout.tsx            # Root layout, Google Fonts, CartProvider, Navbar, Footer, Toast
│   ├── page.tsx              # Homepage: Hero, Why Choose Us, Featured Menu, Promo, Testimoni
│   ├── globals.css           # Konfigurasi Tailwind CSS, color tokens, scrollbar, anim
│   ├── menu/
│   │   └── page.tsx          # Katalog menu lengkap, live search, filter kategori, add to cart
│   ├── cart/
│   │   └── page.tsx          # Keranjang belanja, update qty, hapus item, kalkulasi ongkir & total
│   ├── checkout/
│   │   └── page.tsx          # Formulir pemesanan, validasi, integrasi WhatsApp otomatis
│   ├── about/
│   │   └── page.tsx          # Cerita sejarah Bu Dar, proses dapur, nilai brand, & kualitas
│   └── contact/
│       └── page.tsx          # Kontak lengkap, Google Maps embed, formulir pesan cepat, & FAQ
├── components/
│   ├── Navbar.tsx            # Header navigasi responsif, mobile menu, badge keranjang
│   ├── Footer.tsx            # Footer informatif, jam operasional, link sosial media
│   ├── Hero.tsx              # Hero banner dengan foto pecel berkualitas & badge terlaris
│   ├── ProductCard.tsx       # Kartu produk rounded, zoom hover, rating, tombol + Keranjang
│   ├── FeaturedMenu.tsx      # Bagian menu unggulan terlaris
│   ├── CartItem.tsx          # Baris produk keranjang dengan kontrol kuantitas +/- dan hapus
│   ├── Testimonials.tsx      # Ulasan pelanggan setia & rating bintang
│   └── Toast.tsx             # Floating notification saat menambahkan menu ke keranjang
├── context/
│   └── CartContext.tsx       # Global Shopping Cart state & LocalStorage logic
├── data/
│   └── products.ts           # Database menu masakan otentik, harga rupiah, & info bisnis
├── types/
│   └── index.ts              # TypeScript interfaces (Product, CartItem, Order, Form, dll)
├── public/
│   └── images/
│       └── logo.svg          # Logo resmi Pecel Bu Dar (vektor SVG)
├── next.config.ts            # Konfigurasi Next.js & remote image domain
├── tsconfig.json             # Konfigurasi TypeScript
└── package.json              # Dependencies proyek
```

---

## 🌟 Fitur Utama Website

1. **Katalog Menu Lengkap & Interaktif (`/menu`)**:
   - Menu Nasi Pecel Original Madiun, Nasi Pecel Telur, Nasi Pecel Ayam Lengkuas, Pecel Pincuk Jumbo Tanpa Nasi, Nasi Pecel Empal Sapi.
   - Aneka Lauk: Tempe Goreng Ketumbar, Bakwan Sayur Crispy, Rempeyek Kacang Daun Jeruk, Tahu Bacem Tradisional.
   - Minuman Segar: Es Teh Manis Melati, Es Jeruk Peras Asli, Es Sinom Herbal Tradisional.
   - Paket Hemat Berdua & Paket Sultan Komplit.
   - Fitur **Pencarian Langsung (Live Search)** berdasarkan nama atau deskripsi.
   - Fitur **Filter Kategori Cepat** (Semua Menu, Makanan Utama, Lauk & Pelengkap, Minuman Segar, Paket Hemat).

2. **Keranjang Belanja Real-Time (`/cart`)**:
   - Tombol tambah & kurangi jumlah porsi secara instan.
   - Tombol hapus item dan tombol kosongkan keranjang dengan konfirmasi.
   - Perhitungan subtotal dan total harga secara otomatis dalam Rupiah (IDR).
   - Indikator progres promo **Gratis Ongkir** lokal (otomatis gratis jika total belanja $\ge$ Rp 75.000).
   - Tampilan *Empty Cart State* yang cantik bila keranjang belum terisi.

3. **Sistem Checkout & Integrasi WhatsApp Otomatis (`/checkout`)**:
   - Form data pemesan: Nama Lengkap, Nomor WhatsApp, Alamat Pengantaran, Catatan Khusus.
   - Pilihan jenis layanan: **Pengiriman (Delivery 🛵)** atau **Ambil Sendiri (Pickup 🏪)**.
   - Pilihan metode pembayaran: **Bayar di Tempat (COD 💵)** atau **Transfer Bank / QRIS 💳**.
   - Validasi data input form dengan pesan error yang jelas.
   - Tombol **"Kirim Pesanan via WhatsApp"** yang otomatis memformat rincian pesanan secara rapi dan membuka aplikasi WhatsApp / WhatsApp Web penjual (`wa.me`).

4. **Halaman Tentang Kami (`/about`)**:
   - Narasi perjalanan warung Pecel Bu Dar sejak 1982.
   - Rincian 4 proses persiapan dapur: Pemilihan sayur petani, sangrai kacang tradisional, ulekan rempah alami, penyajian higienis ramah lingkungan.
   - Komitmen kualitas (100% Halal, tanpa perisa sintetis, mendukung petani lokal).

5. **Halaman Kontak & Lokasi (`/contact`)**:
   - Alamat lengkap, nomor WhatsApp, email, dan jam buka operasional harian.
   - Integrasi interaktif **Google Maps Embed** lokasi warung.
   - Formulir pesan/pertanyaan cepat terhubung ke WhatsApp.
   - Accordion FAQ untuk menjawab pertanyaan umum pelanggan (pesanan katering, bumbu dipisah, dll).

---

## 💻 Panduan Instalasi & Menjalankan di Visual Studio Code

### Prasyarat
- **Node.js** versi 18 ke atas (Direkomendasikan Node.js v20 atau v22+)
- **NPM** atau **PNPM** atau **Yarn**
- **Visual Studio Code**

### Langkah Menjalankan Proyek:

1. **Buka Visual Studio Code**
   - Jalankan VS Code di komputer Anda.
   - Pilih menu **File > Open Folder...**
   - Arahkan ke folder proyek:
     ```text
     c:\Users\LENOVO\Documents\basic_nextjs\Tugas Akhir\pecel-bu-dar
     ```

2. **Buka Terminal di Visual Studio Code**
   - Tekan kombinasi tombol ``Ctrl + ` `` (atau menu **Terminal > New Terminal**).
   - Pastikan path terminal berada di dalam direktori `pecel-bu-dar`.

3. **Install Dependensi (jika belum terpasang)**:
   ```bash
   npm install
   ```

4. **Jalankan Server Development**:
   ```bash
   npm run dev
   ```

5. **Buka di Browser**:
   - Buka browser (Chrome, Edge, Firefox) dan akses:
     ```text
     http://localhost:3000
     ```
   - Website **Pecel Bu Dar** siap digunakan dengan performa kilat Turbopack!

6. **Untuk Menjalankan Production Build**:
   ```bash
   npm run build
   npm run start
   ```

---

## ⚙️ Cara Mengubah Nomor WhatsApp Bisnis

Untuk mengganti nomor WhatsApp tujuan pesanan dengan nomor Anda sendiri:
1. Buka berkas `data/products.ts`.
2. Ubah properti `whatsappRaw` pada objek `BUSINESS_INFO`:
   ```typescript
   export const BUSINESS_INFO = {
     name: 'Pecel Bu Dar',
     phone: '+62 812-3456-7890',
     whatsappRaw: '6281234567890', // Ganti dengan nomor WhatsApp aktif Anda (awali dengan 62 tanpa + atau spasi)
     // ...
   };
   ```
3. Simpan berkas, dan semua tombol checkout WhatsApp akan otomatis terhubung ke nomor tersebut!

---

## 🏆 Kepatuhan & Kualitas Kode

- Menggunakan **Next.js App Router** modern.
- Seluruh file berekstensi `.tsx` dan `.ts` dengan **TypeScript** strictly typed.
- Desain sepenuhnya responsif (Desktop, Tablet, Ponsel).
- State persistence teruji dengan **React Context** dan **LocalStorage**.
- Nol error kompilasi (**Build: 0 errors, 0 warnings**).
