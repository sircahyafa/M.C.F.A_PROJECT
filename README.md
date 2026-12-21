# M.C.F.A PROJECT

Aplikasi pribadi MC FATHUL ADZIM — PWA statis (HTML + CSS + JavaScript, tanpa build step).
Build: `20261221.4` (periode resmi M.C.F.A PROJECT **1 JAN 2027 – 31 DES 2029**, 1.096 hari; Studio, Kegiatan Sehari-hari, Workout dan Running DAY 1 = 1 JAN 2027; posting konten DAY 1 = 4 JAN 2027; BARONGSUKMA 1 JAN – 31 DES 2027; Tugas Awal tinggal satu hari, 31 DES 2026). Riwayat build ada di `CHANGELOG.md`.

## Menjalankan
- **GitHub Pages:** unggah SEMUA isi ZIP ke **root repository** (jangan unggah file ZIP-nya; semua berkas langsung di root, tanpa folder). Semua path relatif, jadi aman di `https://username.github.io/nama-repository/`.
  Settings → Pages → *Deploy from a branch* → branch `main` → folder `/ (root)`.
- **Lokal:** jalankan server statis di folder ini, mis. `python3 -m http.server 8000`, lalu buka `http://localhost:8000`.
  (Service Worker/PWA hanya aktif lewat `http(s)://`.)
- Aplikasi tidak membutuhkan konfigurasi Netlify atau server khusus.

## Struktur (SEMUA berkas langsung di root — tanpa folder)
Seluruh berkas berada sejajar di satu tingkat. Nomor di depan nama = urutan; `index.html` tetap menentukan urutan MUAT.
```
index.html · atlas_redesign.html · sw.js · manifest.json · assets.json · README.md
CSS (nomor = urutan cascade):   01-main · 02-layout · 03-components · 04-tahap · 05-polish · 06-avatar-ring · 07-stats-info · 08-kpc-profile · 09-tugas-awal · 10-content-book   (.css)
JS 00–50 (nomor = urutan muat; 07, 08, 11, 42, 46 tidak dipakai):  00 migrasi data & pembersihan program lama · 01 hemat daya · 02 ikon · 03 tombol kembali · 04 TIMELINE/MCFA_CORE · 05 splash · 06 intro fase
  09 hero · 10 kalender harian · 12 inti aplikasi · 13 navigasi halaman · 14 premium
  15 unggah foto · 16 polish · 17 motion · 18 preferensi efek · 19 akun & sinkron cloud · 20 pencapaian · 21 buku besar · 22 jembatan overlay
  23 sistem Tahap · 24 tahap Aktivitas · 25 tahap Studio · 26 tahap Kehidupan · 27 tahap Karier · 28 tahap Keuangan · 29 jumlah akun
  30 backup JSON lokal · 31 hub akun · 32 peta pertumbuhan · 33 tab keuangan · 34 ringkasan · 35 SFX/ambient · 36 urutan tahap · 37 widget keuangan
  38 kepala tahap · 39 total keuangan · 40 kilau kartu · 41 pergantian hari · 43 jeda saat tersembunyi · 44 statistik & info
  45 profil KP.CIHUY · 47 riwayat pencapaian · 48 Tugas Awal · 49 Content Book (terintegrasi) · 50 sinkron Content Book → Produksi Konten → Akun
Gambar:  kpc, zona, mcfa, sheina, barongsukma, okk, fathulmeme, ayla, monkipedia, alley, cne, lol (.jpg) · mcfa-studio-logo.jpg
         oh-launch-bg.jpg, oh-launch-cta.png, oh-naskah.png (Official History) · hero-<kunci>.jpg (opsional, foto asli menggantikan ilustrasi)
Ikon:    icon-192/512 (.png .svg) · favicon.svg · apple-touch-icon.png
Dokumen: CHANGELOG.md · TESTING.md · DATABASE.md · BELUM-SELESAI.md
```
**Penting:** jangan mengganti nama berkas. Urutan MUAT JavaScript ditentukan `index.html` dan tidak boleh diubah. Bila menambah/menghapus berkas, perbarui `index.html`, `sw.js`, dan `assets.json`.

## Ketahanan startup (anti macet di logo loading)
- `index.html` memuat *startup guard* inline: splash dijamin tertutup (batas keras 7 detik) walau JS/CSS/Firebase/canvas gagal.
- Bila ada berkas JS/CSS gagal dimuat (mis. tidak ikut terunggah), muncul pesan yang menyebut nama berkasnya + tombol *Muat ulang*.
- Firebase dimuat non-blokir; tanpa internet aplikasi berjalan penuh dalam mode lokal (data tetap di perangkat).
- Animasi canvas (splash & intro) bersifat opsional: kegagalannya tidak menghentikan aplikasi.

## Tanggal resmi (sumber tunggal: `MCFA_CORE` di `04-core-timeline.js`)

| Bagian | Tanggal |
|---|---|
| Lahir (fakta historis) | 21 Nov 2004 |
| Pengobatan berakhir (fakta historis) | 31 Okt 2026 |
| Tugas Awal MC Fathul Adzim (satu hari persiapan terakhir, pengecualian khusus) | 31 Des 2026 |
| Project Day 1 (usia 22) = Studio, Kegiatan Sehari-hari, Workout, Running: DAY 1 | 1 Jan 2027 |
| Posting konten: DAY 1 (Project Day 4, semua akun Studio) | 4 Jan 2027 |
| Pertumbuhan Akun & Branding (Milestone 3) | mulai 1 Feb 2027 |
| Akhir proyek (1.096 hari, memuat 29 Feb 2028) | 31 Des 2029 |
| Fase Sempurna (hari setelah akhir proyek) | mulai 1 Jan 2030 |

- Tahap 1/2/3 (satu tahun kalender masing-masing, progres mulai lagi dari 0% di tiap tahap): 1 Jan – 31 Des 2027 (365 hari) · 1 Jan – 31 Des 2028 (366 hari) · 1 Jan – 31 Des 2029 (365 hari) = 1.096 hari. Kegiatan rutin: 58 tugas per hari × 1.096 hari = 63.568 slot.
- **BARONGSUKMA** (periode utama 1 Jan – 31 Des 2027, Global Day 1–365): Fase 1 1 Jan – 19 Feb (50 hari, GD 1–50, 55→70 kg) · Fase 2 20 Feb – 31 Mar (40 hari, GD 51–90, 70→67) · Fase 3 1 Apr – 21 Nov (235 hari, GD 91–325, 67→90) · Fase 4 22 Nov – 31 Des 2027 (40 hari, GD 326–365, 90→80). Siklus lanjutan 3+3+2 bulan (80→95→80→80) mulai 1 Jan 2028. Milestone 1 tahun = 31 Des 2027 (Global Day 365). Angka BB/TB = target pencatatan, bukan rekomendasi atau jaminan kesehatan.
- **Roadmap bulanan** (`MCFA_ROADMAP` di `04-core-timeline.js`): 36 bulan, Jan 2027 – Des 2029, per Tahap: Tahap 1 Fondasi dan Pertumbuhan Awal · Tahap 2 Pengembangan dan Penguatan · Tahap 3 Kematangan, Optimalisasi, dan Legacy. Monetisasi bertahap dan bersyarat: persiapan (Jan 2027) → uji coba mulai Mar 2027 → pendapatan awal → optimasi → pengembangan → stabil. Tidak ada tanggal monetisasi di `MCFA_CORE`, tidak ada angka pendapatan yang dijanjikan.
- Semua tanggal yang tampil dibaca dari `MCFA_CORE` (lewat `data-mcfa-date`/`data-mcfa-span` di `index.html`). Tanggal faktual (lahir, pengobatan) dan catatan historis (checklist `ba_*` 21 Nov – 31 Des 2026, konten terbit lama) tidak diubah.

## Halaman Aktivitas (susunan)

- **Tugas Awal** (`48-tugas-awal.js`) — urutan BAGIAN (build 20261221.4): 1 Mengawali Kehidupan · 2 Kedamaian Kehidupan · 3 Persiapan Identitas dan Branding · 4 Bereskan Kamar Sendiri · 5 Pembersihan Studio; tiap BAGIAN terkunci sampai BAGIAN sebelumnya tuntas. Satu hari, 31 Des 2026 (DAY 1 = hari persiapan terakhir sebelum DAY 1 project). Jadwal 12–19 Des 2026 dihapus dari sistem aktif; tugas 20 Des dipindah utuh ke 31 Des (ID, isi, status centang tetap, tanpa duplikat). Tugas selesai sebelum 20 Des diarsipkan (`mcfa_task_awal_arsip_v1`), salinan pengaman di `mcfa_task_awal_backup_pre1231_v1`; centang tidak dihapus. Kartu "Bulan Pertama" lama tidak lagi ditampilkan. Status menjadi BERAKHIR mulai 1 Jan 2027.
- **Karier** (build 20261221.4): kartu dan bagian Peta Pertumbuhan berupa akordeon, tertutup secara default (`27-career-stage.js`, `32-career-growth-map.js`, `05-polish.css`). Checkpoint progres tiap Tahap = 10 titik: 10% · 20% · … · 100%.
- **Kegiatan Sehari-hari**: HARI 1 = 1 Jan 2027. Kartu Tahap 1/2/3 dari `23-stage-system.js` dan `24-activity-stage.js`.
- Kunci program lama dibersihkan oleh daftar `PURGE` di `00-data-migration.js`.

## Memperbarui rilis
Setiap berkas CSS/JS dipanggil dengan `?v=<BUILD>`. Saat mengubah file, naikkan nilai build di `index.html` (semua `?v=`), `BUILD` + daftar precache di `sw.js`, `build` di `assets.json`, dan `00-data-migration.js`, agar perangkat memuat versi baru.
