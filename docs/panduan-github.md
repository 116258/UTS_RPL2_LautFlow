# Panduan Mengunggah LautFlow ke GitHub

Repositori Git lokal LautFlow sudah ada dengan seluruh riwayat dan branch, tetapi **belum punya remote**. Langkah di bawah harus Anda jalankan sendiri karena memerlukan login akun GitHub Anda. Jangan menuliskan tautan repositori di laporan sebelum repositori itu benar-benar dibuat dan dapat dibuka.

## 1. Siapkan

1. Pasang Git (https://git-scm.com) dan buat akun di https://github.com.
2. Atur identitas Git Anda (sekali saja). Commit lama memakai nama penulis "Mahasiswa LautFlow"; commit baru Anda memakai nama di bawah ini:

```powershell
git config --global user.name "Nama Anda"
git config --global user.email "email-anda@contoh.com"
```

3. Periksa bahwa tidak ada berkas rahasia atau database yang ikut terlacak. Hasil dua perintah ini harus kosong:

```powershell
git ls-files | findstr /i ".env .db"
git status --short
```

## 2. Buat repositori kosong di GitHub

1. Di GitHub klik **New repository**.
2. Nama: `lautflow`. Pilih Private atau Public sesuai arahan dosen. Bila Private, tambahkan dosen sebagai collaborator jika diminta.
3. **Jangan** mencentang "Add a README", ".gitignore", atau lisensi, karena proyek lokal sudah memilikinya.
4. Klik **Create repository** lalu salin alamatnya.

## 3. Hubungkan dan unggah

Jalankan di folder LautFlow, ganti `<username>` dengan nama akun GitHub Anda:

```powershell
git remote add origin https://github.com/<username>/lautflow.git
git push -u origin --all
```

`--all` mengunggah semua branch (`main`, `development`, `feature/database-api`, `feature/frontend`, `feature/testing-evidence`, `docs/dokumentasi`, `docs/finalisasi-uts`).

Saat diminta login, jendela peramban akan terbuka melalui Git Credential Manager. Jika memakai token, buat Personal Access Token di GitHub (Settings, Developer settings) dan pakai sebagai kata sandi.

## 4. Periksa

1. Buka `https://github.com/<username>/lautflow` dan pastikan branch, commit, README, dan folder `docs/` tampil.
2. Pastikan tidak ada folder `server/data/` atau berkas `.db` di GitHub.
3. Tangkap layar halaman repositori dan daftar commit untuk lampiran.
4. Isi tautan di laporan A2 (baris "Repositori GitHub/GitLab") dan nama branch yang Anda kerjakan.

## 5. Opsional

- Buat GitHub Projects dari `docs/product-backlog.md` agar kolom "Board/backlog" pada A2 punya tautan papan.
- Mulai pekerjaan pertemuan 9 sampai 16 dengan satu branch per fitur dan commit kecil, lalu buat Pull Request ke `development`.
