# Pengujian LautFlow

Bukti pengujian dijalankan ulang secara penuh pada 5 Desember 2026 (API dan antarmuka, lihat bagian 7). Bukti lama dari 23 November 2026 (antarmuka) dan 29 November 2026 (API) tetap disimpan. Pengujian API sebelumnya memakai Node.js v22.16.0; verifikasi 5 Desember memakai Node.js v22.23.5. Log mentah tersedia di `docs/bukti/`; tanggal setiap bukti dibedakan agar tidak dianggap sebagai satu sesi pengujian.

## 1. Cara menjalankan

| Jenis | Perintah | Cakupan | Hasil terakhir |
|---|---|---|---|
| Uji API otomatis | `npm test` | 10 skenario/subtest, memakai database sementara | Audit 5 Des 2026: 10 lulus, 0 gagal (`docs/bukti/hasil-npm-test-audit-2026-12-05.txt`); audit 29 Nov juga 10/10. Bukti awal 23 Nov tersedia di `hasil-npm-test.txt`. |
| Uji antarmuka otomatis | `node tools/ui-check.mjs` (opsional, butuh Playwright dan Chrome) | 28 pemeriksaan di browser, plus screenshot | Bukti 23 Nov 2026: 28 lulus, 0 gagal (`docs/bukti/hasil-ui-check.txt`). Dijalankan ulang 5 Des 2026 di Google Chrome (Linux): 28 lulus, 0 gagal (`docs/bukti/hasil-ui-check-2026-12-05.txt`). |
| Uji antarmuka tambahan | `node tools/ui-extra-check.mjs` (opsional) | 11 pemeriksaan: ubah transaksi/perjalanan, batal hapus, hapus perjalanan, teks berisi HTML, hapus dari detail, reset demo, tombol Esc | 5 Des 2026: 11 lulus, 0 gagal (`docs/bukti/hasil-ui-extra-check-2026-12-05.txt`). |

## 2. Tabel pengujian

Kolom "Dasar" menunjukkan pengujian yang menjalankan skenario tersebut. UTS-xx mengacu pada nama uji di `server/api.test.js`.

| ID | Fitur | Langkah pengujian | Hasil yang diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|
| T-01 | Dashboard | Ambil `/api/summary` dari data demo; bandingkan dengan jumlah transaksi dan tampilan di browser | Total kapal 4, perjalanan 16, angka sama dengan hitungan dari transaksi; layar menampilkan laba bersih yang sama | Sesuai (UTS-01; UI: "laba bersih di layar sama dengan hitungan API") | Lulus |
| T-02 | Tambah kapal | POST kapal valid; di UI isi form lalu simpan | Kapal tersimpan (201), muncul di daftar tanpa muat ulang | Sesuai (UTS-02; UI) | Lulus |
| T-03 | Ubah kapal | PUT nama dan status | Data berubah di daftar | Sesuai (UTS-03; UI) | Lulus |
| T-04 | Hapus kapal | DELETE kapal baru | Kapal hilang, kapal lain tidak berubah | Sesuai (UTS-04; UI) | Lulus |
| T-05 | Detail kapal | GET `/api/ships/:id` | Perjalanan dan transaksi hanya milik kapal itu | Sesuai (UTS-05; UI) | Lulus |
| T-06 | Tambah perjalanan | POST perjalanan valid | Tersimpan, terhubung ke kapal yang benar | Sesuai (UTS-06; UI) | Lulus |
| T-07 | Ubah perjalanan | PUT status dan tanggal; coba ganti kapal | Berubah; ganti kapal ditolak | Sesuai (UTS-07) | Lulus |
| T-08 | Hapus perjalanan | DELETE perjalanan yang punya transaksi | Perjalanan hilang, transaksi tetap ada tanpa tautan | Sesuai (UTS-08, uji tambahan) | Lulus |
| T-09 | Transaksi pemasukan | POST Pemasukan | Pemasukan kapal bertambah tepat sebesar nominal | Sesuai (UTS-09; UI: +Rp 2.500.000) | Lulus |
| T-10 | Transaksi pengeluaran | POST Pengeluaran | Pengeluaran kapal bertambah tepat sebesar nominal | Sesuai (UTS-10) | Lulus |
| T-11 | Ubah transaksi | PUT nominal | Total ikut berubah | Sesuai (UTS-11) | Lulus |
| T-12 | Hapus transaksi | DELETE transaksi | Transaksi hilang, total berkurang | Sesuai (UTS-12; UI) | Lulus |
| T-13 | Filter kapal | `/api/transactions?ship_id=`, `/api/summary?ship_id=` | Hanya data kapal itu; total sama dengan jumlah baris | Sesuai (UTS-13; UI) | Lulus |
| T-14 | Total pemasukan | Bandingkan `income` dengan hitungan manual dari data uji | Sama | Sesuai (UTS-14) | Lulus |
| T-15 | Total pengeluaran | Idem untuk `expense` | Sama | Sesuai (UTS-15) | Lulus |
| T-16 | Saldo | `net = income − expense`; kapal rugi bernilai negatif | Sama dan tanda benar | Sesuai (UTS-16; UI: Mina Jaya rugi) | Lulus |
| T-17 | Validasi form | Kirim data kosong/salah (klien dan server), kode duplikat, nominal ≤ 0, tanggal kembali < berangkat, transaksi ke perjalanan kapal lain | Ditolak 400/409 dengan pesan per kolom | Sesuai (UTS-17; UI: pesan per kolom, duplikat kode) | Lulus |
| T-18 | Persistensi | Tulis data, matikan server, nyalakan ulang pada berkas database sama | Data masih ada | Sesuai (UTS-18) | Lulus |
| T-19 | Data demo | `POST /api/demo/reset` | 4 kapal, 16 perjalanan, 59 transaksi kembali | Sesuai (uji tambahan, `npm run seed` memberi 4/16/59) | Lulus |
| T-20 | Keamanan berkas statis | Minta `/../server/db.js` | Ditolak, tidak membuka berkas di luar `client/` | Sesuai (uji tambahan) | Lulus |
| T-21 | Responsif | Buka 5 halaman di lebar 390 px dan dashboard di 768 px | Tanpa scroll horizontal | Sesuai (UI check) | Lulus |
| T-22 | Galat konsol | Jalankan seluruh skenario UI | Tidak ada galat konsol atau permintaan gagal (selain 409 yang sengaja dipicu uji kode duplikat) | Sesuai | Lulus |

## 3. Temuan selama pengujian

| Temuan | Penyebab | Perbaikan | Hasil |
|---|---|---|---|
| Uji antarmuka pertama kali dijalankan: 3 dari 28 gagal | Skrip uji memeriksa daftar sesaat setelah dialog tertutup, padahal daftar baru digambar ulang setelah permintaan jaringan selesai (kondisi balapan di skrip uji, bukan galat aplikasi). Selain itu status 409 yang disengaja dihitung sebagai galat konsol | Menambah `settle()` (menunggu permintaan selesai dan render) dan mengabaikan 409 yang disengaja | 28 lulus; stabil pada 5 kali run berturut-turut |

## 4. Verifikasi audit 29 November 2026

- `npm test` dijalankan ulang dari folder project dengan Node.js v22.16.0: 10 skenario lulus, 0 gagal. Log: `docs/bukti/hasil-npm-test-audit-2026-11-29.txt`.
- Uji antarmuka tidak dijalankan ulang pada audit ini. Angka 28/28 hanya merujuk pada bukti 23 November 2026.
- Audit dokumentasi menemukan bahwa project adalah prototipe satu juragan tanpa login, bukan aplikasi multi-role. Karena itu, login dan akses Admin tidak boleh ditulis sebagai fitur yang sudah tersedia.

## 5. Yang belum diuji

- Pengujian unit untuk frontend (hanya diuji lewat browser otomatis).
- Pengujian di peramban selain Chromium, pengujian beban, dan pengujian keamanan (tidak ada login pada MVP).
- Pengujian oleh pengguna sungguhan (UAT).
- Pengujian di laptop Windows pengguna: belum dijalankan di sana. Panduan menjalankan ada di README.


## 6. Verifikasi teknis 5 Desember 2026

- `npm test`: 10 lulus, 0 gagal pada Node.js v22.16.0. Log: `docs/bukti/hasil-npm-test-audit-2026-12-05.txt`.
- Smoke test HTTP menggunakan database sementara: halaman `/` serta endpoint `/api/meta`, `/api/summary`, `/api/ships`, `/api/trips`, dan `/api/transactions` semuanya merespons HTTP 200.
- Ringkasan data demo yang diverifikasi: pemasukan Rp1.049.500.000, pengeluaran Rp532.500.000, hasil bersih Rp517.000.000.
- Uji antarmuka `node tools/ui-check.mjs` dicoba, tetapi berhenti sebelum membuka browser karena modul `playwright` tidak tersedia (`ERR_MODULE_NOT_FOUND`). Ini bukan hasil gagal dari 28 pemeriksaan UI; pemeriksaan UI memang belum dieksekusi pada audit ini.
- Tidak ada perubahan kode aplikasi pada audit ini. Perubahan hanya berupa dokumentasi dan penambahan log pengujian API.

## 7. Verifikasi akhir 5 Desember 2026

Lingkungan: container cloud Linux, Node.js v22.23.5, Google Chrome melalui Playwright. Ini **bukan** laptop Windows pengguna.

| Pengujian | Hasil | Bukti |
|---|---|---|
| `npm test` (10 skenario API) | 10 lulus, 0 gagal | `docs/bukti/hasil-npm-test-2026-12-05-verifikasi-akhir.txt` |
| `node tools/ui-check.mjs` (28 pemeriksaan UI) | 28 lulus, 0 gagal | `docs/bukti/hasil-ui-check-2026-12-05.txt` |
| `node tools/ui-extra-check.mjs` (11 pemeriksaan UI tambahan) | 11 lulus, 0 gagal | `docs/bukti/hasil-ui-extra-check-2026-12-05.txt` |
| Uji manual API (curl): data tepi, keamanan berkas statis, restart server | Sesuai harapan | dijelaskan di bawah |

### Pengujian tambahan antarmuka

| ID | Fitur | Hasil yang diharapkan | Status |
|---|---|---|---|
| E-01 | Ubah transaksi lewat form | Pengeluaran total bertambah tepat Rp 1.000.000 | Lulus |
| E-02 | Ubah status perjalanan lewat form | Status menjadi Berlangsung | Lulus |
| E-03 | Batal pada dialog hapus | Data tidak berkurang | Lulus |
| E-04 | Hapus perjalanan yang punya transaksi | Perjalanan hilang, transaksi tetap ada tanpa tautan perjalanan | Lulus |
| E-05 | Nama kapal berisi HTML | Tampil sebagai teks, tidak dieksekusi | Lulus |
| E-06 | Hapus kapal dari halaman detail | Kembali ke daftar kapal dan kapal hilang | Lulus |
| E-07 | Buka detail kapal yang tidak ada | Pesan "tidak ditemukan" | Lulus |
| E-08 | Buka alamat tidak dikenal | Halaman tidak ditemukan | Lulus |
| E-09 | Muat ulang data demo lewat tombol | 4 kapal, 16 perjalanan, 59 transaksi | Lulus |
| E-10 | Tombol Esc pada form | Form tertutup | Lulus |
| E-11 | Galat konsol | Tidak ada (404 pada E-07 sengaja dipicu) | Lulus |

### Uji manual API

| Masukan | Hasil |
|---|---|
| `capacity` bukan angka | 400 dengan pesan pada kolom `capacity` |
| Isi permintaan bukan JSON | 400 |
| Nominal pecahan, negatif, atau tanggal 31 Februari | 400 dengan pesan per kolom |
| Transaksi memakai perjalanan milik kapal lain | 400 "bukan milik kapal yang dipilih" |
| Kode kapal duplikat | 409 |
| Alamat `/api/ships/abc`, `/api/ships/9999`, metode `PATCH` | 404, 404, 405 |
| `/../server/db.js`, `/%2e%2e/server/db.js` | 404, berkas di luar `client/` tidak terbaca |
| Tambah kapal, matikan server, nyalakan lagi pada berkas database sama | Kapal masih ada |
| Ringkasan data demo | 4 kapal, 16 perjalanan, 59 transaksi; Rp1.049.500.000 / Rp532.500.000 / Rp517.000.000 |

### Cakupan kode

**Belum diukur.** Tidak ada alat coverage yang dijalankan.
