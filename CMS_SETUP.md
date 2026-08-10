# INEXPORT Content Studio

Content Studio tersedia di `/studio`. Konten yang berstatus `published` otomatis muncul di `/insight`, halaman Resources, dan sitemap.

## Aktivasi

1. Buat project Supabase dan jalankan `supabase/cms-schema.sql` melalui SQL Editor.
2. Salin `.env.example` menjadi `.env.local` untuk pengembangan atau tambahkan variabel yang sama di Vercel.
3. Gunakan secret key Supabase terbaru sebagai `SUPABASE_SECRET_KEY`. Project lama juga tetap dapat memakai legacy `service_role` sebagai `SUPABASE_SERVICE_ROLE_KEY`.
4. Buat password admin yang unik dan session secret acak minimal 32 karakter.
5. Deploy ulang lalu masuk melalui `/studio`.

Secret/service-role key hanya boleh disimpan sebagai environment variable server-side. Jangan menambahkan prefix `NEXT_PUBLIC_`, menaruh nilainya di source code, atau mengirimkannya lewat chat.

Tanpa konfigurasi database, website menampilkan state kosong dan Content Studio tidak menulis data. Error Supabase dicatat di server log agar masalah koneksi tidak tersamarkan sebagai konten demo.

## Website Campaign

Migration yang sama membuat tabel `cms_popup_campaigns`, tabel event anonim `cms_popup_events`, dan bucket publik `cms-campaign-assets`. Pengelolaan campaign tersedia di `/studio?module=campaigns`; semua operasi tulis tetap melewati server route yang memverifikasi session Studio.

## Alur editor

- `Draft` hanya terlihat di Content Studio.
- `Published` muncul di website publik.
- Isi artikel mendukung Markdown sederhana: `##` untuk subjudul, `-` untuk daftar, dan `**teks**` untuk tebal.
- Setelah publish, cache publik diperbarui otomatis paling lambat sekitar lima menit atau ketika deployment baru berjalan.

Untuk tim yang lebih besar, password tunggal dapat diganti dengan Supabase Auth dan role editor/reviewer tanpa mengubah model data artikel. Untuk isolasi keamanan, gunakan project Supabase terpisah dari database aplikasi utama INEXPORT.
