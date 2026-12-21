/* PETA PERTUMBUHAN KARIR — semua angka otomatis dari MCFA_TAHAP.def (target) + MCFA_CORE (tanggal) + data akun (capaian). */
(function(){
  'use strict';
  var view=null, tmr=null;
  function fk(v){ return v>=1000000 ? (Math.round(v/100000)/10).toLocaleString('id-ID')+' JT' : Math.round(v/1000).toLocaleString('id-ID')+' RB'; }
  /* format checkpoint: 2 desimal untuk juta supaya langkah 10% (mis. 1,05 JT · 1,1 JT · 1,15 JT) tidak tampak kembar */
  function fkc(v){ return v>=1000000 ? (Math.round(v/10000)/100).toLocaleString('id-ID',{maximumFractionDigits:2})+' JT' : Math.round(v/1000).toLocaleString('id-ID')+' RB'; }
  var rmOpen={};   /* status buka/tutup tiap bagian — bertahan saat peta digambar ulang */
  function acc(key,title,hint,inner){
    return '<details class="rm-acc" data-k="'+key+'"'+(rmOpen[key]?' open':'')+'><summary><span class="rm-acc-t">'+title+'</span><span class="rm-acc-h">'+hint+'</span></summary><div class="rm-acc-b">'+inner+'</div></details>';
  }
  function nowD(){ try{ return mcfaNowJakarta(); }catch(e){ return mcfaMidnight(); } }
  function activeStage(){ return MCFA_TAHAP.running(); }   /* satu implementasi (modul 23) */
  function from(n,k){ return n===1?0:MCFA_TAHAP.def[n-1][k]; }
  function prog(n){            // 0..1 posisi hari ini di dalam tahap n
    var D=MCFA_TAHAP.def[n], d=nowD(), tot=mcfaDaysInclusive(D.start,D.end), el=mcfaDaysBetween(mcfaParse(D.start),d)+1;
    return Math.max(0,Math.min(1,el/tot));
  }
  /* Angka capaian SEMUA dari MCFA_STUDIO.aggregate (satu sumber): persen = Σ min(aktual, target akun) / Σ target akun.
     Rata-rata mentah per akun tetap ditampilkan sebagai informasi, tetapi BAR tidak lagi dihitung dari rata-rata mentah
     (satu akun yang melampaui target menutupi akun lain yang belum). */
  function metric(label,k,field,n,ids,act){
    var D=MCFA_TAHAP.def[n], goal=D[k], lo=from(n,k), p=n===act?prog(n):(n<act?1:0);
    var tNow=lo+(goal-lo)*p, g=MCFA_STUDIO.aggregate(ids,n,field), avgRaw=g.n?g.actual/g.n:0;
    var tw=goal?Math.min(100,tNow/goal*100):0, aw=g.pct||0;
    return '<div class="rm-m"><div class="rm-mt"><b>'+label+'</b><span>target hari ini '+fk(tNow)+' → akhir '+fk(goal)+'</span></div>'+
      '<div class="rm-bar"><div class="tg" data-w="'+tw+'"></div><div class="ac" data-w="'+aw+'"></div></div>'+
      '<div class="rm-leg">'+(n===act?'Rata-rata '+fk(avgRaw)+' per akun · '+g.hit+' / '+g.n+' akun capai target':(n<act?'Tahap selesai':'Belum dimulai'))+'</div></div>';
  }
  /* ── ROADMAP BULANAN (Bagian 4): data = MCFA_ROADMAP (04-core-timeline.js). Target bulanan = interpolasi HARI proporsional dari titik awal tahap ke target akhir tahap (sama dengan prog(n)), jadi tidak menumpuk di Januari. ── */
  function esc(t){ return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function monthEnd(ym){ var y=+ym.slice(0,4), m=+ym.slice(5,7); return mcfaIso(new Date(y,m,0)); }
  function tgtAt(n,k,iso){ var D=MCFA_TAHAP.def[n], lo=from(n,k), p=Math.max(0,Math.min(1,mcfaDaysInclusive(D.start,iso)/mcfaDaysInclusive(D.start,D.end))); return Math.round(lo+(D[k]-lo)*p); }
  function roadmap(){ return (typeof MCFA_ROADMAP!=='undefined')?MCFA_ROADMAP:null; }   /* const global (bukan properti window) */
  function stageMonths(n){ var R=roadmap(); return R?R.bulan.filter(function(b){ return b.n===n; }):[]; }
  function monthBlock(n,subRows,d){
    var R=roadmap(); if(!R) return '';
    var ms=stageMonths(n), I=R.stages[n-1], todayIso=mcfaIso(d), nowYm=todayIso.slice(0,7);
    var rows=ms.map(function(b){
      var end=monthEnd(b.ym), pass=end<todayIso, isNow=b.ym===nowYm, sub=tgtAt(n,'yt',end), tt=tgtAt(n,'tt',end);
      var reached=subRows.filter(function(r){ return r.actual>=sub; }).length, all=subRows.length>0&&reached===subRows.length;
      var cls='rm-bl'+(isNow?' now':(pass?(all?' ok':' late'):'')), note=(pass&&!all&&subRows.length)?' · '+reached+'/'+subRows.length+' akun':'';
      var dd=mcfaParse(b.ym+'-01');
      return '<div class="'+cls+'"><div class="rm-bl-m"><b>'+formatMonthUpper(dd).slice(0,3)+'</b><small>'+dd.getFullYear()+'</small></div><div><div class="rm-bl-f">'+esc(b.fokus)+'</div>'+
        '<div class="rm-bl-t"><span class="rm-bl-lv">'+esc(R.level[b.mon])+'</span>'+(b.eval?'<span class="rm-bl-lv ev">EVALUASI</span>':'')+'<span class="rm-bl-n">'+(all?'✓ ':'')+'YT '+fk(sub)+' · TT '+fk(tt)+note+'</span></div></div></div>';
    }).join('');
    return '<div class="rm-leg" style="margin-top:2px">PERKEMBANGAN BULANAN · '+esc(I.judul)+'</div><div class="rm-bl-dasar">'+esc(I.rentang)+' · '+esc(I.fokus)+' '+esc(I.dasar)+'</div><div class="rm-bl-list">'+rows+'</div><div class="rm-bl-note">'+esc(R.catatan)+'</div>';
  }
  function kmetric(n,act){
    var D=MCFA_TAHAP.def[n], goal=D.konten, p=n===act?prog(n):(n<act?1:0), tNow=goal*p;
    var g=MCFA_STUDIO.aggregate(null,n,'konten');
    var tw=goal?Math.min(100,tNow/goal*100):0, aw=g.pct||0, f=function(v){ return Math.round(v).toLocaleString('id-ID'); };
    return '<div class="rm-m"><div class="rm-mt"><b>Konten Terupload</b><span>target hari ini '+f(tNow)+' → akhir '+f(goal)+'</span></div>'+
      '<div class="rm-bar"><div class="tg" data-w="'+tw+'"></div><div class="ac" data-w="'+aw+'"></div></div>'+
      '<div class="rm-leg">'+(n===act?'Total '+f(g.actual)+' konten · '+g.hit+' / '+g.n+' akun capai target':(n<act?'Tahap selesai':'Belum dimulai'))+'</div></div>';
  }
  /* Angka teks di halaman Karier yang dulu tertulis tetap kini dihitung dari data/DOM yang sama:
     jumlah jalur karier & target ilmu = jumlah kartu; Status = posisi hari ini terhadap DAY 1; Total Target Audiens = Σ target Tahap 3
     seluruh akun penerima target (kategori akun di Pusat Akun menentukan siapa yang dihitung). */
  function bind(k,txt){ [].forEach.call(document.querySelectorAll('#page-karir [data-kr-bind="'+k+'"]'),function(e){ if(e.textContent!==txt) e.textContent=txt; }); }
  function syncStatic(){
    var pg=document.getElementById('page-karir'); if(!pg||!window.MCFA_STUDIO||!window.MCFA_TAHAP) return;
    var nK=pg.querySelectorAll('#krPanel0 .vision-card').length, nI=pg.querySelectorAll('#krPanel3 .vision-card').length;
    if(nK) bind('n-karir',String(nK)); if(nI) bind('n-ilmu',String(nI));
    var d=nowD(), pS=mcfaParse(MCFA_CORE.projectStart), pE=mcfaParse(MCFA_CORE.projectEnd), st;
    if(d<pS) st='H-'+mcfaDaysBetween(d,pS); else if(d>pE) st='Selesai'; else st='Tahap '+activeStage();
    bind('status',st);
    var G=window.MCFA_TAHAP_GROUPS||{followers:[],subs:[]}, gf=MCFA_STUDIO.aggregate(G.followers,3,'followers'), gs=MCFA_STUDIO.aggregate(G.subs,3,'subs'), tot=gf.target+gs.target;
    bind('aud-total', tot>=1000000 ? (tot/1000000).toLocaleString('id-ID',{maximumFractionDigits:1})+' Juta' : tot.toLocaleString('id-ID'));
    bind('aud-sub', gf.n+' akun followers + '+gs.n+' channel YouTube · jumlah target Tahap 3');
  }
  function render(){
    var box=document.getElementById('krRoadmap'); if(!box||!window.MCFA_TAHAP) return;
    var D=MCFA_TAHAP.def, act=activeStage(), n=view||act, d=nowD(), G=window.MCFA_TAHAP_GROUPS||{followers:[],subs:[]};
    var live, pS=mcfaParse(MCFA_CORE.projectStart);
    if(d<pS) live='DAY 1 DALAM '+mcfaDaysBetween(d,pS)+' HARI';
    else if(d>mcfaParse(MCFA_CORE.projectEnd)) live='PROJECT SELESAI';
    else live='TAHAP '+act+' · DAY '+MCFA_DERIVED.projectDayOf(d).toLocaleString('id-ID')+' DARI '+MCFA_DERIVED.projectTotalDays.toLocaleString('id-ID');
    var cards=[1,2,3].map(function(i){
      var g=i>1?'+'+Math.round((D[i].yt/D[i-1].yt-1)*100)+'% target':'TITIK AWAL';
      return '<button class="rm-c'+(i===n?' view':'')+'" data-n="'+i+'">'+(i===act?'<span class="now">AKTIF</span>':'')+'<div class="n">TAHAP</div><div class="nn">'+i+'</div><div class="g">'+g+'</div></button>';
    }).join('');
    var S=D[n], tot=mcfaDaysInclusive(S.start,S.end), cp='';
    /* CHECKPOINT: ✓ HANYA bila SEMUA akun subscriber sudah ≥ nilai checkpoint (data aktual). Tanggal terlewat tanpa angka tercapai
       ditandai "terlewat" dengan jumlah akun yang sudah sampai — bukan ✓ (sebelumnya ✓ muncul hanya karena tanggalnya lewat). */
    var subRows=MCFA_STUDIO.aggregate(G.subs,n,'subs').rows;
    var msq=stageMonths(n);
    /* CHECKPOINT PROGRES: 10 titik, 10% → 100% (tiap titik berbeda, naik berurutan, titik terakhir = target akhir tahap).
       Persen = posisi di jalur tahap (titik awal tahap → target akhir tahap), sama dengan interpolasi harian prog()/tgtAt(). */
    var lo=from(n,'yt');
    for(var q=1;q<=10;q++){
      var qEnd=mcfaAddDays(S.start,Math.round(tot*q/10)-1), qStart=q===1?S.start:mcfaAddDays(mcfaAddDays(S.start,Math.round(tot*(q-1)/10)-1),1);
      var pass=mcfaParse(qEnd)<=d, nxt=!pass&&mcfaParse(qStart)<=d;
      var sub=Math.round(lo+(S.yt-lo)*q/10);
      var reached=subRows.filter(function(r){ return r.actual>=sub; }).length, all=subRows.length>0&&reached===subRows.length;
      var cls=all?'ok':(pass?'late':(nxt?'nx':'')), mark=all?'✓ ':'';
      var note=(!all&&pass&&subRows.length)?'<small class="rm-cp-n">'+reached+'/'+subRows.length+' akun · terlewat</small>':'';
      var cd=mcfaParse(qEnd);
      cp+='<div class="'+cls+'"><em>'+(q*10)+'%</em><b>'+mark+fkc(sub)+'</b>'+cd.getDate()+' '+formatMonthUpper(cd).slice(0,3)+note+'</div>';
    }
    box.innerHTML='<div class="rm-k">KARIR · PETA PERTUMBUHAN</div><div class="rm-t">Naik Tahap demi Tahap</div><span class="rm-live"><i></i>'+live+'</span>'+
      '<div class="rm-st">'+cards+'</div>'+
      '<div class="rm-goal"><div><b>'+fk(S.yt)+'</b><small>SUBS YT</small></div><div><b>'+fk(S.tt)+'</b><small>FOLLOWERS</small></div><div><b>'+S.konten.toLocaleString('id-ID')+'</b><small>KONTEN</small></div></div>'+
      acc('capaian','Capaian &amp; Target Hari Ini','Subs · Followers · Konten',metric('Subscriber YouTube','yt','subs',n,G.subs,act)+metric('Followers TikTok','tt','followers',n,G.followers,act)+kmetric(n,act))+
      acc('checkpoint','Checkpoint Progres Tahap '+n+' · '+mcfaParse(S.start).getFullYear(),'10 titik · 10% → 100%','<div class="rm-leg">CHECKPOINT SUBS YOUTUBE · TIAP 10% DARI JALUR TAHAP '+n+'</div><div class="rm-cp">'+cp+'</div>')+
      acc('bulanan','Perkembangan Bulanan','12 bulan',monthBlock(n,subRows,d));
    box.querySelectorAll('details.rm-acc').forEach(function(x){ x.addEventListener('toggle',function(){ rmOpen[x.getAttribute('data-k')]=x.open; }); });
    box.querySelectorAll('.rm-c').forEach(function(b){ b.addEventListener('click',function(){ view=+b.getAttribute('data-n'); try{ if(MCFA_TAHAP.get()!==view) MCFA_TAHAP.set(view); }catch(e){} render(); if(navigator.vibrate) navigator.vibrate(8); }); });
    try{ syncStatic(); }catch(e){ console.warn('[KARIR] sinkron angka', e); }
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ box.querySelectorAll('.rm-bar div').forEach(function(e){ e.style.width=e.getAttribute('data-w')+'%'; }); }); });
  }
  function mount(tries){
    var pg=document.getElementById('page-karir'); if(!pg||!window.MCFA_TAHAP||!window.MCFA_STUDIO){ if(tries>0) setTimeout(function(){ mount(tries-1); },250); return; }
    if(document.getElementById('krRoadmap')) return;
    var box=document.createElement('section'); box.id='krRoadmap';
    var anchor=pg.querySelector('.tp-wrap[data-tp-page="karir"]')||pg.querySelector('.kr-page-header');
    if(!anchor){ if(tries>0) setTimeout(function(){ mount(tries-1); },250); return; }
    anchor.parentNode.insertBefore(box,anchor.nextSibling);
    render();
    /* tahap aktif dipilih otomatis (sekali) supaya target tahap langsung tampil di semua halaman */
    try{ if(MCFA_TAHAP.get()===null) MCFA_TAHAP.set(activeStage()); }catch(e){}
    tmr=setInterval(render,60000);
    document.addEventListener('mcfa:data',render); window.addEventListener('storage',render);
    MCFA_TAHAP.onChange(function(n){ if(n!==null&&n!==view){ view=n; render(); } });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){ mount(40); }); else mount(40);
})();
