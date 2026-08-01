# INEXPORT Content Studio

Content Studio tersedia di `/studio`. Konten yang berstatus `published` otomatis muncul di `/insight`, halaman Resources, dan sitemap.

## Aktivasi

1. Buat project Supabase dan jalankan `supabase/cms-schema.sql` melalui SQL Editor.
2. Salin `.env.example` menjadi `.env.local` untuk pengembangan atau tambahkan variabel yang sama di Vercel.
3. Gunakan service role key hanya sebagai `SUPABASE_SERVICE_ROLE_KEY`; jangan memakai prefix `NEXT_PUBLIC_`.
4. Buat password admin yang unik dan session secret acak minimal 32 karakter.
5. Deploy ulang lalu masuk melalui `/studio`.

Tanpa konfigurasi database, website tetap menampilkan tiga artikel contoh yang tersimpan di kode. Content Studio akan berada dalam mode preview dan tidak menulis data.

## Alur editor

- `Draft` hanya terlihat di Content Studio.
- `Published` muncul di website publik.
- Isi artikel mendukung Markdown sederhana: `##` untuk subjudul, `-` untuk daftar, dan `**teks**` untuk tebal.
- Setelah publish, cache publik diperbarui otomatis paling lambat sekitar lima menit atau ketika deployment baru berjalan.

Untuk tim yang lebih besar, password tunggal dapat diganti dengan Supabase Auth dan role editor/reviewer tanpa mengubah model data artikel.
