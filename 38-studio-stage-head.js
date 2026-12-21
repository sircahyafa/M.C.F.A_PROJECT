(function(){
  'use strict';
  function nowD(){ try{ return mcfaNowJakarta(); }catch(e){ return mcfaMidnight(); } }
  function stageNow(){ return MCFA_TAHAP.running(); }
  function mount(){
    var tw=document.querySelector('.tp-wrap[data-tp-page="identitas"]'); if(!tw||!window.MCFA_TAHAP||document.getElementById('stuHead')) return false;
    var w=document.createElement('div'); w.className='dash-wrap dw-stu'; var h=document.createElement('div'); h.id='stuHead';
    tw.parentNode.insertBefore(w,tw); w.appendChild(h); w.appendChild(tw);
    var sig='';
    function paint(){
      var d=nowD(), pS=mcfaParse(MCFA_CORE.projectStart), live;
      var ss=MCFA_DERIVED.studioState(d);   /* TAHAP 7: hitungan hari Studio (MCFA_CORE.studioStart), bukan hari Project */
      if(d>mcfaParse(MCFA_CORE.projectEnd)) live='PROJECT SELESAI'; else if(d<pS || ss.state==='before') live=ss.label; else live='TAHAP '+stageNow()+' · STUDIO DAY '+ss.day.toLocaleString('id-ID')+(ss.day===1?' — UPLOAD FOTO PERTAMA':ss.phase==='growth'?' · '+ss.phaseLabel:'');
      if(live===sig) return; sig=live;
      h.innerHTML='<div class="kh-k">M.C.F.A STUDIO · TAHAPAN</div><div class="kh-t" style="font-size:19px">Akun & Konten per Tahap</div><span class="kh-live"><i></i>'+live+'</span>';
    }
    paint(); setInterval(paint,800); return true;
  }
  function init(){ var t=0, iv=setInterval(function(){ try{ if(mount()||++t>60) clearInterval(iv); }catch(e){ if(++t>60) clearInterval(iv); } },250); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
