## 20261221.4 — Karier: progres 10%–100% & buka-tutup (Bagian 3–4 prompt "UPDATE FINAL")
- Checkpoint Peta Pertumbuhan Karier (`32-career-growth-map.js`): 4 titik kuartal (25% · 50% · 75% · 100% jalur tahap) diganti 10 titik **10% · 20% · 30% · 40% · 50% · 60% · 70% · 80% · 90% · 100%**. Tiap titik berbeda, naik berurutan, tanpa lompatan/pengulangan; titik ke-10 = target akhir tahap (Tahap 1: 100 RB → 1 JT · Tahap 2: 1,05 → 1,5 JT · Tahap 3: 1,55 → 2 JT subscriber). Persen = posisi di jalur tahap (titik awal → target akhir) dengan tanggal proporsional per hari, sama dengan `prog()`/`tgtAt()`. Aturan ✓ / terlewat / berikutnya tidak berubah (✓ hanya bila SEMUA akun ≥ nilai titik). Target, data akun, dan perhitungan lain tidak diubah.
- Buka-tutup Karier (default TERTUTUP): setiap kartu `.vision-card` di tab Karier, Platform, Karya, Pendidikan, kartu Fokus Tahap, dan kartu Riwayat Pencapaian menjadi akordeon mandiri (`27-career-stage.js` + `05-polish.css`): hanya nomor + judul + ikon panah (▾ tertutup / ▴ terbuka) yang tampil; ketuk kepala kartu untuk membuka isi, ketuk lagi untuk menutup. Bisa dengan keyboard (Enter/Spasi). Klik pada isi kartu (mis. baris akun) tidak menutup kartu. Status buka disimpan di memori (bukan penyimpanan) sehingga bertahan saat kartu digambar ulang; muat ulang = tertutup semua.
- Peta Pertumbuhan: kepala, pemilih Tahap, dan ringkasan target tetap tampil; tiga bagian detail (Capaian & Target Hari Ini · Checkpoint Progres · Perkembangan Bulanan) menjadi `<details>` mandiri, tertutup secara default; status buka bertahan saat pindah Tahap atau data berubah.
- Tidak ada perubahan data tersimpan, kunci penyimpanan, tanggal proyek, atau progres. Build `20261221.4` di `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, `README.md`.

## 20261221.3 — Daftar Keinginan Kehidupan (Bagian 2 prompt "UPDATE FINAL")
- Keinginan Pertama: Mesin Cuci untuk Mamah Rp 3.000.000 → Rp 2.000.000; PS3 (g1_8) → Drone DJI Neo 2 (harga Rp 3.000.000 tetap, 2 tahap Detail tetap); Proyektor SMOON 480 Rp 1.000.000 ditambah tepat di bawah Drone (id baru g1_8b). Total item Rp 70.000.000 tidak berubah, jadi total Keinginan Pertama tetap genap Rp 100.000.000.
- Keinginan Kedua: Proyektor (g2_2b) → Smartwatch (harga Rp 2.000.000 tetap). Barang lain tidak diubah; tidak ada duplikat id.
- Ikon SVG baru `mi-drone` di sprite `index.html` (gaya sama dengan ikon lain). ID lama g1_8 dan g2_2b dipertahankan agar status centang tersimpan tidak terputus.
- Build `20261221.3` di `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, `README.md`.

## 20261221.2 — Tugas Awal: BAGIAN disusun ulang 1–5 (Bagian 1 prompt "UPDATE FINAL")
- Nomor BAGIAN yang dulu 4–7 disusun ulang tanpa nomor terlewat: 1 MENGAWALI KEHIDUPAN (BARU) → 2 KEDAMAIAN KEHIDUPAN (isi dan ID lama = PEDOMAN KEHIDUPAN, 3 tugas) → 3 PERSIAPAN IDENTITAS DAN BRANDING (dulu 5) → 4 BERESKAN KAMAR SENDIRI (dulu 6) → 5 PEMBERSIHAN STUDIO (dulu 7). Nomor sub-bagian ikut (3.1–3.2, 5.1–5.9).
- BAGIAN 1 (ID s0.a01–s0.a05, tugas baru, belum tercentang): Sempurnakan M.C.F.A PROJECT · Barong Sukma · Mandi wajib · Sholat taubat · Dzikir. Tugas lama bernama sama di PEMBARUAN DIRI (s6) tetap terarsip dan tidak disentuh.
- Rantai kunci: s0 → s7 → s8 → s3 → s5 (BAGIAN berikutnya hanya bisa dicentang setelah BAGIAN sebelumnya tuntas; centang lama tetap tersimpan). Penjaga `selfCheck` diperbarui (urutan + nomor 1–5). Teks kunci blok konten kini membaca nomor BAGIAN dari data (`data-b7no`), bukan angka 7 yang tertulis tetap.
- Total tugas aktif 175 → 180 (+5 tugas baru; 0 tugas lama hilang; urutan relatif tugas lama sama). Kunci penyimpanan tidak berubah; tidak ada reset.
- Build `20261221.2` di `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`.

## 20261221.1 — Timeline M.C.F.A PROJECT 2027–2029 & BARONGSUKMA 2027 (langkah 6–9 master prompt)
- Periode resmi 1 JAN 2027 – 31 DES 2029 (1.096 hari); Tahap 1/2/3 = 365/366/365 hari (1 Jan – 31 Des tiap tahun, memuat 29 Feb 2028). DAY 1 Project, Studio, Kegiatan Sehari-hari, Workout, Running = 1 JAN 2027; posting konten DAY 1 = 4 JAN 2027. Sumber tunggal tanggal: `MCFA_CORE`.
- BARONGSUKMA 1 JAN – 31 DES 2027 (F1 50 / F2 40 / F3 235 / F4 40 hari; Global Day 1–365); BB 55→70, 70→67, 67→90, 90→80 tidak diubah; siklus 3+3+2 mulai 1 JAN 2028; milestone 1 tahun 31 DES 2027.
- Tugas Awal: jadwal 12–19 DES 2026 dihapus dari sistem aktif, tugas 20 DES dipindah ke 31 DES 2026 (ID/isi/status tetap); arsip + salinan pengaman; kartu Bulan Pertama tidak lagi tampil.
- Roadmap bulanan 36 bulan (`MCFA_ROADMAP`) dengan monetisasi bertahap mulai diuji MAR 2027.
- Audit (langkah 6): tidak ada tanggal program lama yang tampil; hanya komentar di `48-tugas-awal.js` diperbarui. Data (langkah 7): migrasi Tugas Awal diuji dengan data pengguna lama; tidak ada kunci dihapus selain `PURGE` lama; skema tetap 2. Struktur (langkah 8): urutan muat, daftar berkas, dan tampilan tidak diubah.
- Build dinaikkan ke `20261221.1` di `index.html` (56 `?v=`), `sw.js` (BUILD + precache), `assets.json`, `00-data-migration.js`. Cache Service Worker build lama dibersihkan saat aktivasi.

## 20261216.4 — audit akhir
- Pedoman Kehidupan tetap di 15 DES; judul konten manual tersambung ke Content Book; posting semua akun mulai 21 DES.
- Tes tanggal pemanasan di 04-core-timeline.js disamakan ke 13 DES.

## 20261216.1 — 15 DES hanya Pedoman Kehidupan; 16 DES seluruh sisa tugas
- 15 DES (DAY 4) hanya menampilkan BAGIAN 4 PEDOMAN KEHIDUPAN (3 tugas). BAGIAN 5–7 (Identitas dan Branding, Bereskan Kamar, Pembersihan Studio; 172 tugas) mulai tampil 16 DES (DAY 5), bersama Pedoman yang belum selesai.
- Mekanisme: `QFROM` + `qFrom()` = hari pertama tiap BAGIAN antrean boleh tampil (default DAY 4). Dipakai `computeSched`, `doneDayOf` (batas bawah hari untuk tugas yang sudah dicentang) dan pengecekan klik di `onItem`.
- Perpindahan otomatis, riwayat tanggal centang, rantai kunci BAGIAN, BAGIAN 1–3 bertanggal tetap, dan batas akhir DAY 9 (20 DES) tidak berubah. Tugas yang dicentang sebelum 16 DES pada BAGIAN 5–7 (data build lama) tidak hilang: tercatat di 16 DES, tampil tercentang.
- Sebelum harinya, tugas 16 DES tampil dengan keterangan "TERBUKA 16 DES" tetapi tidak bisa dicentang.
- `selfCheck()` disesuaikan (awal tampil per BAGIAN; 15 DES hanya `s7`).
- Berkas diubah: `48-tugas-awal.js`; nomor build di `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`; `README.md`, `CHANGELOG.md`, `TESTING.md`.

## 20261215.1 — Perpindahan tugas otomatis mulai 15 DES
- Jadwal tetap: 12 DES = BAGIAN 1 (Penyempurnaan), 13 DES = BAGIAN 2 (Pemanasan), 14 DES = BAGIAN 3 (Pembaruan Diri). Tidak digabung dan tidak dipindah.
- Mulai 15 DES: seluruh sisa tugas (BAGIAN 4–7, 175 tugas) tampil di hari berjalan. Tugas yang belum dicentang saat hari berakhir otomatis pindah ke hari berikutnya dan hilang dari tanggal sebelumnya; yang sudah dicentang tetap di tanggal selesainya sebagai riwayat. Berlaku sampai 20 DES; sisa setelah itu tetap tampil di DAY 9.
- Tanggal tugas diturunkan dari data centang (tanpa kunci penyimpanan baru, tanpa menulis ulang centang). Rantai kunci BAGIAN dipertahankan.
- `MCFA_TUGAS_AWAL.selfCheck()` diperbarui: sebelumnya masih memakai angka jadwal lama sehingga melaporkan ratusan ketidakcocokan.
- Berkas diubah: `48-tugas-awal.js`; nomor build di `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`.

## 20261213.2 — Urutan BAGIAN baru
- Urutan: Diri, Pedoman, Identitas, Kamar, Studio; antrean mulai 14 DES; 13 DES hanya pemanasan.
- Blok PEMBUATAN KONTEN dan sinkron slot Content Book dinonaktifkan (data tersimpan utuh). Tambah 3 "BUAT KONTEN PER AKUN" per identitas/akun.

## 20261213.1 — Konten terpusat
- Semua akun tampil bersama; KONTEN n+1 terbuka sehari setelah KONTEN n semua akun selesai; akun mulai sehari setelah latar belakang dicentang.

## 20261213.1 — jadwal Tugas Awal
- 12 DES hanya BAGIAN 1 (Penyempurnaan). Pemanasan (kini 13 DES) dan antrean BAGIAN pindah ke 13 DES bersama konten hari itu. ID tugas tidak berubah.
- Kartu bahasa (Karier): 13 bahasa.

## 20261212.1 — Bagian 10: pengujian akhir
- Simulasi tanggal dan uji fungsional lulus (rincian di `TESTING.md`). Kode tidak berubah.

## 20261212.1 — Bagian 9: build, PWA, migrasi, dokumentasi
- Build dinaikkan ke `20261212.1` (`index.html`, `sw.js`, `assets.json`, `00-data-migration.js`). Komentar jadwal aktif di `48-tugas-awal.js` dan `09-tugas-awal.css` diperbarui.
- Migrasi: tidak ada langkah baru, tidak ada kunci diganti. README, TESTING, BELUM-SELESAI, DATABASE diperbarui.

## 20261212.1 — checkpoint Bagian 6 (nomor build belum dinaikkan; dikerjakan di Bagian 9)
- Studio/posting DAY 1 = 21 DES 2026: validasi `[POSTING]`, fallback teks, dan komentar diperbarui; kepala Studio menampilkan "UPLOAD FOTO PERTAMA" (DAY 1) dan fase pertumbuhan (mulai 1 JAN 2027).
- Catatan TERBIT sebelum 21 DES dikunci dari batal/hapus (menunggu keputusan pemilik); sinkron Content Book juga tidak mengubah item `done`.
- Diuji (Chromium headless, jam dipalsukan 13, 21, 22 DES 2026 dan 1 JAN 2027): 0 galat JS, `[POSTING]` OK. Belum diuji: HP Android, Firebase, dua perangkat.

## 20261212.1 — checkpoint Bagian 7
- Logika Kegiatan Sehari-hari, Workout, dan Running sudah mengikuti `MCFA_CORE`; hanya komentar lama yang diperbarui.
- Lulus (Chromium headless, jam dipalsukan): 13 DES centang ditolak; 20→21 DES tengah malam: HARI 1, Workout/Running 1, Studio 1, posting 1, Tugas Awal berakhir, Global Day 0; 20 NOV 2029: HARI 1.066, minggu 153 (2 hari); 58 tugas, 61.828 slot, 335/366/365; data 15 DES tetap tersimpan, tidak dihitung.
- Belum diuji: HP Android, Firebase, dua perangkat.

## 20261212.1 — checkpoint Bagian 8 (Barongsukma)
- Fase 1: 21 DES 2026 – 8 FEB 2027 (50 hari, Global Day 0–49), BB 57→70 KG, TB 172,5→173 CM. Fase 2–4 bertanggal tetap (Global Day 50–79, 80–254, 255–334). Milestone 1 tahun 21 DES 2027. Profil akun: DAY 0→334, 57→80 kg.
- Lulus (Chromium headless, jam dipalsukan 20 & 21 DES 2026, 8 & 9 FEB 2027, 21 DES 2027): validasi `[BARONGSUKMA]` OK, 0 galat JS. Belum diuji: HP Android.

## 20261212.1 — revisi permintaan pemilik: Global Day Barongsukma mulai dari 1
- Menggantikan hitungan mulai 0 (termasuk di Bagian 8 prompt master): 21 DES 2026 = Global Day 1. Fase 1 = 1–50, Fase 2 = 51–80, Fase 3 = 81–255, Fase 4 = 256–335; 21 DES 2027 = Global Day 366. Tanggal dan durasi tidak berubah. Profil: DAY 1→335.

## 20261211.4 (11 DES 2026)
- Pemeriksaan akhir: Produksi Konten tanggal 11 DES tidak lagi menampilkan antrean sepuluh akun lain; muncul mulai 12 DES.

## 20261211.3 (11 DES 2026)
- Content Book: nomor judul disusun ulang 001… per akun saat dimuat dan setelah hapus; isi tidak berubah. Judul arsip tetap memegang nomornya.

## 20261211.2 (11 DES 2026)
- Posting: DAY 1 (11 DES) hanya MC FATHUL ADZIM; sepuluh akun lain mulai DAY 2 (12 DES). Target, nama akun, dan hitungan DAY tetap.
- BELUM: penomoran judul.

## 20261211.1 (11 DES 2026)
- Tugas Awal: semua bagian tertutup saat dibuka; tidak ada buka otomatis.
- Urutan: 1 Penyempurnaan, 2 Pemanasan, 3 Kamar, 4 Studio, 5 Pembaruan Diri, 6 Identitas & Branding, 7 Pedoman. Kunci mengikuti urutan baru. ID dan centang tetap.
- BELUM: penomoran judul, jadwal posting DAY 1.

## 20261210.1 (dokumentasi) — TAHAP 9–10 — Pemeriksaan akhir & penyelarasan dokumentasi (KODE TIDAK BERUBAH)
- Diperiksa dari kode + Chromium (Playwright headless; jam dipalsukan 10 DES 14:00, 11 DES 09:00, 12 DES 10:00, dan 5 JAN 2027; Firebase dan font Google tidak terjangkau karena sandbox tanpa internet). Hasil rinci ada di `TESTING.md`; yang belum teruji ada di `BELUM-SELESAI.md`.
- Ditemukan dan diperbaiki (dokumentasi saja): `README.md` baris tabel tanggal TUGAS AWAL masih memuat jadwal lama (total 202 tugas, DAY 2 hanya MENANGIS, DAY 3 ISTIRAHAT DAN BERMAIN, antrean BAGIAN mulai DAY 8, pemanasan DAY 8–10) dan satu kalimat di bagian "Halaman Aktivitas" menyebut PENYEMPURNAAN + pemanasan di DAY 8–10; keduanya bertentangan dengan kode build ini (198 tugas, DAY 1–9 = 2 tugas, DAY 10 = semua tugas lain; `HIST_LAST = 9`, `QSTART = 10`, `WU_FIRST = 10`, `tugasAwalKontenStart = 2026-12-10`). Kedua teks disamakan dengan kode. Ringkasan build di baris 4 diberi catatan.
- Tidak ada kode, data, tanggal resmi, kunci penyimpanan, atau berkas yang diubah/ditambah/dihapus; nomor build tetap `20261210.1` (`index.html`, `sw.js`, `assets.json`, `00-data-migration.js` tidak disentuh), sehingga cache Service Worker perangkat tidak perlu diperbarui.
- Tidak dikerjakan (menunggu keputusan pemilik): tukar urutan Bagian 1 dan Bagian 2 Tugas Awal.

## 20261210.1 — PEMBARUAN TUGAS AWAL — DAY 1–9 disamakan, semua tugas lain di DAY 10
- Diperiksa dari kode + Chromium (Playwright headless, 390×844, jam dipalsukan 9, 10, 11 DES 2026; penyimpanan diisi centang lama pengguna): `48-tugas-awal.js`, `04-core-timeline.js`.
- Diubah (Tugas Awal MC Fathul Adzim saja): (1) DAY 1–9 (1–9 DES) kini sama persis — hanya 2 tugas per hari: PEMBUATAN / PENGEMBANGAN M.C.F.A PROJECT + PEMBUATAN / PENGEMBANGAN APLIKASI BARONGSUKMA (`HIST_LAST` 8 → 9); DAY 8–9 memakai ID lama `d8/d9.p01` + `d8/d9.b01` sehingga centang lama tetap menempel; riwayat DAY 8–9 otomatis selesai setelah tanggalnya lewat (aturan yang sama dengan DAY 1–7). (2) DAY 10 (10 DES) memuat SEMUA tugas lain: antrean BAGIAN (`QSTART` 9 → 10, 146 tugas), PENYEMPURNAAN (`d10.p01`, `d10.b01`), pemanasan Running + Workout DAY 10 (`WU_FIRST` 9 → 10), dan PEMBUATAN KONTEN (`MCFA_CORE.tugasAwalKontenStart` 9 → 10 DES 2026). (3) Penghitung pemanasan di panel hari kini hanya tampil di DAY 10.
- Arsip (tidak dihapus, hanya tidak tampil/dihitung): Workout + Running pemanasan DAY 8–9 (`d8.a01`, `d8.a02`, `d9.a01`, `d9.a02`). Centang yang sudah tersimpan tetap ada di `mcfa_task_awal_day1_v1` (ikut backup/impor/cloud).
- Total tugas 202 → 198 (168 harian + 30 slot konten awal). 4 tugas pemanasan DAY 8–9 keluar dari hitungan karena DAY 1–9 hanya boleh 2 tugas; tidak ada tugas lain yang hilang atau ganda (perbandingan daftar ID build lama vs baru: selisih hanya keempat ID itu).
- Sebelum → sesudah (data uji: DAY 8 sudah 4/4 dengan Workout/Running, 2 tugas BAGIAN dicentang 9 DES): SEBELUM DAY 8 = 4 tugas, DAY 9 = 150 tugas, konten mulai 9 DES, total 202; SESUDAH DAY 8 = 2/2, DAY 9 = 2/2 (riwayat), DAY 10 = 150 tugas (+2 centang lama yang dijepit ke DAY 10), konten mulai 10 DES, total 198, 4 ID arsip dan waktu centang lama tidak berubah.
- Lulus: `MCFA_TUGAS_AWAL.selfCheck()` kosong pada jam 9 DES malam, 10 DES, 11 DES; 0 galat JS; centang tugas DAY 10 tersimpan dan bertahan setelah muat ulang; blok PEMBUATAN KONTEN tersembunyi pada 9 DES dan tampil pada 10 DES.
- TIDAK diubah: urutan Bagian 1–2 (menunggu konfirmasi), desain, rantai penguncian BAGIAN, Kegiatan Sehari-hari, Workout/Running resmi 11 DES, Studio, Karier, Keuangan, Kehidupan, kunci penyimpanan.
- Belum diuji: HP Android sungguhan, tampilan visual (hanya logika dan DOM), Firebase/cloud, pembaruan Service Worker .18 → 10 DES .1 di perangkat lama.
- Build dinaikkan ke 20261210.1 (`index.html`, `sw.js`, `assets.json`, `00-data-migration.js`).

## 20261209.18 — MASTER AUDIT TAHAP 9 — Integrasi antarhalaman
- Diperiksa dari kode + Chromium (Playwright headless, 390×844, jam dipalsukan 12 DES 2026 untuk alur setelah DAY 1 posting dan jam asli 9 DES untuk alur sebelumnya; Firebase tidak terjangkau): 10 hubungan — (1) Aktivitas ↔ Studio, (2) Content Book ↔ Produksi Konten, (3) Produksi ↔ Konten Terbit, (4) Konten Terbit ↔ Statistik Akun, (5) Statistik Akun ↔ Karier, (6) Kehidupan ↔ Keuangan, (7) Kalender ↔ Checklist, (8) Checklist ↔ Progres, (9) Tahap ↔ Fase, (10) Timeline ↔ semua halaman. Kode yang dibaca: `MCFA_STUDIO` (satu-satunya sumber angka akun), `50-content-sync.js`, `49-content-book.js`, `_toggleKonten`/`_pubUnique`/`_postInfo`, `47-career-achievements.js`, `31-studio-account-hub.js`, `21-finance-ledger.js`, `toggleGoal`/`_mcfaGoalLedger`, `10-activity-daily-calendar.js`, `24-activity-stage.js`.
- Diperbaiki (1): kategori akun (Persona/Solo/Kolaborasi, `mcfa_akun_hub_v1`) hanya dimuat SEKALI ke memori hub (`st` di `31-studio-account-hub.js`). Bila tab/jendela lain memindah kategori akun, tab ini terus memakai kategori lama, sehingga target, agregat Studio/Karier, dan Sistem Posting berbeda antar-tab sampai dimuat ulang (angka yang sama dihitung berbeda — melanggar aturan Tahap 9). Perbaikan: pendengar `storage` pada kunci itu (atau penghapusan massal) memuat ulang `st`, menggambar ulang hub, dan mengirim `mcfa:data`. Tulisan tab sendiri tidak memicu event di tab itu, jadi tidak ada putaran. Hanya `31-studio-account-hub.js` yang berubah (selain nomor build).
- Sebelum → sesudah (dua tab; A memindah MC FATHUL ADZIM Persona → Solo): SEBELUM tab A = solo, followers 1.000 sedangkan tab B tetap persona, 200; SESUDAH kedua tab solo, 1.000 / 3 akun, kartu Studio, Karier ("/ 3 akun capai target"), dan Hub di tab B ikut tanpa muat ulang; 10 perubahan beruntun tanpa galat; dikembalikan lewat UI dari tab B → kedua tab kembali persona, 200 / 2 akun; angka followers akun itu (800) tidak berubah.
- Lulus tanpa perubahan kode: Content Book → Produksi (3 naskah siap = 3 item, sinkron 5× tidak ganda, siap upload dimatikan/dinyalakan tidak ganda, ubah judul menjaga identitas, pindah akun memindahkan item, draf tidak masuk Produksi, jadwal tidak sebelum 11 DES); Produksi → Terbit (centang, batal, ketuk cepat 6×, klik DOM nyata di Aktivitas); Terbit → Statistik (Studio = Sistem Posting = modal akun = Hub; dua item terbit dengan cbId sama dihitung 1×; hapus judul CB tidak menghapus konten terbit; hapus konten terbit menurunkan statistik dan tidak muncul lagi sebagai terbit); sebelum 11 DES tidak bisa ditandai terbit; Statistik → Karier → Riwayat (tercapai 1×, koreksi turun = peristiwa `dikoreksi`, tercapai lama tetap, 3× evaluasi & muat ulang tidak menambah peristiwa, followers tidak tercampur subscribers); Kehidupan → Keuangan (1 transaksi tertaut per target, batal menghapusnya, ketuk cepat genap/ganjil, muat ulang, saldo = pemasukan − pengeluaran = tampilan, `selfCheck` buku ok); Kalender → Checklist → Progres (kunci `ba_` per hari, 11 DES tidak ikut 12 DES, 10 DES ditolak, ketuk cepat 7×, jumlah keseluruhan = centang tersimpan, Tahap 1 = keseluruhan, persen harian = selesai ÷ 58); dua tab (produksi, terbit bersamaan, subs, Hub); Tahap ↔ Fase (fase hidup, Tahap, program Barongsukma bersambung tanpa celah/tumpang tindih; 365+366+365 = 1.096; rincian Tahap sama di lima halaman); pemindaian tanggal bertahun di seluruh halaman: hanya tanggal resmi, tidak ada tanggal lama.
- Temuan TIDAK diubah (keputusan pemilik; sebagian sudah tercatat di tahap lalu): (a) Pusat Akun menampilkan FOLLOWERS/SUBS/KONTEN seluruh 11 akun, kartu Studio hanya akun bertarget — label sama, angka berbeda (dikonfirmasi ulang: 2.089 vs 555 pada data uji); (b) Kegiatan Sehari-hari mengizinkan centang pada tanggal MENDATANG dan ikut terhitung di progres (dikonfirmasi: centang 15 DES saat jam 12 DES tersimpan); (c) kartu Karier "Rata-rata … per akun" dibulatkan ke ribuan (rata-rata 277 tampil "0 RB", 849 tampil "1 RB") — angkanya benar, tampilannya kasar; (d) item Tahap 3–5 (b)–(d) dari tahap sebelumnya tetap berlaku.
- Belum diuji: HP Android sungguhan, Firebase/Firestore sungguhan, dua perangkat nyata, pembaruan Service Worker .17 → .18 di perangkat lama (alur pembaruan hanya diuji di Tahap 8), ukuran 360/412/1280 untuk tampilan ini.
- Build dinaikkan ke 20261209.18 (`index.html`, `sw.js`, `assets.json`, `00-data-migration.js`); precache 56 berkas ada dan seragam.

## 20261209.17 — MASTER AUDIT TAHAP 8 — Bug, crash, dan performa
- Diperiksa dari kode + Chromium (Playwright headless; 360×800, 390×844, 412×915, 1280×900): sintaks semua JS, ID ganda (0 dari 411), berkas dirujuk/precache/`assets.json`, keseimbangan CSS & `@keyframes`, nama fungsi di atribut `on*` (50, semua terdefinisi), `getElementById` literal (126, semua ada), muat awal, overflow tiap halaman, perpindahan halaman 150×, tombol Back, modal akun 60×, Content Book 20×, modal usia + panel akun 15×, navigasi kalender 400 langkah, Service Worker, mode offline, jeda saat tab tersembunyi, alur pembaruan .16 → .17.
- Diperbaiki (2), hanya `03-components.css`: (1) panel "Akun & Backup Cloud" (`.mcfa-acc-panel`, z-index 9600) tertutup layar intro (9990) bila dibuka lewat ⚙️ sebelum masuk aplikasi → dinaikkan ke 9996 (di atas intro & pengaturan 9995; di bawah konfeti 9997, toast 9999, splash 99999). (2) tombol "Tutup", "Ekspor JSON", "Impor JSON" di panel itu (`.mcfa-lb-*`) tidak punya CSS sama sekali dan tampil sebagai tombol bawaan browser → diberi gaya yang memakai variabel warna tombol akun yang ada.
- Sebelum → sesudah: panel `open` tetapi tidak terlihat di tangkapan layar → terlihat di keempat ukuran layar, Back menutupnya, `MCFA_NAV.top()` kembali `null`.
- Lulus tanpa perubahan kode: 0 galat JS di 4 ukuran; tanpa scroll horizontal; `mcfaSelfCheck()` kosong; 150 pindah tab → selalu 1 halaman aktif + tombol cocok, Δ listener/node/timer = 0; modal tertutup & kunci scroll pulih; node dan memori datar setelah putaran pertama (pembuatan malas); Service Worker aktif (cache 82 berkas), reload offline memuat dari cache dan data lokal utuh; pembaruan .16 → .17: cache lama terhapus, skrip .17 termuat, 1 reload otomatis (tanpa loop), data lama utuh.
- Pengamatan TIDAK diubah: di Chromium tanpa GPU + CPU 4× lebih lambat, beban saat diam hampir seluruhnya dari animasi (Kehidupan: ±270 ms tanpa animasi vs ±7.100 ms per 8 dtk dengan animasi). Belum mewakili Android ber-GPU; animasi tidak dihapus (aturan proyek) → perlu uji perangkat nyata.
- Temuan Tahap 7 (b), (c), (d) tidak disentuh (keputusan pemilik / di luar lingkup).
- Belum diuji: HP Android, Firebase/Firestore sungguhan, dua perangkat nyata, penyimpanan penuh di perangkat sungguhan, kinerja animasi di GPU nyata.
- Build dinaikkan ke 20261209.17 (`index.html`, `sw.js`, `assets.json`, `00-data-migration.js`).

## 20261209.16 — MASTER AUDIT TAHAP 7 — Penyimpanan & keamanan data
- Diperiksa dari kode + Chromium (390×844; Firebase dipalsukan dengan SDK tiruan karena jaringan dinonaktifkan): `00-data-migration.js`, `30-local-backup-json.js`, `19-cloud-account-sync.js`, `sw.js`, semua titik `localStorage.setItem/removeItem` (tidak ada `localStorage.clear()`), checklist harian, Tugas Awal, buku Keuangan, karantina, ekspor/impor, pulihkan cloud, mode offline.
- Diperbaiki (1): hitungan percobaan migrasi yang gagal terbawa selamanya. Penyebab: `attempts` dibaca dari `mcfa_data_version_v1` tanpa melihat build, dan terus bertambah walau sudah melewati batas 3. Akibatnya setelah 3 kali gagal, build BARU yang sudah memperbaiki penyebabnya tetap tidak pernah memigrasi data (data tidak rusak, tetapi tertahan di bentuk lama), dan catatan menulis "dihentikan setelah 4/5 percobaan" padahal batasnya 3. Perbaikan: hitungan di-reset bila build berbeda, dan dibatasi maksimal 3. Teks komentar "tidak ada penulisan sama sekali" dikoreksi (penanda versi tetap ditulis tiap muat). Hanya `00-data-migration.js` yang berubah (selain nomor build).
- Sebelum → sesudah (uji K): build lama gagal 5× lalu build baru → SEBELUM: `followers` tetap teks "500", migrasi tidak jalan, catatan "dihentikan setelah 5 percobaan"; SESUDAH: `followers` = 500 (angka), riwayat 2 butir utuh, `lastOk` true, penghitung berhenti di 3.
- Diuji lulus tanpa perubahan kode: migrasi idempoten, karantina (JSON rusak & bentuk salah, asli tidak diubah, tidak ganda), PURGE program lama, `ba_*` mulai DAY 1 utuh, data bertanda versi lebih baru → migrasi diblokir, langkah migrasi yang merusak → validasi menolak & mengembalikan, salinan pengaman gagal (penyimpanan penuh) → migrasi dibatalkan, `restoreSnapshot()`; ekspor JSON (tanpa kunci lokal-saja/PURGE, nilai identik), impor (pulih persis, salinan pengaman tidak bersarang, 6 jenis file buruk ditolak, gagal tulis di tengah → semua dikembalikan); cloud (payload tanpa kunci lokal/PURGE & tanpa password, debounce 4 dtk, 20 tulisan beruntun = 1 tulisan cloud, tidak menimpa cloud yang lebih baru, pulihkan + salinan pengaman, skema lebih baru/JSON rusak ditolak, payload >950 KB dibatalkan, jaringan gagal, kuota penuh saat pulihkan); checklist harian (dua tab, ketuk cepat 7×, gagal simpan → layar tidak berubah, pindah tanggal, sebelum 11 DES ditolak, data hari rusak → karantina); Tugas Awal dua tab + muat ulang; buku Keuangan dua tab + klik ganda; Service Worker (82 berkas precache ada, offline memuat dari cache, data lokal utuh); nomor build seragam.
- Temuan TIDAK diubah (di luar Tahap 7 atau keputusan pemilik): (a) panel "Akun & Backup Cloud" (z-index 9600) tampil DI BAWAH layar intro (9990): dibuka lewat ⚙️ saat layar intro masih tampil, panelnya tak terlihat — setelah masuk aplikasi berfungsi normal → dibawa ke Tahap 8; (b) saat data bertanda versi lebih baru, pembersihan program lama (PURGE, keputusan pemilik) tetap berjalan walau pesan menulis "data tidak diubah"; (c) `baSave()` di `10-activity-daily-calendar.js` tidak dipanggil siapa pun (kode mati; bila kelak dipakai ia menulis seluruh hari dari tampilan, bukan satu kunci); (d) impor/pulihkan menimpa per kunci dan TIDAK menghapus kunci yang hanya ada di HP (hasil bisa campuran).
- Belum diuji: HP Android sungguhan, Firebase/Firestore sungguhan (termasuk Firestore Rules, yang tidak ada di repositori), pembaruan Service Worker di perangkat lama, dua perangkat nyata, penyimpanan penuh di perangkat sungguhan.
- Build dinaikkan ke 20261209.16 (`index.html`, `sw.js`, `assets.json`, `00-data-migration.js`).

## 20261209.15 — MASTER AUDIT TAHAP 5 (pemeriksaan ulang) — Karier
- Diperiksa ulang dari kode + Chromium (390×844): `47-career-achievements.js`, `32-career-growth-map.js`, `27-career-stage.js`, `MCFA_STUDIO.aggregate`, HTML halaman Karier. Catatan build .13 sudah memuat 3 perbaikan Tahap 5; ketiganya terbukti ada di kode dan berfungsi.
- Diperbaiki (1): daftar bawaan HTML kartu Platform 01 masih memuat "MC FATHUL ADZIM — 1 JT PENGIKUT" padahal akun Persona tanpa target dan kartu total di halaman yang sama menulis "2 akun followers". Penyebab: baris statis tertinggal saat aturan Persona-tanpa-target diterapkan. Baris dihapus; daftar runtime (`rebuildLists`, `27-career-stage.js`) tidak berubah dan tetap memunculkan akun bila kategorinya dipindah ke Solo.
- Diuji lulus: tercapai → dikoreksi → tercapai lagi (tanpa ganda, 5× evaluasi tidak menambah peristiwa), muat ulang, dua tab, konten (duplikat naskah dihitung sekali, tanggal sebelum DAY 1 tidak dihitung), Persona tidak masuk buku, `mcfa_career_ach_v1` JSON terpotong → disalin ke karantina, catatan tanpa `events` dipulihkan, gagal simpan lalu pulih otomatis, agregat Karier = Studio, tanpa scroll horizontal di 360/390/412/1280, `mcfaSelfCheck()` kosong, 0 galat JS.
- Keputusan pemilik (tidak diubah): (a) akun yang sudah tercapai lalu dipindah ke kategori tanpa target tetap terhitung "tercapai"; (b) "target hari ini" Konten di Peta Pertumbuhan = 700 × posisi hari di Tahap 1 (mulai 21 NOV), sedangkan "Target sampai hari ini" Sistem Posting = target/hari × hari sejak DAY 1 posting (11 DES) — dua definisi berbeda.
- Belum diuji: HP Android, Firebase/cloud, Service Worker di perangkat lama, tampilan visual 360/412 (hanya cek overflow), 700 konten sungguhan.
- Build dinaikkan ke 20261209.15 (`index.html`, `sw.js`, `assets.json`, `00-data-migration.js`).

## 20261209.14 — MASTER AUDIT TAHAP 6 — Keuangan
- Diperbaiki: `fin_ledger_v1` rusak (JSON terpotong / tanpa daftar `tx`) langsung diganti buku kosong tanpa salinan → kini disalin ke `mcfa_quarantine_v1` dulu (`commit` di `21-finance-ledger.js`).
- Diuji (Chromium 390×844): saldo = pemasukan − pengeluaran, jumlah transaksi, dobel-ketuk ditolak, tanggal sebelum 1 JAN 2026 ditolak, hapus permanen, dua tab, muat ulang, teks HTML bawaan = angka runtime, target 400/900/1.400 jt.
- Keputusan pemilik (tidak diubah): transaksi bertanggal sebelum 1 JAN 2026 (hanya dari impor) tampil sebagai arsip di buku, tetapi ikut Total Pemasukan, progres milestone, dan "Transaksi Aktif"; milestone terakhir 1.271.803.816 vs total Kehidupan 1.275.000.000.
- Belum diuji: HP Android, Firebase, 360/412/1280, ubah/edit transaksi lewat UI untuk semua kategori.

## 20261209.13 — MASTER AUDIT TAHAP 5 — Karier
- Diperbaiki: (1) `mcfa_career_ach_v1` rusak ditimpa tanpa salinan → dikarantina dulu; (2) catatan tanpa `events` menghentikan pencatatan → dipulihkan per catatan; (3) teks bawaan HTML total audiens "15 Juta+ / 3 akun" → "14 Juta / 2 akun".
- Diuji (Chromium 390×844): tercapai/koreksi/tercapai lagi, tanpa ganda, dua tab, muat ulang, 700 konten (duplikat naskah dihitung sekali), gagal simpan lalu pulih, `mcfaSelfCheck()`.
- Keputusan pemilik: pencapaian akun yang dipindah ke kategori tanpa target tetap terhitung "tercapai" (belum diubah).
- Belum diuji: HP Android, Firebase, 360/412/1280.

## 20261209.12 — Ganti nama (permintaan pemilik)
- `g4_6`: Mobil Innova Reborn 2016 → Mobil Veloz Type Q 2022. Nominal Rp 240.000.000 dan ID tetap.

## 20261209.11 — Fase 5 Mobil Impian (permintaan pemilik)
- Dihapus: Motor Chopper (`g4_5`), Mobil Mercy W115 (`g4_3`). BMW E46 (`g4_2`) diganti Mobil Innova Reborn 2016 Rp 240.000.000 (ID baru `g4_6`). Urutan: Ertiga, SMV16, Innova. ID lama tidak dipakai ulang.
- Total Fase 5 tetap Rp 425.000.000; total keseluruhan tetap Rp 1.275.000.000; jumlah target 73 → 71.

## 20261209.10 — MASTER AUDIT TAHAP 4 — Kehidupan
- Diperbaiki: (1) `fathul_light_v1` / `mcfa_reno_v1` rusak ditimpa tanpa salinan → kini disalin ke `mcfa_quarantine_v1` dulu; (2) isi `null` pada `fathul_light_v1` membuat skrip utama crash → hanya objek yang diterima; (3) teks bawaan HTML total utang Rp 27.000.000 → Rp 26.803.816; (4) ringkasan Kehidupan tidak digambar ulang bila hanya persentase fase berubah.
- Diuji (Chromium 390×844): 73 target dicentang, muat ulang, ketuk 10×, gagal simpan, dua tab, total semua fase (1.275.000.000), 29 transaksi tertaut (1.245.000.000), centang renovasi, data rusak, `mcfaSelfCheck()`.
- Belum diuji: HP Android, Firebase, tambah/hapus/biaya item renovasi, ekspor/impor, ukuran 360/412/1280.
- Keputusan pemilik (tidak diubah): utang tidak otomatis tercatat di Keuangan; milestone terakhir Keuangan 1.271.803.816 vs total Kehidupan 1.275.000.000.

## 20261209.9 — 9 DES 2026 · MASTER AUDIT TAHAP 3 — Audit M.C.F.A Studio & Content Book
- **Temuan & perbaikan (3 penghitung konten terbit disatukan; kunci penyimpanan, bentuk data, ID, dan tanggal resmi tidak diubah):**
  1. `12-app-core-intro-canvas.js` (`MCFA_STUDIO.konten`) dan `47-career-achievements.js` (`kontenTime`): jendela hitung Tahap 1 dimulai 21 NOV 2026 (awal Tahap), sedangkan Sistem Posting (`_postInfo`) memulai dari DAY 1 posting 11 DES 2026 dan memasukkan konten lebih awal ke "sebelum DAY 1, tidak dihitung ke target". Dua angka untuk hal yang sama. Bukti sebelum (data uji 10 konten, satu bertanggal 5/12/2026): Studio Tahap 1 = **3**, Posting tidak menghitung tanggal itu. Sesudah: Studio Tahap 1 = **2** (jendela = max(awal Tahap, `contentStart`)). Data konten tidak diubah/dihapus; hanya cara menghitung.
  2. Penyebab sama pada tiga tempat (`MCFA_STUDIO.konten`, `_postInfo`, `kontenTime`) — aturan identitas konten terbit berbeda-beda: Studio memakai ID item, Posting tidak membuang duplikat sama sekali. Dua item terbit dengan `cbId` (naskah) yang sama tetap disimpan oleh sinkron (aturan: konten terbit tidak pernah dihapus) tetapi **terhitung dua kali**. Bukti sebelum (satu naskah, dua item terbit): Studio = **2**, Posting = **2**. Sesudah: **1** dan **1**. Fungsi baru `_pubKey`/`_pubUnique` (identitas = `cbId` bila ada, jika tidak ID item) dipakai ketiganya; kartu akun "Terbit" dan batang progres di `_renderKonten` juga memakai hitungan unik (baris tetap ditampilkan dua-duanya agar bisa dibatalkan pemilik).
- **Diperiksa dan lulus tanpa perubahan (Chromium headless, Asia/Jakarta, jam dipalsukan 11 DES 2026):** 11 akun (kategori, jenis metrik, target per tahap: konten 4.200 = 6 akun SOLO × 700; followers 1.000.000 = 2 akun × 500.000; subscribers 6.000.000 = 6 akun × 1.000.000); 10 akun Content Book ↔ 10 akun konten (pemetaan acc1–acc10, urutan tampil acc10 sebelum acc9 disengaja); tambah judul → Siap upload → tepat 1 item `siap` bertaut `cbId`; Siap upload dinyalakan/dimatikan 5× cepat tanpa duplikat; centang Produksi → `upload` + `doneDate` 11/12/2026 + `uploadKey`; dobel-ketuk ditahan penjaga `_prodBusy`; batal terbit → terbit ulang (riwayat siap→upload→siap→upload utuh); ganti judul (cbId tetap, item ikut); hapus judul antre (hanya item antre hilang); hapus judul yang sudah terbit (konten terbit tetap); arsip/keluar arsip (item kembali belum/siap, tetap 1); duplikat judul tidak membuat item produksi; sinkron berulang idempoten; dua tab (sinkron bersamaan, terbit di tab 2 terlihat di tab 1, hapus judul di tab 1 tidak menghidupkan item di tab 2); gagal simpan saat sinkron (satu tab: data tidak berubah, pesan tampil, pulih setelah penyimpanan normal); input audiens (1,5 / 12.34 / abc / -5 / 1e3 ditolak; 1.234 / 1,234 / 1 234 / 0 diterima); followers pada akun subscribers dan target pada akun Persona ditolak; simpan nilai sama tidak menambah riwayat; muat ulang (status terbit, judul, subscribers, riwayat tetap); modal 11 akun menampilkan kolom metrik sesuai jenis akun dan nilainya sama dengan sumber; batas Tahap konten (20 NOV 2027 → Tahap 1, 21 NOV 2027 → Tahap 2, dst.; tanggal kosong/rusak tidak dihitung).
- **Keputusan pemilik diperlukan (TIDAK diubah):** (a) Pusat Akun menampilkan FOLLOWERS/SUBS/KONTEN = jumlah SEMUA 11 akun (data uji: 22.445 / 3.220), sedangkan kartu Studio & Karier = hanya akun bertarget (13.045 / 3.170) — keduanya tidak mencampur followers dengan subscribers, tetapi label sama dengan angka berbeda; (b) Sistem Posting menghitung konten bertanggal 21 NOV 2029 ke atas (FASE SEMPURNA) sebagai "terposting sejak DAY 1", sementara tidak ada Tahap yang memuatnya; (c) membatalkan terbit pada naskah yang judulnya sudah dihapus melepas item dari daftar bersama riwayatnya (perilaku sinkron saat ini); (d) toast "Dikeluarkan dari Produksi Konten" tampil saat Siap upload dimatikan pada naskah yang sudah terbit, padahal konten terbit tetap tercatat (hanya teks).
- **Koreksi dokumen:** README baris Barongsukma Fase 1 "57 → 70 KG" → "55 → 70 KG" (sesuai kode `BARONG_PROGRAM` dan CHANGELOG 20261209.6).
- **BELUM DIUJI:** HP Android sungguhan, Service Worker pada perangkat lama, Firebase/cloud, ukuran layar 360/412 (Tahap 8), tautan Tugas Awal ⇄ Content Book dengan data nyata (Tahap 9), halaman Karier dan riwayat pencapaian (Tahap 5).
- Nomor build 20261209.9: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261209.8 — 9 DES 2026 · MASTER AUDIT TAHAP 2 — Audit Aktivitas & sistem checklist
- **Temuan & perbaikan (2 titik; susunan tugas, ID, kunci penyimpanan, dan tanggal resmi tidak diubah):**
  1. `10-activity-daily-calendar.js` (`_baDoneBetween`) dan `24-activity-stage.js` (`doneByStage`): `try/catch` ada di LUAR perulangan atas kunci `ba_…`, sehingga SATU catatan hari yang rusak (JSON tidak valid) menghentikan seluruh penjumlahan. Bukti sebelum perbaikan (9 centang valid + 1 hari rusak): halaman Aktivitas menampilkan **0 dari 62.408** dan mingguan 0 dari 406, sedangkan dashboard Tahap menampilkan 9 — hasil bergantung urutan kunci di penyimpanan, dan dua tampilan tidak lagi memakai satu hasil yang sama. Kini tiap hari diperiksa sendiri; catatan rusak dilewati (tidak dihapus/ditimpa). Sesudah: 9 di kedua tempat.
  2. `10-activity-daily-calendar.js` (`baSaveOne`): bila catatan hari rusak lalu pengguna mencentang, isi aslinya langsung ditimpa tanpa jejak (Tugas Awal sudah memakai karantina; Kegiatan Sehari-hari belum). Kini isi asli disalin dulu ke karantina bersama `mcfa_quarantine_v1` (bentuk, batas ukuran, dan aturan duplikat sama dengan Tugas Awal/migrasi; tanpa kunci baru). Bila salinan gagal, catatan tidak ditimpa dan centang dibatalkan (layar tetap).
- **Diperiksa dan lulus tanpa perubahan (Chromium headless, Asia/Jakarta, jam dipalsukan):** Tugas Awal — total 202, jumlah hari + slot konten = total, centang tercatat dengan ID benar, hitungan/persen langsung, ketuk cepat 11×, muat ulang, pindah tanggal, batal centang tidak menyentuh ID lain, gagal simpan (layar tetap), offline, dua tab, pemanasan/PENYEMPURNAAN tanggal mendatang ditolak, pindah hari 8→9→10→11 DES (tidak ada tugas hilang/ganda, riwayat terkunci). Kegiatan Sehari-hari — 58 tugas ber-ID unik, ditolak sebelum 11 DES, centang tersimpan ke `ba_YYYY_M_D` yang benar, hitungan harian/hero/blok/mingguan/keseluruhan/dashboard Tahap sama, ketuk cepat, muat ulang, dua tab, offline, gagal simpan, reset hanya hari terlihat, pergantian hari 23:59→00:00 (centang masuk hari baru), batas HARI 1.076 (20 NOV 2029, minggu ke-154 = 5 hari), nomor hari 1–1.076 berurutan di 8 zona waktu termasuk DST.
- **Dugaan yang ternyata salah (tidak diubah):** "hari tersisa" Qhodo off-by-one — terbukti benar (1.076 pada 11 DES, 1.075 pada 12 DES, 1 pada 20 NOV 2029).
- **Keputusan pemilik diperlukan (TIDAK diubah):** Kegiatan Sehari-hari mengizinkan centang pada tanggal MENDATANG (mis. melihat 12 DES saat hari ini 11 DES) dan ikut terhitung di progres; Tugas Awal menolaknya untuk pemanasan/PENYEMPURNAAN. Aturan ini belum pernah diputuskan di dokumen.
- **BELUM DIUJI:** HP Android sungguhan, Service Worker pada perangkat lama, Firebase/cloud, Produksi Konten dengan data konten nyata (Tahap 3 & 9), ukuran layar 360/412 (Tahap 8).
- Nomor build 20261209.8: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261209.7 — 9 DES 2026 · MASTER AUDIT TAHAP 1 — Audit seluruh tanggal & timeline
- **Temuan & perbaikan (hanya 4 titik kecil; MCFA_CORE dan semua tanggal resmi tidak diubah):**
  1. `index.html` (baris kredit Manifesto, `data-mcfa-date="studioStart"`): teks bawaan HTML masih "21 NOVEMBER 2026" padahal `studioStart` = 11 DES 2026 → tampil salah sebelum JavaScript berjalan. Diganti "11 DESEMBER 2026".
  2. `45-kpc-profile.js`: teks cadangan tanggal Studio '21 NOVEMBER 2026' → '11 DESEMBER 2026' (hanya dipakai bila `formatDateUpper` tidak tersedia).
  3. `49-content-book.js`: nama berkas ekspor Content Book memakai tanggal UTC (`toISOString().slice(0,10)`) → salah satu hari pada pukul 00.00–06.59 WIB. Kini memakai `mcfaTodayIso()` (Asia/Jakarta).
  4. `30-local-backup-json.js`: tanggal pada dialog impor cadangan dan baris "dicek" memakai potongan tanggal UTC → kini `formatStampUpper` (Asia/Jakarta).
- Nomor build 20261209.7: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261209.2 — Enam fase M.C.F.A Studio
- Daftar lompat 01–06; tiap fase punya detail (identitas, deskripsi, fokus, filosofi) dan progres waktu.
- Catatan DAY 1 di Fase 05 disamakan dengan MCFA_CORE (Project 21 Nov, Studio 11 Des).

## 20261209.1 — Perbaikan Tugas Awal 8/9 DES
- DAY 8: hanya PENYEMPURNAAN M.C.F.A PROJECT, PENYEMPURNAAN APLIKASI BARONGSUKMA, WORKOUT, RUNNING → otomatis selesai & tercatat di riwayat/progres.
- DAY 9: seluruh tugas lanjutan (Pemanasan Running/Workout, PENYEMPURNAAN, BAGIAN 1–5, PEMBUATAN KONTEN semua akun) — `QSTART` 8 → 9, `WU_FIRST` 8 → 9, `tugasAwalKontenStart` 2026-12-08 → 2026-12-09.
- `selfCheck` diperbarui (DAY 8 tepat 4 tugas, konten mulai 9 DES). Satu sumber data tetap `mcfa_task_awal_day1_v1`; tidak ada ID/centang yang dihapus.

# Changelog

## 20261208.10 — 8 DES 2026 · Kehidupan: nominal Total Keinginan Pertama
- Permintaan pemilik: nominal **Rp 100.000.000** di kotak "Total Keinginan Pertama" dibuat lebih besar dan di tengah. `05-polish.css`, hanya `#panel1`: nominal `clamp(28px, 9.2vw, 40px)` (sebelumnya 19–20px), rata tengah, satu baris; teks "~$5.880 USD" ikut di tengah di bawahnya; judul tetap di atas rata kiri; rincian Pondasi · Reward · Pembulatan tidak diubah. Angka/hitungan tidak disentuh.
- Nomor build 20261208.10: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261208.9 — 8 DES 2026 · PROMPT 2 — PEMERIKSAAN ULANG: timeline usia & timeline Official History
- **Temuan:** modal "PERJALANAN USIA" (screenshot pemilik) belum menyebut Tahap, padahal usia 22/23/24 (21 NOV – 20 NOV) persis sama dengan Tahap 1/2/3. Baris "05 BIBIT BARU" di timeline Official History juga belum menyebut tiga tahap di dalamnya.
- **Perbaikan (`04-core-timeline.js`):** fungsi baru `mcfaAgeStage()` (diturunkan dari tanggal & `MCFA_TAHAP_INFO`). Modal usia 22/23/24 kini menampilkan baris "TAHAP n · NAMA · identitas" dan penanda "· TAHAP n" pada rentang tanggal di daftar usia; usia lain (≤21, 25) tidak diberi tahap. Baris 05 BIBIT BARU menampilkan 3 baris "TAHAP n · NAMA". `mcfaSelfCheck` ditambah pemetaan usia 21..25 → -,1,2,3,- (lulus).
- Tanggal, data tersimpan, dan halaman lain tidak diubah. Nomor build 20261208.9.

## 20261208.8 — 8 DES 2026 · PROMPT 2 — LANGKAH E: keputusan judul (pemilik: "yang pas aja")
- Heading Official History "Tiga Fase, Satu Pohon" → **"Tiga Tahap, Satu Pohon"**; label kecil di atasnya (sebelumnya "BIBIT DAN AKAR BARU", sama persis dengan nama Tahap 1) → **"M.C.F.A PROJECT · 2026–2029"** (tahun dari `MCFA_CORE`). Label bagian di Studio (`index.html`) "Bibit dan Akar Baru — Tiga Fase" → **"Tiga Tahap, Satu Pohon"**.
- **Dipertahankan:** "M.C.F.A PROJECT · BIBIT BARU" di Aktivitas dan "Timeline Proyek · FASE BIBIT BARU" di Studio = nama **Fase 05** perjalanan hidup (berlaku untuk seluruh 2026–2029), bukan nama Tahap 1.
- **Fokus utama** tetap hanya di Official History (halaman lain cukup nama, identitas, subfase) agar teks tetap minim.
- Nomor build 20261208.8: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261208.7 (lanjutan) — 8 DES 2026 · PROMPT 2 — LANGKAH F: pemeriksaan akhir (tanpa perubahan kode)
- 47 berkas JS lulus pemeriksaan sintaks; tidak ada istilah tahap lama tersisa (Foundation & Learning, Bibit Baru dan Akar yang Kuat, Akar kuat, BENIH/BATANG/BUNGA sebagai nama kartu, dst.); urutan muat skrip benar (04 → 23 → 24); 81 berkas pada pra-cache `sw.js` semuanya ada; tidak ada id ganda di `index.html`; nomor build seragam 20261208.7.
- Dibanding ZIP asli hanya berubah: `04-core-timeline.js`, `23-stage-system.js`, `24-activity-stage.js` (isi) serta `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README (hanya nomor build; diverifikasi 0 baris lain berbeda) dan dokumen CHANGELOG/BELUM-SELESAI. Data tersimpan, kunci penyimpanan, migrasi, dan tanggal resmi tidak disentuh.
- BELUM DIUJI: tampilan visual di browser/HP (sandbox tanpa browser), HP Android sungguhan, pembaruan Service Worker di perangkat lama, Firebase sungguhan.

## 20261208.7 — 8 DES 2026 · PROMPT 2 — LANGKAH D: pemeriksaan teks statis & tanggal
- **Pemeriksaan (tanpa perubahan isi):** `index.html` dan seluruh modul JS dipindai untuk tanggal batas tahap yang ditulis manual dan label "Tahap n". Hasil: semua tanggal batas (20/21 NOV 2027, 2028, 2029) konsisten dengan `MCFA_CORE`; tidak ada nama tahap yang bertentangan. `atlas_redesign.html` tidak berisi teks tahap (kata "bunga" hanya potongan dari "hubungan").
- **Satu perubahan istilah (`04-core-timeline.js`):** lencana pada kartu Official History "FASE 1/2/3" → **"TAHAP 1/2/3"** (aria-label "Ke tahap n"), agar sama dengan halaman lain dan tidak tertukar dengan Fase 01–06 perjalanan hidup di halaman yang sama.
- **Simulasi batas tahap (Node):** 20 NOV 2027 → Tahap 1; 21 NOV 2027 → Tahap 2; 29 FEB 2028 → Tahap 2; 20 NOV 2028 → Tahap 2; 21 NOV 2028 → Tahap 3; 20 NOV 2029 → Tahap 3. `mcfaSelfCheck()` kosong (lulus).
- Tidak diubah (menunggu keputusan pemilik): heading "Tiga Fase, Satu Pohon", judul "M.C.F.A PROJECT · BIBIT BARU" (Fase 05), label bagian "Bibit dan Akar Baru — Tiga Fase" di Studio.
- Nomor build 20261208.7: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261208.6 — 8 DES 2026 · PROMPT 2 — LANGKAH C: kotak rincian Tahap bersama (Studio, Kehidupan, Karier, Keuangan)
- `23-stage-system.js`: header kotak rincian Tahap (satu komponen untuk 5 halaman) kini "TAHAP n · NAMA RESMI" dan ditambah satu baris **identitas + subfase** dari `MCFA_TAHAP_INFO`. Baris tanggal/hari tidak berubah. Di Aktivitas header ini memang disembunyikan (CSS `.tj`), jadi tidak ada teks ganda dengan Langkah B.
- Modul 25–28, 31, 32, 34, 36–38 diperiksa: tidak ada nama tahap/fase tertulis sendiri, semuanya memakai kotak bersama ini. Teks "Fase 1–5" di Kehidupan adalah sistem fase Kehidupan (terpisah dari Tahap) dan tidak diubah.
- Nomor build 20261208.6: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261208.5 — 8 DES 2026 · PROMPT 2 — LANGKAH B: dashboard Aktivitas
- `24-activity-stage.js`: nama tahap kini dibaca dari `MCFA_TAHAP_INFO` (satu sumber). Kartu rincian Tahap 1/2/3 di Aktivitas menampilkan **nama resmi** (BIBIT DAN AKAR BARU · BATANG KOKOH DAN RANTING · DAUN DAN BUNGA), **identitas** (menggantikan keterangan lama "Menanam dan menguatkan akar" dst.), dan baris baru **Subfase**. Tanggal, hari, tugas, progres, dan tombol TAHAP 1/2/3 tidak diubah.
- Tidak diubah: judul "M.C.F.A PROJECT · BIBIT BARU" (nama Fase 05, menunggu keputusan pemilik), halaman lain, data tersimpan.
- Nomor build 20261208.5: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261208.4 — 8 DES 2026 · PROMPT 2 (PENYERAGAMAN TAHAP & FASE) — LANGKAH A: sumber tunggal + Official History
- **Sumber tunggal baru `MCFA_TAHAP_INFO`** (`04-core-timeline.js`, juga `window.MCFA_TAHAP_INFO`): nama resmi, judul, nama pendek, identitas, 6 fokus utama, dan 3 subfase untuk Tahap 1/2/3. **Tanggal tidak ditulis di sini** (tetap dari `MCFA_STAGES`/`MCFA_CORE`; tidak ada tanggal yang diubah).
- Tahap 1 = BIBIT DAN AKAR BARU · Pondasi & Pembentukan Diri · Benih, Akar, Tunas. Tahap 2 = BATANG KOKOH DAN RANTING · Pertumbuhan & Pengembangan · Akar Kuat, Batang, Ranting. Tahap 3 = DAUN DAN BUNGA · Hasil & Perwujudan · Daun, Bunga, Hasil.
- **Kartu "Tiga Fase, Satu Pohon" (Official History)** kini membaca sumber tunggal: judul kartu diseragamkan (sebelumnya "Bibit Baru dan Akar yang Kuat" / "Batang yang Kokoh dan Ranting"), label atas memakai identitas (sebelumnya Foundation & Learning / Growth & Expansion / Results & Realization), subfase "Akar kuat" → "Akar Kuat", chip pendek Tahap 1 "BENIH" → "BIBIT" (agar tidak tertukar dengan subfase Benih), dan ditambah baris **FOKUS UTAMA**. Keterangan perkembangan (deskripsi, makna, kutipan) tidak diubah.
- `mcfaSelfCheck` ditambah pemeriksaan nama, identitas, 3 subfase + 6 fokus, dan kartu = sumber tunggal (lulus, hasil kosong).
- **Tidak disentuh:** halaman Aktivitas, Studio, Kehidupan, Karier, Keuangan, sakelar Tahap, data tersimpan, penyimpanan, tanggal resmi.
- **Nomor build** 20261208.4: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261208.3 — 8 DES 2026 · PEMBARUAN KEHIDUPAN (LANGKAH 1, lanjutan: genap Rp 100.000.000)
- **Total Keinginan Pertama kini tepat Rp 100.000.000**, berasal dari penjumlahan terhitung: Pondasi (utang) **Rp 26.803.816** + Reward **Rp 70.000.000** (jumlah 11 item `GRID1`) + **Pembulatan Rp 3.196.184**. Pembulatan = `KP_TARGET (100.000.000) − (Pondasi + Reward)`, dihitung ulang setiap aplikasi dimuat (`12-app-core-intro-canvas.js`: `KP_TARGET`, `KP_SUM`, `KP_PAD`, `KP_OVER`, `KP_TOTAL`) — bukan angka manual. Bila nanti utang/Reward berubah, pembulatan ikut menyesuaikan; bila jumlah item melebihi Rp 100.000.000, pembulatan = 0 dan kelebihannya tampil sebagai teks kecil "Kelebihan" (total = jumlah sebenarnya).
- **Pembulatan BUKAN item centang:** tidak masuk `ALL_GOALS`, hitungan target (x/29), persentase progres, "Terbayar", maupun Keuangan. Status centang, riwayat, dan data lain tidak tersentuh.
- **Tampilan:** kotak Total Keinginan Pertama menampilkan Rp 100.000.000 (~$5,880) + baris rincian kecil tiga kolom (Pondasi · Reward · Pembulatan) di bawah garis tipis; nominal tidak terpecah di HP (`05-polish.css`, hanya `#panel1`). Teks cadangan di `index.html` disamakan.
- **Grand total** (hutang + semua fase + pembulatan) = **Rp 1.275.000.000** (~$75,000); sebelumnya Rp 1.271.803.816. Total Reward di tab/judul tetap Rp 70.000.000; Fase 3/4/5 tidak berubah (300 / 450 / 425 jt).
- **Tidak disentuh:** sistem Tahap/Fase (`23-stage-system.js`, `TG`), kunci penyimpanan, sinkron cloud, migrasi data. Catatan: dengan pembulatan, total wishlist Tahap 1 = Rp 400.000.000 persis (sama dengan `TG[1]`).
- **Nomor build** 20261208.3: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261208.2 — 8 DES 2026 · PEMBARUAN KEHIDUPAN (LANGKAH 1: Keinginan Pertama)
- **Data (`GRID1` / `GRID2` di `12-app-core-intro-canvas.js`, satu sumber):** Tablet untuk Ayla Rp 2.500.000 · TV untuk Nenek dihapus dari daftar · HP Samsung A07 jadi **3 unit, total Rp 4.000.000** (id `g1_5b`) · iPhone 13 → **Tecno Camon 50 Pro** Rp 5.000.000 (id `g1_7`) · Smartwatch → **PS3** Rp 3.000.000 (id `g1_8`) · Renovasi Rumah Sendiri Rp 7.000.000 (id `g1_12`) · **Motor (Buat Diri Sendiri)** dipindah ke posisi paling bawah, setelah Renovasi Rumah Sendiri. Keinginan lain tidak diubah.
- **Detail renovasi / Kehidupan:** teks dan item "PC gaming" (ruang Studio) → **PS3**; "Rakit PC" Rp 8.000.000 (Keinginan Kedua, id `g2_1b`) → **Laptop Sendiri** (nominal tetap); Laptop Sheina tidak diubah.
- **Perhitungan:** teks nominal tiap kartu (`amt`) kini selalu diturunkan dari angka `val` saat dimuat, sehingga tidak ada angka tampilan manual yang bisa berbeda. Total Reward = penjumlahan item = **Rp 70.000.000** (sama seperti sebelum perubahan: kenaikan dan penurunan saling meniadakan). Total Keinginan Pertama = Pondasi (utang, Rp 26.803.816) + Reward = **Rp 96.803.816** — BELUM Rp 100.000.000 (selisih Rp 3.196.184; lihat `BELUM-SELESAI.md`).
- **Keuangan:** saat aplikasi dibuka, transaksi tertaut sebuah target yang SUDAH tercentang ikut diperbarui bila nominal/namanya berubah (hanya memperbarui yang sudah ada; tidak menambah/menghapus, centang tidak diubah).
- **Centang:** semua ID dipertahankan, status centang tetap menempel. Centang lama `g1_5` (TV) tidak dihapus dari penyimpanan, hanya tidak tampil.
- **Teks tetap:** cadangan total di `index.html` (96.803.816 / ~$5,695) disamakan dengan hasil hitung.
- **Nomor build** 20261208.2: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261208.1 — 8 DES 2026 · PEMBARUAN JADWAL TUGAS AWAL (LANGKAH 1 dari pembaruan & penyempurnaan)
- **DAY 1–7 (1–7 DES):** tiap hari HANYA 2 tugas — **PEMBUATAN / PENGEMBANGAN M.C.F.A PROJECT** dan **PEMBUATAN / PENGEMBANGAN APLIKASI BARONGSUKMA** (tanpa Workout/Running/BAGIAN/konten/PENYEMPURNAAN). Seluruh tugasnya otomatis tercatat **SELESAI (100%)** dan **dikunci** sebagai riwayat setelah tanggalnya lewat (`markHistDone()`, hanya menambah centang yang belum ada; centang & waktu yang sudah ada tidak diubah). Tidak bisa diubah lagi progresnya.
- **ID dipertahankan:** DAY 1 `s1.a02` + `d1.b01`; DAY 2–5 `dN.p01` + `dN.b01`; DAY 6 `d6.p01` + `d6.b01` (ID lama PENYEMPURNAAN DAY 6); DAY 7 `d7.p01` + `d7.b01` (baru).
- **DAY 8–10 (8–10 DES):** PENYEMPURNAAN M.C.F.A PROJECT + PENYEMPURNAAN APLIKASI BARONGSUKMA (`dN.p01`/`dN.b01`, bertanggal tetap, tersedia setiap hari; tanggal mendatang belum bisa dicentang) + kartu pemanasan RUNNING dan WORKOUT + antrean BAGIAN 1–5 dengan seluruh isinya (MAKAN tetap di BAGIAN 4 PEDOMAN KEHIDUPAN). Antrean mulai DAY 8 (`QSTART` 6 → 8); tugas antrean yang sudah dicentang sebelum 8 DES dijepit ke DAY 8 sebagai riwayat.
- **PEMBUATAN KONTEN** aktif mulai **8 DES 2026** (`MCFA_CORE.tugasAwalKontenStart`, sebelumnya 7 DES); pemeriksaan di `04-core-timeline.js` ikut diperbarui.
- **ARSIP (tidak dihapus, hanya tidak tampil/dihitung):** Workout pemanasan DAY 1–5 (`s4.a01`, `d2.a02`, `d3.a01`, `d4.a01`, `d5.a01`) dan pemanasan DAY 6–7 (`d6.a01/a02`, `d7.a01/a02`). Centang tersimpan tetap utuh di `mcfa_task_awal_day1_v1`, ikut backup/impor/cloud.
- **Total tugas 202** (172 harian + 30 slot konten awal; sebelumnya 203). `selfCheck` diperbarui. Panel hitungan PEMANASAN tidak lagi tampil di DAY 1–7.
- **Tanpa perubahan** pada kunci penyimpanan, Content Book, Keuangan, Kehidupan, akun/branding, backup, dan sinkron cloud.
- **Nomor build** 20261208.1: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261207.2 — 7 DES 2026 · REVISI TUGAS AWAL (DAY 5 PENGEMBANGAN, DAY 6 PENYEMPURNAAN)
- **DAY 5 (5 DES):** nama tugas diganti menjadi **PENGEMBANGAN M.C.F.A PROJECT** dan **PENGEMBANGAN APLIKASI BARONGSUKMA** (ID `d5.p01`/`d5.b01` tidak berubah → centang tersimpan tetap menempel). WORKOUT PEMANASAN DAY 5 tidak berubah.
- **DAY 6 (6 DES):** kartu baru **PENYEMPURNAAN** dengan 2 tugas bertanggal tetap: **PENYEMPURNAAN M.C.F.A PROJECT** (`d6.p01`) dan **PENYEMPURNAAN APLIKASI BARONGSUKMA** (`d6.b01`), tampil di bawah kartu pemanasan DAY 6. Bukan antrean BAGIAN, tidak dibawa ke tanggal lain. ID baru, tidak ada data lama yang tersentuh.
- **Total tugas 203** (173 harian + 30 slot konten awal; sebelumnya 201). `selfCheck` diperbarui (nama DAY 5, DAY 6, jumlah, kunci centang tanggal mendatang).
- **Nomor build** 20261207.2: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261207.1 — 7 DES 2026 · PEMBARUAN TANGGAL UTAMA (audit sisa tanggal lama)
- **Tanggal resmi:** M.C.F.A PROJECT tetap **21 NOV 2026** (tidak diubah). M.C.F.A STUDIO, DAY 1 Upload Konten, BARONGSUKMA Fase 1, dan HARI 1 Kegiatan Sehari-hari = **11 DES 2026** (PROJECT DAY 21). Tugas Awal MC Fathul Adzim berakhir **10 DES 2026** (DAY 1–10, 201 tugas).
- **Sudah benar sebelum audit ini:** `MCFA_CORE` (`04-core-timeline.js`), `BARONG_PROGRAM` Fase 1 (`12-app-core-intro-canvas.js`), jadwal Tugas Awal (`48-tugas-awal.js`).
- **Diperbaiki pada audit ini:** pemeriksaan `_postValidate` yang masih menuntut `2026-12-21`/DAY 31/30 hari (kini 11 Des/DAY 21/20 hari); teks cadangan di `index.html` (Milestone 2, DAY 1 upload, hero Kegiatan Sehari-hari "PROJECT DAY 31" → "PROJECT DAY 21"); teks cadangan di `44-stats-info.js` dan `45-kpc-profile.js`; komentar di `10-activity-daily-calendar.js`, `24-activity-stage.js`, `38-studio-stage-head.js`, `12-app-core-intro-canvas.js`; tabel tanggal README.
- **Angka turunan:** Kegiatan Sehari-hari 1.076 hari (sebelumnya 1.066); posting/rutin Tahap 1 = 345 hari (sebelumnya 335); Fase 1 Barongsukma 60 hari (tanggal akhir 8 Feb 2027 dipertahankan agar tidak ada celah dengan Fase 2).
- **Data:** tidak ada data, centang, riwayat, atau kunci penyimpanan yang dihapus/diubah.
- **Teks Milestone 2** (timeline Project): "CNE Pictures sudah mulai ikut event/festival film" → "CNE Pictures sudah mulai produksi film". Durasi Fase 1 BARONGSUKMA 60 hari dikonfirmasi pengguna (8 Feb 2027 tetap).
- **Nomor build** 20261207.1: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261206.1 — 6 DES 2026 · PEMBARUAN JADWAL TUGAS AWAL (DAY 5, antrean BAGIAN, konten)
- **DAY 1–4 tidak berubah.** **DAY 5 (5 DES)** kini hari khusus bertanggal tetap dengan 3 tugas: **PENYEMPURNAAN M.C.F.A PROJECT** (`d5.p01`, baru) + **PENYEMPURNAAN APLIKASI BARONGSUKMA** (`d5.b01`, baru) + **WORKOUT PEMANASAN DAY 5** (`d5.a01`, ID lama dipertahankan → centang lama tetap menempel).
- **Antrean BAGIAN mulai DAY 6 (6 DES)** (`QSTART` 5 → 6): 1 PEMBARUAN DIRI → 2 BERESKAN KAMAR SENDIRI → 3 PEMBERSIHAN STUDIO → 4 PEDOMAN KEHIDUPAN → 5 PERSIAPAN IDENTITAS DAN BRANDING. Pemanasan Workout + Running bertanggal tetap kini DAY 6–20 (30 tugas).
- **PEMBUATAN KONTEN aktif mulai 7 DES 2026** (`MCFA_CORE.tugasAwalKontenStart` = `2026-12-07`; DAY 1–6 tidak menampilkan blok konten).
- **Data lama aman:** `d5.a02` (RUNNING PEMANASAN DAY 5) masuk ARSIP — centang tersimpan tidak dihapus, hanya tidak tampil/dihitung. Tugas antrean yang sudah dicentang sebelum 6 DES dijepit ke DAY 6 (riwayat). Tidak ada kunci penyimpanan baru.
- **Total tugas 221** (191 harian + 30 slot konten awal; sebelumnya 220). Pemeriksaan otomatis (`selfCheck`, `mcfaSelfCheck`) diperbarui mengikuti jadwal baru.
- **Perapian:** teks kunci blok konten yang masih menyebut "BAGIAN 7" diperbaiki menjadi "BAGIAN 5"; subjudul blok konten kini menyebut induknya (PERSIAPAN IDENTITAS DAN BRANDING).
- **Pemanasan di paling atas (DAY 6–20):** kartu PEMANASAN RUNNING DAN WORKOUT kini tampil paling atas sebelum BAGIAN 1, dengan RUNNING di atas WORKOUT. Hanya urutan tampil; ID dan centang tidak berubah.
- **Urutan BAGIAN diperbarui (final):** 1 PEMBERSIHAN STUDIO → 2 BERESKAN KAMAR SENDIRI → 3 PEMBARUAN DIRI → 4 PEDOMAN KEHIDUPAN → 5 PERSIAPAN IDENTITAS DAN BRANDING (PEMBARUAN DIRI tepat di atas PEDOMAN KEHIDUPAN). Hanya nomor, urutan, dan rantai penguncian; ID dan centang tidak berubah.
- **Nomor build** 20261206.1: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261205.1 — 5 DES 2026 · BAGIAN 9–10 — PENGUJIAN MENYELURUH + PAKET FINAL
- **Satu-satunya perubahan kode:** `49-content-book.js` — salinan pengaman `mcfa-content-book-v2-bak` sebelumnya hanya diperbarui saat aplikasi dimuat, sehingga judul/lembar yang baru dihapus masih tersimpan di sana sampai aplikasi dibuka ulang (melanggar aturan hapus permanen tanpa arsip tersembunyi). Kini fungsi `bk()` menyamakan salinan itu dengan isi terbaru setiap kali `save`/`saveV`/`restore` berhasil. Salinan itu tetap lokal, tidak ikut cloud/ekspor, dan tidak dibaca kode mana pun.
- **Nomor build** dinaikkan seragam: `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.
- **Dokumen:** README (milestone 4 & 5 = 21 NOVEMBER 2027, bukan lagi "belum ditentukan"), DATABASE (aturan hapus permanen, USD tampilan, `-bak`), TESTING, BELUM-SELESAI.
- Tidak ada perubahan pada desain, data, kunci penyimpanan, ID pekerjaan, atau fitur lain.

## BAGIAN 8 (checkpoint, 5 DES 2026) — URUTAN TUGAS UTAMA MULAI TANGGAL 5 (nomor build belum dinaikkan: 20261204.3; dinaikkan di Bagian 10)
- Antrean tugas utama Tugas Awal (mulai DAY 5) kini berurutan: **BAGIAN 1 PEMBARUAN DIRI → 2 BERESKAN KAMAR SENDIRI → 3 PEMBERSIHAN STUDIO → 4 PEDOMAN KEHIDUPAN → 5 PERSIAPAN IDENTITAS DAN BRANDING**. Penguncian berurutan, progres per bagian, ringkasan, dan persentase mengikuti urutan baru.
- Hanya nomor tampilan, urutan antrean, dan rantai penguncian yang berubah. **ID pekerjaan tidak diganti** (s6, s3, s5, s7, s8 beserta turunannya), semua pekerjaan lama dan 10 akun branding tetap, penyimpanan `mcfa_task_awal_day1_v1` tidak berubah → centang lama tetap menempel di pekerjaan yang sama.
- Blok PEMBUATAN KONTEN (bagian dari Identitas & Branding) kini berlabel **BAGIAN 5** (sebelumnya "BAGIAN 7" menurut nomor lama).
- Kartu PEMANASAN WORKOUT/RUNNING DAY 5–20 = kegiatan terpisah: tanpa nomor, di luar rantai penguncian, tampil setelah kelima bagian. Workout DAY 1–4 tetap hari khusus (tidak masuk daftar tugas utama).
- `selfCheck()`: bagian yang sudah tuntas dari progres lama kini dinilai SELESAI, bukan "seharusnya terkunci".
- Berkas berubah: `48-tugas-awal.js`, `CHANGELOG.md`, `TESTING.md`.

## 20261204.3 — 4 DES 2026 · kotak usia 23 dikecilkan sedikit
- Atas permintaan: kotak 23 di kartu Identitas Pemilik dari 72×58 px → **60×47 px** (angka 28 → 23px, cahaya lebih halus). Tetap paling besar dan paling menonjol dibanding kotak lain (36 px); 22 tetap usia saat ini. Hanya CSS `05-polish.css` + nomor build.

## 20261204.2 — 4 DES 2026 · REVISI 3/3 — KOTAK USIA 23 DIPERBESAR
- Kartu **Identitas Pemilik**: kotak usia berikutnya (**23**, tepat di kanan 22) kini 72×58 px (sebelumnya 48×36), angka 28px tebal, gradien emas dengan bingkai terang dan cahaya berdenyut pelan (mati otomatis bila perangkat memakai "kurangi gerakan"). Kotak lain tetap 36 px dan sejajar di tengah baris.
- **22 TAHUN tetap usia saat ini** (kotak putih, teks "USIA SAAT INI", hitungan hari tidak berubah). Urutan 0–25, tap membuka Perjalanan Usia, dan gulir horizontal tidak berubah; rail di dalam jendela Perjalanan Usia tidak ikut berubah.
- Hanya CSS (`05-polish.css`, selektor `#mcfa-age-chips .mcfa-chip.is-next`) + nomor build. Sorotan mengikuti kelas "usia berikutnya": pada 21 NOV 2027 (usia 23) sorotan otomatis pindah ke 24.

## 20261204.1 — 4 DES 2026 · REVISI 2/3 — TUGAS AWAL 3 DES 2026 = HANYA 2 TUGAS
- **DAY 3 (Kamis, 3 DES 2026)** kini hari bertanggal tetap (seperti DAY 2) yang HANYA berisi: **ISTIRAHAT DAN BERMAIN** (`d3.r01`, tugas baru) dan **WORKOUT PEMANASAN DAY 3** (`d3.a01`, ID lama dipertahankan → centang lama menempel). Tanpa kartu BAGIAN, tanpa antrean, tanpa tugas konten, tanpa Running. Penghitung "PEMANASAN DAY 3/20" tetap tampil (informasi, bukan tugas).
- **Antrean BAGIAN mulai 4 DES** (`QSTART` 3 → 4). 146 tugas antrean tidak berubah (isi, ID, urutan, penguncian 3 → 5 → 6 → 7 → 8). Tugas antrean yang sudah dicentang pada/ sebelum 3 DES dijepit ke DAY 4 (riwayat/hari berjalan) — tidak pernah tampil di DAY 3.
- **RUNNING PEMANASAN DAY 3** (`d3.a02`) tidak lagi ditampilkan/dihitung (DAY 3 hanya 2 tugas). **Data tidak dihapus**: bila sudah pernah dicentang, nilainya tetap ada di `mcfa_task_awal_day1_v1` (ID tak dikenal dipertahankan saat menulis). Pemanasan bertanggal tetap kini DAY 4–20 (34 tugas).
- **Total tetap 221** (−1 Running DAY 3, +1 ISTIRAHAT DAN BERMAIN). Mencentang/membatalkan tugas DAY 3 hanya mengubah hitungan DAY 3 dan progres keseluruhan; hitungan DAY 1, DAY 2, antrean BAGIAN, pemanasan DAY 4–20, BAGIAN 7 konten tidak berubah (diuji).
- Penyimpanan, kunci, skema, tanggal resmi (`MCFA_CORE`), usia (22 tahun), Kegiatan Sehari-hari, Workout/Running resmi 21 DES, Studio, Karier, Keuangan TIDAK diubah. Berkas aplikasi yang berubah: `48-tugas-awal.js` (+ nomor build di `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README). `selfCheck()` diperluas: DAY 3 harus persis `d3.r01,d3.a01`, `d3.a02` tidak boleh terdaftar, tak ada tugas antrean/konten di DAY 3, antrean mulai DAY 4.

## 20261203.7 — 3 DES 2026 · BAGIAN 7 — PEMBUATAN KONTEN MULAI 4 DES 2026
- **Tanggal mulai baru: 4 DES 2026** (`MCFA_CORE.tugasAwalKontenStart`, sumber tunggal). Sebelum tanggal itu (termasuk 3 DES) blok BAGIAN 7 — PEMBUATAN KONTEN **tidak ditampilkan**. Mulai 4 DES blok tampil saat tanggal yang dilihat ≥ DAY 4; DAY 1–3 tidak menampilkan tugas konten.
- **Pembukaan akun mengikuti tanggal mulai**: sebelum 4 DES semua 10 akun terkunci (tidak ada akun aktif); BARONGSUKMA terbuka mulai 4 DES, akun berikutnya tetap terbuka berurutan setelah akun sebelumnya selesai. Centang & tambah konten ditolak sebelum tanggal mulai.
- **Content Book**: status "Siap Upload" sebelum 4 DES tidak mencentang tugas otomatis dan tidak dicatat; dicocokkan setelah BAGIAN 7 mulai. Sinkron judul tidak berubah.
- Catatan di kartu BAGIAN 7 (persiapan) tidak lagi menyebut blok "di bawah"; kini menyebut tanggal mulai.
- Penyimpanan, ID tugas, total 221, dan data tersimpan TIDAK berubah. `selfCheck` Tugas Awal & `mcfaSelfCheck` disesuaikan (kondisi "belum mulai").
- Nomor build dinaikkan seragam (index.html, sw.js, assets.json, 00-data-migration.js, README).

## 20261203.6 — 3 DES 2026 · BARONGSUKMA 3 SLOT KONTEN AWAL
- **Barongsukma kini 3 slot konten awal** (KONTEN 1–3), sama seperti 9 akun lain. Slot lama `s8.2.barongsukma.b04` dan `b05` ("Buat konten Running (Day 1)", "Running Day (2)") tidak lagi dibuat otomatis di instalasi baru.
- **Data lama aman**: b04/b05 tetap tampil bila SUDAH berisi data pengguna (sudah dicentang atau judulnya tersimpan). Tidak ada data yang dihapus dari penyimpanan; entri Content Book yang sudah ada tidak dihapus.
- Total tugas 223 → 221 (10 akun × 3 slot = 30 slot awal); penjaga regresi `selfCheck` (`EXPECT_TOTAL`, `s8`, `s8.2`) disesuaikan. Penyimpanan tidak berubah (tanpa kunci baru).
- Nomor build dinaikkan seragam (index.html, sw.js, assets.json, 00-data-migration.js, README) agar cache PWA lama diganti.

## 20261203.5 — 3 DES 2026 · REVISI TUGAS AWAL — TAHAP 5: ATURAN KHUSUS WORKOUT DAN RUNNING
- **Workout & Running pemanasan tersedia setiap hari 1–20 DES**, terpisah dari antrean BAGIAN. DAY 3–20 masing-masing memuat **WORKOUT PEMANASAN DAY n** (`dN.a01`) dan **RUNNING PEMANASAN DAY n** (`dN.a02`) di kartu BAGIAN 4. Nomor n = tanggal kalender (1 DES = Day 1 … 20 DES = Day 20), dibaca dari `MCFA_DERIVED.warmupDayOf` (tidak ada penghitung baru). ID DAY 3 (`d3.a01`/`d3.a02`) tidak berubah → centang lama menempel.
- **Bertanggal tetap, bukan antrean**: pemanasan yang terlewat TIDAK dibawa ke tanggal berikutnya (sebelumnya WORKOUT/RUNNING PEMANASAN DAY 3 ikut terbawa seperti tugas antrean). Pemanasan tidak ikut rantai penguncian dan tidak menghalangi BAGIAN mana pun; menyelesaikannya juga tidak membuka/menutup BAGIAN lain.
- **Gerbang tanggal**: pemanasan tanggal mendatang tampil nonaktif dengan catatan "Terbuka pada …" dan klik ditolak; tanggal lampau tetap bisa diperbaiki (centang susulan) dan diberi catatan "Hitungan kalender — tidak dibawa ke tanggal lain".
- **21 DES** = Workout resmi DAY 1 + Running resmi DAY 1 (pemanasan 0); tidak ada tugas pemanasan DAY 21. Sumber tanggal tetap `MCFA_CORE` / `MCFA_WORKOUT`.
- Antrean kini 146 tugas (36 pemanasan DAY 3–20 dipisahkan); total 223 tugas (189 + 34 baru). Penyimpanan TIDAK berubah (`mcfa_task_awal_day1_v1`, tanpa kunci baru). DAY 1 dan DAY 2 tidak diubah.
- Hari mendatang yang sebelumnya kosong kini menampilkan hanya kartu pemanasannya; tugas antrean tetap tidak muncul sebelum waktunya. Hari berjalan dengan antrean tuntas menampilkan "ANTREAN SELESAI" plus kartu pemanasan.
- `selfCheck()` diperluas: nama/ID/tanggal pemanasan tiap hari, nomor = kalender, bukan antrean, tanpa ganda, 21 DES resmi.

## 20261203.4 — 3 DES 2026 · REVISI TUGAS AWAL — TAHAP 4: SISTEM PERPINDAHAN ANTARBAGIAN (ANTREAN DINAMIS)
- **Antrean BAGIAN dinamis**: tiap BAGIAN = satu kelompok pekerjaan, dikerjakan berurutan **3 → 5 → 6 → 7 → 8** (BAGIAN 4 pemanasan tidak ikut rantai). Tanggal 148 tugas antrean kini **diturunkan dari data**, bukan daftar tetap: tugas yang **sudah selesai** menjadi **riwayat** pada tanggal ia dicentang (Asia/Jakarta); tugas yang **belum selesai** muncul di **hari berjalan**. Hasilnya persis contoh prompt: 3 DES = B3 3/3, B4 2/2, B5 2/4 → 4 DES hanya B5 (2 tugas tersisa) + B6–B8 terkunci → bila B5 selesai tanggal 4, tanggal 5 B5 hilang dan B6 menjadi bagian aktif.
- **Tanggal lampau** hanya memuat tugas yang selesai pada tanggal itu (progres x/x = 100%, kartu berstatus RIWAYAT, centang dikunci, catatan "RIWAYAT PENYELESAIAN") — tidak pernah menampilkan tugas tertunda. **Tanggal mendatang** kosong (catatan antrean). **Tanggal berjalan** memuat seluruh tugas yang belum selesai + yang selesai hari itu; kartu BAGIAN yang sudah tuntas pada hari sebelumnya tidak dirender lagi.
- **Penguncian berurutan tetap global** (diturunkan dari seluruh centang, bukan per hari): bagian setelahnya tetap TERKUNCI sampai bagian sebelumnya tuntas, juga di hari-hari berikutnya; bagian yang tuntas membuka bagian berikutnya langsung (dropdown ikut terbuka). Batal centang tugas hari ini mengunci ulang bagian berikutnya; yang sudah tercentang di bagian terkunci tetap terhitung.
- **Catatan lanjutan** di kartu: "Lanjutan: n dari m tugas sudah selesai pada hari sebelumnya." supaya progres bagian tetap jelas walau daftar hari ini hanya memuat sisanya.
- **Tidak hilang / tidak ganda**: tiap tugas tepat satu hari (`selfCheck()` memeriksa tanpa duplikat lintas hari, jumlah hari = jumlah tugas, lampau = hanya selesai, mendatang = kosong, semua tugas belum selesai ada di hari berjalan, status kunci kartu sesuai rantai). Waktu `'-'` / tak terbaca (data lama/impor) → DAY 3 (awal antrean); waktu di masa depan dijepit ke hari berjalan.
- **Tanpa kunci penyimpanan baru**: `mcfa_task_awal_day1_v1` `{v, upd, items:{id:ISO}}` tidak berubah (centang lama menempel; tanggal riwayat dibaca dari waktu centang). Panel DAY 3–20 dibuat ulang **hanya bila jadwal berubah** (pergantian tanggal, sinkron lintas-tab/impor/cloud); centang biasa tidak membangun ulang apa pun (diuji: elemen panel sama sebelum/sesudah centang).
- **API baru**: `MCFA_TUGAS_AWAL.today()`, `.sched()`, `.cards(n)`; `dayIds(n)` kini dinamis. **Tidak diubah**: DAY 1 (otomatis selesai), DAY 2 (2 tugas), isi/ID/nama tugas, BAGIAN 7 PEMBUATAN KONTEN & sinkron Content Book, Kegiatan Sehari-hari, Branding, M.C.F.A Studio, Kehidupan, Karier, Keuangan. Berkas yang berubah: `48-tugas-awal.js`, `09-tugas-awal.css` (gaya kartu RIWAYAT), nomor build, dokumen.
- **Belum (tahap berikutnya)**: Tahap 5 (hitungan Workout/Running pemanasan per tanggal kalender, tersedia setiap hari 1–20 DES dan terpisah dari antrean) dan Tahap 6 (validasi akhir). Saat ini BAGIAN 4 hanya berisi 2 tugas pemanasan DAY 3; bila belum dicentang, ia ikut terbawa ke hari berikutnya (tanpa menghalangi bagian lain) sampai Tahap 5 menggantinya dengan tugas harian.

## 20261203.3 — 3 DES 2026 · REVISI TUGAS AWAL — TAHAP 3: DAY 3 = ANTREAN BAGIAN (KARTU BAGIAN 3–8, TERKUNCI BERURUTAN)
- **DAY 3 (Kamis, 3 DES 2026)** kini menampilkan kartu **BAGIAN 3, 4, 5, 6, 7, 8** (badge nomor + ikon, nama, deskripsi, progres x/y, dropdown). BAGIAN 3 (3 tugas) dan BAGIAN 6 (36 tugas) tampil dengan seluruh tugas aslinya; BAGIAN 5 = 4, BAGIAN 7 = 132 (100 tugas harian + 32 slot konten), BAGIAN 8 = 3 — sesuai struktur asli.
- **Penguncian berurutan** (pilihan pengguna: "Bagian 3–8 tampil semua; hanya yang berurutan terbuka, sisanya terkunci"): rantai 3 → 5 → 6 → 7 → 8. Hanya bagian pertama yang belum tuntas berstatus AKTIF; bagian setelahnya TERKUNCI (tetap bisa dibuka-lihat; centang BARU diblokir dengan pesan, membatalkan centang yang sudah ada tetap boleh). Status diturunkan dari centang (tidak disimpan) sehingga selalu konsisten, juga setelah impor/cloud/muat ulang. Bagian yang selesai otomatis membuka bagian berikutnya (dropdown ikut terbuka).
- **BAGIAN 4 — PEMANASAN WORKOUT** tampil di DAY 3 dengan 2 tugas baru **WORKOUT PEMANASAN DAY 3** (`d3.a01`) dan **RUNNING PEMANASAN DAY 3** (`d3.a02`); BAGIAN 4 TIDAK ikut rantai penguncian (penghitung olahraga terpisah dari antrean, tidak menghalangi bagian lain).
- **BAGIAN 7 — PEMBUATAN KONTEN** (blok terpisah di bawah): ikut terkunci selama BAGIAN 7 terkunci (centang baru diblokir + catatan "TERKUNCI — selesaikan BAGIAN x dahulu"); sinkron Content Book tidak diubah.
- **Semua tugas sisa (146) kini ada di DAY 3** (tidak hilang/ganda, ID tetap → centang lama menempel). **DAY 4–20 sementara KOSONG** (chip "—", hanya catatan "ANTREAN BAGIAN") sampai Tahap 4 (perpindahan antarhari).
- **Total** 189 tugas (153 harian asli + 2 baru DAY 2 + 2 baru BAGIAN 4 DAY 3 + 32 slot konten). `selfCheck()` ditambah: urutan kartu, status kunci tiap kartu menurut centang, status `aria-disabled` tiap centang, DAY 3 = 148 tugas, DAY 4–20 = 0, tugas DAY 3 tidak muncul di hari lain. API baru `MCFA_TUGAS_AWAL.queue()`.
- **Tidak diubah**: Tahap 1 (DAY 1 otomatis selesai) dan Tahap 2 (DAY 2 = 2 tugas), Content Book, Kegiatan Sehari-hari, Branding, M.C.F.A Studio, Kehidupan, Karier, Keuangan. Hanya `48-tugas-awal.js`, `09-tugas-awal.css`, nomor build, dokumen.

## 20261203.2 — 3 DES 2026 · REVISI TUGAS AWAL — TAHAP 2: DAY 2 (2 DES 2026) HANYA 2 TUGAS
- **DAY 2 (Rabu, 2 DES 2026)** kini berisi HANYA: **MENANGIS** (`d2.a01`) dan **WORKOUT PEMANASAN DAY 2** (`d2.a02`). Tanpa judul BAGIAN/kelompok lain di panel tanggal ini; keduanya bisa dicentang/dibatalkan, tersimpan, dan progres (0/2 → 2/2 = 100%) dihitung otomatis. Banner pemanasan "PEMANASAN DAY 2/20" tetap (penghitung kalender, bukan tugas).
- **Tidak ada tugas hilang/ganda**: 10 tugas asli yang semula di DAY 2 (`s3.a01`–`s3.a03`, `s6.1.a01`–`s6.2.a02`, `s5.1.a01`, `s5.2.a01`–`s5.2.a02`) dipindah ke DAY 3 (digabung dengan tugas DAY 3 asli → 20 tugas) dengan ID yang sama, sehingga centang lama tetap menempel. Setiap tugas tepat satu tanggal. Pengaturan ulang urutan antarhari lewat antrean BAGIAN dikerjakan di Tahap 3–4.
- **Total** 187 tugas (153 harian asli + 2 baru DAY 2 + 32 slot konten). `selfCheck()` ditambah asersi: DAY 2 harus persis `d2.a01,d2.a02` bernama MENANGIS / WORKOUT PEMANASAN DAY 2, dan tugas khusus DAY 2 tidak boleh muncul di hari lain. Tahap 1 (DAY 1 otomatis selesai) utuh.
- **Tidak diubah**: DAY 4–20, Bagian 7 PEMBUATAN KONTEN (blok terpisah di bawah daftar harian, tampil sama di setiap hari), Content Book, Kegiatan Sehari-hari, Branding, M.C.F.A Studio, Kehidupan, Karier, Keuangan. Hanya `48-tugas-awal.js` + nomor build.

## 20261203.1 — 3 DES 2026 · REVISI TUGAS AWAL — TAHAP 1: DAY 1 (1 DES 2026) = RIWAYAT PENYELESAIAN
- **Yang berubah (hanya Tugas Awal, `48-tugas-awal.js` + tambahan CSS di `09-tugas-awal.css`)**: setelah tanggal DAY 1 lewat (zona Asia/Jakarta; `mcfaTodayIso()` > 1 DES 2026), SEMUA 7 tugas DAY 1 (Bagian 1 MEMULAI HARI, Bagian 2 PEMBERSIHAN RUMAH, blok Pemanasan Workout & Running DAY 1) otomatis tercatat SELESAI. Progres DAY 1 = 7/7 (100%); progres keseluruhan ikut menghitung.
- **Cara kerja**: `sync()` memanggil `markDay1Done()` — hanya MENAMBAH centang DAY 1 yang belum ada (nilai `'-'` = selesai, waktu tak diketahui). Centang & waktu asli yang sudah tersimpan tidak diubah; centang hari lain tidak disentuh; tanpa kunci penyimpanan baru (tetap `mcfa_task_awal_day1_v1`, bentuk `{v, upd, items}`). Tulis → baca-ulang → verifikasi; gagal simpan = tampilan tetap + pesan. Idempoten (muat ulang tidak menulis lagi). Ikut berjalan setelah impor/cloud/pemulihan (`mcfa:data`), antar-tab (`storage`), dan saat aplikasi terbuka melewati tengah malam (muat ulang otomatis `41-midnight-rollover.js`).
- **Tidak dibawa ke hari lain**: tiap tugas tetap tepat satu tanggal (DAY 1 = `s1.a`, `s2.a`, `s4.a`); `selfCheck()` ditambah asersi "DAY 1 sudah berlalu → semua selesai & progres 100%". Sebelum 2 DES 2026, DAY 1 TIDAK otomatis dan tetap bisa dicentang manual.
- **Tampilan**: desain kartu/hari/progres tidak diubah. DAY 1 yang sudah berlalu mendapat catatan kecil "RIWAYAT PENYELESAIAN" dan centangnya tidak bisa diubah (`aria-disabled`; ketukan memunculkan pesan). Pengunci hanya aktif bila ke-7 tugas memang sudah tercatat selesai.
- **API**: `MCFA_TUGAS_AWAL.day1()` → `{past, locked, total, done, ids}`.
- **Tidak diubah**: DAY 2–20 (jumlah & isi tugas), Bagian 7 PEMBUATAN KONTEN, sinkron Content Book, Kegiatan Sehari-hari, Branding, M.C.F.A Studio, Kehidupan, Karier, Keuangan. Build 20261203.1 (index.html, sw.js, assets.json, 00-data-migration.js, README.md).
- **Belum dikerjakan (tahap berikutnya dari prompt revisi)**: DAY 2 hanya MENANGIS + WORKOUT PEMANASAN DAY 2; DAY 3 dst. bagian aktif; antrean BAGIAN dinamis; simulasi 1–5 DES.

## 20261202.6 — 2 DES 2026 · TAHAP 7: OPERASIONAL 21 DESEMBER 2026
- **Audit**: tanggal inti `MCFA_CORE` (`contentStart`, `studioStart`, `dailyActivityStart`, `workoutStart`/`runningStart` = 21 DES 2026; Pemanasan 1–20 DES; Tugas Awal sampai 20 DES; `growthStart` 1 JAN 2027; monetisasi tanpa tanggal) SUDAH benar dari build sebelumnya — tidak diubah. Satu sumber tanggal; tidak ada sistem tanggal baru.
- **Temuan & perbaikan**: (1) hub Pusat Akun Studio menampilkan "DAY 30/31 · BERJALAN" (hitungan hari PROJECT) sehingga Studio tampak aktif sebelum 21 DES → kini "STUDIO BELUM AKTIF · DAY 1 DALAM n HARI" sebelum 21 DES, "STUDIO DAY 1 — UPLOAD FOTO PERTAMA" pada 21 DES, lalu DAY n; (2) kepala halaman Studio (`38-studio-stage-head.js`) memakai hari Project → kini hari Studio; (3) kartu Tugas Awal tidak punya status akhir → chip AKTIF (sampai 20 DES) / BERAKHIR (sejak 21 DES), hanya label: centang, data, dan progres tidak disentuh dan tidak dikunci.
- **API baru** (`04-core-timeline.js`, turunan dari `MCFA_CORE`): `MCFA_DERIVED.studioDayOf`, `.studioState` (fase `pondasi` → `growth` pada 1 JAN 2027), `.tugasAwalState`. `mcfaSelfCheck()` ditambah 11 asersi (20/21/22/31 DES, 1 JAN 2027).
- Milestone 3 di `index.html`: teks memuat 5 fokus (audiens, identitas, konsistensi produksi, branding, kualitas konten) dan menegaskan monetisasi tidak otomatis.
- Dokumen: README/DATABASE diperbaiki dari keterangan lama (HARI 1 rutin = 1 DES; Tugas Awal 21–30 NOV). Build 20261202.6 (index.html, sw.js, assets.json, 00-data-migration.js, README.md). Daftar tugas rutin (58), data, dan progres TIDAK diubah.

## 20261202.5 — 2 DES 2026 · TAHAP 6: INTEGRASI TUGAS AWAL ⇄ M.C.F.A CONTENT BOOK
- **Judul otomatis masuk Content Book** (`48-tugas-awal.js` + API `MCFAContentBook.link` di `49-content-book.js`): judul slot konten (tidak kosong) membuat/menautkan TEPAT SATU judul di akun yang benar. ID penghubung = field `taId` pada judul Content Book (= ID tugas, mis. `s8.2.okk.b01`); nama judul bukan identitas. Judul CB lama bernama sama (belum bertaut) ditautkan, bukan digandakan; naskahnya utuh. 5 judul lama Barongsukma ikut masuk.
- **Judul tersinkron dua arah**: berubah di Tugas Awal → CB ikut; berubah di CB → Tugas Awal ikut (yang berubah dari nilai sinkron terakhir menang; bentrok → Tugas Awal). Judul kembar dalam satu akun tidak ditautkan dan ditandai "JUDUL SAMA — TIDAK DITAUTKAN". Duplikasi judul di CB tidak menyalin tautan.
- **Checklist sinkron dari "Siap Upload"**: Siap Upload dicentang → checklist konten terkait otomatis selesai (progres, status akun, dan penguncian akun berikutnya dihitung ulang). Dibatalkan sebelum terbit → checklist ikut batal. Sudah TERBIT → centang tidak ditarik. Hanya tugas bertaut yang tersentuh; centang manual di Tugas Awal tidak mengubah Content Book.
- **Selesai dibuat ≠ sudah di-upload**: Siap Upload hanya memasukkan konten ke Produksi Konten berstatus *Siap Upload*; TERBIT baru setelah benar-benar di-upload di Produksi Konten (`50-content-sync.js`, tidak diubah). Statistik/followers/target akun tidak disentuh. Badge di baris: DI CONTENT BOOK / SIAP UPLOAD / TERBIT.
- **Keamanan**: transaksi — snapshot Content Book + penyimpanan Tugas Awal; bila satu tulis gagal semuanya dipulihkan dan pesan gagal tampil. Judul CB yang dihapus tidak dibuat ulang otomatis (tombstone `gone`) sampai judul diubah di Tugas Awal. Idempoten, aman reload/multi-tab. Meta tautan (`lk` judul & status sinkron terakhir, `gone`) di `mcfa_task_awal_konten_v1`; data lama tak diubah.
- Build 20261202.5 (index.html, sw.js, assets.json, 00-data-migration.js, README.md). **Belum**: operasional Studio 21 Des (Tahap 7); pengujian/dokumen final (Tahap 8).

## 20261202.4 — 2 DES 2026 · TAHAP 5: SISTEM PEMBUATAN KONTEN BAGIAN 7 (TUGAS AWAL)
- **Kelompok khusus "BAGIAN 7 — PEMBUATAN KONTEN"** (`48-tugas-awal.js`, `09-tugas-awal.css`): panel di bawah daftar harian Tugas Awal, tidak terikat tanggal harian. Konten awal dikeluarkan dari daftar hari; DAY 2–7 TIDAK berubah, DAY 8–20 dibagi ulang merata (6–7 tugas/hari, total 153 tugas harian + 32 slot konten = 185, tidak ada yang hilang/ganda).
- **Urutan resmi 10 akun**: BARONGSUKMA → OTAK KEPALA KARDUS → ZONA ASUMSI → ALLEY’S CREATIVE KIDS → LOL MONKEY SHOP → MONKIPEDIA → DUNIA AYLA → KP CIHUY → FATHUL AL MEME → CNE PICTURE. Urutan yang sama dipakai di daftar akun **Content Book** (`49-content-book.js`; ID akun `acc1…acc10` TIDAK diubah, hanya urutan tampil — judul lama tetap menempel ke akun yang benar).
- **3 slot awal per akun** (KONTEN 1 — Buat 1 konten pertama, KONTEN 2, KONTEN 3) dengan kolom judul yang bisa diedit (simpan otomatis), kotak centang sendiri, dan tombol **TAMBAH KONTEN (+)**. Tampilan per akun: nomor urut, nama, status AKTIF / TERKUNCI / SELESAI, jumlah selesai & belum.
- **Penguncian berurutan** (diturunkan dari centang, tidak disimpan): akun berikutnya terbuka hanya bila SEMUA konten akun sebelumnya (termasuk tambahan) selesai; konten tambahan ikut wajib; akun terkunci tidak bisa dibuka/dicentang/diedit/ditambah; status dihitung ulang otomatis setiap centang, tambah, atau batal. Tombol tambah hanya aktif di akun aktif (dan di akun sebelumnya yang baru selesai selama akun berikutnya belum dikerjakan — sesuai contoh Barongsukma → OKK).
- **Migrasi aman**: ID slot lama `s8.2.<akun>.b01–b03` dipertahankan (centang lama utuh). 5 judul lama Barongsukma: 3 menjadi judul KONTEN 1–3, 2 (`b04`, `b05`) menjadi konten tambahan tetap yang tidak bisa dihapus. Judul & konten tambahan disimpan di kunci baru `mcfa_task_awal_konten_v1`; centang tetap di `mcfa_task_awal_day1_v1`. Konten tambahan kosong yang belum dicentang bisa dibatalkan (tombol ×).
- API: `MCFA_TUGAS_AWAL.konten()`, `kontenAdd(pid)`, `kontenDel(id)`, `kontenSetTitle(id, judul)`, `kontenLock()`; peristiwa `mcfa:ta-konten`. `selfCheck()` ditambah: urutan akun, 3 slot/akun, satu akun aktif, konsistensi kunci, jumlah baris layar.
- `00-data-migration.js`: kunci baru diklasifikasikan *aktif* + langkah migrasi bentuk data. Build dinaikkan ke 20261202.4 (index.html, sw.js, assets.json, 00-data-migration.js, README.md).
- **Belum** (tahap berikutnya): judul otomatis masuk Content Book dan centang otomatis dari "Siap Upload" (Tahap 6); operasional Studio (Tahap 7); pengujian/dokumen final (Tahap 8).

## 20261202.3 — 2 DES 2026 · TAHAP 4: WORKOUT, RUNNING, PEMANASAN & PROGRAM BARONGSUKMA
- **Pemanasan 1–20 DES 2026**: `MCFA_WORKOUT.warmupDay(tgl)` = Pemanasan Day 1 (1 DES) … Day 20 (20 DES), 0 di luar masa itu; `MCFA_WORKOUT.stage(tgl)` = before / warmup / official. Hitungan pemanasan TIDAK pernah dicampur dengan `workoutDay`/`runningDay` (resmi mulai **21 DES 2026** = Workout DAY 1 = Running DAY 1 = Global Day 0 = DAY 1 Fase 1 Barongsukma). Jadwal olahraga mingguan tidak diubah (21 DES = Senin = Strength Training; Running DAY 1 adalah hitungan hari, lari pertama menurut jadwal = Selasa 22 DES).
- **Program Barongsukma** (`BARONG_PROGRAM`): 4 fase baru — F1 Bulking Awal 21 DES 2026–8 FEB 2027 (50 hari, BB 57→70, TB 172→173) · F2 Cutting Awal 9 FEB–10 MAR 2027 (30 hari, 70→65, 173→173,5) · F3 Bulking Teratur 11 MAR–1 SEP 2027 (175 hari, 65→90, 173,5→175) · F4 Cutting Teratur 2 SEP–20 NOV 2027 (80 hari, 90→80, 175→176). Tanggal Fase 4 tidak diubah menjadi 85 hari.
- **Siklus lanjutan** mulai 21 NOV 2027: BULKING 4 bulan (80→100) → CUTTING 3 bulan (100→85) → MAINTENANCE 2 bulan (85→80, bertahap) lalu ulang dari 80 KG; bulan kalender konsisten tanpa celah/tumpang tindih; maintenance 1 bulan di antara bulking dan cutting dihapus. **Milestone 1 tahun** = 21 DES 2027 (Global Day 365), terpisah dari awal siklus 21 NOV 2027.
- Turunan otomatis mengikuti (Global Day, Day Fase, Phase Progress, riwayat/status fase, timeline, profil akun Barongsukma: rentang DAY 0→334 dan BB 57→80). Teks target diganti menjadi *target pencatatan, bukan jaminan hasil kesehatan*.
- Validator `[BARONGSUKMA]` ditulis ulang: tanggal/durasi/Global Day tiap fase, BB dan TB menyambung, siklus 4+3+2 dan 80→100→85→80, tanggal contoh 3 langkah siklus 1, milestone 21 DES 2027, kesesuaian profil akun. Pemeriksaan `mcfaSelfCheck()` ditambah untuk pemanasan vs Day resmi.
- **Belum**: tampilan angka Workout/Running DAY di Kegiatan Sehari-hari (hanya API), operasional Studio (Tahap 7), uji final dan dokumen TESTING (Tahap 8). Build dinaikkan ke 20261202.3.

## 20261202.2 — 2 DES 2026 · TAHAP 3: TUGAS AWAL = CHECKLIST HARIAN DAY 1–20 (1–20 DES 2026)
- **Tugas Awal** (`48-tugas-awal.js`, `09-tugas-awal.css`): dari satu hari eksekusi menjadi checklist HARIAN. Navigasi chip DAY 1–20 (tanggal 1–20 DES 2026; chip hari ini ditandai; membuka hari ini secara otomatis).
- **21–30 NOV** = panel informasi *FASE EVALUASI DARI DIRI YANG LAMA* (tanpa daftar tugas, tidak ada tugas buatan). **1–20 DES** = *FASE PERSIAPAN DAN EKSEKUSI*.
- **DAY 1 (1 DES)**: hanya Bagian 1 MEMULAI HARI (3) + Bagian 2 PEMBERSIHAN RUMAH (2) + blok PEMANASAN WORKOUT dan RUNNING DAY 1 (Bagian 4, 2 tugas) = 7 tugas. **DAY 2–20**: 178 tugas lainnya dibagi berurutan (8–11 tugas/hari; hanya 4 grup yang terbelah antarhari); MEMULAI HARI dan PEMBERSIHAN RUMAH tidak muncul lagi.
- **Pemanasan** 1–20 DES: strip hitungan *Pemanasan Day n/20* di setiap hari (dari `MCFA_DERIVED.warmupDayOf`), terpisah dari Workout resmi; DAY 20 menandai akhir pemanasan dan 21 DES = Workout/Running DAY 1. DAY 2–20 hanya penghitung, bukan tugas baru.
- **Penyimpanan tidak berubah** (`mcfa_task_awal_day1_v1`, id → waktu selesai; ID tugas tetap). Tiap tugas hanya ada di satu tanggal, jadi progres lama utuh, bisa dicentang/dibatalkan, tersimpan otomatis, dan tidak memengaruhi hari lain atau checklist Kegiatan Sehari-hari. Jumlah & persentase dihitung dari data (`TOTAL`), bukan angka statis; 185 hanya penjaga regresi di validasi.
- Validasi bawaan `MCFA_TUGAS_AWAL.selfCheck()` ditambah: tiap tugas tepat satu hari, DAY 1 hanya tiga grup, DAY 2–20 tanpa Bagian 1/2/4, urutan tidak mundur, jumlah per hari sama dengan elemen layar. API baru: `dayOf(id)`, `dayDate(n)`, `dayIds(n)`, `select(n)`.
- **Belum**: sistem konten Bagian 7 (3 slot, tambah konten, penguncian akun) = Tahap 5; sinkron Content Book = Tahap 6. Build dinaikkan ke 20261202.2.

## 20261202.1 — 2 DES 2026 · TAHAP 2: TANGGAL UTAMA & TIMELINE (build 2026–2027)
- **MCFA_CORE** (`04-core-timeline.js`, satu sumber): `dailyActivityStart`, `contentStart`, `studioStart`, `workoutStart` = **21 DES 2026** (`runningStart` tetap otomatis = `workoutStart`). `projectStart` tetap 21 NOV 2026 (usia 22) dan `projectEnd` tetap 20 NOV 2029. `tugasAwalEnd` = 20 DES 2026; `tugasAwalEvalEnd` = 30 NOV (Fase Evaluasi), `tugasAwalExecStart/End` = 1–20 DES (Fase Persiapan dan Eksekusi). Baru: `warmupStart` 1 DES / `warmupEnd` 20 DES + `MCFA_DERIVED.warmupDayOf()` (Pemanasan Day 1–20, terpisah dari Workout resmi).
- Turunan otomatis: Kegiatan Sehari-hari 1.066 hari (Tahap 1 = 335 hari, kapasitas 2 slot/hari = 670); 21 DES = PROJECT DAY 31.
- **Timeline Studio**: Milestone 2 = 21 DES 2026 (DAY 1 upload foto pertama); Milestone 3 = *Pertumbuhan Akun & Branding* 1 JAN 2027 tanpa monetisasi; Milestone 4 (Evaluasi Besar) dan 5 (Impian & Legacy) kini *BELUM DITENTUKAN* (`evalStart`/`legacyStart` = null; handler `data-mcfa-span` menampilkan label itu).
- Narasi Official History tidak lagi menyebut Project dan Studio dimulai bersamaan; label "Studio" di Profil KP.CIHUY, Aktivitas, dan validator `[POSTING]` ikut tanggal baru.
- `mcfaSelfCheck()` diperbarui dan ditambah pemeriksaan pemanasan/milestone/monetisasi. Data bertanggal 1–20 DES yang sudah ada TIDAK dihapus (purge `00-data-migration.js` memakai `projectStart`, bukan `dailyActivityStart`); jadwal 'siap' sebelum 21 DES digeser oleh sinkronisasi konten dengan riwayat.
- **Belum** (tahap berikutnya): daftar harian Tugas Awal (T3), Barongsukma/Pemanasan/Workout (T4; validator `[BARONGSUKMA]` sementara memberi peringatan di console), konten Bagian 7 (T5–6), uji/dokumen final (T8). Build dinaikkan ke 20261202.1 (index.html, sw.js, assets.json, 00-data-migration.js, README).

## 20261130.2 — 30 NOV 2026 · PERUBAHAN TANGGAL: DAY 1 posting konten = 1 DES 2026
- **DAY 1 posting konten** (`MCFA_CORE.contentStart`, semua akun Studio) dipindah dari 30 NOV 2026 ke **1 DES 2026** (= PROJECT DAY 11 = HARI 1 Kegiatan Sehari-hari = Workout/Running DAY 1). Hanya tanggal ini yang diganti; Tugas Awal (21–30 NOV 2026), DAY 1 PROJECT/STUDIO (21 NOV 2026), HARI 1 rutin (1 DES 2026), isi Tugas Awal, dan semua data lain tidak diubah.
- Turunan otomatis mengikuti satu sumber: hari posting Tahap 1 menjadi 355 hari (kapasitas 2 slot/hari = 710); jadwal produksi/upload yang lebih awal dari tanggal ini otomatis digeser ke 1 DES 2026 oleh sinkronisasi konten (item yang sudah berstatus terbit tidak diubah).
- Pemeriksaan bawaan `mcfaSelfCheck()` dan validasi `[POSTING]` disesuaikan dengan tanggal baru; teks cadangan di Statistik/Profil KP. Cihuy, komentar kode, README, dan DATABASE ikut diperbarui. Build dinaikkan ke 20261130.2 (index.html, sw.js, assets.json, versi migrasi) agar cache PWA diperbarui.

## 20261130.1 — 30 NOV 2026 · REVISI TUGAS AWAL: persiapan s/d 29 NOV, eksekusi 30 NOV, kostum & latar belakang ke Branding, Pedoman Kehidupan di akhir
- **21–29 NOV 2026** = MASA PERSIAPAN (DAY 1–9; panel informasi tanpa checklist; `tugasAwalEvalEnd` = 29 NOV). **30 NOV 2026 = EKSEKUSI** (DAY 10; `tugasAwalExecStart/End` = 30 NOV): seluruh daftar tugas kini berlabel 30 NOV. Tanggal lain (DAY 1 = 21 NOV, DAY 1 posting = 30 NOV, HARI 1 rutin = 1 DES, Workout/Running, Barongsukma) TIDAK berubah.
- Blok "30 NOVEMBER 2026 — UPLOAD KONTEN" (33 checklist) DIHAPUS dari kartu Tugas Awal. Data lamanya (`mcfa_task_awal_day30_v1`, ID `p30.*`, `u30.*`, `r30.*`) tidak dihapus — tetap tersimpan, ikut backup/cloud, tidak dihitung.
- "Persiapkan kostum" dan "Persiapkan latar belakang" dipindah ke **Bagian 7 — Persiapan Identitas dan Branding**, tepat SEBELUM pembuatan konten: 7.1 grup baru "D. Persiapan kostum dan latar belakang" (grup konten menjadi "E. Konten studio"); 7.2 tiap dari 10 akun punya grup "Persiapan kostum dan latar belakang" di antara "A. Identitas dan akun" dan "Konten awal". ID baru `s8.1.e01–e02` dan `s8.2.<akun>.c01–c02` (11 akun × 2 = 22 tugas); ID lama tidak berubah.
- Total tugas 163 → **185** (Bagian 7: 110 → 132; 7.1: 8 → 10; 7.2: 102 → 122). Tugas "Upload konten" per akun tidak dipertahankan (ikut blok 30 NOV yang dihapus); status terbit tetap mengikuti Konten Terbit.
- **Pedoman Kehidupan** dipindah ke bagian paling akhir (setelah Sepuluh Akun Branding); ID `s7.*` dan status centang tetap. Nomor tampilan: 5 Pembaruan Diri · 6 Pembersihan Studio (6.1–6.9) · 7 Persiapan Identitas dan Branding (7.1, 7.2) · 8 Pedoman Kehidupan.
- Pemeriksaan bawaan `mcfaSelfCheck()` dan `MCFA_TUGAS_AWAL.selfCheck()` disesuaikan. Build dinaikkan ke 20261130.1.

## 20261129.1 — 29 NOV 2026 · REVISI TUGAS AWAL: masa persiapan, tugas ke 29 NOV, 30 NOV khusus upload
- **21–28 NOV 2026** = MASA PERSIAPAN (persiapan studio, persiapan diri, evaluasi diri) — panel informasi tanpa checklist (`tugasAwalEvalEnd` = 28 NOV).
- **29 NOV 2026**: seluruh 163 tugas Tugas Awal dipindah ke tanggal ini (`tugasAwalExecStart/End` = 29 NOV). ID, urutan, dan status centang lama TIDAK berubah.
- **30 NOV 2026** kini HANYA upload konten: salinan 163 tugas ("pengulangan") dihapus dari tampilan; tiap akun (11) berisi Persiapkan kostum → Persiapkan latar belakang → Upload konten (33 checklist; ID baru `p30.k.*`, `p30.l.*`; `u30.*` dipertahankan). Seluruh bagian terkunci sampai 30 NOV.
- Data lama `r30.*` di `mcfa_task_awal_day30_v1` tidak dihapus (tersimpan, tidak dihitung). Pemeriksaan bawaan `mcfaSelfCheck()` dan `MCFA_TUGAS_AWAL.selfCheck()` diperbarui. Build dinaikkan ke 20261129.1.





## 20261127.7 — 27 NOV 2026 · KEPUTUSAN PENGGUNA: jadwal Fase 3/4 dikonfirmasi + milestone 1 tahun = 21 NOV 2027
- Dikonfirmasi pengguna: Fase 3 sampai **1 SEP 2027** dan Fase 4 mulai **2 SEP 2027** (sesuai build .6; tidak ada perubahan). Fase 1–4 = 70/30/175/80 hari, Global Day 0–69 / 70–99 / 100–274 / 275–354, total 355.
- Milestone "1 YEAR BARONGSUKMA PROGRESS" tetap **21 NOV 2027** (`BARONG_PROGRAM.milestones` kini membaca `MCFA_CORE.stage2Start`; sebelumnya dihitung DAY 0 + 365 = 1 DES 2027). Tampil sebagai Global Day 355 (hari pertama Siklus 1). Pemeriksaan bawaan `_barongValidate()` diubah dari "tepat DAY 365" menjadi "= 21 NOV 2027 (Global Day 355)".
- Satu-satunya perubahan kode: 2 baris di `12-app-core-intro-canvas.js` (+ nomor build 20261127.7 di index.html, sw.js, assets.json, 00-data-migration.js, README.md). Tidak ada perubahan data tersimpan, kunci, skema, tampilan, atau fitur lain.
- Diuji (Chromium, 8 tanggal: 30 NOV, 1 DES 2026; 10 MAR, 1 SEP, 2 SEP, 20 NOV, 21 NOV, 1 DES 2027): 0 galat JS, `mcfaSelfCheck()` dan `MCFA_TUGAS_AWAL.selfCheck()` kosong, validasi Barongsukma OK (70/30/175/80), milestone tampil 21 NOV 2027 ("21 NOVEMBER 2027 · Global Day 355"; status "HARI INI/TERCAPAI" menyesuaikan tanggal). `node --check` semua JS dan JSON lolos. Belum diuji: Android sungguhan, Firebase/Cloud sungguhan, pembaruan Service Worker di perangkat lama.

## 20261127.6 (tanpa perubahan kode) — 27 NOV 2026 · BAGIAN 7–8: validasi menyeluruh dan paket final
- Tidak ada berkas aplikasi (HTML/CSS/JS/JSON/gambar) yang diubah; build tetap 20261127.6. Hanya CHANGELOG, TESTING, dan BELUM-SELESAI yang diperbarui.
- Dijalankan: `node --check` semua JS; 12 tanggal di Chromium (galat JS 0, `mcfaSelfCheck()` dan `MCFA_TUGAS_AWAL.selfCheck()` kosong, 0 ID ganda, 0 scroll horizontal); tanggal fase diperiksa ulang mandiri; urutan Bagian 1–8 + 30 NOV; 163 tugas (3/2/3/2/4/3/36/110) dan 174 di blok 30 NOV; Running di Bagian 4 dengan ID `s1.a04`; centang/batal/reload/ketuk cepat dengan dua penyimpanan terpisah; ekspor → impor ke profil kosong; konsistensi `index.html` / `sw.js` / `assets.json`. Rincian di TESTING.md.
- Belum diuji: Android sungguhan, Safari/iOS, Firebase/Cloud sungguhan, tengah malam nyata, pembaruan Service Worker di perangkat lama.
- Catatan: jadwal Fase 3/4 mengikuti revisi build .6 (Fase 3 sampai 1 SEP 2027, Fase 4 mulai 2 SEP 2027), bukan 31 AGU / 1 SEP seperti di berkas instruksi awal.

## 20261127.6 — 27 NOV 2026 · BAGIAN 6 (revisi): tanggal Fase 3 dan Fase 4 Barongsukma
- Revisi permintaan pengguna (menggantikan tanggal Fase 3 dan 4 pada entri 20261127.5): FASE 3 Bulking Teratur **11 MAR – 1 SEP 2027** (175 hari, Global Day 100–274, BB 70 → 100) · FASE 4 Cutting **2 SEP – 20 NOV 2027** (80 hari, Global Day 275–354, BB 100 → 85). Fase 1 (1 DES 2026 – 8 FEB 2027, 70 hari) dan Fase 2 (9 FEB – 10 MAR 2027, 30 hari) tidak berubah; total tetap 355 hari, tersambung tanpa celah/tumpang tindih; siklus lanjutan tetap 21 NOV 2027.
- `BARONG_PROGRAM.phases` (`end` Fase 3, `start` Fase 4) + pemeriksaan bawaan (`BARONG_EXPECTED_DAYS` 100–274 / 275–354, `BARONG_EXPECTED_DUR` 70/30/175/80). Tidak ada perubahan lain; milestone 1 tahun tetap 1 DES 2027 (masih menunggu konfirmasi).
- Diuji (Node + Chromium, 9 tanggal termasuk 10/11 MAR, 31 AGU, 1/2 SEP, 20/21 NOV 2027): validasi bawaan OK, `mcfaSelfCheck()` dan `MCFA_TUGAS_AWAL.selfCheck()` kosong, 0 galat JS, profil Barongsukma menampilkan tanggal baru tanpa teks lama. Build dinaikkan ke 20261127.6.

## 20261127.5 — 27 NOV 2026 · BAGIAN 6: Program Barongsukma 4 fase (sumber data utama `BARONG_PROGRAM`)
- Jadwal resmi baru (satu sumber: `BARONG_PROGRAM.phases` di `12-app-core-intro-canvas.js`; semua tampilan membaca dari sana): FASE 1 Bulking Teratur 1 DES 2026 – 8 FEB 2027 (70 hari, Global Day 0–69, BB 55 → 75 KG, TB 171–172 CM) · FASE 2 Cutting Teratur 9 FEB – 10 MAR 2027 (30 hari, GD 70–99, BB 75 → 70, TB 172–173) · FASE 3 Bulking Teratur 11 MAR – 31 AGU 2027 (174 hari, GD 100–273, BB 70 → 100, TB 173–175) · FASE 4 Cutting 1 SEP – 20 NOV 2027 (81 hari, GD 274–354, BB 100 → 85, TB 175). Total 355 hari, tersambung tanpa celah dan tanpa tumpang tindih; siklus lanjutan tetap mulai 21 NOV 2027 (menyambung dengan Fase 4).
- Global Day 0 kini = 1 DES 2026 (`day0` membaca `MCFA_CORE.workoutStart`, sama dengan Workout/Running DAY 1), bukan lagi `projectStart` (21 NOV 2026). `projectStart`, `tugasAwalEnd`, `contentStart`, DAY proyek, Tahap 1/2/3, dan 30 NOV (hari pengulangan + upload konten) TIDAK diubah. Sebelum 1 DES 2026 Barongsukma tampil "BELUM DIMULAI" (jalur yang memang sudah ada).
- Pemeriksaan bawaan `_barongValidate()` diperbarui ke angka baru (`BARONG_EXPECTED_DAYS` 0–69 / 70–99 / 100–273 / 274–354, `BARONG_EXPECTED_DUR` 70/30/174/81, `BARONG_EXPECTED_BB` Fase 1 = 55 → 75); Fase 1 wajib mulai = `workoutStart`; "Global Day 0" diperiksa terhadap `workoutStart`.
- Berat Fase 1 diubah 54 → 55 KG sesuai instruksi (Fase 2–4 tidak berubah). Tinggi badan tiap fase dipertahankan.
- Teks turunan yang ikut diperbarui: deskripsi akun Barongsukma ("1 DESEMBER 2026 (DAY 0) sampai 20 NOVEMBER 2027 (DAY 354)"), kartu "DAY 0→354", kartu "RENTANG PROGRAM" (`44-stats-info.js`: kini "1 DES 2026 sampai 20 NOV 2027", dibaca dari `workoutStart`). Kartu "Target Berat Awal → Akhir" sebelumnya masih tertulis `57→85kg` (angka lama yang tidak ikut terganti pada pembaruan 23 NOV); kini `55→85kg`.
- KEPUTUSAN YANG PERLU DIKONFIRMASI: milestone "1 YEAR BARONGSUKMA PROGRESS" tetap dihitung tepat 365 hari setelah Global Day 0, jadi bergeser dari 21 NOV 2027 ke **1 DES 2027** (Global Day 365; jatuh di SIKLUS 1 — BULKING). Bila ingin tetap 21 NOV 2027, ubah satu baris `milestones` dan syarat "tepat 365 hari" di `_barongValidate()`.
- Tidak ada perubahan pada data tersimpan, kunci penyimpanan, skema (`MCFA_MIGRATE.SCHEMA` tetap 2), tampilan, warna, navigasi, atau fitur lain. Notifikasi pergantian fase memakai kunci fase (`p1`–`p4`) yang tidak berubah.
- Build dinaikkan ke 20261127.5 (index.html, sw.js, assets.json, 00-data-migration.js, README.md).

## 20261127.4 — 27 NOV 2026 · BAGIAN 5: Workout DAY 1 dan Running DAY 1 = 1 DES 2026
- `MCFA_CORE` mendapat `workoutStart` = 2026-12-01 dan `runningStart` (diturunkan dari `workoutStart`, jadi tidak mungkin berbeda). `MCFA_WORKOUT` mendapat `workoutStart`, `runningStart`, `workoutDay(tgl)`, `runningDay(tgl)`, `workoutStarted(tgl)`, `runningStarted(tgl)` (1 = 1 DES 2026; ≤ 0 = belum dimulai).
- Temuan: aplikasi tidak punya tanggal DAY 1 workout terpisah; jadwal Angkat Beban/Running/Strength dibaca dari `MCFA_WORKOUT` dan checklist rutinnya memang baru bisa dicentang mulai HARI 1 Kegiatan Sehari-hari (1 DES 2026). Perilaku itu tidak diubah — kini tanggalnya tercatat eksplisit di satu sumber dan diperiksa `mcfaSelfCheck()` (8 pemeriksaan baru: Workout = Running = 1 DES 2026, = HARI 1 rutin, 30 NOV tidak bergeser, DAY 0 pada 30 NOV, DAY 1 pada 1 DES, 1 DES 2026 = Running).
- Tidak ada tampilan, teks tugas, ID, atau data tersimpan yang diubah. 30 NOV 2026 tetap hari pengulangan dan upload konten.
- Build dinaikkan ke 20261127.4.

## 20261127.3 — 27 NOV 2026 · BAGIAN 3: "Pemanasan Running Pertama (1)" pindah ke Pemanasan Workout
- Bagian 1 — Memulai Hari kini: Makan · Buat M.C.F.A Project · Buat jadwal olahraga baru (3 tugas). Bagian 4 — Pemanasan Workout kini: Pemanasan Workout Pertama (1) · Pemanasan Running Pertama (1) (2 tugas). Total tetap 163 (juga 163 di blok pengulangan 30 NOV).
- ID tugas Running DIPERTAHANKAN (`s1.a04`, dan `r30.s1.a04` di 30 NOV) lewat entri `{n, k}` di `48-tugas-awal.js`; karena itu status centang yang sudah tersimpan ikut pindah, tanpa migrasi dan tanpa tugas ganda. Progres bagian dihitung dari bagian barunya (1: 3/3, 4: 1/2 bila Running sudah dicentang). `EXPECT` diperbarui: s1 = 3, s4 = 2.
- Build dinaikkan ke 20261127.3.

## 20261127.2 — 27 NOV 2026 · BAGIAN 2: urutan bagian halaman Aktivitas (Tugas Awal)
- Urutan baru: 1 Memulai Hari · 2 Pembersihan Rumah · 3 Bereskan Kamar Sendiri · 4 Pemanasan Workout · 5 Pembaruan Diri · 6 Pedoman Kehidupan · 7 Pembersihan Studio · 8 Persiapan Identitas dan Branding · lalu 30 NOV Hari Pengulangan (urutan yang sama juga berlaku di blok pengulangan 30 NOV).
- Hanya posisi dan nomor tampilan (BAGIAN n, 5.1 dst.) yang berubah. ID bagian (s1–s8), ID tugas, isi, nama, kategori, subkategori, dan 163 tugas TIDAK diubah, sehingga status centang yang tersimpan tetap menempel pada tugas yang sama.
- Build dinaikkan ke 20261127.2.

## 20261127.1 — 27 NOV 2026 · BAGIAN 1: periode kartu TUGAS AWAL MC FATHUL ADZIM
- Kartu Tugas Awal: chip periode kini 27–29 NOV 2026 (EKSEKUSI), chip hari DAY 7–9, ditambah satu baris keterangan "21–26 NOV 2026 = EVALUASI PEMBUATAN PROJECT · 27–29 NOV 2026 = EKSEKUSI". Chip usia tetap 22 TAHUN.
- `MCFA_CORE` mendapat 3 kunci tampilan baru (`tugasAwalEvalEnd`, `tugasAwalExecStart`, `tugasAwalExecEnd`) + 4 pemeriksaan di `mcfaSelfCheck()`. `projectStart` (21 NOV 2026), `tugasAwalEnd`, `contentStart` (30 NOV 2026), DAY, Tahap, dan total 1.096 hari TIDAK diubah.
- 30 NOV 2026 tetap HARI PENGULANGAN (163 tugas + upload konten, penyimpanan terpisah). Catatan di blok itu kini menyebut "27–29 NOVEMBER".
- Build dinaikkan ke 20261127.1 (index.html, sw.js, assets.json, 00-data-migration.js, README.md).

## 20261124.1 — 24 NOV 2026 · FINALISASI, TAHAP 2: FINAL BUILD (tanpa perubahan kode aplikasi)
- Nomor build dinaikkan dari `20261123.7` (versi terakhir yang benar-benar ada di proyek) ke `20261124.1` di SELURUH tempat yang membawa versi: 56 `?v=` di `index.html`, `BUILD` + seluruh daftar precache di `sw.js` (nama cache menjadi `mcfa-v4-20261124.1-static`), `build` di `assets.json`, `BUILD` di `00-data-migration.js`, dan `README.md`. Tidak ada rujukan `20261123.7` tersisa di berkas aktif. Perbandingan dengan paket Tahap 1 (sebelum dokumen diperbarui): hanya 5 berkas itu yang berbeda dan selisihnya hanya nomor versi; semua CSS, JavaScript, gambar, ikon, `manifest.json`, dan `atlas_redesign.html` identik byte demi byte.
- Pemeriksaan akhir (dijalankan): 47 berkas JS lolos `node --check`; `assets.json` dan `manifest.json` valid; 75 rujukan lokal `index.html`, 81 berkas di `sw.js`, ikon manifest, dan 16 gambar (bytes + md5) cocok dengan disk; daftar CSS/JS di `assets.json` sesuai dengan yang dimuat `index.html` (`19-cloud-account-sync.js` dimuat dinamis dengan `?v=20261124.1`).
- Pembaruan dari build lama (Chromium, profil sementara): cache `20261123.7` terhapus, hanya `mcfa-v4-20261124.1-static` (82 entri, 0 rujukan lama); semua 56 JS/CSS yang dimuat berversi `20261124.1`; data uji pengguna utuh; mode offline berjalan; 0 galat JS. Tampilan di 360×800, 390×844, dan 1280×800 pada 30 NOV 2026, 1 DES 2026, 20 NOV 2029: 0 scroll horizontal, 0 ID ganda, 0 gambar rusak, 0 galat, `mcfaSelfCheck()` dan `MCFA_TUGAS_AWAL.selfCheck()` kosong, nomor hari sesuai (DAY 1 = 21 NOV 2026; DAY 9 = 29 NOV; DAY 10 = 30 NOV; DAY 11 = 1 DES; DAY 1.096 = 20 NOV 2029); 30 NOV = 337 checkbox (163 + 163 + 11).
- Dokumentasi diperbarui sesuai kondisi sebenarnya: README, TESTING (bagian Tahap 2 dengan status PASS/NOT TESTED), DATABASE (tidak ada perubahan kunci/skema), BELUM-SELESAI.
- Tidak ada bug baru, tidak ada perbaikan kode, tidak ada migrasi skema (`MCFA_MIGRATE.SCHEMA` tetap 2), tidak ada data pengguna yang disentuh atau dihapus. Belum diuji: HP Android sungguhan, Safari/iOS, Firebase/Cloud sungguhan, pergantian tengah malam nyata, impor ke perangkat berisi data berbeda (lihat TESTING.md bagian D).

## 20261123.7 — 23 NOV 2026 · TUGAS AWAL: 30 NOV = HARI PENGULANGAN SELURUH TUGAS + UPLOAD KONTEN DI SETIAP BRANDING
- `48-tugas-awal.js`: di bagian bawah kartu Tugas Awal ditambah blok **"30 NOVEMBER 2026 — HARI PENGULANGAN"** (hari ke-10, hari terakhir Tugas Awal, hari pertama upload konten). Isinya (A) salinan LENGKAP seluruh 163 tugas — 8 bagian, subkategori, grup, dan checklist, nama dan urutan identik dengan daftar asli (ID `r30.<idAsli>`) — lalu (B) bagian baru **UPLOAD KONTEN DI SETIAP BRANDING**: 11 checklist, satu per akun terdaftar di M.C.F.A STUDIO (dibaca dari `AKUN`; 10 branding + akun utama MC FATHUL ADZIM; tidak ada akun baru), ID `u30.<akun>`.
- Penyimpanan TERSENDIRI `mcfa_task_awal_day30_v1` (bentuk sama dengan `mcfa_task_awal_day1_v1`; waktu centang tersimpan per item; baris waktu + "Riwayat 30 NOV" tampil di kartu; `MCFA_TUGAS_AWAL.history30()`). Daftar asli (163 tugas, `mcfa_task_awal_day1_v1`, ID, nama, urutan) TIDAK diubah; kedua penyimpanan tidak saling menimpa. Tidak menulis ke Content Book, `mcfa_konten_*`, maupun Konten Terbit.
- Checklist upload terkunci sebelum `MCFA_CORE.contentStart` (30 NOV 2026), sama dengan aturan "Sudah Upload"; 163 tugas pengulangan tidak dikunci (sama dengan daftar asli). Tanggal mulai/akhir proyek tidak diubah.
- `00-data-migration.js`: kunci day30 terdaftar sebagai `aktif` + validasi bentuk; `09-tugas-awal.css`: gaya blok 30 NOV. Build dinaikkan ke 20261123.7 (index.html, sw.js, assets.json, 00-data-migration.js, README).
- Diuji di Chromium (390 px, Asia/Jakarta, jam dipalsukan 29 & 30 NOV 2026): 262 label (judul, grup, tugas) daftar asli = pengulangan; 337 checkbox (163 + 163 + 11), 0 ID ganda, `selfCheck()` kosong, 0 galat JS; centang day30 hanya mengubah `mcfa_task_awal_day30_v1`, centang asli hanya `mcfa_task_awal_day1_v1`; bertahan setelah muat ulang; gagal simpan → status tetap; ketuk cepat aman; data day30 rusak → dikarantina; 0 px scroll horizontal. Belum diuji: HP Android sungguhan, Firebase/cloud sungguhan, pembaruan Service Worker di perangkat lama.

## 20261123.6 (tanpa perubahan kode) — 23 NOV 2026 · PEMBARUAN FINAL, TAHAP 8: referensi, tampilan, dan dokumen
- Audit teks lama: grep seluruh *.js, *.css, index.html, atlas_redesign.html, manifest.json, assets.json, README/DATABASE/BELUM-SELESAI untuk 23 NOV / 22 NOV 2026, 1.094, 63.452, 363 hari, 726 slot, 21–22 NOV, DAY 1–2, dan angka BB lama (57–77, 77–75, 75–110, 110–85). Hasil: tidak ada yang tersisa sebagai data aktif (sisa hanya catatan sejarah di CHANGELOG/TESTING/BELUM-SELESAI yang diberi label "tidak berlaku"; "110" di `04-core-timeline.js` adalah koordinat SVG).
- Sapuan Chromium sungguhan (Playwright, layar HP 390 px, zona Asia/Jakarta, jam dipalsukan 21 NOV 2026, 30 NOV 2026, 2 DES 2026, 20 NOV 2029): membaca SELURUH teks DOM (termasuk bagian tersembunyi) setelah memuat, membuka 5 halaman (Aktivitas, Identitas, Kehidupan, Karier, Keuangan) dan 11 profil akun. Hasil: 0 teks lama, 0 galat JavaScript, 0 ID elemen ganda, 0 px scroll horizontal pada keempat tanggal. Kontrol positif: teks lama yang sengaja disisipkan (23 NOV 2026, 63.452, 75 → 110) terdeteksi oleh pemindai yang sama. Angka baru tampil: 62.988 slot, 1.086 hari, "1 DESEMBER 2026", PROJECT DAY 11, "DAY 1 = SENIN, 30 NOVEMBER 2026" (CONTENT DAY 3 pada 2 DES), Tugas Awal "21 NOVEMBER 2026 – 30 NOVEMBER 2026 · DAY 1–10"; `BARONG_PROGRAM.phases` = 54→75 | 75→70 | 70→100 | 100→85 dan profil Barongsukma menampilkan "BB 54 → 75 KG".
- Dokumen yang ternyata tidak sesuai kenyataan dan DIPERBAIKI: README (rentang modul JS "00–47" → "00–50"; bagian "Halaman Aktivitas" menyebut "hanya satu program" padahal ada Tugas Awal + Kegiatan Sehari-hari), DATABASE (baris `ba_*` dan paragraf penghapusan tidak menyebut penghapusan `ba_*` sebelum 21 NOV 2026; kunci 21–22 NOV kini disebut), TESTING (judul masih "build 20261117.8"), `assets.json` (catatan masih menyebut folder bernomor 01–14, padahal berkas datar di root; seluruh 71 entri ada di disk, seluruh 74 berkas yang dirujuk `index.html` ada). Tidak ada berkas kode yang berubah; build tetap `20261123.6`.
- Belum diperiksa: overlay Content Book, modal Official History, dan Studio per tab TIDAK dibuka satu per satu di browser (teks sumbernya tercakup grep, bukan sapuan tampilan); HP Android sungguhan; Firebase sungguhan.

## 20261123.6 (tanpa perubahan kode) — 23 NOV 2026 · PEMBARUAN FINAL, TAHAP 7: perlindungan data lama (audit + uji; hasil: tidak ada kode yang perlu diubah)
- Audit kode (grep seluruh *.js dan index.html): TIDAK ada pemanggilan `localStorage.clear()` (hanya disebut di komentar sebagai larangan). Semua `removeItem` hanya ada di tiga tempat: (a) pembersihan program lama yang resmi dihentikan (`MCFA_MIGRATE.purge`, daftar tetap), (b) pemulihan/rollback (migrasi, impor, sinkron Content Book, renovasi), (c) pembungkus cloud yang hanya menjadwalkan backup. Tidak ada `sessionStorage`/`indexedDB`. Tidak ada kunci penyimpanan baru: semua nama berawalan `mcfa-` yang tidak ada di registri ternyata ID elemen, kelas CSS, nama event, nama berkas unduhan, atau nama cache Service Worker (Service Worker hanya menghapus cache `mcfa-*` lama, tidak menyentuh localStorage).
- Diuji (simulasi Node memuat `00-data-migration.js` apa adanya, penyimpanan buatan, 30 pemeriksaan, semua lulus): ba_* 21 NOV dan 23 NOV–1 DES tetap utuh, ba_* 20 NOV dihapus; `mcfa_task_awal_day1_v1` (termasuk ID tak dikenal) identik; Studio, Content Book, Keuangan, Renovasi, foto, preferensi, Pencapaian Karier, dan kunci asing tidak berubah; kunci program lama (daftar PURGE) terhapus; `mcfa_tahap1_*` hanya dinormalkan bila perlu (followers teks → angka, riwayat tetap utuh; data yang sudah normal tidak ditulis ulang); salinan pengaman dibuat sebelum migrasi; langkah yang merusak data ditangkap validasi dan dikembalikan dari salinan; salinan pengaman gagal disimpan → migrasi dibatalkan tanpa mengubah data; data bertanda versi lebih baru → diblokir; data rusak disalin ke karantina dengan aslinya utuh; dijalankan dua kali → hasil identik (idempoten); `restoreSnapshot()` memulihkan isi sebelum migrasi.
- Dibaca (tidak dijalankan di browser pada tahap ini): jalur ekspor/impor JSON (`30-local-backup-json.js`: validasi struktur, salinan pengaman tanpa bersarang, tiap tulis diverifikasi, gagal → semua kunci dikembalikan) dan cloud (`19-cloud-account-sync.js`: kunci lokal-saja tidak ikut, versi struktur lebih baru ditolak, salinan pengaman sebelum pemulihan, batas ±950 KB). Keduanya memakai `MCFA_MIGRATE.purge.test` yang sama.
- KEPUTUSAN PENGGUNA 23 NOV 2026 ("hapus aja data lamanya"): penghapusan otomatis dipertahankan seperti adanya. `MCFA_MIGRATE.purge` menghapus checklist `ba_*` bertanggal SEBELUM 21 NOV 2026 (keputusan pengguna 17 NOV 2026). Itu satu-satunya penghapusan data aktivitas dan bertentangan secara harfiah dengan "pertahankan seluruh data Kegiatan Sehari-hari" di Tahap 7; Tidak ada perubahan kode.
- Tidak ada migrasi skema (`MCFA_MIGRATE.SCHEMA` tetap 2). Tidak ada berkas kode yang berubah; build tetap `20261123.6` (hanya CHANGELOG.md, TESTING.md, BELUM-SELESAI.md).

## 20261123.6 — 23 NOV 2026 · PEMBARUAN FINAL, TAHAP 6: followers, subscribers, dan pencapaian (satu sumber aktual per akun)
- Audit: angka aktual tiap akun hanya ada di SATU tempat, `mcfa_tahap1_<akun>` (dibaca lewat `MCFA_STUDIO.load`); profil akun, dashboard Studio, hub akun, profil KP.CIHUY, peta Karier, dan buku pencapaian membaca dari sana (tidak ada angka statis/ganda; `followers:0` di modul 31/45 hanya penampung penjumlahan). Diuji di Chromium sungguhan (jam 2 DES 2026, layar 390 px): simpan via form modal akun → tersimpan, profil & Studio & Karier berubah, riwayat (nilai lama → baru, selisih, waktu) tercatat, bertahan setelah reload, pencapaian 'tercapai' tercatat saat angka ≥ target.
- Aturan kategori tidak berubah dan terbukti: SOLO tetap bertarget; Persona (MC FATHUL ADZIM) dan Kolaborasi (KP.CIHUY) hanya dicatat ("dicatat, tanpa target"), target 0, tidak masuk agregat maupun buku pencapaian. Target followers/subscribers/konten TIDAK diubah.
- BUG DIPERBAIKI (`12-app-core-intro-canvas.js` → `_t1Save`): form yang sudah terbuka lalu basi (tab/halaman lain menyimpan angka lebih baru) mengirim ulang SEMUA kolom, sehingga menyimpan satu kolom menimpa kolom lain dengan nilai basi (uji: followers 500 → kembali 100 saat tab lain menyimpan subscribers) dan mencatat perubahan palsu di riwayat. Kini hanya kolom yang benar-benar diubah pengguna (`value !== defaultValue`) yang dikirim.
- BUG DIPERBAIKI (`MCFA_STUDIO.parse`): "1,5" tersimpan diam-diam sebagai 15 dan "12.34" sebagai 1.234. Kini hanya digit atau pemisah ribuan yang sah (1234 · 1.234 · 1,234 · 1 234); selain itu ditolak dengan pesan "Angka tidak valid … (contoh 1.234)" dan tidak ada yang disimpan.
- BARU: perubahan angka/target dari TAB LAIN kini memicu pembacaan ulang semua tampilan (`storage` → `mcfa:data`); form modal akun digambar ulang hanya bila tidak sedang diedit (draf ketikan tidak hilang). Sebelumnya form di tab kedua tetap menampilkan angka lama.
- Diverifikasi tanpa perubahan kode: gagal simpan (setItem ditolak) → penyimpanan identik, pesan "Gagal menyimpan", tidak ada sukses palsu; kegagalan buku pencapaian sudah ditangani sejak Tahap 5.
- Tidak ada migrasi skema (`MCFA_MIGRATE.SCHEMA` tetap 2). Build `20261123.6` (index.html, sw.js, assets.json, 00-data-migration.js, README.md).

## 20261123.5 — 23 NOV 2026 · PEMBARUAN FINAL, TAHAP 5: integrasi aktivitas ⇄ seluruh akun M.C.F.A STUDIO (satu kejadian, simpan aman)
- Audit alur Content Book → Siap Upload → Produksi Konten → Terbit → akun → Studio → Karier (Chromium sungguhan, jam 2 DES 2026 Asia/Jakarta, layar 390 px). Terbukti SATU catatan: hanya `mcfa_konten_<akun>` (item ber-`cbId`) yang ditulis saat terbit; profil akun ("KONTEN DIUNGGAH 1 / 2 · 50%"), Sistem Posting, dashboard Studio, peta Karier ("Total 1 konten"), dan buku pencapaian membaca dari catatan itu. Satu-satunya kunci baru: `mcfa_career_ach_v1` (buku pencapaian turunan, sudah ada sejak Bagian 10). Sinkron diulang 4×: hasil identik.
- BUG DIPERBAIKI (`50-content-sync.js`, langkah 4 → transaksi): bila akun tujuan naskah diganti SEBELUM terbit dan penulisan akun tujuan gagal, akun asal sudah terlanjur ditulis → item hilang dari KEDUA akun, lalu dibuat ulang dengan ID baru (riwayat produksi asli hilang). Kini: tiap tulis dibaca-ulang & diverifikasi; akun yang MENAMBAH item ditulis lebih dulu; bila satu saja gagal, semua akun yang sudah tertulis dikembalikan ke salinan mentah semula (hanya bila memang berubah), `mcfa:data` dikirim sekali agar tampilan membaca kondisi nyata, `pubIdx` dibangun dari penyimpanan nyata (bukan memori), dan satu pesan gagal ditampilkan (tidak berulang sampai ada sinkron yang berhasil). Terbukti pada dua arah: tujuan gagal → keadaan sama persis dengan awal; sumber gagal (tujuan sempat tertulis) → tujuan dipulihkan; setelah penyimpanan pulih item pindah dengan ID & riwayat yang SAMA, tanpa duplikat.
- BUG DIPERBAIKI (`47-career-achievements.js` → `evaluate`): bila buku pencapaian gagal disimpan, hanya `console.warn` — tanpa pesan dan tanpa percobaan ulang, sehingga Karier tertinggal dari konten yang sudah terbit sampai ada peristiwa data berikutnya. Kini: waktu kejadian ASLI diingat (`pend`) sehingga percobaan ulang tidak menggeser waktu pencapaian, pengguna diberi pesan satu kali, dan dicoba lagi otomatis maks 3× (jeda 2,5 dtk, 5 dtk, 7,5 dtk). Terbukti: pencapaian tercatat otomatis setelah penyimpanan pulih, dengan waktu ≤ waktu terbit.
- Diverifikasi tanpa perubahan kode: gagal simpan saat TERBIT (`_toggleKonten`) → status tetap "siap", statistik/Karier tidak berubah, pesan gagal tampil; batal terbit → akun/Studio turun, buku pencapaian mencatat "dikoreksi" (riwayat tidak dihapus); terbit lagi → "tercapai" baru.
- Tidak ada migrasi skema (`MCFA_MIGRATE.SCHEMA` tetap 2). Followers/Subscribers (Tahap 6) belum disentuh. Build `20261123.5` (index.html, sw.js, assets.json, 00-data-migration.js, README.md).

## 20261123.4 — 23 NOV 2026 · PEMBARUAN FINAL, TAHAP 4: integrasi Content Book ⇄ Produksi Konten ⇄ Konten Terbit
- Audit alur Content Book → Siap Upload → Produksi Konten → Terbit (diuji di Chromium sungguhan dengan 10 naskah, satu per akun, + draf + arsip). Identitas tunggal: ID naskah Content Book (`t.id`) = `cbId` pada item konten akun; pemetaan 10 akun `barongsukma, okk, zona, alley, lol, monkipedia, ayla, kpc, cne, fathulmeme` = acc1…acc10 terbukti benar (tidak ada konten nyasar ke akun lain).
- BUG DIPERBAIKI (`50-content-sync.js`, langkah 1 pembersihan duplikat): bila salinan non-terbit suatu naskah berada di akun yang diproses LEBIH DULU daripada salinan yang sudah terbit, salinan non-terbit itu tidak pernah dibuang (penanda `drop` ditulis ke entri indeks lama yang sudah diganti) → naskah sudah terbit tetapi MASIH muncul sebagai antrean. Kini salinan yang harus dibuang dicatat di daftar `drops` dan disaring pada putaran kedua; item yang sudah terbit tidak pernah dihapus. Terbukti: antrean BARONGSUKMA 1 → 0 pada skenario yang sama.
- BARU (`49-content-book.js` + `50-content-sync.js`): editor naskah kini menampilkan **Status** (DRAF / SIAP UPLOAD / dalam produksi / TERBIT / ARSIP, termasuk tanggal terbit dan akun penerbit) dan **Riwayat** (maks 8 terbaru, bisa dibuka) per naskah. Hanya MEMBACA item produksi bertaut (`MCFA_CB_SYNC.statusHtml`); tidak ada kunci/penyimpanan baru. Diperbarui otomatis setelah tiap sinkron.
- Diverifikasi tanpa perubahan kode: Siap Upload → tepat 1 item di akun benar dengan judul, tanggal produksi, dan ID yang sama; sinkron diulang 6× tetap 10 item; terbit → status `upload`, `doneDate`, `uploadKey`, riwayat 'Diupload' tercatat, statistik akun (`_postInfo`), Studio (`MCFA_STUDIO.konten` & agregat) dan pencapaian Karier (`MCFA_CAREER_ACH`) bertambah dari SATU catatan (tidak ada catatan terbit terpisah); tidak muncul lagi di antrean hari berikutnya; Siap Upload dimatikan sebelum terbit → keluar antrean, item & naskah tidak dihapus, kembali antre bila dinyalakan lagi; Siap Upload dimatikan / judul diubah / akun diubah SETELAH terbit → riwayat terbit tetap di akun penerbit, tidak ada catatan baru di akun tujuan baru; judul & akun diubah SEBELUM terbit → item ikut/pindah dengan ID sama, tanpa duplikasi; naskah diarsipkan → keluar antrean dan tidak kembali walau sinkron diulang.
- Tidak ada migrasi skema (`MCFA_MIGRATE.SCHEMA` tetap 2). Build `20261123.4` (index.html, sw.js, assets.json, 00-data-migration.js, README.md).

## 20261123.3 — 23 NOV 2026 · PEMBARUAN FINAL, TAHAP 3: penyempurnaan Kegiatan Sehari-hari
- Audit menyeluruh checklist rutin (diuji di Chromium sungguhan, layar HP 390 px, jam dipalsukan lewat Playwright): 58 pekerjaan (Pagi 22 · Siang 5 · Sore 5 · Boxing 6 · Malam 10 · Menjelang Tidur 10), semua `data-bk` unik, tidak ada item ganda; Produksi Konten tetap dihitung terpisah dari 58 tugas rutin. Nama, urutan, dan ID pekerjaan TIDAK diubah.
- BUG DIPERBAIKI (`10-activity-daily-calendar.js` → `_baRenderHistory`): persentase titik riwayat harian dihitung dari jumlah kunci yang pernah diklik, sehingga mencentang 1 dari 58 pekerjaan menampilkan **100%** (warna hijau penuh). Kini penyebut = 58 pekerjaan rutin yang nyata (`_baChecklistKeys`), hanya kunci pekerjaan yang ada dan bernilai true yang dihitung → 1/58 = 2%. Penyimpanan, progres harian/mingguan/keseluruhan, dan dashboard Tahap TIDAK berubah (sudah benar).
- Diverifikasi tanpa perubahan kode: centang langsung memperbarui progres (harian, hero, minggu 1/406, keseluruhan 1/62.988); batal centang mengembalikan semua angka; centang bertahan setelah reload; 10 klik cepat pada 10 item = 10 kunci; 2 klik beruntun pada 1 item = tidak berubah, tanpa data ganda; dua tab pada penyimpanan sama: kedua centang tersimpan (12 kunci) dan kedua tab sinkron lewat event `storage`; data HARI 2 dan HARI 3 tidak tercampur; tombol mundur berhenti di HARI 1 (1 DES 2026); gagal simpan (localStorage menolak tulis) → tampilan tidak berubah + pesan "Gagal menyimpan", pulih normal setelah penyimpanan berfungsi.
- Gerbang tanggal diverifikasi dengan data lama 23–30 NOV 2026 yang sengaja diisi: pada 25 NOV kalender dibuka di 1 DES (HARI 1), centang rutin diblokir, data lama tetap utuh (5 centang per hari) dan TIDAK dihitung (0 dari 62.988); pada 1 DES = HARI 1 dari 1.086 · PROJECT DAY 11; pada 20 NOV 2029 = HARI 1.086 dari 1.086 · PROJECT DAY 1.096 · LAST DAY, minggu terakhir 1 hari, tombol maju terkunci; 21 NOV 2029 dijepit ke HARI 1.086.
- Tidak ada migrasi skema (`MCFA_MIGRATE.SCHEMA` tetap 2). Build `20261123.3` (index.html, sw.js, assets.json, 00-data-migration.js, README.md).

## 20261123.2 — 23 NOV 2026 · PEMBARUAN FINAL, TAHAP 2: data BB program Barong Sukma
- `12-app-core-intro-canvas.js` → `BARONG_PROGRAM.phases` (SATU-SATUNYA sumber data BB; halaman profil akun, statistik, Barongsukma History, Tahap 1, Studio, dan halaman Akun hanya membaca `p.bb`): Fase 1 Bulking teratur **54 → 75 KG**; Fase 2 Cutting teratur **75 → 70 KG**; Fase 3 Bulking teratur **70 → 100 KG**; Fase 4 Cutting **100 → 85 KG**. `bb`, `bbFrom`, `bbTo` dan teks "Cutting dari 100 KG menuju 85 KG" diperbarui; `BARONG_EXPECTED_BB` = {p1:[54,75], p2:[75,70], p3:[70,100], p4:[100,85]}.
- `_barongValidate()` ditambah dua pemeriksaan kesinambungan: BB akhir tiap fase = BB awal fase berikutnya, dan BB akhir Fase 4 = `cycle.baseKg` (85). Uji negatif: data lama 110→85 ditolak validator.
- Tidak diubah: empat fase, tanggal tiap fase (21 NOV 2026 – 7 FEB 2027 / 8 FEB – 14 MAR 2027 / 15 MAR – 30 SEP 2027 / 1 OKT – 20 NOV 2027), durasi 79/35/200/51, Global Day 0 = 21 NOV 2026, siklus lanjutan 21 NOV 2027, TB, kategori & target akun. Tidak ada penyimpanan BB terpisah di localStorage (tidak ada migrasi data). Angka BB adalah catatan target program, bukan rekomendasi kesehatan; tidak ada program diet/latihan baru. Build `20261123.2`.

## 20261123.1 — 23 NOV 2026 · PEMBARUAN FINAL, TAHAP 1: sistem tanggal utama
- `04-core-timeline.js` (`MCFA_CORE`, satu-satunya sumber tanggal): `tugasAwalEnd` 2026-11-22 → **2026-11-30** (Tugas Awal 21–30 NOV 2026 = PROJECT DAY 1–10); `contentStart` 2026-11-23 → **2026-11-30** (DAY 1 posting semua akun = PROJECT DAY 10 = CONTENT DAY 1); `dailyActivityStart` 2026-11-23 → **2026-12-01** (HARI 1 Kegiatan Sehari-hari = PROJECT DAY 11). Tidak diubah: `projectStart`/`studioStart` 21 NOV 2026, `projectEnd` 20 NOV 2029 (DAY 1.096), batas Tahap 1/2/3.
- Turunan otomatis: Kegiatan Sehari-hari 1.094 → **1.086 hari** (58 tugas × 1.086 = **62.988** slot; minggu ke-156 hanya 1 hari); per Tahap 363+366+365 → **355+366+365**; posting Tahap 1 363 → **356 hari** (726 → **712** slot). `contentStart` kini berbeda dari `dailyActivityStart` (sebelumnya sama); modul lain membaca keduanya terpisah, tidak ada yang mengandaikan keduanya sama.
- `mcfaSelfCheck()` dan validasi `[POSTING]` (`12-app-core-intro-canvas.js`) diperbarui ke tanggal baru; uji baru: Tugas Awal 10 hari, DAY 9/10/11, CONTENT DAY 2 = 1 DES.
- Teks/komentar/fallback tanggal lama diperbarui: `10-activity-daily-calendar.js`, `12-app-core-intro-canvas.js`, `24-activity-stage.js`, `44-stats-info.js`, `45-kpc-profile.js`, `48-tugas-awal.js`, `09-tugas-awal.css`, `index.html` (hero Kegiatan Sehari-hari: "1 DESEMBER 2026 (PROJECT DAY 11)").
- Data TIDAK diubah/dihapus: 163 tugas Tugas Awal (ID, centang, riwayat), kunci `ba_*` 23–30 NOV 2026 tetap tersimpan (tidak dimuat/dihitung sebagai program rutin), konten/riwayat/akun/keuangan/preferensi. Tidak ada migrasi skema (`MCFA_MIGRATE.SCHEMA` tetap 2). README, DATABASE, BELUM-SELESAI, TESTING disesuaikan; build `20261123.1` (index.html, sw.js, assets.json, 00-data-migration.js).
- Uji: simulasi Node (lihat TESTING.md). Belum diuji di browser, HP Android sungguhan, atau Firebase sungguhan.

## 20261122.7 — 22 NOV 2026 · Kehidupan: panah ruangan renovasi & centang "tidak bisa diklik / mantul"
- AKAR MASALAH (`02-layout.css`): aturan lama `.goal-card:active { transform: scale(.985) !important }` (03-components.css) ikut mengecilkan SELURUH kartu tujuan setiap kali jari menekan di dalamnya, termasuk daftar ruangan renovasi yang panjang (hingga ±10.000 px bila banyak ruangan terbuka). Antara sentuh dan klik isi kartu bergeser puluhan piksel (diukur 29–32 px), sehingga klik jatuh ke elemen lain (bilah progres / pembungkus) dan panah/centang tidak merespons. Kini kartu yang TERBUKA (`.goal-card.open`, `.lv-card.open`) tidak diskalakan/diangkat saat ditekan.
- `12-app-core-intro-canvas.js`: buka/tutup ruangan dan centang pekerjaan kini memakai pembaruan TERARAH (`renoPatch`: kelas `open`/`done` + angka & bilah progres), tidak lagi `innerHTML` ulang seluruh daftar tiap ketukan. Tambah/hapus pekerjaan memakai `renoRenderKeep` (posisi scroll dipertahankan, `behavior:'instant'` karena `html{scroll-behavior:smooth}`). Isi biaya aktual memakai pembaruan terarah juga. Penanda stabil `data-id` ditambahkan pada tiap item; ID, data (`mcfa_reno_v1`), urutan, dan 113 pekerjaan TIDAK berubah.
- `14-premium-upgrades.js`: pencegah zoom-ganda tidak lagi membatalkan klik pada `.rn-room` (ketukan cepat tidak tertelan). `02-layout.css`: `touch-action: manipulation` pada panah/centang renovasi, `overflow-anchor:none` pada ruangan.
- Uji (Chromium sentuh 360 px, CPU diperlambat 6× dan 12×): SEBELUM — 3 dari 6 ketukan panah hilang dan 1 dari 12 centang hilang; SESUDAH — 6/6 ruangan terbuka, 12/12 centang tercatat, scroll tidak bergeser, klik selalu jatuh pada tombol yang disentuh (selisih tinggi sentuh→klik = 0). Hasil pembaruan terarah identik dengan render penuh (ringkasan, chip, 6 ruangan, 113 item, biaya). Build `20261122.7`.

## 20261122.6 — 22 NOV 2026 · Tugas Awal = 21 NOV 2026 – 22 NOV 2026
- `04-core-timeline.js`: properti baru `MCFA_CORE.tugasAwalEnd = '2026-11-22'` (mulai = `projectStart`). Uji bawaan baru: Tugas Awal berakhir 22 NOV, = PROJECT DAY 1–2, dan tidak tumpang tindih dengan rutin/posting (berakhir tepat 1 hari sebelum 23 NOV).
- `48-tugas-awal.js`: kartu menampilkan "21 NOVEMBER 2026 – 22 NOVEMBER 2026", "DAY 1–2", "22 TAHUN" (tanggal & hari dibaca dari `MCFA_CORE`, usia pada hari mulai). `09-tugas-awal.css`: chip tanggal muat satu baris di layar ≥ 412 px, dan di layar sempit putus rapi di tanda "–".
- Tidak diubah: 163 tugas, ID, data `mcfa_task_awal_day1_v1`, kunci penyimpanan, Kegiatan Sehari-hari & posting (tetap 23 NOV 2026), total proyek 1.096 hari. Komentar/dokumen yang menyebut 22 NOV "hari kosong" diperbarui. Build `20261122.6`.

## 20261122.5 — 22 NOV 2026 · Pembersihan kode mati
- `12-app-core-intro-canvas.js`: fungsi `_kontenT6Controls` (panel dropdown status/jenis/jadwal per konten lama; tidak dipanggil sejak status dipusatkan di Content Book → Produksi Konten) dihapus. Pengendali data `_kontenSetJenis/_kontenSetStatus/_kontenSetJadwal` sengaja dipertahankan (data & logika lama utuh, hanya panelnya yang tidak lagi ada). Tidak ada perubahan perilaku yang terlihat.
- Uji ulang penuh setelah penghapusan: alur Content Book → Produksi → Akun, ketuk cepat Tugas Awal, ekspor→impor, pemeriksaan tanggal; tanpa error JS. Build `20261122.5`.

## 20261122.4 — 22 NOV 2026 · DAY 1 posting & Kegiatan Sehari-hari dipindah ke 23 NOV 2026
- `04-core-timeline.js`: `contentStart` dan `dailyActivityStart` = `2026-11-23` (PROJECT DAY 3). `projectStart` & `studioStart` tetap `2026-11-21`; akhir 20 NOV 2029; total proyek tetap 1.096 hari. Kegiatan Sehari-hari = 1.094 hari (363 + 366 + 365 per Tahap), 58 × 1.094 = 63.452 tugas; posting Tahap 1 = 363 hari → 726 slot (target 700/akun tidak berubah). Uji bawaan `mcfaSelfCheck` ikut diperbarui.
- `12-app-core-intro-canvas.js`: validasi `[POSTING]` kini 23 NOV = PROJECT DAY 3 (tepat 2 hari setelah DAY 1 project). `44-stats-info.js`, `45-kpc-profile.js`, `index.html`: label & teks cadangan.
- `50-content-sync.js` (1b): item antre Produksi Konten yang terjadwal sebelum 23 NOV digeser ke tanggal valid pertama (idempoten, riwayat ditambah). Item yang sudah terbit & data `ba_2026_11_22` TIDAK dihapus, hanya tidak dihitung.
- 22 NOV 2026 kini hari tanpa program rutin & posting (kalender rutin dibuka di 23 NOV). Tugas Awal tetap 21 NOV (163 tugas), tidak berubah.
- Dokumen: README, DATABASE, TESTING, CHANGELOG diperbarui. Build `20261122.4`.

## 20261122.3 — 22 NOV 2026 · ID SVG ganda (Official History)
- `04-core-timeline.js`: setiap ilustrasi Official History kini memakai akhiran unik pada SELURUH id (`id="x"`, `url(#x)`, `href="#x"`) lewat `mcfaOhUniq`, sehingga ilustrasi yang sama boleh tampil di beberapa tempat tanpa id ganda (`hs8`, `hg8`, `hsl8`, `hs9`, `hg9`, `hs10`, `hg10`).
- Catatan jujur: perubahan ini sudah ada di salinan kerja saat saya menguji (berkas berubah pukul 09:28 UTC, bukan dari perintah saya, dan tidak ada di zip yang kamu unggah). Saya memeriksa isinya (hanya penambahan `mcfaOhUniq`), mengujinya, lalu mempertahankannya.
- Uji: Chromium 390 px, tujuh halaman + Official History — 0 id ganda, 14 SVG ilustrasi, 489 rujukan `url(#…)` semuanya menemukan id tujuannya (0 menggantung), tanpa error JS.

## 20261122.2 — 22 NOV 2026 · Foto akun di Content Book
- `49-content-book.js`: foto akun ditampilkan di kartu 10 akun, header Daftar Isi, dan header editor naskah. Berkas fotonya SAMA dengan foto akun M.C.F.A PROJECT (`barongsukma.jpg`, `okk.jpg`, `zona.jpg`, `alley.jpg`, `lol.jpg`, `monkipedia.jpg`, `ayla.jpg`, `kpc.jpg`, `cne.jpg`, `fathulmeme.jpg`), dipetakan lewat ID akun proyek; gagal muat → foto disembunyikan, tidak ada ikon rusak.
- `10-content-book.css`: bingkai bulat + titik fokus per akun mengikuti `06-avatar-ring.css` (Zona Asumsi tampil utuh/`contain`).
- Tidak diubah: data Content Book (`mcfa-content-book-v2`), sinkron Produksi Konten, tanggal, target. Build `20261122.2`.
- Uji: Chromium 390 px — 10/10 foto termuat, header Daftar Isi berfoto, tanpa error JS. Belum diuji di HP Android sungguhan.

## 20261122.1 — 22 NOV 2026 · Langkah 4 & 5: Content Book terintegrasi → Produksi Konten → Akun
- **Content Book menjadi bagian aplikasi** (`49-content-book.js`, diturunkan langsung dari "mcfa-content-book-3 (1).html"; semua fitur asli dipertahankan: sampul + animasi buka, 10 akun, daftar judul, naskah banyak halaman, simpan otomatis, cari, favorit, arsip, duplikat, hapus + urungkan, pengaturan, cadangan/impor, uji bawaan). Dibuka sebagai overlay (tombol Kembali HP berfungsi). Penyimpanan tetap `mcfa-content-book-v2` — isi lama tidak disentuh. Pintu masuk: kartu "M.C.F.A CONTENT BOOK" di Aktivitas ▸ Kegiatan Sehari-hari (di atas Produksi Konten) dan tombol "Tulis naskah di Content Book" di tiap akun.
- **Pemetaan 10 akun** (tanpa akun ganda): barongsukma, okk, zona, alley, lol, monkipedia, ayla, kpc, cne, fathulmeme. MC FATHUL ADZIM tidak digabung dengan FATHUL AL MEME.
- **Sinkron satu sumber** (`50-content-sync.js`): judul Content Book (ID `t.id`) ⇄ item konten akun (`mcfa_konten_<akun>`, field baru `cbId`, `cbAcc`, `src:'cb'`). Idempoten, aman multi-tab; satu naskah = satu item; judul berubah ikut berubah; Siap Upload dimatikan sebelum terbit → keluar antrean (item & naskah tetap, tanpa duplikat saat dinyalakan lagi); duplikat `cbId` dibersihkan (yang sudah terbit tidak pernah dihapus); judul dihapus di Content Book → hanya antrean yang dilepas, yang terbit tetap.
- **Produksi Konten**: item dari Content Book muncul saat "Siap upload" dicentang (belum dihitung terbit); jadwal = hari ini tetapi tidak pernah sebelum 22 NOV 2026. Centang di Aktivitas = TERBIT (tercatat satu kali: `doneDate`, `uploadKey`, riwayat) → masuk daftar konten terbit akun & statistik/STUDIO via jalur lama (`status:'upload'`). Batal centang → kembali ke antrean, naskah & riwayat utuh. CNE PICTURE kini tampil di blok baru "Produksi Konten — Tambahan".
- **Centang Produksi Konten** memakai pola Langkah 6: SATU listener terdelegasi, penjaga per item, simpan dulu baru tampilan berubah, hanya SATU baris + angka blok yang diperbarui (tanpa `renderProduksiBlocks()` ulang; scroll tetap).
- **Daftar konten akun**: dropdown status (Ide/Produksi/Editing/Siap Upload/Terjadwal), jenis, jadwal, "Mulai Produksi", input tambah manual dan filter dihapus. Daftar hanya menampilkan konten TERBIT + statistik (Naskah / Antre Produksi / Terbit). Data lama tidak dihapus: draf lama yang belum diantrekan tampil di "Draf lama belum terbit" dengan tombol "Ke Produksi".
- **Langkah 5 (audit tanggal & posting)**: label/validasi posting sudah mengikuti 22 NOV 2026 dari Langkah 1; ditambah: tanggal produksi/jadwal otomatis dijepit ke `contentStart` (`_prodFirstKey`), penandaan terbit sebelum 22 NOV tetap ditolak. Hasil uji: 22 NOV = PROJECT DAY 2 = HARI 1 harian; 1.096 hari proyek / 1.095 hari rutin; 58 × 1.095 = 63.510; kapasitas 728 slot, target 700 tidak berubah.
- Backup/cloud: `mcfa-content-book-v2` ikut ekspor JSON & cloud (semua kunci); salinan pengaman `mcfa-content-book-v2-bak` hanya lokal (agar batas ±950 KB cloud terjaga). Kunci didaftarkan `aktif` di `00-data-migration.js`.
- Tidak diubah: tanggal resmi, target akun/tahap, Tugas Awal (163), checklist harian, Keuangan, Karier, Kehidupan, PWA. Build `20261122.1` (index.html, sw.js, assets.json, 00-data-migration.js, README.md).


## 20261121.3 — 21 NOV 2026 · Langkah 6: perbaikan menyeluruh bug checklist
Penyebab yang direproduksi (Chromium, sentuh Android 390×844, jam 22 NOV 2026) SEBELUM perbaikan: baris bergeser 33–97 px & lebar kartu 362→353 px saat ketukan; 84 mutasi DOM per ketukan; ketukan ke-3 pada rentetan cepat tidak merespons.
- **Akar masalah 1 — `:active` pada kartu induk** (`03-components.css`, `05-polish.css`): `.akt-hero-card:active { transform: scale(.975) }` menular ke semua induk, sehingga menekan checkbox di dalam kartu yang TERBUKA mengecilkan seluruh kartu. Kini hanya `.akt-hero-card:not(.open):active`.
- **Akar masalah 2 — animasi pada seluruh baris** (`01-main.css`, `03-components.css`, `10-activity-daily-calendar.js`): `.ba-item:active { scale }`, `baItemCheckPop` (scale+translate), `baItemUncheckShake`, `temaCheckBounce` pada baris, `transition: all` (+ spring) pada `.ba-item`/`.ba-cb`/`.ba-has-input`. Semua dihapus; animasi centang hanya `baCbPop` (0,22 dtk) pada ikon `.ba-cb`; transisi hanya `background-color`/`border-color`.
- **Akar masalah 3 — render ulang tiap ketukan**: `baUpdate()` memanggil `renderProduksiBlocks()` (membangun ulang blok Produksi Konten). Kini `baUpdate(true)` (ringan) tidak membangun ulang apa pun; progres mingguan/keseluruhan/riwayat digabung & ditunda 120 ms (satu kali per rentetan ketukan); teks angka hanya ditulis bila berubah; riwayat tidak di-`innerHTML` ulang bila sama; `_baDoneBetween` memo-kan hasil parse per hari; `24-activity-stage.js` menggabung penyegaran progres Tahap (dan mengabaikan klik di kartu Tugas Awal).
- **Akar masalah 4 — ketukan cepat ditelan** (`14-premium-upgrades.js`): handler `touchend` anti-double-tap memanggil `preventDefault()` pada ketukan kedua <300 ms pada `button` → klik tidak terjadi. Kini kartu Tugas Awal & `.ba-item` dikecualikan (zoom ganda dicegah `touch-action: manipulation`).
- **Mekanisme klik tunggal**: 58 `onclick="baToggle(this)"` inline dihapus → SATU listener `click` terdelegasi pada `#body-harian` (didaftarkan sekali, dijaga `__baBound`) + `keydown` Spasi/Enter. Item kini `role="checkbox"`, `tabindex="0"`, `aria-checked` (disinkronkan oleh `_baSetDone`). Tidak ada handler touch/pointer untuk centang.
- **Alur simpan aman**: `baSaveOne(key, want)` = baca penyimpanan → ubah SATU kunci (kunci lain dari tab lain dipertahankan) → tulis → verifikasi baca-ulang → BARU tampilan berubah → progres → umpan balik. Gagal = tampilan tetap + "Gagal menyimpan. Coba lagi."; animasi sukses tidak tampil. Penjaga `_baBusy[key]` mencegah satu item diproses dua kali. Data hari rusak dibangun ulang dari tampilan, bukan dari kosong.
- Tidak diubah (disengaja): blok Produksi Konten (`.ba-prod-item`) dan checklist modul lain (Kehidupan, Keuangan) — Produksi Konten akan disambungkan di Langkah 4–5.
- Build `20261121.3`.

## 20261121.2 — 21 NOV 2026 · Langkah 2 & 3: kartu TUGAS AWAL MC FATHUL ADZIM (163 checklist) + penyimpanan aman
- Baru `48-tugas-awal.js` + `09-tugas-awal.css`; `index.html` mendapat `<div id="tugasAwalCard">` TEPAT di atas kartu Kegiatan Sehari-hari (urutan: Tugas Awal → Kegiatan Sehari-hari).
- Kartu: identitas teal-emas, chip 21 NOVEMBER 2026 · DAY 1 · 22 TAHUN (tanggal & usia dari `MCFA_CORE.projectStart`), progres bar + persen + selesai/belum otomatis; tiap Bagian, subkategori, dan grup dapat dibuka/ditutup (tertutup secara awal, tinggi kartu tertutup ±150 px).
- 163 pekerjaan, urutan/nama/kategori persis spesifikasi (4+2+3+1+36+4+3+8+102). Judul bukan pekerjaan. Tiap Bagian/subkategori/grup punya hitungan sendiri. "Makan" (B1 & B7) dan "Cuci dan pasang seprai" (B3 & 5.5) tetap dua tugas berbeda. Validasi jumlah & ID unik berjalan saat start (`MCFA_TUGAS_AWAL.selfCheck()`).
- Penyimpanan `mcfa_task_awal_day1_v1` (lihat DATABASE.md). Tulis → baca-ulang-verifikasi → baru ubah layar; gagal simpan = layar tetap + pesan. Baca-ulang sebelum tulis, sinkron lintas-tab (`storage`), pulih setelah impor/cloud (`mcfa:data`). Tanpa `localStorage.clear()`.
- Migrasi: kunci didaftarkan `aktif` di `00-data-migration.js` (+ karantina bila JSON/bentuk rusak) dan langkah `tugas-awal-day1-v1` (normalisasi idempoten; nilai lama `true` → tetap selesai, waktu '-'; ID tak dikenal dipertahankan).
- Klik: SATU listener `click` terdelegasi (didaftarkan sekali), tanpa handler touch/pointer; tanpa render ulang daftar (hanya item + angka terkait); tanpa `transition: all`, tanpa transform pada baris/kartu; animasi hanya pada ikon centang.
- Catatan temuan (belum diubah, untuk Langkah 6): `.akt-hero-card:active { transform: scale(.975) }` menskala seluruh kartu Kegiatan Sehari-hari (termasuk daftar checklist di dalamnya) saat disentuh.
- Catatan temuan (kode lama, belum diubah): `04-core-timeline.js` membuat id SVG ganda (`hs8`, `hg8`, `hsl8`, `hs9`, `hg9`, `hs10`, `hg10`) saat runtime — untuk audit Langkah 8.
- Build `20261121.2`; `sw.js` dan `assets.json` memuat berkas baru.

## 20261121.1 — 21 NOV 2026 · Langkah 1: pemisahan tanggal resmi (DAY 1 PROJECT ≠ Kegiatan Sehari-hari ≠ posting konten)
- `04-core-timeline.js`: `contentStart` → `2026-11-22`; ditambah `dailyActivityStart = 2026-11-22`. `projectStart` dan `studioStart` TETAP `2026-11-21`; total proyek tetap 1.096 hari.
  Ditambah turunan `MCFA_DERIVED.dailyTotalDays` (1.095), `dailyDayOf`, `dailyDaysLeft`, `contentDayOf`, dan `stageSpan(n, 'daily'|'content'|'project')` (irisan Tahap dengan program) sebagai satu sumber hitung. `mcfaSelfCheck()` diperbarui (22 Nov = PROJECT DAY 2, 1.095 hari, 364+366+365, kapasitas 728).
- `10-activity-daily-calendar.js`: kalender, tombol sebelumnya/berikutnya, "hari ini", centang, riwayat 7 hari, progres mingguan (157 minggu) dan keseluruhan (1.095 hari) memakai `dailyActivityStart`. Label: `HARI n dari 1.095 · PROJECT DAY n+1`. Centang sebelum 22 Nov ditolak; data `ba_2026_11_21` yang sudah ada TIDAK dihapus (hanya tidak dihitung ke program rutin).
- `24-activity-stage.js`: total tugas per Tahap = tugas/hari × hari aktif rutin (364 / 366 / 365). Jumlah dinamis dari jumlah tugas nyata (58 × 1.095 = 63.510 saat ini).
- `12-app-core-intro-canvas.js`: teks & validasi posting ("DAY 1 posting = 22 NOV 2026 = PROJECT DAY 2"); kapasitas jadwal Tahap 1 = 2×/hari × 364 = 728 slot (target 700 tidak diubah).
- `44-stats-info.js`, `45-kpc-profile.js`: label "sejak DAY 1 posting"; STUDIO tetap "DAY 1 — 21 NOV 2026".
- `index.html`: keterangan "Mulai HARI 1 · 22 NOVEMBER 2026 (PROJECT DAY 2)" pada kartu Kegiatan Sehari-hari.
- Tidak diubah: `00-data-migration.js` (batas pembersihan `ba_*` tetap `projectStart`, sehingga data 21 Nov aman), target akun, tahap/fase/usia/milestone.
- Build dinaikkan ke `20261121.1` (`index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, `README.md`).
- Uji: Chromium 390 px dengan jam 21 NOV & 22 NOV 2026 (lihat TESTING.md).

## 20261117.8 — 17 NOV 2026 · Audit akhir: penghitungan, impor/pemulihan, build
- `10-activity-daily-calendar.js` (`baUpdate`): penghitung harian (angka X/58, persen, kartu hero) kini HANYA menghitung tugas rutin, sama dengan progres mingguan, keseluruhan, dan dashboard Tahap. Item Produksi Konten (`.ba-prod-item`, berasal dari status konten Studio) dihitung terpisah lewat penghitung blok `cnt-prod-*`. Sebelumnya 2 konten Siap Upload membuat harian 2/61 sementara mingguan 0.
- `24-activity-stage.js` (`doneByStage`): hanya kunci `ba_YYYY_M_D` kanonis yang dihitung (sama dengan `_baDoneBetween`). Sebelumnya varian berangka nol di depan (`ba_2026_11_021`) terhitung ganda: 1 centang tampil 3 di dashboard Tahap.
- `30-local-backup-json.js` (impor): setiap penulisan diverifikasi; bila ada yang gagal SEMUA kunci yang disentuh dikembalikan dan pesan berhasil tidak ditampilkan (dulu kegagalan ditelan). Salinan pengaman tidak lagi memuat salinan pengaman sebelumnya (dulu bersarang dan membesar di setiap impor).
- `19-cloud-account-sync.js` (`applyLocalData`, `restoreNow`): penulisan diverifikasi, rollback bila gagal, pesan jujur (dulu "berhasil dipulihkan" tetap muncul walau gagal).
- Tidak diubah (keputusan pengguna): target Keuangan per Tahap 400 jt / 500 jt / 500 jt (`23-stage-system.js`), milestone Keuangan, milestone 3–5 mulai 1 Jan 2027, Pemulihan Cloud yang menimpa kunci dari cloud tanpa menghapus kunci lokal lain, produksi konten sebelum DAY 1.
- Build dinaikkan ke `20261117.8` di `index.html` (51 rujukan `?v=`), `sw.js`, `assets.json`, `00-data-migration.js`, `README.md`.
- Uji: lihat TESTING.md. Belum diuji: HP Android sungguhan dan Firebase sungguhan (hanya Firebase tiruan).

## 20261117.7 — 17 NOV 2026 · Keterbacaan: teks menyatu / kurang kontras (Official History dan sekitarnya)
- `05-polish.css` (blok tambahan di akhir): kepala "Bibit dan Akar Baru — Tiga Fase" (`.bt-head`) kini panel gelap dengan teks krem/emas terang (sebelumnya krem muda di atas latar terang, kontras ±1:1); teks kartu fase sedikit dicerahkan.
- `05-polish.css`: layar naskah Official History (`#oh-stage`): `.oh-fineprint`, `.oh-tap-hint`, `.oh-pos`, tombol navigasi dan tombol nonaktif dibuat lebih terang.
- `05-polish.css`: kartu Pohon Kehidupan (`.mt-card`, `.mt-row`) digelapkan dan warna teks `mt-*` dipertegas; label kecil `bp-fh-mono`, `pb-mono`, `kh-k`, `kh-live`, `tp-dhead`, `bp-mf-label`, `fm-balance-hint` dan titik logo footer dipertegas.
- `oh-launch-bg.jpg`: teks yang tertanam di gambar ("OFFICIAL HISTORY", "KISAH KERAJAAN M.C.F.A", subjudul) diolah kontrasnya (latar relief digelapkan, huruf dicerahkan); ornamen dan tombol tidak berubah. `assets.json` diperbarui (bytes + md5).
- Tidak diubah: tanggal, data, logika, tata letak. Build dinaikkan ke `20261117.7` di `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, `README.md`.
- Uji: audit kontras berbasis piksel di Chromium 412 px (semua halaman + 8 bab Official History); tidak diuji di perangkat Android.

## 20261117.6 — 17 NOV 2026 · Aktivitas: pemilih Tahap gaya Studio (Langkah 1–2)
- `24-activity-stage.js`: Aktivitas punya pilihan tahap sendiri (`aSel`): rincian tertutup saat aplikasi dibuka dan baru terbuka setelah tombol tahap diketuk; pilihan bersama (`MCFA_TAHAP.get()`) tidak lagi membuka rincian di Aktivitas. Tiga kartu besar (Bibit & Akar / Batang / Pohon) diganti tiga tombol **TAHAP 1 / 2 / 3** bergaya M.C.F.A STUDIO (kelas `.tp-card`, sehingga lencana AKTIF dan gaya Studio ikut). Isi tahap (kartu nama tahap, periode, hari, tugas, HARI BERJALAN / SISA HARI / TUGAS SELESAI, progres Kegiatan Sehari-hari) kini hanya tampil di rincian tahap yang dipilih; memilih tahap lain otomatis menutup yang sebelumnya, ketuk tahap yang sama menutupnya.
- `04-tahap.css`: aturan `.tj-card`/`.tj-row`/`.tj-bar`/`.tj-pp` yang tak terpakai dihapus; ditambah gaya baris tombol dan `.tj-dcard`.
- Langkah 3 (kerapian, hanya kartu Perjalanan Aktivitas): bilah progres lebih ramping, jarak/radius disamakan, jumlah hari & tugas dijadikan label pil di kartu tahap, label HARI BERJALAN/SISA HARI/TUGAS SELESAI selalu satu baris (juga di 320 px), ikon kartu mengecil di layar sempit.
- Tahap 3 di Aktivitas kini bernama **BUNGA** (sebelumnya POHON), selaras dengan Official History (`04-core-timeline.js`); ikon diganti bunga, teks "Daun dan bunga".
- Tidak diubah: tanggal (`MCFA_CORE`/`MCFA_STAGES`), perhitungan hari/tugas, centang `ba_*`, progres, sistem pilihan tahap bersama (`23-stage-system.js`), halaman lain. Build dinaikkan di `index.html`, `sw.js`, `assets.json`, `00-data-migration.js` (skema data tetap 2).

## 20261117.5 — 17 NOV 2026 · Hapus checklist harian sebelum DAY 1
- `00-data-migration.js`: kunci `ba_YYYY_M_D` bertanggal sebelum `MCFA_CORE.projectStart` kini ikut daftar PURGE (dihapus dari penyimpanan, dari isi salinan pengaman impor, dan tidak ikut/pulih lewat cadangan JSON atau cloud). `04-core-timeline.js` memanggil `MCFA_MIGRATE.purge.run()` setelah `MCFA_CORE` siap. `ba_*` mulai DAY 1 tidak disentuh.
- Uji: seed 7 kunci `ba_*` (5 sebelum DAY 1, 2 sesudah) → hanya yang sebelum DAY 1 terhapus; kunci ditulis ulang lalu reload → terhapus lagi; kunci Studio tetap; regresi kalender/centang/progres lulus, tanpa error JS.

## 20261117.4 — 17 NOV 2026 · Master Prompt reset 21 NOV 2026: Langkah 3, 4, 6, 9–11
- **Langkah 3 — satu sistem Tahap 1–3:** `MCFA_CORE` kini hanya menyimpan `projectStart`, `stage1End`, `stage2End`, `projectEnd`; `stage2Start` dan `stage3Start` dihitung otomatis (akhir tahap sebelumnya + 1 hari). Daftar tunggal `MCFA_STAGES` (365 / 366 / 365 hari) dan `mcfaStageOn(tanggal)` di `04-core-timeline.js`; `23-stage-system.js` (`MCFA_TAHAP.def`, `running()`) dan `MCFA_TIGA_FASE` membaca dari sana. Dua tanggal 21 NOV 2026 yang tertulis manual di self-check `12-…` diganti rujukan `MCFA_CORE`. `mcfaSelfCheck()` ditambah pemeriksaan tahap tersambung, tanpa celah/tumpang tindih, dan Tahap 3 berakhir di `projectEnd`.
- **Langkah 4 — Kegiatan Sehari-hari (`10-activity-daily-calendar.js`):** sebelum DAY 1 kalender dibuka di DAY 1 (bukan tanggal hari ini yang lebih awal); label "DAY 1 dari 1.096 · MULAI n HARI LAGI"; centang diblokir selama program belum dimulai; teks riwayat sebelum DAY 1 diganti. **Baru:** kartu *Progress Minggu ke-N dari 157* dan *Progress Keseluruhan · 1.096 hari* (dihitung dari centang tersimpan; hanya kunci `ba_YYYY_M_D` kanonis dan hanya tanggal DAY 1–DAY 1.096 yang dihitung).
- **Langkah 6 — sisa data lama:** dihapus penanda `src` Adaptasi di `12-…` (tidak pernah ditulis lagi), label akun "Persiapan" → "Menunggu DAY 1" (`31`), komentar Tugas Awal di `15`, `37`, `05-polish.css`.
- **Langkah 10:** versi build seragam `20261117.4` di `index.html`, `sw.js` (cache `mcfa-v4-20261117.4-static`), `assets.json`, `00-data-migration.js`, README. Semua rujukan `index.html` dan `sw.js` ada; sintaks semua JS valid.

## 20261116.3 — 16 NOV 2026 · Pemeriksaan bug, data, dan tanggal
- Diperbaiki teks lama yang tersisa: tag linimasa Tugas Awal ("Pembaruan Diri/Branding Akun" → "Persiapan/Branding Akun/Pembuatan Konten"), subjudul jembatan pohon "MEMPERSIAPKAN TEMPAT DAN DIRI" → "TEMPAT, AKUN, DAN KONTEN", chip kartu "Diri" → "Konten".
- Dokumen disegarkan: `TESTING.md` ditulis ulang untuk build ini; `BELUM-SELESAI.md` dan `DATABASE.md` tidak lagi menyebut Adaptasi/14 hari. Tidak ada perubahan data pengguna.

## 20261116.2 — 16 NOV 2026 · LANGKAH 2: Tugas Awal = 15–19 NOV (4 hari), 27 konten
- **Diganti:** Tugas Awal 2 tahap (15 & 20 NOV, 219 tugas) → **15–19 NOV 2026** dalam 4 hari: 15 NOV (MINGGU) Memulai Hari = 8 · 16 NOV (SENIN) A–E = 43 (Pemanasan Fisik 3, Pembersihan Rumah 2, Kamar Sendiri 3, Studio 31 dalam 6 sub-kelompok, Alat Tambahan 4) · 17 NOV (SELASA) Pedoman Kehidupan = 2 · 18–19 NOV (RABU–KAMIS) Akun dan Branding 55 + Pembuatan Konten 27 = 82. **Total 135**, dihitung dari daftar (tidak ada angka tulisan tangan).
- **Akun dan Branding:** 11 akun × 5 tugas, urutan, teks, dan ID `h5-…` dipertahankan persis seperti sebelumnya.
- **Pembuatan Konten:** 9 akun × 3 konten (Otak Kepala Kardus, Zona Asumsi, Alley's Creative Kids, LoL Monkey Shop, Monkipedia, Dunia Ayla, KP.CIHUY, Barongsukma, Fathul Al-Meme), checklist tersendiri per akun (ID `k-<akun>-1..3`).
- **MCFA_CORE:** `taskEnd` = 19 NOV; ditambah `taDay1`, `taDay2`, `taDay3`, `taDay4Start`, `taDay4End`; dihapus `taStage1`, `taStage2`, `taGapStart`, `taGapEnd`. Self-check disesuaikan (rentang 5 hari, 15–19 NOV, berurutan dengan Persiapan 20 NOV).
- **Data:** skema `mcfa_tugasAwalHarian_v1` v6 → v7 `{d15,d16,d17,d18}`. Salinan utuh v6 di `mcfa_tugasAwal_arsip_v6` (tidak dirender/dihitung). ID tugas lama dipertahankan sehingga centang 15 NOV tetap menempel; "Buat Alat Tambahan" (n-e-32) kini judul, bukan tugas; centang Tahap 2 lama tidak dibawa.
- **UI:** strip 4 hari (15 · 16 · 17 · 18–19 NOV), teks kartu/linimasa/legenda disesuaikan; desain, warna, animasi, dan dropdown tidak diubah. Panel PERSIAPAN MCFA PROJECT otomatis menjumlahkan 135 + 33 = 168.
- **Uji (Chromium 360 px, Asia/Jakarta):** `TAH.verify()` dan `mcfaSelfCheck()` kosong; migrasi v6 → v7; centang/batal; tersimpan setelah muat ulang; tanpa galat JS dan tanpa overflow horizontal. Belum diuji di HP Android sungguhan.
- **Audit akhir (langkah 3):** tidak ada sisa Program Adaptasi di kode/markup/data aktif (hanya komentar sejarah dan kunci arsip `legacy`); tidak ada angka 360/219/252 yang tersisa; `TAH.verify()`, `PERS.verify()`, dan `mcfaSelfCheck()` kosong; semua 53 berkas CSS/JS di `index.html` ada, versi seragam `20261116.2`, cocok dengan `sw.js` dan `assets.json`; status per tanggal benar (15–19 NOV = TUGAS AWAL 1–5/5, 20 NOV = PERSIAPAN 1/1, 21 NOV = DAY 1); semua tugas dicentang → 135/135 = 100%; ID asing diabaikan; JSON rusak tidak membuat galat. `DATABASE.md` dan `README.md` diperbarui.

## 20261116.1 — 16 NOV 2026 · LANGKAH 1: Program Adaptasi dihapus, diganti PERSIAPAN MC FATHUL ADZIM
- **Dihapus:** seluruh Program Adaptasi — kartu, kategori, checklist, progres, penghitungan, produksi konten Adaptasi, jembatan konten ke Studio, CSS `#adpRoot`, `MCFA_CORE.adaptStart/adaptEnd`, dan berkas `07-adaptation-program.js`, `08-adaptation-content-production.js`, `42-content-bridge-studio.js`. Tidak ada lagi angka 360 tugas Adaptasi.
- **Ditambah:** kartu **PERSIAPAN MC FATHUL ADZIM — 20 NOV 2026 (JUMAT)** di posisi kartu Adaptasi sebelumnya (`#heroPersiapan`, `07-persiapan-mcfa.js`, kunci `mcfa_persiapan_v1`). Desain, warna, dropdown, progres, dan animasi kartu sama dengan kartu sebelumnya. Isi: A. Penyelesaian seluruh persiapan (5), B. Konten siap diposting (9 akun × 3 = 27), C. Persiapan diri (Cukur rambut, 1) = **33 pemeriksaan**, dihitung dari daftar nyata.
- **Panel PERSIAPAN MCFA PROJECT** (`46`): bagian ② kini membaca `PERS.overall()`. Progres gabungan = Σ selesai / Σ tugas kedua bagian.
- **Data:** kunci `mcfa_adp_*` dipindah ke kelas `legacy` (arsip, tidak dirender, tidak dihitung, tidak dihapus).
- **Belum (langkah berikutnya):** Tugas Awal masih 2 tahap (15 & 20 NOV, 219 tugas) — akan diganti menjadi 15–19 NOV (langkah 2) dan 27 konten (langkah 3). Sementara itu total panel = 219 + 33.

## 20261115.5 — 15 NOV 2026
- Perbaikan: saat pindah ke TAHAP 2 (20 NOV), daftar tugas tidak digambar ulang sehingga masih menampilkan daftar Tahap 1 (angka sudah Tahap 2, teks belum). Kini daftar digambar ulang tiap ganti tahap; blok yang terbuka dipertahankan.

## 20261115.4 — 15 NOV 2026
- Tampilan strip tanggal Tugas Awal diperbaiki: tab TAHAP 2 (20 NOV) terpotong karena grid masih 5 kolom kosong (sisa 14–19 NOV); kini 4 kolom (16–19 NOV) dan tab Tahap 1/2 sama lebar, lebih lega.
- Tahap 2 (20 NOV): di Branding hanya "Buat akun Gmail" → "Sempurnakan akun Gmail" (11 akun); empat tugas lain tetap sama; Tahap 1 (15 NOV) tetap "Buat akun Gmail". ID `h5-…` tetap, centang tidak hilang.

## 20261115.2 — 15 NOV 2026
- Tugas Awal: Tahap 1 pindah ke **15 NOV 2026** dengan daftar baru A–G (109 tugas; Branding 11 akun × 5 tetap, ID `h5-` tidak berubah). Tahap 2 (**20 NOV**) = daftar sama, dengan M.C.F.A Project Sempurna, Jadwal Olahraga Sempurna, + Cukur Rambut (110 tugas).
- Periode: Tugas Awal kosong 16–19 NOV; **Program Adaptasi 16–20 NOV 2026 (5 hari)**; DAY 1 tetap 21 NOV 2026.
- Data: skema Tugas Awal v5 → v6; salinan utuh v5 di `mcfa_tugasAwal_arsip_v5`; tidak ada data lain yang dihapus.
- Produksi konten Adaptasi (16–20 NOV) memakai jadwal mingguan tetap, urutan Pagi→Malam: Senin & Rabu = OKK, Zona, Alley's, LOL · Selasa & Kamis = Monkipedia, Ayla, KP.CIHUY, Fathul Al-Meme · Jumat = MC Fathul Adzim, Barongsukma, KP.CIHUY, Fathul Al-Meme (5 hari × 4 = 20 sesi). CNE Pictures tidak ada di jadwal. Rotasi berputar lama diganti (`WEEK` di `08-adaptation-content-production.js`).

## 20261114.2 — Perubahan daftar tugas (Makan)

- **Dihapus:** "Pemanasan Fisik" dari A. Memulai Hari (ID `a-08` dipensiunkan; centang lamanya tidak dihitung lagi).
- **Ditambah:** "Makan" sebelum Mandi Wajib (A, ID `a-09`), sebelum Buat Print A6 (H, ID `h-03`), dan di akhir daftar (kategori baru J. Penutup, ID `j-01`).
- **Total:** 110 tugas per tahap, 220 keseluruhan (A=8, B=2, C=2, D=30, E=3, F=3, G=3, H=3, I=55, J=1). ID tugas lama TIDAK bergeser sehingga centang yang sudah ada tetap menempel pada tugas yang sama.
- **Uji:** `TAH.verify()` bersih; centang 3 tugas Makan → Tahap 1 = 5/110 (5%), Tahap 2 tidak berubah, keseluruhan 5/220 (2%); tetap tersimpan setelah muat ulang; data uji berisi `a-08` diabaikan dari hitungan.

## 20261114.1 — Tugas Awal 2 Tahap (final)

- **Dihapus:** seluruh tugas, centang, riwayat, statistik, dan persentase Tugas Awal tanggal 1–13 NOV 2026 dari data aktif. Salinan pengaman utuh skema lama disimpan SEKALI di `mcfa_tugasAwal_arsip_v4` (tidak dirender, tidak dihitung; boleh dihapus manual bila ingin benar-benar bersih). Kegiatan Sehari-hari (`ba_*`) dan Program Adaptasi TIDAK diubah.
- **Tahap baru:** Tahap 1 = 14 NOV 2026, Tahap 2 = 20 NOV 2026 (`MCFA_CORE.taStage1/taStage2`); 15–19 NOV 2026 kosong (`taGapStart/taGapEnd`). `taskStart/taskEnd` kini 14/20 NOV; `planEnd`/`dailyStart` dihapus.
- **Daftar tugas:** kategori A–I (108 tugas per tahap; D = 30 dalam 6 sub-kelompok; I = Akun dan Branding 11 akun × 5 = 55, ID `h5-…` dan isi dipertahankan). ID unik permanen (`a-01`, `d2-03`, …).
- **Database:** skema v5 `{v:5, s:{t1:{id:true}, t2:{id:true}}}` di `mcfa_tugasAwalHarian_v1`; centang Tahap 1 dan 2 terpisah. Migrasi v4 → v5 otomatis (juga saat impor cadangan lama); hanya ID yang dikenal yang dihitung. Toggle membaca ulang penyimpanan sebelum menulis dan membatalkan perubahan bila gagal tersimpan.
- **Perhitungan:** satu fungsi `calc()` dari data tersimpan → selesai/belum/total/persen per kategori, per tahap, dan keseluruhan; 100% hanya bila semua selesai. Hero Aktivitas kini memakai angka yang sama.
- **UI:** strip 14–20 NOV (15–19 tidak bisa dipilih), kartu progres keseluruhan + ringkasan per tahap, bilah progres per kategori, sub-kelompok dengan hitungan, teks 13,5 px/600, area ketuk ≥ 44 px, `Reset` hanya untuk tahap yang dibuka.
- **Catatan:** Program Adaptasi tetap 15–20 NOV (di luar cakupan perintah ini) sehingga 20 NOV kini memuat Tahap 2 dan hari terakhir Adaptasi.
- **Uji (Chromium, 360 dan 320 px, Asia/Jakarta):** `TAH.verify()` dan `mcfaSelfCheck()` kosong; migrasi data lama; centang/batal; independensi Tahap 1–2; persistensi setelah muat ulang; tanpa galat JS dan tanpa overflow horizontal. Belum diuji di HP Android sungguhan.


## 20261112.3 — Struktur Datar

- **Diubah:** seluruh berkas kini langsung di root (tanpa 14 folder); semua rujukan di `index.html`, `sw.js`, `manifest.json`, `assets.json`, `atlas_redesign.html`, CSS, dan JS disesuaikan. Nama berkas tidak berubah. Tidak ada perubahan tampilan atau perilaku.

## 20261112.2 — Tiga Fase: kontras, struktur, dan animasi

- **Diperbaiki:** kartu tiga fase tampil abu-abu dan teksnya menyatu dengan latar karena nama kelas `tp-card`/`tp-wrap` bentrok dengan widget Tahap. Diganti kelas sendiri `bt-*`; kartu kini gelap solid dengan teks terang berkontras tinggi.
- **Struktur baru:** ringkasan 3 chip (Benih · Batang · Bunga, ketuk untuk melompat), jalur vertikal bernomor yang menyambung antarfase, kartu berisi hero, tema, rentang tanggal + jumlah hari, deskripsi, label MAKNA, kutipan filosofis, dan tahap biologis. Layar ≥900 px: tiga kolom.
- **Animasi:** ilustrasi "tumbuh" dari bawah, gerak kamera pelan, serbuk cahaya melayang, jalur tersambung saat digulir, teks muncul berurutan, denyut pada nomor fase. Hormati pengaturan "kurangi gerakan".

## 20261112.1 — Official History bernuansa foto + Bibit dan Akar Baru 3 fase

- **Official History:** seluruh hero kini diberi grading sinematik (grain film, kontras halus). Slot foto asli: letakkan `hero-<kunci>.jpg` (kunci: `prolog1`, `prolog2`, `bibit-awal`, `pertumbuhan`, `akar`, `penyembuhan`, `bibit-baru`, `sempurna`, `fase1`, `fase2`, `fase3`); bila berkas ada ia menggantikan ilustrasi vektor, bila tidak ada tampilan lama tetap dipakai.
- **Bibit dan Akar Baru:** dibagi tiga fase — Fase 1 (21 Nov 2026–20 Nov 2027, Foundation & Learning), Fase 2 (21 Nov 2027–20 Nov 2028, Growth & Expansion), Fase 3 (21 Nov 2028–20 Nov 2029, Results & Realization) — masing-masing dengan ilustrasi perkembangan biologis (benih/akar → batang/ranting → daun/bunga), narasi, dan kutipan filosofis. Tampil di halaman Project (sebelum Timeline Proyek) dan di bab V Official History.
- **Tidak diubah:** data, tanggal resmi (`MCFA_CORE`), navigasi, dan bagian lain.

## 20261111.8 — Teks Terlalu Kecil di HP

- **Diperbaiki:** `html body .pb-sep-days` (teks "TUGAS AWAL 12/14" di kepala semua halaman) memakai 6,5 px karena aturan di akhir `05-polish.css` menimpa aturan minimum 9 px di bagian 16 berkas yang sama. Kini 9 px (layar >340 px) dan 7,5 px di layar ≤340 px, karena kolom tengah hanya ±44 px di 320 px dan 9 px menambah tinggi blok tanggal dari 45 ke 84 px.
- **Diperbaiki:** lencana `AKTIF` pada peta jalan Karier (`.rm-c .now`, `04-tahap.css`) 7,5 → 9 px.
- **Uji (Chromium, 320 dan 360 px, zona Asia/Jakarta, 5 halaman):** tanpa galat JS, tanpa overflow horizontal, tanpa teks terpotong vertikal.
- **Build:** `20261111.8`.

## 20261111.7 — Audit Statis Final (aksesibilitas gambar)

- **Audit statis (tanpa perubahan perilaku):** sintaks 62 berkas JS valid (`node --check`); `manifest.json` & `assets.json` valid; 77 rujukan `index.html` dan seluruh daftar precache `sw.js` ada di disk; md5 + ukuran 16 gambar cocok `assets.json`; tidak ada pola `new Date('YYYY-MM-DD')` / `toISOString().slice` yang rawan geser hari; tanggal resmi dihitung ulang: Tugas Awal 14 hr, Adaptasi 6 hr, Tahap 365+366+365 = 1.096 hr, DAY 1 = 21 NOV 2026 (Sabtu).
- **Diperbaiki:** 11 `<img>` foto akun di `index.html` tidak punya atribut `alt`; ditambahkan `alt=""` (dekoratif, nama akun sudah tertulis di sebelahnya) agar pembaca layar tidak membacakan nama berkas.
- **Diperiksa, BUKAN bug:** `function save` ganda (`12` dan `11`) — yang di `11` berada di dalam IIFE; `function goalIco` ganda identik (`02` dan `12`), dibiarkan; semua `localStorage.setItem` berada dalam `try/catch`.
- **Build:** `20261111.7` di `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, README.

## 20261111.6 — Potongan Foto Akun Diaktifkan (keputusan pengguna)

- **`06-avatar-ring.css`:** 12 penyeleksi `img[src*="/accounts/….jpg"]` diganti menjadi `img[src*="….jpg"]` agar cocok dengan lokasi foto yang sebenarnya (sebelumnya folder `accounts/` tidak ada, sehingga aturan tidak pernah aktif). Isi aturan tidak diubah. Penyeleksi tanpa garis miring awal karena `src` bersifat relatif.
- **Efek (tab Akun di Studio, dibandingkan lewat tangkapan layar):** logo Zona Asumsi tampil utuh (`contain`, latar #0b0b0d) alih-alih terpotong; posisi foto bergeser: MC. Fathul Adzim 25→15%, Fathul Al-Meme 25→12%, Dunia Ayla 25→18%, Otak Kepala Kardus/Alley's/LOL 25→30%, KP. Cihuy 25→40%, CNE Pictures 25→45%; Barongsukma dan Monkipedia tetap 25%. Foto Sheina tidak termasuk aturan ini.
- **Build:** `20261111.6` di `index.html` (semua `?v=`), `sw.js`, `assets.json`, `00-data-migration.js`, README. Berkas diubah: `06-avatar-ring.css`, `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, `README.md`, `CHANGELOG.md`, `TESTING.md`, `BELUM-SELESAI.md`. Tidak ada logika, data, tanggal, atau teks yang berubah.


## 20261111.5 — Performa Android: Kilau Lencana & Satu AudioContext

**Hasil ukur lebih dulu (CPU dilambatkan 4×, 360×740):** biaya skrip saat diam hanya 4–20 ms/detik per halaman, jadi lima timer polling (`33`, `34`, `35`, `37`, `38`) BUKAN penyebab lag dan sengaja tidak diubah (semuanya sudah berpenjaga tanda-tangan: DOM hanya ditulis bila nilainya berubah). Penyebab nyata yang terukur ada dua:

- **Diperbaiki — kilau lencana emas `#daysLeft` (`05-polish.css`, akhir berkas):** `@keyframes tbBadgeGlowFinal` menganimasikan `box-shadow` tanpa henti (repaint + recalc style tiap frame) dan lolos dari aturan mode hemat karena spesifisitasnya lebih tinggi (`.topbar-badge.gold` + `!important` mengalahkan `html:not(.full-fx) *`). Kini bayangan dasar tetap (= keyframe 0%) dan bayangan puncak (= keyframe 50%) ada di `::after` yang hanya diganti opacity-nya (jalur compositor), ritme tetap 2,6 dtk. **Ukur:** recalc style halaman Studio 207 → 28 ms/detik. **Tampilan:** tangkapan layar 3× — selisih 0 piksel pada 0%, selisih maksimum 7/255 pada puncak (tidak ada piksel berbeda >8).
- **Diperbaiki — 5 `AudioContext` → 1 (`01-power-saver.js`, `06`, `10`, `12`, `14`, `18`):** fungsi bersama `window.mcfaAudioCtx()` (dibuat malas, di-resume bila `suspended`, mengembalikan `null` bila tidak didukung). Konteks ditahan (`suspend`) saat aplikasi di latar belakang dan otomatis dipakai lagi pada suara berikutnya; `14` kini selalu lewat getter itu agar ikut di-resume. Seluruh suara sekali-putar, tidak ada `close()`/loop, jadi berbagi aman. **Ukur:** jalur uji yang sama membuat 2 konteks di build .4 dan 1 di build .5, jumlah osilator identik (41), tanpa error.
- **Tidak diubah (disengaja):** animasi ambient Karier/Aktivitas (`sfxUfoPass` memakai `left`, `sfxPlanetFloat` memakai `filter`) — di mode hemat (bawaan) berjalan satu putaran 18–60 dtk lalu berhenti; mengubahnya ke transform akan mengubah tampilan. `pfSweep` hanya `transform` (ringan). Aturan potongan foto `/accounts/` (lihat 20261111.4): atas keputusan pengguna DIBIARKAN tidak aktif. Daftar pekerjaan yang belum selesai ada di `BELUM-SELESAI.md`.
- **Build:** `20261111.5` di `index.html` (semua `?v=`), `sw.js`, `assets.json`, `00-data-migration.js`, README. **Berkas diubah:** `05-polish.css`, `01`, `06`, `10`, `12`, `14`, `18`, `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, `README.md`, `CHANGELOG.md`, `TESTING.md`. Data, tanggal, ID, kunci penyimpanan, teks tidak diubah.

## 20261111.4 — Pengelompokan Berkas ke Folder Bernomor (tanpa perubahan fungsi)

**Tujuan:** isi ZIP rapi dan berurutan sesuai kelompoknya saat diunggah ke GitHub. Tidak ada kode logika, data, tanggal, ID, kunci penyimpanan, desain, atau teks yang diubah.

- **Struktur baru:** `index.html`, `atlas_redesign.html`, `sw.js`, `manifest.json`, `assets.json`, `README.md` tetap di root; sisanya 81 berkas dikelompokkan ke folder `01-css` … `14-dokumen` (peta lengkap di README). 8 CSS diberi nomor sesuai urutan cascade (`01-main.css` … `08-kpc-profile.css`); 48 JS tetap bernama sama (nomor 00–47 = urutan muat) dan hanya dipindah ke folder per fungsi.
- **Rujukan ditulis ulang (otomatis, bukan manual):** `index.html` (78), `sw.js` (78, 82 berkas precache), `manifest.json` (6 ikon), `03-components.css` (2 `url()`, jalur relatif `../12-…`), `31-studio-account-hub.js` (2), `45-kpc-profile.js` (2), `36-stage-ordering.js` (1). `assets.json` dibuat ulang; md5 16 gambar sama dengan sebelumnya (isi gambar tidak berubah).
- **Build:** `20261111.4` di `index.html` (semua `?v=`), `sw.js`, `assets.json`, `00-data-migration.js`, README. Cache SW baru `mcfa-v4-20261111.4-static`.
- **Temuan, TIDAK diubah (perlu keputusan):** 12 aturan di `06-avatar-ring.css` (baris 19–30 dan 85) memakai penyeleksi `img[src*="/accounts/…jpg"]`, padahal foto akun tidak pernah berada di folder `accounts/` sejak struktur dibuat datar — aturan itu tidak pernah cocok, jadi posisi potong tiap foto (mis. `zona.jpg` memakai `contain`) tidak aktif. Dibiarkan agar tampilan sama persis dengan sebelumnya; mengaktifkannya akan mengubah potongan foto akun.
- **Tidak diubah:** semua catatan 20261111.3 (lima `AudioContext` dan lima timer 600–800 ms) tetap menunggu bagian audio/performa.
- **Berkas diubah:** semua yang dipindah, ditambah `index.html`, `sw.js`, `manifest.json`, `assets.json`, `README.md`, `00-data-migration.js`, `03-components.css`, `31`, `36`, `45`. Dokumen ini dan TESTING.md berpindah ke ``.

## 20261111.3 — Final Audit Bagian 2: Kode & Event Listener

**Hasil audit:** 48 modul JS diperiksa (sintaks, deklarasi global, pemasangan listener, timer). Pemasangan listener di `12` semuanya tingkat-atas dan sekali jalan. Uji dinamis berpindah antar 5 menu 8 putaran dan buka-tutup panel Efek/Akun 6 kali: jumlah node DOM, timer baru, dan listener tidak bertambah (listener yang naik saat panel dibuka menempel pada elemen yang diganti tiap render, bukan kebocoran).

- **Diperbaiki — tombol Enter memutar ulang animasi masuk (`12`, `16`):** `keydown Enter` dipasang di seluruh dokumen dan `enterApp()` tidak punya pengaman. Setelah masuk aplikasi, setiap Enter (mis. tombol Enter/Go keyboard Android di kolom isian, atau Enter pada tombol pengaturan) menjalankan lagi suara ketuk, kembang api, suara sukses, 3 ledakan confetti, dan pembungkus di `16` ikut menyembunyikan lalu menganimasikan ulang kartu beranda. Kini `enterApp()` hanya berjalan sekali (`_mcfaEntered`), mengembalikan `false` bila sudah masuk atau elemen intro tidak ada; Enter hanya memicu masuk selagi intro aktif; pembungkus `16` melewati animasi kartu bila `enterApp` mengembalikan `false`. Alur masuk pertama (tombol, Enter, klik ganda) tidak berubah: tiap kali tepat 1 kali.
- **Tidak diubah (disengaja):** `goalIco` terdefinisi di `02` dan `12` dengan isi identik; dibiarkan karena tidak berbahaya dan `02` dimuat lebih awal untuk modul `06`.
- **Catatan untuk bagian berikutnya:** 5 `AudioContext` terpisah (`06`, `10`, `12`, `14`, `18`) dan 5 timer 600–800 ms (`33`, `34`, `35`, `37`, `38`) tetap menunggu bagian audio/performa.
- **Build:** `20261111.3` di `index.html` (semua `?v=`), `sw.js`, `assets.json`, `00-data-migration.js`, README.
- **Berkas diubah:** `12`, `16`, `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, `README.md`, `CHANGELOG.md`, `TESTING.md`. Data, tanggal, ID, dan kunci penyimpanan tidak diubah.

## 20261111.2 — Final Audit Tahap 1: Tanggal & Timeline

**Hasil audit:** `MCFA_CORE` (`04`) tetap satu-satunya sumber tanggal resmi. Semua literal tanggal di 49 berkas JS/HTML dipindai; semua tanggal bertahun yang tampil di DOM (5 halaman) cocok dengan `MCFA_CORE`. Tidak ada tanggal lama yang tampil. Tanggal resmi tidak diubah.

- **Diperbaiki — hari salah di perangkat zona timur Jakarta (`35`):** kartu "AKTIVITAS · HARI INI" memformat hari dengan `Intl` (zona Asia/Jakarta) pada Date tengah malam LOKAL. Di perangkat WIT/WITA (UTC+8/+9) instan itu jatuh di hari sebelumnya Jakarta: 11 NOV 2026 tampil "Selasa" (seharusnya Rabu). Kini memakai `formatDayUpper(d)` (dari komponen tanggal Jakarta), sekaligus KAPITAL sesuai aturan tampilan.
- **Diperbaiki — stempel waktu memakai zona perangkat & bukan kapital:** stempel kurs (`12`), stempel "Diperbarui/Tersimpan" Karier (`12`), dan riwayat pencapaian (`47`) memakai `toLocaleString` ("11 Nov"). Kini helper baru `formatStampUpper()` (`04`): selalu waktu dinding Asia/Jakarta, KAPITAL ("11 NOVEMBER 2026 · 10.00"), tanggal-saja tanpa jam, tanggal tidak sah → kosong.
- **Diperbaiki — Buku Keuangan menulis "1 Jan 2026" (`21`):** tanggal transaksi/periode/arsip dan label bulan/tahun kini lewat `formatDateUpper` (kapital). Data tersimpan tetap ISO `YYYY-MM-DD` (tidak berubah).
- **Diperbaiki — teks manual (`index.html`):** "pada 15 NOV" di Roadmap Tugas Awal kini terikat `MCFA_CORE.adaptStart` (`data-mcfa-date`).
- **Tidak diubah:** `MCFA_CORE`, data tugas, ID, kunci localStorage, skema, desain/CSS. Tanggal literal pada tabel spesifikasi (fase Barongsukma, jadwal rotasi Adaptasi, pemeriksa/tes) sengaja tetap karena merupakan isi data, bukan penanda periode.
- **Build:** `20261111.2` di `index.html` (semua `?v=`), `sw.js`, `assets.json`, `00-data-migration.js`, README.
- **Berkas diubah:** `04`, `12`, `21`, `35`, `47`, `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`, `README.md`, `CHANGELOG.md`, `TESTING.md`.

## 20261111.1 — Pembaruan Final Tugas Awal MC FATHUL ADZIM (periode & jadwal baru, 86 tugas)

- **Periode (sumber tunggal `MCFA_CORE`, `04`):** `planEnd` 9 → **10 NOV**, `dailyStart` 10 → **11 NOV**. 1–10 NOV = PERENCANAAN, 11–14 NOV = PELAKSANAAN TUGAS. Label UI (`data-mcfa-short`), panel PERENCANAAN, `mcfaSelfCheck` dan `TAH.verify` membaca/menguji nilai itu. `taskStart` 1 NOV, `taskEnd` 14 NOV, Adaptasi mulai **15 NOV**, DAY 1 **21 NOV** — tidak berubah.
- **Jadwal baru (`11`):** 11 NOV = **13 tugas** (gabungan tugas 10 & 11 NOV lama + *Ganti gayung menjadi kuning*) · 12 NOV = **16 tugas** (seluruh pembersihan studio N2 = 10 dan rumah N3 = 6, dari 14 NOV lama) · 13 NOV = **2 tugas** (print A6, mata pelajaran; dari 12 NOV lama) · 14 NOV = **55 tugas** (branding 11 akun × 5; dari 13 NOV lama). Total **86**.
- **ID & centang:** semua ID lama dipertahankan (tugas yang dipindah tetap `h1-…/h2-…/h3-…/h4-…/h5-…/h9-…/h11-…/dek-1-12`, centang lama menempel pada ID yang sama). **Satu-satunya ID baru: `h11-ganti-gayung-kuning`** (belum tercentang). Skema penyimpanan `mcfa_tugasAwalHarian_v1` tetap v4 → tidak ada migrasi data yang diperlukan dan tidak ada data yang diubah; arsip nonaktif (114 ID) tidak berubah dan tidak dihitung.
- **Persentase:** `pctOf(selesai,total)` = selesai ÷ total × 100 (dibulatkan), dengan jaminan **100% hanya bila semua selesai** (tidak pernah dibulatkan naik) dan 0% hanya bila tidak ada yang selesai. Dipakai untuk persen harian dan keseluruhan (÷ 86).
- **Pemeriksa:** `TAH.verify()` kini menguji jumlah per hari (13/16/2/55), urutan & ID 11 NOV dan 13 NOV, N2/N3 lengkap di 12 NOV, 11 akun × 5 di 14 NOV, tidak ada ID ganda/ID di dua tanggal, total 86, bentrokan ID baru dengan arsip.
- **Build & cache:** build `20261111.1` di `index.html` (semua `?v=`), `sw.js` (cache `mcfa-v4-20261111.1`, precache), `assets.json`, `00-data-migration.js`, README.
- **Berkas diubah:** `04`, `11`, `index.html` (label bawaan + build), `sw.js`, `assets.json`, `00-data-migration.js`, `README.md`, `CHANGELOG.md`, `TESTING.md`. Desain/CSS dan modul lain tidak disentuh.

## 20261110.8 — Final Fix Bagian 2: Sinkronisasi & Akurasi Data

**Hasil audit:** alur satu-sumber-data (konten → Studio → Karier → Dashboard, centang → progres, riwayat) sudah benar dan diuji ulang. Yang ditemukan adalah **kehilangan data saat dua tab/jendela (mis. PWA + tab Chrome) terbuka bersamaan**: modul yang menyimpan SELURUH data dari salinan memori menimpa perubahan yang baru dibuat di tab lain. Terbukti di build .7: centang dari tab B hilang setelah tab A (basi) mencentang item lain.

- **Diperbaiki — Tugas Awal (`11`):** `S` kini dimuat ulang dari penyimpanan sebelum tiap centang/reset (`syncFromStore`), dan tampilan ikut selaras lewat event `storage` (dua arah). Tampilan item selalu mengikuti `S` (`counters`).
- **Diperbaiki — Kegiatan Sehari-hari (`10`):** satu hari ditulis utuh dari DOM; kini DOM diselaraskan dulu dengan penyimpanan sebelum centang (`baSyncDom`) dan hari yang sedang dilihat dimuat ulang saat tab lain mengubahnya.
- **Diperbaiki — Kehidupan (`12`):** `toggleGoal`/`toggleDebt` memuat ulang `S` dulu (`syncS`); perubahan dari tab lain (centang maupun batal-centang) langsung tampil, termasuk statistik (`updateAll`).
- **Diperbaiki — Buku Keuangan (`21`):** `clone()` kini membaca buku dari penyimpanan sebelum SETIAP perubahan, sehingga transaksi yang dicatat di tab lain tidak hilang; tab lain menghitung ulang saldo lewat event `storage`. (Risiko terbesar: data uang.)
- **Diperbaiki — Milestone Keuangan (`20`):** batalkan/tandai ulang/ubah tanggal pencapaian memuat ulang state dulu — riwayat pencapaian dari tab lain tidak tertimpa.
- **Diperbaiki — Akun Hub (`31`):** `persist()` menggabungkan `meta`/`group`/`notes` dengan isi penyimpanan. Mengembalikan kategori ke bawaan kini menyimpan `null` (bukan `delete`) agar penggabungan tidak menghidupkan nilai lama; semua pembaca sudah menganggap `null` = bawaan.
- **Diperbaiki — penyimpanan tertunda (debounce) bisa hilang:** (a) Judul Produksi Adaptasi (`08`) memakai SATU timer bersama untuk semua kolom — mengetik di kolom kedua dalam 0,4 dtk membatalkan simpan kolom pertama; kini satu penunggu per kolom (hari|akun). (b) Catatan harian Adaptasi (`07`), judul produksi (`08`), dan catatan Ayla (`31`) kini langsung ditulis saat aplikasi disembunyikan/ditutup (`visibilitychange`/`pagehide`) dan catatan `07` juga saat berganti hari — tidak lagi menunggu 0,4 dtk.
- **Sudah benar, tidak diubah:** Adaptasi (`07`), produksi (`08`), konten akun, Statistik Studio/Followers/Subscriber, Kolaborasi, Belajar, profil KP.CIHUY, pencapaian Karier — semuanya sudah membaca ulang dari penyimpanan sebelum menulis.
- **Tidak ada perubahan skema data.** Satu-satunya nilai baru yang mungkin muncul: `mcfa_akun_hub_v1.group[<akun>] = null`. Tanggal, ID, kunci localStorage, centang yang ada: tidak diubah.
- **Efek samping yang disengaja:** tab yang sedang terbuka kini ikut berubah tampilannya saat tab lain mengubah data (sebelumnya baru tampil setelah muat ulang).
- **Berkas diubah:** `07`, `08`, `10`, `11`, `12`, `20`, `21`, `31` (+ penanda build di `index.html`, `sw.js`, `assets.json`, `00-data-migration.js`), `README.md`, `CHANGELOG.md`, `TESTING.md`.
- **Belum dikerjakan (bagian berikutnya):** impor/restore yang masih bisa melapor sukses walau sebagian key gagal ditulis (Bagian 4); audit animasi/suara/performa Android (Bagian 5).

## 20261110.7 — Final Fix Bagian 1: Finalisasi Tanggal & Timeline

- **Pemeriksaan:** seluruh literal tanggal di 49 berkas JS/CSS/HTML dipindai, lalu semua tanggal yang benar-benar tampil di DOM dicocokkan dengan tanggal resmi (jam uji 10 NOV & 21 NOV 2026, Asia/Jakarta). Semua tanggal bertahun cocok dengan `MCFA_CORE`; tidak ada tanggal lama yang masih tampil.
- **Diperbaiki — batas Perencanaan/Tugas Harian tidak punya sumber tunggal:** UI & data memakai **1–9 NOV perencanaan, 10–14 NOV tugas harian**, tetapi komentar `MCFA_CORE`, komentar modul 11, dan README masih menulis 1–7 / 8–14, dan batasnya ditulis manual di 4 tempat. Kini `MCFA_CORE.planEnd` (9 NOV) dan `MCFA_CORE.dailyStart` (10 NOV) menjadi sumber; label di `index.html` (2 tempat) dan panel PERENCANAAN (`11`) membacanya lewat `data-mcfa-short` / `mcfaCompactRange()`.
- **Diperbaiki — rentang statis:** `44-stats-info.js` menulis `'21 NOV 2026 sampai 20 NOV 2027'` manual; kini dihitung dari `projectStart` → `stage1End`. Tampilan sama.
- **Pemeriksa diperkuat:** `mcfaSelfCheck` memeriksa `planEnd`, `dailyStart`, urutan tepat sesudah, dan jumlah hari 9 + 5 = 14. `TAH.verify` memeriksa tiap tanggal perencanaan kosong dan tiap tanggal tugas harian berisi, berdasarkan `MCFA_CORE` (bukan angka tetap).
- **Tidak diubah:** data tugas, ID, centang, kunci localStorage, skema. Tanggal pada data tugas per hari (10–14 NOV), jadwal rotasi Adaptasi, fase Barongsukma, dan tes validasi sengaja tetap literal (isi/spesifikasi, bukan penanda periode).
- Berkas diubah: `04`, `11`, `44`, `index.html` (+ penanda build di `sw.js`, `assets.json`, `00`), `README.md`, `CHANGELOG.md`.

## 20261110.6 — Panel PERSIAPAN: penanda "DAY 1 · 21 NOV" dihapus

- **Pemeriksaan:** panel PERSIAPAN MCFA PROJECT (Tugas Awal + Adaptasi) **tidak** berganti/bergabung berdasarkan tanggal 21 NOV — keduanya sudah tergabung sejak awal, dan status SELESAI hanya ditentukan oleh centang tugas.
- **Dihapus:** strip "⚑ DAY 1 · 21 NOV — MULAI AKTIVITAS SEHARI-HARI" di dasar panel (satu-satunya sisa penanda tanggal 21 di panel). Centang hijau penanda selesai tetap lewat ✓ per bagian dan tampilan SELESAI saat semua tugas tercentang.
- Berkas diubah: `46-persiapan-selesai.js` saja (+ penanda build). Data/tanggal inti tidak diubah.

## 20261110.6 — Perbaikan teks yang menyatu dengan latar (panel PERSIAPAN)

- **Gejala:** di Aktivitas → Adaptasi (dan isi Tugas Awal) banyak teks hampir tak terlihat — nama akun + persen ("Otak Kepala Kardus 0%"), judul "PRODUKSI KONTEN · …", tombol tahap (Ide konten, Persiapan materi, Produksi, Editing, Pemeriksaan akhir, Siap upload), dan teks lain di dalam kartu putih.
- **Penyebab (hasil pengukuran kontras di browser uji):** build 20261110.4 memindahkan kartu Tugas Awal & Adaptasi ke dalam panel gelap `.psp`, yang memberi `color:#fff` ke semua turunannya. Isi kartu berlatar terang, jadi elemen yang tidak punya warna sendiri (`color:inherit`) ikut putih di atas putih (rasio kontras 1,0–1,1 dari minimal 4,5).
- **Perbaikan:** satu aturan CSS di `polish.css` — `#pspGroup .akt-section-body{color:var(--text,#07101f)}` — mengembalikan warna teks gelap pada isi kartu saja. Header berwarna/gelap tidak berubah; elemen dengan warna sendiri (tombol hijau, badge, header Pagi/Siang) tidak berubah. Tombol tahap yang dinonaktifkan (hari yang belum tiba) dinaikkan dari opacity .45 ke .7 agar tetap terbaca.
- **Tidak diubah:** data, tanggal, penyimpanan, logika JS. Hanya `polish.css` + penanda build.

## 20261110.6 — Aktivitas: Kegiatan Sehari-hari di atas + panel PERSIAPAN MCFA PROJECT

**Susunan halaman Aktivitas kini dua kelompok utama:** 1. **KEGIATAN SEHARI-HARI** (paling atas) · 2. **PERSIAPAN MCFA PROJECT** (panel di bawahnya) yang berisi dua subbagian terpisah: ① Tugas Awal MC Fathul Adzim dan ② Adaptasi.
- **Yang digabung hanya penempatan & tampilan.** Kartu `#heroTugasAwal` dan `#heroAdaptasi` dipindahkan apa adanya (elemen, ID, pendengar klik) ke dalam panel; `#heroHarian` dipindah ke posisi pertama. Tidak ada data dibuat ulang/disalin: tugas, ID tugas, tanggal, riwayat centang, perhitungan hari/durasi/progres, dan kunci localStorage tidak berubah. Panel **tidak menyimpan data apa pun**.
- **Status otomatis dari centang yang tersimpan** (bukan dari tanggal atau tombol): satu subbagian dianggap selesai hanya bila totalnya > 0 dan semua tugasnya tercentang. Keduanya belum selesai → **BELUM SELESAI** · salah satu selesai → **PERSIAPAN BERLANGSUNG** · keduanya selesai → **SELESAI**. Membatalkan centang otomatis mengembalikan status.
- **Progres gabungan** = Σ selesai ÷ Σ tugas dari sumber aslinya: Tugas Awal `TAH.overall()` (ID unik, 85 tugas) + Adaptasi `MCFA_ADP.stats()` (seluruh hari periode termasuk produksi konten). Persen 100% hanya tampil bila semua tugas selesai (tidak dibulatkan naik dari 99,x%).
- **Tampilan SELESAI:** tanda centang besar beranimasi, panel berubah ke tema zamrud + emas, tulisan **PERSIAPAN MCFA PROJECT SELESAI**, keterangan lanjut ke Aktivitas Sehari-hari + tombol pintas. Efek kilau/konfeti hanya saat status BERUBAH menjadi selesai di sesi itu (tidak diulang setiap muat ulang). Animasi buka/tutup, progres, dan centang tugas; ikut `prefers-reduced-motion` dan mode kurangi gerak aplikasi.
- **Menggantikan perilaku lama `46-persiapan-selesai.js`:** dulu panel "PERSIAPAN M.C.F.A PROJECT SELESAI" muncul otomatis begitu tanggal mencapai DAY 1 (21 NOV 2026) walau tugas belum selesai — itu berbasis tanggal, bertentangan dengan aturan baru, jadi dihapus. Panel kini selalu tampil dan statusnya hanya mengikuti centang. Pratinjau tampilan SELESAI (tanpa menulis data): `?preview=selesai`.
- **Label kartu:** "Blueprint Aktivitas · 01/02/03" → Kegiatan Sehari-hari = "Blueprint Aktivitas · 01", Tugas Awal = "Persiapan · Bagian 1", Adaptasi = "Persiapan · Bagian 2" (teks saja).
- **Berkas diubah:** `46-persiapan-selesai.js` (ditulis ulang), `components.css` (blok CSS `.psp` diganti), `11-initial-tasks-nov.js` (hanya menambah pembaca `TAH.overall`), `index.html` (3 label kartu + versi build), `sw.js`, `assets.json`, `00-data-migration.js` (konstanta build), `README.md`, `CHANGELOG.md`, `TESTING.md`. Versi `11-initial-tasks-nov.js?v=…3` yang tertinggal kini disamakan ke build yang sama.
- **Tidak ada perubahan skema data.** Satu-satunya nilai tersimpan yang berbeda setelah aksi yang sama adalah penanda versi migrasi (`mcfa_data_version_v1.build`).
- **Perlu diketahui:** status mengikuti aturan tertulis — "PERSIAPAN BERLANGSUNG" baru tampil saat salah satu subbagian sudah selesai penuh; centang sebagian di kedua subbagian masih berstatus BELUM SELESAI (progres sebagiannya tetap terlihat di bar dan angka). Adaptasi baru bisa selesai penuh setelah 20 NOV karena centang hari yang belum tiba ditolak (aturan lama, tidak diubah).

## 20261110.2 — Bagian 2: Audit & Integrasi Sistem

**Hasil audit:** tidak ditemukan bug integrasi besar. Tanggal sudah lewat helper pusat (`mcfaNowJakarta`/`mcfaTodayIso`; semua `toISOString()` hanya stempel waktu); penyimpanan utama (Tugas Awal, Kegiatan Harian, Adaptasi, produksi konten, konten akun) sudah mengembalikan tampilan + menampilkan pesan bila gagal simpan; gerbang upload resmi 21 NOV 2026 benar; 68 handler inline semuanya terdefinisi; tidak ada ID ganda; tanggal/hari resmi di `index.html` terikat ke `MCFA_CORE`.
- **Diperbaiki — catatan harian Adaptasi (`07`) dan judul produksi (`08`):** gagal simpan pada ketikan (debounce) dulu senyap; kini menampilkan "Catatan/Judul belum tersimpan".
- **Diperbaiki — penanda build ganda:** `00-data-migration.js` punya konstanta `BUILD` sendiri (tercatat di metadata migrasi) yang tertinggal di build lama; kini disamakan. Pemeriksa `build-consistency.sh` ditambahkan di rangkaian uji.
- **Dibuktikan (uji perilaku):** konten Adaptasi lengkap → tepat 1 item "Siap Upload" tanpa duplikat; 18 NOV "Sudah Diupload" ditolak; tepat 21 NOV 00:00 WIB berhasil dan dihitung di Studio; data upload lama bertanggal sebelum DAY 1 tidak dihitung tetapi tidak dihapus; storage penuh → status tidak berubah; kunci `ba_*`/`mcfa_adp_v1_*` tidak tercampur.
- **Self-check bawaan semuanya kosong/lulus:** `mcfaSelfCheck`, `TAH.verify`, `MCFA_ADP.verify/audit`, `MCFA_T6.selfCheck`, `MCFA_FIN_LEDGER.selfCheck`, `MCFA_PSP.verify`, `MCFA_ADPP.selfCheck`.
- **Tidak ada perubahan skema data.**
- Berkas diubah: `00`, `07`, `08`, `index.html`, `sw.js`, `assets.json`, `README.md`, `CHANGELOG.md`.
- **Belum dikerjakan:** impor/restore (`30`, `00 restoreSnapshot`, `19 applyLocalData`) masih dapat melaporkan sukses walau sebagian key gagal ditulis → Bagian 5.

## 20261110.1 — Bagian 1: Konsistensi Sistem Tahap 1/2/3

- **Disatukan — "tahap berjalan menurut tanggal":** sebelumnya ada 5 salinan perulangan tanggal (`12` `_t1Stage`, `32`, `36`, `37`, `38`). Kini satu fungsi `MCFA_TAHAP.running()` di `23-stage-system.js` (tanggal Jakarta; sebelum DAY 1 = 1, setelah `projectEnd` = 3). Dibedakan jelas dari `MCFA_TAHAP.get()` = tahap yang DIPILIH pengguna; tanggal tidak pernah mengubah pilihan.
- **Diperbaiki — fallback "Tahap 1" tertulis langsung:** daftar akun Platform di Karier (`27-career-stage.js`) dan faktor nominal Keuangan (`finStageFactor` di `12`) memakai Tahap 1 bila pilihan ditutup, sedangkan modal akun memakai tahap berjalan. Kini ketiganya memakai `MCFA_TAHAP.running()`. Perilaku sebelum 21 Nov 2027 identik (tahap berjalan = 1).
- **Dikoreksi (komentar saja):** `growthStart`/`evalStart` di `04-core-timeline.js` adalah label Milestone 3–5 di `index.html`, BUKAN Tahap 1/2/3. Nilai tidak diubah.
- **Dibiarkan:** pilihan tahap tidak disimpan setelah reload; kartu `#krTahap1Box` (disembunyikan CSS) tidak diubah.
- **Tidak ada perubahan skema data / localStorage.**
- **Uji:** `mcfa-tests/stage.test.js` — 35 LULUS, 0 GAGAL (Chromium, jam palsu Jakarta, 390 px). Belum diuji: Android/iOS fisik, tampilan visual.
- Berkas diubah: `04`, `12`, `23`, `27`, `32`, `36`, `37`, `38`, `index.html`, `sw.js`, `assets.json`, `README.md`, `CHANGELOG.md`.

## 20261109.14 — Bagian 10–11: Sistem Karier, Dashboard, Migrasi & Kompatibilitas Data

**Catatan asal:** ZIP kerja berisi build sampai Bagian 7. Bagian 8–9 tidak ada di berkas ini dan tidak dikerjakan di sini.

### Bagian 10 — Karier & Dashboard
- **Diperbaiki — ✓ palsu pada checkpoint Peta Pertumbuhan (`32-career-growth-map.js`):** tanda ✓ dulu muncul hanya karena tanggal checkpoint terlewat (diuji: 1 Jun 2027 dengan 0 subscriber menampilkan ✓ 250 RB dan ✓ 500 RB). Kini ✓ hanya bila SEMUA akun subscriber sudah ≥ nilai checkpoint; tanggal lewat tanpa capaian ditandai "terlewat" dengan jumlah akun yang sudah sampai (mis. `0/6 akun · terlewat`).
- **Diperbaiki — rumus gabungan berbeda di tiap tampilan:** Studio memakai Σaktual/Σtarget tanpa batas (bisa >100%, satu akun menutupi yang lain), Peta Pertumbuhan memakai rata-rata mentah dibanding target bawaan (mengabaikan target per akun), Karier memakai Σmin(aktual,target)/Σtarget. Kini satu fungsi `MCFA_STUDIO.aggregate(ids, n, metrik)` (`12-app-core-intro-canvas.js`) dipakai oleh `25-studio-stage.js`, `27-career-stage.js`, `32-career-growth-map.js`, dan kotak "Fokus TAHAP 1" (`_renderKarirTahap1`). **Efek yang terlihat:** persen di Studio bisa lebih rendah dari sebelumnya bila ada akun melampaui target; itu koreksi, bukan penurunan data.
- **Diperbaiki — angka tertulis tetap di Karier (`index.html` + `32-career-growth-map.js`):** "Total Target Audiens 15 Juta+ (3 akun × 1JT + 6 channel × 2JT)" kini dihitung dari target Tahap 3 akun yang benar-benar menerima target (hasil sekarang **14 Juta**: 2 akun followers + 6 channel YouTube, karena akun Persona tanpa target sesuai aturan final yang sudah ada). Jumlah "Jalur Karier"/"Target Ilmu"/"Target Karir" dihitung dari jumlah kartu. Kotak "Status" (dulu ikon api tanpa arti) kini `H-<hari>` sebelum DAY 1, `Tahap n` saat berjalan, `Selesai` sesudahnya.
- **Baru — Riwayat Pencapaian Karier (`47-career-achievements.js`, kunci `mcfa_career_ach_v1`):** mencatat kapan target followers/subscribers/konten per akun per Tahap benar-benar tercapai (aktual ≥ target > 0). Append-only: bila angka dikoreksi di bawah target dicatat "dikoreksi" (riwayat tidak dihapus, tidak tampil sebagai tercapai); tercapai lagi menambah peristiwa baru. Ditampilkan di tab Platform. Data lama diisi lewat migrasi memakai waktu dari riwayat audiens/tanggal upload; bila waktu tak diketahui ditulis "waktu tidak tercatat" (tidak dikarang).
- CSS: `.rm-cp div.late`, `.rm-cp-n`, `.kr-lv-sub`, `.kr-ach-corr` (`tahap.css`).

### Bagian 11 — Migrasi & kompatibilitas (`00-data-migration.js`, dimuat paling awal)
- **Versi struktur data tercatat:** `MCFA_MIGRATE.SCHEMA = 2` (1 = struktur sampai build .13 tanpa penanda). Penanda lokal `mcfa_data_version_v1` (versi, build, waktu, langkah, inventaris kunci). Terlihat di panel "Akun & Cadangan".
- **Aman:** scan hanya-baca dulu; tanpa pekerjaan → tidak ada penulisan. Sebelum menulis dibuat salinan pengaman `mcfa_pre_migration_snapshot_v1` (gagal menyimpan → migrasi dibatalkan, data tidak diubah). Validasi sesudah: kunci tidak hilang, JSON tetap valid, daftar/riwayat tidak berkurang, followers/subs sama; gagal → kunci dikembalikan otomatis. Maks 3 percobaan gagal.
- **Idempoten:** tiap langkah mendeteksi sendiri apakah perlu bekerja; 3× muat ulang tidak menggandakan karantina, buku pencapaian, maupun menimpa salinan pengaman.
- **Langkah:** (1) `karantina-data-rusak` — JSON rusak / bentuk salah (`mcfa_konten_*` bukan array, `mcfa_tahap1_*` bukan objek) disalin ke `mcfa_quarantine_v1` SEBELUM modul lain sempat menimpanya (dulu `save()` menimpa data rusak tanpa jejak); aslinya tidak diubah. (2) `tahap1-normalisasi` — format lama `{followers, subs}` dilengkapi `targets`/`hist`; teks digit murni → angka; `hist`/`targets` yang bukan bentuk semestinya dipindah ke `hist_legacy`/`targets_legacy` (tidak dibuang). (3) `pencapaian-karier-isi-dari-data-lama`.
- **Data lama/tidak terpakai:** tidak ada penghapusan massal. Kunci legacy & tak dikenal dipertahankan dan dicatat di inventaris. (Pembersih `mcfa_adpk_*` dari Bagian 4 tetap hanya menghapus kunci yang tidak berisi centang pengguna.)
- **Penjaga versi lebih baru:** data bertanda versi > 2 tidak disentuh. Impor JSON / pemulihan cloud dari struktur lebih baru ditolak; cadangan lama (tanpa `dataSchema`) diterima dan dimigrasi saat dimuat.
- **Ekspor/cloud:** ekspor membawa `dataSchema`; cloud membawa `__mcfa_data_schema` DI DALAM payload (tidak menambah field dokumen Firestore karena Firestore Rules tidak ada di repositori). Salinan pengaman migrasi, karantina, dan penanda versi bersifat lokal (tidak ikut ekspor/cloud; menjaga batas ±950 KB dan agar penanda tidak terbawa ke perangkat lain).
- API: `MCFA_MIGRATE.report()`, `.summary()`, `.register(step)`, `.restoreSnapshot()` (manual, tidak pernah otomatis).
- **Tidak diubah:** semua migrasi lazy modul lain (`_getKonten`, `renoLoad`, buku Keuangan, `migrateV4` tugas awal) tetap berjalan seperti sebelumnya.
- Berkas baru: `00-data-migration.js`, `47-career-achievements.js`. Berkas diubah: `12`, `19`, `25`, `27`, `30`, `32`, `index.html`, `sw.js`, `assets.json`, `tahap.css`, dokumen.
- Build `20261109.14` (index.html, sw.js, assets.json, README).

### Ditemukan, TIDAK diubah (perlu keputusan pemilik)
- "INDIKATOR PERSONA" di halaman Identitas (`bp-trait-pct`: 87–100%) adalah angka tertulis di HTML tanpa sumber data, tampil seperti progres. Belum diubah karena itu teks buatan pemilik.
- Persentase Renovasi pada profil kosong (13–54%) berasal dari keputusan "status awal 26 Okt 2026" yang sudah terdokumentasi di `renoLoad`; dibiarkan.

## 20261109.13 — Bagian 7: Keuangan dan perhitungan

- **Diperiksa, tanpa perubahan (lolos uji):** pemasukan/pengeluaran tidak tertukar; nominal integer aman (maks Rp 999.999.999.999, desimal/negatif/0 ditolak); saldo = pemasukan aktif − pengeluaran aktif; progres target = pemasukan aktif (pengeluaran tidak menurunkan); edit nominal/jenis memakai id yang sama (tidak ganda); hapus → riwayat dihapus, total & saldo & pencapaian dihitung ulang; tanggal ketat (31 FEB, kosong, masa depan, sebelum 1 JAN 2026 ditolak); klik ganda cepat ditolak; kegagalan `setItem` → buku, saldo, dan memori tidak berubah, pesan gagal tampil; tanggal transaksi identik di zona Jakarta/Los Angeles/Auckland.
- **Diperbaiki — transaksi tertaut Kehidupan:** transaksi bersumber `KH-<id>` yang masih tercentang di Kehidupan kini terkunci di Buku (tombol TERTAUT, pesan penjelasan). Sebelumnya bisa dihapus/diedit manual sehingga target tetap tercentang tanpa transaksi (dua angka berbeda untuk satu informasi). Membatalkan centang di Kehidupan tetap menjadi jalur pembatalan; transaksi yatim (target tak tercentang) masih bisa diedit/dihapus.
- **Diperbaiki — data tidak valid tidak lagi dibuang diam-diam:** `load()` di `21-finance-ledger.js` dulu menyaring transaksi tak sah lalu menimpanya pada penyimpanan berikutnya (hilang tanpa jejak). Kini dipindah ke `invalid` (karantina, tidak dihitung ke saldo, tidak diubah) dan tampil di panel "Perlu verifikasi".
- **Diperbaiki — sourceId tertaut ganda:** dua transaksi aktif dengan `sourceId` Kehidupan yang sama (mis. hasil gabungan dua perangkat) sebelumnya terhitung dua kali. Kini salinan kedua dipindah ke Riwayat dihapus (`reason: duplikat-sumber`) dan tidak dihitung, di `21` dan di `MCFA_FIN_CALC` (`20`).
- **Diperbaiki — uang hantu dari cache saldo:** `fin_milestones_v1.balance` hanyalah cache turunan, tetapi dulu dibaca sebagai "saldo awal lama" bila buku transaksi hilang. Kini cache bertanda `bd` (hanya dipasang bila buku v2 sudah tersimpan) tidak lagi dimigrasi; saldo manual lama yang benar-benar belum dimigrasi tetap diangkat satu kali.
- **Satu sumber hitungan:** `MCFA_FIN_CALC.activeTx()` kini membawa `date/cat/source/sourceId`; kartu "Dompet bulan ini" (`33-finance-tabs.js`) dan "Jajan anak-anak" (`12-app-core-intro-canvas.js`) memakainya, bukan membaca & menjumlah `fin_ledger_v1` mentah (tanpa filter) sendiri-sendiri.
- **Tanggal:** `20` memakai `mcfaParse`/`mcfaIsValidIso`; edit tanggal pencapaian menolak tanggal masa depan dan sebelum awal periode Keuangan; `21` memakai `mcfaIsValidIso` (format tetap `YYYY-MM-DD`).
- **Baru (hanya baca):** `MCFA_FIN_LEDGER.selfCheck()` — id ganda, nominal tak aman, tanggal tak sah, sourceId ganda, saldo ≠ pemasukan − pengeluaran, saldo periode ≠ saldo total, transaksi tertaut yatim.
- Tidak diubah: `financeStart` (2026-01-01), daftar target keuangan, angka saldo/target pengguna.
- Build `20261109.13` (index.html, sw.js, assets.json, README).

## 20261109.12 — Bagian 6: Kehidupan dan Aktivitas

- **Diperbaiki:** `baResetAll()` (`10-activity-daily-calendar.js`) mengosongkan centang di layar sebelum menghapus kuncinya; bila `removeItem` gagal, layar tampak kosong padahal data masih tersimpan. Kini centang yang aktif dipulihkan di layar dan muncul pesan "Reset belum tersimpan".
- **Diperiksa, tanpa perubahan (lolos uji):**
  - Target Kehidupan (`toggleGoal`): centang → `fathul_light_v1` + cap tanggal; target bernominal → tepat satu transaksi Keuangan bersumber `KH-<id>` (saldo mengikuti); batal centang → transaksi dibatalkan, total kembali, transaksi manual tidak ikut terhapus; centang ulang → tetap satu transaksi; nominal berubah → transaksi diperbarui (bukan ganda). 30 dari 30 target memiliki nominal.
  - Kegagalan simpan: `fathul_light_v1` gagal → centang dibatalkan; buku Keuangan gagal → centang dibatalkan dan tidak ada transaksi yatim.
  - Kegiatan Sehari-hari (`baToggle`/`baSave`): centang/batal tersimpan per hari, bertahan setelah buka kembali, rollback saat gagal simpan, tidak bisa dicentang sebelum DAY 1.
- Belum ada tautan Kehidupan → Karier otomatis di kode; tidak ditambahkan karena tidak ada target Karier yang bernominal/berkaitan secara eksplisit (tanda: perlu keputusan pemilik).
- Build `20261109.12` (index.html, sw.js, assets.json, README).

## 20261109.11 — Bagian 5: Studio (konten, posting, followers/subscribers)

- **Riwayat followers/subscribers tidak lagi terpotong:** batas otomatis 50 catatan di `MCFA_STUDIO.save()` (`12-app-core-intro-canvas.js`) dihapus. Tiap catatan kini menyimpan waktu, nilai lama → baru (`c`) dan selisih (`dl`). Catatan lama tetap valid (tanpa `dl`). Panel "Riwayat audiens" (10 terbaru, jumlah total tertera) ditambahkan di bawah form angka akun; seluruh riwayat tetap tersimpan.
- **Riwayat perubahan konten tidak lagi terpotong:** batas 40 entri di `_kontenHist()` dihapus (komentar lamanya sendiri menyatakan "tidak pernah dihapus otomatis"). Penghapusan oleh pengguna dibuat di Bagian 8.
- **Jembatan produksi → Studio (`42-content-bridge-studio.js`):**
  - Bug: tahap dibatalkan lalu dicentang lagi membuat konten tertaut tetap 'Dalam Produksi'. Kini kembali ke 'Siap Upload' pada konten yang sama (hanya bila penurunan status berasal dari sinkronisasi; status yang diubah manual tidak ditimpa).
  - Rekonsiliasi baru: konten tertaut (`src` 'adpp:…') yang sumber produksinya hilang → 'Siap Upload' turun ke 'Dalam Produksi' (tidak dihapus). Yang sudah 'Sudah Diupload' TIDAK disentuh. `MCFA_T6.reconcile()` (hanya baca) melaporkan yatim, yatim-terupload, dan duplikat per sumber.
- **Batal upload (`_toggleKonten`):** konten asal produksi Adaptasi kembali ke 'Siap Upload' (sebelumnya jatuh ke 'Ide' karena `productionKey` sengaja kosong).
- Diperiksa tanpa perubahan: upload sebelum 21 NOV ditolak; tanggal upload = tanggal Jakarta; konten dihitung sekali (dedup id); status Siap Upload tidak dihitung posting; batal upload menurunkan hitungan; kegagalan simpan (`setItem` error) mengembalikan data; ID akun statis di `AKUN` (Pusat Akun hanya menyimpan meta/kategori per ID, tidak bisa membuat akun ganda).
- Uji (Chromium headless, jam simulasi 17 & 21 NOV 2026): 60 pembaruan followers → 60 catatan + selisih; 55 entri riwayat konten utuh; sinkron 3× → 1 konten; batal/ulang tahap; upload 21 NOV → posting 1, batal → 0; yatim terupload tetap ada; 0 error JS.
- Build `20261109.11` (index.html, sw.js, assets.json, README).

## 20261109.10 — Bagian 3C: transisi 20→21 NOV 2026 (Persiapan M.C.F.A Project Selesai)

- **Diperiksa (tanpa perubahan perilaku):** `46-persiapan-selesai.js` sudah memindah kartu `#heroTugasAwal` dan `#heroAdaptasi` ke `#pspGroup` tepat di bawah `#heroHarian`, memakai `mcfaTodayIso()` (Asia/Jakarta) dan `MCFA_CORE.projectStart`. Yang dipindah hanya elemen; ID, pendengar klik, dan localStorage tidak disentuh.
- **Diperbaiki:** pada jalur "reload ditunda" (pengguna sedang mengetik / dialog terbuka, `41-midnight-rollover.js` menunda reload), kartu baru berpindah sampai 60 detik setelah 00:00. Kini `46` memasang penjadwal tepat di 00:00:00 WIB (`arm()` / `MCFA_PSP.msToStart()`), dihitung dari jam dinding Jakarta, dipasang ulang tiap putaran dan saat aplikasi kembali terlihat (aman setelah perangkat tidur). Tidak ada kunci localStorage baru.
- Uji (Chromium headless, jam simulasi, zona perangkat Los Angeles & Auckland): 23:59:xx → 00:00 pindah otomatis tanpa reload manual; 1 kelompok, 1 salinan tiap kartu, tanpa ID ganda; centang Tugas Awal (3–4 tugas) tetap; centang/batal centang di dalam kelompok tetap memperbarui progres; buka segar 20 NOV (tampilan lama), 21 NOV 00:00, 22 NOV (tampilan baru); `?preview=selesai`; batas 16:59:59.999Z = Day 0, 17:00:00.000Z = Day 1.
- Build dinaikkan ke `20261109.10` (index.html, sw.js, assets.json, README).

## 20261109.9 — Bagian 4: logika jadwal lama (MCFA_ADPK) dimatikan

- **Dihapus dari runtime:** modul `MCFA_ADPK` di `07-adaptation-program.js` (jadwal konten bertahap mulai 3 NOV, `PLAN_START`, `FIX/ENTRY`, `OFFICIAL` 21–22 NOV, penulisan `mcfa_adpk_log_v1`). Tidak ada lagi kode yang bisa membuat data baru bertanggal 3 NOV.
- **Dependensi dialihkan ke data resmi:** `42-content-bridge-studio.js` `selfCheck()` kini memeriksa `MCFA_CORE` (studioStart = contentStart = 21 NOV) + daftar `AKUN`, dan memastikan `window.MCFA_ADPK` tidak ada. Kartu "JADWAL AWAL" di profil akun (`12-app-core`, `_renderPostingSys`) kini memakai `MCFA_CORE.contentStart` + `AKUN`; keluaran diuji identik dengan versi sebelumnya untuk 11 akun.
- **Dilepas:** pernyataan "BARONGSUKMA akun pertama" di selfCheck — itu hanya urutan larik jadwal lama, bukan data resmi baru. Urutan upload hari pertama tidak lagi diasumsikan.
- **Kunci lama** `mcfa_adpk_log_v1`, `mcfa_adpk_log_v1_prev`, `mcfa_adpk_v1`: tidak ada kode yang membacanya lagi. `MCFA_ADPK_LEGACY.clean()` (jalan otomatis saat dimuat, idempoten, tanpa kunci baru) menghapus kunci yang terbukti tidak berisi centang; kunci yang berisi centang pengguna atau tidak terbaca DIPERTAHANKAN dan dilaporkan lewat `MCFA_ADPK_LEGACY.report()` untuk diputuskan pengguna (Bagian 8).
- Uji: tidak ada error JS; `MCFA_T6.selfCheck()`, `mcfaSelfCheck()`, `TAH.verify()` bersih; `MCFA_ADP`/`MCFA_ADPP` tetap termuat; 18 NOV dan 21 NOV 00:00 tanpa error. Build `20261109.9`.

## 20261109.8 — Bagian 2: ketetapan tanggal (audit final)

- **Validasi tanggal ketat:** `mcfaIsValidIso()` baru; `mcfaParse()` kini mengembalikan *Invalid Date* untuk tanggal yang tidak ada (31 FEB, 29 FEB 2027, bulan 13) — sebelumnya diam-diam bergeser ke bulan berikutnya.
- **Zona waktu Asia/Jakarta tunggal:** `mcfaNowJakarta()` kini dihitung dari UTC+7 tetap (`MCFA_TZ_OFFSET_MIN`), tanpa `Intl` dan tanpa bergantung zona perangkat; `mcfaMidnight()` tanpa argumen memakai tanggal Jakarta (dulu zona perangkat). Ditambah `mcfaJakartaParts()` (jam/menit WIB untuk uji pergantian hari).
- **Satu parser:** 7 salinan `new Date(parseInt…)` di `10-activity-daily-calendar.js` dan `12-app-core-intro-canvas.js` dialihkan ke `mcfaParse`; fallback `new Date()` di `11`, `31`, `46` diganti `mcfaTodayIso()/mcfaNowJakarta()`.
- **`mcfaSelfCheck()`** ditambah: hari 7 tanggal kunci (21 NOV 2004 MINGGU … 20 NOV 2029 SELASA), penolakan 31 FEB / 29 FEB 2027 / bulan 13, tanggal lahir & awal fase setelah project.
- Uji: 9 jam-simulasi (1, 14, 15, 20 NOV 23:59, 21 NOV 00:00, 21 NOV 2027, 29 FEB 2028, 20 & 21 NOV 2029) × 3 zona perangkat (Jakarta, Los Angeles, Auckland) → hasil identik; 0 error JS; durasi 14 / 6 / 1.096 benar.
- Tidak diubah: `MCFA_CORE` (nilai sudah sesuai tabel resmi), `financeStart` tetap 2026-01-01. Build `20261109.8`.

## 20261109.7 — Tugas Awal: panel data lama tanpa tanggal dihapus

- **Dihapus dari Tugas Awal MC FATHUL ADZIM:** seluruh panel di bawah kalender — **Tugas Lainnya** (Makan, Buat logo KP.Cihuy), **Daftar Dekorasi Studio** (A. Pembelian dan Pengumpulan Bahan, B. DIY dan Dekorasi) dan **Persiapan Akhir** (Kamar, Studio, Rumah, Peralatan dan Perlengkapan, Project, Persiapan Hidup Baru, Dekorasi Studio, Branding Seluruh Akun). Tugas Awal kini hanya berisi isi kalender 1–14 NOV.
- **Hitungan progres:** 189 → **85 tugas** (semua dari 8–14 NOV). Bilah progres, "selesai / belum", dasbor Aktivitas, dan "tugas berikutnya" otomatis mengikuti.
- **Tetap ada:** *Lantai vinyl* (`dek-1-12`) tetap di 11 NOV karena memang bagian kalender.
- **Data aman:** 104 ID yang dihapus dicatat di `TAH.arsip().dataLama` (nonaktif, tidak dirender, tidak dihitung). Centang lamanya di localStorage tidak dihapus.
- `TAH.verify()` diperbarui (85 tugas aktif, arsip 114 ID unik, `#tahExtra` tidak ada lagi). Elemen `#tahExtra` dihapus dari `index.html`.
- Build dinaikkan ke `20261109.7` (index.html, sw.js, assets.json, README).

## 20261109.6 — FINAL UPDATE langkah 7: data lama dikembalikan, Adaptasi tetap 15–20 NOV, audit tanggal

- **Koreksi langkah 6:** data lama Tugas Awal yang TIDAK diperintahkan hapus kembali aktif sebagai panel **tanpa tanggal** di bawah kalender (`#tahExtra`): Makan, Logo KP.Cihuy (blok "Tugas Lainnya"), Daftar Dekorasi Studio (19 item; Lantai vinyl tetap hanya di 11 NOV), dan Persiapan Akhir Menyeluruh (83 item `h20-…`). Tidak masuk kalender 1–14 NOV, tetap ikut hitungan progres. Total aktif **189** (85 kalender + 104 data lama).
- **Tetap dihapus (arsip nonaktif, tidak dihitung):** grup "TUGAS LAMA" dan 5 tugas yang diperintahkan hapus — Cukur rambut, Mandi wajib, Sholat tobat, Dzikir, Ucapan Caca — beserta 5 ulangannya di Persiapan Akhir. 199 − 10 = 189. Centang lama tidak dihapus dari penyimpanan.
- **Adaptasi dikonfirmasi 15–20 NOV 2026 (6 hari)**; tidak ada perubahan pada `adaptEnd`. Komentar "8–20 NOV" di `index.html` dan `07-adaptation-program.js` dikoreksi menjadi 15–20 NOV.
- **Audit tanggal:** dihapus sisa konsep "Tugas Persiapan Lanjutan 3–4 NOV" (`prepStart/prepEnd/prepTotalDays`, kartu di timeline Kehidupan, tes) karena 3–4 NOV adalah Perencanaan; dihapus `decoStart/decoTotalDays` (daftar dekorasi kini tanpa tanggal); teks "dijalankan di dalam periode Tugas Awal" di timeline Kehidupan dikoreksi. Tanggal lain (DAY 1 21 NOV 2026, akhir proyek 20 NOV 2029, fase hidup, Tahap 1/2/3, Barongsukma, posting konten) diperiksa: semua konsisten.
- `TAH.verify()` diperbarui (14 tanggal, 189 tugas, arsip 10, tidak ada ID di dua tempat). Hasil: tanpa temuan.

## 20261109.5 — FINAL UPDATE langkah 6: periode Tugas Awal 1–14 NOV, tugas lama diarsipkan, kalender 14 tanggal

- **Periode (Bagian 3):** `MCFA_CORE.taskEnd` 2026-11-20 → **2026-11-14** (14 hari). Judul "TUGAS AWAL HARIAN" → **TUGAS AWAL MC FATHUL ADZIM**; semua teks periode, jumlah hari, dan label "1 NOV — 14 NOV 2026" mengikuti sumber tunggal. 15 NOV bukan lagi bagian Tugas Awal; `projectStatus`, status dashboard Aktivitas, tes mandiri, dan komentar disesuaikan (Tugas Awal 1–14 → Adaptasi mulai 15 → DAY 1 21 NOV). Status "Tugas Persiapan" 3–4 NOV dihapus dari penentu status (3–4 NOV = Perencanaan).
- **Tugas lama (Bagian 4):** grup "TUGAS LAMA (DIPERTAHANKAN)" di 8 & 9 NOV dihapus dari tampilan. Dikeluarkan dari daftar aktif dan semua hitungan: Cukur rambut, Mandi wajib, Sholat tobat, Dzikir, Ucapan Caca, serta Makan dan Logo KP.Cihuy (satu grup yang sama). Daftar Dekorasi Studio (15–20 NOV, 19 item selain Lantai vinyl) dan "Persiapan Akhir Menyeluruh" 20 NOV (88 item `h20-…`) juga keluar karena berada setelah 14 NOV dan tidak ada di data final.
- **Arsip nonaktif:** `ARSIP` (7 + 19 + 88 = 114 ID) di `11-initial-tasks-nov.js`, dapat dibaca lewat `TAH.arsip()`. Tidak dirender dan tidak dihitung. Centang lama di localStorage TIDAK dihapus.
- **Kalender (Bagian 5):** strip kalender tepat 14 tanggal (1–14 NOV); 1–7 NOV bertanda Perencanaan. Legenda diganti "1–7 NOV = perencanaan · 8–14 NOV = tugas harian".
- **Hitungan (Bagian 9):** total aktif **85** (sebelumnya 199 = 85 aktif + 114 arsip). Dihitung dari ID unik di daftar aktif; centang arsip tidak ikut menghitung (diuji).
- `TAH.verify()` ditulis ulang: 14 tanggal, tidak ada entri di luar periode, tidak ada grup/tugas lama aktif, arsip 114 ID dan tidak bocor ke daftar aktif, total 85. Hasil: tanpa temuan.
- **Belum dikerjakan:** akhir Program Adaptasi (masih 20 NOV, 6 hari; menunggu konfirmasi apakah Adaptasi hanya 15 NOV) dan pemeriksaan tanggal menyeluruh langkah 7 (halaman Akun/Studio, riwayat).

## 20261109.4 — FINAL UPDATE langkah 5: konsep visual "garis akhir"

- Di dalam kelompok PERSIAPAN M.C.F.A PROJECT SELESAI (bagian atas, sebelum dua bagian data): jalur perjalanan **TUGAS AWAL ✓ → ADAPTASI ✓ → ⚑ DAY 1 (tanggal dari `MCFA_CORE.projectStart`)**, lalu tiga kalimat bertingkat: SELESAI MENYIAPKAN. / SIAP MENJALANI. / **SAATNYA MENJADI MC FATHUL ADZIM.** dan catatan penutup "Semua fondasi sudah dibangun. Semua persiapan telah diselesaikan."
- Tiap bagian (1 Tugas Awal, 2 Adaptasi) diberi pil "✓ SELESAI". Data, progres, dan riwayat di kartu tidak diubah.
- Satu animasi singkat (garis emas tergambar saat dibuka); mati otomatis bila perangkat memakai reduced-motion. Hanya CSS + HTML di `46-persiapan-selesai.js` dan `components.css`.

## 20261109.3 — FINAL UPDATE langkah 3–4: kelompok PERSIAPAN M.C.F.A PROJECT SELESAI

- Berkas baru `46-persiapan-selesai.js` (terdaftar di index.html, sw.js, assets.json). Mulai **21 NOV 2026 (DAY 1)** halaman Kegiatan menampilkan: 1) KEGIATAN SEHARI-HARI, 2) PERSIAPAN M.C.F.A PROJECT SELESAI tepat di bawahnya. Tugas Awal dan Adaptasi tidak lagi tampil terpisah di halaman utama.
- Klik kelompok → dua bagian bernomor: **1 TUGAS AWAL MC FATHUL ADZIM** dan **2 ADAPTASI**. Yang dipindah hanya penempatan kartu (elemen, ID, pendengar klik apa adanya); daftar tugas, riwayat, tanggal, dan data localStorage masing-masing tidak disentuh dan tidak digabung.
- Sebelum 21 NOV tampilan lama tetap dipakai agar tugas yang sedang dikerjakan tidak tertutup. Pratinjau kapan saja: buka aplikasi dengan `?preview=selesai`.
- Desain (`components.css`, akhir berkas): kartu ivory + emas champagne, lebih kecil & lebih sempit dari kartu hero, segel centang emas, label "SELESAI MENYIAPKAN · SIAP MENJALANI", tanpa animasi berlebih (hormati reduced-motion).
- Belum dikerjakan (langkah 5–6): elemen visual "garis akhir" di dalam kelompok, dan pemeriksaan tanggal menyeluruh (teks Tugas Awal "1–20 NOV · 20 hari" masih lama).

## 20261109.2 — FINAL UPDATE langkah 2: Tugas Awal disusun ulang (1–14 NOV 2026)

- **1–7 NOV = PERENCANAAN**: tanpa tugas harian, status & kartu tanggal khusus (`components.css` `.s4`).
- **8 NOV** Buat M.C.F.A Project · Buat jadwal olahraga baru. **9 NOV** Pemanasan olahraga pertama (1) · Pemanasan running pertama (1) · Perbagus kamar Ayla (pasang terpal). **10 NOV** Buat pull up · samsak · pemberat · buku fake. **11 NOV** Pasang lantai vinyl · Ganti tempat sendok · Tambahkan tanaman hias. **12 NOV** Buat print A6 Kehidupan MC Fathul Adzim · Buat mata pelajaran. **13 NOV** Branding (11 akun × 5 tugas, utuh dari tanggal 5 lama). **14 NOV** BERESKAN DAN BERSIHKAN STUDIO DAN RUMAH (seluruh isi tanggal 2 + tanggal 3).
- ID tugas lama dipertahankan, jadi centang & riwayat tetap menempel. Lantai vinyl berbagi satu centang dengan daftar dekorasi (`dek-1-12`, dihitung sekali). 3 tugas baru: terpal Ayla, ganti tempat sendok, tanaman hias → total 196 → 199.
- Tugas lama yang tidak ada di jadwal baru (Makan, Logo KP.Cihuy, Cukur rambut, Mandi wajib, Sholat tobat, Dzikir, Ucapan Caca) tidak dibuang: grup "TUGAS LAMA (DIPERTAHANKAN)" di 8 & 9 NOV.
- Dihapus sebagai halaman: LIBUR 6 NOV dan kumpulan tugas 7 NOV (isinya sudah tersebar di tanggal baru). Daftar Dekorasi tampil mulai 15 NOV. `TAH.verify()` ditulis ulang (hasil: tanpa temuan).
- **Belum diubah (menunggu langkah 3–6):** 20 NOV "Persiapan Akhir Menyeluruh" dan batas akhir Tugas Awal (`taskEnd`).

## 20261109.1 — FINAL UPDATE langkah 1: tanggal Adaptasi → 15 NOVEMBER 2026

- `MCFA_CORE.adaptStart` 2026-11-08 → **2026-11-15** (akhir tetap 20 NOV; 6 hari). Semua halaman membaca dari sumber ini, jadi header, kalender Adaptasi, rotasi produksi konten, status harian dan dashboard ikut berubah.
- Teks cadangan di `index.html` (rentang & jumlah hari) diperbarui; tes mandiri `04`/`08` disesuaikan (hasil: CORE OK).
- Daftar Dekorasi Studio tetap pada penempatan lamanya (8 NOV) lewat konstanta `DEK_START` di `11-initial-tasks-nov.js`; tidak ikut pindah.
- Data di localStorage tidak dihapus: centang Adaptasi bertanggal 8–14 NOV tetap tersimpan, hanya tidak lagi ditampilkan.
- Build 20261107.6 → 20261109.1 (index.html, sw.js, assets.json, manifest.json, README).

> Catatan: entri di bawah build 20261107.6 ditulis saat proyek masih memakai folder `css/`, `js/`, `assets/`. Sejak 20261107.6 semua berkas ada langsung di root: `js/12-…` kini cukup `12-app-core-intro-canvas.js`, `css/polish.css` → `polish.css`, `assets/images/…/x.jpg` → `x.jpg`.

## 20261107.6 — perbaikan GitHub Pages (struktur satu tingkat, startup tahan gagal, ikon baru)

**Penyebab macet di logo loading (terbukti dari kode & uji)**
- Splash (`#splashScreen`) hanya bisa ditutup oleh `05-splash-particles.js`. Jika berkas JS/CSS tidak ditemukan (404) — misalnya folder `css/` `js/` tidak ikut terunggah ke GitHub — splash tertahan selamanya (diuji ulang: gejalanya sama dengan screenshot).
- Kode canvas di splash dan di awal `12-app-core-intro-canvas.js` tidak dilindungi: bila `getContext('2d')` gagal, seluruh berkas inti (190 KB) ikut mati.
- Tiga `<script>` Firebase (gstatic) bersifat memblokir pemuatan; Google Fonts memblokir render.
- `sw.js`: `cache.addAll` gagal total bila satu berkas gagal; setiap navigasi (termasuk ke Atlas) ditimpa ke kunci `./index.html`; respons 404 bisa tersimpan; `controllerchange` memicu reload otomatis pada kunjungan pertama.

**Perbaikan**
- Struktur: semua berkas dipindah ke root (tanpa subfolder); seluruh referensi (HTML, CSS `url()`, JS, SW, manifest, registri) diperbarui. Tidak ada nama berkas yang bertabrakan.
- `index.html`: *startup guard* inline (batas keras 7 dtk, tap-untuk-lewati, pesan berkas gagal + tombol muat ulang); Firebase dimuat non-blokir lewat loader (modul `19-cloud-account-sync.js` hanya dijalankan setelah SDK siap; kode modul tidak diubah); Google Fonts non-blokir.
- `05-splash-particles.js`: timer penutup & tap-to-skip dipasang PERTAMA; canvas opsional dan dibungkus try/catch. Animasi dipertahankan.
- `12-app-core-intro-canvas.js`: canvas intro dibungkus try/catch; reload otomatis oleh Service Worker hanya saat PEMBARUAN (bukan instalasi pertama).
- `sw.js` ditulis ulang: aset inti vs opsional, install tidak pernah gagal karena satu berkas, hanya respons 200 disimpan, kunci cache = URL halaman, navigasi network-first dengan batas 4 dtk, bersihkan cache lama saat activate, scope relatif (aman di subpath).
- Ikon: `icon-192.svg` dan `icon-512.svg` didesain ulang dengan Bismillah lengkap berharakat (بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ) di atas MCFA, lalu garis emas, lalu PROJECT. Teks diubah menjadi SVG path sehingga identik di semua perangkat. Ditambah `favicon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`; manifest & `<head>` diperbarui.
- `assets.json`: dibangun ulang dari berkas yang benar-benar ada (sebelumnya build 20261106.2 dan tidak memuat `44-stats-info.js`, `45-kpc-profile.js`, `stats-info.css`, `kpc-profile.css`).
- Versi seluruh proyek: 20261107.5 → 20261107.6.

**Tidak diubah:** data, tanggal, perhitungan, kunci localStorage, struktur Firestore, konfigurasi Firebase, logika bisnis, tampilan halaman.

## 20261107.5 — 7 NOV 2026 (halaman akun ringkas + Daftar Pelajaran bergaya LMS)

**Halaman akun (M.C.F.A STUDIO)**
- `js/12`: checklist "Fokus Identitas & Branding" (Persona) beserta versi "Perkembangan Proyek" (Kolaborasi) dan "Pencapaian Proyek" (Adik) dihapus dari semua akun: judul, bar progres, dan 5 butir checkbox. Isinya tidak hilang — tetap tampil sekali di bagian bawah akun (**Strategi Konten**).
- Statistik akun dipertahankan. Dua kotak yang dulu dihitung dari checkbox (persentase) diganti statistik nyata: Kolaborasi → *Perkembangan Akun* (F · S), Adik → *Konsistensi Aktivitas*.
- `_fokusLoad/_fokusToggle` dan CSS `.psys-fk` dihapus. Data lama `mcfa_fokus_<akun>` di localStorage tidak disentuh.

**Pembelajaran SHEINA**
- `js/12`, `js/36`: daftar checkbox diganti kartu pembelajaran (`_pLearnHtml`): program (deskripsi, tujuan, progres) → kategori → kartu materi (ikon, judul, deskripsi, indikator progres). Tap kartu = tandai selesai.
- `PERSON.sheina.lms` (baru): ikon, warna, dan deskripsi. `belajar` (nama & urutan materi) tidak diubah; kunci simpanan `k0…k11` sama, sehingga progres lama tetap terbaca oleh Stats & kartu Sheina.
- `css/layout.css`: gaya `.pl-*`; aturan `.xt-ck/.xt-box/.xt-pbar/.xt-ptxt` dihapus.

## 20261107.4 — 7 NOV 2026 (revisi tombol Persona)
- `css/polish.css`: tombol panah Persona diperkecil (44 → 34 px, ikon 18 px; seluruh header tetap area ketuk). Teks header sedikit diperbesar: nama 21 → ±24 px (menyesuaikan lebar layar), badge 8,5 → 10 px, baris kode 9 → 10,5 px; layar ≤380px sedikit dirapatkan agar tidak terpotong. Foto, warna, isi, dan struktur kartu tidak berubah.

## 20261107.3 — 7 NOV 2026 (Integrasi Kehidupan → Keuangan: otomatis, sinkron undo)

**Diubah**
- `js/12-app-core-intro-canvas.js`: pop-up konfirmasi "Catat pengeluaran … ke Keuangan?" dan konfirmasi hapus saat undo DIHAPUS. Centang target bernominal = transaksi otomatis (ID `KH-<id target>`); undo = transaksi dibatalkan; bila buku gagal menyimpan, centang dibatalkan agar tidak pernah berbeda. Jenis transaksi 'out' (atau `ftype` bila diset), kategori: utang → "Cicilan / Hutang", lainnya → "Lainnya". Item tanpa nominal tidak membuat transaksi. Tambah `mcfaGoalNominalChanged(id)` untuk memperbarui transaksi bila nominal berubah.
- `js/21-finance-ledger.js`: tambah `MCFA_FIN_LEDGER.syncLinked(sid, spec|null)` — idempoten (tambah / perbarui / hapus duplikat / batalkan). `addLinked/removeLinked/hasLinked` tetap. Transaksi manual dan historis tidak disentuh; transaksi yang dibatalkan masuk "Riwayat dihapus".

**Pengujian (Chromium 390px):** centang → 1 transaksi, saldo & pengeluaran berubah, 0 dialog; undo → kembali ke saldo awal; undo+centang cepat & sinkron dua kali → tetap 1 transaksi; nominal 120→130 jt → transaksi diperbarui; refresh → centang & transaksi tetap; transaksi manual utuh; item tanpa nominal → tidak ada transaksi; 0 pageerror. BELUM diuji: HP Android asli, cloud sync/Firebase.

## 20261107.2 — 7 NOV 2026 (M.C.F.A Studio: tombol panah kartu Persona)

**Diubah (hanya tombol panah & interaksinya)**
- `css/polish.css`: panah `::after` pada `.bp-persona-header` diganti tombol bulat 44×44 px (warna solid sesuai warna Persona, ikon chevron putih tebal, bayangan + cincin putih), diletakkan absolut sehingga tata letak teks tidak bergeser. Area klik header diperluas (padding 8px, margin negatif agar tata letak tetap). Respons: hover (desktop), tekan = mengecil + redup + cincin melebar, putar 90° ke bawah saat terbuka; mati bila `prefers-reduced-motion`.
- `js/15-avatar-upload.js`: header Persona kini dapat difokus dan dibuka dengan Enter/Spasi (`role=button`, `aria-expanded`). `toggleBpPersona` asli tidak diubah.
- Foto, nama, warna kartu, deskripsi, isi, dan struktur kartu tidak diubah. Build 20261107.2.

**Pengujian (Chromium):** HP 390px (sentuh) dan desktop 1280px — tap/klik pada panah membuka lalu menutup kedua Persona; Enter/Spasi berfungsi; tombol 44×44 px; tidak ada pageerror.

## 20261107.1 — 7 NOV 2026 (Tugas Awal: libur 6 NOV, kumpulan 1–5 NOV di 7 NOV · visual tugas Adaptasi)

**Diubah**
- `js/11-initial-tasks-nov.js`: 6 NOV = LIBUR (Istirahat · Fresh · Recovery), tanpa tugas dan tanpa progres. 7 NOV menampilkan seluruh tugas 1–5 NOV memakai ID yang SAMA dengan tanggal asal (satu centang; centang/undo dari tanggal mana pun langsung sinkron). Daftar dekorasi studio tampil 8–20 NOV (ID `dek-*` dan centangnya tidak berubah). Tambah `TAH.verify()`.
- `js/07-adaptation-program.js` + `css/polish.css`: tampilan tugas Adaptasi saja — warna per kategori, tebal (Bold/Semibold/Regular) per tingkat penting, emoji hanya di tugas kunci. Nama, ID, urutan, centang, progres tidak berubah.
- Build 20261107.1 (index.html, sw.js, README).

**Pengujian (Chromium 390px, tanpa jaringan):** total tetap 196 tugas unik; 7 NOV = 15 blok / 88 tugas; centang di 7 NOV ↔ 1 NOV dan 4 NOV ↔ 7 NOV sinkron dua arah, tanpa hitungan ganda; data bertahan setelah reload; `TAH.verify()`, `MCFA_ADP.verify()/audit()` kosong; 0 pageerror. BELUM diuji: HP Android asli, offline/PWA, Firebase, tangkapan layar visual Adaptasi.

## 20261106.10 — 6 NOV 2026 (Bagian 3: audit integrasi + perapian)

**Audit (tanpa perubahan perilaku):** Studio, Karier, dan Pusat Akun sudah membaca satu sumber `MCFA_STUDIO` (`mcfa_tahap1_<akun>` untuk audiens/target, `mcfa_konten_<akun>` untuk konten). "Siap Upload" tidak dihitung sebagai upload; Produksi Konten → Studio tidak membuat data ganda.

**Dirapikan**
- `js/04-core-timeline.js`: tambah `mcfaTodayIso()` (tanggal hari ini Asia/Jakarta, 'YYYY-MM-DD') sebagai satu-satunya sumber tanggal berbentuk teks.
- `js/12`, `js/20`, `js/21`, `js/33`: empat salinan `Intl.DateTimeFormat(... 'Asia/Jakarta')` diganti `mcfaTodayIso()`.
- `js/30-local-backup-json.js`: nama file backup memakai tanggal Jakarta (sebelumnya UTC, bisa mundur sehari pukul 00.00–07.00 WIB).
- `js/12`: konstanta `TAHAP1` kini hanya rentang tanggal; target Tahap 1 hanya dari `MCFA_TAHAP.def` (nilai cadangan 500.000/1.000.000 dihapus).
- `js/31-studio-account-hub.js`: kartu "Target Subs" di Profil akun Dunia Ayla kini mengikuti target tahap (`_tgtStat`), bukan "2 JT" statis.

**Pengujian (Chromium 390px, tanpa jaringan)**
- 12 NOV 23:30 WIB → 2026-11-12; 13 NOV 05:00 WIB (UTC masih 12 NOV) → 2026-11-13.
- Followers Barongsukma diubah → Karier dan ringkasan Studio ikut berubah, lalu dikembalikan.
- Konten status Siap tidak dihitung; ID sama dihitung sekali; sinkron Produksi→Studio dua kali = 1 item; batal tahap → status Produksi.
- Kartu Ayla Tahap 1 = "1 JT" (sebelumnya "2 JT" statis). `MCFA_ADP.verify/audit`, `MCFA_T6.selfCheck`, `MCFA_ADPK.selfCheck` kosong; 0 pageerror.
- Catatan: `MCFA_ADP.audit()` yang dijalankan sebelum halaman selesai dimuat (<~3 dtk) bisa melaporkan "Running/Strength muncul 0×" karena label olahraga Sehari-hari belum dirender; setelah dimuat hasilnya kosong.
- BELUM diuji: HP Android asli, offline/PWA, dua perangkat, Firebase.

## 20261106.9 — 6 NOV 2026 (Bagian 2: Program Adaptasi tetap, satu sumber tugas)

**Diubah**
- `js/07-adaptation-program.js`: peningkatan tugas bertahap DIHAPUS total (`RAMP_OFFSET`, `DAY_OF`, `lvlOf()`, `newOf()`, label BARU, teks "+N tugas baru hari ini").
- Daftar tugas rutinitas Program Adaptasi tidak lagi ditulis ulang di 07. Nama, urutan, kategori, dan penempatan dibaca saat render dari Kegiatan Sehari-hari (`#ba-blk-*` di index.html), jadi tidak bisa berbeda. Dibaca saat render karena 07 dimuat sebelum blok Sehari-hari selesai di-parse.
- Semua tanggal 8–20 NOV (13 hari) memakai daftar yang sama: 48 tugas rutin (Pagi 20, Siang 3, Sore 3, Latihan Boxing 6, Malam 6, Menjelang Tidur 10). Sebelumnya tugas ini bertambah per hari.
- Keputusan pengguna: Adaptasi hanya Qhodo (1) per waktu sholat. Qhodo (2)/(3) tetap di Kegiatan Sehari-hari (`ADP_SKIP`, 10 kunci; satu-satunya perbedaan yang diizinkan).
- `MCFA_ADP.verify()` kini memeriksa: jumlah sama dengan Sehari-hari (dikurangi Qhodo (2)/(3)), ID unik, daftar identik di 13 tanggal, tidak ada RAMP_OFFSET, tidak ada label BARU. `audit()` jadwal olahraga disesuaikan.
- `css/components.css`: aturan `.adp-new` dihapus.
- API publik: `MCFA_ADP.level` dan `MCFA_ADP.rampOffset` dihapus; `ids` dan `catalog` kini fungsi.

**Dipertahankan (tidak diubah)**
- 48 ID tugas lama (kunci `mcfa_adp_v1_<tanggal>`), checklist per tanggal tetap terpisah, `MCFA_WORKOUT`, produksi konten (`08-...`), `MCFA_CORE`, tanggal resmi.

**Pengujian (browser nyata, Chromium 390px, tanpa jaringan)**
- 13 tanggal: jumlah dan susunan tugas identik; olahraga sesuai hari (8 NOV Minggu = Running, 9 NOV Senin = Strength Training); `verify()` dan `audit()` kosong; 0 label BARU.
- Centang 8 NOV tidak muncul di 9 NOV; ID unik 48; ID lama terbaca; tanpa pageerror.
- BELUM diuji: perangkat Android asli, offline/PWA, dua perangkat, Firebase.

## Build 20261106.8 — Langkah 4 & 5: posisi foto Sheina di kartu PROJECT ADIK SENDIRI
- **Masalah:** foto Sheina Shafira Anggreni (avatar kedua di kartu PROJECT ADIK SENDIRI, halaman M.C.F.A STUDIO) tampak bergeser ke kiri dan menyempit. Penyebab: `<span class="ah-pph">` berada di dalam wrapper `.ah-stack` kedua, sehingga `<img>`-nya ikut terkena aturan `.ah-cat .ah-stack img` (lebar/tinggi 28px `!important`, `margin-left:-11px`, padding dan border ganda). Terukur sebelum perbaikan: gambar 22×28 px, tergeser 2,5 px ke kiri dan 3 px ke bawah dari pusat bingkai.
- **Perbaikan (`css/avatar-ring.css`, bagian 10, hanya CSS):** gambar kini mengisi bingkai bulat penuh (100%, rasio 1:1, `object-fit:cover`, `object-position:50% 50%`) tanpa margin/padding/border sendiri; cincin gradasi tetap. Offset −11px dipindah dari `.ah-pph` ke wrapper-nya, jadi posisi lingkaran Sheina terhadap avatar Dunia Ayla tidak berubah.
- **Tidak diubah:** markup (`js/31`, `js/36`), ukuran avatar (28 px), foto Dunia Ayla, kartu lain, foto unggahan sendiri (`mcfa_person_photo_sheina` tetap didahulukan), data, tanggal, tugas, dan progres.
- Build dinaikkan ke 20261106.8 di `index.html` (semua `?v=`), `sw.js` (`CACHE_VERSION` + precache), dan README.

## Build 20261106.7 — Langkah 2: struktur & tata letak Program Adaptasi disamakan dengan Kegiatan Sehari-hari
- **Struktur sama dengan Kegiatan Sehari-hari:** header + Reset, navigasi hari, kartu Progres Hari Ini, **kartu Sholat Qhodo Hari Ini (baru; turunan dari tugas Qhodo aktif hari itu, tanpa data baru)**, **strip pill kategori (baru; ketuk pill = fokus satu kategori, "Semua" = kembali)**, bilah Olahraga Hari Ini, lalu 10 kategori dengan urutan yang sama (Pagi, Produksi Pagi, Siang, Produksi Siang, Sore, Latihan Boxing, Produksi Sore, Malam, Produksi Malam, Menjelang Tidur).
- **Tata letak horizontal (`css/polish.css`, `js/07`):** kategori tertutup tampil sebagai kartu ringkas berdampingan (`auto-fill`, min. 148 px; 2 kolom di HP) berisi ikon, hitungan, nama, dan bar progres mini; kategori yang dibuka melebar penuh dan daftar tugasnya menyusun kolom bila ruang cukup. Riwayat hari Adaptasi (13 titik) jadi satu baris yang bisa digeser ke samping dan otomatis menggulir ke hari yang dilihat. Tidak ada overflow horizontal halaman di 390 px.
- **Sistem konten (`js/08`):** kolom isian konten kini berlabel **"Nama konten"** (sebelumnya "Judul / ide konten (opsional)"); data tetap di kunci yang sama (`mcfa_adp_prod_v1`, field `t`) sehingga jembatan ke M.C.F.A STUDIO tidak berubah.
- **Tidak diubah:** ID tugas, kunci penyimpanan (`mcfa_adp_v1_*`, `mcfa_adp_custom_v1`), peningkatan bertahap per hari, rotasi akun konten, tugas tambahan per kategori, progres hari & program, Kegiatan Sehari-hari (10 blok / 58 item tetap).
- Diuji (Chromium headless 390×844 dan 1100×900, jam 19 NOV 2026): `MCFA_ADP.verify()`, `MCFA_ADP.audit()`, `MCFA_ADPP.selfCheck()` kosong (= konsisten); centang, hitungan pill, kartu Qhodo, tugas tambahan, mode fokus, dan data bertahan setelah muat ulang; tanpa error JavaScript.
- Catatan: bagian prompt "sistem konten harus memiliki: Nama konten." terpotong di sumber (hanya satu butir) — hanya "Nama konten" yang diterapkan.

## Build 20261106.6 — Langkah 1: urutan baru Tugas Awal MC FATHUL ADZIM + tanggal 20
- `js/11-initial-tasks-nov.js`: isi tanggal 2 dan 3 ditukar. Tanggal 1 = PERSIAPAN PROJECT, 2 = PEMBERSIHAN STUDIO (kamar mandi, dapur, tempat editing, ruangan tengah, alat workout, teras), 3 = PEMBERSIHAN RUMAH (kamar, rumah, plafon kamar Ayla), 4 = PERSIAPAN HIDUP BARU, 5 = PERSIAPAN BRANDING AKUN. Semua 33 + 55 tugas lama dipertahankan dengan teks yang sama.
- **ID tugas tidak diganti** (tetap `h2-…`/`h3-…` sesuai asal) sehingga centang dan riwayat lama otomatis ikut ke tugas yang sama; tidak ada migrasi data, skema tetap v4, tidak ada tugas ganda.
- **Tanggal 20 NOV = PERSIAPAN AKHIR MENYELURUH** (entri `n20`): seluruh tugas tanggal 1–5 diulang sebagai pemeriksaan akhir dengan ID sendiri `h20-…` (centang terpisah; centang tanggal asal tidak ditimpa), dikelompokkan: Kamar, Studio, Rumah, Peralatan dan Perlengkapan, Project, Persiapan Hidup Baru, Dekorasi Studio, lalu Branding seluruh akun (11 akun × 5 tugas). Daftar dekorasi di tanggal 20 memakai ID `dek-*` yang sama dengan 6–19 NOV (satu centang, tidak ganda).
- `entry()` kini mendahulukan tanggal persis sebelum rentang dekorasi (agar 20 NOV menampilkan `n20`); `overall()` menghitung tiap ID sekali (dekorasi tidak terhitung dua kali). Catatan per tanggal (`note`) ditampilkan di kepala hari.
- Total progres Tugas Awal: 108 → 196 tugas (tambahan 88 tugas pemeriksaan akhir `h20-*`).
- Tidak diubah: Adaptasi, Kegiatan Sehari-hari, foto, jadwal/tanggal di `MCFA_CORE`, data tersimpan.

## Build 20261106.5 — Pembaruan 5: Target Tahap 1/2/3 terhubung di detail akun
- **Masalah:** bagian "Fokus TAHAP 1" di modal akun (M.C.F.A STUDIO → Akun → buka akun) terkunci ke Tahap 1: target followers/subscribers/konten, tanggal, dan form simpan selalu Tahap 1 walau Tahap 2 atau 3 sedang dipilih.
- `js/12`: helper baru `_t1Stage()` (tahap terpilih di pemilih Tahap; bila belum ada yang dipilih → tahap berjalan menurut tanggal, sebelum DAY 1 = Tahap 1). `_renderTahap1`, `_t1Metric`, judul "Fokus TAHAP n", rentang tanggal, "DAY x DARI total" (hari dalam tahap itu), form Simpan (target disimpan ke tahap yang tampil), catatan target konten, dan kapasitas jadwal posting (hari × 2) kini mengikuti tahap. Blok "Program Barongsukma" hanya tampil bila fase program beririsan dengan tahap itu.
- `_tgtStat` (kartu Target Subs/Follow di Stats & Info) memakai `_t1Stage()` yang sama.
- `js/25`: modal akun yang sedang terbuka ikut berganti saat tahap diganti.
- `js/31`: kartu "Progres Tahap n" Dunia Ayla di Pusat Akun mengikuti tahap (sebelumnya selalu "Tahap 1"), menampilkan target bila ada, dan konten kini dihitung dari data Sudah Upload (sebelumnya selalu 0 karena field yang dibaca tidak ada).
- Tidak diubah: data tersimpan (`mcfa_tahap1_<akun>`, format sama), target bawaan per tahap, tanggal tahap, aturan kategori akun (Solo/Persona/Kolaborasi), ringkasan Akun & Konten per Tahap.
- Diuji (Chromium headless 390×844): modal Barongsukma menampilkan 700/500.000/1.000.000 (T1), 800/750.000/1.500.000 (T2), 1.000/1.000.000/2.000.000 (T3); target Tahap 2 yang disimpan tidak mengubah Tahap 1; 0 error JS; `mcfaSelfCheck` dan `MCFA_T6.selfCheck` kosong (lulus).
- Catatan: angka followers/subscribers aktual bersifat kumulatif (satu nilai per akun), jadi sama di semua tahap — yang berbeda adalah targetnya.

## Build 20261106.4 — Pembaruan 4: Program Adaptasi dimulai 8 NOVEMBER 2026
- `MCFA_CORE.adaptStart` diubah `2026-11-06` → `2026-11-08`. Program Adaptasi kini **8–20 NOV 2026 (13 hari)**, sebelumnya 6–20 NOV (15 hari). `adaptEnd` (20 NOV) tidak berubah.
- Kunci baru `MCFA_CORE.decoStart = 2026-11-06` (+ `MCFA_DERIVED.decoTotalDays` = 15 dan penanda `data-mcfa-range="deco"`): daftar Dekorasi Studio di Tugas Awal tetap aktif 6–20 NOV, sehingga 6–7 NOV tetap berisi daftar yang sama (tidak ada hari kosong, centang `dek-*` tidak berubah).
- Mengikuti otomatis dari `MCFA_CORE`: hari ke-n/13 di Program Adaptasi, tombol navigasi hari, titik progres (13), "BELUM DIMULAI · MULAI 8 NOVEMBER 2026" sebelum 8 NOV, status `TUGAS AWAL n/20 · ADAPTASI n/13`, kartu Aktivitas, timeline Blueprint (Kehidupan), teks akhir Fase Penyembuhan, rotasi dan target produksi konten (13 hari × 4 = 52).
- `js/07`: `RAMP_OFFSET` 3 → 5 agar peningkatan bertahap tiap TANGGAL tetap seperti rancangan (8 NOV = tingkat 6, 20 NOV = tingkat 18). Ubah ke 0 bila ingin mulai dari tingkat 1 pada 8 NOV.
- `js/08`: rotasi akun mulai dari 8 NOV; 19 NOV = Barongsukma, MC Fathul Adzim, CNE, OKK; 20 NOV = Barongsukma, MC Fathul Adzim, Zona, Alley's. Pemeriksaan otomatis diperbarui (13 hari, 52 target, 5–7 NOV bukan hari Adaptasi).
- `js/04` pemeriksaan otomatis diperbarui (adaptasi 13 hari, jarak persiapan → adaptasi 4 hari, dekorasi 15 hari). Teks cadangan di `index.html` diperbarui; teks Tugas Persiapan Lanjutan disesuaikan.
- TIDAK diubah: tanggal mulai M.C.F.A PROJECT dan M.C.F.A STUDIO (21 NOV 2026), Day 1 – Day 1.096, tanggal lahir, enam fase Official History, Tugas Awal 1–20 NOV, Persiapan Lanjutan 3–4 NOV.
- Data lama tidak dihapus: centang/catatan `mcfa_adp_v1_2026-11-06` dan `_07` serta `mcfa_adp_prod_v1` untuk 6–7 NOV (bila ada) tetap tersimpan, hanya tidak dihitung karena berada di luar rentang Adaptasi.
- Diuji (Chromium headless 390×844, jam disimulasikan 3, 7, 8, 20, 21 NOV): 0 error JS; `mcfaSelfCheck`, `MCFA_ADPP.selfCheck`, `MCFA_ADP.audit`, `MCFA_ADPK.selfCheck` semuanya kosong (lulus).

## Build 20261106.3 — Pembaruan 3: KP.CIHUY sebagai media informasi & promosi
- Berkas baru `js/45-kpc-profile.js` dan `css/kpc-profile.css` (dimuat paling akhir; ikut precache `sw.js`).
- Modal akun **KP.CIHUY** tidak lagi memakai checkbox, tanda centang, persentase "Perkembangan Proyek", maupun penghitung kontribusi +/−. Diganti halaman profil komunitas: kepala profil (logo bulat, nama, ringkasan) + 3 kategori yang bisa dibuka/tutup (Identitas & Profil · Kehidupan & Kegiatan · Media & Promosi) berisi 16 kartu: identitas, profil Kampung Siruang, sejarah singkat, visi & misi, identitas masyarakat, anak-anak & pemuda, olahraga & permainan, pendidikan & edukasi, sosial & kebersamaan, pertanian/perikanan/pekerjaan, program komunitas, dokumentasi aktivitas, media sosial & platform, strategi promosi, identitas visual & branding, kolaborasi CNE Pictures.
- Isi hanya dari data yang SUDAH ada (AKUN.kpc, kartu Karya & Dampak Sosial, kartu Jajan Anak-Anak, konten berstatus Sudah Upload, followers/subscribers aktual). Tidak ada jumlah anggota, statistik, atau pencapaian yang dikarang.
- Informasi yang memang belum tersedia (sejarah, profil kampung, identitas masyarakat, pertanian/perikanan, tautan platform, dll.) tampil "belum dicatat" dengan tombol **Isi informasi**; catatan disimpan di `mcfa_kpc_info_v1` (ikut backup JSON & cloud) dan hanya ditulis bila berhasil.
- Perubahan di `js/12`: tiga baris (jalur render KP.CIHUY di `openAkun`, `_postingSectionHtml`, `_renderPostingSys`), masing-masing dengan fallback ke tampilan lama bila modul tidak termuat.
- Checkbox akun lain TIDAK diubah: CNE Pictures, Persona (MC Fathul Adzim, Fathul Al-Meme), dan Dunia Ayla tetap seperti semula. Data lama `mcfa_fokus_kpc` / `mcfa_kolab_kpc` tidak dihapus.
- Bagian "Fokus Tahap" KP.CIHUY tetap informatif (dicatat, tanpa target); tidak ada perubahan data, tanggal, atau logika tahap.
- Diuji (Chromium headless 390×844): KP.CIHUY 0 checkbox / 0 penghitung / 16 kartu; CNE, Mercfa, Fathul Al-Meme, Ayla tetap 5 checkbox; simpan catatan bertahan setelah muat ulang; tidak ada error JS.

## Build 20261106.2 — Pembaruan 2: Stats & Info seluruh akun
- Berkas baru `js/44-stats-info.js` dan `css/stats-info.css` (dimuat paling akhir; ikut precache `sw.js`). Satu sumber kartu "Stats & Info" untuk 11 akun + profil Sheina.
- Setiap kartu kini punya ikon, judul, nilai, dan keterangan singkat, dalam grid dua kolom. Jika jumlah kartu ganjil, kartu terakhir melebar penuh sehingga tidak ada ruang kosong (kasus lama: Persona Utama hanya 3 kartu).
- Isi kartu ditulis per akun dari teks yang SUDAH ada di data akun (persona, deskripsi, niche, tag, strategi, daftar squad). Tidak ada angka, anggota, atau pencapaian baru. Data yang memang belum ada tampil "Belum ditetapkan": Target Audiens Persona Utama (mcfa), Platform CNE Pictures, dan peran Nizam & Rezki di CNE.
- Susunan mengikuti kategori: Persona (identitas, branding, fokus karier, keahlian, niche, audiens, strategi, arah), Solo Branding (identitas merek, tujuan, positioning, karakter, strategi, identitas visual, perkembangan), Kolaborasi (identitas, proyek, produksi, strategi publikasi, perkembangan), Project Adik (profil Dunia Ayla, pengelolaan, 4 pilar, olahraga, strategi) dan profil Sheina.
- Kartu bawaan (Persona, Posting, Platform, Target Subs/Follow, program Barongsukma, tim CNE) dipertahankan dan hanya diberi judul + keterangan. Kartu pengganti lama "Fokus Akun" dihapus karena sudah tercakup kartu baru.
- Kartu "Perkembangan" dibaca langsung dari `_postInfo` (hanya konten berstatus Sudah Upload). Kartu target tetap mengikuti Tahap yang aktif lewat `_tgtStat` (tidak diubah).
- Perubahan kode di berkas lama hanya dua baris: `js/12` (render Stats & Info modal akun, dengan fallback ke tampilan lama) dan `js/36` (sisip Stats & Info di profil Sheina). Tidak ada perubahan data, penyimpanan, tanggal, atau logika tahap.
- Diuji (Chromium headless 390×844): 11 akun + Sheina tampil tanpa error JS, tanpa teks meluber; cek mandiri bawaan kosong; target berganti benar saat Tahap 1/2/3; fallback saat modul dimatikan tetap menampilkan 4 kartu lama.

## Build 20261106.1 — Pembaruan 1: foto profil seluruh akun
- `assets/images/profile/sheina.jpg`: crop ulang (420×420) agar wajah dan hijab tepat di tengah. Garis mata file sudah lurus (selisih 0,2°), jadi tidak diputar lagi; yang diperbaiki adalah posisi dan skala crop.
- Berkas baru `css/avatar-ring.css` (dimuat setelah `polish.css`, ikut precache `sw.js`): komponen foto bulat standar berlapis (cincin gradasi conic + celah putih + bayangan berwarna) mengikuti desain cincin Sheina. Warna cincin mengikuti `--c` tiap akun/kategori. Berlaku untuk daftar akun, tumpukan foto kartu kategori, hero Dunia Ayla, foto Sheina, halaman profil Sheina, ikon jendela Sheina, serta foto Persona Utama dan Persona Kedua.
- Titik fokus foto per akun diatur (`object-position`); logo Zona Asumsi ditampilkan utuh (`contain`).
- Tidak ada perubahan data, logika, atau markup.

# CHANGELOG

## Build 20261104.13 — Revisi Tugas Awal 4–5 NOV (permintaan pengguna)
- **4 NOV:** "Olahraga (Day 1)" dan "Running (Day 1)" kembali ke TUGAS 4 NOVEMBER, tepat setelah "Buat ucapan Caca" (urutan: … Buat ucapan Caca → Olahraga → Running → Buat print A6 → Buat mapel). ID tetap, centang ikut.
- **5 NOV = BUAT AKUN / BRANDING:** 11 akun (MC Fathul Adzim, Fathul Al-Meme, Barongsukma, Otak Kepala Kardus, Zona Asumsi, Alley's Creative Kids, Dunia Ayla, LoL Monkey Shop, Monkipedia, KP.CIHUY, CNE Pictures), masing-masing 5 tugas: Buat akun Gmail · Samakan username · Tambahkan bio yang pas · Periksa keamanan akun · Cek akun FB, TikTok, IG dan perhatikan sama seperti di atas. ID tetap `h5-<akun>-gmail|username|bio|aman|sosmed`. Total tugas Tugas Awal 53 → 108.
- Adaptasi tetap mulai 6 NOV. Diuji: urutan 4 NOV, 11 grup × 5 tugas pada 5 NOV, centang tersimpan, centang lama tidak hilang, tanpa error.

## Build 20261104.12 — Tindak lanjut (permintaan pengguna)
- **Rencana upload Adaptasi:** upload Alley, Lol, dan Monkipedia dipindah dari 5 NOV ke 8 NOV (js/07 `FIX`); tahap persiapannya mengikuti (ide 4 NOV, produksi 5 NOV, editing 6 NOV, pemeriksaan 7 NOV, upload 8 NOV). Ekstrapolasi sesudahnya dihitung ulang otomatis (Alley & Lol kini upload 7 dan 8 NOV berurutan; hari penuh solo 16–20 NOV tetap). Semua cek mandiri kosong.
- **CNE Pictures:** pihak kolaborasi "Sepupu 1/2" diganti **Nizam** dan **Rezki** (js/12 `_kolabParties`). Hitungan kontribusi per pihak tetap (disimpan per urutan).

## Build 20261104.11 — Poin 6: Pemeriksaan akhir (rilis pembaruan poin 1–5)
- Pemeriksaan statis: sintaks 43 berkas JS + sw.js valid; nomor build seragam (index.html, sw.js, README); semua aset di index.html terdaftar di cache sw.js dan ada di disk; tidak ada sisa referensi lama (`fmBalanceInput`, "5 Fase", DAY 615, 15 Mar 2026, "Semua akun posting 2×/hari").
- Uji menyeluruh (Chromium headless, tanggal simulasi 5 Nov 2026, 21 Nov 2026, 1 Mar 2027, dibandingkan dengan build awal): semua halaman, 11 akun, pergantian Tahap 1–3 berjalan tanpa error konsol/halaman; semua cek mandiri kosong (core, produksi konten, rencana upload, audit olahraga). Cek rencana upload yang sebelumnya gagal (26 tugas) kini lolos.
- Uji fungsi per poin: foto Sheina lurus (selisih sudut mata 0,01°); status per kategori akun; 4 fase Barongsukma + BB 57/77/75/110/85; Keuangan (migrasi, tambah/edit/hapus, gagal simpan, duplikat, reload); jadwal 4→5 NOV dan Adaptasi 6 NOV (53 tugas, tanpa duplikat, centang ikut pindah).
- Tampilan: "DAY n" pada panel aktivitas non-Solo tidak lagi terpecah dua baris.
- Waktu muat tidak melambat dibanding build awal (0,7–1,8 dtk di lingkungan uji, setara baseline); ukuran paket ±2,3 MB tanpa dependensi baru.

## Build 20261104.10 — Poin 5: Perpindahan jadwal olahraga & Adaptasi
Hanya aktivitas yang disebut yang dipindah; jadwal olahraga mingguan (`MCFA_WORKOUT`) dan aktivitas lain tidak digeser.
- **4 → 5 NOV:** "Olahraga (Day 1)" (Angkat Beban) dan "Running (Day 1)" dipindah dari TUGAS 4 NOVEMBER ke TUGAS 5 NOVEMBER (js/11, entri baru `n5`). Nama, urutan, dan ID tugas (`h4-olahraga-day1`, `h4-running-day1`) dipertahankan sehingga centang/progres ikut pindah; tidak ada duplikat dan penempatan lama di 4 NOV dihapus. Total tugas tetap 53.
- **Adaptasi 5 → 6 NOV:** `MCFA_CORE.adaptStart` = 2026-11-06 (sumber tunggal). Adaptasi kini 6–20 NOV = 15 hari (sebelumnya 16). Otomatis mengikuti: hero & kalender Adaptasi, hitungan hari (6 NOV = hari ke-1), status "TUGAS AWAL n/20 · ADAPTASI n/15", daftar dekorasi studio (mulai 6 NOV), rotasi Produksi Konten (hari ke-1 = 6 NOV; 15 hari, target 60), teks timeline Kehidupan & kartu Aktivitas (juga teks cadangan di index.html).
- **Tingkat peningkatan bertahap:** `RAMP_OFFSET` 2 → 3 sehingga tingkat tiap tanggal tidak berubah (6 NOV = tingkat 4, 20 NOV = tingkat 18).
- **5 NOV** kini hari Tugas Awal biasa (tanpa Persiapan maupun Adaptasi). Cek mandiri js/04 diperbarui (jarak Persiapan→Adaptasi = 2 hari).
- Cek mandiri js/08 diperbarui untuk rotasi yang bergeser satu hari; cek js/07 "semua tugas dalam rencana" kini membandingkan dengan rentang rencana (3 NOV–20 NOV), memperbaiki ketidaksesuaian lama (sebelumnya gagal 26 tugas).
- Catatan: tugas Produksi Konten & upload pada rencana upload yang bertanggal 3–5 NOV tetap ada di data tetapi tidak tampil di Adaptasi karena Adaptasi baru mulai 6 NOV (3–4 NOV sudah begitu sebelumnya). Catatan Adaptasi tanggal 5 NOV (jika pernah diisi) tidak dihapus dari penyimpanan, hanya tidak ditampilkan/dihitung.
- Diuji (Chromium headless; tanggal simulasi 4, 5, 6 NOV): semua cek mandiri lolos, tidak ada error konsol.

## Build 20261104.9 — Poin 4: Perombakan sistem keuangan (satu sumber transaksi)
Sumber tunggal: Buku Transaksi (`fin_ledger_v1`). Rumus bersama di `MCFA_FIN_CALC` (js/20), dipakai js/21, 28, 39 dan ledger.
- **Rumus:** Saldo = Pemasukan Aktif − Pengeluaran Aktif · Progres = Pemasukan Aktif · Sisa Target = Target − Pemasukan Aktif · Persen = Pemasukan Aktif ÷ Target × 100. Pengeluaran tidak menurunkan progres.
- **Saldo Saat Ini read-only:** input manual dihapus (`fmBalanceInput` → `fmBalanceVal`, teks biasa). Handler "koreksi saldo" dihapus. `fin_milestones_v1.balance` hanya cache turunan.
- **Simpan aman:** transaksi ditulis ke penyimpanan lebih dulu (`commit`); bila gagal, buku, saldo, dan progres tidak berubah. Hapus = dipindah ke riwayat `deleted` (tidak dihitung); edit = hitung ulang; penjaga transaksi ganda (tanda tangan 3 detik + ID sumber Studio/Kehidupan) tetap.
- **Pencapaian (milestone)** mengikuti total pemasukan aktif; bila pemasukan dihapus/turun, pencapaian yang tak lagi terpenuhi dicabut otomatis. Kartu "Target Sedang Dikejar" memakai dasar yang sama.
- **UI:** filter Histori Pemasukan / Pengeluaran, "Riwayat dihapus", tile ringkasan (Pemasukan · Pengeluaran · Transaksi Aktif) + cek rumus. Progres Tahap 1 (Rp400 jt) membaca pemasukan aktif.
- **Migrasi v2 (aman, tanpa kehilangan histori):** saldo awal lama / saldo manual lama dijadikan satu transaksi "Saldo awal (migrasi dari sistem lama)" bertanggal 1 Jan 2026 (ID `tx_migrasi_saldo_awal`); semua transaksi lama, termasuk "Koreksi saldo", tetap ada dan kini bisa diedit/dihapus. Nilai lama disimpan di `openingMigrated`. Sebelum migrasi tersimpan, hitungan membaca format lama sehingga angka tidak melompat.
- Diuji (Chromium headless): migrasi dari data lama & saldo manual saja; tambah/edit/hapus pemasukan & pengeluaran; duplikat cepat; gagal simpan (kuota penuh); filter; reload; target Kehidupan (tambah/duplikat/hapus). Tidak ada error konsol.

## Build 20261104.8 — Poin 3: Restrukturisasi fase Barongsukma
Satu sumber data: `BARONG_PROGRAM` (js/12). Semua tampilan (Global Journey, Fase Aktif, Body Target, Fase Berikutnya, History, ringkasan Tahap 1, kartu statistik, deskripsi akun) dibaca dari sana.
- Fase 1 lama ("Bulking Tidak Teratur", 15 Mar–20 Nov 2026) dihapus. Fase 2→1, 3→2, 4→3, 5→4. Tanggal tiap fase tetap: F1 21 Nov 2026–7 Feb 2027 (79 hari), F2 8 Feb–14 Mar 2027 (35), F3 15 Mar–30 Sep 2027 (200), F4 1 Okt–20 Nov 2027 (51) = 365 hari; siklus lanjutan tetap mulai 21 Nov 2027.
- Target BB: F1 57→77, F2 77→75, F3 75→110, F4 110→85 (disimpan juga sebagai `bbFrom`/`bbTo`, divalidasi otomatis). Chip akun: "4 Fase", "DAY 0→364", "57→85kg".
- Global Day 0 = 21 Nov 2026 (sebelumnya 15 Mar 2026). Day Fase kini selalu mulai dari 1 (termasuk Fase 1). Sebelum 21 Nov tampil "BELUM DIMULAI · n hari lagi".
- Milestone "1 YEAR BARONGSUKMA PROGRESS" dipindah dari 15 Mar 2027 ke 21 Nov 2027 (tepat Global Day 365 dari awal baru).
- Kunci fase diganti `p1…p4` (dulu `f1…f5`): perangkat lama yang menyimpan `barongPhaseNotified.v1 = f1` akan mendapat notifikasi "FASE 1 DIMULAI" pada 21 Nov 2026 (tanpa fase ganda/tersisa).
- Validator konsol diperbarui (4 fase, durasi, Global Day, tanpa celah/tumpang tindih, BB, nomor tanpa duplikat). Tidak ada data pengguna yang terikat ke nomor fase lama, jadi tidak diperlukan migrasi.
- Diuji di Chromium headless pada 5 Nov 2026, 21 Nov 2026, 8 Feb 2027, 21 Nov 2027: tidak ada error konsol.

## Build 20261104.7 — Poin 2: Status & indikator per kategori akun
Kategori dibaca dari satu sumber (`MCFA_STUDIO.cat` → `_akunKind`): Solo Branding, Persona, Kolaborasi, Adik. Perubahan langsung di `js/12`, `index.html`, `css/polish.css`; tidak ada modul baru.
- **Solo Branding**: target 2×/hari, target followers/subscribers tidak berubah. Panel posting kini menambah jadwal posting, konsistensi (hari penuh / hari berjalan), runtun hari penuh, dan capaian aktivitas dengan bar progres (`_postInfo`: `activeDays`, `daysMet`, `streak`).
- **Persona**: chip "2×/Hari Posting" diganti chip fokus; panel "Identitas & Perkembangan Akun" (identitas, followers/subs aktual, konten diupload, hari aktif, runtun) dan checklist Fokus Identitas & Branding (dari daftar Strategi Konten).
- **Kolaborasi**: panel "Aktivitas Kolaborasi": pihak terlibat, aktivitas kolaborasi, perkembangan proyek (checklist), konsistensi, dan kontribusi setiap pihak (tombol +/−). Pihak diambil dari data squad KP.CIHUY; CNE Pictures memakai MC FATHUL ADZIM + Sepupu 1/2 (sesuai data "2 orang sepupu").
- **Adik (Dunia Ayla)**: panel "Perkembangan & Proyek Adik": identitas, perkembangan akun, aktivitas konten, pencapaian proyek (checklist).
- Penyimpanan baru: `mcfa_fokus_<akun>` dan `mcfa_kolab_<akun>` (ikut backup JSON). Tulis hanya jika berhasil; gagal simpan = tampilan tidak berubah + notifikasi. Data lama (`mcfa_konten_*`, `mcfa_tahap1_*`, kategori Pusat Akun) tidak diubah.
- Teks pengantar Blueprint ("Semua akun posting 2×/hari") diperbaiki; catatan global posting menyebut kategori tanpa target harian.
- Diuji di Chromium headless (simulasi 5 Nov & 25 Nov 2026): tidak ada error konsol; target harian global = 6 akun Solo × 2 × 5 hari = 60.

## Build 20261104.6 — Poin 1: Perbaikan foto profil (Sheina)
- `assets/images/profile/sheina.jpg` diluruskan: garis mata terukur miring 2,3° (mata kanan lebih tinggi), diputar 2,3° searah jarum jam. Setelah koreksi selisih sudut mata = 0,01°. Ukuran tetap 480×480 (rasio asli 1:1), wajah dan hijab tidak terpotong; sudut kosong akibat rotasi diisi dengan replikasi tepi (latar merah/baju putih) sehingga tidak ada garis atau ruang kosong.
- `css/polish.css` (blok paling bawah): semua slot foto Sheina (Branding `.bp-sheina-img`, Pusat Akun `.ah-sheina .pf`, avatar `.ah-pph`, halaman profil `.pp-ph`, ikon jendela `#am-icon`) memakai `object-fit:cover`, `aspect-ratio:1/1`, `transform:none`, dan `image-orientation:from-image`, sehingga foto tidak tertarik atau miring, termasuk foto unggahan sendiri yang membawa data orientasi EXIF.
- Foto unggahan sendiri (`mcfa_person_photo_sheina`) tetap didahulukan dan tidak ditimpa. Berkas asli sebelum diluruskan tidak disimpan di paket; jika foto di perangkat masih tampak miring, itu berasal dari foto unggahan sendiri, bukan berkas bawaan.
- Build dinaikkan ke `20261104.6` (index.html, sw.js, README) agar cache perangkat diperbarui. Modul lain tidak diubah.

## Build 20261104.5 — Foto Sheina di halaman Branding
- Baris Sheina Shafira Anggreni di halaman Branding: ikon kupu-kupu diganti foto bulat (48 px, sama ukurannya dengan baris Dunia Ayla). Foto unggahan sendiri tetap didahulukan, sama seperti slot foto lain. Nama, keterangan, dan fungsi buka profil tidak diubah.

## Build 20261104.4 — Foto Sheina Shafira Anggreni
- Foto Sheina ditambahkan sebagai aset `assets/images/profile/sheina.jpg` (480×480, dipotong persegi tepat di tengah wajah, hijab utuh, tanpa mengubah warna/latar). Terdaftar di `assets/assets.json` dan precache `sw.js`.
- Dipakai sebagai foto bawaan di tiga slot foto Sheina yang sudah ada: avatar di kartu PROJECT ADIK SENDIRI (`js/31`), kartu Sheina di Pusat Akun (`js/31`), dan halaman profil + ikon jendelanya (`js/36`).
- Foto yang diunggah sendiri lewat ikon kamera (`mcfa_person_photo_sheina`) tetap didahulukan dan tidak ditimpa atau dihapus.
- Build dinaikkan ke `20261104.4`. Daftar Tugas Awal dan fitur lain tidak diubah.

## Build 20261104.3 — Pembaruan total Tugas Awal MC FATHUL ADZIM (H 1–H 4)
- **Daftar H 1–H 4 diganti total** (`js/11-initial-tasks-nov.js`): H 1 = 4 tugas, H 2 = 6, H 3 = 10, H 4 = 13 (33 tugas). Semua tugas lama dihapus dari daftar; tidak ada yang muncul kembali atau ganda. Judul tema lama ("TUBUH ADAPTASI LAGI", "KHUSUS BERSIHKAN STUDIO") ikut dihapus karena sudah tidak sesuai isi.
- **H 5 (daftar dekorasi studio, 5–20 NOV) tidak diubah** — 20 tugas, ID `dek-*`, kode byte-identik dengan build sebelumnya; centang dekorasi tetap tersimpan.
- **ID tugas tetap** (`h1-makan`, `h4-mandi-wajib`, dst.), bukan lagi nomor urut.
- **Migrasi skema v3 → v4** pada kunci `mcfa_tugasAwalHarian_v1` (kunci sama, tetap ikut backup/cloud sync): salinan utuh data lama disimpan di `mcfa_tugasAwalHarian_v1_prev_v3`. Centang lama tidak dianggap selesai untuk tugas baru, kecuali tugas yang sama persis di hari yang sama (Buat jadwal olahraga, Buat ucapan Caca, Buat print A6). Migrasi idempoten.
- Tampilan, bilah olahraga, progres per hari, strip tanggal, ringkasan total, dan hook ke Aktivitas (`TAH.stats/next`) tidak diubah. Total progres: 66 → 53 tugas.
- Build dinaikkan ke `20261104.3` (index.html, sw.js, README) agar perangkat memuat versi baru.

## Build 20261104.2 — Perapian Aktivitas, Adaptasi & jadwal olahraga tunggal
- **Header kartu ungu (Aktivitas):** baris `21 NOVEMBER 2026 / DAY 1 · Tugas Awal · 20 NOVEMBER 2029 / DAY 1.096` turun 10 px (`--pb-dates-shift` di `css/polish.css`; 0px = lama). Hanya posisi — ukuran tulisan, badge, kartu, dan 3 kolom tidak berubah; jarak ke teks di atasnya 10 → 20 px.
- **Duplikasi Running dihapus:** Program Adaptasi sudah punya item `adp_pg_lari`; build sebelumnya menambah `adp_pg_latihan` sehingga Running muncul dua kali. Item ganda dihapus, `adp_pg_lari` kini tampil sejak hari pertama dan namanya dari `MCFA_WORKOUT` (Running/Strength Training). Centang `adp_pg_latihan` (bila ada) otomatis dipindah ke `adp_pg_lari` saat dibaca; tidak ada data yang dihapus.
- **Satu sumber jadwal:** nama olahraga hanya ditulis oleh `MCFA_WORKOUT`. Pemanasan & Pendinginan tidak lagi memuat nama Running/Strength Training, sehingga nama itu hanya muncul sekali per hari di Adaptasi, Sehari-hari, dan Tugas Awal. `MCFA_ADP.audit()` memeriksa 5–20 NOV + DOM Kegiatan Sehari-hari (1× tiap sesi, penempatan Pagi/Sore/Malam, nama = jadwal mingguan); hasil kosong = konsisten.
- **Program Adaptasi — kategori accordion:** urutan & kategori mengikuti Kegiatan Sehari-hari (Pagi, Produksi Pagi, Siang, Produksi Siang, Sore, Latihan Boxing, Produksi Sore, Malam, Produksi Malam, Menjelang Tidur). Semua tertutup sampai diketuk; hitungan "selesai / total" tampil di header kategori. Latihan Boxing kini kategori sendiri (ID item tidak berubah).
- **Tugas tambahan tanpa batas:** tiap kategori punya kolom "Tambah tugas baru". Disimpan di `mcfa_adp_custom_v1` ({id, cat, t, from, until}); muncul mulai hari ditambahkan sampai 20 NOV, centang per hari di catatan harian yang sama (ikut progres hari & program). Hapus = berhenti mulai hari itu, riwayat hari sebelumnya tetap.
- Tugas Awal, Kegiatan Sehari-hari, dan centang yang sudah tersimpan tidak diubah.

## Build 20261104.1 — Posisi header & jadwal olahraga pagi/sore/malam
- **Header:** teks tanggal (`21 NOVEMBER 2026`) dan dua badge (`1.096 HARI`, `0%`) turun 2 px (`--tb-date-shift`, `--tb-badge-shift` di `css/polish.css`; 0px = posisi lama). Ukuran font/kartu/ikon dan jarak horizontal tidak berubah.
- **Pembagian olahraga (sumber tunggal `MCFA_WORKOUT`, `js/04`):** Pagi = Angkat Beban + Running/Strength Training (menurut hari); Sore = Latihan Kaki; Malam = Latihan Lengan. Bilah jadwal kini menampilkan rencana 4 sesi hari itu.
- **Program Adaptasi:** keempat sesi muncul sejak hari pertama. `adp_pg_olahraga` → Angkat Beban; baru `adp_pg_latihan` (Running/Strength), `adp_sr_kaki`; `adp_td_olahraga_tangan` → Latihan Lengan dan pindah ke Malam (ID lama tetap, centang lama aman). Peta sumber `verify()` diperbaiki (kosong = sinkron).
- **Kegiatan Sehari-hari:** "Olahraga" → Angkat Beban, "Lari pagi" → Running/Strength Training, "Olahraga tangan" → Latihan Lengan (dipindah ke Malam), Latihan Kaki baru di Sore. Penyimpanan centang kini memakai kunci tetap per item (`data-bk`: `item_N` asli, `wk_leg` baru), sehingga data lama tidak bergeser. Hitungan Tahap (`js/24`) ikut kunci ini.
- **Tugas Awal:** mulai 4 NOV ada grup Olahraga Pagi/Sore/Malam; item lama `n4-0-3` dipindah ke Pagi (centang aman). 1–3 NOV tidak diubah agar riwayat tidak berubah.
- "Pemanasan latihan" hanya mengikuti nama olahraga di blok Pagi; di Menjelang Tidur memakai teks dasar.

## 20261103.2 — 3 Nov 2026
- **Tanggal Tugas Awal MC FATHUL ADZIM = 1–20 Nov 2026 (20 hari)**, hanya diubah di `MCFA_CORE` (`taskEnd`); semua halaman membaca dari sana (Aktivitas, Timeline Proyek, Sejarah/Titik Nol, pohon fase, dasbor Aktivitas, status harian, validasi `mcfaSelfCheck`). Persiapan Lanjutan (3–4 Nov) dan Program Adaptasi (5–20 Nov) kini ditandai sebagai bagian di dalam Tugas Awal, bukan fase terpisah. DAY 1 PROJECT/STUDIO tetap 21 Nov 2026.
- **Centang Aktivitas**: tanggal/jam selesai tidak lagi ditampilkan, ikon gembok dihapus, dan centang daftar dekorasi studio (5–20 Nov) kini bisa dibatalkan seperti centang lainnya. Data centang lama tidak dihapus.
- **Keuangan Tahap 3**: baris "Bayar Utang" (kartu Diri Sendiri) berlabel "Investasi" saat Tahap 3 dipilih; nominal tidak berubah.
- Dasbor Aktivitas: titik hari 1–20 Nov ditata 7 kolom.

## 20261103.1 — 3 Nov 2026
**Struktur (Tahap 9)**
- `index.html` 2,31 MB → 231 KB. 5 blok `<style>` → `css/`, 43 blok `<script>` inline → `js/01…43` (urutan eksekusi sama), 15 gambar base64 → `assets/images/` (byte-identik, tanpa kompresi ulang).
- `assets/assets.json` sebagai registri aset.
- `<meta charset>` dipindah ke awal `<head>` (sebelumnya setelah ±8.500 baris).
- `sw.js`: cache `mcfa-v3-<build>`, precache seluruh CSS/JS/gambar, URL CSS/JS bersandi versi.
- Ikon, `manifest.json`, `atlas_redesign.html`: tidak diubah.

**Logika (dari tahap sebelumnya, diverifikasi di rilis ini)**
- Satu sumber tanggal `MCFA_CORE`; Day dihitung dari selisih tanggal kalender (kabisat 2028 benar), zona Asia/Jakarta.
- Tugas Awal 1–2 Nov, Persiapan 3–4 Nov, Program Adaptasi 5–20 Nov terpisah.
- Produksi konten Adaptasi (`MCFA_ADPP`): rotasi 4 akun/hari, 6 tahap per konten. **Keputusan pengguna 3 Nov 2026: rotasi 4 akun dipertahankan** (bukan hanya OKK + Zona).
- Jembatan Adaptasi → Studio: konten selesai 6 tahap menjadi "Siap Upload" (bukan statistik posting). Upload resmi hanya mulai 21 Nov 2026.

**Dampak perubahan instruksi:** prompt master 4.3 (2 akun × 2 konten) digantikan keputusan rotasi 4 akun; BARONGSUKMA dan MC Fathul Adzim masuk rotasi 19–20 Nov dan tetap akun pertama pada upload 21 Nov.

## Build 20261103.4 — Presisi teks, tanggal/DAY & sinkron jadwal olahraga
- **Header tanggal:** semua tanggal kini 2 baris rata tengah — `21 NOVEMBER 2026` / `DAY 1` dan `20 NOVEMBER 2029` / `DAY 1.096` (intro, hero Blueprint, header Project, roadmap, penutup). Identitas "MUHAMMAD CAHYA FATHUL ADZIM ( 21 NOVEMBER 2004 )" tersusun 3 baris tanpa tanda kurung/tanggal yatim.
- **Jadwal olahraga (sumber tunggal `MCFA_WORKOUT` di `js/04`)**: Running = Minggu, Selasa, Rabu, Jumat; Strength Training = Senin, Kamis, Sabtu.
- Diterapkan ke Tugas Awal (1–4 Nov), Program Adaptasi (5–20 Nov), dan Kegiatan Sehari-hari (label pagi/sore/malam mengikuti hari yang dilihat) + bilah jadwal mingguan di tiap bagian.
- Centang/riwayat TIDAK berubah (kunci per indeks/ID tetap). Hanya label teks yang mengikuti jadwal.
- Pemenggalan baris: judul/subjudul memakai text-wrap balance, paragraf & label tugas memakai pretty (tanpa kata menggantung). Audit 5 halaman di 360px: tidak ada teks terpotong/keluar kartu (strip tab/chip/pill memang scroll horizontal).

## 20261209.3 — Urutan bagian Tugas Awal
- Urutan DAY 9–10: 1 Pembaruan Diri → 2 Penyempurnaan → 3 Pemanasan Workout dan Running (Workout di atas Running) → 4 Pembersihan Studio → 5 Bereskan Kamar → 6 Pedoman Kehidupan → 7 Identitas dan Branding.
- Rantai kunci: 1 → 4 → 5 → 6 → 7 (bagian 2 dan 3 tidak mengunci). Ikon Penyempurnaan diganti; panel hitungan pemanasan dipindah ke atas kartu Pemanasan.
- ID tugas dan kunci penyimpanan tidak berubah. Riwayat DAY 1–8 tidak diubah.

## 20261209.4 — Urutan pemanasan
- Kartu Pemanasan: Running di atas Workout (judul ikut disesuaikan). ID dan centang tidak berubah.

## 20261209.5 — Timeline fase 05
- Daftar tulisan 3 tahap diganti kartu 05.1–05.3 (status, progres, detail masing-masing), dihitung dari MCFA_STAGES. Fase 06 tidak diubah.

## 20261209.6 — BB Barongsukma Fase 1
- Target Fase 1: 57→70 menjadi 55→70 kg (ringkasan awal→akhir: 55→80). Fase 2–4 tidak diubah.
