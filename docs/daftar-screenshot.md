# Daftar Screenshot dan Bukti

Semua screenshot berada di folder `screenshots/` dan memakai **data demo** (bukan data usaha nyata). Screenshot diambil pada **5 Desember 2026** di Google Chrome (lingkungan Linux, bukan laptop Windows pengguna), memakai skrip `tools/ui-check.mjs` (Gambar 1 sampai 6, 8, 10, 11) dan `tools/take-screenshots.mjs` (Gambar 7, 9, 12 sampai 15).

Skrip pertama mengubah data demo selama pengujian, jadi beberapa gambar memuat data uji. Hal itu dicatat pada kolom "Catatan data". Gambar yang tidak memuat data uji menampilkan data demo awal: 4 kapal, 16 perjalanan, 59 transaksi, pemasukan Rp1.049.500.000, pengeluaran Rp532.500.000, hasil bersih Rp517.000.000.

| Gambar | Nama file | Halaman yang dibuka | Bagian yang terlihat | Caption untuk laporan | Dipakai di | Catatan data |
|---|---|---|---|---|---|---|
| 1 | `01-dashboard.png` | Dashboard (`#/`) | Kartu ringkasan, grafik bulanan, perbandingan armada, perjalanan dan transaksi terbaru | Dashboard LautFlow menampilkan ringkasan seluruh armada | A8 no. 1 | Data demo awal |
| 2 | `02-dashboard-filter-kapal.png` | Dashboard, filter "Tampilkan" = KM. Mina Jaya | Ringkasan berubah menjadi 1 kapal, 2 perjalanan, rugi bersih Rp 39,7 jt | Dashboard setelah difilter ke satu kapal; kapal merugi ditandai sebagai rugi | A8 no. 2 | Data demo awal |
| 3 | `03-daftar-kapal.png` | Kapal (`#/kapal`) | Tabel 4 kapal dengan jenis, kapasitas, status, jumlah perjalanan, hasil bersih | Daftar kapal milik juragan | A8 no. 3 | Data demo awal |
| 4 | `04-form-tambah-kapal-validasi.png` | Kapal, tombol "Tambah kapal", simpan dengan form kosong | Form tambah kapal dan pesan "wajib diisi" pada kolom kosong | Form tambah kapal dengan validasi kolom wajib | A8 no. 4 (juga untuk butir "form tambah kapal") | Data demo awal |
| 5 | `06-detail-kapal.png` | Detail kapal KM. Dewi Samudra (`#/kapal/1`) | Informasi kapal, ringkasan keuangan, riwayat perjalanan dan transaksi kapal itu saja | Detail kapal hanya memuat perjalanan dan transaksi milik kapal yang dipilih | A8 no. 5 | Data demo awal |
| 6 | `05-konfirmasi-hapus-kapal.png` | Kapal, ikon hapus | Dialog "Hapus kapal ini?" dengan peringatan data ikut terhapus | Dialog konfirmasi sebelum menghapus kapal | A8 no. 6 | Kapal pada dialog (KM. Samudra Utama) adalah kapal uji yang ditambahkan uji otomatis |
| 7 | `09-perjalanan.png` | Perjalanan (`#/perjalanan`) | Daftar 16 perjalanan, filter kapal dan status | Daftar perjalanan dengan filter kapal dan status | A8 no. 7 | Data demo awal |
| 8 | `08-form-perjalanan-validasi.png` | Detail kapal, "Tambah perjalanan", tanggal kembali sebelum berangkat | Pesan "Tanggal kembali tidak boleh sebelum tanggal berangkat" | Form perjalanan menolak tanggal kembali yang lebih awal dari tanggal berangkat | A8 no. 8 | Isian berupa data uji ("Perairan Uji") |
| 9 | `13-daftar-transaksi.png` | Transaksi (`#/transaksi`) | Filter, ringkasan Rp1.049.500.000 / Rp532.500.000 / Rp517.000.000, tabel transaksi | Daftar transaksi dengan ringkasan yang sama dengan jumlah seluruh baris | A8 no. 9 | Data demo awal |
| 10 | `07-form-tambah-transaksi.png` | Detail kapal, "Tambah transaksi" | Kapal, jenis, kategori, nominal berformat rupiah, tanggal, perjalanan terkait | Form tambah transaksi; kategori menyesuaikan jenis dan nominal diformat rupiah | A8 no. 10 | Isian berupa data uji (keterangan "Uji UI") |
| 11 | `10-transaksi-filter.png` | Transaksi, filter KM. Bintang Laut dan jenis Pengeluaran | Ringkasan Pemasukan Rp 0, Pengeluaran Rp122.000.000, saldo negatif sesuai baris | Filter transaksi; ringkasan cocok dengan baris yang tampil | A8 no. 11 | Data demo awal |
| 12 | `11-mobile-dashboard.png` | Dashboard, lebar 390 px | Tampilan ponsel dengan menu bawah | Tampilan dashboard pada layar ponsel | A8 no. 12 | Data demo awal |
| 13 | `11-mobile-kapal.png` | Kapal, lebar 390 px | Daftar kapal dalam bentuk kartu | Tampilan daftar kapal pada layar ponsel | A8 no. 13 | Data demo awal |
| 14 | `11-mobile-transaksi.png` | Transaksi, lebar 390 px | Filter dan daftar transaksi dalam bentuk kartu | Tampilan transaksi pada layar ponsel | A8 no. 14 | Data demo awal |
| 15 | `12-tablet-dashboard.png` | Dashboard, lebar 768 px | Tampilan tablet | Tampilan dashboard pada layar tablet | A8 no. 15 | Data demo awal |

## Bukti non-gambar

| Bukti | Lokasi |
|---|---|
| Hasil `npm test` (10 lulus), 5 Des 2026 | `docs/bukti/hasil-npm-test-2026-12-05-verifikasi-akhir.txt` |
| Hasil uji UI (28 lulus), 5 Des 2026 | `docs/bukti/hasil-ui-check-2026-12-05.txt` |
| Hasil uji UI tambahan (11 lulus), 5 Des 2026 | `docs/bukti/hasil-ui-extra-check-2026-12-05.txt` |
| Log lama (23 Nov, 29 Nov, 5 Des oleh auditor sebelumnya) | `docs/bukti/` |
| Riwayat Git | `git log --oneline --graph --all` |

## Screenshot yang sebaiknya diambil sendiri di laptop Anda

Screenshot di atas diambil di lingkungan Linux. Dosen mungkin ingin melihat aplikasi berjalan di laptop Anda. Jalankan `npm start`, buka http://localhost:3000, lalu ambil:

| Nama file saran | Halaman | Yang harus terlihat |
|---|---|---|
| `laptop-01-terminal-npm-start.png` | Terminal PowerShell | Perintah `npm start` dan pesan "LautFlow berjalan di http://localhost:3000" |
| `laptop-02-dashboard.png` | Dashboard di peramban Anda | Alamat `localhost:3000` terlihat di bilah alamat dan ringkasan angka |
| `laptop-03-npm-test.png` | Terminal setelah `npm test` | Ringkasan "pass 10" dan "fail 0" |
| `laptop-04-git-log.png` | Terminal setelah `git log --oneline --graph --all` | Daftar commit dan branch |
