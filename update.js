/* MERSO UPDATE CENTER - standalone, network-first */
(()=>{
  'use strict';
  const RELEASE_URL = new URL('/app-update.json', location.origin).href;
  const APPLIED_KEY = 'merso_applied_release';
  const PENDING_KEY = 'merso_pending_release';
  const DISMISS_KEY = 'merso_update_dismissed_session';
  const FALLBACK_RELEASE = {"version":"2026.12.06.8","date_label":"۶ دسامبر ۲۰۲۶","title":"بهبود موتور پیشگیری و جستجوی فارسی","summary":"اجرای موتور مستقل‌تر شد و جستجو با حروف و فاصله‌های رایج فارسی سازگارتر شد.","changes":["اصلاح راه‌اندازی موتور حتی اگر رویداد بارگذاری صفحه قبلاً اجرا شده باشد.","جستجوی فارسی با یکسان‌سازی ی و ي، ک و ك، اعراب و نیم‌فاصله.","اختلال CDN نباید مانع اجرای منطق جستجوی موتور شود."]};
  let lastCheck = 0;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function addStyle(){
    if(document.getElementById('merso-update-style')) return;
    const style=document.createElement('style');
    style.id='merso-update-style';
    style.textContent=`#merso-update-card{position:fixed;z-index:2147483000;inset:auto 14px 18px;max-width:560px;margin:auto;background:#fff;border:1px solid #ead7e4;border-radius:20px;box-shadow:0 14px 48px #35132945;padding:18px;color:#30212d;font-family:inherit;direction:rtl}#merso-update-card .mu-top{display:flex;align-items:center;gap:11px;margin-bottom:10px}#merso-update-card .mu-icon{width:42px;height:42px;border-radius:14px;background:#f8e8f1;display:grid;place-items:center;font-size:23px}#merso-update-card .mu-title{font-size:17px;font-weight:800}#merso-update-card .mu-sub{font-size:12px;color:#766574;margin-top:3px}#merso-update-card ul{padding-right:22px;margin:10px 0 14px;line-height:1.9;font-size:13px}#merso-update-card .mu-actions{display:flex;gap:8px;flex-wrap:wrap}#merso-update-card button{border:0;border-radius:12px;padding:11px 15px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}#merso-update-card .mu-primary{background:#7a2e5c;color:white;flex:1}#merso-update-card .mu-later{background:#f5edf2;color:#624a5b}#merso-update-card .mu-version{font-size:11px;color:#897987;margin-top:10px}@media(min-width:600px){#merso-update-card{left:22px;right:auto;width:calc(100% - 44px)}}`;
    document.head.appendChild(style);
  }
  function show(release){
    if(document.getElementById('merso-update-card') || !document.body) return;
    addStyle();
    const changes=Array.isArray(release.changes)?release.changes:[];
    const card=document.createElement('section');
    card.id='merso-update-card';
    card.setAttribute('role','dialog');
    card.setAttribute('aria-live','polite');
    card.setAttribute('aria-label','بروزرسانی جدید مرسو');
    card.innerHTML='<div class="mu-top"><div class="mu-icon">✨</div><div><div class="mu-title">'+esc(release.title||'مرسو بروزرسانی شد!')+'</div><div class="mu-sub">'+esc(release.date_label||'نسخه جدید آماده است')+'</div></div></div><div style="font-size:13px;line-height:1.8">'+esc(release.summary||'امکانات و محتوای تازه به مرسو اضافه شده است.')+'</div>'+(changes.length?'<ul>'+changes.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+'<div class="mu-actions"><button type="button" class="mu-primary" id="merso-update-now">دریافت نسخه جدید</button><button type="button" class="mu-later" id="merso-update-later">فعلاً نه</button></div><div class="mu-version">نسخه '+esc(release.version||'جدید')+' · مرسو</div>';
    document.body.appendChild(card);
    card.querySelector('#merso-update-later').addEventListener('click',()=>{
      try{sessionStorage.setItem(DISMISS_KEY,release.version||'latest')}catch(e){}
      card.remove();
    });
    card.querySelector('#merso-update-now').addEventListener('click',async()=>{
      const button=card.querySelector('#merso-update-now');
      button.disabled=true;
      button.textContent='در حال دریافت نسخه جدید…';
      try{sessionStorage.setItem(PENDING_KEY,release.version||'latest')}catch(e){}
      try{
        const registration=await navigator.serviceWorker?.getRegistration();
        if(registration) await registration.update();
      }catch(e){}
      const url=new URL(location.href);
      url.searchParams.set('merso_refresh',String(Date.now()));
      location.replace(url.href);
    });
  }
  async function check(){
    const now=Date.now();
    if(now-lastCheck<30000) return;
    lastCheck=now;
    try{
      const url=RELEASE_URL+'?check='+now;
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),7000);
      let response;
      try{response=await fetch(url,{method:'GET',cache:'no-store',credentials:'same-origin',signal:controller.signal,headers:{'Cache-Control':'no-cache','Pragma':'no-cache'}})}finally{clearTimeout(timeout)}
      if(!response.ok) throw new Error('Manifest HTTP '+response.status);
      const release=await response.json();
      if(!release || !release.version) throw new Error('Manifest has no version');
      let applied='',dismissed='',pending='';
      try{
        applied=localStorage.getItem(APPLIED_KEY)||'';
        dismissed=sessionStorage.getItem(DISMISS_KEY)||'';
        pending=sessionStorage.getItem(PENDING_KEY)||'';
      }catch(e){}
      if(pending===release.version){
        try{localStorage.setItem(APPLIED_KEY,release.version);sessionStorage.removeItem(PENDING_KEY)}catch(e){}
        applied=release.version;
      }
      if(applied!==release.version && dismissed!==release.version) show(release);
    }catch(error){
      console.warn('[Merso update] Could not check for updates:',error);
      let applied='',dismissed='';
      try{applied=localStorage.getItem(APPLIED_KEY)||'';dismissed=sessionStorage.getItem(DISMISS_KEY)||'';}catch(e){}
      if(applied!==FALLBACK_RELEASE.version && dismissed!==FALLBACK_RELEASE.version) show(FALLBACK_RELEASE);
    }
  }
  function start(){
    check();
    window.addEventListener('focus',check);
    window.addEventListener('pageshow',check);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
    if('serviceWorker' in navigator){
      navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'})
        .then(registration=>registration.update())
        .catch(error=>console.warn('[Merso update] Service worker update check failed:',error));
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
