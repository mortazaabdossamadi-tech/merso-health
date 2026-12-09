(function(){
  'use strict';
  const init=()=>{
    const section=document.getElementById('preg');
    if(!section||document.getElementById('pregnancyDashboard'))return;
    const style=document.createElement('style');
    style.id='pregnancy-dashboard-style';
    style.textContent=`
      #pregnancyDashboard{direction:rtl;margin:0 0 22px;color:var(--ink)}
      #pregnancyDashboard *{box-sizing:border-box}
      .pd-hero{position:relative;isolation:isolate;overflow:hidden;display:grid;grid-template-columns:minmax(0,1.5fr) minmax(130px,.72fr);gap:14px;align-items:center;padding:22px;border:1px solid #ead5e3;border-radius:26px;background:radial-gradient(circle at 90% 12%,rgba(255,255,255,.9),transparent 30%),linear-gradient(132deg,#fff8fc 0%,#f7e8f2 53%,#eaf5f2 100%);box-shadow:0 14px 34px rgba(96,45,77,.09)}
      .pd-hero:after{content:"";position:absolute;z-index:-1;width:230px;height:230px;border-radius:50%;left:-95px;bottom:-150px;background:rgba(255,255,255,.48)}
      .pd-eyebrow{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:99px;background:rgba(122,46,92,.09);color:#7a2e5c;font-size:11px;font-weight:800}
      .pd-eyebrow:before{content:"";width:7px;height:7px;border-radius:50%;background:#4b9b7a;box-shadow:0 0 0 4px rgba(75,155,122,.13)}
      .pd-hero h2{margin:10px 0 4px!important;color:#542444;font-size:clamp(21px,4vw,27px);line-height:1.4;font-weight:900}
      .pd-hero-copy>p{margin:0;color:#705d6c;font-size:12.5px;line-height:1.9}
      .pd-visual{position:relative;display:flex;align-items:center;justify-content:center;min-height:150px}
      .pd-visual:before,.pd-visual:after{content:"";position:absolute;border-radius:50%;border:1px solid rgba(122,46,92,.13)}
      .pd-visual:before{width:145px;height:145px}.pd-visual:after{width:118px;height:118px}
      .pd-visual img{position:relative;z-index:1;width:132px;height:132px;object-fit:contain;border-radius:50%;filter:drop-shadow(0 9px 12px rgba(85,43,70,.13))}
      .pd-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:16px 0 10px}
      .pd-stat{min-width:0;padding:9px 10px;border:1px solid rgba(122,46,92,.10);border-radius:15px;background:rgba(255,255,255,.62)}
      .pd-stat span{display:block;color:#796778;font-size:10.5px;font-weight:600}
      .pd-stat strong{display:block;margin-top:2px;color:#542444;font-size:13px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .pd-progress-head{display:flex;justify-content:space-between;gap:8px;color:#705d6c;font-size:10.5px;margin-top:10px}
      .pd-progress{height:8px;margin-top:5px;border-radius:99px;background:rgba(122,46,92,.12);overflow:hidden}
      .pd-progress i{display:block;width:0;height:100%;border-radius:inherit;background:linear-gradient(90deg,#c77eaa,#6ea991);transition:width .35s ease}
      .pd-progress-foot{display:flex;justify-content:space-between;margin-top:4px;color:#8a7887;font-size:10px}
      .pd-hero-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:13px}
      .pd-action{border:0;border-radius:12px;padding:9px 14px;background:#7a2e5c;color:#fff;font:700 12px Vazirmatn,Tahoma,sans-serif;cursor:pointer;box-shadow:0 5px 12px rgba(122,46,92,.16)}
      .pd-action.secondary{background:rgba(255,255,255,.76);color:#6d3658;border:1px solid rgba(122,46,92,.16);box-shadow:none}
      .pd-section-head{display:flex;justify-content:space-between;align-items:end;gap:10px;margin:23px 2px 10px}
      .pd-section-head h3{margin:0;color:var(--ink);font-size:17px;font-weight:900}
      .pd-section-head p{margin:2px 0 0;color:var(--mute);font-size:11px}
      .pd-live{white-space:nowrap;border-radius:99px;padding:5px 9px;background:var(--brand2);color:var(--brand);font-size:10px;font-weight:800}
      .pd-groups{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
      .pd-group{min-width:0;padding:13px;border:1px solid var(--line);border-radius:19px;background:var(--card);box-shadow:0 5px 18px rgba(65,35,58,.045)}
      .pd-group-title{display:flex;align-items:center;gap:8px;margin-bottom:9px}
      .pd-group-icon{width:34px;height:34px;display:grid;place-items:center;flex:none;border-radius:12px;background:var(--brand2);font-size:17px}
      .pd-group-title b{display:block;font-size:12.5px;color:var(--ink)}
      .pd-group-title small{display:block;color:var(--mute);font-size:10px}
      .pd-links{display:grid;gap:7px}
      .pd-link{width:100%;display:flex;align-items:center;gap:9px;text-align:right;padding:9px 9px;border:1px solid var(--line);border-radius:13px;background:transparent;color:var(--ink);font:600 11.5px Vazirmatn,Tahoma,sans-serif;cursor:pointer;transition:transform .15s,border-color .15s,background .15s}
      .pd-link:hover{transform:translateY(-1px);border-color:var(--brand);background:var(--brand2)}
      .pd-link-emoji{width:28px;height:28px;display:grid;place-items:center;flex:none;border-radius:9px;background:var(--bg);font-size:15px}
      .pd-link-copy{min-width:0;flex:1}
      .pd-link-copy b{display:block;font-size:11.5px}
      .pd-link-copy small{display:block;margin-top:1px;color:var(--mute);font-size:9.5px;font-weight:400}
      .pd-arrow{color:var(--brand);font-size:17px;line-height:1}
      .pd-footnote{display:flex;gap:9px;align-items:flex-start;margin-top:13px;padding:11px 13px;border-radius:14px;background:var(--brand2);color:var(--mute);font-size:10.5px;line-height:1.9}
      .pd-footnote b{color:var(--brand);white-space:nowrap}
      :root[data-theme="dark"] .pd-hero{background:linear-gradient(135deg,#352538,#302637 55%,#20332f);border-color:#574258}
      :root[data-theme="dark"] .pd-hero h2,:root[data-theme="dark"] .pd-stat strong{color:#f8eaf4}
      :root[data-theme="dark"] .pd-hero-copy>p,:root[data-theme="dark"] .pd-stat span,:root[data-theme="dark"] .pd-progress-head,:root[data-theme="dark"] .pd-progress-foot{color:#d1bdce}
      :root[data-theme="dark"] .pd-stat{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.1)}
      :root[data-theme="dark"] .pd-eyebrow{background:rgba(229,163,204,.15);color:#f0c5df}
      @media(max-width:560px){.pd-hero{grid-template-columns:minmax(0,1fr) 104px;padding:16px;gap:4px;border-radius:22px}.pd-visual{min-height:112px}.pd-visual:before{width:105px;height:105px}.pd-visual:after{width:86px;height:86px}.pd-visual img{width:94px;height:94px}.pd-stats{gap:5px}.pd-stat{padding:8px 6px}.pd-stat strong{font-size:11.5px}.pd-groups{gap:8px}.pd-group{padding:10px;border-radius:16px}.pd-link{padding:8px 6px;gap:6px}.pd-link-copy b{font-size:10.5px}.pd-link-copy small{font-size:9px}}
      @media(max-width:370px){.pd-hero{grid-template-columns:1fr}.pd-visual{display:none}.pd-stats{grid-template-columns:repeat(3,minmax(0,1fr))}.pd-groups{grid-template-columns:1fr}}
    `;
    document.head.appendChild(style);
    const markup=`
      <div id="pregnancyDashboard">
        <div class="pd-hero">
          <div class="pd-hero-copy">
            <span class="pd-eyebrow">همراه هوشمند بارداری مِرسو</span>
            <h2>هر هفته، یک قدم نزدیک‌تر به آغوش 💗</h2>
            <p id="pdStatus">اطلاعات بارداری‌ات را ثبت کن تا نمای کلی و ابزارهای مرتبط را یک‌جا ببینی.</p>
            <div class="pd-stats">
              <div class="pd-stat"><span>سن بارداری</span><strong id="pdAge">ثبت نشده</strong></div>
              <div class="pd-stat"><span>سه‌ماهه</span><strong id="pdTrimester">—</strong></div>
              <div class="pd-stat"><span>مانده تا موعد</span><strong id="pdRemain">—</strong></div>
            </div>
            <div class="pd-progress-head"><span>پیشرفت تا هفته ۴۰</span><b id="pdPercent">۰٪</b></div>
            <div class="pd-progress"><i id="pdProgress"></i></div>
            <div class="pd-progress-foot"><span>شروع بارداری</span><span>هفته ۴۰</span></div>
            <div class="pd-hero-actions">
              <button class="pd-action" type="button" id="pdStart">ثبت یا ویرایش تاریخ بارداری</button>
              <button class="pd-action secondary" type="button" data-pd-target="cu">برنامه مراقبت‌ها</button>
            </div>
          </div>
          <div class="pd-visual"><img id="pdFetus" src="./fetus/w20.jpg" alt="تصویر نمایشی رشد جنین"></div>
        </div>
        <div class="pd-section-head"><div><h3>همه ابزارهای بارداری</h3><p>امکانات موجود، مرتب‌شده بر اساس نیازهای مادر</p></div><span class="pd-live">یکپارچه و شخصی‌سازی‌شده</span></div>
        <div class="pd-groups">
          <section class="pd-group">
            <div class="pd-group-title"><span class="pd-group-icon">🌱</span><div><b>سن بارداری و رشد جنین</b><small>محاسبه و مشاهده روند رشد</small></div></div>
            <div class="pd-links">
              <button class="pd-link" type="button" data-pd-target="preg"><span class="pd-link-emoji">📅</span><span class="pd-link-copy"><b>سن بارداری و موعد زایمان</b><small>محاسبه بر اساس LMP و سونوگرافی</small></span><span class="pd-arrow">‹</span></button>
              <button class="pd-link" type="button" data-pd-target="dly"><span class="pd-link-emoji">🗓️</span><span class="pd-link-copy"><b>روزشمار بارداری</b><small>مرور روز و هفته فعلی</small></span><span class="pd-arrow">‹</span></button>
              <button class="pd-link" type="button" data-pd-target="growth"><span class="pd-link-emoji">🧸</span><span class="pd-link-copy"><b>رشد جنین هفته‌به‌هفته</b><small>اندازه و تغییرات تکاملی</small></span><span class="pd-arrow">‹</span></button>
            </div>
          </section>
          <section class="pd-group">
            <div class="pd-group-title"><span class="pd-group-icon">💗</span><div><b>پایش سلامت مادر</b><small>ثبت و پیگیری تغییرات</small></div></div>
            <div class="pd-links">
              <button class="pd-link" type="button" data-pd-target="wt"><span class="pd-link-emoji">⚖️</span><span class="pd-link-copy"><b>وزن‌گیری و پایش جنین</b><small>BMI، نمودار و تاریخچه وزن</small></span><span class="pd-arrow">‹</span></button>
              <button class="pd-link" type="button" data-pd-target="gdm"><span class="pd-link-emoji">🩸</span><span class="pd-link-copy"><b>دیابت بارداری</b><small>ثبت قند و مشاهده روند</small></span><span class="pd-arrow">‹</span></button>
              <button class="pd-link" type="button" data-pd-target="check"><span class="pd-link-emoji">🩺</span><span class="pd-link-copy"><b>بررسی علائم و هشدارها</b><small>راهنمای اقدام و زمان مراجعه</small></span><span class="pd-arrow">‹</span></button>
              <button class="pd-link" type="button" data-pd-target="tools"><span class="pd-link-emoji">👣</span><span class="pd-link-copy"><b>حرکات جنین و انقباضات</b><small>ابزارهای پایش روزانه</small></span><span class="pd-arrow">‹</span></button>
            </div>
          </section>
          <section class="pd-group">
            <div class="pd-group-title"><span class="pd-group-icon">🗂️</span><div><b>مراقبت‌ها و آزمایش‌ها</b><small>برنامه‌ریزی و پیگیری</small></div></div>
            <div class="pd-links">
              <button class="pd-link" type="button" data-pd-target="scr"><span class="pd-link-emoji">🧪</span><span class="pd-link-copy"><b>غربالگری و آزمایش‌ها</b><small>زمان‌بندی مراحل بارداری</small></span><span class="pd-arrow">‹</span></button>
              <button class="pd-link" type="button" data-pd-target="cu"><span class="pd-link-emoji">🩻</span><span class="pd-link-copy"><b>مراقبت‌ها و چکاپ</b><small>ویزیت‌ها و بررسی‌های دوره‌ای</small></span><span class="pd-arrow">‹</span></button>
              <button class="pd-link" type="button" data-pd-target="log"><span class="pd-link-emoji">📝</span><span class="pd-link-copy"><b>دفتر ثبت روزانه</b><small>یادداشت علائم و رویدادها</small></span><span class="pd-arrow">‹</span></button>
            </div>
          </section>
          <section class="pd-group">
            <div class="pd-group-title"><span class="pd-group-icon">🥗</span><div><b>تغذیه و مراحل بعدی</b><small>سبک زندگی و ادامه مراقبت</small></div></div>
            <div class="pd-links">
              <button class="pd-link" type="button" data-pd-target="food"><span class="pd-link-emoji">🍎</span><span class="pd-link-copy"><b>تغذیه، مکمل و دارو</b><small>راهنمای انتخاب‌های ایمن</small></span><span class="pd-arrow">‹</span></button>
              <button class="pd-link" type="button" data-pd-target="post"><span class="pd-link-emoji">🤱</span><span class="pd-link-copy"><b>مراقبت‌های پس از زایمان</b><small>راهنمای دوره پس از تولد</small></span><span class="pd-arrow">‹</span></button>
            </div>
          </section>
        </div>
        <div class="pd-footnote"><b>یادآوری مهم</b><span>سن بارداری و موعد زایمان بر اساس تاریخ مبنای ثبت‌شده محاسبه می‌شود و تخمینی است. این داشبورد جایگزین ارزیابی پزشک یا ماما نیست؛ در صورت علائم هشدار، مراجعه را به تعویق نیندازید.</span></div>
      </div>`;
    const sub=section.querySelector('.subtab');
    if(sub)sub.insertAdjacentHTML('beforebegin',markup);else section.insertAdjacentHTML('afterbegin',markup);
    const $=id=>document.getElementById(id);
    const fa=n=>Number(n).toLocaleString('fa-IR');
    const parseDate=s=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s||''))return null;const [y,m,d]=s.split('-').map(Number);const x=new Date(y,m-1,d,12);return Number.isNaN(x.getTime())?null:x};
    const fmt=d=>new Intl.DateTimeFormat('fa-IR-u-ca-persian',{day:'numeric',month:'long'}).format(d);
    const refresh=()=>{
      let pid='p1';try{pid=localStorage.getItem('g:active')||'p1'}catch(e){}
      let start='';try{start=localStorage.getItem((pid==='p1'?'':pid+':')+'lmpE')||''}catch(e){}
      const base=parseDate(start),now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12);
      if(!base){$('pdAge').textContent='ثبت نشده';$('pdTrimester').textContent='—';$('pdRemain').textContent='—';$('pdPercent').textContent='۰٪';$('pdProgress').style.width='0%';$('pdStatus').textContent='برای نمایش هفته، سه‌ماهه و موعد تقریبی زایمان، تاریخ مبنا را در محاسبه‌گر ثبت کن.';$('pdFetus').src='./fetus/w8.jpg';return}
      const days=Math.floor((Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())-Date.UTC(base.getFullYear(),base.getMonth(),base.getDate()))/86400000);
      if(days<0||days>315){$('pdAge').textContent='نیازمند بررسی';$('pdTrimester').textContent='—';$('pdRemain').textContent='—';$('pdPercent').textContent='—';$('pdProgress').style.width='0%';$('pdStatus').textContent='تاریخ مبنای ذخیره‌شده خارج از بازه معمول است؛ آن را در محاسبه‌گر بررسی کن.';return}
      const week=Math.floor(days/7),day=days%7,remain=Math.max(0,280-days),pct=Math.min(100,Math.max(0,days/280*100));
      const tri=week<14?'سه‌ماهه اول':week<28?'سه‌ماهه دوم':'سه‌ماهه سوم';
      const due=new Date(base);due.setDate(due.getDate()+280);
      $('pdAge').textContent=fa(week)+' هفته و '+fa(day)+' روز';$('pdTrimester').textContent=tri;$('pdRemain').textContent=remain?fa(remain)+' روز':'موعد رسیده';
      $('pdPercent').textContent=fa(Math.round(pct))+'٪';$('pdProgress').style.width=pct+'%';
      $('pdStatus').textContent=week>=40?'به موعد تقریبی زایمان رسیده‌ای؛ تاریخ و وضعیت بارداری را با پزشک یا مامای خود مرور کن.':'نمای شخصی بارداری بر اساس تاریخ مبنای ثبت‌شده به‌روزرسانی شده است.';
      const imgWeek=week<8?5:week<12?8:week<16?12:week<20?16:week<26?20:week<32?26:week<38?32:40;
      $('pdFetus').src='./fetus/w'+imgWeek+'.jpg';$('pdFetus').alt='تصویر نمایشی رشد جنین در حدود هفته '+fa(week);
      $('pdFetus').onerror=()=>{$('pdFetus').style.opacity='.25'};
    };
    const go=target=>{
      if(target==='dly'){section.querySelector('[data-sub="dly"]')?.click();return}
      if(target==='growth'){document.querySelector('#nav [data-t="preg"]')?.click();setTimeout(()=>document.getElementById('wdevExp')?.scrollIntoView({behavior:'smooth',block:'start'}),100);return}
      if(target==='tools'){document.querySelector('#nav [data-t="wt"]')?.click();setTimeout(()=>document.querySelector('#wt [data-sub="tools"]')?.click(),80);return}
      const btn=document.querySelector('#nav [data-t="'+target+'"]');
      if(btn){btn.click();return}
      const homeLink=document.querySelector('#home [data-jump="'+target+'"],#home [data-go="'+target+'"]');
      if(homeLink){homeLink.click();return}
      if(target==='preg')section.querySelector('[data-sub="preg"]')?.click();
    };
    $('pdStart').addEventListener('click',()=>{section.querySelector('[data-sub="preg"]')?.click();setTimeout(()=>$('m1')?.scrollIntoView({behavior:'smooth',block:'start'}),80)});
    $('pregnancyDashboard').addEventListener('click',e=>{const b=e.target.closest('[data-pd-target]');if(b)go(b.dataset.pdTarget)});
    ['lmpE','lmp2','usd','usw','usdd','meth'].forEach(id=>document.getElementById(id)?.addEventListener('change',()=>setTimeout(refresh,80)));
    window.addEventListener('storage',refresh);
    refresh();
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();