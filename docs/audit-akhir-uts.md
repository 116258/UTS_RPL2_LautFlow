# Audit Akhir LautFlow untuk UTS RPL-2

**Tanggal audit:** 5 Desember 2026
**Cakupan:** seluruh isi arsip `LautFlow_audit_teknis_2026-12-05.zip` (kode `client/` dan `server/`, `docs/`, `screenshots/`, `tools/`, riwayat Git).
**Lingkungan pemeriksaan:** container cloud Linux, Node.js v22.23.5, Google Chrome via Playwright. Ini **bukan** laptop Windows pengguna.

## 1. Kesimpulan singkat

LautFlow adalah prototipe satu juragan tanpa login yang memenuhi target MVP/Sprint 1. Semua fitur MVP berjalan dan lulus pengujian otomatis pada audit ini. Tidak ditemukan bug yang menghambat MVP, sehingga **kode aplikasi (`client/` dan `server/`) tidak diubah**. Perubahan pada audit ini hanya berupa skrip uji tambahan, bukti pengujian, screenshot, dan dokumentasi.

## 2. Perbedaan dengan catatan audit sebelumnya

| Catatan sebelumnya | Hasil pemeriksaan ulang 5 Desember 2026 |
|---|---|
| Uji UI belum dapat dijalankan karena Playwright tidak terpasang | Dijalankan ulang: 28 lulus, 0 gagal (`docs/bukti/hasil-ui-check-2026-12-05.txt`). Pada skrip ini impor `playwright` gagal bila paket tidak ada di dalam atau di atas folder proyek, jadi Playwright harus dipasang dengan benar (lihat `docs/panduan-windows.md`). |
| API 10 lulus, 0 gagal (Node.js v22.16.0) | Dijalankan ulang di Node.js v22.23.5: 10 lulus, 0 gagal. Hasil sama pada dua versi Node. |
| Screenshot: 14 gambar | Diganti dengan 15 gambar. Screenshot ponsel lama diambil sesudah uji UI mengubah data (tampil 17 perjalanan dan Rp 527,7 jt), jadi tidak mewakili data demo awal. Gambar ponsel dan tablet diambil ulang dari data demo bersih. |
| Git: enam branch lokal, enam commit non-merge, tanpa remote | Sama. Ditambah satu branch kerja untuk finalisasi (lihat bagian 5). |
| Dosen pengampu dan kelompok belum diisi | Dosen: Fahrudin, M.Kom. (dari mahasiswa). Nama atau nomor kelompok tetap kosong karena tidak ada informasi. |

## 3. Status fitur

### 3.1 Sudah selesai dan terverifikasi (diuji pada 5 Desember 2026)

| Fitur | Bukti |
|---|---|
| Halaman utama dan dashboard memuat data (4 kapal, 16 perjalanan, Rp1.049.500.000 / Rp532.500.000 / Rp517.000.000) | `npm test` UTS-01; uji UI; pemeriksaan manual `/api/summary` |
| CRUD kapal, validasi klien dan server, kode kapal unik (409) | UTS-02 sampai UTS-04, UTS-17; uji UI |
| Detail kapal hanya memuat data kapal itu | UTS-05; uji UI |
| CRUD perjalanan, tanggal kembali tidak boleh sebelum berangkat, kapal tidak dapat dipindah | UTS-06, UTS-07; uji UI; E-02, E-04 |
| CRUD transaksi, kategori sesuai jenis, perjalanan harus milik kapal yang sama | UTS-09 sampai UTS-12; E-01; uji manual API |
| Filter kapal, jenis, tanggal, dan ringkasan cocok dengan baris | UTS-13; uji UI |
| Hitungan pemasukan, pengeluaran, saldo | UTS-14 sampai UTS-16 |
| Data tersimpan setelah server dimulai ulang | UTS-18; uji manual (restart server pada berkas database sama) |
| Data demo dan reset (lewat API dan tombol) | uji tambahan API; E-09 |
| Nama berisi HTML tampil sebagai teks | E-05 |
| Berkas di luar `client/` tidak dapat diakses | uji tambahan API; uji manual |
| Tampilan tanpa scroll horizontal pada 390 px dan 768 px | uji UI (6 pemeriksaan) |

### 3.2 Sudah dibuat tetapi belum diuji ulang

Tidak ada fitur MVP pada kategori ini setelah pengujian ulang hari ini.

### 3.3 Sebagian selesai

| Bagian | Keterangan |
|---|---|
| Git | Repositori lokal lengkap dengan branch, tetapi belum ada remote GitHub/GitLab, pull request, atau issue. Riwayat disusun per lapisan setelah kode selesai (dicatat di `docs/git-workflow.md`). |
| Pengujian | API dan UI otomatis lulus. Belum ada pengukuran coverage, pengujian unit frontend, UAT, pengujian lintas peramban, dan pengujian di laptop Windows. |
| Responsif | Diuji otomatis di Chrome pada 390 px dan 768 px. Belum dicoba di perangkat fisik. |

### 3.4 Belum dibuat (di luar MVP UTS)

Login dan hak akses (juragan dan admin), website publik, formulir calon mitra/investor, ekspor PDF/Excel, laporan lanjutan, CI/CD, deployment, dokumentasi API standar (OpenAPI), pengujian coverage. Rinciannya ada di `docs/product-backlog.md`.

### 3.5 Belum dapat diverifikasi

| Hal | Alasan |
|---|---|
| Berjalan di laptop Windows pengguna | Pemeriksaan dilakukan di Linux. |
| Peramban selain Chrome | Belum dicoba. |
| Repositori remote dan deployment publik | Belum ada. |
| Kontribusi pribadi dari riwayat Git | Seluruh commit memakai nama penulis umum "Mahasiswa LautFlow" sehingga tidak dapat dipastikan dari Git. Mahasiswa perlu mengonfirmasi bagian A6. |
| Nama atau nomor kelompok | Tidak diberikan. |

## 4. Catatan teknis yang tidak menghambat MVP (tidak diubah)

1. Server menerima perjalanan berstatus "Selesai" tanpa tanggal kembali. Aturan ini tidak ada pada backlog, jadi dicatat sebagai perbaikan lanjutan, bukan bug MVP.
2. `npm start` menampilkan peringatan `ExperimentalWarning` karena `node:sqlite` masih eksperimental di Node.js 22. Aplikasi tetap berfungsi.
3. Menghapus kapal ikut menghapus perjalanan dan transaksinya. Ini disengaja dan didahului dialog konfirmasi.
4. Tidak ada autentikasi. Server hanya mendengarkan alamat `127.0.0.1` secara bawaan; jangan membukanya ke jaringan publik sebelum login dibuat.
5. Format kolom tanggal pada form mengikuti pengaturan bahasa peramban.

## 5. Perubahan pada audit ini

| Berkas | Perubahan |
|---|---|
| `tools/ui-extra-check.mjs` | Baru: 11 pemeriksaan UI tambahan |
| `tools/take-screenshots.mjs` | Baru: pengambilan screenshot dari data demo bersih |
| `screenshots/` | 15 gambar (9 dari uji UI hari ini, 6 dari pengambilan data bersih); daftarnya di `docs/daftar-screenshot.md` |
| `docs/bukti/` | Log `npm test`, uji UI, dan uji UI tambahan tanggal 5 Desember 2026 |
| `docs/` | Audit akhir, pengujian, backlog, panduan Windows, panduan GitHub, kekurangan, checklist pengumpulan |
| `README.md` | Status pengujian dan tautan panduan diperbarui |
| `client/`, `server/` | **Tidak diubah** |
