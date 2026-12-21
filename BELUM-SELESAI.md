# Status — build 20261221.1 (timeline 2027–2029: langkah 1–11 selesai)

> **Belum diuji:** HP Android/Safari-iOS sungguhan, Firebase/Firestore (termasuk Security Rules), dua perangkat, alur impor/ekspor lewat tampilan, pembaruan Service Worker di perangkat lama sungguhan, pergantian tengah malam nyata.
>
> **Keputusan terbuka:** (1) penghitung "DAY" posting konten setelah 31 Des 2029 tidak dibatasi; (2) catatan TERBIT sebelum 4 JAN 2027 disimpan dan dikunci dari batal/hapus; (3) komentar riwayat di `09-tugas-awal.css` dan blok REVISI lama di `48-tugas-awal.js` sengaja tidak ditulis ulang.

# Status — build 20261212.1 (Bagian 1–10 selesai)

> **Belum diuji:** baseline sumber asli, reduced motion dan performa, HP Android, Firebase/Firestore (termasuk Security Rules), dua perangkat, penyimpanan perangkat penuh.

**Menunggu keputusan pemilik:**

1. Catatan TERBIT sebelum 21 DES 2026: disimpan dan dikunci dari batal/hapus. Jumlah di perangkat tidak bisa dihitung dari ZIP.
2. Konten 13–20 DES tetap terkunci sampai BAGIAN 3, 4, dan 5 (43 tugas) di 12 DES selesai (aturan lama, dipertahankan).
3. Centang Kegiatan Sehari-hari pada tanggal mendatang masih bisa dan ikut terhitung.

# Status — build 20261210.1 (TAHAP 9–10: pemeriksaan akhir; kode tidak berubah, dokumentasi diselaraskan)

> **Belum diuji pada putaran TAHAP 9–10:** (1) pindah hari dan persentase/progres Kegiatan Sehari-hari serta kartu Tahap 1 (sudah lulus di TAHAP 9 build .18, belum diulang di build ini); (2) pencapaian Karier setelah target followers/subscribers terpenuhi dan koreksi turun; angka Followers/Subscribers lewat UI akun; (3) layar 1280×800 (uji terpotong waktu); (4) Pusat Akun vs kartu Studio, 700 konten sungguhan, dan 11 akun sekaligus; (5) HP Android sungguhan, Firebase/Firestore sungguhan (termasuk Firestore Rules), dua perangkat nyata, penyimpanan penuh, kinerja animasi di GPU asli, pembaruan Service Worker dari build lama di perangkat lama.
>
> **Menunggu keputusan pemilik (tidak diubah):** tukar urutan Bagian 1 dan Bagian 2 Tugas Awal; angka Pusat Akun vs kartu Studio memakai label sama; centang Kegiatan Sehari-hari pada tanggal mendatang ikut terhitung; "target hari ini" Konten dua definisi; transaksi sebelum 1 JAN 2026; milestone terakhir 1.271.803.816 vs total Kehidupan 1.275.000.000.
>
> **Catatan kecil:** komentar di `48-tugas-awal.js` (baris sekitar 190 dan 212) masih menyebut "DAY 8–10" / "QSTART 6 → 8" — hanya komentar, nilai kodenya sudah benar (`WU_FIRST = 10`, `QSTART = 10`); tidak diubah agar build/cache tidak perlu dinaikkan.

# Status — build 20261210.1 (Tugas Awal: DAY 1–9 = 2 tugas, DAY 10 = semua tugas lain; tukar Bagian 1–2 belum dikerjakan)

> Belum dikerjakan: langkah 3 permintaan 10 DES (tukar urutan Bagian 1 dan Bagian 2) menunggu konfirmasi pemilik. Diuji di Chromium (logika + DOM); belum diuji di HP Android sungguhan.

# Status — build 20261209.18 (Tahap 9 Integrasi antarhalaman selesai; rincian di CHANGELOG & TESTING)

> Selesai di Tahap 9: kategori akun kini ikut berubah antar-tab (Studio, Karier, Hub tidak berbeda lagi). Terbuka (keputusan pemilik): (1) Pusat Akun vs kartu Studio memakai label sama dengan angka berbeda; (2) centang Kegiatan Sehari-hari pada tanggal mendatang; (3) pembulatan kasar "Rata-rata … per akun" di Karier; (4) keputusan Tahap 3 (b)–(d) dan Tahap 7 (b)–(d). Belum diuji: HP Android, Firebase sungguhan, dua perangkat nyata, pembaruan Service Worker .17 → .18 di perangkat lama. Berikutnya: Tahap 10 (regresi akhir) setelah instruksi LANJUT.

# Status — build 20261209.17 (Tahap 8 Bug, crash & performa; rincian di CHANGELOG & TESTING)

> Selesai di Tahap 8: panel Akun & Backup tidak lagi tertutup intro; tombol panel diberi gaya. Terbuka: (1) kinerja animasi saat diam di Android (di headless tanpa GPU hampir seluruh beban berasal dari animasi; tidak diubah); (2) pastikan Firestore Rules hanya mengizinkan pemilik `backups/{uid}`; (3) keputusan pemilik Tahap 7: PURGE tetap jalan walau data bertanda versi lebih baru; `baSave()` kode mati; impor/pulihkan menimpa per kunci. Belum diuji: HP Android, Firebase sungguhan, dua perangkat nyata.

# Status — build 20261209.16 (Tahap 7 Penyimpanan & keamanan data selesai; rincian di CHANGELOG & TESTING)

> Terbuka: (1) Tahap 8 — panel "Akun & Backup Cloud" tampil di bawah layar intro bila dibuka lewat ⚙️ sebelum masuk aplikasi; (2) pastikan Firestore Rules hanya mengizinkan pemilik `backups/{uid}` (tidak ada di repositori, tidak bisa diuji dari sini); (3) keputusan pemilik: PURGE tetap jalan walau data bertanda versi lebih baru. Belum diuji: HP Android, Firebase sungguhan, dua perangkat nyata.

# Status — build 20261209.15 (Tahap 5 Karier diperiksa ulang; rincian di CHANGELOG)

> Terbuka (keputusan pemilik): pencapaian akun yang dipindah ke kategori tanpa target; dua definisi "target hari ini" Konten (Karier vs Sistem Posting). Belum diuji: HP Android, Firebase, 700 konten sungguhan.

# Status — build 20261209.10 (Tahap 4 selesai; rincian di CHANGELOG)

> Terbuka: keputusan utang→Keuangan dan milestone 1.271.803.816; belum diuji di HP Android/Firebase.

# Status Pekerjaan — build 20261209.1 (PERBAIKAN TUGAS AWAL: DAY 8 = riwayat 4 tugas selesai; DAY 9 = semua tugas lanjutan)

> DIUJI di Chromium (jam 9 DES 2026, data lama diisi seperti pengguna): `mcfaSelfCheck()` dan `MCFA_TUGAS_AWAL.selfCheck()` kosong, 0 galat JS, DAY 8 = 4/4 selesai & terkunci, DAY 9 = 150 tugas (pemanasan, PENYEMPURNAAN, BAGIAN 1–5) + blok konten tampil, DAY 10 tetap pemanasan + PENYEMPURNAAN, total 202, centang lama (d8.p01, d8.a01, s3.a01, d9.p01) tidak berubah. BELUM DIUJI: HP Android sungguhan, Firebase sungguhan, pembaruan Service Worker di perangkat lama. Catatan: tugas antrean yang dulu dicentang pada 8 DES tampil sebagai riwayat di DAY 9 (bukan DAY 8).

# Status Pekerjaan — build 20261208.9 (PROMPT 2: pemeriksaan ulang — timeline usia + baris Fase 05 di Official History ditambah penanda Tahap; BELUM DIUJI visual di HP)

# Status Pekerjaan — build 20261208.8 (PROMPT 2: PENYERAGAMAN TAHAP & FASE — LANGKAH A–F SELESAI; keputusan E diambil: judul 'Tiga Tahap, Satu Pohon', 'BIBIT BARU' = Fase 05 dipertahankan, Fokus hanya di Official History)

> SELESAI (Langkah A): sumber tunggal `MCFA_TAHAP_INFO` + kartu Official History (nama, identitas, fokus, subfase). DIUJI: pemeriksaan sintaks, `mcfaSelfCheck()` kosong, data & HTML kartu dicek di Node (tanggal tidak berubah). BELUM DIUJI: tampilan visual di browser/HP (sandbox tanpa browser), HP Android sungguhan.
> SELESAI (Langkah B): rincian Tahap di dashboard Aktivitas (`24-activity-stage.js`) = nama resmi + identitas + subfase dari `MCFA_TAHAP_INFO`. Belum diuji tampilan visual.
> BELUM DIKERJAKAN (tiap langkah dikerjakan terpisah, menunggu persetujuan): (C selesai: header kotak rincian Tahap bersama = nama + identitas + subfase; FOKUS UTAMA belum ditampilkan di 4 halaman itu, menunggu keputusan karena preferensi minim teks) sisa C: periksa isi tiap halaman; kartu pilihan/ringkasan Tahap di Studio, Kehidupan, Karier, Keuangan (`25/26/27/28-*.js`, `37/38-*.js`, `31-*.js`, `32-*.js`); (D) teks bawaan di `index.html` (label "FASE 05 — BIBIT BARU" & roadmap Studio) dan `atlas_redesign.html`; (E) judul "M.C.F.A PROJECT · BIBIT BARU" di dashboard Aktivitas (`24-activity-stage.js` baris ±80) — perlu keputusan apakah ini nama Fase 05 hidup (tetap) atau nama Tahap 1; (F) pemeriksaan akhir seluruh halaman + simulasi tanggal 20/21 NOV 2027, 2028.
> SELESAI (Langkah D): pemindaian teks statis/tanggal — tidak ada konflik; lencana kartu Official History jadi TAHAP n. SISA: (E) judul "BIBIT BARU" di Aktivitas + heading "Tiga Fase, Satu Pohon" + label Studio (keputusan pemilik); (F selesai untuk pemeriksaan statis/Node; yang tersisa hanya pemeriksaan visual di HP).
> KEPUTUSAN TERBUKA: nama pendek chip/tombol (BIBIT · BATANG · BUNGA) — sengaja satu kata agar tidak patah baris di HP.

# Status Pekerjaan — build 20261208.3 (LANGKAH 1 lanjutan: Keinginan Pertama genap Rp 100.000.000)

> Build 20261208.3 — Total Keinginan Pertama = **Rp 100.000.000** (Pondasi Rp 26.803.816 + Reward Rp 70.000.000 + Pembulatan Rp 3.196.184, dihitung dari data). Keputusan pemilik 8 DES 2026: "genapin aja atau tambahkan teks kecil" → dilakukan keduanya: pembulatan terhitung + rincian teks kecil. DIUJI di Chromium (390×844 dan 1280×900, data tersimpan diisi seperti pengguna): urutan kartu, nominal kartu, jumlah Reward 70 jt, kotak total 100 jt, grand total 1.275 jt, centang dan localStorage tidak berubah, 0 galat JS. BELUM DIUJI: HP Android sungguhan, Firebase sungguhan. CATATAN: pembulatan Rp 3.196.184 bukan item yang bisa dicentang; bila pemilik ingin menjadikannya target nyata (mis. "Dana Cadangan"), itu perlu keputusan terpisah karena mengubah hitungan target/progres. Pita "TERCAPAI" pada kartu tercentang sebagian menutupi nominal (desain lama, tidak diubah).

# Status Pekerjaan — build 20261208.2 (LANGKAH 1: Keinginan Pertama)

> Build 20261208.2 — data keinginan diperbarui sesuai instruksi; total Reward Rp 70.000.000 dihitung dari item. **BELUM TERPENUHI: Total Keinginan Pertama tepat Rp 100.000.000.** Hasil hitung sekarang = Pondasi Rp 26.803.816 + Reward Rp 70.000.000 = **Rp 96.803.816** (selisih Rp 3.196.184). Angka tidak dipaksa; menunggu keputusan pemilik. DIUJI di Chromium (data tersimpan diisi seperti pengguna): urutan kartu, nominal tiap kartu = jumlah total, kartu/ringkasan/tab fase/kotak total sama, centang tetap, transaksi Keuangan tertaut ikut diperbarui, 0 galat JS. BELUM DIUJI: tampilan visual di layar HP, HP Android sungguhan.

# Status Pekerjaan — build 20261208.1 (LANGKAH 1: jadwal Tugas Awal)

> Build 20261208.1 — DAY 1–7 = 2 tugas/hari (riwayat selesai 100%, terkunci); DAY 8–10 = PENYEMPURNAAN + RUNNING + WORKOUT + antrean BAGIAN; total 202. DIUJI di Chromium (jam dipalsukan 8, 9, 10, 11 DES 2026, data tersimpan diisi seperti pengguna): `MCFA_TUGAS_AWAL.selfCheck()` dan `mcfaSelfCheck()` kosong, 0 galat JS, centang lama/ID tak dikenal/ID arsip tetap tersimpan, riwayat DAY 1–7 tidak bisa diubah, PENYEMPURNAAN hari ini bisa dicentang dan tersimpan setelah muat ulang, PENYEMPURNAAN tanggal mendatang ditolak. MASIH BELUM DIUJI: tampilan visual di layar HP (lapisan intro menutupi tangkapan layar di browser uji), HP Android sungguhan, pembaruan Service Worker di perangkat lama, Firebase sungguhan. Asumsi yang perlu dikonfirmasi: (1) DAY 1–7 hanya 2 tugas — Workout pemanasan DAY 1–7 diarsipkan; (2) nama kedua tugas ditulis persis "PEMBUATAN / PENGEMBANGAN …" di semua hari 1–7; (3) PENYEMPURNAAN tersedia tiap hari 8–10; (4) MAKAN tetap menjadi tugas di BAGIAN 4 PEDOMAN KEHIDUPAN (bukan tugas harian terpisah); (5) tugas antrean yang sudah dicentang pada 6–7 DES tampil sebagai riwayat DAY 8.

# Status Pekerjaan — build 20261207.2 (DAY 5 PENGEMBANGAN, DAY 6 PENYEMPURNAAN; sebelumnya 20261207.1 pembaruan tanggal utama)

> Build 20261207.2 — DAY 5 = PENGEMBANGAN (nama saja, ID tetap); DAY 6 + 2 tugas PENYEMPURNAAN bertanggal tetap (total 203). DIUJI di Chromium (jam dipalsukan 5, 6, 7, 10 DES 2026): `selfCheck` Tugas Awal dan `mcfaSelfCheck` kosong, centang `d6.p01` tersimpan dan progres DAY 6 menjadi 1/4, 0 galat JS. MASIH BELUM DIUJI: HP Android sungguhan, pembaruan Service Worker di perangkat lama. Asumsi yang perlu dikonfirmasi: kartu PENYEMPURNAAN DAY 6 tampil di bawah kartu pemanasan, dan tanggal lampau (DAY 6) tetap bisa dicentang susulan seperti pemanasan.

> Build 20261207.1 — Studio, DAY 1 Upload Konten, BARONGSUKMA Fase 1, dan Kegiatan Sehari-hari mulai 11 DES 2026; Tugas Awal berakhir 10 DES 2026; Project tetap 21 NOV 2026. DIUJI di Chromium (jam dipalsukan 9, 10, 11, 25 DES 2026): `mcfaSelfCheck` dan `MCFA_TUGAS_AWAL.selfCheck` kosong (lulus), validasi POSTING dan BARONGSUKMA OK, 0 galat JS, 0 ID ganda, 0 teks tanggal lama di layar; data tersimpan tidak berubah. MASIH BELUM DIUJI: HP Android sungguhan, Firebase sungguhan, pembaruan Service Worker di perangkat lama. KEPUTUSAN PENGGUNA (7 DES 2026): durasi Fase 1 = 60 hari (akhir 8 FEB 2027 dipertahankan); Milestone 2 menyebut CNE Pictures sudah mulai produksi film.

# Status Pekerjaan — build 20261206.1 (pembaruan jadwal Tugas Awal)

> Build 20261206.1 — DIUJI di Chromium (simulasi 5, 6, 7 DES 2026 dengan data tersimpan serupa pengguna): `selfCheck` Tugas Awal dan `mcfaSelfCheck` kosong (lulus), 221 tugas. MASIH BELUM DIUJI: HP Android sungguhan, pembaruan Service Worker di perangkat lama. Asumsi yang perlu dikonfirmasi: (1) DAY 5 hanya WORKOUT PEMANASAN (tanpa Running), sama seperti DAY 1–4; (2) DAY 5 yang sudah lewat TIDAK dicentang otomatis (dua tugas PENYEMPURNAAN dicentang manual, seperti DAY 2–4); (3) nama "APK Barongsukma" ditulis PENYEMPURNAAN APLIKASI BARONGSUKMA agar seragam dengan DAY 1–4.

# (sebelumnya) Status Pekerjaan — build 20261205.1 (Bagian 1–10 selesai; Bagian 9 = pengujian menyeluruh, 1 perbaikan `-bak` Content Book)

> Build 20261205.1 — MASIH BELUM DIUJI: Firebase/Cloud sungguhan, HP Android/Safari-iOS sungguhan, pembaruan Service Worker di perangkat lama, angka Dashboard utama satu per satu. KEPUTUSAN TERBUKA: (1) `mcfa_pre_import_snapshot` tetap ada (keamanan impor); (2) judul Content Book yang sudah terbit tetap meninggalkan item terbit saat judulnya dihapus. Rincian di TESTING.md.

> Build 20261204.1 — REVISI 2/3 TUGAS AWAL: 3 DES 2026 hanya ISTIRAHAT DAN BERMAIN + WORKOUT PEMANASAN DAY 3; antrean BAGIAN mulai 4 DES. MASIH BELUM: pengujian di HP Android sungguhan dan Firebase sungguhan. Asumsi yang perlu dikonfirmasi: (1) "Workout hari ke-3" = tugas yang sudah ada WORKOUT PEMANASAN DAY 3 (ID `d3.a01`, nama tidak diubah); (2) RUNNING PEMANASAN DAY 3 tidak ditampilkan lagi karena DAY 3 hanya boleh 2 tugas — datanya tidak dihapus dan tidak dipindah ke tanggal lain; (3) tugas antrean yang sudah dicentang sebelum 4 DES tampil sebagai riwayat DAY 4.
> Build 20261203.5 — REVISI TUGAS AWAL: Tahap 1–6 selesai (Tahap 6 = validasi simulasi 1–5 DES lulus, tanpa perubahan kode) (Tahap 5 = Workout & Running pemanasan tersedia setiap hari 1–20 DES, nomor = tanggal kalender, bertanggal tetap, terpisah dari antrean BAGIAN dan tidak dibawa ke tanggal lain). MASIH BELUM: pengujian di HP Android sungguhan. Asumsi yang perlu dikonfirmasi: (1) DAY 2 tetap hanya MENANGIS + WORKOUT PEMANASAN DAY 2 sesuai instruksi Tahap 2 (tanpa Running); (2) pemanasan tanggal mendatang tidak bisa dicentang sebelum tanggalnya; (3) pemanasan tanggal lampau yang terlewat masih bisa dicentang susulan, tetapi tidak dibawa ke hari lain; (4) tanggal lampau bersifat hanya-baca untuk tugas antrean; (5) BAGIAN 6–8 yang terkunci tetap terlihat; (6) BAGIAN 7 mencakup blok konten.

> Build 20261203.4 — REVISI TUGAS AWAL: Tahap 1–4 selesai (DAY 1 otomatis selesai; DAY 2 = 2 tugas; DAY 3 = kartu BAGIAN 3–8; **Tahap 4 = antrean BAGIAN dinamis: bagian tuntas hilang dari hari berikutnya, bagian belum tuntas muncul lagi, hari lampau = riwayat tanpa tugas tertunda, hari mendatang kosong**). MASIH BELUM: Tahap 5 (hitungan Workout/Running pemanasan per tanggal kalender 1–20 DES, tersedia setiap hari dan terpisah dari antrean; BAGIAN 4 saat ini hanya WORKOUT/RUNNING PEMANASAN DAY 3 dan ikut terbawa bila belum selesai), Tahap 6 (validasi akhir & simulasi 1–5 DES di perangkat nyata). Asumsi yang perlu dikonfirmasi: (1) tanggal lampau bersifat hanya-baca (centang tidak bisa dibatalkan setelah harinya lewat); (2) BAGIAN 6–8 yang terkunci tetap terlihat (terkunci) di hari berjalan, bukan disembunyikan; (3) BAGIAN 7 mencakup blok konten (slot konten ikut menahan BAGIAN 8).

> Build 20261203.3 — REVISI TUGAS AWAL: Tahap 1–3 selesai (DAY 1 otomatis selesai; DAY 2 = 2 tugas; DAY 3 = kartu BAGIAN 3–8 terkunci berurutan). MASIH BELUM: Tahap 4 (perpindahan antarhari: bagian tuntas hilang dari hari berikutnya, bagian belum selesai muncul lagi; DAY 4–20 sementara KOSONG), Tahap 5 (hitungan Workout/Running pemanasan per tanggal kalender terpisah dari antrean), Tahap 6 (validasi & simulasi 1–5 DES). Asumsi yang perlu dikonfirmasi: nama tugas BAGIAN 4 DAY 3 (WORKOUT/RUNNING PEMANASAN DAY 3) dan BAGIAN 7 mencakup blok konten.

> Build 20261203.2 — REVISI TUGAS AWAL: Tahap 1 (DAY 1 otomatis selesai) dan Tahap 2 (DAY 2 hanya MENANGIS + WORKOUT PEMANASAN DAY 2) selesai. MASIH BELUM: Tahap 3 (DAY 3: Bagian 3–8 mengikuti struktur asli; saat ini DAY 3 = 10 tugas asli DAY 2 + 10 tugas asli DAY 3), Tahap 4 (antrean BAGIAN dinamis), Tahap 5 (Workout/Running terpisah dari antrean), Tahap 6 (validasi & simulasi 1–5 DES). Catatan: blok BAGIAN 7 — PEMBUATAN KONTEN tampil di bawah daftar setiap hari (termasuk DAY 2) karena tidak terikat tanggal.

> Build 20261203.1 — REVISI TUGAS AWAL: Tahap 1 selesai (DAY 1 otomatis selesai). MASIH BELUM DIKERJAKAN: Tahap 2 (DAY 2 hanya "MENANGIS" dan "WORKOUT PEMANASAN DAY 2"), Tahap 3 (DAY 3: Bagian 3–8 mengikuti struktur asli), Tahap 4 (antrean BAGIAN dinamis antar-hari), Tahap 5 (hitungan Workout/Running dipisah dari antrean), Tahap 6 (validasi & simulasi 1–5 DES). Belum diuji di HP Android sungguhan dan Firebase sungguhan.

> Pembaruan build 20261127.6 (Bagian 6, jadwal Barongsukma): batasan yang sama masih berlaku (Android sungguhan, Safari/iOS, Firebase/Cloud sungguhan, pergantian tengah malam nyata). (Terjawab di build .7: milestone = 21 NOV 2027.)

> Bagian 7–8 (27 NOV 2026, build tetap 20261127.6, tanpa perubahan kode): validasi menyeluruh lulus (lihat TESTING.md). Keputusan pengguna 27 NOV 2026 (build 20261127.7): Fase 3 sampai 1 SEP 2027 dan Fase 4 mulai 2 SEP 2027 dikonfirmasi; milestone "1 YEAR BARONGSUKMA PROGRESS" tetap 21 NOV 2027. Tidak ada keputusan yang tertunda.

## BELUM DIUJI / BATASAN build 20261124.1 (jujur; rincian di TESTING.md bagian D)
- HP Android sungguhan dan Safari/iOS (hanya emulasi Chromium).
- Firebase / Cloud Sync sungguhan dan pemulihan Cloud (sandbox tanpa internet).
- Pergantian tengah malam nyata (jam hanya dipalsukan pada waktu tetap).
- Impor cadangan ke perangkat yang SUDAH berisi data berbeda; impor dengan berkas cadangan asli pengguna (periksa `mcfa_reno_v1`).
- Alur Content Book → Terbit lewat UI untuk 9 akun selain Barongsukma; geser (swipe) antar-halaman; tab Studio satu per satu; overlay Content Book dan modal Official History pada build 20261124.1.
- Penggantian build pada perangkat nyata yang sudah memasang build lama (hanya diuji di Chromium).
- Temuan kosmetik yang sengaja tidak diubah: tombol roda gigi melayang dapat menutupi sebagian angka pada layar 360 px di posisi scroll tertentu.

## SELESAI
- Build 20261124.1 (FINAL, 24 NOV 2026): nomor build seragam di `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README; berkas aplikasi hanya berubah nomor versinya; pembaruan dari `20261123.7` diuji (cache lama terhapus, data utuh, offline OK); 9 kombinasi layar × tanggal bersih; dokumentasi diperbarui; ZIP final diperiksa.
- Build 20261123.7: Tugas Awal 30 NOV 2026 = hari pengulangan seluruh 163 tugas + UPLOAD KONTEN DI SETIAP BRANDING (11 akun, penyimpanan `mcfa_task_awal_day30_v1`); diuji di Chromium (lihat CHANGELOG).
- Pembaruan Final Tahap 8 (build tetap 20261123.6): sapuan Chromium sungguhan (21 NOV, 30 NOV, 2 DES 2026, 20 NOV 2029; 5 halaman + 11 akun): 0 teks lama, 0 galat JS, 0 ID ganda; README/DATABASE/TESTING/assets.json yang keliru diperbaiki. Belum diuji: overlay Content Book, modal Official History, tab Studio satu per satu; HP Android sungguhan; Firebase sungguhan.
- Pembaruan Final Tahap 7 (build tetap 20261123.6): audit perlindungan data lama + uji simulasi Node 30/30 lulus (migrasi aman, salinan pengaman, rollback, idempoten); tidak ada `localStorage.clear()`, tidak ada kunci penyimpanan baru. Belum diuji: browser/HP Android sungguhan, Firebase sungguhan, alur impor/ekspor/cloud di UI. KEPUTUSAN 23 NOV: ba_* sebelum 21 NOV 2026 tetap dihapus otomatis ("hapus aja data lamanya"); data 21 NOV dan sesudahnya tidak disentuh.
- Pembaruan Final Tahap 6 (build 20261123.6): followers/subscribers/pencapaian diuji di Chromium; dua bug diperbaiki (form basi menimpa kolom lain; "1,5" tersimpan 15) dan tampilan kini mengikuti perubahan dari tab lain. Belum diuji: HP Android sungguhan, Firebase sungguhan.
- Pembaruan Final Tahap 5 (build 20261123.5): integrasi aktivitas ⇄ akun ⇄ Studio ⇄ Karier diuji di Chromium; dua bug penyimpanan diperbaiki (pindah akun saat simpan gagal menghilangkan item; kegagalan buku pencapaian Karier senyap tanpa percobaan ulang). Belum diuji: HP Android sungguhan, Firebase sungguhan.
- Pembaruan Final Tahap 4 (build 20261123.4): alur Content Book → Produksi Konten → Konten Terbit diuji di Chromium (10 akun, terbit, ubah judul/akun/status, arsip, sinkron berulang); bug duplikat yang tertinggal di antrean diperbaiki; editor naskah menampilkan status & riwayat.
- Pembaruan Final Tahap 3 (build 20261123.3): checklist Kegiatan Sehari-hari diaudit & diuji di Chromium (58 pekerjaan, centang/batal/cepat/reload/dua tab/gagal simpan/gerbang tanggal); satu bug diperbaiki (persentase titik riwayat harian).
- Langkah 1 — Reset bagian Aktivitas (kartu, modul 07/11/46, CSS, hook, data tersimpan, jalur impor/cloud).
- Langkah 2 — Dashboard Tahap Aktivitas (Benih → Akar → Tunas; Fase BENIH / TUNAS / BUNGA).
- Langkah 3 — Satu sistem Tahap 1–3: Tahap 2 dan 3 dihitung otomatis dari akhir tahap sebelumnya (`MCFA_STAGES`).
- Langkah 4 — Kegiatan Sehari-hari: kalender dijepit DAY 1…DAY 1.096, centang diblokir sebelum mulai, progres mingguan + keseluruhan.
- Langkah 5 + 8 — Official History BIBIT BARU, timeline, `MCFA_CORE` bersih dari tanggal program lama.
- Langkah 6 — Audit data lama (kunci localStorage, migrasi, komentar/label sisa).
- Langkah 9–11 — Audit progres, dependensi, versi/cache, pengujian (lihat TESTING.md).
- Kartu TUGAS AWAL MC FATHUL ADZIM (163 tugas, penyimpanan `mcfa_task_awal_day1_v1`) — diuji ketuk cepat 8 item, tersimpan, bertahan setelah reload.
- Content Book terintegrasi (10 akun, foto akun sama dengan M.C.F.A PROJECT) → Produksi Konten → daftar KONTEN TERBIT per akun, satu item per ID naskah, tanpa dropdown status ganda.
- Tanggal resmi (build 20261123.1): `contentStart` = `tugasAwalEnd` = 2026-11-30 (PROJECT DAY 10 = CONTENT DAY 1), `dailyActivityStart` = 2026-12-01 (PROJECT DAY 11); Kegiatan Sehari-hari 1.086 hari / 62.988 slot (58 × 1.086); per Tahap 355 + 366 + 365; posting Tahap 1 = 356 hari / 712 slot. Angka 23 NOV / 1.094 / 63.452 / 363 / 726 di riwayat CHANGELOG & TESTING adalah catatan lama dan TIDAK berlaku.
- ID SVG ganda Official History: nol (akhiran unik per pemakaian, `mcfaOhUniq`).

## CATATAN build 20261122.1 – 20261122.4 (Langkah 4 & 5, foto akun, ID ganda, tanggal 23 NOV)
- Belum diuji di HP Android sungguhan, Firebase sungguhan, dan pembaruan Service Worker di perangkat lama (lihat TESTING.md).
- Dua tab yang menyunting naskah Content Book yang SAMA secara bersamaan tetap "tulis terakhir menang" (perilaku asli Content Book); sinkron ke Produksi Konten tidak menggandakan item.
- Draf konten lama yang belum diantrekan tidak lagi punya dropdown status: tampil di "Draf lama belum terbit" di tiap akun (tombol "Ke Produksi").

## KEPUTUSAN PENGGUNA (audit akhir 20261117.8) — TIDAK DIUBAH
- Target Keuangan per Tahap = 400 jt / 500 jt / 500 jt (`23-stage-system.js`); dipertahankan. Total wishlist 396.803.816 / 450.000.000 / 425.000.000 dan milestone terakhir 1.271.803.816 tidak diselaraskan.
- Milestone 3–5 tetap mulai 1 JAN 2027.
- Pemulihan Cloud menimpa kunci yang ada di cloud; kunci lokal yang tidak ada di cloud tetap (tidak dihapus).
- Produksi konten (Mulai Produksi/Siap Upload) sebelum DAY 1 diizinkan; hanya centang rutin dan "Sudah Upload" yang diblokir.

## KEPUTUSAN / CATATAN TERBUKA
- Kunci `ba_*` bertanggal sebelum DAY 1 PROYEK (21 NOV 2026, `projectStart`) dihapus otomatis (keputusan pengguna, 17 NOV). Kunci 21–30 NOV 2026 TIDAK dihapus (termasuk centang lama 23–30 NOV), hanya tidak dimuat/dihitung ke Kegiatan Sehari-hari (HARI 1 = 1 DES 2026).
- Tugas Awal = 21 NOV 2026 – 30 NOV 2026 (DAY 1–10, 10 hari, `MCFA_CORE.projectStart` – `tugasAwalEnd`; keputusan pengguna 23 NOV 2026, menggantikan 21–22 NOV). 30 NOV 2026 = hari terakhir Tugas Awal sekaligus DAY 1 posting konten; HARI 1 rutin = 1 DES 2026. Tugas Awal tidak dikunci setelah 30 NOV (program satu kali, tetap bisa dicentang). 163 tugas, ID, dan data `mcfa_task_awal_day1_v1` tidak diubah.
- Program umur: yang dimaksud "umur 22 tahun" (bukan "22.119"); sudah benar — 22 tahun pada 21 NOV 2026.
- Foto opsional `hero-fase1.jpg` (404, sudah ada sebelumnya) — ilustrasi dipakai bila berkas tidak ada.
- Belum diuji di HP Android sungguhan, Firebase/Cloud Sync sungguhan, dan pembaruan Service Worker di perangkat yang sudah memasang build lama.
- Belum diuji: Firebase sungguhan, HP Android sungguhan, impor dengan berkas cadangan asli (periksa `mcfa_reno_v1`). Lihat TESTING.md.
- Ekspor→impor cadangan berisi naskah Content Book SUDAH diuji (Chromium, perangkat A → perangkat B kosong; lihat TESTING.md). Belum diuji: impor ke perangkat yang SUDAH berisi data berbeda, dan jalur Cloud Sync sungguhan.
- `_kontenT6Controls` (panel dropdown status lama) sudah dihapus di build 20261122.5. Pengendali `_kontenSetJenis/_kontenSetStatus/_kontenSetJadwal` masih ada tapi tidak lagi dipanggil dari UI mana pun (sisa kecil, tidak berbahaya).
