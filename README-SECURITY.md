# JPRT Admin Security — konfigurasi wajib

Implementasi ini mempertahankan satu aplikasi Spring Boot untuk frontend React dan REST API. 2FA tidak diaktifkan sesuai keputusan pemilik proyek.

## Fitur yang diterapkan

- Route admin bukan lagi `/admin`; default lokal `/jprt-control-x7k9p`. Ganti nilainya dengan string acak milik deployment.
- Login menggunakan session Spring Security. Session cookie `HttpOnly`, `SameSite=Lax`, dan `Secure` saat HTTPS.
- CSRF aktif untuk semua request yang mengubah state, termasuk login dan logout. Token dikirim melalui header `X-XSRF-TOKEN`; cookie `XSRF-TOKEN` sengaja tidak `HttpOnly` agar frontend same-origin dapat mengambil token. Jangan gunakan token CSRF sebagai autentikasi.
- Kredensial admin tidak memiliki default. Server menolak startup jika `JPRT_ADMIN_USERNAME` atau `JPRT_ADMIN_PASSWORD_HASH` tidak diisi. Hash diverifikasi dengan BCrypt cost 12.
- Lima kegagalan login dari alamat IP yang sama memicu lockout 15 menit. Penghitung ini berada di memori dan reset ketika aplikasi restart.
- Login berhasil/gagal, logout, dan request mutasi API dicatat pada `logs/admin-audit.log` (rotasi harian/ukuran, retensi 90 hari, batas total 1 GB).
- Upload maksimum 50 MB, signature file diperiksa dan harus cocok dengan ekstensi serta MIME. Format yang diterima: JPG/JPEG, PNG, GIF, WebP; Gallery juga MP4 dan WebM. SVG tidak diterima.
- Security headers: CSP, `X-Content-Type-Options`, frame deny, Referrer-Policy, Permissions-Policy, dan HSTS.

## Membuat BCrypt password hash

Install Python package `bcrypt` satu kali:

```bash
python -m pip install bcrypt
```

PowerShell (Windows):

```powershell
$env:JPRT_ADMIN_USERNAME = "nama-admin-yang-kamu-pilih"
$env:JPRT_ADMIN_PASSWORD_HASH = python -c "import bcrypt,getpass; print(bcrypt.hashpw(getpass.getpass('Password admin: ').encode(), bcrypt.gensalt(rounds=12)).decode())"
```

Linux/macOS:

```bash
export JPRT_ADMIN_USERNAME='nama-admin-yang-kamu-pilih'
export JPRT_ADMIN_PASSWORD_HASH="$(python3 -c 'import bcrypt,getpass; print(bcrypt.hashpw(getpass.getpass("Password admin: ").encode(), bcrypt.gensalt(rounds=12)).decode())')"
```

Jangan menyimpan password plaintext atau hash kredensial di Git, ZIP source, frontend `.env`, atau file yang dilayani publik. Simpan environment variable melalui pengelola secret milik server/hosting.

## Route rahasia

Frontend dan backend harus menggunakan nilai path yang sama.

- Saat build React, set `VITE_ADMIN_PATH`, contoh `/panel-` diikuti token acak panjang.
- Saat menjalankan Spring Boot, set `JPRT_ADMIN_PATH` ke nilai yang sama.
- Jika keduanya tidak diset, default lokal adalah `/jprt-control-x7k9p`.

Contoh PowerShell sebelum build dan menjalankan aplikasi:

```powershell
$env:VITE_ADMIN_PATH = "/panel-ganti-dengan-token-acak"
$env:JPRT_ADMIN_PATH = "/panel-ganti-dengan-token-acak"
$env:JPRT_COOKIE_SECURE = "false" # hanya localhost HTTP
.\build-production.bat
```

Untuk produksi HTTPS, set `JPRT_COOKIE_SECURE=true`. Gunakan reverse proxy TLS seperti Caddy/Nginx pada VPS yang sama dan teruskan header `X-Forwarded-Proto`. Jangan mengekspos port aplikasi Spring Boot ke internet jika reverse proxy yang menjadi pintu masuk publik.

## Environment database

Opsional untuk lokal, wajib disetel sesuai kredensial produksi:

- `JPRT_DB_URL`
- `JPRT_DB_USERNAME`
- `JPRT_DB_PASSWORD`

Jangan menggunakan akun MySQL `root` untuk deployment publik. Buat akun database khusus JPRT dengan hak minimum pada database `jprt_db`.

## Catatan operasional

1. Backup database sebelum deploy perubahan.
2. Jalankan build frontend, lalu `mvn clean package` pada backend.
3. Pastikan path `VITE_ADMIN_PATH` saat build sama persis dengan `JPRT_ADMIN_PATH` saat runtime.
4. Pastikan environment variable admin sudah ada sebelum startup. Tanpanya aplikasi sengaja gagal startup.
5. Pantau folder `logs/` dan batasi akses OS terhadap file audit.
6. Lockout saat ini in-memory dan berbasis IP request yang diterima aplikasi. Jika aplikasi berada di belakang proxy, konfigurasi proxy agar alamat klien ditangani dengan benar; jangan mempercayai `X-Forwarded-For` dari internet secara langsung.
7. Admin path rahasia bukan pengganti autentikasi. Backend tetap memeriksa role ADMIN untuk setiap operasi yang mengubah data.

## Wajib rebuild frontend sebelum menjalankan JAR

Folder `backend/src/main/resources/static` di ZIP asal berisi hasil build lama. Setelah mengekstrak source yang diperbarui, selalu jalankan `build-production.bat` (atau `npm install`, `npm run build`, lalu `mvn clean package`) sebelum menjalankan JAR. Ini memastikan bundle React lama tidak digunakan dan nilai `VITE_ADMIN_PATH` terbaru ikut tertanam ke frontend.
