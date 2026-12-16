/* ═══════════════════════════════════════════════════════════════════════════
   TUGAS AWAL MC FATHUL ADZIM — program awal SATU KALI (usia 22 tahun). Jadwal aktif sejak build 20261213.1; tanggal dibaca dari MCFA_CORE.
   • 21 NOV – 11 DES 2026 = FASE EVALUASI MASA LALU (panel informasi, bukan daftar tugas).
   • 12 – 20 DES 2026 = FASE PERSIAPAN, DAY 1–9. 12 DES: hanya penyempurnaan. 13 DES: pemanasan DAY 1/1, antrean BAGIAN, dan konten. 14 – 20 DES: konten bertanggal tetap.
   Catatan REVISI di bawah adalah RIWAYAT.
   • BAGIAN 7 — PEMBUATAN KONTEN (Tahap 5): kelompok khusus di bawah daftar harian, TIDAK terikat tanggal harian. 10 akun urut resmi (BARONGSUKMA → … → CNE PICTURE),
     tiap akun otomatis punya 3 slot (KONTEN 1–3, judul bisa diedit) + tombol TAMBAH KONTEN (+). Penguncian berurutan DITURUNKAN dari centang (bukan disimpan):
     akun berikutnya terbuka hanya jika SEMUA konten akun sebelumnya (termasuk tambahan) selesai. ID slot lama (s8.2.<akun>.b01–b03) dipertahankan → centang lama utuh.
     Judul & konten tambahan disimpan di 'mcfa_task_awal_konten_v1' ({v, upd, acc:{<akun>:{titles:{id:judul}, extras:[{id}], seq}}}); centang tetap di KEY.
     Barongsukma: 5 judul lama dimigrasikan (3 jadi KONTEN 1–3, 2 menjadi konten tambahan tetap b04/b05) — tidak ada yang hilang.
   • TAHAP 6 — TAUTAN CONTENT BOOK: judul slot konten otomatis masuk Content Book (akun benar, ID unik: field `taId` pada judul CB = ID tugas, mis. s8.2.okk.b01), judul tersinkron dua arah,
     "Siap Upload" di CB → centang tugas otomatis (dibatalkan sebelum terbit → ikut dibatalkan; setelah TERBIT centang tidak ditarik). Siap Upload ≠ TERBIT (itu urusan 50-content-sync.js).
     Transaksi: snapshot CB + penyimpanan Tugas Awal → bila SATU tulis gagal semuanya dipulihkan. Meta tautan per tugas di 'mcfa_task_awal_konten_v1' (acc.<akun>.lk {n:judul-terakhir-sinkron, r:siap}); tanpa catatan penghapusan.
   • TAHAP 1 (3 DES 2026) — DAY 1 (1 DES) = RIWAYAT PENYELESAIAN: setelah tanggalnya lewat (zona Asia/Jakarta, mcfaTodayIso() > tanggal DAY 1), SEMUA tugas DAY 1 otomatis tercatat SELESAI
     (sync() → markDay1Done(): hanya MENAMBAH centang yang belum ada, nilai '-' = selesai/waktu tak diketahui; centang & waktu yang sudah ada tidak diubah; tanpa kunci penyimpanan baru).
     Tugas DAY 1 tidak dibawa ke tanggal lain (tiap tugas tetap tepat satu tanggal), progres DAY 1 otomatis 100%, dan centangnya dikunci (hanya riwayat). Idempoten, ikut sinkron lintas-tab/impor/cloud lewat sync().
   • TAHAP 2 (3 DES 2026) — DAY 2 (2 DES) = HANYA 2 tugas: "MENANGIS" (d2.a01) dan "WORKOUT PEMANASAN DAY 2" (d2.a02), tanpa kelompok/BAGIAN lain (tanpa judul BAGIAN di layar). Bisa dicentang, progres dihitung otomatis.
     10 tugas asli yang semula di DAY 2 (s3.a01–s5.2.a02) TIDAK hilang: pindah ke DAY 3 (digabung dengan tugas DAY 3 asli) dengan ID yang sama → centang lama tetap menempel. Total tugas 187 (185 asli + 2 baru DAY 2).
   • TAHAP 3 (3 DES 2026) — DAY 3 = ANTREAN BAGIAN berbentuk KARTU: BAGIAN 3, 4, 5, 6, 7, 8 (nomor, nama, deskripsi, progres x/y, dropdown). SEMUA tugas sisa (146 tugas harian) kini berada di DAY 3 — BAGIAN 3 dan 6 tampil dengan seluruh tugas aslinya.
     Penguncian berurutan (diturunkan dari centang, tidak disimpan): 3 → 5 → 6 → 7 → 8; hanya bagian pertama yang belum tuntas yang terbuka, bagian setelahnya TERKUNCI (bisa dibuka-lihat, tidak bisa dicentang baru; membatalkan centang tetap boleh).
     BAGIAN 4 (pemanasan: WORKOUT/RUNNING PEMANASAN DAY 3 = d3.a01/d3.a02) TIDAK ikut rantai penguncian (penghitung olahraga terpisah dari antrean). DAY 4–20 kosong pada Tahap 3; sejak TAHAP 4 diisi dinamis.
   • TAHAP 4 (3 DES 2026) — SISTEM PERPINDAHAN ANTARBAGIAN (antrean dinamis). Tiap BAGIAN = satu kelompok pekerjaan, dikerjakan berurutan 3 → 5 → 6 → 7 → 8 (BAGIAN 4 pemanasan di luar rantai, tidak menghalangi).
     Tanggal tugas antrean DITURUNKAN dari data (tanpa kunci penyimpanan baru; bentuk {v, upd, items:{id:ISO}} tidak berubah): selesai = tanggal ia dicentang (Asia/Jakarta) → menjadi RIWAYAT hari itu (hanya baca);
     belum selesai = muncul di hari berjalan. Jadi BAGIAN yang tuntas tidak muncul lagi di hari berikutnya, sisa BAGIAN yang belum tuntas muncul lagi (hanya tugas yang belum selesai + yang selesai hari itu), dan BAGIAN
     setelahnya tetap TERKUNCI sampai BAGIAN sebelumnya tuntas (status kunci diturunkan dari centang global, bukan per hari). Hari lampau tidak pernah menampilkan tugas tertunda; hari mendatang kosong.
     Satu tugas = tepat satu hari (tidak hilang/ganda). Panel DAY 3–10 dibuat ulang HANYA bila jadwal berubah (pergantian tanggal / sinkron lintas-tab/impor); centang biasa tidak membangun ulang apa pun.
   • TAHAP 5 (3 DES 2026) — ATURAN KHUSUS WORKOUT & RUNNING. Pemanasan tersedia SETIAP hari 1–20 DES dan TERPISAH dari antrean BAGIAN: DAY 3–20 masing-masing punya WORKOUT PEMANASAN DAY n (dN.a01) + RUNNING PEMANASAN DAY n (dN.a02) di kartu BAGIAN 4.
     n = tanggal kalender (MCFA_DERIVED.warmupDayOf: 1 DES = 1 … 20 DES = 20; 21 DES = Workout/Running RESMI DAY 1, pemanasan 0). Item bertanggal TETAP (flag it.wu, bukan it.q): tidak ikut computeSched, tidak dibawa ke tanggal lain, tidak ikut rantai penguncian, tidak menghalangi BAGIAN mana pun.
     Tanggal mendatang nonaktif (klik ditolak) sampai harinya tiba; tanggal lampau yang terlewat tetap bisa disusul. DAY 1 & DAY 2 tidak berubah. Penyimpanan sama (KEY), ID DAY 3 lama dipertahankan.
   • REVISI 2/3 (4 DES 2026) — 3 DES 2026 (DAY 3) = HARI BERTANGGAL TETAP dengan HANYA 2 tugas: "ISTIRAHAT DAN BERMAIN" (d3.r01, baru) dan "WORKOUT PEMANASAN DAY 3" (d3.a01, ID lama dipertahankan → centang lama menempel).
     DAY 3 tidak lagi memuat kartu BAGIAN / antrean: antrean BAGIAN (146 tugas) kini MULAI 4 DES (QSTART = 4). Tugas antrean yang sudah dicentang sebelum 4 DES dijepit ke DAY 4 (riwayat/hari berjalan), tidak pernah tampil di DAY 3.
     RUNNING PEMANASAN DAY 3 (d3.a02) TIDAK lagi ditampilkan/dihitung; data centangnya (bila ada) TETAP tersimpan di 'mcfa_task_awal_day1_v1' (ID tak dikenal dipertahankan oleh writeItem). Pemanasan bertanggal tetap kini DAY 4–20 (34 tugas).
     Tidak memengaruhi bagian lain: DAY 1, DAY 2, BAGIAN 7 PEMBUATAN KONTEN (mulai 4 DES), Kegiatan Sehari-hari, Workout/Running resmi 21 DES, Studio, Karier, Keuangan.
   • BAGIAN 8 (5 DES 2026) — URUTAN TUGAS UTAMA mulai DAY 5 = 5 bagian baru: BAGIAN 1 PEMBARUAN DIRI (s6) → 2 BERESKAN KAMAR SENDIRI (s3) → 3 PEMBERSIHAN STUDIO (s5) → 4 PEDOMAN KEHIDUPAN (s7) → 5 PERSIAPAN IDENTITAS DAN BRANDING (s8, termasuk blok PEMBUATAN KONTEN 10 akun).
     Yang berubah HANYA nomor tampilan (`no`), urutan QUEUE, dan rantai penguncian. ID simpul/pekerjaan (s3, s5, s6, s7, s8 dan semua ID turunannya), isi pekerjaan, penyimpanan, dan 10 akun branding TIDAK berubah → centang lama tetap menempel dan tidak tertukar. Kartu PEMANASAN WORKOUT/RUNNING DAY 5–20 = kegiatan terpisah: tanpa nomor, di luar rantai, tampil setelah 5 bagian.
   • BAGIAN 7 (5 DES 2026) — DAY 1–4 (1–4 DES) = HARI KHUSUS bertanggal tetap, TANPA BAGIAN/kelompok, masing-masing 3 tugas dan progres sendiri: DAY 1 = PEMBUATAN M.C.F.A PROJECT (s1.a02) + PEMBUATAN APLIKASI BARONGSUKMA (d1.b01) + WORKOUT PEMANASAN DAY 1 (s4.a01);
     DAY 2/3/4 = PENGEMBANGAN M.C.F.A PROJECT (dN.p01) + PENGEMBANGAN APLIKASI BARONGSUKMA (dN.b01) + WORKOUT PEMANASAN DAY N (d2.a02 / d3.a01 / d4.a01). Ini MENGGANTIKAN isi DAY 1–4 pada catatan TAHAP 1–2 dan REVISI 2/3 di atas (catatan itu tetap sebagai riwayat).
     Antrean tugas utama (BAGIAN) kini MULAI DAY 5 (QSTART = 5); pemanasan Workout + Running bertanggal tetap DAY 5–20 (32 tugas); PEMBUATAN KONTEN (bagian dari PERSIAPAN IDENTITAS DAN BRANDING) aktif mulai 5 DES (MCFA_CORE.tugasAwalKontenStart).
     ID LAMA YANG COCOK DIPERTAHANKAN → centang lama tetap menempel. Pekerjaan lama yang TIDAK ada di jadwal baru (ARSIP: s1.a01, s1.a03, s1.a04, s2.a01, s2.a02, d2.a01, d3.r01, d4.a02) TIDAK dihapus: centangnya tetap tersimpan di KEY (ikut backup/impor/cloud), hanya tidak tampil & tidak dihitung.
     Tugas antrean yang sudah dicentang sebelum 5 DES dijepit ke DAY 5 (riwayat). Total tugas 220 (190 harian + 30 slot konten awal).
   • REVISI 6 DES 2026 — JADWAL TUGAS AWAL DIPERBARUI: DAY 1–4 tidak berubah. DAY 5 (5 DES) kini HARI KHUSUS bertanggal tetap, 3 tugas: PENYEMPURNAAN M.C.F.A PROJECT (d5.p01) + PENYEMPURNAAN APLIKASI BARONGSUKMA (d5.b01) + WORKOUT PEMANASAN DAY 5 (d5.a01, ID lama dipertahankan).
    Antrean BAGIAN (PEMBARUAN DIRI → BERESKAN KAMAR SENDIRI → PEMBERSIHAN STUDIO → PEDOMAN KEHIDUPAN → PERSIAPAN IDENTITAS DAN BRANDING) kini MULAI DAY 6 (QSTART = 6); pemanasan Workout + Running bertanggal tetap DAY 6–20 (30 tugas);
    PEMBUATAN KONTEN aktif mulai 7 DES 2026 (MCFA_CORE.tugasAwalKontenStart). ARSIP bertambah: d5.a02 (RUNNING PEMANASAN DAY 5) — centang tersimpan tidak dihapus. Tugas antrean yang sudah dicentang sebelum 6 DES dijepit ke DAY 6 (riwayat).
    Total tugas 221 (191 harian + 30 slot konten awal). Catatan di atas yang menyebut QSTART = 5 / konten 5 DES / total 220 adalah riwayat dan digantikan oleh catatan ini.
  • REVISI 6 DES 2026 (2) — Kartu PEMANASAN RUNNING DAN WORKOUT (DAY 6–20) dipindah ke PALING ATAS hari (sebelum BAGIAN 1) dan urutan isinya RUNNING lalu WORKOUT. Hanya urutan tampil; ID (dN.a01 Workout, dN.a02 Running), penyimpanan, dan rantai penguncian tidak berubah.
  • REVISI 7 DES 2026 — TUGAS AWAL BERAKHIR 10 DES 2026 (MCFA_CORE.tugasAwalEnd): DAYS 20 → 10 (DAY 1–10 = 1–10 DES), pemanasan bertanggal tetap hanya DAY 6–10 (WU_LAST 20 → 10), total tugas 201 (171 harian + 30 slot konten awal). Pemanasan DAY 11–20 (dN.a01/dN.a02, N = 11…20) tidak lagi didaftarkan/ditampilkan/dihitung (masuk ARSIP; hari-harinya belum tiba sehingga belum ada centang). Antrean tugas utama tetap dinamis: tugas yang belum selesai pada 10 DES tetap berada di DAY 10 (tidak ada tugas melewati 10 DES). 11 DES 2026 = Workout/Running RESMI DAY 1 (pemanasan 0). Catatan di atas yang menyebut DAY 1–20 / 221 tugas adalah riwayat dan digantikan oleh catatan ini.
  • REVISI 6 DES 2026 (3) — URUTAN BAGIAN: 1 BERESKAN KAMAR SENDIRI (s3) → 2 PEMBERSIHAN STUDIO (s5) → 3 PEMBARUAN DIRI (s6) → 4 PEDOMAN KEHIDUPAN (s7) → 5 PERSIAPAN IDENTITAS DAN BRANDING (s8). PEMBARUAN DIRI dipindah tepat di atas PEDOMAN KEHIDUPAN. Hanya nomor tampilan, urutan antrean, dan rantai penguncian; ID dan centang tidak berubah.
  • REVISI 6 DES 2026 (4) — URUTAN FINAL: RUNNING → WORKOUT (kartu pemanasan, paling atas) → 1 PEMBERSIHAN STUDIO (s5) → 2 BERESKAN KAMAR SENDIRI (s3) → 3 PEMBARUAN DIRI (s6) → 4 PEDOMAN KEHIDUPAN (s7) → 5 PERSIAPAN IDENTITAS DAN BRANDING (s8). Menggantikan urutan pada catatan (3). ID dan centang tidak berubah.
  • REVISI 8 DES 2026 — JADWAL TUGAS AWAL DIPERBARUI. DAY 1–7 (1–7 DES) = HARI KHUSUS bertanggal tetap dan RIWAYAT PENYELESAIAN yang sudah tuntas: tiap hari HANYA 2 tugas —
    PEMBUATAN / PENGEMBANGAN M.C.F.A PROJECT + PEMBUATAN / PENGEMBANGAN APLIKASI BARONGSUKMA (tanpa Workout/Running/BAGIAN/konten). Setelah tanggalnya lewat, seluruh tugas DAY 1–7 otomatis tercatat SELESAI (100%) dan dikunci
    (sync() → markHistDone(): hanya MENAMBAH centang yang belum ada; centang & waktu yang sudah ada tidak diubah; tanpa kunci penyimpanan baru). ID lama yang cocok dipertahankan (DAY 1 s1.a02 + d1.b01; DAY 2–5 dN.p01 + dN.b01; DAY 6 d6.p01 + d6.b01 = ID lama PENYEMPURNAAN DAY 6;
    DAY 7 d7.p01 + d7.b01 baru). DAY 8–10 (8–10 DES): PENYEMPURNAAN M.C.F.A PROJECT + PENYEMPURNAAN APLIKASI BARONGSUKMA (dN.p01 + dN.b01, bertanggal tetap, tersedia setiap hari) + kartu pemanasan RUNNING dan WORKOUT + antrean BAGIAN (QSTART 6 → 8) dengan seluruh isinya
    (BAGIAN 1–5, termasuk MAKAN di PEDOMAN KEHIDUPAN). PEMBUATAN KONTEN aktif mulai 8 DES (MCFA_CORE.tugasAwalKontenStart). ARSIP bertambah: Workout pemanasan DAY 1–5 (s4.a01, d2.a02, d3.a01, d4.a01, d5.a01) dan pemanasan DAY 6–7 (d6.a01/a02, d7.a01/a02) —
    centang tersimpan TIDAK dihapus, hanya tidak tampil/dihitung. Tugas antrean yang sudah dicentang sebelum 8 DES dijepit ke DAY 8 (riwayat). Total tugas 202 (172 harian + 30 slot konten awal). Catatan di atas yang menyebut QSTART = 6 / DAY 6 PENYEMPURNAAN / 203 adalah riwayat dan digantikan oleh catatan ini.
  • REVISI 10 DES 2026 — DAY 1–9 DISAMAKAN, SEMUA TUGAS LAIN DI DAY 10. DAY 1–9 (1–9 DES) = hari khusus bertanggal tetap = RIWAYAT PENYELESAIAN, tiap hari HANYA 2 tugas yang sama:
    PEMBUATAN / PENGEMBANGAN M.C.F.A PROJECT + PEMBUATAN / PENGEMBANGAN APLIKASI BARONGSUKMA (tanpa Workout/Running/PENYEMPURNAAN/BAGIAN/konten). HIST_LAST 8 → 9; DAY 8–9 memakai ID lama d8/d9.p01 + d8/d9.b01 (dulu PENYEMPURNAAN)
    → centang lama tetap menempel. DAY 10 (10 DES) = SEMUA tugas lain: antrean BAGIAN (QSTART 9 → 10) + PENYEMPURNAAN (d10.p01/d10.b01) + pemanasan Running/Workout DAY 10 + PEMBUATAN KONTEN (tugasAwalKontenStart 9 → 10 DES).
    ARSIP bertambah: Workout/Running pemanasan DAY 8–9 (d8.a01, d8.a02, d9.a01, d9.a02) dan PENYEMPURNAAN DAY 8–9 tidak lagi tampil (ID-nya kini milik PEMBUATAN) — centang tersimpan TIDAK dihapus.
    Total tugas 198 (168 harian + 30 slot konten awal). Catatan di atas yang menyebut DAY 8 = PENYEMPURNAAN / DAY 9 = antrean / konten 9 DES / total 202 adalah riwayat dan digantikan oleh catatan ini.
  Berdiri sendiri: BUKAN bagian Kegiatan Sehari-hari (tidak ikut 58 tugas/hari, tidak ikut progres 1.076 hari).
   • Pekerjaan dihitung dari data (bukan angka statis): ID permanen (mis. s5.2.a03, s8.2.okk.b02, s8.2.okk.c01). Judul bagian/subkategori BUKAN pekerjaan.
   • Penyimpanan khusus: 'mcfa_task_awal_day1_v1' = {v:1, upd:ISO, items:{<id>:<ISO waktu selesai>}} (hanya yang selesai). Kunci & ID TIDAK berubah di versi harian:
     setiap tugas hanya ada pada SATU tanggal (id → tanggal tetap), jadi progres tersimpan per tugas dan per tanggal, tidak saling memengaruhi, dan progres lama tetap utuh.
     Tidak cocok dengan pola PURGE Tugas Awal lama (mcfa_tugasAwal_*). Ikut backup JSON, impor, dan cloud (pola "semua kunci kecuali sistem").
   • Satu mekanisme klik: SATU listener 'click' terdelegasi pada akar kartu (didaftarkan sekali). Tidak ada handler touch/pointer.
   • TIDAK membangun ulang daftar saat centang: hanya item yang berubah + angka progres terkait yang diperbarui. Scroll/fokus tidak disentuh.
   • Tulis → verifikasi baca-ulang → baru ubah tampilan. Gagal simpan = tampilan tetap seperti semula + pesan.
   • Baca-ulang sebelum tulis (aturan lintas-tab) + sinkron lewat event 'storage'. Idempoten, tanpa localStorage.clear().
   • Blok "30 NOVEMBER — UPLOAD KONTEN" (33 checklist) sudah lama dihapus dari kartu. Penyimpanan 'mcfa_task_awal_day30_v1' dan ID lama berawalan p30., u30., dan r30. TIDAK dihapus (tetap tersimpan & ikut backup, tidak dihitung).
   ═══════════════════════════════════════════════════════════════════════════ */
(function(){
  'use strict';
  if (window.MCFA_TUGAS_AWAL) return;                       /* idempoten: tidak didaftarkan dua kali */

  var KEY = 'mcfa_task_awal_day1_v1', SCHEMA = 1, UNKNOWN_TIME = '-', KEYK = 'mcfa_task_awal_konten_v1', KSCHEMA = 1, NSLOT = 3, MAXX = 40;   /* nilai item = waktu selesai (ISO); '-' = selesai, waktu tak diketahui */
  var EXPECT = {s3:3, s5:36, s6:4, s7:3, s8:133, 's8.1':13, 's8.2':120};   /* validasi jumlah resmi */
  var EXPECT_TOTAL = 183;   /* HANYA penjaga regresi di selfCheck (REVISI 15 DES: 183 tugas = 2 PENYEMPURNAAN (DAY 1) + 2 pemanasan (DAY 2) + 179 antrean BAGIAN [BAGIAN 3 = 4 tugas di DAY 3; BAGIAN 4–7 = 175 tugas berpindah mulai DAY 4]); konten TAMBAHAN pengguna tidak dihitung di sini. Tampilan memakai TOTAL.all yang dihitung dari data */
  var KEY30 = 'mcfa_task_awal_day30_v1', P30 = 'r30.';   /* penyimpanan lama blok 30 NOV (tidak lagi dipakai kartu; data dibiarkan & tetap divalidasi bentuknya oleh migrasi) */

  /* ── DATA: urutan, nama, kategori, subkategori dipertahankan persis ── */
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function G(letter, label, names){ return {letter:letter, label:label, names:names}; }
  var C3 = ['Buat konten pertama', 'Buat konten kedua', 'Buat konten ketiga'];
  var KL = ['Persiapkan kostum', 'Persiapkan latar belakang'];   /* dipindah dari blok 30 NOV; ditaruh SEBELUM pembuatan konten */
  var IDENT = ['Buat Gmail baru', 'Buat sandi baru', 'Buat pengamanan akun baru', 'Buat akun Facebook', 'Buat akun TikTok', 'Buat akun Instagram', 'Samakan foto profil dan bio'];
  /* URUTAN RESMI 10 AKUN (sama dengan Content Book): ID akun/folder tetap (mis. 'cne', 'fathulmeme'); hanya urutan tampil yang berubah */
  var ACC = [
    ['barongsukma', 'BARONGSUKMA'], ['okk', 'OTAK KEPALA KARDUS'], ['zona', 'ZONA ASUMSI'], ['alley', 'ALLEY\u2019S CREATIVE KIDS'], ['lol', 'LOL MONKEY SHOP'],
    ['monkipedia', 'MONKIPEDIA'], ['ayla', 'DUNIA AYLA'], ['kpc', 'KP CIHUY'], ['fathulmeme', 'FATHUL AL MEME'], ['cne', 'CNE PICTURE']
  ];
  var SLOT_NOTE = ['Buat 1 konten pertama', '', ''];
  /* migrasi judul lama Barongsukma: 3 pertama = judul awal KONTEN 1–3 (ID b01–b03), 2 sisanya = konten tambahan tetap (ID b04–b05, tidak bisa dihapus) */
  var DEFT = {'s8.2.barongsukma.b01':'Buat konten Program gagal', 's8.2.barongsukma.b02':'Buat konten Program baru', 's8.2.barongsukma.b03':'Buat konten foto badan (Day 1)',
              's8.2.barongsukma.b04':'Buat konten Running (Day 1)', 's8.2.barongsukma.b05':'Running Day (2)'};
  var LEGACY_X = {barongsukma:['s8.2.barongsukma.b04', 's8.2.barongsukma.b05']};
  /* Barongsukma kini 3 slot awal saja (sama seperti akun lain). b04/b05 TIDAK lagi dibuat otomatis; hanya ditampilkan bila SUDAH berisi data pengguna
     (sudah dicentang, atau judulnya pernah diubah/disimpan) agar tidak ada data lama yang hilang. Data tersimpan tidak pernah dihapus. */
  function legacyHasData(pid, id, ka){
    var o = null; try{ o = parse(rd(KEY)); }catch(e){}
    if (o && o.items && o.items[id]) return true;
    return !!(ka && ka.titles && typeof ka.titles[id] === 'string' && clean(ka.titles[id]));
  }
  function KP(p){ return [1, 2, 3].map(function(n){ return {n:'BUAT KONTEN PER AKUN', k:p + '.k0' + n}; }); }
  var TREE = [
    {id:'s3', no:'6', title:'BERESKAN KAMAR SENDIRI', focus:'Kebersihan dan kerapian kamar pribadi.', ico:'home',
      groups:[G('a', null, ['Cuci dan pasang seprai', 'Bersihkan kamar sendiri', 'Pel dan beri pewangi kamar'])]},
    {id:'s4', no:'', title:'PEMANASAN RUNNING DAN WORKOUT', focus:'Memulai aktivitas running dan workout.', ico:'dumbbell', groups:[]},   /* simpul ini hanya METADATA judul kartu pemanasan (DAY 6–10; REVISI 6 DES). Pekerjaan lamanya (s4.a01 Workout Pertama, s1.a04 Running Pertama) dipetakan ke DAY 1 / diarsipkan — lihat ARSIP */
    {id:'s6', no:'3', title:'PEMBARUAN DIRI', ico:'heart', children:[
      {id:'s6.1', no:'3.1', title:'PERAWATAN DIRI', groups:[G('a', null, ['Cukur rambut', 'Mandi wajib'])]},
      {id:'s6.2', no:'3.2', title:'PEMBARUAN SPIRITUAL', groups:[G('a', null, ['Sholat tobat', 'Dzikir'])]}
    ]},
    {id:'s5', no:'7', title:'PEMBERSIHAN STUDIO', focus:'Perbaikan, penataan, kebersihan, dan perlengkapan studio.', ico:'tools', children:[
      {id:'s5.1', no:'7.1', title:'PEKERJAAN UTAMA RUMAH', groups:[G('a', null, ['Perbaiki atap rumah'])]},
      {id:'s5.2', no:'7.2', title:'KAMAR MANDI', groups:[
        G('a', 'Penataan dan perlengkapan', ['Bereskan kamar mandi', 'Tambahkan gayung kuning', 'Tambahkan kayu ambalan', 'Tambahkan tanaman']),
        G('b', 'Pembersihan akhir', ['Bersihkan kamar mandi', 'Beri parfum kamar mandi'])]},
      {id:'s5.3', no:'7.3', title:'DAPUR', groups:[
        G('a', 'Penataan dan perlengkapan', ['Bersihkan dapur', 'Pasang lantai vinyl', 'Tambahkan kayu tempat bumbu', 'Ganti tempat sendok', 'Tambahkan kayu ambalan', 'Tambahkan tanaman'])]},
      {id:'s5.4', no:'7.4', title:'TEMPAT EDITING', groups:[
        G('a', 'Penataan dan perlengkapan', ['Bereskan tempat editing', 'Tambahkan dekorasi dan perlengkapan', 'Cat bagian atas plafon']),
        G('b', 'Pembersihan akhir', ['Bersihkan dapur dan tempat editing', 'Pel dan beri pewangi dapur dan tempat editing'])]},
      {id:'s5.5', no:'7.5', title:'RUANGAN TENGAH', groups:[
        G('a', 'Penataan dan perlengkapan', ['Bereskan ruangan tengah', 'Cuci dan pasang seprai', 'Tambahkan kayu dekorasi', 'Ubah bingkai jadi tanggal 21']),
        G('b', 'Pembersihan akhir', ['Bersihkan ruangan tengah', 'Pel dan beri pewangi ruangan tengah'])]},
      {id:'s5.6', no:'7.6', title:'KAMAR', groups:[G('a', null, ['Bersihkan kamar', 'Pel dan beri pewangi kamar'])]},
      {id:'s5.7', no:'7.7', title:'AREA OLAHRAGA', groups:[G('a', null, ['Bereskan alat workout', 'Tambahkan matras hitam', 'Cat tembok abu-abu'])]},
      {id:'s5.8', no:'7.8', title:'SOFA DAN DEKORASI', groups:[G('a', null, ['Bereskan sofa', 'Tambahkan tanaman', 'Pel dan beri pewangi'])]},
      {id:'s5.9', no:'7.9', title:'PEMBUATAN ALAT TAMBAHAN', groups:[G('a', null, ['Buat alat tambahan', 'Buat pull-up', 'Buat samsak', 'Buat pemberat'])]}
    ]},
    {id:'s8', no:'5', title:'PERSIAPAN IDENTITAS DAN BRANDING', ico:'user', children:[
      {id:'s8.1', no:'5.1', title:'IDENTITAS UTAMA — MC FATHUL ADZIM', groups:[
        G('a', 'A. Pembuatan identitas digital', ['Buat Gmail MC Fathul Adzim', 'Buat sandi baru', 'Buat pengamanan baru']),
        G('b', 'B. Pembuatan akun media sosial', ['Buat akun Facebook', 'Buat akun TikTok', 'Buat akun Instagram']),
        G('c', 'C. Penyelarasan identitas', ['Samakan foto profil dan bio']),
        G('e', 'D. Persiapan kostum dan latar belakang', KL.concat(KP('s8.1'))),
        G('d', 'E. Konten studio', ['Buat konten M.C.F.A STUDIO'])]},
      {id:'s8.2', no:'5.2', title:'SEPULUH AKUN BRANDING', focus:'Setiap akun punya daftar pekerjaan sendiri.', children:
        ACC.map(function(a, i){
          return {id:'s8.2.' + a[0], no:pad(i + 1), title:a[1], groups:[G('a', 'A. Identitas dan akun', IDENT), G('c', 'Persiapan kostum dan latar belakang', KL.concat(KP('s8.2.' + a[0])))]};   /* konten awal dipindah ke kelompok khusus PEMBUATAN KONTEN */
        })}
    ]},
    {id:'s7', no:'4', title:'PEDOMAN KEHIDUPAN', ico:'book',
      groups:[G('a', null, ['Buat print A6 Kehidupan MC Fathul Adzim', 'Buat mata pelajaran', 'Makan'])]},
  ];

  /* ── indeks turunan (dibangun sekali): item, ancestor, total ── */
  var ITEMS = [], ORDER = [], ANC = {}, TOTAL = {}, NAME = {}, DONE = {}, S = {items:{}}, SET1 = {};
  var ITEM = {}, NODE = {}, PARENT = {}, GROUPS = {};
  function indexTree(nodes, trail, extra, order, set){
    nodes.forEach(function(n){
      var t = trail.concat(n.id); NODE[n.id] = n; PARENT[n.id] = trail.length ? trail[trail.length - 1] : null;
      (n.groups || []).forEach(function(g){
        var gid = n.id + '.' + g.letter, keys = t.concat(g.label ? [gid] : []);
        g.id = gid; GROUPS[gid] = {g:g, n:n};
        g.items = g.names.map(function(nm, i){
          var fixed = (nm && typeof nm === 'object'), label = fixed ? nm.n : nm,
              id = fixed ? (gid.indexOf(P30) === 0 ? P30 : '') + nm.k : gid + pad(i + 1), it = {id:id, name:label, g:gid, nodeId:n.id}, all = keys.concat(extra);
          ITEMS.push(it); ITEM[id] = it; order.push(id); set[id] = 1; NAME[id] = label; ANC[id] = all;
          all.forEach(function(k){ TOTAL[k] = (TOTAL[k] || 0) + 1; });
          return it;
        });
      });
      if (n.children) indexTree(n.children, t, extra, order, set);
    });
  }
  indexTree(TREE, [], ['all'], ORDER, SET1);
  /* REVISI 12 DES 2026 — Tugas Awal = 12–20 DES (DAY 1–9). 18 ID lama hari khusus 1–9 DES (s1.a02, d1.b01, dN.p01 + dN.b01 untuk N = 2–9) DIARSIPKAN (lihat ARSIP):
     tidak tampil, tidak dihitung, centang tersimpan TIDAK dihapus. Hanya DAY 1 memuat antrean BAGIAN; DAY 2–9 hanya memuat pembuatan konten bertanggal tetap (KDAY). */
  var HIST_LAST = 0, CD_ID = '', CD_DAY = 2;   /* HIST_LAST 0 = tidak ada lagi hari riwayat khusus */
  var DAYK = {}, DAYG = {}, DAYN = {};
  var KDAY = {barongsukma:2, okk:2, zona:2, alley:2, lol:2, monkipedia:2, ayla:2, kpc:2, fathulmeme:2, cne:2};   /* DAY ke-n tetap pembuatan konten tiap akun (DAY n = 12 DES + n − 1; 13–20 DES); Konten M.C.F.A STUDIO (CD_ID) di DAY 2 */
  /* ARSIP — pekerjaan lama yang TIDAK termasuk jadwal baru DAY 1–5. TIDAK dihapus: centang tersimpan di KEY tetap utuh (ID tak dikenal dipertahankan writeItem/fixShape/backup/impor/cloud),
     hanya tidak ditampilkan & tidak dihitung. Kembali tampil bila nanti dipetakan lagi ke jadwal. */
  var ARSIP = {'s1.a01':'Makan', 's1.a03':'Buat jadwal olahraga baru', 's1.a04':'Pemanasan Running Pertama (1)', 's2.a01':'Perbagus kamar Ayla (pasang terpal)', 's2.a02':'Merayakan ulang tahun (bacakan)',
               'd2.a01':'MENANGIS', 'd3.r01':'ISTIRAHAT DAN BERMAIN', 'd4.a02':'RUNNING PEMANASAN DAY 4', 'd5.a02':'RUNNING PEMANASAN DAY 5',
               's4.a01':'WORKOUT PEMANASAN DAY 1', 'd2.a02':'WORKOUT PEMANASAN DAY 2', 'd3.a01':'WORKOUT PEMANASAN DAY 3', 'd4.a01':'WORKOUT PEMANASAN DAY 4', 'd5.a01':'WORKOUT PEMANASAN DAY 5'};   /* REVISI 8 DES: DAY 1–7 hanya 2 tugas → Workout pemanasan DAY 1–5 diarsipkan (centang tersimpan tetap utuh) */
  (function(){ for (var n = 6; n <= 9; n++){ ARSIP['d' + n + '.a01'] = 'WORKOUT PEMANASAN DAY ' + n; ARSIP['d' + n + '.a02'] = 'RUNNING PEMANASAN DAY ' + n; } })();   /* REVISI 8 DES: pemanasan DAY 6–7 diarsipkan · REVISI 10 DES: DAY 8–9 juga (DAY 1–9 hanya 2 tugas); centang tersimpan tidak dihapus */
  (function(){ for (var n = 11; n <= 20; n++){ ARSIP['d' + n + '.a01'] = 'WORKOUT PEMANASAN DAY ' + n; ARSIP['d' + n + '.a02'] = 'RUNNING PEMANASAN DAY ' + n; } })();   /* REVISI 7 DES: Tugas Awal berakhir 10 DES → pemanasan DAY 11–20 diarsipkan (tidak didaftarkan/ditampilkan/dihitung) */
  (function(){ ARSIP['s1.a02'] = 'PEMBUATAN / PENGEMBANGAN M.C.F.A PROJECT (DAY 1)'; ARSIP['d1.b01'] = 'PEMBUATAN / PENGEMBANGAN APLIKASI BARONGSUKMA (DAY 1)'; for (var n = 2; n <= 9; n++){ ARSIP['d' + n + '.p01'] = 'PEMBUATAN / PENGEMBANGAN M.C.F.A PROJECT (DAY ' + n + ')'; ARSIP['d' + n + '.b01'] = 'PEMBUATAN / PENGEMBANGAN APLIKASI BARONGSUKMA (DAY ' + n + ')'; } })();   /* REVISI 12 DES: 18 ID hari khusus 1–9 DES diarsipkan (tidak dihapus dari penyimpanan) */
  /* TAHAP 3: tugas BAGIAN 4 (pemanasan) — dirender di kartu BAGIAN 4, tidak menghalangi antrean (sejak REVISI 2/3 untuk DAY 4–10) */
  /* TAHAP 5: WORKOUT + RUNNING PEMANASAN tersedia SETIAP hari 4–10 DES (DAY 1–3 hari khusus, REVISI 2/3). Satu simpul per tanggal kalender (d4…d10), ID dN.a01 = Workout, dN.a02 = Running;
     ID d3.a01 dipertahankan di DAY 3 khusus → centang lama utuh. Bertanggal TETAP (nomor pemanasan = tanggal kalender), BUKAN bagian antrean: tidak dibawa ke tanggal lain dan tidak menghalangi BAGIAN mana pun. */
  var WUDAY = {}, WUG = {}, WU_FIRST = 2, WU_LAST = 2;   /* REVISI 12 DES: pemanasan hanya 12 DES = PEMANASAN DAY 1/1 (DAY 1 Tugas Awal). ID LAMA d10.a01 (Workout) + d10.a02 (Running) DIPERTAHANKAN → centang lama tetap menempel */
  (function(){
    var node = {id:'d10', no:'2', title:'PEMANASAN WORKOUT', groups:[G('a', null, [{n:'RUNNING PEMANASAN DAY 1', k:'d10.a02'}, {n:'WORKOUT PEMANASAN DAY 1', k:'d10.a01'}])]};   /* RUNNING di atas WORKOUT */
    WUDAY[node.id] = 2; WUG[node.id + '.a'] = 1;
    indexTree([node], [], ['all'], ORDER, SET1);
  })();
  /* REVISI 8 DES 2026 — DAY 8–10 (8–10 DES) masing-masing memuat 2 tugas PENYEMPURNAAN bertanggal tetap: PENYEMPURNAAN M.C.F.A PROJECT (dN.p01) + PENYEMPURNAAN APLIKASI BARONGSUKMA (dN.b01), tampil di kartu PENYEMPURNAAN
     (flag it.sp; kunci hitungan 'sp'), di samping kartu pemanasan hari itu. Bukan antrean BAGIAN: tidak dibawa ke tanggal lain; tanggal mendatang belum bisa dicentang. ID baru → tidak menyentuh centang lama. */
  var SPDAY = {}, SPG = {};
  (function(){
    var nid = 'd10s'; SPDAY[nid] = 1; SPG[nid + '.a'] = 1;   /* REVISI 12 DES: 2 tugas PENYEMPURNAAN di DAY 1 (12 DES); ID lama d10.p01 + d10.b01 dipertahankan */
    indexTree([{id:nid, no:'', title:'PENYEMPURNAAN', groups:[G('a', null, [{n:'PENYEMPURNAAN M.C.F.A PROJECT', k:'d10.p01'}, {n:'PENYEMPURNAAN APLIKASI BARONGSUKMA', k:'d10.b01'}])]}], [], ['all'], ORDER, SET1);
  })();
  /* ── JADWAL HARIAN — FASE PERSIAPAN DAN EKSEKUSI (DAY 1–10 = 1–10 DES 2026) ─────────────────────────────────
     DAY 1 = grup s1.a (MEMULAI HARI), s2.a (PEMBERSIHAN RUMAH), s4.a (PEMANASAN WORKOUT: Workout & Running DAY 1) — tidak ada grup lain.
     DAY 2 = 2 tugas khusus; DAY 3 = 2 tugas khusus (ISTIRAHAT DAN BERMAIN + WORKOUT PEMANASAN DAY 3); DAY 4–10 = antrean BAGIAN dinamis (tanggal tiap tugas diturunkan dari data, bukan daftar tetap; lihat computeSched).
     Tahap 5: 30 slot konten awal (10 akun × 3) pindah ke kelompok khusus → 146 tugas harian. DAY 2–7 TIDAK berubah (tugas sama, urutan sama); tugas utama = antrean dinamis (lihat computeSched).
     Setiap tugas TEPAT satu tanggal; ID tidak berubah → progres tersimpan per tugas dan per tanggal. */
  var DAYS = 9, QSTART = 4, FIXED_Q = {s6:3, s7:4, s8:5, s3:6, s5:7}, QFROM = {s8:5, s3:5, s5:5};   /* REVISI 16 DES: QFROM = hari PERTAMA tiap BAGIAN antrean boleh tampil. Tanpa entri = QSTART (DAY 4 = 15 DES): hanya BAGIAN 4 PEDOMAN KEHIDUPAN (s7) tampil di 15 DES; BAGIAN 5–7 (s8, s3, s5) mulai DAY 5 = 16 DES. */   /* REVISI 15 DES: DAY 1–9 = 12–20 DES. DAY 1 = BAGIAN 1 (PENYEMPURNAAN), DAY 2 = BAGIAN 2 (pemanasan), DAY 3 = BAGIAN 3 (PEMBARUAN DIRI, FIXED_Q: bertanggal tetap, tidak berpindah).
     Sisa antrean (BAGIAN 4–7) MULAI DAY 4 (15 DES, QSTART 4) dan berpindah otomatis tiap hari sampai selesai (lihat computeSched). */   /* REVISI 8 DES: QSTART 6 → 8 (antrean tugas utama mulai 8 DES; DAY 1–7 hari khusus bertanggal tetap = riwayat) */
  var DAYOF = {}, DAYIDS = [], DAYDATE = [];
  /* TAHAP 4: hanya DAY 1 dan DAY 2 yang bertanggal TETAP. Semua tugas lain (148, flag it.q) = ANTREAN BAGIAN dinamis: tanggalnya diturunkan dari
     data (tanggal selesai menurut waktu centang, Asia/Jakarta; belum selesai = tanggal berjalan) — lihat computeSched/applySched. Kunci hitungan
     'qa:<bagian>' = seluruh tugas harian satu BAGIAN (tanpa slot konten). Kunci per-hari 'd:N', 'g:N:<grup>', 'q:N:<bagian>' dihitung ulang oleh applySched. */
  (function(){
    var d;
    for (d = 1; d <= DAYS; d++){ DAYIDS[d] = []; DAYDATE[d] = mcfaAddDays(MCFA_CORE.tugasAwalExecStart, d - 1); }
    function assign(it, day){
      it.day = day; DAYOF[it.id] = day; DAYIDS[day].push(it.id);
      ['d:' + day, 'g:' + day + ':' + it.g].forEach(function(key){ ANC[it.id].push(key); TOTAL[key] = (TOTAL[key] || 0) + 1; });
    }
    ITEMS.forEach(function(it){
      if (DAYG[it.g]) assign(it, DAYG[it.g]);
      else if (it.id === CD_ID){ it.fd = CD_DAY; it.cd = true; DAYOF[it.id] = CD_DAY; ANC[it.id].push('cd'); TOTAL.cd = (TOTAL.cd || 0) + 1; }   /* REVISI 12 DES: Konten M.C.F.A STUDIO bertanggal tetap DAY 2 (13 DES), bukan antrean BAGIAN; hari/grup/hitungan dipasang applySched */
      else if (SPDAY[it.nodeId]){ it.wu = SPDAY[it.nodeId]; it.sp = true; it.day = it.wu; DAYOF[it.id] = it.wu; ANC[it.id].push('sp'); TOTAL.sp = (TOTAL.sp || 0) + 1; }   /* REVISI 8 DES: PENYEMPURNAAN DAY 8–10 bertanggal tetap (kunci 'sp') */
      else if (WUDAY[it.nodeId]){ it.wu = WUDAY[it.nodeId]; it.day = it.wu; DAYOF[it.id] = it.wu; ANC[it.id].push('wu'); TOTAL.wu = (TOTAL.wu || 0) + 1; }   /* TAHAP 5: pemanasan bertanggal tetap; kunci 'wu' = seluruh pemanasan 6–10 DES; kunci per-hari dipasang applySched */
      else { var qa = 'qa:' + topOf(NODE[it.nodeId]).id; it.q = true; ANC[it.id].push(qa); TOTAL[qa] = (TOTAL[qa] || 0) + 1; }
    });
  })();
  for (var dz = 1; dz <= DAYS; dz++) if (TOTAL['d:' + dz] == null) TOTAL['d:' + dz] = 0;      /* hari tanpa tugas (DAY 4–10 sementara) tetap punya hitungan 0 */
  Object.keys(TOTAL).forEach(function(k){ DONE[k] = 0; });

  /* ── BAGIAN 7 — PEMBUATAN KONTEN: 10 akun × (3 slot + tambahan). Item konten DIDAFTARKAN setelah jadwal harian (tidak punya tanggal). ── */
  var CONT = {}, KS = {acc:{}}, CHK = {};
  function slotId(pid, n){ return 's8.2.' + pid + '.b' + pad(n); }
  function extraId(pid, n){ return 's8.2.' + pid + '.x' + pad(n); }
  function parseK(raw){ try{ var o = JSON.parse(raw); return (o && typeof o === 'object' && !Array.isArray(o) && o.acc && typeof o.acc === 'object' && !Array.isArray(o.acc)) ? o : null; }catch(e){ return null; } }
  function kAcc(o, pid){
    var a = o.acc[pid]; if (!a || typeof a !== 'object' || Array.isArray(a)) a = o.acc[pid] = {};
    if (!a.titles || typeof a.titles !== 'object' || Array.isArray(a.titles)) a.titles = {};
    if (!Array.isArray(a.extras)) a.extras = [];
    if (typeof a.seq !== 'number' || !(a.seq >= 0)) a.seq = 0;
    if (!a.lk || typeof a.lk !== 'object' || Array.isArray(a.lk)) a.lk = {};
    if (a.gone !== undefined){                    /* tombstone lama (dari versi sebelumnya/backup/cloud): dibuang; judul slotnya dikosongkan agar judul yang sudah dihapus tidak hidup lagi */
      if (a.gone && typeof a.gone === 'object' && !Array.isArray(a.gone)) Object.keys(a.gone).forEach(function(id){ if (a.gone[id]) a.titles[id] = ''; });
      delete a.gone;
    }
    return a;
  }
  function kRead(){ var raw = rd(KEYK), o = raw === null ? null : parseK(raw); return o || {v:KSCHEMA, acc:{}}; }
  function titleOf(pid, id){ var a = KS.acc[pid]; if (a && a.titles && typeof a.titles[id] === 'string') return a.titles[id]; return DEFT[id] || ''; }
  function regContent(pid, id, kind){            /* daftarkan satu item konten ke indeks hitungan (idempoten) */
    if (ITEM[id]) return ITEM[id];
    var keys = ['s8', 's8.2', 's8.2.' + pid, 'kc', 'kc:' + pid, 'd:' + KDAY[pid], 'all'], it = {id:id, name:'Konten', g:'kc:' + pid, nodeId:'s8.2.' + pid, kon:pid, kind:kind, fd:KDAY[pid], day:KDAY[pid]};
    ITEMS.push(it); ITEM[id] = it; ORDER.push(id); SET1[id] = 1; ANC[id] = keys.slice(); DAYOF[id] = it.fd; (DAYIDS[it.fd] = DAYIDS[it.fd] || []).push(id);   /* REVISI 12 DES: konten bertanggal tetap (hari akunnya) */
    keys.forEach(function(k){ TOTAL[k] = (TOTAL[k] || 0) + 1; if (DONE[k] == null) DONE[k] = 0; });
    return it;
  }
  function unregContent(id){                     /* hanya untuk konten tambahan yang BELUM selesai */
    var it = ITEM[id]; if (!it || it.kind !== 'extra') return;
    (ANC[id] || []).forEach(function(k){ TOTAL[k] = Math.max(0, (TOTAL[k] || 0) - 1); });
    ORDER.splice(ORDER.indexOf(id), 1); ITEMS.splice(ITEMS.indexOf(it), 1);
    var dl = DAYIDS[it.fd]; if (dl && dl.indexOf(id) >= 0) dl.splice(dl.indexOf(id), 1); delete DAYOF[id];
    delete ITEM[id]; delete ANC[id]; delete SET1[id]; delete CHK[id]; delete itemEls[id];
  }
  function buildContent(){   /* 13 DES: blok PEMBUATAN KONTEN dihapus; data tersimpan lama tidak disentuh */
    KS = kRead(); ACC.forEach(function(a){ CONT[a[0]] = {pid:a[0], name:a[1], ids:[]}; });
  }
  /* ── TAHAP 3: ANTREAN BAGIAN (kartu DAY 4–10; sejak REVISI 2/3 antrean mulai 4 DES). Rantai penguncian (BAGIAN 8): s6 → s3 → s5 → s7 → s8 (tampil sebagai BAGIAN 1 → 2 → 3 → 4 → 5); kartu pemanasan (wu) di luar rantai. k = kunci hitungan (id simpul teratas). ── */
  /* REVISI 9 DES (URUTAN): 1 PEMBARUAN DIRI → 2 PENYEMPURNAAN → 3 PEMANASAN (Running, Workout) → 4 STUDIO → 5 KAMAR → 6 PEDOMAN → 7 BRANDING. 2 dan 3 tidak ikut rantai kunci. ID & centang tetap. */
  /* REVISI 11 DES (menggantikan urutan di catatan lama): sp → wu → s3 → s5 → s6 → s8 → s7 */ var QUEUE = [{k:'sp', gate:false}, {k:'wu', gate:false}, {k:'s6', gate:true}, {k:'s7', gate:true}, {k:'s8', gate:true}, {k:'s3', gate:true}, {k:'s5', gate:true}], QKEY = {};   /* 13 DES: 3 Diri, 4 Pedoman, 5 Identitas, 6 Kamar, 7 Studio */
  QUEUE.forEach(function(q){ QKEY[q.k] = 1; });
  function qAllKey(k){ return (k === 'sp' || k === 'wu') ? k : 'qa:' + k; }   /* REVISI 12 DES: kelengkapan kartu BAGIAN = tugas antrean DAY 1 saja (konten bertanggal 13–20 DES tidak menahan kartu berikutnya) */
  function qMeta(q){ if (q.k === 'sp') return {no:'1', title:'PENYEMPURNAAN', focus:'Menyempurnakan M.C.F.A PROJECT dan aplikasi BARONGSUKMA.', ico:'refresh'}; if (q.k === 'wu') return {no:'2', title:NODE.s4.title, focus:NODE.s4.focus, ico:NODE.s4.ico}; var n = NODE[q.k]; return {no:n.no, title:n.title, focus:n.focus || '', ico:n.ico || 'flag'}; }
  var itemEls = {};
  buildContent();
  var PSET = {}, PAINT = [];
  function rebuildPaint(){ PSET = {}; Object.keys(TOTAL).forEach(function(k){ if (k === 'all' || k === 'kc' || k.indexOf('kc:') === 0 || k.indexOf('d:') === 0 || k.indexOf('g:') === 0 || k.indexOf('q:') === 0) PSET[k] = 1; }); PAINT = Object.keys(PSET); }
  rebuildPaint();

  /* ── TAHAP 4: JADWAL DINAMIS ANTREAN BAGIAN ─────────────────────────────────────────────────────────────────────────────────────
     Tanggal tiap tugas antrean DITURUNKAN dari data (tidak ada daftar hari yang disimpan):
       • sudah selesai  → tanggal ia dicentang (waktu tersimpan, Asia/Jakarta) = RIWAYAT hari itu. Waktu '-'/tak terbaca → DAY 4 (awal antrean, REVISI 2/3); dijepit ke DAY 4…hari berjalan.
       • belum selesai  → hari berjalan (Q = tanggal hari ini dijepit ke DAY 4…10). Bagian yang tuntas hilang dari hari berikutnya; sisa bagian yang belum tuntas muncul lagi.
     Hari lampau hanya memuat yang diselesaikan hari itu (tanpa tugas tertunda); hari mendatang kosong. Tiap tugas tepat SATU hari → tidak hilang, tidak ganda. */
  var SCH = {Q:QSTART, day:{}, sig:''};
  /* REVISI 15 DES 2026 — PERPINDAHAN TUGAS OTOMATIS (menggantikan antrean beku 12 DES). Tanggal tiap tugas antrean DITURUNKAN dari data (tanpa kunci penyimpanan baru, tanpa menulis apa pun):
       • BAGIAN 1–3 (PENYEMPURNAAN, pemanasan, PEMBARUAN DIRI) = bertanggal TETAP DAY 1/2/3 (12/13/14 DES); tidak digabung, tidak dipindah (FIXED_Q untuk BAGIAN 3).
       • selain itu (BAGIAN 4–7): SELESAI → tanggal ia dicentang (Asia/Jakarta) = riwayat hari itu, tidak ikut berpindah; BELUM selesai → hari berjalan (Q).
         Q = tanggal hari ini dijepit ke DAY 4 (15 DES) … DAY 9 (20 DES). Jadi tugas yang belum dicentang saat harinya berakhir otomatis muncul di hari berikutnya (digabung dengan yang selesai hari itu),
         hilang dari tanggal sebelumnya, dan terus muncul sampai selesai. Satu tugas = tepat satu tanggal (tidak ganda, tidak hilang). Hari mendatang kosong. */
  function qFrom(k){ return QFROM[k] || QSTART; }   /* hari pertama BAGIAN k boleh tampil (REVISI 16 DES) */
  function curQ(){ var t = todayIso(), q = QSTART; if (!t) return q; for (var d = QSTART; d <= DAYS; d++) if (DAYDATE[d] <= t) q = d; return q; }   /* hari berjalan dijepit DAY 4…DAYS */
  function doneDayOf(v, Q, lo){                   /* hari tempat tugas selesai dicatat: tanggal centang (Jakarta) dijepit ke DAY lo…Q (lo = hari pertama BAGIAN itu tampil, default DAY 4); waktu '-'/tak terbaca → lo */
    lo = lo || QSTART; var iso = jktDay(v), r = lo; if (!iso) return r;
    for (var d = lo; d <= Q; d++) if (DAYDATE[d] <= iso) r = d;
    return r;
  }
  function computeSched(st){
    var Q = curQ(), day = {}, parts = [Q];
    ITEMS.forEach(function(it){
      if (!it.q) return;
      var k = qKeyOf(it), fx = FIXED_Q[k], lo = qFrom(k), v = st.items[it.id], d = fx ? fx : (v ? doneDayOf(v, Q, lo) : Math.max(Q, lo));   /* belum selesai → hari berjalan, tetapi tidak lebih awal dari hari pertama BAGIAN itu (REVISI 16 DES) */
      day[it.id] = d; parts.push(it.id + ':' + d);
    });
    return {Q:Q, day:day, sig:parts.join('|')};
  }
  function isFixedQ(k){ return !!FIXED_Q[k]; }
  function cardHist(d, k, complete){              /* kartu BAGIAN pada hari d = riwayat? (hanya baca) — pemanasan/penyempurnaan tidak pernah; kartu bertanggal tetap hanya setelah tuntas */
    if (k === 'wu' || k === 'sp') return false;
    if (isFixedQ(k)) return dayPast(FIXED_Q[k]) && !!complete;
    return d < SCH.Q;
  }
  var DYNKEY = /^(?:d|g|q):(\d+)/;
  function isDynKey(k){ var m = DYNKEY.exec(k); return !!m && +m[1] >= 1; }
  function applySched(sch){                       /* perbarui DAYOF/DAYIDS dan kunci hitungan per-hari untuk tugas antrean (belum menyentuh layar) */
    var d; SCH = sch;
    Object.keys(TOTAL).forEach(function(k){ if (isDynKey(k)){ delete TOTAL[k]; delete DONE[k]; } });
    for (d = 1; d <= DAYS; d++){ DAYIDS[d] = []; TOTAL['d:' + d] = 0; DONE['d:' + d] = 0; }
    ITEMS.forEach(function(it){
      if (!it.q && !it.wu && !it.fd) return;
      var id = it.id, dy = it.fd || it.wu || sch.day[id], k = qKeyOf(it);   /* it.fd = konten/Konten STUDIO bertanggal tetap (REVISI 12 DES); it.wu = pemanasan/penyempurnaan (DAY 1); selain itu antrean (DAY 1) */
      ANC[id] = ANC[id].filter(function(x){ return !isDynKey(x); });
      (it.kon ? ['d:' + dy] : it.cd ? ['d:' + dy, 'g:' + dy + ':' + it.g] : ['d:' + dy, 'g:' + dy + ':' + it.g, 'q:' + dy + ':' + k]).forEach(function(key){ ANC[id].push(key); TOTAL[key] = (TOTAL[key] || 0) + 1; if (DONE[key] == null) DONE[key] = 0; });
      DAYOF[id] = dy; it.day = dy; DAYIDS[dy].push(id);
    });
    rebuildPaint();
  }

  /* penguncian berurutan — DITURUNKAN dari centang (tidak disimpan): akun i terbuka bila semua akun sebelum i selesai (slot + tambahan) */
  function accComplete(pid){ var k = 'kc:' + pid; return !!TOTAL[k] && DONE[k] === TOTAL[k]; }
  /* BAGIAN 7 — PEMBUATAN KONTEN baru AKTIF mulai MCFA_CORE.tugasAwalKontenStart (8 DES 2026). Sebelum itu: blok disembunyikan, SEMUA akun terkunci (tidak ada akun aktif), centang & tambah konten ditolak. Data tersimpan tidak disentuh. */
  function kStartIso(){ return MCFA_CORE.tugasAwalKontenStart; }
  function kStarted(){ var t = ''; try{ t = mcfaTodayIso(); }catch(e){} return !!t && t >= kStartIso(); }
  function kStartTxt(){ return nb(formatDateUpper(kStartIso())); }
  function acDate(pid){ return DAYDATE[KDAY[pid]] || ''; }
  function acFuture(pid){ var t = todayIso(); return !!t && acDate(pid) > t; }   /* konten tidak boleh dicentang sebelum tanggal tugasnya tiba */
  function acDateTxt(pid){ return nb(formatDateUpper(acDate(pid))); }
  /* 13 DES: semua akun tampil bersama. KONTEN n+1 terbuka bila KONTEN n SEMUA akun selesai sebelum hari ini; akun baru mulai sehari setelah latar belakangnya dicentang. */
  function jktDay(v){ var d = new Date(v); return isNaN(d) ? '' : new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Jakarta'}).format(d); }
  function lockInfo(){
    var list = [], map = {}, pending = !kStarted(), t = todayIso(), o = parse(rd(KEY)), v = (o && o.items) || {};
    function cycleDone(n){ return ACC.every(function(a){ var id = CONT[a[0]].ids[n]; return !id || (!!v[id] && jktDay(v[id]) < t); }); }
    ACC.forEach(function(a, i){
      var pid = a[0], k = 'kc:' + pid, open = {}, any = false, complete = accComplete(pid);
      var bg = ITEMS.filter(function(it){ return it.id.indexOf('s8.2.' + pid + '.') === 0 && NAME[it.id] === 'Persiapkan latar belakang'; })[0];
      var bgOk = !pending && !!bg && !!v[bg.id] && jktDay(v[bg.id]) < t;
      CONT[pid].ids.forEach(function(id, n){ if (bgOk && (n === 0 || cycleDone(n - 1))){ open[id] = true; if (!v[id]) any = true; } });
      var locked = !complete && !any && !(DONE[k] > 0), wait = !complete && !any;
      var why = pending ? 'Mulai ' + kStartTxt() : !bgOk ? 'Centang "Persiapkan latar belakang" akun ini; konten terbuka besoknya' : wait ? 'Menunggu semua akun selesai; siklus berikutnya terbuka hari berikutnya' : '';
      var st = {pid:pid, idx:i, name:a[1], open:open, why:why, wait:wait, locked:locked, complete:complete, active:!complete && any, canAdd:bgOk, done:DONE[k] || 0, total:TOTAL[k] || 0, pending:pending, future:acFuture(pid), day:KDAY[pid], date:acDate(pid)};
      list.push(st); map[pid] = st;
    });
    return {list:list, map:map, pending:pending};
  }

  function bqState(){                            /* status kartu BAGIAN — DITURUNKAN dari centang: terbuka = semua bagian berantai sebelumnya tuntas */
    var res = [], blocked = false, waitNo = '';
    QUEUE.forEach(function(q){
      var m = qMeta(q), tk = qAllKey(q.k), tot = TOTAL[tk] || 0, dn = DONE[tk] || 0, complete = tot > 0 && dn === tot, st = {k:q.k, no:m.no, gate:q.gate, complete:complete, done:dn, total:tot, locked:false, active:false, wait:''};
      if (q.gate){ st.locked = blocked; st.wait = blocked ? waitNo : ''; if (!complete && !blocked){ st.active = true; waitNo = m.no; } if (!complete) blocked = true; }
      res.push(st);
    });
    return res;
  }
  function bqOf(k){ var r = bqState(); for (var i = 0; i < r.length; i++) if (r[i].k === k) return r[i]; return null; }

  /* ── penyimpanan ── (kunci: KEY; KEY30 = data lama blok 30 NOV, hanya dibiarkan) */
  function rd(k){ try{ return localStorage.getItem(k || KEY); }catch(e){ return null; } }
  function parse(raw){ try{ var o = JSON.parse(raw); return (o && typeof o === 'object' && !Array.isArray(o) && o.items && typeof o.items === 'object' && !Array.isArray(o.items)) ? o : null; }catch(e){ return null; } }
  function quarantineRaw(raw, why, key){          /* salinan data rusak ke karantina bersama sebelum ditimpa (aslinya tetap dicoba dipertahankan) */
    try{
      var qk = 'mcfa_quarantine_v1', cur = JSON.parse(localStorage.getItem(qk) || '[]'); if (!Array.isArray(cur)) cur = [];
      if (cur.some(function(x){ return x && x.k === key && x.raw === raw; })) return true;
      cur.push({k:key, why:why, at:new Date().toISOString(), raw:raw}); localStorage.setItem(qk, JSON.stringify(cur)); return true;
    }catch(e){ return false; }
  }
  function load(key, set){                     /* → {items:{id:iso}, upd} dari penyimpanan; tidak pernah melempar galat */
    var raw = rd(key); if (raw === null) return {items:{}};
    var o = parse(raw); if (!o) return {items:{}, corrupt:raw};
    var out = {}; Object.keys(o.items).forEach(function(id){ if (set[id] && o.items[id]) out[id] = o.items[id]; });
    /* ID yang tidak dikenal (versi lebih baru) dipertahankan saat menulis — lihat writeItem */
    return {items:out, upd:(typeof o.upd === 'string' ? o.upd : '')};
  }
  var lastWrite = '';
  /* tulis satu item ke KEY: baca-ulang → ubah → simpan → verifikasi. Mengembalikan true hanya bila terbukti tersimpan. */
  function writeItem(id, want){
    var key = KEY, raw = rd(key), o = raw === null ? {v:SCHEMA, items:{}} : parse(raw);
    if (!o){ if (!quarantineRaw(raw, 'Tugas Awal: JSON/bentuk tidak valid sebelum ditimpa', key)) return false; o = {v:SCHEMA, items:{}}; }
    var now = new Date().toISOString();
    if (want) o.items[id] = now; else delete o.items[id];
    o.v = SCHEMA; o.upd = now;
    try{ localStorage.setItem(key, JSON.stringify(o)); }catch(e){ return false; }
    var back = parse(rd(key)); if (!!back && (!!back.items[id] === !!want)){ lastWrite = now; return true; } return false;
  }

  /* ── REVISI 8 DES 2026: DAY 1–7 (1–7 DES) = riwayat penyelesaian — otomatis SELESAI setelah tanggalnya lewat (sebelumnya hanya DAY 1, TAHAP 1) ── */
  function dayPast(d){ try{ return mcfaTodayIso() > DAYDATE[d]; }catch(e){ return false; } }
  function day1Past(){ return dayPast(1); }
  function histIds(){ var ids = []; for (var d = 1; d <= HIST_LAST; d++) if (dayPast(d)) ids = ids.concat(DAYIDS[d]); return ids; }   /* ID tugas pada hari riwayat yang tanggalnya sudah lewat */
  function markHistDone(){                       /* tambahkan centang DAY 1–7 (yang sudah lewat) yang belum ada; true hanya bila SEMUA tugasnya terbukti tersimpan selesai */
    var raw = rd(KEY), o = raw === null ? {v:SCHEMA, items:{}} : parse(raw);
    if (!o){ if (!quarantineRaw(raw, 'Tugas Awal: JSON/bentuk tidak valid sebelum ditimpa', KEY)) return false; o = {v:SCHEMA, items:{}}; }
    var ids = histIds(), add = ids.filter(function(id){ return !o.items[id]; }); if (!add.length) return true;
    add.forEach(function(id){ o.items[id] = UNKNOWN_TIME; });
    o.v = SCHEMA; o.upd = new Date().toISOString();
    try{ localStorage.setItem(KEY, JSON.stringify(o)); }catch(e){ return false; }
    var back = parse(rd(KEY)); if (!back) return false;
    for (var i = 0; i < ids.length; i++) if (!back.items[ids[i]]) return false;
    lastWrite = o.upd; return true;
  }

  /* ── tampilan ── */
  var root = null, cntEls = {};
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function ico(n){ return '<svg class="mi" aria-hidden="true"><use href="#mi-' + n + '"/></svg>'; }
  var CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 8.4l3 3 6.6-6.8"/></svg>';
  function cnt(key, cls){ return '<span class="ta-cnt ' + (cls || '') + '" data-cnt="' + key + '">' + (TOTAL[key] ? '0/' + TOTAL[key] : '—') + '</span>'; }
  function bar(key){ return '<span class="ta-bar" aria-hidden="true"><i data-bar="' + key + '"></i></span>'; }
  /* ── judul manual "BUAT KONTEN" → Content Book (taId = ID tugas) ── */
  var KKRE = /\.k0\d$/;
  function kkPid(id){ var p = id.split('.'); return p.length === 4 ? p[2] : 'mcfa'; }
  function kkStored(id){ var a = kRead().acc[kkPid(id)]; return (a && a.titles && a.titles[id]) || ''; }
  function kkLinked(id){ var A = window.MCFAContentBook; return A ? A.link.all().filter(function(x){ return x.taId === id; })[0] : null; }
  function kkPush(id, title){                     /* false = tidak bisa masuk Content Book */
    var A = window.MCFAContentBook, pid = kkPid(id);
    if (pid === 'mcfa') return true;              /* MC FATHUL ADZIM tidak punya buku akun */
    if (!A){ notify('Content Book belum siap. Coba lagi.'); return false; }
    var res = A.link.apply({ops:[{taId:id, acc:A.accOf(pid), name:title}]});
    if (!res.ok){ notify('Gagal menyimpan ke Content Book.'); return false; }
    if (res.out[id] === 'dup'){ notify('Judul itu sudah dipakai di akun ini.'); return false; }
    return true;
  }
  function kkSave(el){
    var id = el.getAttribute('data-kk'), t = clean(el.value), l = kkLinked(id);
    if (l && !t){ el.value = l.name; return; }
    if (t !== kkStored(id) && !kWrite(function(o){ kAcc(o, kkPid(id)).titles[id] = t; })){ notify('Judul gagal disimpan.'); return; }
    if (l && t !== clean(l.name)) kkPush(id, t);
  }
  /* ── REKAP 20 DES: semua BAGIAN sejak 12 DES. Baris rekap meneruskan klik ke tugas asli (satu data, tidak dihitung dobel). ── */
  function rkFill(){                             /* rekap 20 DES: HARI → BAGIAN → kelompok; judul dibaca dari input judul tugas aslinya */
    var box = root && root.querySelector('.ta-rekap'); if (!box) return;
    var open = {}, seen = {}, days = {}, total = 0, done = 0;
    box.querySelectorAll('details[open]').forEach(function(e){ open[e.getAttribute('data-k')] = 1; });
    root.querySelectorAll('.ta-day .ta-bq').forEach(function(card){
      var d = +card.getAttribute('data-bqd'), k = card.getAttribute('data-bq'),
          day = days[d] || (days[d] = {n:0, d:0, by:{}, keys:[]}), b = day.by[k];
      if (!b){ b = day.by[k] = {t:card.querySelector('.ta-bqt > b').textContent, h:'', n:0, d:0}; day.keys.push(k); }
      card.querySelectorAll('.ta-grp').forEach(function(g){
        var rows = '', gl = g.querySelector('.ta-glt');
        g.querySelectorAll('.ta-item').forEach(function(it){
          var id = it.getAttribute('data-id'); if (seen[id]) return; seen[id] = 1;
          var on = it.getAttribute('aria-checked') === 'true', kk = it.parentNode.classList.contains('ta-kkrow') ? it.parentNode.querySelector('.ta-kk') : null, tt = kk ? kk.value.trim() : '';
          b.n++; day.n++; total++; if (on){ b.d++; day.d++; done++; }
          rows += '<button type="button" class="ta-item ta-rk" role="checkbox" aria-checked="' + on + '" data-rk="' + id + '"><span class="ta-cb">' + CHECK + '</span><span class="ta-lb">' + esc(it.textContent.trim()) +
            (kk ? '<span class="ta-rkt' + (tt ? '' : ' is-empty') + '">' + esc(tt || 'Judul belum diisi') + '</span>' : '') + '</span></button>';
        });
        if (rows) b.h += (gl ? '<p class="ta-rgl">' + esc(gl.textContent.trim()) + '</p>' : '') + rows;
      });
    });
    function sec(cls, key, title, c, body){ return '<details class="' + cls + '" data-k="' + key + '"' + (open[key] ? ' open' : '') + '><summary><span>' + esc(title) + '</span><b>' + c.d + '/' + c.n + '</b></summary><div class="ta-rbody">' + body + '</div></details>'; }
    box.innerHTML = '<h4><span>SEMUA TUGAS 12–20 DESEMBER</span><b>' + done + '/' + total + '</b></h4>' + Object.keys(days).sort(function(x, y){ return x - y; }).map(function(d){
      var day = days[d];
      return sec('ta-rd', 'd' + d, 'DAY ' + d + ' — ' + formatDayUpper(DAYDATE[d]) + ', ' + formatDateUpper(DAYDATE[d]), day,
        day.keys.map(function(k){ var b = day.by[k]; return sec('ta-rs', d + ':' + k, b.t, b, b.h); }).join(''));
    }).join('');
  }
  var rkT = 0;
  document.addEventListener('input', function(e){ if (e.target.classList && e.target.classList.contains('ta-kk')){ clearTimeout(rkT); rkT = setTimeout(rkFill, 250); } });
  document.addEventListener('click', function(e){
    var r = e.target.closest && e.target.closest('.ta-rk');
    if (r){ var src = root.querySelector('.ta-item[data-id="' + r.getAttribute('data-rk') + '"]'); if (src) src.click(); }
    if (e.target.closest && e.target.closest('.ta-item, .ta-rk')) setTimeout(rkFill, 200);
  });
  function kkFill(){
    if (!root) return;
    root.querySelectorAll('.ta-kk').forEach(function(el){
      if (el === document.activeElement) return;
      var id = el.getAttribute('data-kk'), l = kkLinked(id), v = l ? l.name : kkStored(id);
      if (el.value !== v) el.value = v;
    });
    rkFill();
  }
  document.addEventListener('change', function(e){ if (e.target.classList && e.target.classList.contains('ta-kk')){ kkSave(e.target); rkFill(); } });
  document.addEventListener('keydown', function(e){ if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('ta-kk')) e.target.blur(); });
  document.addEventListener('mcfa:cb', function(){ setTimeout(kkFill, 0); });
  function itemHtml(it){
    if (KKRE.test(it.id)){ var n = +it.id.slice(-1); return '<div class="ta-kkrow"><button type="button" class="ta-item" role="checkbox" aria-checked="false" data-id="' + it.id + '"><span class="ta-cb">' + CHECK + '</span><span class="ta-lb">BUAT KONTEN ' + n + '</span></button><input type="text" class="ta-kk" data-kk="' + it.id + '" maxlength="120" placeholder="Tulis judul konten…" aria-label="Judul konten ' + n + '"></div>'; }
    return '<button type="button" class="ta-item" role="checkbox" aria-checked="false" data-id="' + it.id + '"><span class="ta-cb">' + CHECK + '</span><span class="ta-lb">' + esc(it.name) + '</span></button>';
  }
  var nb = function(t){ return String(t).replace(/ /g, '\u00A0'); };
  function topOf(n){ while (PARENT[n.id]) n = NODE[PARENT[n.id]]; return n; }
  function groupOpen(d, gid, bare){               /* judul grup = BAGIAN + subkategori + label (hanya judul, BUKAN pekerjaan); bare = di dalam kartu BAGIAN (tanpa judul BAGIAN) */
    if (bare && gid === 's8.1.d') return '<div class="ta-grp" data-node="g:' + d + ':' + gid + '"><div class="ta-gl"><span class="ta-glt"><b>KONTEN M.C.F.A STUDIO</b></span>' + cnt('g:' + d + ':' + gid, 'ta-gc') + '</div><div class="ta-items">';
    if (DAYG[gid] || (bare && (WUG[gid] || SPG[gid]))) return '<div class="ta-grp" data-node="g:' + d + ':' + gid + '"><div class="ta-items">';   /* TAHAP 2: DAY 2 tanpa kelompok/BAGIAN */
    var G = GROUPS[gid], top = topOf(G.n), sub = [];
    if (G.n !== top) sub.push(G.n.no + ' ' + G.n.title);
    if (G.g.label) sub.push(G.g.label);
    if (gid === 's4.a') sub.push('Pemanasan Workout dan Running · Pemanasan Day 1');
    if (bare) return '<div class="ta-grp" data-node="g:' + d + ':' + gid + '">' + (sub.length ? '<div class="ta-gl"><span class="ta-glt"><b>' + esc(sub.join(' · ')) + '</b></span>' + cnt('g:' + d + ':' + gid, 'ta-gc') + '</div>' : '') + '<div class="ta-items">';
    return '<div class="ta-grp' + (gid === 's4.a' ? ' ta-warm' : '') + '" data-node="g:' + d + ':' + gid + '">' +
      '<div class="ta-gl"><span class="ta-glt"><b>BAGIAN ' + esc(top.no) + ' — ' + esc(top.title) + '</b>' + (sub.length ? '<small>' + esc(sub.join(' · ')) + '</small>' : '') + '</span>' + cnt('g:' + d + ':' + gid, 'ta-gc') + '</div>' +
      '<div class="ta-items">';
  }
  function warmHtml(d){                           /* hitungan PEMANASAN (terpisah dari Workout resmi) — penghitung, BUKAN tugas */
    if (d < WU_FIRST) return '';                  /* REVISI 10 DES: DAY 1–9 hanya 2 tugas, tanpa panel pemanasan; penghitung pemanasan tampil hanya di DAY 10 */
    var w = MCFA_DERIVED.warmupDayOf(mcfaParse(DAYDATE[d])), tot = MCFA_DERIVED.warmupTotalDays; if (!w) return '';
    var wk = nb(formatDateUpper(MCFA_CORE.workoutStart).replace(/ 2026$/, '')),
        note = w === tot ? 'Hari terakhir pemanasan. ' + wk + ': Workout dan Running DAY 1 resmi dimulai.' : 'Hitungan pemanasan terpisah dari Workout dan Running resmi (DAY 1 resmi: ' + wk + ').';
    return '<div class="ta-wu"><span class="ta-wun"><i>PEMANASAN</i><b>DAY ' + w + '<em>/' + tot + '</em></b></span><small>' + esc(note) + '</small></div>';
  }
  function todayIso(){ try{ return mcfaTodayIso(); }catch(e){ return ''; } }
  function wuFuture(d){ var t = todayIso(); return !!t && DAYDATE[d] > t; }   /* TAHAP 5: pemanasan tanggal mendatang belum bisa dicentang */
  function qKeyOf(it){ return it.sp ? 'sp' : it.wu ? 'wu' : topOf(NODE[it.nodeId]).id; }
  function bqHtml(d){                             /* TAHAP 3–4: kartu BAGIAN (nomor · nama · deskripsi · progres · dropdown) dalam urutan antrean; hanya bagian yang punya tugas pada hari ini */
    var by = {};
    DAYIDS[d].forEach(function(id){ if (ITEM[id].kon || ITEM[id].cd) return; var k = qKeyOf(ITEM[id]); (by[k] = by[k] || []).push(id); });
    return '<div class="ta-bqs-wrap">' + QUEUE.map(function(q){
      var m = qMeta(q), ids = by[q.k] || [], last = null, ck = 'q:' + d + ':' + q.k, h, hc = cardHist(d, q.k, false);   /* TAHAP 5: pemanasan/penyempurnaan tidak pernah 'riwayat'; REVISI 15 DES: kartu antrean = riwayat bila harinya sudah berlalu; BAGIAN 3 (bertanggal tetap) dihitung ulang oleh refreshBQ setelah tuntas */
      if (!ids.length) return '';
      h = (q.k === 'wu' ? warmHtml(d) : '') + '<section class="ta-bq" data-bq="' + q.k + '" data-bqd="' + d + '" data-node="' + ck + '" data-gate="' + (q.gate ? '1' : '0') + '" data-hist="' + (hc ? '1' : '0') + '" data-state="' + (hc ? 'hist' : 'locked') + '" data-act="0" aria-label="' + (m.no ? 'BAGIAN ' + esc(m.no) : esc(m.title)) + '">' +
        '<button type="button" class="ta-bqh" data-ta="bq" aria-expanded="false"><span class="ta-bqn"><span class="ta-bqi">' + ico(m.ico) + '</span>' + (m.no ? '<b>' + esc(m.no) + '</b>' : '') + '</span>' +
        '<span class="ta-bqt"><b>' + (m.no ? 'BAGIAN ' + esc(m.no) + ' — ' : '') + esc(m.title) + '</b>' + (m.focus ? '<small>' + esc(m.focus) + '</small>' : '') + '<small class="ta-bqw" data-bqw hidden></small><small class="ta-bqc" data-bqc hidden></small></span>' +
        '<span class="ta-bqr"><span class="ta-bqs" data-bqs></span>' + cnt(ck, 'ta-gc') + '<span class="ta-chev" aria-hidden="true"></span></span></button><div class="ta-bqb" hidden>';
      ids.forEach(function(id){
        var it = ITEM[id];
        if (it.g !== last){ if (last !== null) h += '</div></div>'; h += groupOpen(d, it.g, true); last = it.g; }
        h += itemHtml(it);
      });
      if (last !== null) h += '</div></div>';
      if (q.k === 's8' && !hc) h += '<p class="ta-bqnote">Pembuatan konten TIDAK ada di kartu ini: bertanggal tetap ' + nb(formatDateUpper(DAYDATE[2]).replace(/ 2026$/, '')) + ' – ' + nb(formatDateUpper(DAYDATE[DAYS])) + ' (DAY 2–' + DAYS + ') dan tidak ikut dihitung di progres BAGIAN ' + NODE.s8.no + '.</p>';
      return h + '</div></section>';
    }).join('') + '</div>';
  }
  function qDayBody(d){                           /* TAHAP 4: isi hari antrean — riwayat (lampau) / antrean aktif (berjalan) / kosong (mendatang). TAHAP 5: kartu BAGIAN 4 (pemanasan) selalu ada di tanggalnya, terpisah dari antrean */
    var Q = SCH.Q, ids = DAYIDS[d], qn = ids.filter(function(id){ return ITEM[id].q; }).length, h = '';
    if (d > Q && qn) h = '<div class="ta-qn"><b>TERBUKA ' + nb(formatDateUpper(DAYDATE[d])) + '</b><small>Tugas BAGIAN di bawah baru bisa dicentang pada tanggal ini.</small></div>';
    else if (d > Q) h = '<div class="ta-qn"><b>ANTREAN BAGIAN</b><small>Belum ada tugas BAGIAN untuk tanggal ini. Bagian yang belum selesai muncul di tanggal berjalan; bagian berikutnya terbuka setelah bagian sebelumnya tuntas. Pemanasan Workout dan Running di bawah terbuka pada tanggalnya.</small></div>';
    else {
      if (d < Q) h += '<div class="ta-hn"><b>RIWAYAT PENYELESAIAN</b><small>Tanggal ini sudah berlalu. Hanya tugas BAGIAN yang selesai pada tanggal ini yang tercatat; tugas yang belum selesai tetap di antrean dan muncul di tanggal berjalan.</small></div>';
      if (!qn) h += d < Q ? '<div class="ta-qn"><b>TIDAK ADA TUGAS BAGIAN TERCATAT</b><small>Tidak ada tugas BAGIAN yang diselesaikan pada tanggal ini.</small></div>'
        : '<div class="ta-qn"><b>ANTREAN SELESAI</b><small>Seluruh BAGIAN sudah tuntas pada tanggal sebelumnya. Tidak ada tugas tertunda.</small></div>';
    }
    return h + bqHtml(d);
  }
  function dayHtml(d){
    var date = DAYDATE[d], pd = MCFA_DERIVED.projectDayOf(mcfaParse(date)),
        h = '<section class="ta-day" data-day="' + d + '" aria-label="DAY ' + d + '" hidden>' +
      '<div class="ta-dh"><span class="ta-dht"><b>DAY ' + d + ' — ' + nb(formatDayUpper(date) + ', ' + formatDateUpper(date)) + '</b><small>PROJECT DAY ' + pd + '</small></span>' + cnt('d:' + d, 'ta-gc') + '</div>' + bar('d:' + d);
    if (d <= 7) return h + bqHtml(d) + '</section>';   /* 12–18 DES = BAGIAN 1–7, satu BAGIAN per hari */
    h += '<div class="ta-qn"><b>TIDAK ADA BAGIAN BARU</b><small>BAGIAN 1–7 dijadwalkan 12–18 Desember, satu BAGIAN per hari.</small></div>';
    return h + (d === DAYS ? '<div class="ta-rekap"></div>' : '') + '</section>';
  }
  function navHtml(){
    var h = '<div class="ta-dnav" role="tablist" aria-label="Pilih hari Tugas Awal">';
    for (var d = 1; d <= DAYS; d++){
      var dt = formatDateUpper(DAYDATE[d]).split(' ');
      h += '<button type="button" class="ta-dchip" role="tab" aria-selected="false" data-ta="day" data-day="' + d + '" data-node="d:' + d + '">' +
        '<small>DAY ' + d + '</small><b>' + (+dt[0]) + '</b><i>' + esc(dt[1].slice(0, 3)) + '</i>' + cnt('d:' + d, 'ta-dcc') + '</button>';
    }
    return h + '</div>';
  }
  /* ═══ BULAN PERTAMA (REVISI 12 DES — Bagian 5): komponen visual menggantikan panel teks evaluasi lama ═══
     Semua tanggal & hitungan DIBACA dari MCFA_CORE/MCFA_DERIVED (tidak ada tanggal ketikan): 21 NOV – 20 DES 2026 = 30 hari = EVALUASI 21 hari (21 NOV – 11 DES) + PERSIAPAN 9 hari (12 – 20 DES).
     Informasi saja: TIDAK ada checklist & TIDAK ada penyimpanan baru. Angka selesai/total pada chip dibaca dari data Tugas Awal (TOTAL/DONE) dan diperbarui oleh paintMonth() (hanya mengubah teks yang berbeda). */
  function sdate(iso){ return mcfaParse(iso).getDate() + ' ' + formatMonthUpper(iso).slice(0, 3); }   /* '21 NOV' */
  function monthInfo(){
    var C = MCFA_CORE, t = todayIso(), tot = mcfaDaysInclusive(C.projectStart, C.tugasAwalEnd), nE = mcfaDaysInclusive(C.projectStart, C.tugasAwalEvalEnd), nP = mcfaDaysInclusive(C.tugasAwalExecStart, C.tugasAwalExecEnd),
        n = t ? mcfaDaysBetween(mcfaParse(C.projectStart), mcfaParse(t)) + 1 : 0,
        ph = n < 1 ? 'before' : (t <= C.tugasAwalEvalEnd ? 'eval' : (t <= C.tugasAwalEnd ? 'prep' : 'done')),
        shown = Math.max(0, Math.min(tot, n)), pd = ph === 'prep' ? n - nE : (ph === 'done' ? nP : 0), ed = ph === 'eval' ? n : (ph === 'prep' || ph === 'done' ? nE : 0);
    return {today:t, total:tot, nE:nE, nP:nP, n:n, phase:ph, day:shown, evalDay:ed, prepDay:pd,
      evalSt:(ph === 'eval' ? 'active' : (ph === 'prep' || ph === 'done' ? 'done' : 'next')), prepSt:(ph === 'prep' ? 'active' : (ph === 'done' ? 'done' : 'next'))};
  }
  function moPillTxt(m){ return m.phase === 'before' ? 'MULAI ' + sdate(MCFA_CORE.projectStart) : 'HARI KE-' + m.day + ' / ' + m.total; }
  var MO_ST = {done:'SELESAI', active:'AKTIF', next:'MENDATANG'};
  function moStatusTxt(m){
    if (m.phase === 'before') return 'BELUM DIMULAI';
    if (m.phase === 'done') return 'BULAN PERTAMA SELESAI';
    return (m.phase === 'eval' ? 'EVALUASI · HARI ' + m.evalDay + '/' + m.nE : 'FASE PERSIAPAN · HARI ' + m.prepDay + '/' + m.nP);
  }
  var MO_C = 2 * Math.PI * 24;                      /* keliling cincin (r = 24) */
  function moRing(m){ var r = m.total ? m.day / m.total : 0; return (MO_C * (1 - r)).toFixed(1); }
  function moCnt(keys){ return '<b class="ta-mo-n" data-mo-cnt="' + keys + '">—</b>'; }
  function moChip(icon, label, sub, keys, cls){ return '<div class="ta-mo-chip ' + (cls || '') + '" data-mo-chip="' + keys + '"><span class="ta-mo-ct"><b><span class="ta-mo-cs">' + ico(icon) + '</span><span>' + label + '</span></b><small>' + sub + '</small></span>' + (keys ? moCnt(keys) : '<i class="ta-mo-info">INFO</i>') + '</div>'; }
  function monthHtml(){
    var C = MCFA_CORE, m = monthInfo(), age = mcfaAgeOn(mcfaParse(C.projectStart)), s0 = sdate(C.projectStart), e1 = sdate(C.tugasAwalEvalEnd), p0 = sdate(C.tugasAwalExecStart), e2 = sdate(C.tugasAwalEnd), yr = mcfaParse(C.tugasAwalEnd).getFullYear();
    return '<section class="ta-prep ta-mo" data-mo-phase="' + m.phase + '" aria-label="Bulan Pertama">' +
      /* 1 · HERO */
      '<div class="ta-mo-hero"><span class="ta-mo-ring" role="img" aria-label="Bulan Pertama hari ke-' + m.day + ' dari ' + m.total + '"><svg viewBox="0 0 56 56" aria-hidden="true"><circle class="ta-mo-rt" cx="28" cy="28" r="24"/><circle class="ta-mo-rf" cx="28" cy="28" r="24" data-mo-ring stroke-dasharray="' + MO_C.toFixed(1) + '" stroke-dashoffset="' + moRing(m) + '"/></svg><span class="ta-mo-rn"><b data-mo-day>' + m.day + '</b><small>/' + m.total + '</small></span></span>' +
      '<span class="ta-mo-ht"><b class="ta-mo-title"><span class="nw">BULAN PERTAMA</span> · <span class="nw">' + s0 + ' – ' + e2 + ' ' + yr + '</span> · <span class="nw">' + m.total + ' HARI</span></b>' +
      '<span class="ta-mo-chips"><span class="ta-mo-pill ta-mo-pg" data-mo-pg>' + moPillTxt(m) + '</span><span class="ta-mo-pill">' + age + ' TAHUN</span></span>' +
      '<small class="ta-mo-stat" data-mo-stat>' + esc(moStatusTxt(m)) + '</small></span></div>' +
      /* 2 · LINI MASA DUA SEGMEN */
      '<div class="ta-mo-tl" role="group" aria-label="Lini masa Bulan Pertama">' +
        '<div class="ta-mo-seg" data-mo-seg="eval" data-st="' + m.evalSt + '" style="flex-grow:' + m.nE + '"><span class="ta-mo-sh"><b>EVALUASI</b><i>' + m.nE + ' HARI</i></span><span class="ta-mo-bar" aria-hidden="true"><i data-mo-fill="eval" style="transform:scaleX(' + (m.nE ? m.evalDay / m.nE : 0) + ')"></i></span><span class="ta-mo-sd"><span>' + s0 + '</span><span>' + e1 + '</span></span><em data-mo-st="eval">' + MO_ST[m.evalSt] + '</em></div>' +
        '<div class="ta-mo-seg" data-mo-seg="prep" data-st="' + m.prepSt + '" style="flex-grow:' + m.nP + '"><span class="ta-mo-sh"><b>PERSIAPAN</b><i>' + m.nP + ' HARI</i></span><span class="ta-mo-bar" aria-hidden="true"><i data-mo-fill="prep" style="transform:scaleX(' + (m.nP ? m.prepDay / m.nP : 0) + ')"></i></span><span class="ta-mo-sd"><span>' + p0 + '</span><span>' + e2 + '</span></span><em data-mo-st="prep">' + MO_ST[m.prepSt] + '</em></div>' +
      '</div>' +
      '<div class="ta-mo-end"><span class="ta-mo-ei">' + ico('flag') + '</span><b>' + sdate(C.studioStart) + ' — M.C.F.A STUDIO DAY 1</b></div>' +
      /* 3 · FASE 1 — EVALUASI (informasi, bukan checklist) */
      '<div class="ta-mo-ph"><b>FASE 1 — EVALUASI MASA LALU &amp; BERUSAHA JADI BIBIT YANG BARU</b><small>' + s0 + ' – ' + e1 + ' · informasi, bukan checklist</small></div>' +
      '<div class="ta-mo-eval">' +
        '<div class="ta-mo-ec"><span class="ta-mo-ci">' + ico('tools') + '</span><b>PERBAIKI</b><small>Apa yang perlu diperbaiki.</small></div>' +
        '<div class="ta-mo-ec"><span class="ta-mo-ci">' + ico('book') + '</span><b>PELAJARI</b><small>Apa yang perlu dipelajari.</small></div>' +
        '<div class="ta-mo-ec"><span class="ta-mo-ci">' + ico('star') + '</span><b>SEMPURNAKAN</b><small>Apa yang perlu disempurnakan.</small></div>' +
      '</div>' +
      /* 4 · FASE 2 — PERSIAPAN (chip merujuk BAGIAN; angka dari data Tugas Awal) */
      '<div class="ta-mo-ph"><b>FASE 2 — FASE PERSIAPAN</b><small>' + p0 + ' – ' + e2 + ' · diri, identitas, kamar, studio</small></div>' +
      '<div class="ta-mo-grid">' +
        moChip('heart', 'PERSIAPAN DIRI', 'Pembaruan Diri', 'qa:s6') +
        moChip('home', 'PERSIAPAN KAMAR', 'Bereskan Kamar Sendiri', 'qa:s3') +
        moChip('tools', 'PERSIAPAN STUDIO', 'Pembersihan Studio', 'qa:s5') +
        moChip('target', 'EVALUASI', 'Informasi · tanpa tugas', '') +
            '' +
      '</div>' +
      /* 5 · DAN LAIN-LAIN — hanya pekerjaan yang sudah ada di proyek */
      '<div class="ta-mo-more"><div class="ta-mo-mh"><span class="ta-mo-ci">' + ico('clipboard') + '</span><b>DAN LAIN-LAIN</b></div><div class="ta-mo-ml">' +
        '<div class="ta-mo-mi"><span>Pemanasan Running &amp; Workout</span>' + moCnt('wu') + '</div>' +
        '<div class="ta-mo-mi"><span>Pedoman Kehidupan</span>' + moCnt('qa:s7') + '</div>' +
        '<div class="ta-mo-mi"><span>Identitas &amp; Branding</span>' + moCnt('qa:s8') + '</div>' +
        '<div class="ta-mo-mi"><span>Penyempurnaan</span>' + moCnt('sp') + '</div>' +
      '</div></div></section>';
  }
  function moSum(keys){ var d = 0, t = 0; keys.split('+').forEach(function(k){ d += DONE[k] || 0; t += TOTAL[k] || 0; }); return {d:d, t:t}; }
  function paintMonth(){                         /* perbarui angka chip + status tanggal Bulan Pertama; hanya ubah yang berbeda (tanpa render ulang) */
    if (!root || !root.getAttribute('data-ta-built')) return;
    var box = root.querySelector('.ta-mo'); if (!box) return;
    box.querySelectorAll('[data-mo-cnt]').forEach(function(el){
      var x = moSum(el.getAttribute('data-mo-cnt')), tx = x.t ? x.d + '/' + x.t : '—'; if (el.textContent !== tx) el.textContent = tx;
      var on = x.t > 0 && x.d === x.t, h = el.closest('.ta-mo-chip, .ta-mo-mi'); if (h && h.classList.contains('is-done') !== on) h.classList.toggle('is-done', on);
    });
    var m = monthInfo(), set = function(sel, v){ var e = box.querySelector(sel); if (e && e.textContent !== v) e.textContent = v; };
    if (box.getAttribute('data-mo-phase') !== m.phase) box.setAttribute('data-mo-phase', m.phase);
    set('[data-mo-day]', String(m.day)); set('[data-mo-pg]', moPillTxt(m));
    set('[data-mo-stat]', moStatusTxt(m));
    var rg = box.querySelector('[data-mo-ring]'), off = moRing(m); if (rg && rg.getAttribute('stroke-dashoffset') !== off) rg.setAttribute('stroke-dashoffset', off);
    [['eval', m.evalSt, m.evalDay, m.nE], ['prep', m.prepSt, m.prepDay, m.nP]].forEach(function(x){
      var sg = box.querySelector('[data-mo-seg="' + x[0] + '"]'); if (!sg) return;
      if (sg.getAttribute('data-st') !== x[1]) sg.setAttribute('data-st', x[1]);
      var st = sg.querySelector('[data-mo-st]'); if (st && st.textContent !== MO_ST[x[1]]) st.textContent = MO_ST[x[1]];
      var f = sg.querySelector('[data-mo-fill]'), v = 'scaleX(' + (x[3] ? x[2] / x[3] : 0) + ')'; if (f && f.style.transform !== v) f.style.transform = v;
    });
  }
  function build(){
    var p = MCFA_CORE.tugasAwalExecStart, e = MCFA_CORE.tugasAwalExecEnd || p, age = mcfaAgeOn(mcfaParse(MCFA_CORE.projectStart)),
        dShort = formatDateUpper(p).replace(/ 2026$/, ''), d = dShort + ' – ' + formatDateUpper(e),
        ev = formatDateUpper(MCFA_CORE.projectStart).replace(/ 2026$/, '') + ' – ' + formatDateUpper(MCFA_CORE.tugasAwalEvalEnd),
        phase = nb(ev) + ' = EVALUASI MASA LALU · ' + nb(d) + ' = FASE PERSIAPAN';
    applySched(computeSched(load(KEY, SET1)));      /* TAHAP 4: jadwal antrean dihitung dari data sebelum panel dibuat */
    var panels = ''; for (var i = 1; i <= DAYS; i++) panels += dayHtml(i);
    /* TAHAP 7: status program menurut tanggal Jakarta — AKTIF sampai 20 DES 2026, BERAKHIR mulai 21 DES 2026. Hanya label; centang, data, dan progres tidak disentuh. */
    var taSt = 'active'; try{ taSt = MCFA_DERIVED.tugasAwalState(mcfaParse(mcfaTodayIso())); }catch(e){}
    var stChip = taSt === 'ended' ? '<span class="ta-chip ta-st-ended" data-ta-status="ended">BERAKHIR</span>' : '<span class="ta-chip ta-st-live" data-ta-status="active">AKTIF</span>';
    root.setAttribute('data-ta-state', taSt);
    root.innerHTML =
      '<button type="button" class="ta-head" aria-expanded="false" aria-controls="ta-body" data-ta="card">' +
        '<span class="ta-ico">' + ico('flag') + '</span>' +
        '<span class="ta-htxt"><span class="ta-mono">PROGRAM AWAL · SATU KALI</span>' +
          '<span class="ta-title">TUGAS AWAL MC FATHUL ADZIM</span>' +
          '<span class="ta-meta"><span class="ta-chip">' + esc(nb(d)) + '</span><span class="ta-chip">DAY 1–' + DAYS + '</span><span class="ta-chip">' + age + ' TAHUN</span>' + stChip + '</span><span class="ta-phase">' + esc(phase) + '</span></span>' +
        '<span class="ta-arrow" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="ta-prog"><div class="ta-ptrack" role="progressbar" aria-label="Progres Tugas Awal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i data-bar="all"></i></div>' +
        '<div class="ta-ptxt"><span><b data-ta-done>0</b> selesai · <b data-ta-left>' + TOTAL.all + '</b> belum</span><span data-ta-pct>0%</span></div></div>' +
      '<div class="ta-body" id="ta-body" hidden><div class="ta-bin">' + monthHtml() +
        '<div class="ta-d30h ta-d29h"><span>' + nb(d) + ' — FASE PERSIAPAN</span>' + cnt('all', 'ta-gc') + '</div>' + navHtml() + panels + kcHtml() + '</div></div>';
    root.setAttribute('data-ta-built', '1');
    root.querySelectorAll('[data-cnt]').forEach(function(el){ (cntEls[el.getAttribute('data-cnt')] = cntEls[el.getAttribute('data-cnt')] || []).push(el); });
    root.querySelectorAll('.ta-item, .ta-kc').forEach(function(el){ itemEls[el.getAttribute('data-id')] = el; });
    root.querySelectorAll('.ta-kt').forEach(function(el){ titleEls[el.getAttribute('data-kid')] = el; });
    var today = mcfaTodayIso(), t = (today >= DAYDATE[1] && today <= DAYDATE[DAYS]) ? DAYDATE.indexOf(today) : (today < DAYDATE[1] ? 1 : DAYS);
    var tc = root.querySelector('.ta-dchip[data-day="' + (DAYDATE.indexOf(today) > 0 ? DAYDATE.indexOf(today) : 0) + '"]'); if (tc) tc.classList.add('is-today');
    selectDay(t, false);
  }
  var SELDAY = 0;
  function paintKonVis(){                        /* REVISI 12 DES: blok PEMBUATAN KONTEN menampilkan hanya akun yang bertanggal pada hari yang dilihat (DAY 2–9); DAY 1 tidak menampilkan konten */
    if (!root || !root.getAttribute('data-ta-built')) return;
    var kon = root.querySelector('.ta-kon'); if (!kon) return;
    var any = false;
    var cur = 2, td = todayIso(); for (var d = 3; d <= DAYS; d++) if (DAYDATE[d] <= td) cur = d;   /* yang tertunda tampil di hari berjalan */
    root.querySelectorAll('[data-kacc]').forEach(function(el){ var on = SELDAY === cur; if (el.hidden === on) el.hidden = !on; if (on) any = true; });
    if (kon.hidden === any) kon.hidden = !any;
    var ht = kon.querySelector('[data-khd]'); if (ht && SELDAY > 1){ var tx = 'DAY ' + SELDAY + ' · ' + nb(formatDateUpper(DAYDATE[SELDAY])); if (ht.textContent !== tx) ht.textContent = tx; }
  }
  function selectDay(n, scroll){                 /* tampilkan satu hari; semua hari tetap ada di layar (tersembunyi) agar status selalu sinkron */
    n = Math.max(1, Math.min(DAYS, n | 0)); SELDAY = n; paintKonVis();
    root.querySelectorAll('.ta-day').forEach(function(pn){ pn.hidden = (+pn.getAttribute('data-day') !== n); });
    root.querySelectorAll('.ta-dchip').forEach(function(c){
      var on = (+c.getAttribute('data-day') === n); c.classList.toggle('is-sel', on); c.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on && scroll !== false){ var rail = c.parentNode; rail.scrollLeft = Math.max(0, c.offsetLeft - rail.clientWidth / 2 + c.offsetWidth / 2); }
    });
  }

  function indexDom(){                           /* indeks ulang elemen setelah panel antrean dibuat ulang */
    cntEls = {}; barEls = {}; itemEls = {};
    root.querySelectorAll('[data-cnt]').forEach(function(el){ (cntEls[el.getAttribute('data-cnt')] = cntEls[el.getAttribute('data-cnt')] || []).push(el); });
    root.querySelectorAll('.ta-item, .ta-kc').forEach(function(el){ itemEls[el.getAttribute('data-id')] = el; });
  }
  function renderQueueDays(){                    /* TAHAP 4: buat ulang panel DAY 4–10 (hanya bila jadwal berubah); dropdown yang terbuka dipertahankan */
    var known = {};
    root.querySelectorAll('.ta-bq').forEach(function(e){ var hd = e.querySelector('.ta-bqh'); known[e.getAttribute('data-bqd') + ':' + e.getAttribute('data-bq')] = {open:!!hd && hd.getAttribute('aria-expanded') === 'true', act:e.getAttribute('data-act')}; });
    for (var d = QSTART; d <= DAYS; d++){
      var pn = root.querySelector('.ta-day[data-day="' + d + '"]'); if (!pn) continue;
      var hid = pn.hidden, tmp = document.createElement('div'); tmp.innerHTML = dayHtml(d);
      var nn = tmp.firstChild; nn.hidden = hid; pn.parentNode.replaceChild(nn, pn);
      nn.querySelectorAll('.ta-bq').forEach(function(e){
        var kn = known[e.getAttribute('data-bqd') + ':' + e.getAttribute('data-bq')];
        if (kn){ setBq(e, kn.open); e.setAttribute('data-act', kn.act); e.__init = true; }
      });
    }
    indexDom();
  }
  function recount(st){                          /* hitung ulang SEMUA status & hitungan dari data tersimpan (setelah panel dibuat ulang) */
    Object.keys(DONE).forEach(function(k){ DONE[k] = 0; }); CHK = {};
    ORDER.forEach(function(id){
      var on = !!st.items[id], el = itemEls[id];
      if (el && (el.getAttribute('aria-checked') === 'true') !== on) el.setAttribute('aria-checked', on ? 'true' : 'false');
      if (on){ CHK[id] = true; (ANC[id] || []).forEach(function(k){ DONE[k] = (DONE[k] || 0) + 1; }); }
    });
  }

  /* ── pembaruan terarah (tanpa render ulang) ── */
  var barEls = {};
  function barOf(key){ return barEls[key] || (barEls[key] = Array.prototype.slice.call(root.querySelectorAll('[data-bar="' + key + '"]'))); }
  function paintKey(key){
    var d = DONE[key], t = TOTAL[key], txt = t ? d + '/' + t : '—';
    (cntEls[key] || []).forEach(function(el){ if (el.textContent !== txt) el.textContent = txt; });
    var r = t ? d / t : 0;
    barOf(key).forEach(function(el){ el.style.transform = 'scaleX(' + r + ')'; });
    var holder = root.querySelector('[data-node="' + key + '"]'); if (holder) holder.classList.toggle('is-done', t > 0 && d === t);
  }
  function paintOverall(){
    var d = DONE.all, t = TOTAL.all, pct = t ? d / t * 100 : 0;
    var set = function(sel, v){ var e = root.querySelector(sel); if (e && e.textContent !== v) e.textContent = v; };
    set('[data-ta-done]', String(d)); set('[data-ta-left]', String(t - d));
    set('[data-ta-pct]', pct.toLocaleString('id-ID', {maximumFractionDigits:1}) + '%');
    var pt = root.querySelector('.ta-ptrack'); if (pt) pt.setAttribute('aria-valuenow', String(Math.round(pct)));
    root.classList.toggle('is-done', t > 0 && d === t);
    paintMonth();                                /* chip Bulan Pertama membaca hitungan yang sama */
  }
  function setDom(id, on){                       /* ubah satu item di layar; hasil: apakah memang berubah */
    var el = itemEls[id]; if (!el) return false;
    var was = el.getAttribute('aria-checked') === 'true'; if (was === on) return false;
    el.setAttribute('aria-checked', on ? 'true' : 'false'); CHK[id] = !!on;
    ANC[id].forEach(function(k){ DONE[k] += on ? 1 : -1; });
    return true;
  }
  function paintAfter(id){ ANC[id].forEach(function(k){ if (PSET[k]) paintKey(k); }); paintOverall(); refreshBQ(); }
  function setBq(el, open){ var hd = el.querySelector('.ta-bqh'), bd = el.querySelector('.ta-bqb'); if (!hd || !bd) return; hd.setAttribute('aria-expanded', open ? 'true' : 'false'); bd.hidden = !open; }
  function refreshBQ(){                          /* status kartu BAGIAN (terkunci/aktif/selesai/riwayat) + penguncian centang baru; DITURUNKAN dari centang. Kartu riwayat (hari lampau) hanya dibaca. */
    if (!root || !root.getAttribute('data-ta-built')) return;
    var map = {}; bqState().forEach(function(x){ map[x.k] = x; });
    root.querySelectorAll('.ta-bq').forEach(function(el){
      var k = el.getAttribute('data-bq'), x = map[k]; if (!x) return;
      var d = +el.getAttribute('data-bqd'), hist = cardHist(d, k, x.complete), act = !hist && x.active, was = el.getAttribute('data-act') === '1', fut = wuFuture(d),
          state = hist ? 'hist' : (!x.gate ? 'warm' : (x.complete ? 'done' : (x.locked ? 'locked' : 'active')));
      el.setAttribute('data-state', state); el.setAttribute('data-act', act ? '1' : '0'); if (el.getAttribute('data-hist') !== (hist ? '1' : '0')) el.setAttribute('data-hist', hist ? '1' : '0');
      if (!el.__init){ setBq(el, false); el.__init = true; }
      var chip = el.querySelector('[data-bqs]'), why = el.querySelector('[data-bqw]'), car = el.querySelector('[data-bqc]'),
          ct = state === 'locked' ? 'TERKUNCI' : (state === 'done' ? 'SELESAI' : (state === 'active' ? 'AKTIF' : (state === 'hist' ? 'RIWAYAT' : 'PEMANASAN')));
      if (chip.getAttribute('data-v') !== ct){ chip.setAttribute('data-v', ct); chip.innerHTML = (state === 'locked' ? LOCK_SVG : '') + ct; }
      var wt = state === 'locked' ? 'Selesaikan BAGIAN ' + x.wait + ' dahulu.' : (state === 'warm' ? (fut ? 'Terbuka pada ' + nb(formatDateUpper(DAYDATE[d])) + '. Tidak menghalangi bagian lain.' : (todayIso() > DAYDATE[d] ? 'Hitungan kalender — tidak dibawa ke tanggal lain. Tidak menghalangi bagian lain.' : 'Tidak menghalangi bagian lain.')) : '');
      if (why.textContent !== wt) why.textContent = wt; why.hidden = !wt;
      if (car){                                  /* sisa dari hari sebelumnya: berapa tugas BAGIAN ini sudah selesai di hari lampau */
        var prev = (DONE['qa:' + k] || 0) - (DONE['q:' + d + ':' + k] || 0), tot = TOTAL['qa:' + k] || 0, ctx = (!hist && prev > 0) ? 'Lanjutan: ' + prev + ' dari ' + tot + ' tugas sudah selesai pada hari sebelumnya.' : '';
        if (car.textContent !== ctx) car.textContent = ctx; car.hidden = !ctx;
      }
      el.querySelectorAll('.ta-item').forEach(function(i){
        var off = hist || (fut && i.getAttribute('aria-checked') !== 'true') || (x.locked && i.getAttribute('aria-checked') !== 'true');
        if ((i.getAttribute('aria-disabled') === 'true') !== off) i.setAttribute('aria-disabled', off ? 'true' : 'false');
        i.classList.toggle('ta-hist', hist);
      });
    });
    var b7 = map.s8, kon = root.querySelector('.ta-kon'); if (kon && b7){ kon.classList.toggle('ta-b7l', !!b7.locked); kon.setAttribute('data-b7wait', b7.locked ? b7.wait : ''); }
  }
  function pop(id){
    var cb = itemEls[id] && itemEls[id].firstChild; if (!cb) return;
    cb.classList.remove('ta-pop'); void cb.offsetWidth; cb.classList.add('ta-pop');
    setTimeout(function(){ cb.classList.remove('ta-pop'); }, 260);
  }
  function notify(msg){ try{ if (typeof showNotif === 'function') showNotif(msg); }catch(e){} }
  function histLocked(d){ return dayPast(d) && DAYIDS[d].every(function(id){ return !!CHK[id]; }); }
  function day1Locked(){ return histLocked(1); }
  function paintHist(){                          /* DAY 1–7 berstatus riwayat: catatan + centang dikunci (hanya bila memang sudah selesai semua) */
    if (!root || !root.getAttribute('data-ta-built')) return;
    for (var d = 1; d <= HIST_LAST; d++){
      var on = histLocked(d), pn = root.querySelector('.ta-day[data-day="' + d + '"]'); if (!pn) continue;
      pn.classList.toggle('is-hist', on);
      var hn = pn.querySelector('[data-ta-hist]'); if (hn && hn.hidden === on) hn.hidden = !on;
      DAYIDS[d].forEach(function(id){ var el = itemEls[id]; if (!el) return; el.classList.toggle('ta-hist', on); el.setAttribute('aria-disabled', on ? 'true' : 'false'); });
    }
  }

  /* sinkron penuh dari penyimpanan (awal, lintas-tab, setelah impor/pemulihan): hanya item yang berbeda yang disentuh */
  function sync(){
    setTimeout(kkFill, 0);
    if (!root || !root.getAttribute('data-ta-built')) return;
    reconcileKon(); var st = load(KEY, SET1), ch = false;
    if (histIds().some(function(id){ return !st.items[id]; })){   /* REVISI 8 DES: DAY 1–7 sudah berlalu → otomatis selesai */
      if (markHistDone()) st = load(KEY, SET1); else if (!sync.d1warn){ sync.d1warn = true; notify('Gagal mencatat DAY 1–9 sebagai selesai. Muat ulang aplikasi lalu coba lagi.'); }
    }
    S = st;
    var sch = computeSched(st), moved = sch.sig !== SCH.sig;
    if (moved){ applySched(sch); renderQueueDays(); recount(st); ch = true; }      /* TAHAP 4: tanggal berganti / ada tugas berpindah hari → panel antrean dibuat ulang */
    ORDER.forEach(function(id){ if (setDom(id, !!st.items[id])) ch = true; });
    if (ch || !sync.done){ PAINT.forEach(paintKey); paintOverall(); }
    paintHist(); refreshBQ(); refreshKon(false); paintMonth(); sync.done = true;
  }

  /* ── satu-satunya penangan klik (terdelegasi, didaftarkan sekali) ── */
  var busy = {};
  function onItem(btn){
    var id = btn.getAttribute('data-id'); if (!id || busy[id]) return;
    var kit = ITEM[id]; if (kit && !kit.kon && DAYOF[id] >= 1 && DAYOF[id] <= HIST_LAST && CHK[id] && dayPast(DAYOF[id])){ notify('DAY ' + DAYOF[id] + ' sudah berlalu — hanya riwayat penyelesaian, tidak perlu dikerjakan ulang.'); return; }
    if (kit && kit.q && CHK[id] && cardHist(DAYOF[id], qKeyOf(kit), (bqOf(qKeyOf(kit)) || {}).complete)){ notify('Tanggal ini sudah berlalu — hanya riwayat penyelesaian, tidak perlu dikerjakan ulang.'); return; }
    if (kit && kit.q && !CHK[id]){ var sd = FIXED_Q[qKeyOf(kit)] || qFrom(qKeyOf(kit)); if (todayIso() < DAYDATE[sd]){ notify('Tugas ini baru dimulai ' + formatDateUpper(DAYDATE[sd]) + '.'); return; } }
    if (kit && kit.q && !CHK[id]){ var bk = bqOf(qKeyOf(kit)); if (bk && bk.locked){ notify('BAGIAN ' + bk.no + ' masih terkunci. Selesaikan BAGIAN ' + bk.wait + ' dahulu.'); return; } }
    if (kit && kit.wu && !CHK[id] && wuFuture(kit.wu)){ notify((kit.sp ? 'Tugas PENYEMPURNAAN DAY ' : 'Pemanasan DAY ') + kit.wu + ' baru terbuka pada ' + formatDateUpper(DAYDATE[kit.wu]) + '.'); return; }
    if (kit && kit.cd && !CHK[id]){ if (todayIso() < DAYDATE[kit.fd]){ notify('Konten M.C.F.A STUDIO baru terbuka pada ' + nb(formatDateUpper(DAYDATE[kit.fd])) + '.'); return; } var bsd = bqOf('s8'); if (bsd && bsd.locked){ notify('BAGIAN ' + bsd.no + ' masih terkunci. Selesaikan BAGIAN ' + bsd.wait + ' dahulu.'); return; } }
    if (kit && kit.kon && !CHK[id] && acFuture(kit.kon)){ notify('Konten ' + CONT[kit.kon].name + ' baru terbuka pada ' + acDateTxt(kit.kon) + '.'); return; }
    if (kit && kit.kon && !CHK[id]){ var b7 = bqOf('s8'); if (b7 && b7.locked){ notify('BAGIAN ' + b7.no + ' masih terkunci. Selesaikan BAGIAN ' + b7.wait + ' dahulu.'); return; } }
    if (kit && kit.kon && !CHK[id]){ var kx = lockInfo().map[kit.kon]; if (!kx.open[id]){ notify(kx.why || 'Konten ini masih terkunci sampai siklus sebelumnya selesai.'); return; } }
    if (KKRE.test(id) && btn.getAttribute('aria-checked') !== 'true'){
      var inp = btn.parentNode.querySelector('.ta-kk'), tt = clean(inp.value);
      if (!tt){ notify('Tulis judul kontennya dulu.'); inp.focus(); return; }
      kkSave(inp); if (!kkPush(id, tt)) return;
    }
    busy[id] = true;
    try{
      var want = btn.getAttribute('aria-checked') !== 'true';
      if (!writeItem(id, want)){ notify('Gagal menyimpan Tugas Awal. Coba lagi.'); return; }   /* layar TIDAK diubah → status lama tetap */
      if (setDom(id, want)){ paintAfter(id); if (want){ pop(id); try{ if (navigator.vibrate) navigator.vibrate(8); }catch(e){} } refreshKon(true); }
    } finally { busy[id] = false; }
  }
  function onClick(e){
    var t = e.target.closest ? e.target.closest('[data-id].ta-item, [data-id].ta-kc, [data-ta]') : null; if (!t || !root.contains(t)) return;
    if (t.classList.contains('ta-item') || t.classList.contains('ta-kc')) { onItem(t); return; }
    var k = t.getAttribute('data-ta');
    if (k === 'card'){
      var open = t.getAttribute('aria-expanded') !== 'true';
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
      var body = root.querySelector('#ta-body'); if (body) body.hidden = !open;
      root.classList.toggle('open', open);
    } else if (k === 'day') selectDay(+t.getAttribute('data-day'));
    else if (k === 'bq'){ var bqe = t.closest('.ta-bq'); if (bqe) setBq(bqe, t.getAttribute('aria-expanded') !== 'true'); }
    else if (k === 'kon'){ var kb = root.querySelector('.ta-kbody'), kop = t.getAttribute('aria-expanded') !== 'true'; t.setAttribute('aria-expanded', kop ? 'true' : 'false'); if (kb) kb.hidden = !kop; }
    else if (k === 'kacc'){ var kp = t.getAttribute('data-pid'); if (lockInfo().map[kp].locked) return; KOPEN[kp] = t.getAttribute('aria-expanded') !== 'true'; applyOpen(kp); }
    else if (k === 'kadd') addExtra(t.getAttribute('data-pid'));
    else if (k === 'kdel') delExtra(t.getAttribute('data-kid'));
  }

  /* ── BAGIAN 7 — PEMBUATAN KONTEN: tampilan, judul, tambah konten, penguncian ── */
  var titleEls = {}, KOPEN = {}, PREVST = {}, TT = {};
  var LOCK_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true" class="ta-lk"><rect x="3" y="7" width="10" height="7" rx="1.6"/><path d="M5.2 7V5.2a2.8 2.8 0 015.6 0V7"/></svg>';
  function slotNo(pid, id){ return CONT[pid].ids.indexOf(id) + 1; }
  function rowHtml(pid, id){
    var it = ITEM[id], n = slotNo(pid, id), extra = it.kind !== 'slot', note = (!extra && SLOT_NOTE[n - 1]) ? ' — ' + SLOT_NOTE[n - 1] : '',
        del = it.kind === 'extra';
    return '<div class="ta-kr" data-kr="' + id + '"><button type="button" class="ta-kc" role="checkbox" aria-checked="' + (CHK[id] ? 'true' : 'false') + '" data-id="' + id + '" aria-label="Selesai: KONTEN ' + n + '"><span class="ta-cb">' + CHECK + '</span></button>' +
      '<label class="ta-kf"><span class="ta-kl">KONTEN ' + n + (extra ? ' <em class="ta-ktag">TAMBAHAN</em>' : '') + (note ? '<em>' + esc(note) + '</em>' : '') + ' <em class="ta-klink" data-klink hidden></em></span>' +
      '<input class="ta-kt" type="text" maxlength="140" data-kid="' + id + '" autocomplete="off" enterkeyhint="done" placeholder="Tulis judul konten ' + n + '…" value="' + esc(titleOf(pid, id)) + '"></label>' +
      (del ? '<button type="button" class="ta-kdel" data-ta="kdel" data-kid="' + id + '" aria-label="Batalkan konten tambahan kosong" hidden>×</button>' : '') + '</div>';
  }
  function accHtml(a, i){
    var pid = a[0], h = '<div class="ta-ka" data-kacc="' + pid + '" data-node="kc:' + pid + '" data-state="locked">' +
      '<button type="button" class="ta-kah" data-ta="kacc" data-pid="' + pid + '" aria-expanded="false"><span class="ta-kno">' + pad(i + 1) + '</span>' +
      '<span class="ta-kst"><b>' + esc(a[1]) + '</b><small data-kcnt></small><small class="ta-kwhy" data-kwhy hidden></small></span>' +
      '<span class="ta-kchip" data-kchip></span>' + cnt('kc:' + pid, 'ta-kcc') + '<span class="ta-chev" aria-hidden="true"></span></button>' +
      '<div class="ta-kab" hidden><div class="ta-krows">';
    CONT[pid].ids.forEach(function(id){ h += rowHtml(pid, id); });
    return h + '</div><button type="button" class="ta-kadd" data-ta="kadd" data-pid="' + pid + '"><b>＋</b> TAMBAH KONTEN (+)</button><small class="ta-kaddn" data-kaddn></small></div></div>';
  }
  function kcHtml(){ return ''; }
  function applyOpen(pid){
    var el = root.querySelector('[data-kacc="' + pid + '"]'); if (!el) return;
    var st = el.getAttribute('data-state'), open = st === 'locked' ? false : KOPEN[pid] === true;
    var hd = el.querySelector('.ta-kah'), bd = el.querySelector('.ta-kab'); hd.setAttribute('aria-expanded', open ? 'true' : 'false'); bd.hidden = !open;
  }
  function refreshKon(announce){
    if (!root || !root.getAttribute('data-ta-built')) return;
    var L = lockInfo(), notes = [];
    L.list.forEach(function(s){
      var el = root.querySelector('[data-kacc="' + s.pid + '"]'); if (!el) return;
      var st = s.locked ? 'locked' : (s.complete ? 'done' : 'active'), was = PREVST[s.pid];
      if (was && was !== st){ if (st === 'active' && was === 'locked'){ notes.push(s.name + ' terbuka'); } else if (st === 'locked') notes.push(s.name + ' kembali terkunci'); }
      PREVST[s.pid] = st; el.setAttribute('data-state', st);
      el.querySelector('[data-kchip]').innerHTML = st === 'locked' ? LOCK_SVG + 'TERKUNCI' : (st === 'done' ? '✓ SELESAI' : (s.wait ? 'MENUNGGU' : 'AKTIF'));
      el.querySelector('[data-kcnt]').textContent = s.done + ' selesai · ' + (s.total - s.done) + ' belum';
      var why = el.querySelector('[data-kwhy]'); why.hidden = !s.why || s.complete; why.textContent = s.why;
      el.querySelectorAll('.ta-kc').forEach(function(b){ b.disabled = !CHK[b.getAttribute('data-id')] && !s.open[b.getAttribute('data-id')]; });
      el.querySelectorAll('.ta-kt').forEach(function(inp){ inp.disabled = s.locked; });
      el.querySelectorAll('.ta-kdel').forEach(function(b){ var id = b.getAttribute('data-kid'), inp = titleEls[id]; b.hidden = !!(CHK[id] || (inp && inp.value.trim()) || s.locked); });
      CONT[s.pid].ids.forEach(function(id){ var b = el.querySelector('[data-kr="' + id + '"] [data-klink]'); if (!b) return; var inf = CBINFO[id], dup = CBDUP[id],
          t = dup ? 'JUDUL SAMA — TIDAK DITAUTKAN' : (inf ? (inf.pub ? 'TERBIT' : (inf.ready ? 'SIAP UPLOAD' : 'DI CONTENT BOOK')) : '');
        b.hidden = !t; b.textContent = t; b.setAttribute('data-s', dup ? 'dup' : (inf ? (inf.pub ? 'pub' : (inf.ready ? 'ready' : 'cb')) : '')); });
      var add = el.querySelector('.ta-kadd'), nn = el.querySelector('[data-kaddn]'), nx = CONT[s.pid].ids.filter(function(i){ return ITEM[i].kind === 'extra'; }).length >= MAXX;
      add.disabled = !s.canAdd || nx; nn.textContent = nx ? 'Batas ' + MAXX + ' konten tambahan tercapai.' : (s.canAdd ? '' : 'Tambah konten setelah latar belakang akun ini siap.');
      applyOpen(s.pid);
    });
    paintKonVis();
    var info = root.querySelector('[data-kinfo]');
    if (info) info.textContent = L.pending ? 'PEMBUATAN KONTEN mulai ' + kStartTxt() + '.' : 'Semua akun dikerjakan bersama. Yang belum selesai terbawa ke hari berikutnya.';
    if (announce) notes.forEach(function(m){ notify(m); });
  }
  function renumber(pid){
    var el = root.querySelector('[data-kacc="' + pid + '"]'); if (!el) return;
    CONT[pid].ids.forEach(function(id, i){ var r = el.querySelector('[data-kr="' + id + '"]'); if (!r) return;
      var lb = r.querySelector('.ta-kl'); if (lb){ var m = lb.firstChild; if (m && m.nodeType === 3) m.nodeValue = 'KONTEN ' + (i + 1) + ' '; }
      var inp = r.querySelector('.ta-kt'); if (inp) inp.placeholder = 'Tulis judul konten ' + (i + 1) + '…'; });
  }
  function kWrite(mut){                          /* baca-ulang → ubah → simpan → verifikasi; true hanya bila terbukti tersimpan */
    var raw = rd(KEYK), o = raw === null ? {v:KSCHEMA, acc:{}} : parseK(raw);
    if (!o){ if (!quarantineRaw(raw, 'Tugas Awal konten: JSON/bentuk tidak valid sebelum ditimpa', KEYK)) return false; o = {v:KSCHEMA, acc:{}}; }
    mut(o); o.v = KSCHEMA; o.upd = new Date().toISOString();
    var str; try{ str = JSON.stringify(o); localStorage.setItem(KEYK, str); }catch(e){ return false; }
    if (rd(KEYK) !== str) return false; KS = o; return true;
  }
  function emitKon(){ try{ document.dispatchEvent(new CustomEvent('mcfa:ta-konten')); }catch(e){} }
  function saveTitle(id){
    clearTimeout(TT[id]); delete TT[id];
    var it = ITEM[id], inp = titleEls[id]; if (!it || !inp || inp.disabled) return true;
    var v = inp.value.replace(/\s+/g, ' ').trim(), pid = it.kon; if (v === titleOf(pid, id) && (KS.acc[pid] && KS.acc[pid].titles && typeof KS.acc[pid].titles[id] === 'string' || !DEFT[id] && !v)) return true;
    var ok = kWrite(function(o){ var ka = kAcc(o, pid); ka.titles[id] = v; });
    inp.classList.toggle('is-err', !ok); if (!ok){ notify('Gagal menyimpan judul. Coba lagi.'); return false; }
    inp.classList.add('is-ok'); setTimeout(function(){ inp.classList.remove('is-ok'); }, 700); refreshKon(false); emitKon(); cbSchedule(); return true;
  }
  function flushTitles(){ Object.keys(TT).forEach(saveTitle); }
  function addExtra(pid){
    var L = lockInfo(), s = L.map[pid]; if (s && s.future){ notify('Konten ' + s.name + ' baru terbuka pada ' + acDateTxt(pid) + '.'); return; }
    if (!s || !s.canAdd){ notify('Tambah konten setelah latar belakang akun ini siap.'); return; }
    if (CONT[pid].ids.filter(function(i){ return ITEM[i].kind === 'extra'; }).length >= MAXX){ notify('Batas konten tambahan tercapai.'); return; }
    flushTitles(); var nid = null;
    var ok = kWrite(function(o){ var a = kAcc(o, pid), n = a.seq; a.extras.forEach(function(e){ var m = /\.x(\d+)$/.exec((e && e.id) || ''); if (m) n = Math.max(n, +m[1]); }); n++; a.seq = n; nid = extraId(pid, n); a.extras.push({id:nid}); });
    if (!ok){ notify('Gagal menambah konten. Coba lagi.'); return; }
    regContent(pid, nid, 'extra'); CONT[pid].ids.push(nid); PAINT = Object.keys(PSET);
    var el = root.querySelector('[data-kacc="' + pid + '"]'), rows = el.querySelector('.ta-krows'); rows.insertAdjacentHTML('beforeend', rowHtml(pid, nid));
    var row = rows.lastChild; itemEls[nid] = row.querySelector('.ta-kc'); titleEls[nid] = row.querySelector('.ta-kt'); KOPEN[pid] = true;
    ANC[nid].forEach(function(k){ if (PSET[k]) paintKey(k); }); paintOverall(); refreshKon(true); emitKon();
    try{ titleEls[nid].focus(); }catch(e){}
  }
  function delExtra(id){                         /* hanya konten tambahan KOSONG & belum selesai (membatalkan salah tekan) */
    var it = ITEM[id]; if (!it || it.kind !== 'extra') return; var inp = titleEls[id], pid = it.kon;
    if (CHK[id] || (inp && inp.value.trim()) || lockInfo().map[pid].locked) return;
    clearTimeout(TT[id]); delete TT[id];
    var ok = kWrite(function(o){ var a = kAcc(o, pid); a.extras = a.extras.filter(function(e){ return !(e && e.id === id); }); delete a.titles[id]; });
    if (!ok){ notify('Gagal membatalkan konten. Coba lagi.'); return; }
    var keys = (ANC[id] || []).slice(), row = root.querySelector('[data-kr="' + id + '"]'); unregContent(id); CONT[pid].ids.splice(CONT[pid].ids.indexOf(id), 1); delete titleEls[id];
    if (row && row.parentNode) row.parentNode.removeChild(row); renumber(pid);
    keys.forEach(function(k){ if (PSET[k]) paintKey(k); }); paintOverall(); refreshKon(true); emitKon();
  }
  function reconcileKon(){                       /* sinkron lintas-tab: konten tambahan & judul dari penyimpanan */
    if (!root || !root.getAttribute('data-ta-built')) return;
    KS = kRead(); var changed = false;
    ACC.forEach(function(a){
      var pid = a[0], ka = kAcc(KS, pid), want = {}, el = root.querySelector('[data-kacc="' + pid + '"]'); if (!el) return;
      ka.extras.forEach(function(e){ var id = e && typeof e.id === 'string' ? e.id : ''; if (new RegExp('^s8\\.2\\.' + pid + '\\.x\\d+$').test(id)) want[id] = 1; });
      CONT[pid].ids.slice().forEach(function(id){ if (ITEM[id].kind === 'extra' && !want[id] && !CHK[id]){ var row = el.querySelector('[data-kr="' + id + '"]'); unregContent(id); CONT[pid].ids.splice(CONT[pid].ids.indexOf(id), 1); delete titleEls[id]; if (row) row.parentNode.removeChild(row); changed = true; } });
      Object.keys(want).forEach(function(id){ if (ITEM[id]) return; regContent(pid, id, 'extra'); CONT[pid].ids.push(id); PAINT = Object.keys(PSET);
        var rows = el.querySelector('.ta-krows'); rows.insertAdjacentHTML('beforeend', rowHtml(pid, id)); var row = rows.lastChild; itemEls[id] = row.querySelector('.ta-kc'); titleEls[id] = row.querySelector('.ta-kt'); changed = true; });
      renumber(pid);
      CONT[pid].ids.forEach(function(id){ var inp = titleEls[id]; if (inp && document.activeElement !== inp && !TT[id]){ var v = titleOf(pid, id); if (inp.value !== v) inp.value = v; } });
    });
    if (changed){ PAINT.forEach(paintKey); paintOverall(); }
  }
  function onInput(e){ var t = e.target; if (!t || !t.classList || !t.classList.contains('ta-kt')) return; var id = t.getAttribute('data-kid'); clearTimeout(TT[id]); TT[id] = setTimeout(function(){ saveTitle(id); }, 600); }
  function onFocusOut(e){ var t = e.target; if (!t || !t.classList || !t.classList.contains('ta-kt')) return; var id = t.getAttribute('data-kid'); if (saveTitle(id)){ var v = t.value.replace(/\s+/g, ' ').trim(); if (t.value !== v) t.value = v; } }
  function onKey(e){ var t = e.target; if (e.key === 'Enter' && t && t.classList && t.classList.contains('ta-kt')){ e.preventDefault(); t.blur(); } }

  /* ── validasi jumlah, ID, dan JADWAL (REVISI 15 DES 2026) ── */
  function selfCheck(){
    var bad = [], seen = {}, seenD = {}, d, n, stv = (S && S.items) || {}, Q = SCH.Q, sum = 0;
    var isX = function(it){ return it.kind === 'extra' || it.kind === 'legacy'; };
    ORDER.forEach(function(id){ if (seen[id]) bad.push('ID ganda: ' + id); seen[id] = 1; });
    var nX = ITEMS.filter(isX).length, XK = {};
    ITEMS.forEach(function(it){ if (isX(it)) (ANC[it.id] || []).forEach(function(k){ XK[k] = (XK[k] || 0) + 1; }); });
    if (ORDER.length - nX !== EXPECT_TOTAL) bad.push('total ' + (ORDER.length - nX) + ' ≠ ' + EXPECT_TOTAL + ' (tanpa konten tambahan)');
    if (TOTAL.all !== ORDER.length) bad.push('TOTAL.all ' + TOTAL.all + ' ≠ jumlah tugas ' + ORDER.length);
    Object.keys(EXPECT).forEach(function(k){ if ((TOTAL[k] || 0) - (XK[k] || 0) !== EXPECT[k]) bad.push('bagian ' + k + ': ' + ((TOTAL[k] || 0) - (XK[k] || 0)) + ' ≠ ' + EXPECT[k]); });
    var nQ = ORDER.filter(function(id){ return ITEM[id].q; }).length;
    if (nQ !== 179) bad.push('antrean BAGIAN berisi ' + nQ + ' tugas (harus 179 = BAGIAN 3: 4 + BAGIAN 4–7: 175)');
    /* ── konfigurasi hari: DAY 1–9 = 12–20 DES; BAGIAN 1–3 bertanggal tetap; antrean berpindah mulai DAY 4 (15 DES) ── */
    if (QFROM.s8 !== 5 || QFROM.s3 !== 5 || QFROM.s5 !== 5 || QFROM.s7 !== undefined || qFrom('s7') !== 4) bad.push('awal tampil per BAGIAN salah: BAGIAN 4 PEDOMAN (s7) harus DAY 4 (15 DES); BAGIAN 5–7 (s8, s3, s5) DAY 5 (16 DES)');
    if (DAYS !== 9 || QSTART !== 4 || FIXED_Q.s6 !== 3 || FIXED_Q.s7 !== 4) bad.push('konfigurasi jadwal salah (DAYS ' + DAYS + ', QSTART ' + QSTART + ', BAGIAN 3 di DAY ' + FIXED_Q.s6 + '; harus 9 / 4 / 3)');
    if (DAYDATE[1] !== MCFA_CORE.tugasAwalExecStart || DAYDATE[DAYS] !== MCFA_CORE.tugasAwalEnd) bad.push('DAY 1–' + DAYS + ' tidak sama dengan tugasAwalExecStart–tugasAwalEnd (12–20 DES)');
    if (DAYDATE[QSTART] !== mcfaAddDays(MCFA_CORE.tugasAwalExecStart, 3)) bad.push('antrean harus mulai 15 DES (DAY 4), bukan ' + DAYDATE[QSTART]);
    if (Q < QSTART || Q > DAYS) bad.push('hari antrean berjalan ' + Q + ' di luar DAY ' + QSTART + '–' + DAYS);
    var s6ids = ORDER.filter(function(id){ return ITEM[id].q && qKeyOf(ITEM[id]) === 's6'; });
    var WANT = {1:['d10.b01', 'd10.p01'], 2:['d10.a01', 'd10.a02'], 3:s6ids.slice().sort()};
    for (d = 1; d <= 3; d++) if (DAYIDS[d].slice().sort().join() !== WANT[d].join()) bad.push('DAY ' + d + ' harus memuat tepat ' + WANT[d].join() + ' (ada: ' + DAYIDS[d].slice().sort().join() + ')');
    /* ── setiap tugas tepat SATU tanggal; tugas selesai tidak berpindah; tugas belum selesai ada di hari berjalan ── */
    for (d = 1; d <= DAYS; d++){
      sum += DAYIDS[d].length;
      if (DAYIDS[d].length !== (TOTAL['d:' + d] || 0)) bad.push('DAY ' + d + ': daftar ' + DAYIDS[d].length + ' ≠ hitungan ' + TOTAL['d:' + d]);
      DAYIDS[d].forEach(function(id){ if (seenD[id]) bad.push('tugas muncul di dua hari: ' + id + ' (DAY ' + seenD[id] + ' & ' + d + ')'); seenD[id] = d; if (DAYOF[id] !== d) bad.push('DAYOF ' + id + ' ≠ ' + d); });
      if (d > Q) DAYIDS[d].forEach(function(id){ var it = ITEM[id]; if (!it.q || (FIXED_Q[qKeyOf(it)] || qFrom(qKeyOf(it))) !== d) bad.push('hari mendatang DAY ' + d + ' hanya boleh memuat tugas yang baru dimulai hari itu (ada ' + id + ')'); });   /* REVISI 16 DES: BAGIAN 5–7 sudah terjadwal di DAY 5 walau hari ini masih 15 DES */
    }
    if (sum !== ORDER.length) bad.push('jumlah semua hari ' + sum + ' ≠ jumlah tugas ' + ORDER.length + ' (ada tugas hilang/ganda)');
    ITEMS.forEach(function(it){
      if (!it.q || FIXED_Q[qKeyOf(it)]) return;
      var lo = qFrom(qKeyOf(it)), v = stv[it.id], want = v ? doneDayOf(v, Q, lo) : Math.max(Q, lo);
      if (DAYOF[it.id] !== want) bad.push('tugas antrean ' + it.id + ' di DAY ' + DAYOF[it.id] + ' (seharusnya DAY ' + want + (v ? ', hari ia selesai' : ', hari berjalan') + ')');
      if (DAYOF[it.id] < lo || DAYOF[it.id] > Math.max(Q, lo)) bad.push('tugas antrean ' + it.id + ' di luar DAY ' + lo + '–' + Math.max(Q, lo));
    });
    /* ── pekerjaan arsip: tidak tampil, tidak dihitung ── */
    var ARC = ['s1.a02', 'd1.b01']; for (n = 2; n <= 9; n++) ARC.push('d' + n + '.p01', 'd' + n + '.b01');
    ARC.forEach(function(id){ if (ITEM[id]) bad.push('ID arsip ' + id + ' tidak boleh tampil/dihitung'); if (!ARSIP[id]) bad.push('ID ' + id + ' belum tercatat di ARSIP'); });
    Object.keys(ARSIP).forEach(function(id){ if (ITEM[id]) bad.push('pekerjaan arsip ' + id + ' tidak boleh terdaftar/tampil/dihitung'); });
    /* ── BAGIAN 1 (PENYEMPURNAAN, DAY 1) dan BAGIAN 2 (pemanasan, DAY 2): bertanggal tetap ── */
    var rn = ITEM['d10.a02'], wk = ITEM['d10.a01'];
    if (!rn || !wk || rn.name !== 'RUNNING PEMANASAN DAY 1' || wk.name !== 'WORKOUT PEMANASAN DAY 1') bad.push('pemanasan harus RUNNING PEMANASAN DAY 1 (d10.a02) + WORKOUT PEMANASAN DAY 1 (d10.a01)');
    else {
      if (DAYIDS[2].join() !== rn.id + ',' + wk.id) bad.push('DAY 2 harus memuat tepat Running + Workout pemanasan, Running di atas (ada: ' + DAYIDS[2].join() + ')');
      if (rn.q || wk.q || DAYOF[rn.id] !== 2 || DAYOF[wk.id] !== 2) bad.push('pemanasan harus bertanggal tetap DAY 2 (bukan antrean)');
      if (ANC[wk.id].some(function(k){ return k.indexOf('qa:') === 0; }) || ANC[rn.id].some(function(k){ return k.indexOf('qa:') === 0; })) bad.push('pemanasan tidak boleh ikut hitungan antrean BAGIAN');
    }
    [['d10.p01', 'PENYEMPURNAAN M.C.F.A PROJECT'], ['d10.b01', 'PENYEMPURNAAN APLIKASI BARONGSUKMA']].forEach(function(x){ var it = ITEM[x[0]]; if (!it || !it.sp || it.q || it.name !== x[1] || DAYOF[x[0]] !== 1) bad.push('tugas ' + x[0] + ' harus bertanggal tetap DAY 1 bernama ' + x[1]); });
    if ((TOTAL.sp || 0) !== 2) bad.push('jumlah tugas PENYEMPURNAAN = ' + TOTAL.sp + ' (harus 2)');
    if ((TOTAL.wu || 0) !== 2) bad.push('jumlah pemanasan = ' + TOTAL.wu + ' (harus 2)');
    try{
      if (MCFA_DERIVED.warmupDayOf(mcfaParse(DAYDATE[2])) !== 1 || MCFA_DERIVED.warmupTotalDays !== 1) bad.push('pemanasan harus DAY 1/1 pada ' + DAYDATE[2]);
      if (MCFA_DERIVED.warmupDayOf(mcfaParse(DAYDATE[1])) !== 0) bad.push('12 DES bukan hari pemanasan');
      var nx = mcfaAddDays(DAYDATE[DAYS], 1);
      if (MCFA_DERIVED.warmupDayOf(mcfaParse(nx)) !== 0 || MCFA_WORKOUT.workoutDay(nx) !== 1 || MCFA_WORKOUT.runningDay(nx) !== 1) bad.push('21 DES harus Workout DAY 1 + Running DAY 1 resmi (pemanasan 0)');
    }catch(e){ bad.push('MCFA_WORKOUT/MCFA_DERIVED tidak terbaca: ' + e.message); }
    if (qMeta({k:'sp'}).no + qMeta({k:'wu'}).no + QUEUE.slice(2).map(function(q){ return qMeta(q).no; }).join('') !== '1234567' || QUEUE.map(function(q){ return q.k; }).join() !== 'sp,wu,s6,s7,s8,s3,s5') bad.push('urutan/nomor 7 kartu BAGIAN tidak sesuai (1 PENYEMPURNAAN · 2 PEMANASAN · 3 PEMBARUAN DIRI · 4 PEDOMAN · 5 IDENTITAS · 6 KAMAR · 7 STUDIO)');
    if (root && root.getAttribute('data-ta-built')){
      var dom = root.querySelectorAll('.ta-item, .ta-kc'); if (dom.length !== ORDER.length) bad.push('elemen checkbox ' + dom.length + ' ≠ ' + ORDER.length);
      /* BULAN PERTAMA: angka diturunkan dari MCFA_CORE; chip membaca hitungan Tugas Awal yang sama */
      var mi = monthInfo(), mo = root.querySelector('.ta-mo');
      if (mi.total !== 30 || mi.nE !== 21 || mi.nP !== 9) bad.push('Bulan Pertama harus 30 hari = Evaluasi 21 + Persiapan 9 (ada ' + mi.total + ' = ' + mi.nE + ' + ' + mi.nP + ')');
      if (!mo) bad.push('komponen BULAN PERTAMA tidak tampil');
      else {
        var sg = mo.querySelectorAll('[data-mo-seg]'); if (sg.length !== 2 || sg[0].style.flexGrow !== String(mi.nE) || sg[1].style.flexGrow !== String(mi.nP)) bad.push('lini masa Bulan Pertama harus 2 segmen sebanding 21 : 9');
        if (mo.querySelectorAll('.ta-mo-ec').length !== 3) bad.push('Fase 1 harus memuat 3 kartu: PERBAIKI, PELAJARI, SEMPURNAKAN');
        if (mo.querySelectorAll('.ta-mo-chip').length !== 4 || !mo.querySelector('.ta-mo-more')) bad.push('Fase 2 harus memuat chip PERSIAPAN DIRI/KAMAR/STUDIO, EVALUASI, dan blok DAN LAIN-LAIN');
        mo.querySelectorAll('[data-mo-cnt]').forEach(function(el){ var x = moSum(el.getAttribute('data-mo-cnt')), tx = x.t ? x.d + '/' + x.t : '—'; if (el.textContent !== tx) bad.push('chip Bulan Pertama ' + el.getAttribute('data-mo-cnt') + ' menampilkan ' + el.textContent + ' ≠ ' + tx); });
        var qs = moSum('qa:s3').t + moSum('qa:s5').t + moSum('qa:s6').t + moSum('qa:s7').t + moSum('qa:s8').t; if (qs !== nQ) bad.push('chip BAGIAN berjumlah ' + qs + ' ≠ antrean ' + nQ);
      }
      /* ── layar: kartu BAGIAN per hari, urutan, penguncian rantai, dan hitungan elemen ── */
      var qord = QUEUE.map(function(q){ return q.k; }), chain = {}, chainOk = true;
      QUEUE.forEach(function(q){ var tk = qAllKey(q.k), tot = TOTAL[tk] || 0, fin = tot > 0 && (DONE[tk] || 0) === tot; chain[q.k] = {fin:fin, lock:q.gate && !chainOk && !fin}; if (q.gate && !fin) chainOk = false; });
      root.querySelectorAll('.ta-day').forEach(function(pn){
        var dn = +pn.getAttribute('data-day'), ks = [], idx = -1, c = pn.querySelectorAll('.ta-item').length, exp = DAYIDS[dn].filter(function(id){ return !ITEM[id].kon; }).length;
        pn.querySelectorAll('.ta-bq').forEach(function(e){ ks.push(e.getAttribute('data-bq')); });
        ks.forEach(function(k){ var j = qord.indexOf(k); if (j <= idx) bad.push('urutan kartu BAGIAN di DAY ' + dn + ': ' + ks.join()); idx = j; });
        if (dn === 1 && ks.join() !== 'sp') bad.push('DAY 1 harus hanya memuat BAGIAN 1 (sp), ada: ' + ks.join());
        if (dn === 2 && ks.join() !== 'wu') bad.push('DAY 2 harus hanya memuat BAGIAN 2 (wu), ada: ' + ks.join());
        if (dn === 3 && ks.join() !== 's6') bad.push('DAY 3 harus hanya memuat BAGIAN 3 (s6), ada: ' + ks.join());
        if (dn === QSTART && ks.some(function(k){ return k !== 's7'; })) bad.push('DAY ' + dn + ' (15 DES) hanya boleh memuat BAGIAN 4 PEDOMAN KEHIDUPAN (s7), ada: ' + ks.join());
        ks.forEach(function(k){ if (dn >= QSTART && qFrom(k) > dn && k !== 'sp' && k !== 'wu') bad.push('BAGIAN ' + k + ' tampil di DAY ' + dn + ' sebelum DAY ' + qFrom(k)); });
        if (dn >= QSTART && ks.some(function(k){ return k === 'sp' || k === 'wu' || k === 's6'; })) bad.push('DAY ' + dn + ' memuat BAGIAN 1–3 yang bertanggal tetap: ' + ks.join());
        if (c !== exp) bad.push('panel DAY ' + dn + ': ' + c + ' elemen ≠ ' + exp);
        pn.querySelectorAll('.ta-bq').forEach(function(el){
          var k = el.getAttribute('data-bq'), hist = el.getAttribute('data-hist') === '1', fut = wuFuture(dn);
          if (!hist && (chain[k].lock !== (el.getAttribute('data-state') === 'locked'))) bad.push('kartu ' + k + ' di DAY ' + dn + (chain[k].lock ? ' seharusnya terkunci' : ' seharusnya terbuka'));
          el.querySelectorAll('.ta-item').forEach(function(i){ var un = i.getAttribute('aria-checked') !== 'true', off = hist || (un && (fut || chain[k].lock)); if ((i.getAttribute('aria-disabled') === 'true') !== off) bad.push('status kunci centang salah: ' + i.getAttribute('data-id') + ' (DAY ' + dn + ')'); });
        });
      });
      var ids = {}; root.querySelectorAll('[id]').forEach(function(e){ if (ids[e.id]) bad.push('id elemen ganda: ' + e.id); ids[e.id] = 1; });
      var dd = {}; dom.forEach(function(e){ var d2 = e.getAttribute('data-id'); if (dd[d2]) bad.push('data-id ganda: ' + d2); dd[d2] = 1; });
    }
    return bad;
  }

  /* ── langkah migrasi (aman, idempoten; sistem migrasi membuat salinan pengaman sebelum menulis & memvalidasi sesudahnya) ── */
  function fixShape(o){                          /* → objek baru bila perlu diperbaiki, selain itu null */
    var ch = false, out = {v:SCHEMA, upd:o.upd, items:{}};
    if (o.v !== SCHEMA) ch = true;
    Object.keys(o.items).forEach(function(id){
      var v = o.items[id]; if (v === false || v === null || v === undefined) { ch = true; return; }   /* hanya yang BENAR-BENAR tidak selesai dibuang */
      if (typeof v !== 'string'){ out.items[id] = UNKNOWN_TIME; ch = true; } else if (!v){ out.items[id] = UNKNOWN_TIME; ch = true; } else out.items[id] = v;   /* tetap SELESAI; hanya waktunya tak diketahui */
    });
    if (typeof out.upd !== 'string'){ out.upd = new Date().toISOString(); ch = true; }
    return ch ? out : null;
  }
  function regMig(mid, key){
    MCFA_MIGRATE.register({
      id:mid, touches:[new RegExp('^' + key + '$')],
      scan:function(){ var raw = rd(key); if (raw === null) return []; var o = parse(raw); return (o && fixShape(o)) ? [key] : []; },
      apply:function(){ var raw = rd(key), o = raw === null ? null : parse(raw), f = o && fixShape(o); if (!f) return {changed:0}; try{ localStorage.setItem(key, JSON.stringify(f)); return {changed:1}; }catch(e){ return {changed:0, note:'gagal menyimpan'}; } }
    });
  }
  try{
    if (window.MCFA_MIGRATE && typeof MCFA_MIGRATE.register === 'function'){ regMig('tugas-awal-day1-v1', KEY); regMig('tugas-awal-day30-v1', KEY30); }
  }catch(e){}

  /* ── TAHAP 6 — SINKRON DENGAN M.C.F.A CONTENT BOOK (transaksi) ──
     Aturan: 1) judul slot (tidak kosong) → satu judul CB di akun yang benar (cari dulu judul CB tanpa tautan bernama sama → ditautkan, bukan dibuat ganda);
     2) judul berubah di Tugas Awal → CB ikut; berubah di CB → Tugas Awal ikut (yang berubah dari nilai sinkron terakhir menang; bentrok → Tugas Awal);
     3) Siap Upload berubah 0→1 → centang; 1→0 dan BELUM terbit → batal centang; sudah terbit → centang tetap;
     4) judul CB dihapus → judul slot ikut dihapus permanen (dikosongkan; tidak ada tombstone, tidak dibuat ulang); 5) judul sama dalam satu akun → tidak ditautkan (ditandai). */
  var CBS = {busy:false, again:false, timer:0, tries:0, toasted:false}, CBINFO = {}, CBDUP = {};
  function clean(x){ return String(x == null ? '' : x).replace(/\s+/g, ' ').trim(); }
  function nkey(x){ return clean(x).toLowerCase(); }
  function restoreRaw(key, raw){ try{ if (raw === null) localStorage.removeItem(key); else localStorage.setItem(key, raw); }catch(e){} }
  function writeItemsBatch(ch){                  /* satu baca-ubah-simpan-verifikasi untuk banyak centang */
    var raw = rd(KEY), o = raw === null ? {v:SCHEMA, items:{}} : parse(raw);
    if (!o){ if (!quarantineRaw(raw, 'Tugas Awal: JSON/bentuk tidak valid sebelum ditimpa', KEY)) return false; o = {v:SCHEMA, items:{}}; }
    var now = new Date().toISOString(); Object.keys(ch).forEach(function(id){ if (ch[id]) o.items[id] = now; else delete o.items[id]; });
    o.v = SCHEMA; o.upd = now;
    try{ localStorage.setItem(KEY, JSON.stringify(o)); }catch(e){ return false; }
    var back = parse(rd(KEY)); if (!back) return false;
    for (var id in ch) if (Object.prototype.hasOwnProperty.call(ch, id) && !!back.items[id] !== !!ch[id]) return false;
    lastWrite = now; return true;
  }
  function cbSchedule(ms){ clearTimeout(CBS.timer); CBS.timer = setTimeout(cbSync, ms || 80); }
  function cbSync(){ return;   /* 13 DES: tidak ada lagi slot konten; data Content Book dibiarkan utuh */
    if (CBS.busy){ CBS.again = true; return; }
    var A = window.MCFAContentBook;
    if (!A || !A.link || !root || !root.getAttribute('data-ta-built')){ if (CBS.tries++ < 40) cbSchedule(500); return; }
    CBS.busy = true;
    try{ cbRun(A); }catch(e){ try{ console.warn('[TA-CB]', e); }catch(x){} }
    CBS.busy = false;
    if (CBS.again){ CBS.again = false; cbSchedule(); }
  }
  function cbFail(msg){ if (!CBS.toasted){ CBS.toasted = true; notify(msg || 'Sinkron dengan Content Book gagal disimpan. Tidak ada perubahan yang diterapkan. Coba lagi.'); } }
  function cbRun(A){
    KS = kRead();
    var linked = A.link.all(), byTa = {}, strip = [], ops = [], opMeta = {}, pull = {}, metaSet = {}, metaDel = {}, blankSet = {}, doneCh = {}, dupNow = {}, planned = {},
        DS = load(KEY, SET1).items, pubOf = function(cid){ try{ return !!(window.MCFA_CB_SYNC && MCFA_CB_SYNC.pub(cid)); }catch(e){ return false; } }, info = {};
    linked.forEach(function(l){ if (!byTa[l.taId]) byTa[l.taId] = l; else strip.push(l.id); });
    ACC.forEach(function(a){
      var pid = a[0], ka = kAcc(KS, pid), accId = A.accOf(pid), all = A.link.titles(accId), pl = planned[pid] = planned[pid] || {};
      var clash = function(name, selfCb, selfTa){ var k = nkey(name); if (pl[k] && pl[k] !== selfTa) return true; return all.some(function(x){ return x.id !== selfCb && nkey(x.name) === k && (x.taId ? x.taId !== selfTa : false); }); };
      CONT[pid].ids.forEach(function(id){
        var title = clean(titleOf(pid, id)), l = byTa[id], m = ka.lk[id], lastN = m ? m.n : null;
        if (l){
          var cbn = clean(l.name), taCh = !!title && title !== lastN, cbCh = !!cbn && cbn !== lastN, finalN;
          if (taCh && title !== cbn){
            if (all.some(function(x){ return x.id !== l.id && nkey(x.name) === nkey(title); }) || (planned[pid][nkey(title)] && planned[pid][nkey(title)] !== id)){
              dupNow[id] = 1; if (lastN === null){ finalN = cbn; if (cbn) pull[id] = cbn; } else finalN = lastN;
            } else { ops.push({taId:id, acc:accId, name:title}); planned[pid][nkey(title)] = id; finalN = title; }
          } else if (!taCh && cbCh && cbn !== title){ pull[id] = cbn; finalN = cbn; }
          else finalN = (title && title === cbn) ? title : (lastN !== null ? lastN : (cbn || title));
          var r = l.ready ? 1 : 0, lastR = m ? m.r : 0, newR = lastR;
          if (r !== lastR && (acFuture(pid) || (r && !lockInfo().map[pid].open[id]))) newR = lastR;   /* jangan centang otomatis konten yang masih terkunci */
          else if (r !== lastR){
            if (r === 1){ if (!DS[id]) doneCh[id] = true; newR = 1; }
            else { if (!pubOf(l.id) && DS[id]) doneCh[id] = false; newR = 0; }
          }
          if (!m || m.n !== finalN || m.r !== newR) metaSet[id] = {pid:pid, n:finalN, r:newR};
          info[id] = {ready:!!l.ready, pub:pubOf(l.id)};
        } else if (title){
          if (m){ blankSet[id] = pid; metaDel[id] = pid; }   /* judul CB dihapus → judul slot ikut dihapus permanen (dikosongkan); tidak ada catatan penghapusan */
          else {
            if (clash(title, '', id)) dupNow[id] = 1;
            else { ops.push({taId:id, acc:accId, name:title}); planned[pid][nkey(title)] = id; opMeta[id] = pid; }
          }
        }
      });
    });
    var needCB = ops.length || strip.length, needK = Object.keys(pull).length || Object.keys(metaSet).length || Object.keys(metaDel).length || Object.keys(blankSet).length || ops.length,
        needD = Object.keys(doneCh).length;
    CBINFO = info; CBDUP = dupNow;
    if (!needCB && !needK && !needD){ refreshKon(false); return true; }
    var cbSnap = needCB ? A.link.snapshot() : null, rawK = rd(KEYK), rawD = rd(KEY), out = {};
    function rollback(){ if (needCB) A.link.restore(cbSnap); restoreRaw(KEYK, rawK); restoreRaw(KEY, rawD); KS = kRead(); }
    if (needCB){ var res = A.link.apply({ops:ops, strip:strip}); if (!res.ok){ rollback(); cbFail(); return false; } out = res.out || {}; }
    ops.forEach(function(op){ if (out[op.taId] === 'dup'){ dupNow[op.taId] = 1; } else { var pid = A.pidOf(op.acc), mm = KS.acc[pid] && KS.acc[pid].lk && KS.acc[pid].lk[op.taId]; metaSet[op.taId] = {pid:pid, n:op.name, r:mm ? mm.r : 0}; } });
    if (needK){
      var okK = kWrite(function(o){
        Object.keys(pull).forEach(function(id){ var pid = ITEM[id].kon; kAcc(o, pid).titles[id] = pull[id]; });
        Object.keys(metaSet).forEach(function(id){ var v = metaSet[id]; kAcc(o, v.pid).lk[id] = {n:v.n, r:v.r}; });
        Object.keys(metaDel).forEach(function(id){ delete kAcc(o, metaDel[id]).lk[id]; });
        Object.keys(blankSet).forEach(function(id){ kAcc(o, blankSet[id]).titles[id] = ''; });
      });
      if (!okK){ rollback(); cbFail(); return false; }
    }
    if (needD && !writeItemsBatch(doneCh)){ rollback(); cbFail(); return false; }
    CBS.toasted = false; CBDUP = dupNow;
    sync(); refreshKon(true); if (needK || needD) emitKon();
    return true;
  }
  document.addEventListener('mcfa:cb', function(){ cbSchedule(); });
  document.addEventListener('mcfa:data', function(){ cbSchedule(); });
  document.addEventListener('visibilitychange', function(){ if (!document.hidden) cbSchedule(); });

  function fixShapeK(o){                         /* bentuk penyimpanan konten; hanya memperbaiki tipe, tidak membuang judul */
    var ch = false, out = {v:KSCHEMA, upd:o.upd, acc:{}};
    if (o.v !== KSCHEMA) ch = true;
    Object.keys(o.acc).forEach(function(pid){
      var a = o.acc[pid], n = {titles:{}, extras:[], seq:0, lk:{}}, seen = {};
      if (!a || typeof a !== 'object' || Array.isArray(a)){ ch = true; return; }
      if (a.titles && typeof a.titles === 'object' && !Array.isArray(a.titles)) Object.keys(a.titles).forEach(function(id){ if (typeof a.titles[id] === 'string') n.titles[id] = a.titles[id]; else ch = true; }); else if (a.titles !== undefined) ch = true;
      (Array.isArray(a.extras) ? a.extras : []).forEach(function(e){ var id = e && typeof e.id === 'string' ? e.id : '', m = /\.x(\d+)$/.exec(id);
        if (!m || id.indexOf('s8.2.' + pid + '.x') !== 0 || seen[id]){ ch = true; return; } seen[id] = 1; n.extras.push({id:id}); n.seq = Math.max(n.seq, +m[1]); if (Object.keys(e).length !== 1) ch = true; });
      if (!Array.isArray(a.extras) && a.extras !== undefined) ch = true;
      if (a.lk && typeof a.lk === 'object' && !Array.isArray(a.lk)) Object.keys(a.lk).forEach(function(id){ var m = a.lk[id]; if (m && typeof m.n === 'string' && (m.r === 0 || m.r === 1)) n.lk[id] = {n:m.n, r:m.r}; else ch = true; }); else if (a.lk !== undefined) ch = true;
      if (a.gone !== undefined){ ch = true; if (a.gone && typeof a.gone === 'object' && !Array.isArray(a.gone)) Object.keys(a.gone).forEach(function(id){ if (a.gone[id]) n.titles[id] = ''; }); }   /* tombstone lama dibuang; judul slotnya dikosongkan supaya tidak hidup lagi */
      n.seq = Math.max(n.seq, typeof a.seq === 'number' && a.seq >= 0 ? Math.floor(a.seq) : 0); if (n.seq !== a.seq) ch = true;
      out.acc[pid] = n;
    });
    if (typeof out.upd !== 'string'){ out.upd = new Date().toISOString(); ch = true; }
    return ch ? out : null;
  }
  try{
    if (window.MCFA_MIGRATE && typeof MCFA_MIGRATE.register === 'function') MCFA_MIGRATE.register({
      id:'tugas-awal-konten-v1', touches:[/^mcfa_task_awal_konten_v1$/],
      scan:function(){ var raw = rd(KEYK); if (raw === null) return []; var o = parseK(raw); return (o && fixShapeK(o)) ? [KEYK] : []; },
      apply:function(){ var raw = rd(KEYK), o = raw === null ? null : parseK(raw), f = o && fixShapeK(o); if (!f) return {changed:0}; try{ localStorage.setItem(KEYK, JSON.stringify(f)); return {changed:1}; }catch(e){ return {changed:0, note:'gagal menyimpan'}; } }
    });
  }catch(e){}

  function init(){
    root = document.getElementById('tugasAwalCard'); if (!root || root.getAttribute('data-ta-built')) return !!root;
    build();
    if (!root.__taBound){ root.addEventListener('click', onClick); root.addEventListener('input', onInput); root.addEventListener('focusout', onFocusOut); root.addEventListener('keydown', onKey); root.__taBound = true; }
    sync();
    var bad = selfCheck();
    if (bad.length) console.warn('[TUGAS AWAL] validasi gagal:', bad); else console.info('[TUGAS AWAL] validasi OK: ' + ORDER.length + ' pekerjaan dalam DAY 1–' + DAYS + ' (' + DAYDATE[1] + ' s/d ' + DAYDATE[DAYS] + ')');
    return true;
  }
  window.addEventListener('storage', function(e){ if (!e || e.key === null || e.key === KEY || e.key === KEYK) sync(); });
  setTimeout(function(){ cbSchedule(200); }, 0);
  window.addEventListener('pagehide', flushTitles);
  document.addEventListener('mcfa:data', sync);
  document.addEventListener('visibilitychange', function(){ if (!document.hidden) sync(); });
  window.addEventListener('pageshow', sync);

  function kontenApi(){ var L = lockInfo(); return L.list.map(function(x){ return {pid:x.pid, no:x.idx + 1, name:x.name, state:x.locked ? 'locked' : (x.complete ? 'done' : 'active'), canAdd:x.canAdd, done:x.done, total:x.total,
    items:CONT[x.pid].ids.map(function(id, i){ return {id:id, n:i + 1, kind:ITEM[id].kind, title:titleOf(x.pid, id), done:!!CHK[id]}; })}; }); }
  window.MCFA_TUGAS_AWAL = {KEY:KEY, KEYK:KEYK, KEY30:KEY30, konten:kontenApi, kontenAdd:function(pid){ addExtra(pid); }, kontenDel:function(id){ delExtra(id); }, kontenLock:lockInfo, kontenStart:kStartIso, kontenStarted:kStarted, cbSync:function(){ cbSchedule(0); }, cbRun:function(){ var A = window.MCFAContentBook; return A && A.link ? cbRun(A) : false; }, cbState:function(){ return {info:CBINFO, dup:CBDUP}; },
    kontenSetTitle:function(id, v){ var it = ITEM[id], el = titleEls[id]; if (!it || !el || el.disabled) return false; el.value = v; return saveTitle(id); }, total:ORDER.length, order:ORDER.slice(), daysCount:DAYS, month:function(){ return monthInfo(); },
    dayOf:function(id){ return DAYOF[id] || 0; }, dayDate:function(n){ return DAYDATE[n] || ''; }, dayIds:function(n){ return (DAYIDS[n] || []).slice(); },
    select:function(n){ if (root && root.getAttribute('data-ta-built')) selectDay(n); },
    queue:function(){ return bqState(); },
    today:function(){ return SCH.Q; }, sched:function(){ return {q:SCH.Q, day:JSON.parse(JSON.stringify(SCH.day))}; },
    cards:function(n){ var out = []; if (!root) return out; root.querySelectorAll('.ta-day[data-day="' + n + '"] .ta-bq').forEach(function(e){ out.push({k:e.getAttribute('data-bq'), state:e.getAttribute('data-state'), ids:Array.prototype.map.call(e.querySelectorAll('.ta-item'), function(i){ return i.getAttribute('data-id'); })}); }); return out; },
    day1:function(){ return {past:day1Past(), locked:day1Locked(), total:TOTAL['d:1'], done:DONE['d:1'], ids:DAYIDS[1].slice()}; },
    hist:function(){ var o = {}; for (var d = 1; d <= HIST_LAST; d++) o[d] = {past:dayPast(d), locked:histLocked(d), total:TOTAL['d:' + d], done:DONE['d:' + d], ids:DAYIDS[d].slice()}; return o; },
    counts:function(){ return JSON.parse(JSON.stringify(TOTAL)); }, done:function(){ return JSON.parse(JSON.stringify(DONE)); }, selfCheck:selfCheck, sync:sync};
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
