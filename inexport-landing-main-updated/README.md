# INEXPORT Company Profile

Company profile INEXPORT yang diperbarui berdasarkan brief konten: export readiness, sourcing & matchmaking, inquiry & negotiation, deal, documents, dan export progress dalam satu perjalanan.

## Halaman

- `/` — Home
- `/platform` — penjelasan produk dan role journey
- `/export-academy` — Academy sebagai bagian dari Export Readiness
- `/export-services` — dukungan manusia dan batas layanan
- `/resources` — materi, FAQ, dan artikel terbaru
- `/insight` — Insight, Panduan, dan Berita
- `/partners`, `/about-us`, `/contact`
- `/studio` — Content Studio untuk artikel

## Menjalankan lokal

Memerlukan Node.js 22 atau lebih baru.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Build dan deploy

```bash
npm run build
npm start
```

Project siap di-import ke Vercel sebagai Next.js app. Domain canonical yang digunakan adalah `https://www.inexport.id`; konfigurasi melakukan redirect host non-www ke www.

## Content Studio

Petunjuk lengkap ada di [CMS_SETUP.md](./CMS_SETUP.md). Ringkasnya:

1. Jalankan `supabase/cms-schema.sql` di Supabase.
2. Tambahkan empat environment variable dari `.env.example`.
3. Deploy ulang dan masuk melalui `/studio`.

Service role key hanya digunakan pada server. Tanpa Supabase, website tetap menampilkan artikel contoh dan Studio berada dalam mode preview.

## Konten dan SEO

- Metadata, canonical, Open Graph 1200×630, robots, sitemap, breadcrumb, serta schema Organization/WebPage/Article disediakan melalui App Router.
- Preview interface menggunakan sample data, tanpa informasi akun atau transaksi pribadi.
- Konten tidak mengklaim layanan logistik, customs clearance, jaminan buyer, guaranteed closing, atau fitur lain di luar ruang lingkup brief.
