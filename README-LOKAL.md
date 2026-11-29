# JPRT — satu server untuk frontend dan backend

Frontend React/Vite tetap berada di folder `frontend`, backend Java Spring Boot berada di `backend`. Saat dijalankan, Vite hanya dipakai untuk **build** file frontend. Hasil build otomatis diletakkan di `backend/src/main/resources/static`, lalu Spring Boot menyajikan website dan REST API pada **satu alamat**. Tidak perlu menjalankan Vite sebagai server kedua.

## Arsitektur

- Website: `http://localhost:8080/`
- Admin: `http://localhost:8080/jprt-control-x7k9p` (default lokal; path dapat diganti melalui environment variable)
- REST API: `http://localhost:8080/api/...`
- Database: MySQL lokal XAMPP

Di VPS, konsepnya sama: satu VPS menjalankan satu aplikasi Spring Boot (beserta file frontend hasil build) dan MySQL dapat berjalan pada VPS yang sama atau layanan database terpisah. Tidak perlu dua VPS untuk frontend dan backend.

## Persyaratan

- JDK 17 atau lebih baru (versi Java harus cocok dengan `java.version` di `backend/pom.xml`).
- Apache Maven 3.9 atau lebih baru.
- Node.js 20.19+ atau 22.12+ beserta npm (hanya dibutuhkan saat build frontend).
- XAMPP/MySQL untuk database lokal.

## 1. Siapkan database

1. Jalankan XAMPP Control Panel dan Start **MySQL**. Apache XAMPP tidak wajib untuk menjalankan JPRT.
2. Buka `http://localhost/phpmyadmin`.
3. Buat database `jprt_db` (atau biarkan URL JDBC membuatnya otomatis jika user MySQL memiliki izin).
4. Default koneksi ada di `backend/src/main/resources/application.properties`: user `root`, password kosong, port `3306`. Sesuaikan jika konfigurasi MySQL berbeda.

SQL manual jika diperlukan:

```sql
CREATE DATABASE jprt_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## 2. Jalankan semuanya dengan satu perintah (Windows)

Dari folder utama hasil ekstrak ZIP, klik dua kali `run-local.bat`, atau jalankan dari terminal:

```bat
run-local.bat
```

Script akan melakukan tiga hal secara berurutan: `npm install`, `npm run build` (hasilnya disalin langsung ke static Spring Boot), lalu `mvn spring-boot:run`. Setelah Spring Boot hidup, buka `http://localhost:8080`. Hanya Spring Boot yang melayani browser.

### Linux/macOS

```bash
chmod +x run-local.sh
./run-local.sh
```

## 3. Konfigurasi Admin sebelum menjalankan aplikasi

Tidak ada lagi akun admin bawaan. Backend akan menolak startup jika `JPRT_ADMIN_USERNAME` dan `JPRT_ADMIN_PASSWORD_HASH` belum diatur. Ikuti panduan lengkap membuat BCrypt hash, mengatur path admin, HTTPS, dan audit log di [README-SECURITY.md](README-SECURITY.md).

Untuk pengembangan lokal, atur environment variable pada terminal yang sama sebelum menjalankan `run-local.bat` atau `run-local.sh`. Path frontend (`VITE_ADMIN_PATH` saat build) dan backend (`JPRT_ADMIN_PATH` saat runtime) harus sama.

## 4. Endpoint API

Semua GET konten publik. POST, PUT, DELETE, dan upload membutuhkan session admin serta CSRF token yang valid.

| Fitur | Endpoint |
|---|---|
| News | `/api/news` |
| Gallery | `/api/gallery` |
| Drivers | `/api/drivers` |
| Results | `/api/results` |
| Upcoming | `/api/upcoming` |

Setiap resource menyediakan `GET /`, `GET /{id}`, `POST /`, `PUT /{id}`, dan `DELETE /{id}`.

## 5. Membuat satu file JAR untuk VPS

Di Windows jalankan `build-production.bat`, atau secara manual:

```bash
cd frontend
npm install
npm run build
cd ../backend
mvn clean package
```

Jalankan hasil build:

```bash
java -jar target/jprt-backend-1.0.0.jar
```

JAR tersebut berisi backend Spring Boot dan file frontend React hasil build. Di VPS, cukup deploy JAR ini dan konfigurasi koneksi MySQL. Domain dapat diarahkan ke VPS; untuk HTTPS, gunakan reverse proxy seperti Nginx/Caddy di depan Spring Boot (tetap satu VPS).

## Catatan

- File frontend hasil build berada di `backend/src/main/resources/static`. Folder ini akan dikosongkan dan dibuat ulang setiap kali `npm run build` dijalankan. Jangan menyimpan file manual di sana.
- React Router untuk `/`, `/news`, `/news/{id}`, `/gallery`, `/drivers`, `/results`, dan path admin yang dikonfigurasi melalui `JPRT_ADMIN_PATH` diteruskan ke `index.html` oleh `SpaController`.
- API dan URL media menggunakan path relatif `/api`, jadi tidak mengunci alamat `localhost` dan tidak membutuhkan CORS pada mode satu-origin. CORS localhost:5173 tetap diizinkan jika nanti ingin mengembangkan frontend memakai Vite dev server secara terpisah.
- Panel Admin awal masih memiliki keterbatasan UI yang dijelaskan pada versi sebelumnya: backend menyediakan CRUD, tetapi form edit dan upload BLOB langsung dari UI belum lengkap.
- Untuk produksi, ikuti seluruh checklist pada `README-SECURITY.md`, terutama HTTPS, BCrypt, environment variable, dan pembatasan akses database.


## Upload gambar dan video dari Admin

Admin JPRT mendukung dua cara memasukkan media:

- **News dan Drivers:** isi URL gambar langsung, atau pilih file gambar dari komputer.
- **Gallery:** pilih tipe Image atau Video, lalu isi URL file media langsung atau upload file dari komputer.
- Upload lokal disimpan sebagai BLOB/LONGBLOB di MySQL dan disajikan melalui `/api/media/{news|gallery|drivers}/{id}`.
- Batas upload aplikasi saat ini 50 MB per file. Untuk video besar, pertimbangkan penyimpanan file di disk/object storage pada tahap produksi karena BLOB membuat ukuran database dan backup cepat membesar.
- URL online harus berupa URL file langsung. Untuk video gunakan MP4/WebM yang dapat diakses publik; URL halaman YouTube atau Google Drive preview bukan URL file video langsung.
- Setelah mengganti `Gallery.java` agar memiliki kolom `mediaKind`, Hibernate `ddl-auto=update` akan menambahkan kolom tersebut otomatis saat backend dijalankan. Tidak perlu menghapus database.

### Setelah memperbarui source code

Jalankan ulang dari folder utama:

```bat
run-local.bat
```

Jika frontend tidak ikut ter-build otomatis, jalankan `npm install` lalu `npm run build` di folder `frontend`, kemudian jalankan backend Spring Boot.
