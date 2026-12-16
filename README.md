# M.C.F.A PROJECT

Aplikasi pribadi MC FATHUL ADZIM — PWA statis (HTML + CSS + JavaScript, tanpa build step).
Build: `20261216.1` (jadwal resmi: Bulan Pertama, Studio dan Kegiatan Sehari-hari mulai 21 DES 2026; Tugas Awal: 12/13/14 DES = BAGIAN 1/2/3 tetap; 15 DES hanya BAGIAN 4 Pedoman Kehidupan; mulai 16 DES seluruh sisa tugas, berpindah otomatis tiap hari). Riwayat build ada di `CHANGELOG.md`.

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
| Lahir | 21 Nov 2004 |
| Project Day 1 (usia 22) | 21 Nov 2026 |
| Bulan Pertama (30 hari) | 21 Nov – 20 Des 2026 |
| Fase Evaluasi (21 hari) | 21 Nov – 11 Des 2026 |
| Tugas Awal / Fase Persiapan (DAY 1–9) | 12 – 20 Des 2026 |
| Pemanasan (DAY 1/1) | 12 Des 2026 |
| Konten persiapan | 13 – 20 Des 2026 |
| Studio, posting, Kegiatan Sehari-hari, Workout, Running: DAY 1 | 21 Des 2026 (Project Day 31) |
| Posting sepuluh akun selain `mcfa` | mulai 22 Des 2026 |
| Pertumbuhan Akun & Branding | 1 Jan 2027 |
| Akhir proyek (1.096 hari) | 20 Nov 2029 |

- Tahap 1/2/3: 365 / 366 / 365 hari. Kegiatan rutin: 335 + 366 + 365 = 1.066 hari, 58 tugas per hari = 61.828 slot.
- Barongsukma (Global Day mulai dari 1): Fase 1 21 Des 2026 – 8 Feb 2027 (1–50, 57→70 kg, 172,5→173 cm); Fase 2 9 Feb – 10 Mar (51–80, 70→65); Fase 3 11 Mar – 1 Sep (81–255, 65→90); Fase 4 2 Sep – 20 Nov 2027 (256–335, 90→80). Milestone 1 tahun 21 Des 2027 (Global Day 366). Siklus lanjutan mulai 21 Nov 2027. Angka BB/TB = target pencatatan, bukan rekomendasi atau jaminan kesehatan.
- Tidak ada tanggal monetisasi.

## Halaman Aktivitas (susunan)

- **Bulan Pertama** dan **Tugas Awal** (`48-tugas-awal.js`): 180 tugas. 12 Des = 149 (2 penyempurnaan, 2 pemanasan, 145 antrean BAGIAN); 13 – 20 Des = 31 konten.
- **Kegiatan Sehari-hari**: mulai 21 Des 2026. Kartu Tahap 1/2/3 dari `23-stage-system.js` dan `24-activity-stage.js`.
- Kunci program lama dibersihkan oleh daftar `PURGE` di `00-data-migration.js`.

## Memperbarui rilis
Setiap berkas CSS/JS dipanggil dengan `?v=<BUILD>`. Saat mengubah file, naikkan nilai build di `index.html` (semua `?v=`), `BUILD` + daftar precache di `sw.js`, `build` di `assets.json`, dan `00-data-migration.js`, agar perangkat memuat versi baru.
