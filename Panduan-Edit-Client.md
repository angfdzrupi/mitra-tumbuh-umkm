# Panduan Edit Template Company Profile UMKM

Dokumen ini dibuat agar Anda atau client bisa mengubah template dengan cepat tanpa paham coding mendalam.

## 1) Struktur File

- Home.html: Halaman utama (hero, CTA, testimoni)
- About.html: Profil bisnis, cerita, tim
- Services.html: Daftar layanan
- Contact.html: Kontak dan form kebutuhan
- styles.css: Semua style/warna/font/layout
- script.js: Interaksi menu, WhatsApp CTA, animasi reveal, form kontak

## 2) Ubah Identitas Brand

### A. Nama bisnis dan logo text

Di setiap file HTML, cari bagian ini:

```html
<a class="brand" href="Home.html" aria-label="Beranda">
  <span class="brand-badge">N</span>
  <span>Nama UMKM</span>
</a>
```

Yang bisa diganti:
- Huruf di `brand-badge` (contoh: N jadi B)
- Teks `Nama UMKM`

### B. Warna brand

Buka `styles.css`, cari `:root` lalu ubah variabel berikut:

- `--color-primary`
- `--color-primary-2`
- `--color-accent`

Contoh:

```css
:root {
  --color-primary: #0b6e4f;
  --color-primary-2: #0f8a63;
  --color-accent: #f2a900;
}
```

### C. Font

Masih di `styles.css`, ubah:

- `--font-heading`
- `--font-body`

## 3) Ubah Nomor WhatsApp CTA

Buka `script.js`, ubah bagian:

```js
const SITE_CONFIG = {
  whatsappNumber: "6281234567890",
  whatsappMessage: "Halo, saya tertarik menggunakan jasa UMKM Anda. Bisa konsultasi lebih lanjut?"
};
```

Catatan:
- Gunakan format internasional tanpa tanda plus.
- Contoh Indonesia: `62812xxxxxxx`

## 4) Ubah Konten Tiap Halaman

Setiap file HTML sudah punya komentar `EDITABLE`.

Yang biasanya diganti:
- Judul SEO di `<title>`
- Meta description
- Headline hero
- Deskripsi layanan
- Testimoni klien
- Informasi kontak (email/alamat/jam operasional)

## 5) Cara Ganti Testimoni

Di `Home.html`, cari section dengan id `testimoni`.
Ubah isi pada tiap card:

- Isi quote di class `quote`
- Nama klien
- Nama bisnis/posisi klien

## 6) Form Kontak di Halaman Contact

Saat ini form diarahkan ke WhatsApp otomatis lewat JavaScript.
Jika ingin ke email/server, Anda bisa:
- Mengganti event submit di `script.js`
- Atau menambahkan backend (PHP/Laravel/Node)

## 7) Tips SEO Dasar

- Pastikan setiap halaman punya title unik
- Isi meta description maksimal sekitar 150-160 karakter
- Gunakan 1 heading utama `<h1>` per halaman
- Isi konten dengan kata kunci lokal, misal: "jasa branding UMKM di Bandung"

## 8) Publish Cepat

Pilihan publish statis:
- GitHub Pages
- Netlify
- Vercel
- Shared hosting cPanel

## 9) Checklist Sebelum Dikirim ke Client

- Nama brand sudah benar
- Nomor WhatsApp sudah benar
- Layanan sudah sesuai paket client
- Alamat, email, jam operasional sudah benar
- Testimoni sudah relevan
- Link menu dan tombol CTA sudah dicek

Selesai. Template ini dibuat agar cepat dijual ulang dan mudah di-custom untuk berbagai niche UMKM.
