const MCFA_CORE = Object.freeze((function(){ const c = {
  birthDate:         '2004-11-21', // LAHIR (fakta historis — tidak berubah)
  treatmentEnd:      '2026-10-31', // PENGOBATAN — hari terakhir (fakta historis, resmi berakhir 31 OKT 2026)
  projectStart:      '2027-01-01', // DAY 1 — M.C.F.A PROJECT (usia 22 tahun). Periode resmi 1 JAN 2027 – 31 DES 2029 (1.096 hari). Satu-satunya awal program resmi
  tugasAwalEnd:      '2026-12-31', // HARI TERAKHIR TUGAS AWAL MC FATHUL ADZIM — PENGECUALIAN KHUSUS: 31 DES 2026 = satu hari persiapan terakhir SEBELUM DAY 1 (bukan awal periode resmi; tidak menggeser penghitung hari proyek). Jadwal Tugas Awal 12–19 DES 2026 dihapus; tugas 20 DES dipindah ke 31 DES
  financeStart:      '2026-01-01', // KEUANGAN — awal periode resmi (data sebelum tanggal ini diarsipkan, tidak dihapus)
  tugasAwalEvalEnd:  '2026-12-30', // hari terakhir sebelum hari persiapan terakhir (= tugasAwalExecStart − 1). Hanya label tampilan kartu Tugas Awal
  tugasAwalExecStart:'2026-12-31', // HARI PERSIAPAN TERAKHIR mulai = 31 DES 2026 (satu hari). Hanya tampilan kartu Tugas Awal
  tugasAwalExecEnd:  '2026-12-31', // akhir hari persiapan = tugasAwalEnd
  tugasAwalKontenStart:'2026-12-31', // penugasan pembuatan konten Tugas Awal (jadwal 13–20 DES dihapus); batas awal tetap 31 DES 2026. Bukan posting resmi dan tidak menyalakan penghitung posting/Studio
  warmupStart:       '2026-12-13', // PEMANASAN WORKOUT & RUNNING — catatan historis 13 DES 2026 (satu hari). Jadwal pemanasan Tugas Awal 12–19 DES dihapus & TIDAK dijadwalkan ulang. Hitungan TERPISAH dari Workout/Running resmi
  warmupEnd:         '2026-12-13', // Pemanasan hari terakhir (historis); 1 JAN 2027 = Workout/Running DAY 1 resmi
  contentStart:      '2027-01-04', // DAY 1 — POSTING KONTEN (Senin, 4 JAN 2027 = PROJECT DAY 4). 1 JAN 2027 = DAY 1 PROJECT, STUDIO, Kegiatan Sehari-hari, Workout, Running
  dailyActivityStart:'2027-01-01', // HARI 1 — KEGIATAN SEHARI-HARI (program rutin) = DAY 1 PROJECT
  workoutStart:      '2027-01-01', // WORKOUT — DAY 1 (= DAY 1 PROJECT). Dibaca MCFA_WORKOUT & program Barongsukma. 31 DES 2026 = PEMANASAN historis (warmupStart–warmupEnd), bukan Workout resmi
  studioStart:       '2027-01-01', // DAY 1 — M.C.F.A STUDIO = DAY 1 PROJECT (posting konten pertama menyusul 4 JAN 2027 = contentStart)
  projectEnd:        '2029-12-31', // akhir periode utama (hari terakhir)
  perfectPhaseStart: '2030-01-01', // awal FASE SEMPURNA (hari setelah projectEnd)
  growthStart:       '2027-02-01', // MILESTONE 3 — PERTUMBUHAN AKUN & BRANDING (akhir = projectEnd). JAN 2027 = persiapan fondasi (fase pondasi Studio); membangun konsistensi mulai FEB 2027. BUKAN Tahap 1/2/3. Monetisasi diuji bertahap mulai MAR 2027 (roadmap, bukan tanggal di sini)
  evalStart:         '2027-12-01', // MILESTONE 4 — EVALUASI BESAR (evaluasi akhir Tahap 1 = DES 2027; Milestone 5 = awal Tahap 3 diturunkan di bawah; satu-satunya sumber tanggal; dibaca index.html lewat data-mcfa-date)
  stage1End:         '2027-12-31', // SISTEM TAHAP 1/2/3 — Tahap 1 = projectStart s/d tanggal ini (365 hari)
  stage2End:         '2028-12-31'  // Tahap 2 akhir (366 hari, memuat 29 FEB 2028). Tahap 3 berakhir di projectEnd (365 hari)
  /* stage2Start & stage3Start TIDAK ditulis di sini: dihitung otomatis di bawah (hari setelah akhir tahap sebelumnya) */
}; c.runningStart = c.workoutStart; /* RUNNING — DAY 1 = tanggal yang SAMA dengan Workout (diturunkan, tidak bisa berbeda) */ c.stage2Start = mcfaAddDays(c.stage1End, 1); c.stage3Start = mcfaAddDays(c.stage2End, 1); c.legacyStart = c.stage3Start; /* MILESTONE 5 — IMPIAN & LEGACY = awal TAHAP 3 (1 JAN 2029: Kematangan, Optimalisasi, dan Legacy) — diturunkan, tidak bisa berbeda */ return c; })());

const MCFA_TZ = 'Asia/Jakarta', MCFA_TZ_OFFSET_MIN = 420;   /* satu-satunya zona waktu aplikasi (UTC+7 tetap) */

/* ── Parser & kalkulator tanggal (selalu local-midnight, bebas geser zona waktu) ── */
/* Validasi KETAT: hanya tanggal kalender yang benar-benar ada (31 FEB, 30 FEB, 29 FEB tahun biasa, bulan 13 → tidak sah). */
function mcfaIsValidIso(iso){
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(iso).trim()); if (!m) return false;
  const y = +m[1], mo = +m[2], d = +m[3]; if (mo < 1 || mo > 12 || d < 1) return false;
  return d <= new Date(Date.UTC(y, mo, 0)).getUTCDate();   /* hari terakhir bulan itu (kabisat otomatis benar) */
}
function mcfaParse(iso){                   // tanggal tidak sah → Invalid Date (TIDAK digeser diam-diam ke bulan berikutnya)
  if (!mcfaIsValidIso(iso)) return new Date(NaN);
  const p = String(iso).trim().split('-');
  return new Date(parseInt(p[0],10), parseInt(p[1],10)-1, parseInt(p[2],10));
}
function mcfaIso(d){
  return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
}
function mcfaAddDays(iso, n){              // ISO + n hari → ISO (local-midnight)
  const d = mcfaParse(iso);
  return mcfaIso(new Date(d.getFullYear(), d.getMonth(), d.getDate()+n));
}
function mcfaMidnight(d){ d = d || mcfaNowJakarta(); if (typeof d === 'string') d = mcfaParse(d); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function mcfaDaysBetween(a, b){            // selisih hari kalender (b − a)
  const A = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const B = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((B - A) / 86400000);
}
function mcfaDaysInclusive(startIso, endIso){ // jumlah hari inklusif
  return mcfaDaysBetween(mcfaParse(startIso), mcfaParse(endIso)) + 1;
}
function mcfaAgeOn(date){                  // umur penuh pada tanggal tertentu, dihitung dari birthDate
  const b = mcfaParse(MCFA_CORE.birthDate), d = mcfaMidnight(date);
  let age = d.getFullYear() - b.getFullYear();
  if (d.getMonth() < b.getMonth() || (d.getMonth() === b.getMonth() && d.getDate() < b.getDate())) age--;
  return age;
}

/* ── Formatter global — SEMUA tanggal yang terlihat user = HURUF KAPITAL ── */
const MCFA_MONTHS_UPPER = ['JANUARI','FEBRUARI','MARET','APRIL','MEI','JUNI','JULI','AGUSTUS','SEPTEMBER','OKTOBER','NOVEMBER','DESEMBER'];
const MCFA_DAYS_UPPER   = ['MINGGU','SENIN','SELASA','RABU','KAMIS','JUMAT','SABTU'];
function _mcfaToDate(x){ return (x instanceof Date) ? x : mcfaParse(x); }
function formatMonthUpper(x){ return MCFA_MONTHS_UPPER[_mcfaToDate(x).getMonth()]; }
function formatDayUpper(x){   return MCFA_DAYS_UPPER[_mcfaToDate(x).getDay()]; }
function formatDateUpper(x, withDay){      // '1 NOVEMBER 2026'  |  withDay → 'MINGGU, 1 NOVEMBER 2026'
  const d = _mcfaToDate(x);
  const s = d.getDate()+' '+formatMonthUpper(d)+' '+d.getFullYear();
  return withDay ? formatDayUpper(d)+', '+s : s;
}
/* Stempel waktu (ISO UTC 'Z' / instan) → '11 NOVEMBER 2026 · 10.30' selalu waktu dinding Asia/Jakarta, HURUF KAPITAL, bebas zona waktu perangkat.
   ISO tanggal saja ('YYYY-MM-DD') → hanya tanggal. noTime=true → tanpa jam. Tidak sah → ''. */
function formatStampUpper(iso, noTime){
  if (iso == null || iso === '') return '';
  const s = String(iso);
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return mcfaIsValidIso(s) ? formatDateUpper(s) : '';
  const ms = (iso instanceof Date) ? iso.getTime() : Date.parse(s);
  if (!isFinite(ms)) return '';
  const t = new Date(ms + MCFA_TZ_OFFSET_MIN*60000);
  const dateTxt = t.getUTCDate()+' '+MCFA_MONTHS_UPPER[t.getUTCMonth()]+' '+t.getUTCFullYear();
  return noTime ? dateTxt : dateTxt+' · '+('0'+t.getUTCHours()).slice(-2)+'.'+('0'+t.getUTCMinutes()).slice(-2);
}

/* ── Turunan utama ── */
const MCFA_DERIVED = ({
  projectTotalDays: mcfaDaysInclusive(MCFA_CORE.projectStart, MCFA_CORE.projectEnd), // 1.096 (1 JAN 2027 → 31 DES 2029, inklusif; memuat 29 FEB 2028)
  projectDayOf(date){                       // DAY ke-n (1 = projectStart); ≤0 = belum dimulai
    return mcfaDaysBetween(mcfaParse(MCFA_CORE.projectStart), mcfaMidnight(date)) + 1;
  },
  projectDaysLeft(date){                    // sisa hari inklusif, tidak pernah > total
    const from = Math.max(mcfaMidnight(date).getTime(), mcfaParse(MCFA_CORE.projectStart).getTime());
    return Math.max(0, mcfaDaysBetween(new Date(from), mcfaParse(MCFA_CORE.projectEnd)) + 1);
  },
  /* ── KEGIATAN SEHARI-HARI: HARI 1 = dailyActivityStart (1 JAN 2027 = PROJECT DAY 1) s/d projectEnd → 1.096 hari ── */
  dailyTotalDays: mcfaDaysInclusive(MCFA_CORE.dailyActivityStart, MCFA_CORE.projectEnd),
  dailyDayOf(date){                         // HARI ke-n Kegiatan Sehari-hari (1 = dailyActivityStart); ≤0 = belum dimulai
    return mcfaDaysBetween(mcfaParse(MCFA_CORE.dailyActivityStart), mcfaMidnight(date)) + 1;
  },
  dailyDaysLeft(date){                      // sisa hari program rutin (inklusif), tidak pernah > total
    const from = Math.max(mcfaMidnight(date).getTime(), mcfaParse(MCFA_CORE.dailyActivityStart).getTime());
    return Math.max(0, mcfaDaysBetween(new Date(from), mcfaParse(MCFA_CORE.projectEnd)) + 1);
  },
  /* ── POSTING KONTEN: DAY 1 posting = contentStart (4 JAN 2027 = PROJECT DAY 4) ── */
  /* Semua akun Studio: DAY 1 posting = contentStart (4 JAN 2027). Hitungan DAY tetap dari contentStart. */
  postStartOf(id){ return MCFA_CORE.contentStart; },   /* semua akun: DAY 1 posting = DAY 1 Studio */
  contentDayOf(date){ return mcfaDaysBetween(mcfaParse(MCFA_CORE.contentStart), mcfaMidnight(date)) + 1; },
  /* ── PEMANASAN (13 DES 2026 saja = catatan historis Pemanasan Day 1/1): hitungan TERPISAH dari Workout/Running resmi. 1 di dalam warmupStart–warmupEnd, selain itu 0 ── */
  warmupTotalDays: mcfaDaysInclusive(MCFA_CORE.warmupStart, MCFA_CORE.warmupEnd),
  warmupDayOf(date){ const d = mcfaMidnight(date), n = mcfaDaysBetween(mcfaParse(MCFA_CORE.warmupStart), d) + 1; return (n >= 1 && mcfaDaysBetween(d, mcfaParse(MCFA_CORE.warmupEnd)) >= 0) ? n : 0; },
  /* Irisan satu Tahap dengan program tertentu: kind 'daily' (mulai dailyActivityStart) | 'content' (mulai contentStart) | 'project'.
     Mengembalikan {start,end,days}; days = 0 bila Tahap itu berakhir sebelum program mulai. Satu sumber untuk penghitung tugas & kapasitas posting. */
  stageSpan(n, kind){
    const t = MCFA_STAGES[n-1]; if (!t) return {start:null, end:null, days:0};
    const from = kind === 'daily' ? MCFA_CORE.dailyActivityStart : kind === 'content' ? MCFA_CORE.contentStart : MCFA_CORE.projectStart;
    const start = (mcfaParse(from) > mcfaParse(t.start)) ? from : t.start;
    return {start:start, end:t.end, days:Math.max(0, mcfaDaysInclusive(start, t.end))};
  }
});

/* ── SISTEM TAHAP 1/2/3 — SATU daftar turunan dari MCFA_CORE (modul lain membaca ini / MCFA_TAHAP.def, tidak menulis tanggal sendiri) ──
   Tahap 1 = projectStart → stage1End · Tahap 2 = hari berikutnya → stage2End · Tahap 3 = hari berikutnya → projectEnd. Tidak ada celah, tidak tumpang tindih. */
const MCFA_STAGES = Object.freeze([
  {n:1, start:MCFA_CORE.projectStart, end:MCFA_CORE.stage1End},
  {n:2, start:MCFA_CORE.stage2Start,  end:MCFA_CORE.stage2End},
  {n:3, start:MCFA_CORE.stage3Start,  end:MCFA_CORE.projectEnd}
].map(function(t){ return Object.freeze({n:t.n, start:t.start, end:t.end, days:mcfaDaysInclusive(t.start, t.end)}); }));
/* Tahap berjalan pada tanggal tertentu: sebelum DAY 1 → 1, setelah projectEnd → 3 */
function mcfaStageOn(date){
  const d = mcfaMidnight(date);
  for (let i = 0; i < MCFA_STAGES.length; i++){ if (d <= mcfaParse(MCFA_STAGES[i].end)) return MCFA_STAGES[i].n; }
  return MCFA_STAGES[MCFA_STAGES.length-1].n;
}

/* ── NAMA, IDENTITAS, FOKUS & SUBFASE TAHAP 1/2/3 — SATU SUMBER (PROMPT 2, 8 DES 2026). Tanggal TIDAK ditulis di sini: selalu dari MCFA_STAGES.
   Halaman lain membaca MCFA_TAHAP_INFO bertahap; jangan menulis ulang nama tahap di modul lain. ── */
const MCFA_TAHAP_INFO = Object.freeze([
  Object.freeze({n:1, nama:'BIBIT DAN AKAR BARU',      judul:'Bibit dan Akar Baru',      pendek:'BIBIT',  identitas:'Pondasi & Pembentukan Diri',
    fokus:Object.freeze(['Memulai kehidupan baru','Membangun identitas','Memperkuat akar dan fondasi','Membangun karakter dan kebiasaan','Mempelajari kemampuan baru','Mempersiapkan seluruh sistem kehidupan']),
    subfase:Object.freeze(['Benih','Akar','Tunas'])}),
  Object.freeze({n:2, nama:'BATANG KOKOH DAN RANTING', judul:'Batang Kokoh dan Ranting', pendek:'BATANG', identitas:'Pertumbuhan & Pengembangan',
    fokus:Object.freeze(['Memperkuat kemampuan','Memperluas wawasan','Mengembangkan potensi','Memperluas koneksi dan pengalaman','Mengembangkan karya dan branding','Meningkatkan kualitas diri']),
    subfase:Object.freeze(['Akar Kuat','Batang','Ranting'])}),
  Object.freeze({n:3, nama:'DAUN DAN BUNGA',           judul:'Daun dan Bunga',           pendek:'BUNGA',  identitas:'Hasil & Perwujudan',
    fokus:Object.freeze(['Memperlihatkan hasil pertumbuhan','Meningkatkan kualitas karya','Mewujudkan target','Memperkuat pencapaian','Menghasilkan sesuatu yang bermanfaat','Mempersiapkan kontribusi yang lebih luas']),
    subfase:Object.freeze(['Daun','Bunga','Hasil'])})
]);

/* ── ROADMAP BULANAN M.C.F.A STUDIO · BRANDING · KARIER · MONETISASI 2027–2029 (Bagian 4) — SATU SUMBER ──
   36 bulan berurutan (JAN 2027 → DES 2029), 12 bulan per Tahap. Tahap tiap bulan dihitung dari MCFA_STAGES (bukan ditulis manual).
   Teks fokus = kata kunci perkembangan bulanan. 'mon' = TINGKAT MONETISASI yang menjadi fokus bulan itu (bertahap, BERSYARAT, bukan klaim hasil):
   persiapan → syarat → uji → awal → optimasi → kembang → stabil. Monetisasi baru boleh DIUJI mulai MAR 2027 dan hanya untuk akun yang memenuhi syarat platform & performanya.
   Tidak ada angka pendapatan/pertumbuhan di sini: target audiens/konten tetap dari MCFA_TAHAP (23-stage-system.js) dan dijabarkan proporsional per bulan oleh 32-career-growth-map.js. */
const MCFA_MON_LEVEL = Object.freeze({persiapan:'PERSIAPAN MONETISASI', syarat:'PEMENUHAN SYARAT', uji:'UJI COBA', awal:'PENDAPATAN AWAL', optimasi:'PENGOPTIMALAN', kembang:'PENGEMBANGAN SUMBER', stabil:'STABILITAS'});
const MCFA_ROADMAP = (function(){
  var B = [
   ['2027-01','persiapan',0,'Persiapan fondasi, identitas branding, optimasi profil akun, sistem produksi, dan mulai publikasi konten.'],
   ['2027-02','persiapan',1,'Membangun konsistensi, menguji format konten, mengenali audiens, dan mengevaluasi performa awal.'],
   ['2027-03','uji',0,'Mulai uji coba monetisasi secara bertahap jika sudah memenuhi persyaratan. Persiapkan affiliate, peluang kerja sama, dan sumber pendapatan awal.'],
   ['2027-04','uji',1,'Mengevaluasi hasil uji monetisasi dan memperbaiki strategi konten serta konversi.'],
   ['2027-05','uji',0,'Mengembangkan format konten yang terbukti berhasil dan meningkatkan kualitas produksi.'],
   ['2027-06','awal',1,'Evaluasi pertengahan tahun, analisis pendapatan, perkembangan audiens, dan efektivitas setiap akun.'],
   ['2027-07','optimasi',0,'Mulai meningkatkan skala pada akun dan jenis konten yang sudah menunjukkan hasil.'],
   ['2027-08','optimasi',0,'Memperkuat distribusi konten, identitas merek, dan peluang kerja sama.'],
   ['2027-09','optimasi',0,'Mengoptimalkan produksi, mempertahankan performa, dan memperbaiki efisiensi monetisasi.'],
   ['2027-10','optimasi',0,'Memperkuat sumber penghasilan yang sudah terbukti dan mengembangkan strategi bisnis.'],
   ['2027-11','optimasi',0,'Konsolidasi sistem konten, branding, penghasilan, dan pengelolaan keuangan.'],
   ['2027-12','optimasi',1,'Evaluasi akhir Tahap 1, rekapitulasi pencapaian, dan persiapan memasuki Tahap 2.'],
   ['2028-01','optimasi',0,'Memperbaiki sistem kerja berdasarkan hasil Tahap 1.'],
   ['2028-02','optimasi',0,'Memperkuat konsistensi dan standar kualitas setiap akun.'],
   ['2028-03','optimasi',0,'Mengoptimalkan sumber penghasilan yang telah terbukti.'],
   ['2028-04','kembang',0,'Mengembangkan variasi monetisasi dan peluang produk.'],
   ['2028-05','kembang',0,'Memperkuat kerja sama dan jaringan bisnis.'],
   ['2028-06','kembang',1,'Evaluasi pertengahan tahun dan efektivitas seluruh sumber pendapatan.'],
   ['2028-07','kembang',0,'Mengembangkan skala produksi secara selektif.'],
   ['2028-08','optimasi',0,'Memperkuat akun dengan performa terbaik.'],
   ['2028-09','optimasi',0,'Mengoptimalkan konversi, audiens, dan efisiensi operasional.'],
   ['2028-10','optimasi',0,'Memperkuat profitabilitas dan sistem keuangan.'],
   ['2028-11','stabil',0,'Konsolidasi ekosistem kreatif dan bisnis.'],
   ['2028-12','stabil',1,'Evaluasi akhir Tahap 2 dan persiapan Tahap 3.'],
   ['2029-01','optimasi',0,'Memulai tahap pematangan seluruh sistem.'],
   ['2029-02','stabil',0,'Mempertahankan konsistensi dan kualitas operasional.'],
   ['2029-03','stabil',0,'Memperkuat loyalitas audiens dan hubungan dengan pelanggan.'],
   ['2029-04','kembang',0,'Mengembangkan akun dan sumber penghasilan terbaik.'],
   ['2029-05','kembang',0,'Memperkuat produk, aset kreatif, dan identitas merek.'],
   ['2029-06','stabil',1,'Evaluasi pertengahan tahun dan efektivitas keseluruhan sistem.'],
   ['2029-07','optimasi',0,'Meningkatkan efisiensi operasional dan pengelolaan waktu.'],
   ['2029-08','stabil',0,'Memperkuat sistem kerja yang dapat berjalan secara berkelanjutan.'],
   ['2029-09','stabil',0,'Mengurangi ketergantungan pada satu sumber penghasilan dan memperkuat ketahanan bisnis.'],
   ['2029-10','stabil',0,'Konsolidasi akhir seluruh akun, karya, dan pencapaian.'],
   ['2029-11','stabil',0,'Persiapan evaluasi akhir dan penyusunan arah jangka panjang.'],
   ['2029-12','stabil',1,'Evaluasi final, rekapitulasi seluruh perjalanan, penyelesaian Tahap 3, dan penutupan periode utama M.C.F.A PROJECT.']
  ];
  var bulan = B.map(function(b){ var n = MCFA_STAGES.filter(function(t){ return b[0] + '-01' >= t.start && b[0] + '-01' <= t.end; })[0]; return Object.freeze({ym:b[0], n:n ? n.n : 0, mon:b[1], eval:!!b[2], fokus:b[3]}); });
  var stages = Object.freeze([
    Object.freeze({n:1, judul:'FONDASI DAN PERTUMBUHAN AWAL', rentang:'Januari – Desember 2027', fokus:'Membangun fondasi, memulai eksekusi, mengembangkan identitas, membangun audiens, dan mulai menguji monetisasi.', dasar:'Fondasi Tahap 1 menjadi dasar Tahap 2.'}),
    Object.freeze({n:2, judul:'PENGEMBANGAN DAN PENGUATAN', rentang:'Januari – Desember 2028', fokus:'Meningkatkan kualitas, memperkuat sistem produksi, mengembangkan sumber penghasilan, serta mengoptimalkan akun dan merek yang sudah memiliki fondasi.', dasar:'Dibangun di atas hasil Tahap 1; hasilnya menjadi dasar Tahap 3.'}),
    Object.freeze({n:3, judul:'KEMATANGAN, OPTIMALISASI, DAN LEGACY', rentang:'Januari – Desember 2029', fokus:'Mematangkan seluruh sistem, meningkatkan keberlanjutan bisnis, memperkuat identitas, dan mempersiapkan hasil jangka panjang.', dasar:'Mematangkan hasil Tahap 2 dan menutup periode utama M.C.F.A PROJECT.'})
  ]);
  return Object.freeze({stages:stages, bulan:Object.freeze(bulan), level:MCFA_MON_LEVEL,
    catatan:'Monetisasi bertahap dan bersyarat: hanya untuk akun yang memenuhi persyaratan platform dan performanya, tanpa jaminan angka pendapatan atau pertumbuhan. Target di atas dapat dievaluasi dan disesuaikan.'});
})();

/* ── Isi naratif enam fase (tanggal/umur/durasi tetap dihitung dari MCFA_CORE) ── */
const LIFE_PHASE_TEXT = {
 'bibit-awal':{meaning:'Ini adalah titik awal seluruh perjalanan. Belum ada M.C.F.A PROJECT, belum ada M.C.F.A STUDIO, belum ada identitas yang dibangun secara sadar — hanya seorang anak yang baru memulai kehidupan. Bibit belum tahu akan menjadi pohon seperti apa; ia hanya mulai hidup.',
  focus:['kelahiran','keluarga','masa kanak-kanak','pengalaman awal','lingkungan pertama','pembentukan dasar karakter','mengenal kasih sayang','mengenal dunia pertama kali'],
  metaphor:'BIBIT BARU DITANAM.',narasi:'Sebelum menjadi siapa pun, seseorang terlebih dahulu hanya menjadi sebuah kehidupan kecil yang baru dimulai.',next:'kehidupan dimulai'},
 'pertumbuhan':{meaning:'Bibit mulai tumbuh dan dunia menjadi lebih luas. Fase ini adalah proses mengenal dunia sebelum benar-benar mengenal diri sendiri. Batang mulai terlihat, tetapi akar belum cukup dalam.',
  focus:['sekolah','lingkungan','teman','hubungan sosial','impian','cinta','konflik','kegagalan','keinginan','persaingan','kehidupan','realitas'],
  metaphor:'MENGENAL DUNIA SEBELUM BENAR-BENAR MENGENAL DIRI SENDIRI.',narasi:'Dunia mulai terbuka. Semakin banyak yang dikenal, semakin banyak pula yang harus dipahami.',next:'dunia mulai dikenal'},
 'akar':{meaning:'Salah satu fase paling penting — bukan sekadar “fase buruk”, melainkan FASE MENCARI FONDASI. Banyak hal diuji dan runtuh. Kalimat “di sini sampai pohon mati” dimaknai sebagai berakhirnya bentuk kehidupan lama, bukan kematian secara literal. Di permukaan pertumbuhan nyaris tak terlihat; di bawah tanah, akar berusaha menemukan tempat untuk bertahan.',
  focus:['keluarga','percintaan','masa depan','ekonomi','arah hidup','harapan','hubungan','identitas','kepercayaan diri','impian'],
  extra:'SEMPIT. GELAP. SUNYI. — KEGAGALAN MENJADI DATA. KEHILANGAN MENJADI PELAJARAN. KEGELAPAN MENJADI TEMPAT MENCARI FONDASI.',
  narasi:'Ada masa ketika pertumbuhan tidak terlihat sama sekali. Bukan karena kehidupan berhenti, tetapi karena akar sedang mencari tempat untuk bertahan.',next:'fondasi mulai dicari'},
 'penyembuhan':{meaning:'Setelah masa akar yang panjang, kehidupan tidak langsung dibangun dari nol. Pertama-tama, akar harus diselamatkan. Masih ada luka, masih ada bekas luka — tetapi sekarang luka itu mulai dipahami. Konsepnya: sembuh sambil tumbuh; menerima, memaafkan, dan berterima kasih.',
  focus:['mempelajari luka batin','evaluasi diri','memahami pola diri','menerima','memaafkan','berterima kasih','membangun kembali kepercayaan diri','memperbaiki hubungan dengan Allah','mempersiapkan fondasi baru'],
  extra:'AKHIR FASE · '+formatDateUpper(mcfaAddDays(MCFA_CORE.projectStart,-1))+' · LALU DAY 1 — '+formatDateUpper(MCFA_CORE.projectStart)+' · USIA '+mcfaAgeOn(mcfaParse(MCFA_CORE.projectStart))+' TAHUN · BIBIT BARU.',
  narasi:'Penyembuhan bukan berarti masa lalu tidak pernah terjadi. Penyembuhan berarti masa lalu tidak lagi menjadi satu-satunya arah kehidupan.',next:'akar yang terluka mulai dipulihkan'},
 'bibit-baru':{meaning:'Fase utama M.C.F.A PROJECT dan M.C.F.A STUDIO. DAY 1 bukan sekadar memulai project, melainkan memulai kehidupan baru dengan kesadaran: dari memahami menjadi melakukan, dari mengevaluasi menjadi membangun, dari bertahan menjadi bertumbuh. M.C.F.A PROJECT adalah laboratorium kehidupan.',
  focus:['identitas baru','disiplin','spiritual','fisik','mental','emosional','intelektual','ilmu','keuangan','branding','project','studio','karya','kreativitas','konsistensi','eksekusi','kontribusi'],
  extra:'PENGALAMAN → DATA → EVALUASI → PERBAIKAN → EKSEKUSI → PERTUMBUHAN. Belajar sambil berjalan. Sembuh sambil tumbuh. Menciptakan sambil menjadi.',
  narasi:'Kali ini bukan sekadar tumbuh. Kali ini aku tahu ke arah mana aku ingin tumbuh.',next:'kehidupan baru mulai ditanam'},
 'sempurna':{meaning:'“Sempurna” bukan berarti tanpa kekurangan, melainkan UTUH. Pohon telah memiliki akar, batang, ranting, daun, bunga, buah, dan tempat berteduh; manusia telah memiliki pengalaman, luka, ilmu, prinsip, identitas, karya, tanggung jawab, arah, tujuan, dan kontribusi. Ini bukan game over, melainkan bab baru: dari membangun diri menjadi menggunakan diri yang telah dibangun untuk memberi manfaat.',
  focus:['pengalaman','ilmu','prinsip','identitas','karya','tanggung jawab','arah','kontribusi'],
  extra:'STATUS: BERKELANJUTAN',narasi:'Menjadi utuh bukan berarti berhenti tumbuh. Menjadi utuh berarti mampu terus tumbuh sambil memberi kehidupan bagi sekitar.',next:'pohon menjadi utuh dan mulai memberi teduh'}
};

/* ── Enam fase kehidupan: struktur & tanggal + narasi ── */
const LIFE_PHASES = (function(){
  const raw = [
    {no:'01', key:'bibit-awal',  title:'FASE BIBIT AWAL',  subtitle:'FASE KELAHIRAN',                          identity:'MUHAMMAD CAHYA FATHUL ADZIM', start:'2004-11-21', end:'2010-11-20'},
    {no:'02', key:'pertumbuhan', title:'FASE PERTUMBUHAN', subtitle:'BELAJAR MENGENAL DUNIA LUAR',             identity:'MOCH. CAHYA FATHUL ADZIM',    start:'2010-11-21', end:'2022-11-20'},
    {no:'03', key:'akar',        title:'FASE AKAR',        subtitle:'MENCARI FONDASI — SEMPIT, GELAP, DAN SUNYI', identity:'CAHYA FATHUL ADZIM',       start:'2022-11-21', end:'2025-11-20'},
    {no:'04', key:'penyembuhan', title:'FASE PENYEMBUHAN', subtitle:'PENYEMBUHAN AKAR YANG MATI',              identity:'FATHUL ADZIM',                start:'2025-11-21', end:mcfaAddDays(MCFA_CORE.projectStart,-1)},
    {no:'05', key:'bibit-baru',  title:'FASE BIBIT BARU',  subtitle:'BIBIT YANG LEBIH FRESH, LEBIH BAHAGIA, DAN LEBIH SIAP TUMBUH', identity:'MC. FATHUL ADZIM', start:MCFA_CORE.projectStart, end:MCFA_CORE.projectEnd},
    {no:'06', key:'sempurna',    title:'FASE SEMPURNA',    subtitle:'UTUH — MEMBERI TEDUH',                    identity:'MC. FATHUL ADZIM', subIdentity:'M.C.F.A FOUNDER', start:MCFA_CORE.perfectPhaseStart, end:null}
  ];
  return raw.map(function(p){
    return Object.freeze(Object.assign({}, p, LIFE_PHASE_TEXT[p.key], {
      days:     p.end ? mcfaDaysInclusive(p.start, p.end) : null,   // null = SELANJUTNYA
      ageStart: mcfaAgeOn(mcfaParse(p.start)),
      ageEnd:   p.end ? mcfaAgeOn(mcfaParse(p.end)) : null,
      endLabel: p.end ? formatDateUpper(p.end) : 'SELANJUTNYA'
    }));
  });
})();
function mcfaPhaseOn(date){                // fase aktif pada tanggal tertentu
  const t = mcfaMidnight(date).getTime();
  for (let i = LIFE_PHASES.length-1; i >= 0; i--) { if (t >= mcfaParse(LIFE_PHASES[i].start).getTime()) return LIFE_PHASES[i]; }
  return LIFE_PHASES[0];
}
/* Milestone umur 1–25 TAHUN, otomatis dari birthDate */
const MCFA_AGE_MILESTONES = (function(){
  const b = mcfaParse(MCFA_CORE.birthDate), out = [];
  for (let n = 1; n <= 25; n++) { const d = new Date(b.getFullYear()+n, b.getMonth(), b.getDate()); out.push({age:n, date:mcfaIso(d), label:formatDateUpper(d)}); }
  return out;
})();
/* ── Binder: elemen bertanda data-mcfa-date / data-mcfa-days selalu membaca MCFA_CORE ── */
function mcfaBindDates(root){
  const r = root || document;
  r.querySelectorAll('[data-mcfa-date]').forEach(function(el){
    const k = el.getAttribute('data-mcfa-date');
    if (MCFA_CORE[k]) el.textContent = formatDateUpper(MCFA_CORE[k]);
  });
  r.querySelectorAll('[data-mcfa-days="total"]').forEach(function(el){
    el.textContent = MCFA_DERIVED.projectTotalDays.toLocaleString('id-ID');
  });
  /* BULAN PERTAMA (REVISI 12 DES): jumlah hari diturunkan dari MCFA_CORE — (kunci firstMonth/eval/prep tidak lagi dipakai index.html sejak REVISI 20 DES; dibiarkan aman karena tidak menulis angka ≤ 0) */
  r.querySelectorAll('[data-mcfa-days]').forEach(function(el){
    const k = el.getAttribute('data-mcfa-days'), C = MCFA_CORE;
    const v = k === 'firstMonth' ? mcfaDaysInclusive(C.projectStart, C.tugasAwalEnd) : k === 'eval' ? mcfaDaysInclusive(C.projectStart, C.tugasAwalEvalEnd) : k === 'prep' ? mcfaDaysInclusive(C.tugasAwalExecStart, C.tugasAwalExecEnd) : null;
    if (v !== null && v >= 1) el.textContent = String(v);   /* jangan menulis hari ≤ 0 (rentang lama sebelum DAY 1 dirombak di Bagian 5) */
  });
  r.querySelectorAll('[data-mcfa-span]').forEach(function(el){ const k=el.getAttribute('data-mcfa-span'); if(!(k in MCFA_CORE)) return; el.textContent = MCFA_CORE[k] ? formatDateUpper(MCFA_CORE[k])+' – '+formatDateUpper(MCFA_CORE.projectEnd) : 'BELUM DITENTUKAN'; });
  r.querySelectorAll('[data-mcfa-age]').forEach(function(el){
    const k = el.getAttribute('data-mcfa-age');
    if (MCFA_CORE[k]) el.textContent = mcfaAgeOn(mcfaParse(MCFA_CORE[k]));
  });
}
/* Tanggal hari ini (Asia/Jakarta) sebagai 'YYYY-MM-DD' — SATU-SATUNYA sumber 'tanggal hari ini' berbentuk teks; modul lain memanggil ini, bukan menulis ulang Intl.DateTimeFormat. */
function mcfaTodayIso(){ return mcfaIso(mcfaNowJakarta()); }
/* Asia/Jakarta = UTC+7 TETAP (tanpa DST). Dihitung dari jam UTC + 7 jam, sehingga hasilnya sama di perangkat berzona waktu apa pun
   dan tidak bergantung pada dukungan Intl di WebView. Hasil: Date tengah malam LOKAL dengan komponen tanggal Jakarta (aman untuk mcfaIso). */
function mcfaJakartaParts(){                // {y,m,d,h,mi,s} waktu dinding Jakarta saat ini
  const t = new Date(Date.now() + MCFA_TZ_OFFSET_MIN*60000);
  return {y:t.getUTCFullYear(), m:t.getUTCMonth()+1, d:t.getUTCDate(), h:t.getUTCHours(), mi:t.getUTCMinutes(), s:t.getUTCSeconds()};
}
function mcfaNowJakarta(){ const p = mcfaJakartaParts(); return new Date(p.y, p.m-1, p.d); }
function mcfaAgeCycle(now, forAge){
  const b = mcfaParse(MCFA_CORE.birthDate), cur = mcfaAgeOn(now), age = (forAge==null ? cur : forAge), y = b.getFullYear()+age;
  const start = new Date(y,b.getMonth(),b.getDate()), next = new Date(y+1,b.getMonth(),b.getDate());
  const total = mcfaDaysBetween(start,next), done = mcfaDaysBetween(start,now);
  return {age:age, cur:cur, start:start, next:next, end:new Date(y+1,b.getMonth(),b.getDate()-1),
          total:total, done:done, left:mcfaDaysBetween(now,next), toStart:mcfaDaysBetween(now,start),
          pct: age<cur ? 100 : age>cur ? 0 : Math.min(100,Math.max(0,done/total*100))};
}
function mcfaAgePhaseLabel(c, now){
  const first = mcfaParse(LIFE_PHASES[0].start), ref = c.age===c.cur ? now : c.start;
  if (c.end < first) return 'SEBELUM PERJALANAN M.C.F.A';
  const ph = mcfaPhaseOn(ref < first ? first : ref); return ph.title+' · '+ph.identity;
}
/* Usia yang titik tengah siklusnya (21 NOV – 20 NOV) jatuh di dalam periode proyek = TAHAP yang sama: usia 22 = Tahap 1, 23 = Tahap 2, 24 = Tahap 3.
   Diturunkan dari tanggal (mcfaStageOn) dan MCFA_TAHAP_INFO — bukan ditulis ulang. Usia lain → null. */
function mcfaAgeStage(c){
  /* Tahap berbasis tahun kalender (1 JAN–31 DES) sedangkan siklus usia 21 NOV–20 NOV: siklus dipetakan ke Tahap yang memuat TITIK TENGAH siklus
     (usia 22 → Tahap 1, 23 → Tahap 2, 24 → Tahap 3; titik tengah di luar periode proyek → null). */
  const s0 = mcfaParse(MCFA_CORE.projectStart), e0 = mcfaParse(MCFA_CORE.projectEnd);
  const mid = new Date(c.start.getFullYear(), c.start.getMonth(), c.start.getDate() + Math.floor(c.total/2));
  if (mid < s0 || mid > e0) return null;
  return MCFA_TAHAP_INFO[mcfaStageOn(mid)-1] || null;
}
function mcfaAgeChips(box, cur, sel, onPick){
  box.innerHTML = '';
  for (let n = 0; n <= 25; n++){
    const d = document.createElement('button'); d.type = 'button';
    d.className = 'mcfa-chip'+(n<cur?' is-past':n===cur?' is-now':n===cur+1?' is-next':'')+(n===sel?' is-sel':'');
    d.textContent = n; d.setAttribute('aria-label','Usia '+n+' tahun');
    d.addEventListener('click', function(e){ e.stopPropagation(); onPick(n); });
    box.appendChild(d);
  }
  const t = box.querySelector('.is-sel') || box.querySelector('.is-now');
  if (t) box.scrollLeft = Math.max(0, t.offsetLeft - box.clientWidth/2 + t.offsetWidth/2);
}
function mcfaRenderAge(){
  const now = mcfaNowJakarta(), c = mcfaAgeCycle(now), age = c.age;
  const set = function(id,v){ const e=document.getElementById(id); if(e) e.textContent=v; };
  set('mcfa-age-now', age+' TAHUN');
  set('mcfa-age-next', 'ULANG TAHUN KE-'+(age+1)+' · '+formatDateUpper(c.next)+' · SISA '+c.left.toLocaleString('id-ID')+' HARI');
  const ph = mcfaPhaseOn(now); set('mcfa-age-phase', ph.title+' · '+ph.identity);
  const box = document.getElementById('mcfa-age-chips'); if(!box) return;
  mcfaAgeChips(box, age, null, function(n){ mcfaOpenAge(n); });
}
function mcfaFillAge(n){
  const now = mcfaNowJakarta(), c = mcfaAgeCycle(now, n), F = formatDateUpper, b = mcfaParse(MCFA_CORE.birthDate), cur = c.cur;
  const m = document.getElementById('mcfa-age-modal'); if (!m) return;
  const st = n<cur ? 'USIA YANG SUDAH DILALUI' : n===cur ? 'USIA SAAT INI' : n===cur+1 ? 'USIA BERIKUTNYA' : 'USIA MENDATANG';
  const row = function(cls,t,d){ return '<div class="mcfa-am-row '+cls+'"><div class="mcfa-am-n">'+t+'</div><div class="mcfa-am-d">'+d+'</div></div>'; };
  const tg = function(x){ const t = mcfaAgeStage(x); return t ? ' · TAHAP '+t.n : ''; };
  const rng = function(k){ const x = mcfaAgeCycle(now,k); return F(x.start)+' — '+F(x.end)+tg(x); };
  let rows = '';
  if (n>0) rows += row('', (n-1)+' TAHUN', rng(n-1));
  if (n>cur) rows += row('is-cd', c.toStart.toLocaleString('id-ID')+' HARI MENUJU', n+' TAHUN · '+F(c.start));
  rows += row('is-now', n+' TAHUN', F(c.start)+' — '+F(c.end)+tg(c));
  if (n===cur) rows += row('is-cd', c.left.toLocaleString('id-ID')+' HARI MENUJU', (n+1)+' TAHUN · '+F(c.next));
  if (n<cur) rows += row('is-cd', 'SELESAI '+(-mcfaDaysBetween(now,c.next)+0).toLocaleString('id-ID')+' HARI LALU', (n+1)+' TAHUN DIMULAI '+F(c.next));
  if (n<25) rows += row('', (n+1)+' TAHUN', rng(n+1));
  const cell = function(k,v){ return '<div><span>'+k+'</span><b>'+v+'</b></div>'; };
  const grid = n===cur
    ? cell('TANGGAL LAHIR',F(b))+cell('ULANG TAHUN BERIKUTNYA',F(c.next))+cell('USIA BERIKUTNYA',(n+1)+' TAHUN')+cell('SISA MENUJU ULANG TAHUN',c.left.toLocaleString('id-ID')+' HARI')
    : cell('TANGGAL LAHIR',F(b))+cell('USIA '+n+' DIMULAI',F(c.start))+cell('USIA '+n+' BERAKHIR',F(c.end))+cell('LAMA USIA INI',c.total+' HARI');
  const bar = n===cur ? c.done.toLocaleString('id-ID')+' DARI '+c.total.toLocaleString('id-ID')+' HARI · USIA BERJALAN' : n<cur ? 'SELESAI · '+c.total+' HARI' : 'BELUM DIMULAI · '+c.total+' HARI';
  m.querySelector('.mcfa-am-body').innerHTML =
    '<div class="mcfa-am-hero"><div class="mcfa-am-k">'+st+'</div><div class="mcfa-am-big">'+n+' TAHUN</div>'+
    '<div class="mcfa-am-s">LAHIR · '+F(b)+' · TAHUN '+c.start.getFullYear()+'–'+c.end.getFullYear()+'</div>'+
    '<div class="mcfa-am-bar" aria-hidden="true"><i style="width:'+c.pct.toFixed(1)+'%"></i></div><div class="mcfa-am-s">'+bar+'</div>'+
    '<div class="mcfa-am-s">'+mcfaAgePhaseLabel(c,now)+'</div>'+(mcfaAgeStage(c) ? '<div class="mcfa-am-s">TAHAP '+mcfaAgeStage(c).n+' · '+mcfaAgeStage(c).nama+' · '+mcfaAgeStage(c).identitas.replace(/&/g,'&amp;')+'</div>' : '')+'</div>'+
    '<div class="mcfa-am-tl">'+rows+'</div><div class="mcfa-am-grid">'+grid+'</div>';
  mcfaAgeChips(m.querySelector('.mcfa-am-rail'), cur, n, mcfaFillAge);
}
function mcfaOpenAge(n){
  const cur = mcfaAgeOn(mcfaNowJakarta());
  let m = document.getElementById('mcfa-age-modal');
  if (!m){
    m = document.createElement('div'); m.id = 'mcfa-age-modal'; m.className = 'mcfa-am';
    m.setAttribute('role','dialog'); m.setAttribute('aria-modal','true'); m.setAttribute('aria-labelledby','mcfa-am-t');
    m.addEventListener('click', function(e){ if (e.target === m) mcfaCloseAge(); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') mcfaCloseAge(); });
    document.body.appendChild(m);
  }
  m.innerHTML = '<div class="mcfa-am-sheet"><div class="mcfa-am-head"><div id="mcfa-am-t" class="mcfa-am-title">PERJALANAN USIA</div>'+
    '<button type="button" class="mcfa-am-x" onclick="mcfaCloseAge()" aria-label="Tutup"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'+
    '<div class="mcfa-chips mcfa-am-rail"></div><div class="mcfa-am-body"></div></div>';
  mcfaFillAge(n==null ? cur : n);
  document.body.classList.add('mcfa-am-lock');
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ m.classList.add('on'); var r=m.querySelector('.mcfa-am-rail'), t=r.querySelector('.is-sel'); if(t) r.scrollLeft=Math.max(0,t.offsetLeft-r.clientWidth/2+t.offsetWidth/2); }); });
}
function mcfaCloseAge(){
  const m = document.getElementById('mcfa-age-modal'); if (!m) return;
  m.classList.remove('on'); document.body.classList.remove('mcfa-am-lock');
  setTimeout(function(){ if (!m.classList.contains('on')) m.innerHTML = ''; }, 320);
}
/* Status proyek pada tanggal tertentu (DAY 1 DALAM n HARI → DAY n → FASE SEMPURNA) */
MCFA_DERIVED.projectStatus = function(date){
  const d = mcfaMidnight(date), pS = mcfaParse(MCFA_CORE.projectStart), pE = mcfaParse(MCFA_CORE.projectEnd);
  if (d < pS) return 'DAY 1 DALAM '+mcfaDaysBetween(d, pS).toLocaleString('id-ID')+' HARI';
  if (d <= pE){ const n = MCFA_DERIVED.projectDayOf(d); return n === 1 ? 'DAY 1 — HARI INI DIMULAI' : 'DAY '+n.toLocaleString('id-ID')+' · BERJALAN'; }
  return 'FASE SEMPURNA';
};
/* ── TAHAP 7: STATUS OPERASIONAL (semua dibaca dari MCFA_CORE; tidak ada tanggal terpisah) ──
   studioDayOf(tgl)  = DAY ke-n M.C.F.A STUDIO (1 = studioStart = 1 JAN 2027 = DAY 1 PROJECT); ≤ 0 = Studio belum aktif.
   studioState(tgl)  = {state:'before'|'active', day, phase:'none'|'pondasi'|'growth', label, phaseLabel}
                       phase 'growth' mulai growthStart (1 FEB 2027) = PERTUMBUHAN AKUN & BRANDING. Monetisasi TIDAK dimulai otomatis dari tanggal ini: bertahap & bersyarat per MCFA_ROADMAP (uji coba paling cepat MAR 2027).
   tugasAwalState(tgl) = 'active' (setelah treatmentEnd s/d tugasAwalEnd = 31 DES 2026) | 'ended' (setelah tugasAwalEnd) | 'before' (s/d treatmentEnd) */
MCFA_DERIVED.studioDayOf = function(date){ return mcfaDaysBetween(mcfaParse(MCFA_CORE.studioStart), mcfaMidnight(date)) + 1; };
MCFA_DERIVED.studioState = function(date){
  const d = mcfaMidnight(date), n = MCFA_DERIVED.studioDayOf(d);
  if (n < 1){ const left = -n + 1; return {state:'before', day:0, phase:'none', label:'STUDIO BELUM AKTIF · DAY 1 DALAM '+left.toLocaleString('id-ID')+' HARI', phaseLabel:'BELUM AKTIF'}; }
  const grow = !!MCFA_CORE.growthStart && d >= mcfaParse(MCFA_CORE.growthStart);
  return {state:'active', day:n, phase: grow ? 'growth' : 'pondasi',
          label: n === 1 ? 'STUDIO DAY 1 — RESMI DIMULAI' : 'STUDIO DAY '+n.toLocaleString('id-ID')+' · AKTIF',
          phaseLabel: grow ? 'PERTUMBUHAN AKUN & BRANDING' : 'STUDIO RESMI · PONDASI KONTEN'};
};
MCFA_DERIVED.tugasAwalState = function(date){
  const d = mcfaMidnight(date);
  if (d <= mcfaParse(MCFA_CORE.treatmentEnd)) return 'before';   /* Tugas Awal berjalan setelah masa pengobatan, SEBELUM DAY 1 proyek (pengecualian khusus) */
  return d <= mcfaParse(MCFA_CORE.tugasAwalEnd) ? 'active' : 'ended';
};
/* Validasi otomatis terhadap spesifikasi (hasil di console) */
function mcfaSelfCheck(){
  const bad=[], eq=function(l,a,b){ if(a!==b) bad.push(l+': '+a+' ≠ '+b); };
  const P=mcfaParse, C=MCFA_CORE, D=MCFA_DERIVED, DI=mcfaDaysInclusive, DB=mcfaDaysBetween;
  /* ── PERIODE RESMI: 1 JAN 2027 – 31 DES 2029 ── */
  eq('total hari', D.projectTotalDays, 1096);
  eq('project mulai', C.projectStart, '2027-01-01'); eq('project berakhir', C.projectEnd, '2029-12-31');
  eq('DAY 1 PROJECT = STUDIO = Kegiatan Sehari-hari = Workout = Running = 1 JAN 2027', [C.projectStart,C.studioStart,C.dailyActivityStart,C.workoutStart,C.runningStart].join('|'), Array(5).fill('2027-01-01').join('|'));
  eq('DAY 1 posting konten = 4 JAN 2027', C.contentStart, '2027-01-04');
  eq('DAY 1 posting = 3 hari setelah DAY 1 project', DB(P(C.projectStart), P(C.contentStart)), 3);
  eq('pengobatan berakhir (fakta historis)', C.treatmentEnd, '2026-10-31'); eq('keuangan mulai', C.financeStart, '2026-01-01');
  eq('tanggal lahir resmi', C.birthDate, '2004-11-21');
  eq('DAY 1 = 1 JAN 2027', D.projectDayOf(P('2027-01-01')), 1);
  eq('31 DES 2026 = DAY 0 (bukan hari program)', D.projectDayOf(P('2026-12-31')), 0);
  eq('DAY akhir = 1.096', D.projectDayOf(P(C.projectEnd)), 1096);
  eq('29 FEB 2028 = DAY 425', D.projectDayOf(P('2028-02-29')), 425);
  eq('1 JAN 2028 = DAY 366', D.projectDayOf(P('2028-01-01')), 366);
  eq('1 JAN 2029 = DAY 732', D.projectDayOf(P('2029-01-01')), 732);
  eq('sisa hari pada DAY 1 = 1.096', D.projectDaysLeft(P('2027-01-01')), 1096); eq('sisa hari pada hari terakhir = 1', D.projectDaysLeft(P(C.projectEnd)), 1);
  /* ── KEGIATAN SEHARI-HARI & POSTING ── */
  eq('total hari kegiatan sehari-hari', D.dailyTotalDays, 1096); eq('HARI 1 kegiatan harian', D.dailyDayOf(P(C.dailyActivityStart)), 1); eq('HARI terakhir kegiatan harian', D.dailyDayOf(P(C.projectEnd)), 1096);
  eq('31 DES 2026 bukan hari program rutin (HARI 0)', D.dailyDayOf(P('2026-12-31')), 0);
  eq('DAY 1 posting', D.contentDayOf(P(C.contentStart)), 1); eq('3 JAN 2027 belum hari posting (CONTENT DAY 0)', D.contentDayOf(P('2027-01-03')), 0); eq('1 JAN 2027 = CONTENT DAY -2', D.contentDayOf(P('2027-01-01')), -2);
  eq('semua akun posting mulai DAY 1', D.postStartOf('mcfa')+'|'+D.postStartOf('okk'), '2027-01-04|2027-01-04');
  eq('hari harian per tahap', [1,2,3].map(function(n){ return D.stageSpan(n,'daily').days; }).join('+'), '365+366+365');
  eq('hari posting Tahap 1 (4 JAN – 31 DES 2027)', D.stageSpan(1,'content').days, 362); eq('hari posting Tahap 2/3 penuh', D.stageSpan(2,'content').days+'+'+D.stageSpan(3,'content').days, '366+365');
  /* ── TAHAP 1/2/3 (tahun kalender, tanpa celah/tumpang tindih) ── */
  eq('Tahap 1 = 1 JAN – 31 DES 2027', MCFA_STAGES[0].start+'|'+MCFA_STAGES[0].end, '2027-01-01|2027-12-31');
  eq('Tahap 2 = 1 JAN – 31 DES 2028', MCFA_STAGES[1].start+'|'+MCFA_STAGES[1].end, '2028-01-01|2028-12-31');
  eq('Tahap 3 = 1 JAN – 31 DES 2029', MCFA_STAGES[2].start+'|'+MCFA_STAGES[2].end, '2029-01-01|2029-12-31');
  eq('hari Tahap 1', DI(C.projectStart, C.stage1End), 365); eq('hari Tahap 2 (memuat 29 FEB 2028)', DI(C.stage2Start, C.stage2End), 366); eq('hari Tahap 3', DI(C.stage3Start, C.projectEnd), 365);
  eq('Tahap 1→2 berurutan', DB(P(C.stage1End), P(C.stage2Start)), 1); eq('Tahap 2→3 berurutan', DB(P(C.stage2End), P(C.stage3Start)), 1);
  eq('Tahap 2 mulai = akhir Tahap 1 + 1', C.stage2Start, mcfaAddDays(C.stage1End,1)); eq('Tahap 3 mulai = akhir Tahap 2 + 1', C.stage3Start, mcfaAddDays(C.stage2End,1));
  eq('3 tahap', MCFA_STAGES.length, 3); eq('Tahap 1 mulai = projectStart', MCFA_STAGES[0].start, C.projectStart); eq('Tahap 3 berakhir = projectEnd', MCFA_STAGES[2].end, C.projectEnd);
  eq('durasi tahap', MCFA_STAGES.map(function(t){return t.days;}).join('+'), '365+366+365');
  eq('Tahap 1+2+3 = total (1.096 hari kalender)', MCFA_STAGES.reduce(function(a,t){ return a+t.days; },0), 1096);
  eq('tahap berjalan pada batas tahun', ['2027-01-01','2027-12-31','2028-01-01','2028-12-31','2029-01-01','2029-12-31'].map(function(x){ return mcfaStageOn(P(x)); }).join(','), '1,1,2,2,3,3');
  eq('29 FEB 2028 masuk Tahap 2', mcfaStageOn(P('2028-02-29')), 2);
  MCFA_TIGA_FASE.forEach(function(f,i){ eq('3 fase '+(i+1)+' = tahap '+(i+1), f.s+'|'+f.e, MCFA_STAGES[i].start+'|'+MCFA_STAGES[i].end); });
  eq('usia 21/22/23/24/25 → tahap', [21,22,23,24,25].map(function(k){ const t = mcfaAgeStage(mcfaAgeCycle(mcfaNowJakarta(),k)); return t ? t.n : '-'; }).join(','), '-,1,2,3,-');
  eq('nama tahap resmi', MCFA_TAHAP_INFO.map(function(t){return t.nama;}).join('|'), 'BIBIT DAN AKAR BARU|BATANG KOKOH DAN RANTING|DAUN DAN BUNGA');
  eq('identitas tahap resmi', MCFA_TAHAP_INFO.map(function(t){return t.identitas;}).join('|'), 'Pondasi & Pembentukan Diri|Pertumbuhan & Pengembangan|Hasil & Perwujudan');
  MCFA_TAHAP_INFO.forEach(function(t,i){ eq('tahap '+t.n+': 3 subfase & 6 fokus', t.subfase.length+'|'+t.fokus.length, '3|6'); eq('kartu fase '+t.n+' memakai sumber tunggal', MCFA_TIGA_FASE[i].t+'|'+MCFA_TIGA_FASE[i].th+'|'+MCFA_TIGA_FASE[i].st.join(','), t.judul+'|'+t.identitas+'|'+t.subfase.join(',')); });
  /* ── ROADMAP BULANAN 2027–2029 ── */
  (function(){ var R = MCFA_ROADMAP, b = R.bulan, ord = {persiapan:0, syarat:1, uji:2, awal:3, optimasi:4, kembang:5, stabil:6};
    eq('roadmap: 36 bulan', b.length, 36);
    eq('roadmap: JAN 2027 → DES 2029 berurutan tanpa celah', b.every(function(x,i){ var y = 2027 + Math.floor(i/12), m = ('0'+(i%12+1)).slice(-2); return x.ym === y+'-'+m; }), true);
    eq('roadmap: 12 bulan per tahap, tahap berurutan 1/2/3', [1,2,3].map(function(n){ return b.filter(function(x){ return x.n === n; }).length; }).join('+')+'|'+b.map(function(x){ return x.n; }).join('').replace(/(.)\1+/g,'$1'), '12+12+12|123');
    eq('roadmap: tahap tiap bulan = tahun kalender', b.every(function(x){ return x.n === (+x.ym.slice(0,4)) - 2026; }), true);
    eq('roadmap: monetisasi belum diuji sebelum MAR 2027', b.filter(function(x){ return x.ym < '2027-03' && ord[x.mon] > ord.syarat; }).length, 0);
    eq('roadmap: uji coba pertama = MAR 2027', b.filter(function(x){ return x.mon === 'uji'; })[0].ym, '2027-03');
    eq('roadmap: JAN 2027 = persiapan (bukan monetisasi aktif)', b[0].mon, 'persiapan');
    eq('roadmap: tingkat monetisasi dikenal & tak ada angka pendapatan', b.every(function(x){ return ord[x.mon] !== undefined && !/Rp|%|\d{3}/.test(x.fokus); }), true);
    eq('roadmap: evaluasi akhir tiap tahap = DES', [1,2,3].map(function(n){ var e = b.filter(function(x){ return x.n === n && x.eval; }); return e[e.length-1].ym.slice(5); }).join(), '12,12,12');
    eq('roadmap: DES 2029 = penutupan periode utama', /penutupan periode utama/.test(b[35].fokus), true);
    eq('roadmap: 3 tahap berjudul resmi', R.stages.map(function(t){ return t.judul; }).join('|'), 'FONDASI DAN PERTUMBUHAN AWAL|PENGEMBANGAN DAN PENGUATAN|KEMATANGAN, OPTIMALISASI, DAN LEGACY');
  })();
  /* ── TUGAS AWAL (pengecualian: 31 DES 2026 = hari persiapan terakhir sebelum DAY 1) ── */
  eq('Tugas Awal berakhir 31 DES 2026', C.tugasAwalEnd, '2026-12-31');
  eq('Tugas Awal berakhir tepat 1 hari sebelum DAY 1 project', DB(P(C.tugasAwalEnd), P(C.projectStart)), 1);
  eq('hari persiapan terakhir = 31 DES 2026 (satu hari)', C.tugasAwalExecStart+'|'+C.tugasAwalExecEnd+'|'+DI(C.tugasAwalExecStart, C.tugasAwalExecEnd), '2026-12-31|2026-12-31|1');
  eq('hari persiapan terakhir = tugasAwalEnd', C.tugasAwalExecEnd, C.tugasAwalEnd); eq('penugasan konten Tugas Awal hanya 31 DES 2026', C.tugasAwalKontenStart, '2026-12-31');
  eq('Evaluasi berakhir 1 hari sebelum hari persiapan terakhir', DB(P(C.tugasAwalEvalEnd), P(C.tugasAwalExecStart)), 1);
  eq('31 DES 2026 BUKAN awal periode resmi', C.tugasAwalEnd < C.projectStart, true);
  eq('status Tugas Awal: 31 OKT before | 1 NOV active | 31 DES active | 1 JAN ended', ['2026-10-31','2026-11-01','2026-12-31','2027-01-01'].map(function(x){ return D.tugasAwalState(P(x)); }).join(','), 'before,active,active,ended');
  /* ── PEMANASAN & WORKOUT/RUNNING ── */
  eq('PEMANASAN = catatan historis 13 DES 2026 (1 hari), tidak dijadwalkan ulang', C.warmupStart+'|'+C.warmupEnd+'|'+D.warmupTotalDays, '2026-12-13|2026-12-13|1');
  eq('Workout & Running DAY 1 sama = HARI 1 Kegiatan Sehari-hari', C.workoutStart+'|'+C.runningStart+'|'+C.dailyActivityStart, '2027-01-01|2027-01-01|2027-01-01');
  eq('Pemanasan Day 1/1 hanya di 13 DES; 0 di 31 DES, 1 JAN, 4 JAN', ['2026-12-13','2026-12-31','2027-01-01','2027-01-04'].map(function(x){ return D.warmupDayOf(P(x)); }).join('/'), '1/0/0/0');
  try{ if (typeof MCFA_WORKOUT !== 'undefined' && MCFA_WORKOUT){
    eq('MCFA_WORKOUT: 31 DES 2026 belum Workout/Running resmi; 1 JAN 2027 = DAY 1', MCFA_WORKOUT.workoutDay('2026-12-31')+'/'+MCFA_WORKOUT.runningDay('2026-12-31')+'|'+MCFA_WORKOUT.workoutDay('2027-01-01')+'/'+MCFA_WORKOUT.runningDay('2027-01-01'), '0/0|1/1');
    eq('MCFA_WORKOUT: Pemanasan Day 1 hanya 13 DES; 0 di 31 DES dan 1 JAN', ['2026-12-13','2026-12-31','2027-01-01'].map(function(x){ return MCFA_WORKOUT.warmupDay(x); }).join('/'), '1/0/0');
    eq('MCFA_WORKOUT: tahap 12 DES / 13 DES / 31 DES / 1 JAN', ['2026-12-12','2026-12-13','2026-12-31','2027-01-01'].map(function(x){ return MCFA_WORKOUT.stage(x); }).join(','), 'before,warmup,between,official');
    eq('MCFA_WORKOUT: jadwal mingguan tidak berubah (1 JAN 2027 Jumat = Running, 2 JAN Sabtu = Strength Training, 4 JAN Senin = Strength Training)', MCFA_WORKOUT.name('2027-01-01')+'|'+MCFA_WORKOUT.name('2027-01-02')+'|'+MCFA_WORKOUT.name('2027-01-04'), 'Running|Strength Training|Strength Training');
  } }catch(e){}
  /* ── STUDIO ── */
  (function(){ var S=function(x){ return D.studioState(P(x)); };
    eq('31 DES 2026: Studio belum aktif (DAY 0)', S('2026-12-31').state+'|'+D.studioDayOf(P('2026-12-31')), 'before|0'); eq('31 DES 2026: label STUDIO BELUM AKTIF · DAY 1 DALAM 1 HARI', S('2026-12-31').label, 'STUDIO BELUM AKTIF · DAY 1 DALAM 1 HARI');
    eq('1 JAN 2027: Studio DAY 1 aktif, fase pondasi', S('2027-01-01').state+'|'+S('2027-01-01').day+'|'+S('2027-01-01').phase, 'active|1|pondasi'); eq('1 JAN 2027: label STUDIO DAY 1 — RESMI DIMULAI', S('2027-01-01').label, 'STUDIO DAY 1 — RESMI DIMULAI');
    eq('2 JAN 2027: Studio DAY 2 (bertambah otomatis)', S('2027-01-02').day, 2);
    eq('31 JAN 2027: Studio DAY 31, masih pondasi', S('2027-01-31').day+'|'+S('2027-01-31').phase, '31|pondasi'); eq('1 FEB 2027: Studio DAY 32, Pertumbuhan Akun & Branding', S('2027-02-01').day+'|'+S('2027-02-01').phase, '32|growth');
    eq('Studio DAY 1 = Hari 1 rutin = DAY 1 project', D.studioDayOf(P(C.studioStart))+'|'+D.dailyDayOf(P(C.dailyActivityStart))+'|'+D.projectDayOf(P(C.projectStart)), '1|1|1');
  })();
  if (typeof usdRound5 === 'function') [[20.37,20],[34,35],[37,35],[48,50],[52,50],[53,55]].forEach(function(c){ eq('USD tampilan '+c[0]+' → '+c[1]+' (kelipatan 5)', usdRound5(c[0]), c[1]); });
  /* ── MILESTONE ── */
  eq('milestone 3 mulai FEB 2027 (setelah DAY 1 posting)', C.growthStart+'|'+(C.growthStart > C.contentStart), '2027-02-01|true');
  eq('milestone 5 = awal Tahap 3 (1 JAN 2029, diturunkan)', C.legacyStart+'|'+(C.legacyStart === C.stage3Start), '2029-01-01|true'); eq('urutan milestone 3 < 4 < 5', (C.growthStart < C.evalStart) && (C.evalStart < C.legacyStart), true);
  eq('Evaluasi Besar jatuh di dalam Tahap 1', mcfaStageOn(P(C.evalStart)), 1); eq('format tampilan milestone 4 dan 5', formatDateUpper(C.evalStart)+'|'+formatDateUpper(C.legacyStart), '1 DESEMBER 2027|1 JANUARI 2029');
  eq('tidak ada tanggal monetisasi di MCFA_CORE', Object.keys(C).filter(function(k){ return /monet/i.test(k); }).length, 0);
  /* ── KALENDER & USIA ── */
  eq('29 FEB 2028 ada (kabisat)', mcfaIso(P('2028-02-29')), '2028-02-29');
  eq('31 FEB 2026 ditolak', mcfaIsValidIso('2026-02-31'), false); eq('29 FEB 2027 ditolak', mcfaIsValidIso('2027-02-29'), false); eq('bulan 13 ditolak', mcfaIsValidIso('2026-13-01'), false);
  eq('31 FEB 2026 → Invalid Date (tidak digeser ke Maret)', isNaN(P('2026-02-31').getTime()), true);
  [['2004-11-21','MINGGU'],['2026-12-31','KAMIS'],['2027-01-01','JUMAT'],['2027-01-04','SENIN'],['2028-02-29','SELASA'],['2029-12-31','SENIN']].forEach(function(w){ eq('hari '+w[0], formatDayUpper(w[0]), w[1]); });
  eq('umur 22 @ H-1 DAY 1 (31 DES 2026)', mcfaAgeOn(P(mcfaAddDays(C.projectStart,-1))), 22);
  eq('umur 22 @ projectStart', mcfaAgeOn(P(C.projectStart)), 22);
  eq('umur 25 @ projectEnd (31 DES 2029)', mcfaAgeOn(P(C.projectEnd)), 25);
  eq('umur 25 @ fase sempurna (1 JAN 2030)', mcfaAgeOn(P(C.perfectPhaseStart)), 25);
  eq('fase sempurna = hari setelah projectEnd', DB(P(C.projectEnd), P(C.perfectPhaseStart)), 1);
  eq('jumlah milestone', MCFA_AGE_MILESTONES.length, 25);
  MCFA_AGE_MILESTONES.forEach(function(m){ const d=mcfaParse(m.date); eq('milestone '+m.age, mcfaAgeOn(d), m.age); eq('H-1 milestone '+m.age, mcfaAgeOn(new Date(d.getFullYear(),d.getMonth(),d.getDate()-1)), m.age-1); });
  [2191,4383,1096,406,1096,null].forEach(function(v,i){ eq('durasi fase '+(i+1), LIFE_PHASES[i].days, v); });
  for(let i=1;i<LIFE_PHASES.length;i++) eq('fase '+(i+1)+' menyambung', mcfaDaysBetween(mcfaParse(LIFE_PHASES[i-1].end), mcfaParse(LIFE_PHASES[i].start)), 1);
  if (bad.length) console.warn('[MCFA] CORE TIDAK SINKRON:', bad); else console.log('[MCFA] CORE OK — tanggal, umur, fase, dan hitungan hari sinkron');
  return bad;
}
/* Tanggal tersimpan format d/m/yyyy (riwayat konten) → tampil KAPITAL */
function formatDDMYUpper(s){
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(s||'').trim());
  return m ? formatDateUpper(new Date(+m[3], +m[2]-1, +m[1])) : String(s||'');
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ mcfaBindDates(); });
else mcfaBindDates();

/* ── Official History: enam bab fase dibangun dari LIFE_PHASES ── */
const MCFA_ROMAN=['I','II','III','IV','V','VI'];
const MCFA_PH_STYLE=[
 {a:'#d9b37a',bg:'#2a2013,#17110a'},{a:'#a8c47a',bg:'#1d2514,#10150b'},{a:'#c98a3e',bg:'#2a1c10,#150e07'},
 {a:'#8fc1b0',bg:'#16262a,#0b1517'},{a:'#e0b94f',bg:'#2d2610,#161208'},{a:'#f7dfa0',bg:'#3d2f18,#1a1209'}];
function mcfaTreeSvg(n){            /* n = 1..6, pohon tumbuh dari bibit hingga utuh */
  const h=[14,30,26,34,52,78][n-1], c='#e8c264', g='#7fae5c', w=n>=5?4:2.5;
  let s='<svg class="oh-emblem" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:96px;height:96px">'+
   '<defs><radialGradient id="ohg'+n+'"><stop offset="0" stop-color="'+c+'" stop-opacity=".35"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient></defs>'+
   '<circle cx="50" cy="55" r="46" fill="url(#ohg'+n+')"/><path d="M8 82h84" stroke="#6b5430" stroke-width="2"/>';
  if(n>=3){ s+='<path d="M50 82C44 90 36 92 28 95M50 82C56 90 66 91 74 95M50 82V96" stroke="#9c7a45" stroke-width="'+(n===3?1.4:2)+'"'+(n===4?' stroke-dasharray="3 2"':'')+'/>'; }
  if(n===4) s+='<circle cx="50" cy="90" r="9" stroke="#8fc1b0" stroke-opacity=".6"/>';
  s+='<path d="M50 82V'+(82-h)+'" stroke="#a98254" stroke-width="'+w+'" stroke-linecap="round"/>';
  if(n===1) s+='<ellipse cx="50" cy="76" rx="5" ry="7" fill="#b98a4a"/>';
  if(n>=2) s+='<path d="M50 '+(82-h)+'C42 '+(78-h)+' 38 '+(82-h)+' 38 '+(86-h)+'C45 '+(86-h)+' 50 '+(84-h)+' 50 '+(82-h)+'zM50 '+(82-h*0.7)+'C58 '+(78-h*0.7)+' 63 '+(80-h*0.7)+' 63 '+(84-h*0.7)+'C56 '+(85-h*0.7)+' 51 '+(84-h*0.7)+' 50 '+(82-h*0.7)+'z" fill="'+g+'"/>';
  if(n>=5) s+='<path d="M50 '+(82-h*0.55)+'L30 '+(82-h*0.8)+'M50 '+(82-h*0.45)+'L72 '+(82-h*0.72)+'M50 '+(82-h*0.7)+'L36 '+(82-h*0.95)+'M50 '+(82-h*0.7)+'L64 '+(82-h*0.98)+'" stroke="#a98254" stroke-width="2.2" stroke-linecap="round"/>';
  if(n===6){ s+='<circle cx="50" cy="26" r="24" fill="'+g+'" fill-opacity=".85"/><circle cx="34" cy="38" r="15" fill="'+g+'" fill-opacity=".8"/><circle cx="66" cy="38" r="15" fill="'+g+'" fill-opacity=".8"/><circle cx="42" cy="30" r="2.6" fill="#f7dfa0"/><circle cx="60" cy="22" r="2.6" fill="#f7dfa0"/><circle cx="56" cy="40" r="2.6" fill="#e0954f"/><circle cx="38" cy="44" r="2.6" fill="#e0954f"/>'; }
  else if(n===5){ s+='<circle cx="50" cy="'+(82-h-4)+'" r="9" fill="'+g+'" fill-opacity=".85"/><circle cx="30" cy="'+(82-h*0.8-3)+'" r="6" fill="'+g+'" fill-opacity=".8"/><circle cx="72" cy="'+(82-h*0.72-3)+'" r="6" fill="'+g+'" fill-opacity=".8"/>'; }
  return s+'</svg>';
}
/* ═══ HERO ILUSTRASI OFFICIAL HISTORY — vektor prosedural, tanpa emoji ═══ */
function _ohR(seed){ let q=seed%2147483647; if(q<=0) q+=2147483646; return function(){ q=q*16807%2147483647; return (q-1)/2147483646; }; }
function _f(n){ return Math.round(n*10)/10; }
function ohSky(id,a,b,c){ return '<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset=".62" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient></defs><rect width="320" height="160" fill="url(#'+id+')"/>'; }
function ohGlow(id,x,y,r,c,o){ return '<defs><radialGradient id="'+id+'"><stop offset="0" stop-color="'+c+'" stop-opacity="'+(o||1)+'"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient></defs><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+id+')"/>'; }
function ohRays(x,y,c,o){ let d=''; for(let i=0;i<7;i++){ const a1=i*0.9, a2=a1+0.13; d+='<path d="M'+x+' '+y+'L'+_f(x+Math.cos(a1)*420)+' '+_f(y+Math.sin(a1)*420)+'L'+_f(x+Math.cos(a2)*420)+' '+_f(y+Math.sin(a2)*420)+'Z"/>'; } return '<g fill="'+c+'" opacity="'+o+'">'+d+'</g>'; }
function ohHills(y,amp,seed,col,op){ const r=_ohR(seed); let d='M0 '+y, x=0; while(x<320){ const nx=x+55+r()*40; d+='Q'+_f(x+(nx-x)/2)+' '+_f(y-amp*(.4+r()*.8))+' '+_f(nx)+' '+_f(y+(r()-.5)*amp*.4); x=nx; } return '<path d="'+d+'V160H0Z" fill="'+col+'" fill-opacity="'+(op||1)+'"/>'; }
function ohCanopy(cx,cy,R,seed,c1,c2){ const r=_ohR(seed); let o=''; for(let i=0;i<18;i++){ const a=r()*6.283, d=r()*R*.72, rr=R*(.26+r()*.28); o+='<circle cx="'+_f(cx+Math.cos(a)*d)+'" cy="'+_f(cy+Math.sin(a)*d*.72)+'" r="'+_f(rr)+'" fill="'+(i%3?c1:c2)+'" fill-opacity="'+(.55+r()*.4).toFixed(2)+'"/>'; } return o; }
function ohTree(x,b,h,seed,c1,c2,tr){ const w=h*.06; let o='<ellipse cx="'+x+'" cy="'+(b+1)+'" rx="'+_f(h*.32)+'" ry="'+_f(h*.05)+'" fill="#000" opacity=".28"/>';
  o+='<path d="M'+_f(x-w)+' '+b+'Q'+_f(x-w*.45)+' '+_f(b-h*.4)+' '+_f(x-w*.3)+' '+_f(b-h*.72)+'H'+_f(x+w*.3)+'Q'+_f(x+w*.45)+' '+_f(b-h*.4)+' '+_f(x+w)+' '+b+'Z" fill="'+tr+'"/>';
  o+='<g fill="none" stroke="'+tr+'" stroke-linecap="round" stroke-width="'+_f(Math.max(1,w*.5))+'"><path d="M'+x+' '+_f(b-h*.5)+'Q'+_f(x-h*.14)+' '+_f(b-h*.62)+' '+_f(x-h*.26)+' '+_f(b-h*.74)+'"/><path d="M'+x+' '+_f(b-h*.56)+'Q'+_f(x+h*.14)+' '+_f(b-h*.68)+' '+_f(x+h*.25)+' '+_f(b-h*.8)+'"/></g>';
  return o+ohCanopy(x,b-h*.8,h*.36,seed,c1,c2); }
function ohRoots(x,y,len,seed,col,w){ const r=_ohR(seed); let o='<g fill="none" stroke="'+col+'" stroke-linecap="round">';
  const br=function(px,py,a,l,sw,d){ if(d<0||l<3) return; const nx=px+Math.cos(a)*l, ny=py+Math.sin(a)*l; o+='<path d="M'+_f(px)+' '+_f(py)+'L'+_f(nx)+' '+_f(ny)+'" stroke-width="'+_f(sw)+'"/>'; br(nx,ny,a+(r()-.5)*.9-.3,l*.8,sw*.72,d-1); if(r()>.35) br(nx,ny,a+(r()-.5)*.9+.5,l*.7,sw*.6,d-1); };
  br(x,y,1.57,len,w,4); br(x,y,1.57-.75,len*.8,w*.8,3); br(x,y,1.57+.75,len*.8,w*.8,3); return o+'</g>'; }
function ohGrass(y,seed,col,n){ const r=_ohR(seed); let d=''; for(let i=0;i<(n||40);i++){ const x=r()*320, h=3+r()*7; d+='M'+_f(x)+' '+y+'q'+_f((r()-.5)*4)+' '+_f(-h*.6)+' '+_f((r()-.5)*5)+' '+_f(-h); } return '<path d="'+d+'" stroke="'+col+'" stroke-width=".9" fill="none" opacity=".8"/>'; }
const MCFA_OH_HERO = {
 prolog1: function(){ return ohSky('hs0','#1b130b','#6b4623','#f0b866')+ohGlow('hg0',160,98,80,'#ffe0a0',.9)+ohRays(160,98,'#ffe6b0',.07)+ohHills(104,14,3,'#2a1d10',.9)+ohHills(114,10,5,'#17100a')+
   '<path d="M144 160L158 102H162L176 160Z" fill="#3a2a17"/><path d="M122 160L156 102M198 160L164 102" stroke="#9a7a45" stroke-width=".8" opacity=".5"/>'+ohGlow('hg0b',160,101,14,'#fff3cf')+'<circle cx="160" cy="101" r="2.6" fill="#fff8e0"/>'+
   '<path d="M52 160V140Q52 126 66 126Q80 126 80 140V160Z" fill="#2b2118" stroke="#6a5030" stroke-width="1"/><circle cx="66" cy="141" r="6.5" fill="none" stroke="#d7ad66" stroke-width="1.6"/>'+ohGrass(160,4,'#5a4526',26); },
 prolog2: function(){ let P=[[28,128],[70,104],[112,114],[160,84],[206,94],[250,56],[292,34]], d='M'+P.map(function(p){return p[0]+' '+p[1];}).join('L'), w='';
   P.forEach(function(p,i){ w+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(i===6?4.5:2.8)+'" fill="'+(i===6?'#fff0c0':'#d7ad66')+'"/>'; });
   let c=''; for(let i=1;i<6;i++) c+='<ellipse cx="236" cy="52" rx="'+(i*26)+'" ry="'+(i*15)+'" fill="none" stroke="#c9a05a" stroke-opacity=".13"/>';
   return '<rect width="320" height="160" fill="#17110a"/>'+ohGlow('hg1',292,34,60,'#ffe0a0',.55)+c+'<ellipse cx="80" cy="130" rx="90" ry="40" fill="none" stroke="#c9a05a" stroke-opacity=".08"/><path d="'+d+'" fill="none" stroke="#d7ad66" stroke-width="1.6" stroke-dasharray="4 4" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/>'+w+
   '<g transform="translate(34 36)" fill="none" stroke="#c9a05a" stroke-opacity=".7"><circle r="15"/><circle r="10" stroke-opacity=".4"/><path d="M0-19L3 0L0 19L-3 0Z" fill="#c9a05a" fill-opacity=".55"/><path d="M-19 0L0-3L19 0L0 3Z" fill="#c9a05a" fill-opacity=".3"/></g>'; },
 'bibit-awal': function(){ return ohSky('hs2','#241a14','#8a5a36','#e8a860')+ohGlow('hg2',80,104,70,'#ffcf86',.8)+ohHills(100,12,8,'#2a1d14',.95)+
   '<path d="M222 106V84L246 68L270 84V106Z" fill="#120c07"/><path d="M216 86L246 64L276 86" fill="none" stroke="#1e150d" stroke-width="3"/><rect x="238" y="88" width="9" height="12" fill="#ffc46b"/>'+ohGlow('hg2w',242,94,22,'#ffc46b',.6)+
   '<rect y="118" width="320" height="42" fill="#2e1d10"/><path d="M0 118H320" stroke="#6a4a2a" stroke-width="1.5"/>'+ohGrass(118,6,'#7d8a3e',34)+
   '<g transform="rotate(-14 120 144)"><ellipse cx="120" cy="144" rx="7" ry="4.2" fill="#c89a58"/><ellipse cx="118" cy="143" rx="3" ry="1.4" fill="#e8c88a" opacity=".6"/></g><path d="M130 142Q128 132 126 122" fill="none" stroke="#8aa347" stroke-width="1.6" stroke-linecap="round"/><path d="M127 126Q116 124 113 114Q125 114 127 126Z" fill="#7f9a3d"/><path d="M127 124Q138 120 141 111Q129 111 127 124Z" fill="#9ab850"/>'; },
 pertumbuhan: function(){ return ohSky('hs3','#16301f','#5f8a3e','#e8dc8a')+ohGlow('hg3',262,34,70,'#fff0b3',.85)+ohRays(262,34,'#fff0b3',.06)+ohHills(104,16,9,'#27452a',.9)+ohHills(114,10,2,'#1d3320')+
   ohTree(150,120,64,7,'#6f9a3a','#a6c95a','#6b4a2a')+'<rect y="120" width="320" height="40" fill="#3a2615"/><path d="M0 120H320" stroke="#7a5a30"/>'+ohRoots(150,121,15,5,'#8a6a40',2.2)+ohGrass(120,3,'#8bb04a',40); },
 akar: function(){ return '<rect width="320" height="160" fill="#07060b"/>'+ohGlow('hg4',160,0,110,'#ffd9a0',.28)+'<path d="M146 0H174L200 160H120Z" fill="#ffd9a0" opacity=".05"/>'+'<path d="M0 0H64Q80 80 52 160H0Z M320 0H256Q240 80 268 160H320Z" fill="#100d16"/>'+
   ohRoots(160,0,34,11,'#6e5238',3.4)+ohRoots(110,0,30,17,'#58412e',2.6)+ohRoots(212,0,30,23,'#58412e',2.6)+'<circle cx="160" cy="96" r="2.2" fill="#ffd9a0" opacity=".8"/>'+ohGlow('hg4b',160,96,16,'#ffd9a0',.35); },
 penyembuhan: function(){ let f='', r=_ohR(31); for(let i=0;i<14;i++) f+='<circle cx="'+_f(r()*320)+'" cy="'+_f(124+r()*30)+'" r="1.4" fill="'+(i%2?'#f6c6d4':'#fff3d6')+'"/>';
   return ohSky('hs5','#1f3b3a','#8fbfa8','#f0dca0')+ohGlow('hg5',90,92,80,'#fff1c0',.85)+ohRays(90,92,'#fff6d6',.07)+ohHills(100,14,12,'#3f7a62',.8)+ohHills(112,10,4,'#2d5a48')+
   '<ellipse cx="170" cy="108" rx="120" ry="9" fill="#fff" opacity=".12"/><ellipse cx="90" cy="118" rx="100" ry="7" fill="#fff" opacity=".1"/>'+'<rect y="124" width="320" height="36" fill="#1d3a2c"/>'+ohTree(222,126,66,11,'#8fcf78','#c4e68f','#6a4a30')+ohGrass(124,7,'#9bd07a',44)+f; },
 'bibit-baru': function(){ return '<defs><linearGradient id="hs6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1230"/><stop offset="1" stop-color="#16203f"/></linearGradient><linearGradient id="hm6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe2ff"/><stop offset="1" stop-color="#3566c8"/></linearGradient><linearGradient id="hb6" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3d0" stop-opacity=".55"/><stop offset="1" stop-color="#fff3d0" stop-opacity="0"/></linearGradient></defs><rect width="320" height="160" fill="url(#hs6)"/>'+
   ohGlow('hg6',170,70,90,'#7fb2ff',.3)+'<path d="M40 40L130 74V112L40 128Z" fill="url(#hb6)"/><rect x="26" y="34" width="16" height="100" rx="3" fill="#e9dcc0" opacity=".9"/><path d="M34 134V150" stroke="#2c2c34" stroke-width="3"/>'+
   '<rect y="126" width="320" height="34" fill="#100b08"/><rect x="92" y="112" width="150" height="8" rx="2" fill="#2e2217"/><path d="M108 120V150M226 120V150" stroke="#241a11" stroke-width="5"/>'+
   '<rect x="140" y="62" width="80" height="50" rx="4" fill="#06080f" stroke="#33436a" stroke-width="2"/><rect x="145" y="67" width="70" height="40" rx="2" fill="url(#hm6)" opacity=".88"/><path d="M180 112V104M164 112H196" stroke="#33436a" stroke-width="3"/>'+
   '<g stroke="#3a2f22" stroke-width="2" stroke-linecap="round"><path d="M266 122L252 80M266 122L282 80M266 122V84"/></g><rect x="248" y="58" width="36" height="26" rx="4" fill="#0b0b10" stroke="#5a6278" stroke-width="1.5"/><circle cx="266" cy="71" r="8" fill="#10172a" stroke="#7fb2ff" stroke-width="1.6"/><circle cx="263" cy="68" r="2" fill="#bcd6ff" opacity=".7"/>'+
   '<path d="M108 112L112 98H124L128 112Z" fill="#b8825a"/>'+ohTree(118,98,22,41,'#7fcf78','#a6e08a','#6a4a30'); },
 sempurna: function(){ let st='', c='', r=_ohR(53); for(let i=0;i<26;i++) st+='<circle cx="'+_f(r()*320)+'" cy="'+_f(r()*60)+'" r=".8" fill="#fff" opacity="'+(.3+r()*.5).toFixed(2)+'"/>';
   for(let x=6;x<150;x+=14){ const h=18+r()*40; c+='<rect x="'+x+'" y="'+_f(112-h)+'" width="11" height="'+_f(h)+'" fill="#1a1626"/>'; if(r()>.4) c+='<rect x="'+(x+3)+'" y="'+_f(112-h+6)+'" width="2" height="3" fill="#ffd58a"/>'; }
   return ohSky('hs7','#141a3a','#b8783e','#f6d58a')+st+ohGlow('hg7',215,96,90,'#fff0c4',.7)+ohRays(215,96,'#fff0c4',.05)+'<path d="M24 0L-10 112H58Z M120 0L84 112H158Z" fill="#fff0c4" opacity=".08"/>'+c+ohHills(116,10,14,'#1e1710')+'<rect y="118" width="320" height="42" fill="#0f0b07"/>'+ohTree(214,124,92,13,'#4f7a3a','#7da64e','#4a331f')+ohGrass(124,9,'#6f9a4a',36); }
};

/* ═══ BIBIT DAN AKAR BARU — TIGA FASE (hero prosedural bertahap secara biologis) ═══ */
function ohBare(x,y,a,l,w,d,seed,leaf){ const r=_ohR(seed); let o='';
  (function g(px,py,an,ln,sw,dp){ if(dp<0||ln<3) return; const nx=px+Math.cos(an)*ln, ny=py+Math.sin(an)*ln;
    o+='<path d="M'+_f(px)+' '+_f(py)+'L'+_f(nx)+' '+_f(ny)+'" stroke="#4a3320" stroke-width="'+_f(sw)+'" stroke-linecap="round"/>';
    if(dp===0&&leaf) o+='<ellipse cx="'+_f(nx)+'" cy="'+_f(ny)+'" rx="3.4" ry="1.9" transform="rotate('+_f(an*57.3)+' '+_f(nx)+' '+_f(ny)+')" fill="'+(r()>.5?'#8fb55a':'#6f9a3a')+'"/>';
    g(nx,ny,an-.35-r()*.3,ln*.76,sw*.7,dp-1); if(r()>.2) g(nx,ny,an+.4+r()*.3,ln*.72,sw*.64,dp-1); })(x,y,a,l,w,d); return o; }
MCFA_OH_HERO.fase1=function(){ const r=_ohR(61); let p='';
  for(let i=0;i<46;i++) p+='<ellipse cx="'+_f(r()*320)+'" cy="'+_f(66+r()*92)+'" rx="'+_f(.8+r()*2.2)+'" ry="'+_f(.6+r()*1.4)+'" fill="'+(r()>.5?'#6b4a2c':'#1a0f07')+'" opacity="'+(.3+r()*.4).toFixed(2)+'"/>';
  return ohSky('hs8','#3a4a52','#a9916a','#e8c98a')+ohGlow('hg8',60,20,90,'#fff0c4',.8)+ohRays(60,20,'#fff0c4',.07)+ohHills(60,6,17,'#4b3a22',.9)+
   '<defs><linearGradient id="hsl8" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3019"/><stop offset=".5" stop-color="#2c1a0d"/><stop offset="1" stop-color="#120a05"/></linearGradient></defs><rect y="62" width="320" height="98" fill="url(#hsl8)"/><path d="M0 62H320" stroke="#7a5a34" stroke-width="1.2"/>'+p+
   ohRoots(160,92,26,9,'#d8c49a',1.5)+'<ellipse cx="160" cy="88" rx="9" ry="6" fill="#b98a4a"/><path d="M152 87Q160 83 168 87" stroke="#7a5424" fill="none"/>'+
   '<path d="M160 83Q159 70 160 60Q161 50 163 40" fill="none" stroke="#9ab850" stroke-width="2" stroke-linecap="round"/><path d="M163 42Q150 40 142 32Q154 28 163 42Z" fill="#7f9a3d"/><path d="M163 42Q176 38 184 30Q172 27 163 42Z" fill="#a3c45a"/>'+ohGrass(62,12,'#8a9a4a',30); };
MCFA_OH_HERO.fase2=function(){ return ohSky('hs9','#1d3a3a','#6f9a5a','#e8d78a')+ohGlow('hg9',250,30,80,'#fff0b3',.8)+ohRays(250,30,'#fff0b3',.06)+ohHills(92,12,19,'#2f5232',.9)+ohHills(102,8,6,'#223d26')+
   '<rect y="104" width="320" height="56" fill="#2e1c0f"/><path d="M0 104H320" stroke="#7a5a30"/>'+ohRoots(150,106,26,21,'#9a7a4c',3.4)+ohRoots(150,106,20,22,'#7a5a38',2)+
   '<path d="M142 108Q147 80 146 56Q149 52 154 56Q153 80 160 108Z" fill="#5a3e25"/>'+ohBare(150,60,-1.57,24,3.2,4,23,true)+ohBare(147,78,-2.5,20,2.2,3,24,true)+ohBare(152,72,-.7,22,2.4,3,25,true)+ohGrass(104,5,'#8bb04a',40); };
MCFA_OH_HERO.fase3=function(){ const r=_ohR(71); let fl='', pt='';
  for(let i=0;i<34;i++){ const a=r()*6.283, d=r()*48; fl+='<circle cx="'+_f(160+Math.cos(a)*d*1.25)+'" cy="'+_f(52+Math.sin(a)*d*.8)+'" r="'+_f(1.3+r()*1.5)+'" fill="'+(i%3?'#f7d6df':'#fff4e2')+'"/>'; }
  for(let i=0;i<10;i++) pt+='<ellipse cx="'+_f(90+r()*150)+'" cy="'+_f(90+r()*60)+'" rx="2" ry="1.1" fill="#f7d6df" opacity=".8"/>';
  return ohSky('hs10','#2a3f5a','#d49a62','#f6d58a')+ohGlow('hg10',70,92,95,'#fff0c4',.85)+ohRays(70,92,'#fff0c4',.06)+ohHills(110,10,27,'#4a6a3a',.85)+'<rect y="124" width="320" height="36" fill="#2a1d0f"/>'+
   ohTree(160,126,104,29,'#5f8f45','#9cc462','#5a3e25')+ohCanopy(160,50,42,31,'#7aa850','#b4d57a')+fl+pt+ohGrass(124,8,'#8bb04a',44); };
const MCFA_TIGA_FASE=[
 {k:'fase1',n:'1',c:'#e6bd78',rgb:'230,189,120',nm:MCFA_TAHAP_INFO[0].pendek,t:MCFA_TAHAP_INFO[0].judul,th:MCFA_TAHAP_INFO[0].identitas,s:MCFA_CORE.projectStart,e:MCFA_CORE.stage1End,st:MCFA_TAHAP_INFO[0].subfase,fk:MCFA_TAHAP_INFO[0].fokus,
  d:'Fase pembentukan karakter, penanaman fondasi, pembelajaran, pengembangan ilmu, pembentukan kebiasaan, disiplin, serta pencarian arah kehidupan.',
  m:'Seperti benih yang mulai tumbuh di dalam tanah, proses awal mungkin belum terlihat oleh orang lain. Namun, fondasi dan akar sedang dibangun untuk menopang perjalanan yang lebih besar.',
  q:'Yang pertama tumbuh selalu ke bawah. Akar tidak mencari tepuk tangan; ia mencari pegangan.'},
 {k:'fase2',n:'2',c:'#b9d98a',rgb:'185,217,138',nm:MCFA_TAHAP_INFO[1].pendek,t:MCFA_TAHAP_INFO[1].judul,th:MCFA_TAHAP_INFO[1].identitas,s:MCFA_CORE.stage2Start,e:MCFA_CORE.stage2End,st:MCFA_TAHAP_INFO[1].subfase,fk:MCFA_TAHAP_INFO[1].fokus,
  d:'Fase pertumbuhan dan perkembangan yang semakin pesat. Memperkuat kemampuan, memperluas wawasan, membangun koneksi, memperbanyak pengalaman, mengembangkan jaringan, serta meningkatkan kualitas diri dan karya.',
  m:'Akar yang telah kuat mulai menopang batang yang kokoh. Cabang dan ranting mulai berkembang, menggambarkan semakin luasnya kemampuan, peluang, pengalaman, dan hubungan dengan dunia luar.',
  q:'Batang berdiri karena akarnya diam-diam bekerja. Ranting menjangkau karena ada yang menopang dari bawah.'},
 {k:'fase3',n:'3',c:'#f6bfd0',rgb:'246,191,208',nm:MCFA_TAHAP_INFO[2].pendek,t:MCFA_TAHAP_INFO[2].judul,th:MCFA_TAHAP_INFO[2].identitas,s:MCFA_CORE.stage3Start,e:MCFA_CORE.projectEnd,st:MCFA_TAHAP_INFO[2].subfase,fk:MCFA_TAHAP_INFO[2].fokus,
  d:'Fase ketika hasil dari seluruh proses sebelumnya mulai terlihat. Kemampuan, pengalaman, karya, koneksi, dan fondasi yang telah dibangun mulai menunjukkan hasil nyata.',
  m:'Pohon mulai dipenuhi daun dan bunga. Ini menggambarkan hasil dari kesabaran, konsistensi, perjuangan, dan proses panjang yang sebelumnya tidak selalu terlihat.',
  q:'Bunga tidak muncul tiba-tiba. Ia hanyalah akar yang bersabar, akhirnya terlihat.'}
];
function mcfaThreePhaseHtml(head){
  const F=MCFA_TIGA_FASE, yr=function(f){ return f.s.slice(0,4)+'–'+f.e.slice(2,4); };
  return '<div class="bt">'+(head?'<div class="bt-head"><div class="bt-eyebrow">M.C.F.A PROJECT · '+MCFA_CORE.projectStart.slice(0,4)+'–'+MCFA_CORE.projectEnd.slice(0,4)+'</div><div class="bt-h">Tiga Tahap, Satu Pohon</div><div class="bt-sub">Bukan sekadar pembagian waktu, melainkan tiga tahap perjalanan hidup yang tumbuh dari satu fondasi.</div></div>':'')+
   '<div class="bt-chips">'+F.map(function(f,i){ return '<button type="button" class="bt-chip" style="--c:'+f.c+';--cs:rgba('+f.rgb+',.4)" onclick="mcfaBtGo(event,'+i+')" aria-label="Ke tahap '+f.n+'"><b>'+f.n+'</b><span>'+f.nm+'</span><i>'+yr(f)+'</i></button>'; }).join('')+'</div>'+
   '<div class="bt-list" role="list">'+F.map(function(f,i){ const nx=F[i+1];
    return '<div class="bt-item" role="listitem" style="--c:'+f.c+';--cs:rgba('+f.rgb+',.4);--cn:'+(nx?nx.c:f.c)+'"><span class="bt-node">'+f.n+'</span><div class="bt-card">'+
     '<div class="bt-hero">'+mcfaOhSvg(f.k)+mcfaPhoto(f.k)+'<span class="bt-badge">TAHAP '+f.n+'</span></div><div class="bt-main">'+
     '<div class="bt-kicker">'+f.th.toUpperCase().replace(/&/g,'&amp;')+'</div><div class="bt-title">'+f.t+'</div>'+
     '<div class="bt-date"><span>'+formatDateUpper(f.s)+'</span><i>↓</i><span>'+formatDateUpper(f.e)+'</span><em>'+mcfaDaysInclusive(f.s,f.e).toLocaleString('id-ID')+' HARI</em></div>'+
     '<div class="bt-text"><div class="bt-body">'+f.d+'</div><div class="bt-lab">FOKUS UTAMA</div><div class="bt-body">'+f.fk.join(' · ')+'</div><div class="bt-lab">MAKNA</div><div class="bt-body">'+f.m+'</div></div>'+
     '<div class="bt-quote">“'+f.q+'”</div><div class="bt-tags">'+f.st.map(function(x){ return '<span class="bt-tag">'+x+'</span>'; }).join('')+'</div></div></div></div>'; }).join('')+'</div></div>';
}
function mcfaBtInit(root){ if(!root) return; root.querySelectorAll('.bt').forEach(function(b){ b.classList.add('bt-js');
  const its=b.querySelectorAll('.bt-item');
  if(!('IntersectionObserver' in window)){ its.forEach(function(x){ x.classList.add('on'); }); return; }
  const io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target); } }); },{threshold:.12});
  its.forEach(function(x){ io.observe(x); }); }); }
function mcfaBtGo(ev,i){ if(ev){ ev.stopPropagation(); } const b=ev&&ev.currentTarget&&ev.currentTarget.closest('.bt'); const t=b&&b.querySelectorAll('.bt-item')[i]; if(t) t.scrollIntoView({behavior:'smooth',block:'start'}); }
const MCFA_OH_VIG='<defs><radialGradient id="hvg"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs><rect width="320" height="160" fill="url(#hvg)"/><filter id="hvgF" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".14"/></feComponentTransfer></filter><rect width="320" height="160" filter="url(#hvgF)"/><rect width="320" height="160" fill="#ff9a3c" opacity=".07" style="mix-blend-mode:soft-light"/>';
var MCFA_OH_N = 0; /* id gradien unik per SVG agar tidak ada ID ganda di DOM */
/* Setiap pemakaian ilustrasi diberi akhiran unik pada SELURUH id (id="x" dan rujukan url(#x) / href="#x"): ilustrasi yang sama boleh tampil di beberapa tempat tanpa id ganda di DOM. */
function mcfaOhUniq(svg, n){ const ids=[]; svg.replace(/\bid="([^"]+)"/g,function(m,i){ if(ids.indexOf(i)<0) ids.push(i); return m; });
  ids.sort(function(a,b){ return b.length-a.length; }).forEach(function(i){ const u=i+'_'+n; svg=svg.split('id="'+i+'"').join('id="'+u+'"').split('url(#'+i+')').join('url(#'+u+')').split('href="#'+i+'"').join('href="#'+u+'"'); });
  return svg; }
var MCFA_OH_U = 0;
function mcfaOhSvg(key){ const f=MCFA_OH_HERO[key]; return f ? '<svg viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustrasi Official History" focusable="false">'+mcfaOhUniq(f()+MCFA_OH_VIG.split('hvg').join('hvg'+(++MCFA_OH_N)), ++MCFA_OH_U)+'</svg>' : ''; }
function mcfaPhoto(key){ return '<img class="oh-photo" alt="" loading="lazy" draggable="false" src="hero-'+key+'.jpg" onerror="this.remove()">'; }
function mcfaOhHero(key){ return '<div class="oh-hero">'+mcfaOhSvg(key)+mcfaPhoto(key)+'</div>'; }
function mcfaFillHeroes(){ document.querySelectorAll('[data-hero]').forEach(function(el){ if(!el.firstChild){ const k=el.getAttribute('data-hero'); el.innerHTML = mcfaOhSvg(k)+mcfaPhoto(k); } });
  const tp=document.getElementById('mcfaThreePhase'); if(tp&&!tp.firstChild){ tp.innerHTML=mcfaThreePhaseHtml(true); mcfaBtInit(tp); } }
function mcfaBuildPhaseChapters(){
  mcfaFillHeroes();
  const stage=document.getElementById('oh-stage'), hint=document.getElementById('oh-hint');
  if(!stage||!hint||stage.querySelector('[data-phase]')) return;
  const ribbon=function(i){ return '<div class="oh-ribbon">'+LIFE_PHASES.map(function(q,k){ return '<span class="oh-rb'+(k<i?' done':'')+(k===i?' now':'')+'"></span>'; }).join('')+'</div>'; };
  LIFE_PHASES.forEach(function(p,i){
    const st=MCFA_PH_STYLE[i], prev=LIFE_PHASES[i-1], nxt=LIFE_PHASES[i+1], bg=st.bg.split(',');
    const umur = p.ageEnd===null ? p.ageStart+' TAHUN DAN SETERUSNYA' : (p.ageStart===p.ageEnd ? p.ageStart+' TAHUN' : p.ageStart+' – '+p.ageEnd+' TAHUN');
    const range = formatDateUpper(p.start)+'</span><span class="oh-date-arrow">↓</span><span>'+p.endLabel;
    const el=document.createElement('div');
    el.className='oh-chapter oh-scrollable'; el.setAttribute('data-key',String(i+3)); el.setAttribute('data-phase',p.key);
    el.style.setProperty('--oh-accent',st.a); el.style.setProperty('--oh-accent-soft',st.a+'2a');
    el.innerHTML='<div class="oh-bg" style="background-image:linear-gradient(180deg,'+bg[0]+' 0%,'+bg[1]+' 60%,#0b0704 100%);"></div><div class="oh-rays"></div><div class="oh-fog oh-fog1"></div><div class="oh-dust"></div><div class="oh-vignette"></div><div class="oh-grain"></div>'+
     '<div class="oh-content">'+ribbon(i)+
     '<div class="oh-eyebrow">Bab '+MCFA_ROMAN[i]+' &middot; '+p.title+'</div>'+mcfaOhHero(p.key)+
     '<div class="oh-title" style="font-size:24px;">'+p.title.replace('FASE ','')+'</div>'+
     '<div class="oh-date-sub" style="margin:2px 0 6px;font-size:11px;letter-spacing:1.5px;">'+p.subtitle+'</div>'+
     '<div class="oh-date-sub" style="color:#f3d38a;font-size:12px;letter-spacing:1px;">'+p.identity+(p.subIdentity?' · '+p.subIdentity:'')+'</div>'+
     '<div class="oh-date-range"><span>'+range+'</span></div>'+
     '<div class="oh-date-sub" style="font-size:10.5px;letter-spacing:2px;">'+umur+(p.days?' · '+p.days.toLocaleString('id-ID')+' HARI':' · BERKELANJUTAN')+'</div>'+
     '<div class="oh-body" style="font-size:13px;margin-top:10px;">'+p.meaning+'</div>'+
     '<div class="oh-focus-list"><div class="oh-focus-item"><b>Fokus —</b> '+p.focus.join(' · ')+'</div>'+(p.extra?'<div class="oh-focus-item"><b>'+p.extra+'</b></div>':'')+(p.metaphor?'<div class="oh-focus-item"><b>'+p.metaphor+'</b></div>':'')+'</div>'+
     (p.key==='bibit-baru'?'<div class="bt-inline">'+mcfaThreePhaseHtml(true)+'</div>':'')+'<div class="oh-quote" style="margin-top:16px;font-size:15px;">“'+p.narasi+'”</div>'+
     '<div class="oh-fineprint">'+(prev?'← dari '+prev.title.replace('FASE ',''):'← LAHIR')+' &nbsp;|&nbsp; '+(nxt?p.next+' → '+nxt.title.replace('FASE ',''):p.next+' → SELANJUTNYA')+'</div></div>';
    stage.insertBefore(el,hint); mcfaBtInit(el);
  });
}
function mcfaRenderTree(){
  const wrap=document.getElementById('mcfaTreeWrap'); if(!wrap) return;
  const today=mcfaNowJakarta();
  const cur=LIFE_PHASES.indexOf(mcfaPhaseOn(today));
  const pst=function(i){ return i<cur?'done':(i===cur?'now':'next'); };
  /* 6 simpul fase di pohon (01–06); S = status 8 ruas jalur. Ruas 4–5 = jalur akhir Fase Penyembuhan → DAY 1 (Bibit Baru): selesai hanya setelah DAY 1 */
  const S=[pst(0),pst(1),pst(2),pst(3),(cur>3?'done':'next'),(cur>3?'done':'next'),pst(4),pst(5)];
  const op=function(s){ return s==='next'?.5:1; };
  const TR=['kehidupan dimulai','dunia mulai dikenal','fondasi mulai dicari','akar yang terluka mulai dipulihkan','kehidupan baru mulai ditanam','pohon menjadi utuh dan mulai memberi teduh'];
  const SHORT=['BIBIT AWAL','PERTUMBUHAN','AKAR','PENYEMBUHAN','BIBIT BARU','SEMPURNA'];
  const fmt=formatDateUpper;

  /* ── alat gambar: pseudo-acak deterministik, kurva bezier, bentuk meruncing ── */
  let seed=20261101;
  const rnd=function(){ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return((t^t>>>14)>>>0)/4294967296; };
  const f1=function(n){ return (Math.round(n*10)/10); };
  const bz=function(p,n){ const o=[]; for(let i=0;i<=n;i++){ const t=i/n,u=1-t;
    o.push([u*u*u*p[0]+3*u*u*t*p[2]+3*u*t*t*p[4]+t*t*t*p[6], u*u*u*p[1]+3*u*u*t*p[3]+3*u*t*t*p[5]+t*t*t*p[7]]); } return o; };
  const chain=function(segs,n){ let o=[]; segs.forEach(function(s,k){ const q=bz(s,n||12); o=o.concat(k?q.slice(1):q); }); return o; };
  const taper=function(pts,w0,w1,pw){ pw=pw||1; const L=[],R=[],n=pts.length;
    for(let i=0;i<n;i++){ const a=pts[Math.max(0,i-1)], b=pts[Math.min(n-1,i+1)]; let dx=b[0]-a[0], dy=b[1]-a[1]; const l=Math.hypot(dx,dy)||1; dx/=l; dy/=l;
      const t=i/(n-1), w=(w1+(w0-w1)*Math.pow(1-t,pw))/2;
      L.push([pts[i][0]-dy*w,pts[i][1]+dx*w]); R.push([pts[i][0]+dy*w,pts[i][1]-dx*w]); }
    let d='M'+f1(L[0][0])+' '+f1(L[0][1]); for(let i=1;i<n;i++) d+='L'+f1(L[i][0])+' '+f1(L[i][1]);
    for(let i=n-1;i>=0;i--) d+='L'+f1(R[i][0])+' '+f1(R[i][1]); return d+'Z'; };
  const line=function(pts){ return 'M'+pts.map(function(p){ return f1(p[0])+' '+f1(p[1]); }).join('L'); };

  /* ── langit & bintang & cahaya bulan (sumber cahaya kiri-atas) ── */
  let stars=''; [[22,30,.8],[70,60,.6],[120,22,.9],[300,40,.7],[335,90,.6],[40,150,.5],[320,170,.6],[95,200,.5],[265,24,.8],[345,230,.5],[18,260,.6],[150,70,.5],[330,300,.5],[28,330,.6]].forEach(function(s){
    stars+='<circle cx="'+s[0]+'" cy="'+s[1]+'" r="'+s[2]+'" fill="#fff" opacity="'+f1(.35+s[2]*.4)+'"/>'; });
  const moon='<circle cx="58" cy="58" r="46" fill="url(#mtMoonHalo)"/><circle cx="58" cy="58" r="11" fill="#f6efd2" opacity=".9"/><circle cx="62" cy="55" r="9.5" fill="#0b1a38" opacity=".55"/>';

  /* ── tanah: lapisan, kerikil, miselium ── */
  let soil='<path d="M0 372C50 366 110 376 200 372C270 368 320 376 360 370V720H0Z" fill="url(#mtSoil)"/>'+
    '<path d="M0 436C80 428 140 446 220 438S330 434 360 442" stroke="#fff" stroke-opacity=".05" stroke-width="7" fill="none"/>'+
    '<path d="M0 560C70 552 150 570 230 562S320 556 360 566" stroke="#000" stroke-opacity=".18" stroke-width="9" fill="none"/>';
  for(let i=0;i<26;i++){ const x=rnd()*350+5, y=392+rnd()*310, r=.8+rnd()*2.1; soil+='<ellipse cx="'+f1(x)+'" cy="'+f1(y)+'" rx="'+f1(r*1.3)+'" ry="'+f1(r)+'" fill="'+(rnd()<.5?'#5a4129':'#150c05')+'" opacity="'+f1(.35+rnd()*.35)+'"/>'; }

  /* ── AKAR: bentuk meruncing, pangkalnya menyatu dengan batang (leher akar) ── */
  const R=[
    {s:[[196,388,176,432,142,468,112,500],[112,500,96,522,80,562,70,614]],w:17},
    {s:[[200,390,206,442,216,488,226,530],[226,530,238,568,233,606,222,660]],w:16},
    {s:[[206,388,238,426,274,448,300,484],[300,484,318,510,324,550,316,598]],w:15},
    {s:[[128,484,150,506,164,540,156,604]],w:6.5},
    {s:[[116,497,98,488,72,500,52,540]],w:5.5},
    {s:[[228,534,254,542,276,558,286,608]],w:6},
    {s:[[292,472,312,464,332,472,346,504]],w:5},
    {s:[[176,428,146,416,116,422,90,448]],w:5}
  ];
  let roots='', veins='', hair='';
  R.forEach(function(r,k){
    const pts=chain(r.s,12), d=taper(pts,r.w,1.4,.9);
    roots+='<path d="'+d+'" fill="url(#mtRoot)" stroke="#1a0f06" stroke-width=".9" stroke-linejoin="round"/>';
    if(k<3){ veins+='<path d="'+line(pts.filter(function(_,i){return i%2===0;}))+'" stroke="url(#mtGold)" stroke-width="1.3" stroke-dasharray="2 6" stroke-linecap="round" fill="none" opacity=".8"/>'; }
    if(k<3) roots+='<path d="'+line(pts.slice(1,Math.floor(pts.length*.85)).map(function(p){return [p[0]-r.w*.12,p[1]];}))+'" stroke="#9a7048" stroke-opacity=".35" stroke-width="1" fill="none"/>';
    /* akar rambut halus di sepanjang akar utama */
    if(k<3) for(let j=0;j<5;j++){ const q=pts[3+Math.floor(rnd()*(pts.length-5))], dir=(rnd()<.5?-1:1), ln=10+rnd()*16;
      hair+='<path d="M'+f1(q[0])+' '+f1(q[1])+'q'+f1(dir*ln*.5)+' '+f1(ln*.3)+' '+f1(dir*ln)+' '+f1(ln*.8)+'" stroke="#5d4228" stroke-width="1.1" stroke-linecap="round" fill="none"/>'; }
  });
  const tips=[[70,614],[222,660],[316,598],[156,604],[52,540],[286,608],[346,504],[90,448]];
  let glow=''; tips.forEach(function(t,k){ glow+=(k<5?'<circle cx="'+t[0]+'" cy="'+t[1]+'" r="7" fill="#a6f08a" opacity=".16"/>':'')+'<circle cx="'+t[0]+'" cy="'+t[1]+'" r="'+(k<5?3:2.2)+'" fill="#a6f08a"/>'; });

  /* ── BATANG meruncing (melebar di pangkal), serat kulit kayu, sorot cahaya kiri ── */
  const trunkPts=chain([[200,396,199,344,201,292,200,228]],16);
  const trunk='<path d="'+taper(trunkPts,54,19,2.1)+'" fill="url(#mtBark)" stroke="#2a190b" stroke-width=".8" stroke-linejoin="round"/>';
  let bark=''; [[-9,.9],[-3,.6],[5,.8],[11,.5]].forEach(function(o,k){
    const pts=trunkPts.filter(function(_,i){ return i>=2&&i<=14; }).map(function(p,i){ const t=i/12; return [p[0]+o[0]*(1-t*.45)+Math.sin(i*1.3+k)*1.1,p[1]]; });
    bark+='<path d="'+line(pts)+'" stroke="'+(k%2?'#c39663':'#2b1a0c')+'" stroke-opacity="'+(k%2?.28:.5)+'" stroke-width="'+o[1]+'" fill="none" stroke-linecap="round"/>'; });
  bark+='<ellipse cx="205" cy="318" rx="3" ry="6.5" fill="#24150a" opacity=".55"/><ellipse cx="195" cy="272" rx="2.4" ry="5" fill="#24150a" opacity=".45"/>';

  /* ── RANTING: percabangan rekursif (sudut & panjang menurun), ujungnya jadi tempat daun ── */
  let branches='', btips=[];
  const limb=function(x,y,ang,len,w,depth){
    const bend=(rnd()-.5)*.6, a1=ang+bend, a2=ang-bend*.6;
    const p=[x,y, x+Math.sin(a1)*len*.38,y-Math.cos(a1)*len*.38, x+Math.sin(a2)*len*.72,y-Math.cos(a2)*len*.72, x+Math.sin(ang)*len,y-Math.cos(ang)*len];
    const w1=w*.56;
    branches+='<path d="'+taper(bz(p,10),w,w1)+'" fill="url(#mtBark)" stroke="#2a190b" stroke-width=".7" stroke-linejoin="round"/>';
    if(depth>0){ const k=depth>1?3:2; for(let j=0;j<k;j++){ const off=(j-(k-1)/2)*(.55+rnd()*.25); limb(p[6],p[7],ang*.35+off,len*(.68+rnd()*.12),w1*.96,depth-1); } }
    else btips.push([p[6],p[7]]);
  };
  limb(200,326,-1.28,40,6,0); limb(200,306,1.2,44,6.5,0);          // ranting rendah (masa BIBIT BARU)
  limb(200,276,-1.12,54,8,1); limb(200,252,1.08,58,8.5,1);           // cabang samping
  limb(200,236,-.62,72,13,2); limb(200,236,.6,74,13,2); limb(200,238,.02,88,12,2); // cabang utama → tajuk

  /* ── TAJUK: bobot warna berlapis (gelap di belakang → terang di depan), bukan lingkaran tempelan ── */
  const blobs=[[200,112,118,74],[122,148,66,48],[278,148,66,48],[200,64,66,46],[148,92,60,44],[254,92,60,44],[96,168,44,30],[304,168,44,30]];
  let can='<g filter="url(#mtSoft)">';
  blobs.forEach(function(b){ can+='<ellipse cx="'+b[0]+'" cy="'+b[1]+'" rx="'+b[2]+'" ry="'+b[3]+'" fill="#0f3322"/>'; });
  can+='</g><g filter="url(#mtSoft)">';
  blobs.forEach(function(b){ can+='<ellipse cx="'+(b[0]-3)+'" cy="'+(b[1]-4)+'" rx="'+f1(b[2]*.86)+'" ry="'+f1(b[3]*.82)+'" fill="url(#mtCan)"/>'; });
  can+='</g><ellipse cx="170" cy="84" rx="54" ry="24" fill="#d9ffb8" opacity=".13"/><ellipse cx="128" cy="136" rx="30" ry="15" fill="#d9ffb8" opacity=".1"/>';
  const inside=function(x,y){ return blobs.some(function(b){ const dx=(x-b[0])/b[2], dy=(y-b[1])/b[3]; return dx*dx+dy*dy<=.92; }); };
  const PAL=['#1b5f30','#2b8340','#47a24e','#86cf68'];
  let leaves='', n=0, guard=0;
  while(n<190 && guard<3000){ guard++; const x=60+rnd()*280, y=20+rnd()*190; if(!inside(x,y)) continue; n++;
    const light=Math.max(0,Math.min(3.99,((200-x)/240+(110-y)/260+rnd()*.9+.25)*2.2));
    leaves+='<use href="#mtLf" transform="translate('+f1(x)+' '+f1(y)+') rotate('+Math.floor(rnd()*360)+') scale('+f1(1+rnd()*.8)+')" fill="'+PAL[Math.floor(light)]+'"/>'; }
  btips.forEach(function(t){ for(let j=0;j<8;j++){ const a=rnd()*6.283, r=rnd()*16;
    leaves+='<use href="#mtLf" transform="translate('+f1(t[0]+Math.cos(a)*r)+' '+f1(t[1]+Math.sin(a)*r)+') rotate('+Math.floor(rnd()*360)+') scale('+f1(.8+rnd()*.5)+')" fill="'+PAL[1+Math.floor(rnd()*3)]+'"/>'; } });
  let flowers=''; [[128,120],[170,70],[232,66],[276,112],[150,160],[250,160],[200,48],[110,150],[290,150],[185,100],[225,124]].forEach(function(f,k){
    flowers+='<circle cx="'+f[0]+'" cy="'+f[1]+'" r="'+(k%3===0?3.6:2.8)+'" fill="'+(k%2?'#ffc2d9':'#fff3c4')+'"/><circle cx="'+f[0]+'" cy="'+f[1]+'" r="1.1" fill="#e8b04a"/>'; });
  let fruits=''; [[140,132],[260,130],[198,176],[168,104],[238,98],[210,60],[120,100],[285,98]].forEach(function(f){
    fruits+='<circle cx="'+f[0]+'" cy="'+(f[1]+1.2)+'" r="5.6" fill="#000" opacity=".25"/><circle cx="'+f[0]+'" cy="'+f[1]+'" r="5.2" fill="url(#mtFruit)"/><circle cx="'+(f[0]-1.6)+'" cy="'+(f[1]-1.8)+'" r="1.3" fill="#fff" opacity=".7"/>'; });
  /* bunga tiap anak ranting rendah (hasil dini) */
  const crown='<g opacity="'+op(S[7])+'">'+(cur>=5?'<path d="M150 120L90 372H190ZM250 120L310 372H210Z" fill="url(#mtRay)"/>':'')+can+leaves+flowers+fruits+'</g>';

  /* ── rumput di permukaan tanah ── */
  let grass=''; for(let x=8;x<356;x+=13){ if(x>166&&x<236) continue; const y=372+Math.sin(x/37)*2.2, h=7+rnd()*7;
    grass+='<path d="M'+f1(x)+' '+f1(y)+'q-1.5 -'+f1(h*.7)+' -4.5 -'+f1(h)+'M'+f1(x)+' '+f1(y)+'q.5 -'+f1(h*.9)+' 1 -'+f1(h*1.2)+'M'+f1(x)+' '+f1(y)+'q2 -'+f1(h*.6)+' 5 -'+f1(h*.9)+'" stroke="#5f8c40" stroke-width="1.3" stroke-linecap="round" fill="none" opacity=".85"/>'; }

  /* ── BIBIT AWAL & PERTUMBUHAN (kiri): biji + tunas bercabang daun ── */
  const seedG='<g opacity="'+op(S[0])+'"><ellipse cx="58" cy="392" rx="7" ry="9.5" fill="#a97a43"/><ellipse cx="55.5" cy="388" rx="2.2" ry="3.6" fill="#f3d38a" opacity=".6"/><path d="M58 384C57 380 59 376 58 372" stroke="#8fbf6e" stroke-width="1.6" fill="none"/></g>';
  const sproutG='<g opacity="'+op(S[1])+'"><path d="'+taper(bz([58,374,60,356,57,338,58,322],10),4.2,2.2)+'" fill="#7fb858"/>'+
    '<use href="#mtLf" transform="translate(58 346) rotate(-155) scale(1.5)" fill="#47a24e"/><use href="#mtLf" transform="translate(58 340) rotate(-25) scale(1.5)" fill="#6cc15c"/>'+
    '<use href="#mtLf" transform="translate(58 326) rotate(-120) scale(1.15)" fill="#86cf68"/><use href="#mtLf" transform="translate(58 324) rotate(-62) scale(1.15)" fill="#a2e07a"/></g>';

  /* ── jalur perjalanan (urat emas dari akar → batang → tajuk) ── */
  const SEG=['',
    'M58 404L58 326',
    'M58 404C60 444 84 478 112 500',
    'M112 500C150 546 198 564 226 530',
    'M226 530C222 514 219 500 216 486',
    'M216 486C212 470 209 450 206 433',
    'M206 433C203 415 201 400 200 380L200 304',
    'M200 304L200 152'];
  const DST=[0,1,2,3,4,5,6,7];
  let segs=''; for(let i=1;i<8;i++){ segs+='<path class="mt-seg mt-seg-'+S[i]+'" d="'+SEG[i]+'" fill="none" stroke-linecap="round"/>'; }
  const NODES=[ [58,404,11,'01',78,408,SHORT[0]], [58,324,11,'02',78,328,SHORT[1]], [112,500,11,'03',130,504,SHORT[2]],
    [226,530,11,'04',244,534,SHORT[3]],
    [200,304,11,'05',217,308,SHORT[4]], [200,152,11,'06',200,26,SHORT[5]+' · DAN SETERUSNYA'] ];
  let nodes='';
  NODES.forEach(function(nd,i){ const s=S[i<4?i:i+2], small=nd[2]<10;   /* S punya 8 indeks (ruas jalur); simpul hanya 6 */
    nodes+=(s==='now'?'<circle class="mt-pulse" cx="'+nd[0]+'" cy="'+nd[1]+'" r="'+(nd[2]+1)+'" fill="none" stroke="#fff3c4" stroke-width="1.5"/>':'')+
     '<circle cx="'+nd[0]+'" cy="'+nd[1]+'" r="'+nd[2]+'" class="mt-node mt-node-'+s+'"/><text x="'+nd[0]+'" y="'+f1(nd[1]+(small?2.6:3.6))+'" text-anchor="middle" class="mt-num mt-num-'+s+'"'+(small?' style="font-size:7px"':'')+'>'+nd[3]+'</text>'+
     '<text x="'+nd[4]+'" y="'+nd[5]+'" text-anchor="'+(i===5?'middle':'start')+'" class="mt-lbl mt-lbl-'+s+'">'+nd[6]+'</text>'; });
  nodes+='<text x="217" y="320" class="mt-lbl mt-lbl-'+S[6]+'" style="font-size:7.5px;letter-spacing:.5px">DAY 1 · '+fmt(MCFA_CORE.projectStart)+' · USIA '+mcfaAgeOn(mcfaParse(MCFA_CORE.projectStart))+'</text>';

  const svg='<svg viewBox="0 0 360 720" class="mt-svg" role="img" aria-label="Pohon kehidupan: enam fase menuju Bibit Baru pada '+fmt(MCFA_CORE.projectStart)+'"><defs>'+
   '<linearGradient id="mtSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040916"/><stop offset=".6" stop-color="#0d2247"/><stop offset="1" stop-color="#2a566f"/></linearGradient>'+
   '<linearGradient id="mtSoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a1a"/><stop offset=".45" stop-color="#20150c"/><stop offset="1" stop-color="#0b0603"/></linearGradient>'+
   '<linearGradient id="mtBark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c29360"/><stop offset=".38" stop-color="#8a5f36"/><stop offset=".8" stop-color="#4b3019"/><stop offset="1" stop-color="#34200f"/></linearGradient>'+
   '<linearGradient id="mtRoot" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a5434"/><stop offset=".55" stop-color="#4a3220"/><stop offset="1" stop-color="#2b1b0e"/></linearGradient>'+
   '<radialGradient id="mtCan" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#3d9a4a"/><stop offset=".6" stop-color="#1f6a34"/><stop offset="1" stop-color="#154a26"/></radialGradient>'+
   '<radialGradient id="mtFruit" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#ffd27a"/><stop offset=".5" stop-color="#e8573a"/><stop offset="1" stop-color="#8d1c1c"/></radialGradient>'+
   '<linearGradient id="mtGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b0"/><stop offset="1" stop-color="#e0a93a"/></linearGradient>'+
   '<radialGradient id="mtGlow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".5"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>'+
   '<radialGradient id="mtMoonHalo"><stop offset="0" stop-color="#cfe0ff" stop-opacity=".35"/><stop offset="1" stop-color="#cfe0ff" stop-opacity="0"/></radialGradient>'+
   '<radialGradient id="mtVig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>'+
   '<linearGradient id="mtRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".2"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></linearGradient>'+
   '<filter id="mtSoft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.6"/></filter>'+
   '<path id="mtLf" d="M0 0C2.5-3.6 8.5-3.8 12 0C8.5 3.8 2.5 3.6 0 0Z"/>'+
   '</defs>'+
   '<rect width="360" height="374" fill="url(#mtSky)"/>'+stars+moon+'<ellipse cx="200" cy="374" rx="190" ry="40" fill="url(#mtGlow)" opacity=".5"/>'+
   soil+
   '<g opacity="'+op(S[2])+'">'+roots+hair+'</g><g opacity="'+op(S[3])+'">'+veins+glow+'</g>'+
   '<ellipse cx="200" cy="374" rx="122" ry="10" fill="#000" opacity=".38"/>'+
   '<g opacity="'+op(S[6])+'">'+branches+trunk+bark+'</g>'+
   crown+
   '<path d="M0 372C50 366 110 376 200 372C270 368 320 376 360 370" stroke="#6b8a4a" stroke-width="1.6" fill="none" opacity=".75"/>'+grass+
   '<rect x="0" y="374" width="360" height="346" fill="url(#mtVig)"/>'+
   seedG+sproutG+segs+nodes+'</svg>';

  /* ── baris timeline: 6 fase + gerbang DAY 1 (transisi Penyembuhan → Bibit Baru) ── */
  const stateTxt=function(s){ return s==='done'?'SELESAI':s==='now'?'SEKARANG':'BERIKUTNYA'; };
  const toDay1=mcfaDaysBetween(today,mcfaParse(MCFA_CORE.projectStart));
  const gate=function(){   /* penanda transisi menuju BIBIT BARU — tanggal & usia dari MCFA_CORE */
    const gs=cur>3?'done':'next', age=mcfaAgeOn(mcfaParse(MCFA_CORE.projectStart));
    const when=toDay1>0?(toDay1.toLocaleString('id-ID')+' HARI LAGI'):(toDay1===0?'HARI INI':'SUDAH DIMULAI');
    return '<div class="mt-row mt-gate mt-'+gs+'"><div class="mt-no mt-no-s">D1</div><div class="mt-info"><b>GERBANG DAY 1 · BIBIT BARU</b><span class="mt-sub">PENYEMBUHAN SELESAI — BIBIT BARU MULAI DITANAM</span>'+
      '<span class="mt-range">'+fmt(MCFA_CORE.projectStart)+' · USIA '+age+' TAHUN</span><span class="mt-age">DAY 1 DARI '+MCFA_DERIVED.projectTotalDays.toLocaleString('id-ID')+' · '+when+'</span></div><div class="mt-badge">'+stateTxt(gs)+'</div></div>';
  };
  let rows='';
  LIFE_PHASES.forEach(function(p,i){
    const s=pst(i);
    const umur=p.ageEnd===null?p.ageStart+' TAHUN DAN SETERUSNYA':(p.ageStart===p.ageEnd?p.ageStart+' TAHUN':p.ageStart+' – '+p.ageEnd+' TAHUN');
    let sess='';
    if(p.key==='penyembuhan'){
      const dayBefore=MCFA_CORE.treatmentEnd, coreNow=today<=mcfaParse(dayBefore);
      sess='<div class="mt-sess"><div class="mt-sess-r mt-sess-'+(coreNow?'now':'done')+'"><b>PENYEMBUHAN INTI</b><span>'+fmt(p.start)+' → '+fmt(dayBefore)+'</span><em>'+(coreNow?'BERJALAN':'SELESAI')+'</em></div></div>';
    }
    /* progres waktu semua fase, dari tanggal LIFE_PHASES */
    let prog='<div class="mt-prog-t">'+(s==='next'?'BELUM DIMULAI':'SEDANG BERJALAN')+' · BERKELANJUTAN</div>';
    if(p.days){ const el=Math.min(p.days,Math.max(0,mcfaDaysBetween(mcfaParse(p.start),today)+1)); const pc=Math.round(el/p.days*100); prog='<div class="mt-prog"><i style="width:'+pc+'%"></i></div><div class="mt-prog-t">'+el.toLocaleString('id-ID')+' / '+p.days.toLocaleString('id-ID')+' HARI · '+pc+'%</div>'; }
    const det=function(lb,tx){ return '<span class="mt-dl">'+lb+'</span><span class="mt-dt">'+tx+'</span>'; };
    const detail='<details class="mt-det"><summary>BUKA DETAIL FASE '+p.no+'</summary>'+det('IDENTITAS',p.identity+(p.subIdentity?' · '+p.subIdentity:''))+det('DESKRIPSI',p.meaning)+det('FOKUS',p.focus.join(' · '))+det('FILOSOFI',(p.metaphor?p.metaphor+'<br>':'')+'“'+p.narasi+'”')+(p.extra?det('CATATAN',p.extra):'')+'</details>';
    const day1=(p.key==='bibit-baru')?'<span class="mt-note">DAY 1 M.C.F.A PROJECT · '+fmt(MCFA_CORE.projectStart)+'<br>DAY 1 M.C.F.A STUDIO · '+fmt(MCFA_CORE.studioStart)+'</span>':'';
    /* fase 05 = tiga tahap berurutan (05.1–05.3). Tanggal dari MCFA_STAGES, nama dari MCFA_TAHAP_INFO; status & progres dihitung dari tanggal hari ini (tidak disimpan). */
    const tahap3=(p.key==='bibit-baru')?'<div class="mt-sg" aria-label="Tiga tahap fase '+p.no+'">'+MCFA_STAGES.map(function(g){
      const t=MCFA_TAHAP_INFO[g.n-1], st=today<mcfaParse(g.start)?'next':(today>mcfaParse(g.end)?'done':'now');
      const el=Math.min(g.days,Math.max(0,mcfaDaysBetween(mcfaParse(g.start),today)+1));
      const pc=st==='done'?100:Math.min(99,Math.round(el/g.days*100));
      return '<details class="mt-sgi mt-sg-'+st+'" data-tahap="'+g.n+'"><summary><span class="mt-sgn">'+p.no+'.'+g.n+'</span>'+
        '<span class="mt-sgh"><b>TAHAP '+g.n+': '+t.nama+'</b><small>'+t.identitas.replace(/&/g,'&amp;')+'</small><small>'+fmt(g.start)+' – '+fmt(g.end)+'</small></span>'+
        '<em>'+(st==='now'?'SEDANG BERJALAN':(st==='done'?'SELESAI':'BELUM DIMULAI'))+'</em>'+
        '<span class="mt-sgp"><i style="width:'+pc+'%"></i></span><span class="mt-sgt">'+el.toLocaleString('id-ID')+' / '+g.days.toLocaleString('id-ID')+' HARI · '+pc+'%</span></summary>'+
        '<div class="mt-sgd"><b>FOKUS TAHAP</b>'+t.fokus.join(' · ')+'<b>SUBFASE</b>'+t.subfase.join(' → ')+(g.n>1?'<b>SYARAT</b>Aktif setelah Tahap '+(g.n-1)+' selesai.':'')+'</div></details>';
    }).join('')+'</div>':'';
    rows+='<div class="mt-row mt-'+s+'" id="mt-ph-'+p.no+'"><div class="mt-no">'+p.no+'</div><div class="mt-info"><b>'+SHORT[i]+'</b><span class="mt-sub">'+p.subtitle+'</span><span class="mt-range">'+fmt(p.start)+' → '+p.endLabel+'</span><span class="mt-age">'+umur+(p.days?' · '+p.days.toLocaleString('id-ID')+' HARI':' · BERKELANJUTAN')+'</span><span class="mt-tr">'+SHORT[i].charAt(0)+SHORT[i].slice(1).toLowerCase()+' → '+TR[i]+'</span>'+day1+sess+prog+detail+'</div><div class="mt-badge">'+stateTxt(s)+'</div>'+tahap3+'</div>';
    if(p.key==='penyembuhan') rows+=gate();
  });
  const where=cur===3?MCFA_DERIVED.projectStatus(today):'';
  const head='<div class="mt-head"><div class="mt-kicker">ENAM FASE · MENUJU BIBIT BARU</div><div class="mt-now">SEKARANG — FASE '+LIFE_PHASES[cur].no+' · '+SHORT[cur]+'</div>'+
    (where?'<div class="mt-count" style="color:#f3d38a;font-weight:800">'+where+'</div>':'')+
    (toDay1>0?'<div class="mt-count">'+toDay1.toLocaleString('id-ID')+' HARI menuju DAY 1 M.C.F.A PROJECT · '+fmt(MCFA_CORE.projectStart)+'</div>':'')+'</div>';
  const jump='<div class="mt-jump">'+LIFE_PHASES.map(function(p,i){ return '<button type="button" class="'+(i===cur?'on':'')+'" onclick="mcfaOpenPhase(\''+p.no+'\')"><b>'+p.no+'</b>'+SHORT[i]+'</button>'; }).join('')+'</div>';
  wrap.innerHTML=head+jump+svg+'<div class="mt-rows">'+rows+'</div>';
}
function mcfaOpenPhase(no){ const row=document.getElementById('mt-ph-'+no); if(!row) return; const d=row.querySelector('.mt-det'); if(d) d.open=true; row.scrollIntoView({behavior:'smooth',block:'start'}); }
function mcfaRenderPeriods(){
  mcfaBindDates();
}
function mcfaInitHistory(){ mcfaBuildPhaseChapters(); mcfaRenderTree(); mcfaRenderPeriods(); mcfaRenderAge(); mcfaSelfCheck(); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mcfaInitHistory); else mcfaInitHistory();

/* ═══ JADWAL OLAHRAGA — SUMBER TUNGGAL (Running / Strength Training + Angkat Beban, Latihan Kaki, Latihan Lengan) ═══
   Index = getDay(): 0 Minggu … 6 Sabtu. Running: Minggu, Selasa, Rabu, Jumat. Strength Training: Senin, Kamis, Sabtu.
   Pembagian harian (Kegiatan Sehari-hari):
     PAGI  → Angkat Beban  +  Running ATAU Strength Training (sesuai hari)
     SORE  → Latihan Kaki
     MALAM → Latihan Lengan
   Semua bagian aplikasi membaca nama & jadwal dari sini (tidak ada daftar kedua). */
var MCFA_WORKOUT = (function(){
  var SCH=['run','str','run','run','str','run','str'];
  var NM={run:'Running',str:'Strength Training'};
  var HR=['MIN','SEN','SEL','RAB','KAM','JUM','SAB'];
  var HF=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
  var FIX={lift:'Angkat Beban', leg:'Latihan Kaki', arm:'Latihan Lengan'};
  var PLAN=[['pagi','lift'],['pagi','main'],['sore','leg'],['malam','arm']];
  var SLOT_LB={pagi:'PAGI',sore:'SORE',malam:'MALAM'};
  function toDate(d){
    if(d instanceof Date) return d;
    d=String(d||'');
    if(d.indexOf('ba_')===0){ var p=d.slice(3).split('_'); return new Date(+p[0],+p[1]-1,+p[2]); }
    return mcfaParse(d);
  }
  /* Awal resmi: Workout DAY 1 = Running DAY 1 = MCFA_CORE.workoutStart / runningStart (1 JAN 2027). DAY ke-n; ≤0 = belum dimulai. */
  function dayFrom(from,d){ return mcfaDaysBetween(mcfaParse(from), mcfaMidnight(toDate(d))) + 1; }
  function workoutDay(d){ return dayFrom(MCFA_CORE.workoutStart, d); }
  function runningDay(d){ return dayFrom(MCFA_CORE.runningStart, d); }
  /* PEMANASAN 12 DES 2026 saja (Pemanasan Day 1/1): hitungan TERPISAH — tidak pernah dicampur dengan Workout/Running DAY resmi. 0 di luar masa pemanasan. */
  function warmupDay(d){ return MCFA_DERIVED.warmupDayOf(mcfaMidnight(toDate(d))); }
  function stage(d){ var m = mcfaMidnight(toDate(d)); return warmupDay(m) > 0 ? 'warmup' : (workoutDay(m) >= 1 ? 'official' : (m < mcfaParse(MCFA_CORE.warmupStart) ? 'before' : 'between')); }
  function type(d){ return SCH[toDate(d).getDay()]; }
  function name(d){ return NM[type(d)]; }
  /* nama item olahraga: lift / leg / arm tetap; main = Running atau Strength Training menurut hari */
  function item(kind,d){ return kind==='main' ? name(d) : (FIX[kind]||''); }
  function plan(d){ return PLAN.map(function(p){ return {slot:p[0],kind:p[1],label:item(p[1],d)}; }); }
  /* Nama Running / Strength Training HANYA muncul pada satu item per hari (data-wk="main" / kind 'main').
     Tugas pendukung (Pemanasan, Pendinginan & Stretching) memakai teks dasarnya, supaya nama olahraga tidak tercatat dua kali. */
  function relabel(base,d,slot){ return base; }
  function bar(d){
    var dt=toDate(d), cur=dt.getDay(), t=type(dt), h='<div class="wk-bar" role="group" aria-label="Jadwal olahraga"><div class="wk-today"><span>OLAHRAGA HARI INI</span><b class="'+t+'">'+NM[t]+'</b></div><div class="wk-week">';
    for(var i=0;i<7;i++) h+='<span class="wk-d '+SCH[i]+(i===cur?' on':'')+'" title="'+HF[i]+' — '+NM[SCH[i]]+'"><small>'+HR[i]+'</small><i>'+(SCH[i]==='run'?'RUN':'STR')+'</i></span>';
    h+='</div><div class="wk-plan">';
    plan(dt).forEach(function(x){ h+='<span class="wk-p '+x.slot+'"><small>'+SLOT_LB[x.slot]+'</small><b>'+x.label+'</b></span>'; });
    return h+'</div></div>';
  }
  return {schedule:SCH, names:NM, fixed:FIX, plan:plan, item:item, type:type, name:name, relabel:relabel, bar:bar,
          workoutStart:MCFA_CORE.workoutStart, runningStart:MCFA_CORE.runningStart, workoutDay:workoutDay, runningDay:runningDay,
          warmupStart:MCFA_CORE.warmupStart, warmupEnd:MCFA_CORE.warmupEnd, warmupDay:warmupDay, warmupTotal:MCFA_DERIVED.warmupTotalDays, stage:stage,
          workoutStarted:function(d){ return workoutDay(d) >= 1; }, runningStarted:function(d){ return runningDay(d) >= 1; }};
})();
window.MCFA_WORKOUT = MCFA_WORKOUT;

/* MCFA_CORE sudah siap → hapus checklist harian bertanggal sebelum DAY 1 (modul 00 dimuat lebih awal dan belum tahu batasnya) */
try{ if(window.MCFA_MIGRATE && MCFA_MIGRATE.purge){ window.MCFA_CORE = MCFA_CORE; MCFA_MIGRATE.purge.run(); } }catch(e){}
window.MCFA_CORE = MCFA_CORE; window.LIFE_PHASES = LIFE_PHASES; window.MCFA_DERIVED = MCFA_DERIVED; window.MCFA_STAGES = MCFA_STAGES; window.MCFA_TAHAP_INFO = MCFA_TAHAP_INFO; window.mcfaStageOn = mcfaStageOn;
