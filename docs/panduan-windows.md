# Panduan Menjalankan LautFlow di Windows

> Catatan: panduan ini disusun dari perilaku standar Node.js dan hasil pengujian di Linux. Langkah-langkahnya **belum dicoba di laptop Windows**. Jika ada langkah yang berbeda di laptop Anda, catat sebagai temuan di laporan A10.

## 1. Prasyarat

1. **Node.js 22.13 atau lebih baru.** Periksa dengan membuka PowerShell lalu mengetik `node -v`. Jika versinya lebih lama atau perintah tidak dikenal, unduh versi LTS terbaru dari https://nodejs.org lalu pasang.
2. Tidak perlu `npm install` untuk menjalankan aplikasi. LautFlow tidak memakai paket tambahan.
3. Git (opsional, untuk riwayat dan unggah ke GitHub): https://git-scm.com

## 2. Menjalankan aplikasi

1. Ekstrak berkas ZIP LautFlow ke satu folder, misalnya `C:\Proyek\LautFlow`.
2. Buka PowerShell di folder itu. Cara cepat: buka folder di File Explorer, klik bilah alamat, ketik `powershell`, lalu Enter.
3. Jalankan:

```powershell
npm start
```

4. Tunggu pesan `LautFlow berjalan di http://localhost:3000`, lalu buka alamat itu di peramban.
5. Hentikan server dengan menekan `Ctrl+C` di terminal.

Peringatan `ExperimentalWarning: SQLite is an experimental feature` normal pada Node.js 22 dan tidak memengaruhi fungsi aplikasi.

### Mengganti port

PowerShell:

```powershell
$env:PORT=3001; npm start
```

Command Prompt (cmd):

```
set PORT=3001 && npm start
```

## 3. Data demo

- Database dibuat otomatis di `server\data\lautflow.db` pada start pertama dan diisi data demo (4 kapal, 16 perjalanan, 59 transaksi).
- Kembali ke data demo: klik **Muat ulang data demo** di sidebar, atau jalankan `npm run seed`.
- Mulai dari kosong: hentikan server, hapus folder `server\data`, lalu jalankan `npm start` lagi.
- Data yang Anda ketik tetap tersimpan setelah server dimatikan dan dinyalakan lagi.

## 4. Menjalankan pengujian

```powershell
npm test
```

Hasil yang diharapkan: `pass 10` dan `fail 0`. Ambil screenshot terminal untuk lampiran.

### Uji antarmuka otomatis (opsional)

Butuh Google Chrome dan paket Playwright. Dari folder LautFlow:

```powershell
npm install --no-save playwright
node tools/ui-check.mjs
node tools/ui-extra-check.mjs
```

`--no-save` mencegah `package.json` berubah. Folder `node_modules` diabaikan Git. Jika Chrome tidak ditemukan, isi lokasinya:

```powershell
$env:CHROME_PATH="C:\Program Files\Google\Chrome\Application\chrome.exe"
```

Perhatian: `ui-check.mjs` menulis ulang berkas di folder `screenshots\`. Untuk menyimpan ke folder lain, isi `$env:SHOT_DIR="C:\Temp\shot"` sebelum menjalankannya. Kedua skrip memakai database sementara, jadi database Anda tidak terpengaruh.

## 5. Masalah umum

| Gejala | Penyebab dan solusi |
|---|---|
| `node` tidak dikenal | Node.js belum terpasang atau terminal belum dibuka ulang setelah instalasi. Pasang ulang lalu buka PowerShell baru. |
| Pesan "Modul node:sqlite tidak ditemukan" | Versi Node.js terlalu lama. Pasang Node.js 22.13 atau lebih baru. |
| `npm.ps1 cannot be loaded because running scripts is disabled` | Kebijakan PowerShell. Gunakan Command Prompt (cmd) atau jalankan `npm.cmd start`. |
| `EADDRINUSE` (port dipakai) | Aplikasi lain memakai port 3000. Pakai port lain (bagian 2) atau hentikan aplikasi lain. |
| Halaman tidak dapat dibuka | Pastikan terminal masih menjalankan `npm start` dan alamat yang dibuka `http://localhost:3000`. |
| Format tanggal pada form tampak `mm/dd/yyyy` | Mengikuti pengaturan bahasa peramban. Tidak memengaruhi data yang disimpan. |
