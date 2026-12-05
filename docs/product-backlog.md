# Product Backlog LautFlow

Status mengacu pada kondisi kode project yang diaudit dan diuji ulang pada 5 Desember 2026. "Selesai" berarti fitur sudah dibuat dan memiliki bukti pengujian yang tercantum di `docs/testing.md`; tanggal bukti API dan antarmuka dapat berbeda.

| ID | User Story | Prioritas | Kriteria Penerimaan | Status |
|---|---|---|---|---|
| US-01 | Sebagai juragan, saya ingin melihat semua kapal dan ringkasan keuangannya di satu dashboard agar dapat memantau armada. | Tinggi | Dashboard menampilkan total kapal, perjalanan, pemasukan, pengeluaran, laba bersih; angka cocok dengan data transaksi. | Selesai |
| US-02 | Sebagai juragan, saya ingin melihat grafik pemasukan dan pengeluaran per bulan agar mengetahui tren usaha. | Sedang | Grafik 6 bulan terakhir yang memiliki transaksi; berubah mengikuti filter kapal. | Selesai |
| US-03 | Sebagai juragan, saya ingin membandingkan hasil antar kapal agar tahu kapal mana yang untung atau rugi. | Sedang | Daftar perbandingan armada memuat pemasukan, pengeluaran, hasil bersih; kapal rugi ditandai. | Selesai |
| US-04 | Sebagai juragan, saya ingin menambah, mengubah, dan menghapus kapal agar data armada selalu terbaru. | Tinggi | Form tervalidasi; kode kapal unik; kapal baru muncul tanpa muat ulang halaman; hapus memakai konfirmasi. | Selesai |
| US-05 | Sebagai juragan, saya ingin membuka detail satu kapal agar melihat perjalanan dan keuangannya saja. | Tinggi | Detail hanya berisi perjalanan dan transaksi kapal tersebut; ringkasan sesuai. | Selesai |
| US-06 | Sebagai juragan, saya ingin mencatat perjalanan kapal agar riwayat operasi tercatat. | Tinggi | CRUD perjalanan; status Direncanakan/Berlangsung/Selesai; tanggal kembali tidak boleh sebelum berangkat. | Selesai |
| US-07 | Sebagai juragan, saya ingin mencatat pemasukan dan pengeluaran per kapal agar keuangan terstruktur. | Tinggi | CRUD transaksi; kategori sesuai jenis; nominal bulat > 0; perjalanan terkait harus milik kapal yang sama. | Selesai |
| US-08 | Sebagai juragan, saya ingin memfilter transaksi berdasarkan kapal, jenis, dan tanggal agar mudah menelusuri catatan. | Sedang | Filter bekerja; total ringkasan sama dengan jumlah baris yang tampil. | Selesai |
| US-09 | Sebagai juragan, saya ingin data demo dapat dimuat ulang agar mudah didemonstrasikan. | Rendah | Tombol "Muat ulang data demo" dan `npm run seed` mengembalikan 4 kapal, 16 perjalanan, 59 transaksi. | Selesai |
| US-10 | Sebagai juragan, saya ingin login agar data saya aman. | Sedang | Belum dirancang. | Backlog pasca-UTS |
| US-11 | Sebagai juragan, saya ingin mengekspor laporan keuangan ke PDF/Excel. | Rendah | Belum dirancang. | Backlog pasca-UTS |
| US-12 | Sebagai pengelola, saya ingin akun terbatas agar dapat membantu mencatat tanpa melihat semua data. | Rendah | Belum dirancang. | Backlog pasca-UTS |

## Tahapan pengerjaan

| Tahap | Isi | Status |
|---|---|---|
| 1 | Analisis kebutuhan dan scope MVP | Selesai |
| 2 | Desain sistem (arsitektur, ERD, navigasi) | Selesai |
| 3 | Database dan REST API (ships, trips, transactions) | Selesai |
| 4 | Antarmuka: dashboard, kapal, detail, perjalanan, transaksi | Selesai |
| 5 | Data demo dan pengujian (API dan antarmuka) | Selesai |
| 6 | Dokumentasi dan Git | Selesai |
| 7 | Pasca-UTS: autentikasi, ekspor laporan, pengujian lebih luas | Belum |

Catatan: jumlah transaksi demo (59) dapat diverifikasi dengan `npm run seed`.

## Cakupan MVP UTS dan pengembangan setelah UTS

**Masuk MVP UTS (selesai, US-01 sampai US-09):** dashboard armada, grafik, perbandingan kapal, CRUD kapal, detail kapal, CRUD perjalanan, CRUD transaksi, filter transaksi, data demo dan reset.

**Di luar MVP UTS:** login, hak akses, website publik, formulir mitra, ekspor, CI/CD, deployment. Dosen belum menetapkan ini sebagai syarat UTS, dan implementasi saat ini adalah satu juragan tanpa login.

### Backlog pertemuan 9 sampai 16 (rencana, belum dikerjakan)

| ID | Item | Prioritas | Keterangan |
|---|---|---|---|
| B-01 | Penyempurnaan autentikasi (login juragan) | Tinggi | Data akun disimpan aman; kata sandi tidak disimpan polos |
| B-02 | Pembagian hak akses juragan dan admin/pengurus | Tinggi | Mengikuti US-12 |
| B-03 | Website publik LautFlow | Sedang | Beranda, tentang usaha, informasi armada yang aman dipublikasikan, kegiatan melaut, potensi usaha dan kerja sama, galeri, kontak. Saldo, transaksi internal, data pribadi awak kapal, dan data operasional sensitif tidak ditampilkan ke pengunjung. Tanpa klaim keuntungan atau imbal hasil yang tidak berdasar |
| B-04 | Formulir minat kerja sama/investasi | Sedang | Hanya mengumpulkan data kontak minat; tidak menjanjikan imbal hasil |
| B-05 | Pengembangan laporan | Sedang | Rekap per kapal dan periode |
| B-06 | Ekspor PDF/Excel | Rendah | Mengikuti US-11 |
| B-07 | Refactoring | Sedang | Mis. aturan "perjalanan Selesai wajib punya tanggal kembali" |
| B-08 | Pengujian unit dan integrasi | Tinggi | Sub-CPMK-5 |
| B-09 | UAT dan defect logging | Tinggi | Sub-CPMK-5 |
| B-10 | Code coverage sesuai indikator RPS | Tinggi | Indikator minimal 70%; saat ini belum diukur |
| B-11 | Keamanan aplikasi | Tinggi | Setelah login: sesi/JWT, otorisasi, pengelolaan rahasia |
| B-12 | CI/CD | Sedang | Sub-CPMK-6 |
| B-13 | Deployment | Sedang | Hanya setelah login tersedia |
| B-14 | Dokumentasi API | Sedang | Mis. OpenAPI/Postman; saat ini `docs/api.md` manual |
| B-15 | README dan panduan penggunaan | Rendah | README dan panduan Windows sudah ada; panduan pengguna akhir belum |
| B-16 | Opsi migrasi ke PHP + MySQL | Rendah | Hanya jika sesuai kebutuhan dan arahan dosen semester berikutnya; bukan perubahan yang dilakukan sekarang |
