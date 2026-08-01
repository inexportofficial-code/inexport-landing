# Catatan Update Company Profile INEXPORT — Global Refresh

## Tujuan update

Membuat company profile terasa lebih clean, kredibel, dan siap untuk audiens internasional, sekaligus mempercepat pengunjung memahami manfaat INEXPORT dan masuk ke platform.

## Perubahan utama

1. Logo browser diperbaiki
   - Favicon bawaan template diganti dengan monogram resmi INEXPORT.
   - Apple icon dan metadata icon menggunakan aset INEXPORT baru.

2. Navigasi dipangkas
   - Menu `Home` dan `About Us` dihapus dari navigasi utama.
   - Navigasi utama kini berfokus pada Platform, Export Academy, Export Services, Insight & Berita, serta Partners.
   - Halaman About Us, Resources, dan Contact tetap tersedia dari footer dan tautan kontekstual.

3. Breadcrumb visual dihapus
   - Baris seperti `Home / Platform` dan `Home / About` tidak lagi tampil di halaman.
   - Breadcrumb schema untuk SEO tetap dipertahankan.

4. Homepage disusun ulang
   - Hero baru dengan positioning internasional dan CTA yang lebih jelas.
   - Tiga solusi inti ditampilkan satu kali: Supplier Readiness, Buyer Sourcing, dan Deal Progress.
   - Bagian berulang seperti role journey dan supporting features di homepage dipangkas; detail tetap tersedia di halaman Platform.
   - Ditambahkan platform preview, trust by design, sektor ekspor Indonesia, partnership, dan latest insights.

5. Visual ekspor ditambahkan
   - Seluruh 20 gambar dari paket INEXPORT tersedia di `public/images/export`.
   - Gambar digunakan secara kontekstual pada homepage, Platform, Academy, Services, Resources, Insight, Partners, About, Contact, dan artikel contoh.

6. Halaman lain dibuat lebih profesional
   - Setiap hero halaman memiliki visual dan pesan yang relevan.
   - Bagian kosong `konten akan hadir` pada Resources dihapus.
   - Daftar batasan layanan yang panjang diubah menjadi penjelasan scope yang lebih profesional.
   - About Us dipadatkan agar tidak mengulang isi Platform.
   - Footer disederhanakan agar tidak kembali mengulang seluruh fitur.

7. Quality improvements
   - Article cards kini menampilkan cover image.
   - Responsivitas, dark mode, metadata, CMS, dan SEO existing tetap dipertahankan.
   - Build production dan lint berhasil.

## File baru

- `public/inexport-favicon.png`
- `public/inexport-apple-icon.png`
- `public/favicon.ico`
- `public/images/export/01-hero-pelabuhan-global.webp` sampai `20-showroom-produk-indonesia.webp`
- `UPDATE_NOTES.md`

## File utama yang diperbarui

- `app/page.tsx`
- `app/layout.tsx`
- `app/platform/page.tsx`
- `app/export-academy/page.tsx`
- `app/export-services/page.tsx`
- `app/resources/page.tsx`
- `app/insight/page.tsx`
- `app/insight/[slug]/page.tsx`
- `app/partners/page.tsx`
- `app/about-us/page.tsx`
- `app/contact/page.tsx`
- `components/header.tsx`
- `components/footer.tsx`
- `components/page-hero.tsx`
- `components/articles/article-card.tsx`
- `lib/articles.ts`

## Cara menjalankan

Pastikan `package.json` berada di root folder yang di-push ke GitHub.

```bash
npm install
npm run build
```

Di Vercel, gunakan Framework Preset `Next.js` dan biarkan Root Directory kosong atau `.` apabila isi folder ini ditempatkan langsung di root repository.
