# Catatan Revisi JPRT

## Perubahan
- Data contoh frontend dihapus. Halaman publik sekarang memulai dari data kosong dan hanya menampilkan data dari REST API/database.
- Form News memakai dropdown kategori dengan opsi tambah kategori baru di bagian bawah dropdown.
- Field Excerpt di panel admin dihilangkan; excerpt dibuat otomatis dari awal isi artikel.
- Form Results dan Upcoming memakai pemilih driver berbentuk popup dengan kolom pencarian dan checkbox multi-pilih.
- Panel News, Gallery, Drivers, Results, dan Upcoming sekarang memiliki aksi Edit dan Save Changes selain Delete.
- Backend mempertahankan media blob dan MIME type lama ketika data artikel/driver/gallery diperbarui tanpa mengunggah file baru.
- Halaman `/drivers` diperbaiki agar aman saat daftar driver kosong atau belum selesai dimuat; tidak lagi merujuk variabel fallback yang tidak didefinisikan.
- News menggunakan satu dropdown kategori di samping kolom pencarian. Kategori dapat dipilih/dibatalkan; tanpa kategori terpilih semua berita ditampilkan (tanpa tombol All).
- Gallery membuka gambar/video dalam modal besar; modal dapat ditutup dengan tombol X, klik area luar, atau tombol Escape.
- Results dan Upcoming dipisah menjadi `/results` dan `/upcoming`, termasuk tautan navbar. Rute `/upcoming` juga ditambahkan ke SPA fallback backend agar bisa dibuka langsung/reload.
- Jadwal Upcoming dengan tanggal sebelum hari ini disembunyikan dari halaman Upcoming dan bagian Next Up di Home. Jadwal yang sama tetap ada di panel admin dengan label `Sudah lewat` agar masih dapat diedit/dihapus.

## Database
Tidak ada perubahan skema database. Gunakan database `jprt_db` yang sudah ada dan import `jprt_db.sql` hanya jika membuat database baru/kosong. Jangan import ulang dump ke database yang berisi data penting karena dump berisi data seed.

## Menjalankan
1. Jalankan MySQL dari XAMPP.
2. Pastikan database `jprt_db` tersedia.
3. Jalankan backend Spring Boot pada port 8080.
4. Jalankan frontend Vite sesuai instruksi di `frontend/README.md` atau gunakan skrip lokal yang tersedia.

## Catatan pengujian
Sintaks seluruh file JS/JSX berhasil diparse setelah revisi. Build Vite penuh belum dapat diverifikasi pada lingkungan ini karena instalasi dependency npm sebelumnya tidak selesai (akses/unduhan paket timeout). Maven juga tidak tersedia di lingkungan ini.
