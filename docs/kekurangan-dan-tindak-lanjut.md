# Kekurangan yang Belum Terselesaikan (per 5 Desember 2026)

Daftar ini jujur dan dapat disalin ke bagian A10 serta A11 laporan.

## A. Kekurangan terhadap target UTS

| No | Kekurangan | Dampak | Tindak lanjut |
|---|---|---|---|
| 1 | Belum ada repositori GitHub/GitLab (remote), pull request, atau issue | Kolom repositori pada A2 tidak dapat diisi tautan | Ikuti `docs/panduan-github.md`, lalu isi tautan di A2 |
| 2 | Nama atau nomor kelompok tidak diketahui | A1 menulis "belum ditetapkan" | Isi bila dosen mewajibkan |
| 3 | Kontribusi pribadi tidak dapat dipastikan dari Git (semua commit memakai nama penulis "Mahasiswa LautFlow", disusun per lapisan setelah kode selesai) | Bagian A6 memerlukan konfirmasi | Mahasiswa memeriksa dan mengoreksi A6 sebelum dikumpulkan |
| 4 | Belum dijalankan di laptop Windows pengguna | Panduan Windows belum terbukti di perangkat pengguna | Jalankan `docs/panduan-windows.md` dan ambil 4 screenshot laptop |
| 5 | Pengujian hanya di Google Chrome pada Linux | Belum ada bukti di peramban lain | Uji manual di Edge/Firefox bila sempat |
| 6 | Belum ada UAT (uji oleh calon pengguna) dan defect log | Belum ada umpan balik pengguna | Rencana pertemuan 9 sampai 16 |
| 7 | Code coverage belum diukur | Tidak ada angka coverage | Dicantumkan "Belum diukur"; ukur pada tahap berikutnya |
| 8 | Tidak ada autentikasi dan hak akses | Aplikasi tidak boleh dibuka ke jaringan publik | Backlog pasca-UTS |
| 9 | Tidak ada website publik, formulir mitra/investor, ekspor PDF/Excel, CI/CD, deployment, dokumentasi API standar | Di luar MVP | Backlog pasca-UTS |

## B. Catatan teknis kecil (tidak menghambat MVP)

1. Perjalanan berstatus "Selesai" dapat disimpan tanpa tanggal kembali. Usulan: tambahkan aturan validasi.
2. `node:sqlite` masih eksperimental di Node.js 22 sehingga muncul peringatan di terminal.
3. Skrip uji UI memerlukan Playwright terpasang secara terpisah.
4. Tiga screenshot (Gambar 6, 8, 10 pada `docs/daftar-screenshot.md`) memuat data uji, bukan data demo awal; hal ini sudah dicatat pada captionnya.

## C. Hal yang harus dilakukan mahasiswa sendiri

1. Konfirmasi atau koreksi isi A6 dan A3 agar sesuai pekerjaan Anda.
2. Konfirmasi gelar pada nama dosen. Contoh format dosen menulis "Fahrudin,S.Kom.,M.Kom", sedangkan laporan ini memakai "Fahrudin, M.Kom." sesuai data dari Anda.
3. Buat repositori GitHub, push, lalu isi tautannya.
4. Jalankan aplikasi di laptop dan ambil screenshot laptop.
5. Isi bagian pengesahan oleh dosen (A13) hanya setelah dosen memeriksa.
