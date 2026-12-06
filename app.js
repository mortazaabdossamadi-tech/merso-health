const $=s=>document.querySelector(s);
let _tt;const toast=m=>{const el=$('#toast');if(!el)return;el.textContent=m;el.hidden=false;clearTimeout(_tt);_tt=setTimeout(()=>{el.hidden=true},3800)};
const fa=n=>Number(n).toLocaleString('fa-IR');
const J_MON=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const J_WK=['یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنج‌شنبه','جمعه','شنبه'];
const _div=(a,b)=>~~(a/b),_mod=(a,b)=>a-~~(a/b)*b;
function _jalCal(jy){
  const br=[-61,9,38,199,426,686,756,818,1111,1181,1210,1635,2060,2097,2192,2262,2324,2394,2456,3178];
  let gy=jy+621,leapJ=-14,jp=br[0],jm,jump,leap,leapG,march,n,i;
  for(i=1;i<br.length;i++){jm=br[i];jump=jm-jp;if(jy<jm)break;leapJ+=_div(jump,33)*8+_div(_mod(jump,33),4);jp=jm}
  n=jy-jp;leapJ+=_div(n,33)*8+_div(_mod(n,33)+3,4);if(_mod(jump,33)===4&&jump-n===4)leapJ+=1;
  leapG=_div(gy,4)-_div((_div(gy,100)+1)*3,4)-150;march=20+leapJ-leapG;
  if(jump-n<6)n=n-jump+_div(jump+4,33)*33;leap=_mod(_mod(n+1,33)-1,4);if(leap===-1)leap=4;
  return{leap,gy,march};
}
const _g2d=(gy,gm,gd)=>{let d=_div((gy+_div(gm-8,6)+100100)*1461,4)+_div(153*_mod(gm+9,12)+2,5)+gd-34840408;return d-_div(_div(gy+100100+_div(gm-8,6),100)*3,4)+752};
function _d2g(jdn){let j=4*jdn+139361631;j=j+_div(_div(4*jdn+183187720,146097)*3,4)*4-3908;const i=_div(_mod(j,1461),4)*5+308,gd=_div(_mod(i,153),5)+1,gm=_mod(_div(i,153),12)+1,gy=_div(j,1461)-100100+_div(8-gm,6);return{gy,gm,gd}}
function _d2j(jdn){const gy=_d2g(jdn).gy;let jy=gy-621;const r=_jalCal(jy),jdn1f=_g2d(gy,3,r.march);let jd,jm,k=jdn-jdn1f;
  if(k>=0){if(k<=185){jm=1+_div(k,31);jd=_mod(k,31)+1;return{jy,jm,jd}}else k-=186}else{jy-=1;k+=179;if(r.leap===1)k+=1}
  jm=7+_div(k,30);jd=_mod(k,30)+1;return{jy,jm,jd}}
const g2j=(gy,gm,gd)=>_d2j(_g2d(gy,gm,gd));
const j2g=(jy,jm,jd)=>{const r=_jalCal(jy);return _d2g(_g2d(r.gy,3,r.march)+(jm-1)*31-_div(jm,7)*(jm-7)+jd-1)};
const jLen=(jy,jm)=>jm<=6?31:jm<=11?30:(_jalCal(jy).leap===0?30:29);
const fs=d=>{const j=g2j(d.getFullYear(),d.getMonth()+1,d.getDate());return `${fa(j.jd)} ${J_MON[j.jm-1]}`};
const fmt=d=>{const j=g2j(d.getFullYear(),d.getMonth()+1,d.getDate());return `${J_WK[d.getDay()]} ${fa(j.jd)} ${J_MON[j.jm-1]} ${String(j.jy).replace(/\d/g,c=>'۰۱۲۳۴۵۶۷۸۹'[c])}`};
const fmtShort=s=>{if(!s)return'';const d=P(s);if(isNaN(d))return'';const j=g2j(d.getFullYear(),d.getMonth()+1,d.getDate());return `${fa(j.jd)} ${J_MON[j.jm-1]} ${String(j.jy).replace(/\d/g,c=>'۰۱۲۳۴۵۶۷۸۹'[c])}`};
const P=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12)};
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const dd=(a,b)=>Math.round((b-a)/864e5);
const today=()=>{const t=new Date();return new Date(t.getFullYear(),t.getMonth(),t.getDate(),12)};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
let PID=(()=>{try{return localStorage.getItem('g:active')||'p1'}catch(e){return'p1'}})();
const GK=k=>k.indexOf('g:')===0;
const PFX=()=>PID==='p1'?'':PID+':';
const ld=k=>{try{return localStorage.getItem(GK(k)?k:PFX()+k)}catch(e){return null}};
const sv=(k,v)=>{try{localStorage.setItem(GK(k)?k:PFX()+k,v)}catch(e){}};
const profs=()=>{try{const a=JSON.parse(localStorage.getItem('g:profiles')||'[]');return Array.isArray(a)&&a.length?a:[{id:'p1',name:'من'}]}catch(e){return[{id:'p1',name:'من'}]}};
if(!profs().some(x=>x.id===PID))PID=profs()[0].id;
const PR=()=>{try{const o=JSON.parse(ld('prof')||'{}');return o&&typeof o==='object'?o:{}}catch(e){return{}}};
const hasC=(p,k)=>Array.isArray(p.c)&&p.c.indexOf(k)>=0;
const stg=()=>PR().st||'cycle';
const pAge=p=>{if(!p||!p.b)return 0;const b=P(p.b),t=today();let a=t.getFullYear()-b.getFullYear();if(t.getMonth()<b.getMonth()||(t.getMonth()===b.getMonth()&&t.getDate()<b.getDate()))a--;return a>0&&a<120?a:0};
const bmiOf=p=>{const h=(+p.h||0)/100,w=((p.st==='pregnant'||p.st==='postpartum')&&+p.w0)?+p.w0:(+p.w||0);return h&&w?w/(h*h):0};

const IC={
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/>',
  plan:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3"/>',
  period:'<path d="M12 2.8C12 2.8 6 9.6 6 14a6 6 0 0 0 12 0c0-4.4-6-11.2-6-11.2Z"/>',
  preg:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="M9.5 15.5 11.3 17.3 15 13.5"/>',
  check:'<path d="M4 12h3.5l2-5 3.5 10 2-5H20"/>',
  disch:'<path d="M12 3.5c-2.5 3.5-5 6.8-5 9.7a5 5 0 0 0 10 0c0-2.9-2.5-6.2-5-9.7Z"/><path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5"/>',
  gdm:'<path d="M7 4h10v16H7z"/><path d="M10 8h4M10 12h4M12 16h.01"/>',
  scr:'<path d="M9 4h6l1 2h3v14H5V6h3l1-2Z"/><path d="M9 12l2 2 4-4"/>',
  wt:'<path d="M4 18h16M6 18V8l6-3 6 3v10"/><path d="M12 9v4l2.5 1.5"/>',
  log:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  food:'<path d="M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v5h5M8 12h8M8 16h8"/>',
  post:'<path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z"/>',
  cu:'<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/>',
  danger:'<path d="M12 4 3 19h18L12 4Z"/><path d="M12 10v4M12 17h.01"/>',
  women:'<circle cx="12" cy="9" r="7"/><path d="M12 16v6M9 19h6"/>',
  consult:'<path d="M22 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L2 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/><path d="M9 12h6M12 9v6"/>',
  contraception:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>'
};
const ic=k=>`<span class="ni" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[k]||IC.home}</svg></span>`;
const tabs=[
  ['home','خانه'],
  ['consult','مشاوره و ویزیت'],
  ['women','سلامت زنان'],
  ['contraception','پیشگیری از بارداری'],
  ['plan','برنامه من'],
  ['period','پریود و تخمک‌گذاری'],
  ['preg','سن و روزشمار بارداری'],
  ['check','پایش علائم'],
  ['disch','ترشحات'],
  ['gdm','دیابت بارداری'],
  ['scr','غربالگری'],
  ['wt','وزن‌گیری و پایش جنین'],
  ['log','ثبت روزانه'],
  ['food','تغذیه و دارو'],
  ['post','پس از زایمان'],
  ['cu','مراقبت‌ها و چکاپ']
];
const ALL_SEC=['home','consult','women','contraception','plan','prof','period','check','danger','norm','disch','preg','dly','wt','tools','scr','gdm','log','food','post','cu','cl'];
const NAV_OF={danger:'check',norm:'check',dly:'preg',tools:'wt',cl:'cu'};
let pageTrail=[];
let activePage=null;
function updateBackButton(){
  const bar=$('#pageBackBar'),btn=$('#pageBackBtn');
  if(!bar||!btn)return;
  const visible=!!activePage&&activePage!=='home';
  bar.hidden=!visible;
  btn.disabled=!visible;
}
function goBack(){
  if(!activePage||activePage==='home')return;
  const previous=pageTrail.pop()||'home';
  show(previous,{fromBack:true});
}
$('#pageBackBtn')?.addEventListener('click',goBack);
function show(id,options={}){
  if(!ALL_SEC.includes(id))id='home';
  if(activePage&&activePage!==id&&!options.fromBack)pageTrail.push(activePage);
  activePage=id;

  if(!ALL_SEC.includes(id))id='home';
  const navId=NAV_OF[id]||id;
  document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id===id));
  document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===navId));
  document.querySelectorAll('#nav .nav-group').forEach(g=>{g.open=Array.from(g.querySelectorAll('[data-t]')).some(b=>b.dataset.t===navId)});
  document.querySelectorAll('.subtab button').forEach(b=>b.classList.toggle('on',b.dataset.sub===id));
  sv('tab',id);
  if(typeof setBgMood==='function')setBgMood(id);
  if(id==='wt')wt();if(id==='dly')dly('t');if(id==='home')home();if(id==='gdm')gsub(ld('gsub')||'ov');if(id==='plan')plan();if(id==='prof')profUI();if(id==='food')foodP()

  const bn=$('#bnav');if(bn){const map={home:'home',log:'log',food:'food',women:'women',prof:'prof'};const target=map[id]||'toolsMenu';bn.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.bn===target));}

  updateBackButton();
  if(options.fromBack)window.scrollTo({top:0,behavior:'smooth'});
}
$('#nav').onclick=e=>{if(e.target.closest('#navClose')){$('#nav').classList.remove('open');return}const b=e.target.closest('button[data-t]');if(b){$('#nav').classList.remove('open');show(b.dataset.t)}};
document.querySelector('main').addEventListener('click',e=>{const b=e.target.closest('.subtab button');if(b&&b.dataset.sub)show(b.dataset.sub)});
document.querySelector('#contraception')?.addEventListener('click',e=>{const b=e.target.closest('[data-jump]');if(b){document.getElementById(b.dataset.jump)?.scrollIntoView({behavior:'smooth',block:'start'});}});

/* ---- period ---- */
const logArr=()=>{try{return JSON.parse(ld('log')||'[]')}catch(e){return[]}};
function calcCycle(l,c,t){
  let k=1;while(add(l,c*k)<t)k++;
  const nx=add(l,c*k),curStart=add(nx,-c),dayInCyc=dd(curStart,t)+1,ovDayNum=c-14;
  const ovCur=add(nx,-14),ovNext=t<=add(ovCur,1)?ovCur:add(add(nx,c),-14);
  const fStart=add(ovNext,-5),fEnd=add(ovNext,1),peakStart=add(ovNext,-2);
  const inFertile=t>=add(ovCur,-5)&&t<=add(ovCur,1),isOvToday=dd(t,ovCur)===0;
  return{k,nx,curStart,dayInCyc,ovDayNum,ovCur,ovNext,fStart,fEnd,peakStart,inFertile,isOvToday,left:dd(t,nx),ovLeft:dd(t,ovNext),late:dd(add(l,c),t)};
}
function period(){
  const v=$('#lmp1').value,o=$('#pOut'),L=logArr().sort();
  if(v)sv('lmp1',v);if(+$('#cyc').value)sv('cyc',$('#cyc').value);
  $('#logList').innerHTML=L.map(d=>`<span class="chip">${fs(P(d))} <button data-d="${esc(d)}" aria-label="حذف">×</button></span>`).join('');
  let c=+$('#cyc').value,info='',sp=0;
  const iv=[];for(let i=1;i<L.length;i++)iv.push(dd(P(L[i-1]),P(L[i])));
  const rv=iv.slice(-6).filter(x=>x>=15&&x<=60);
  if(rv.length>=2){c=Math.round(rv.reduce((a,b)=>a+b)/rv.length);const mn=Math.min(...rv),mx=Math.max(...rv);sp=Math.max(1,Math.round((mx-mn)/2));
    info=`<p class="hint">میانگین سیکل شما از ${fa(rv.length)} فاصله ثبت‌شده: <b>${fa(c)} روز</b> (از ${fa(mn)} تا ${fa(mx)})</p>`;
    if(mx-mn>7)info+='<p class="err">تفاوت طول سیکل‌ها بیش از ۷ روز است (سیکل نامنظم). پیش‌بینی دقیق نیست؛ اگر ادامه دارد به پزشک بگویید.</p>'}
  if(!v||!c){o.innerHTML=info||'<p class="hint">اولین روز آخرین پریود و طول سیکل خود را وارد کنید تا روز تخمک‌گذاری، پنجره باروری و پریود بعدی محاسبه شود.</p>';return}
  const l=P(v),t=today();
  if(l>t){o.innerHTML='<p class="err">تاریخ نباید در آینده باشد.</p>';return}
  if(c<15||c>60){o.innerHTML='<p class="err">طول سیکل باید بین ۱۵ تا ۶۰ روز باشد.</p>';return}
  const cy=calcCycle(l,c,t),{k,nx,dayInCyc,ovDayNum,ovCur,ovNext,fStart,fEnd,peakStart,inFertile,isOvToday,left,ovLeft,late}=cy;
  const ovStatus=isOvToday?'امروز روز تخمک‌گذاری است!':ovLeft===0?'امروز روز تخمک‌گذاری است!':ovLeft<0?`${fa(-ovLeft)} روز از تخمک‌گذاری گذشته`:`${fa(ovLeft)} روز دیگر`;
  const pct=x=>Math.max(0,Math.min(100,(x/c)*100)).toFixed(1);
  const f1=Math.max(0,ovDayNum-6),f2=Math.min(c,ovDayNum+1);
  let h=`<div class="ov-box"><div class="hint">🥚 روز تخمک‌گذاری شما (بر اساس سیکل ${fa(c)} روزه | روز ${fa(Math.max(1,ovDayNum))} سیکل)</div><div class="big">${ovStatus}</div><div><b>${fmt(ovNext)}</b></div>${t>add(ovCur,1)?`<div class="hint">تخمک‌گذاری این سیکل (${fs(ovCur)}) گذشته است؛ تاریخ بالا مربوط به سیکل بعدی شماست.</div>`:''}<div style="margin-top:8px"><b>پنجره باروری (مناسب اقدام به بارداری):</b> ${fs(fStart)} تا ${fs(fEnd)}</div><div><b>روزهای طلایی (بیشترین شانس بارداری):</b> ${fs(peakStart)} تا ${fs(ovNext)}</div>${sp?`<div class="hint">به‌دلیل نوسان سیکل، بازه محتمل تخمک‌گذاری: ${fs(add(ovNext,-sp))} تا ${fs(add(ovNext,sp))}</div>`:''}<div class="cyc-bar" title="نمای سیکل فعلی"><div class="cyc-seg" style="right:0;width:${pct(Math.min(5,c))}%;background:var(--bad);opacity:.35"></div><div class="cyc-seg" style="right:${pct(f1)}%;width:${pct(f2-f1)}%;background:var(--ok);opacity:.45"></div><div class="cyc-seg" style="right:${pct(Math.max(0,ovDayNum-1))}%;width:${pct(1)}%;background:var(--ok)"></div><div class="cyc-now" style="right:${pct(Math.min(c-1,Math.max(0,dayInCyc-1)))}%"></div></div><div class="hint">امروز روز <b>${fa(dayInCyc)}</b> از سیکل ${fa(c)} روزه شماست (خط تیره: امروز | سبز پررنگ: روز تخمک‌گذاری | سبز روشن: پنجره باروری).</div><div class="hint" style="color:var(--ink);margin-top:4px">برای اقدام به بارداری: در پنجره باروری هر ۱ تا ۲ روز یک‌بار (به‌ویژه در روزهای طلایی) اقدام کنید.</div></div>`;
  h+=`<div class="res"><div class="hint">پریود بعدی</div><div class="big">${left===0?'امروز':fa(left)+' روز دیگر'}</div><div>${fmt(nx)}</div>${sp?`<div class="hint">بازه محتمل: ${fs(add(nx,-sp))} تا ${fs(add(nx,sp))}</div>`:''}</div>`+info;
  if(late>7&&k===2)h+=`<div class="lv lv2">پریود شما ${fa(late)} روز دیر شده است. اگر احتمال بارداری هست، تست بارداری بدهید. اگر منفی بود و تأخیر ادامه یافت، به پزشک مراجعه کنید.</div>`;
  if(inFertile)h+=`<div class="lv lv1">${isOvToday?'امروز روز تقریبی تخمک‌گذاری شماست؛ بهترین زمان برای اقدام به بارداری!':'امروز در پنجره باروری شما است؛ زمان مناسبی برای اقدام به بارداری.'}</div>`;
  if(k>2)h+='<p class="err">از آخرین پریود ثبت‌شده مدتی گذشته است. اگر پریود جدیدی داشتید تاریخ را به‌روز کنید.</p>';
  if(c<21||c>35)h+='<p class="err">سیکل خارج از محدوده ۲۱ تا ۳۵ روز است. اگر همیشه همین‌طور است، برای بررسی به پزشک مراجعه کنید.</p>';
  h+='<table><tr><th>پریود</th><th>روز تخمک‌گذاری</th><th>پنجره باروری (اقدام)</th></tr>';
  for(let i=0;i<3;i++){const st=add(l,c*(k+i)),ov=add(st,-14);h+=`<tr><td>${fs(st)}</td><td><b>${fs(ov)}</b></td><td>${fs(add(ov,-5))} تا ${fs(add(ov,1))}</td></tr>`}
  h+='</table><p class="hint">تخمک‌گذاری حدود ۱۴ روز قبل از پریود بعدی رخ می‌دهد (برای سیکل '+fa(c)+' روزه، حدود روز '+fa(Math.max(1,ovDayNum))+' سیکل). این محاسبه تقریبی است و برای پیشگیری از بارداری قابل اتکا نیست.</p>';h+=periodP(c,iv);
  o.innerHTML=h;
}

/* ---- discharge ---- */
const T={ok:'طبیعی',chk:'نیاز به معاینه',bad:'مراجعه زودتر'};
const D=[
['ok','شفاف یا سفید شیری، بدون بو یا با بوی خفیف','ترشح فیزیولوژیک است. مقدارش در طول ماه تغییر می‌کند و بعد از خشک شدن روی لباس زیر ممکن است زرد کم‌رنگ دیده شود.'],
['ok','شفاف، کشسان و آبکی مثل سفیده تخم‌مرغ','نزدیک تخمک‌گذاری طبیعی است و نشانه بالا رفتن استروژن است.'],
['ok','افزایش ترشح سفید و بدون بو در بارداری','در بارداری به‌خاطر هورمون‌ها طبیعی است، به شرط آنکه خارش، سوزش یا بوی بد نداشته باشد.'],
['ok','لکه قهوه‌ای یا صورتی کم‌رنگ در روزهای آخر پریود','باقی‌مانده خون قدیمی است و معمولاً مشکلی نیست.'],
['chk','سفید، ضخیم و پنیری همراه خارش و سوزش','شبیه عفونت قارچی (کاندیدا) است. برای تأیید تشخیص و درمان درست به پزشک یا ماما مراجعه کنید.'],
['chk','خاکستری‌سفید و رقیق با بوی ماهی، به‌ویژه بعد از رابطه یا پریود','شبیه واژینوز باکتریال است. تشخیص با معاینه و آزمایش ترشح انجام می‌شود و درمان آنتی‌بیوتیکی دارد. در بارداری حتماً درمان شود.'],
['bad','زرد‌سبز، کف‌دار و بدبو با خارش یا سوزش ادرار','شبیه عفونت تریکوموناس است که از راه تماس جنسی منتقل می‌شود. همسر هم باید درمان شود.'],
['bad','ترشح زرد یا چرکی همراه درد لگن، تب یا درد هنگام رابطه','ممکن است عفونت دهانه رحم یا لگن (مثل کلامیدیا یا سوزاک) باشد. تأخیر باعث آسیب به لوله‌ها و ناباروری می‌شود.'],
['bad','خونریزی بین دو پریود، بعد از رابطه یا بعد از یائسگی','هر خونریزی غیرعادی نیاز به بررسی دارد (پولیپ، عفونت، مشکل هورمونی یا بیماری دهانه رحم).'],
['bad','در بارداری: ترشح آبکی ناگهانی و زیاد یا هر ترشح بدبو، خونی یا قهوه‌ای','ممکن است پاره شدن کیسه آب یا عفونت باشد. بدون معطلی به مرکز زایمان مراجعه کنید.']];
$('#dList').innerHTML=D.map(d=>`<details class="${d[0]}"><summary><span class="tag">${T[d[0]]}</span>${d[1]}</summary><p>${d[2]}</p></details>`).join('');

/* ---- pregnancy ---- */


const WSIZE={
  0:'آماده‌سازی تخمک',1:'فولیکول تخمدانی',2:'سلول تخم میکروسکوپی',3:'بلاستوسیست (نوک سوزن)',
  4:'دانه خشخاش (~۱ میلی‌متر)',5:'دانه کنجد (~۲ تا ۳ میلی‌متر)',6:'دانه عدس (~۴ تا ۸ میلی‌متر)',
  7:'بلوبری (~۹ تا ۱۴ میلی‌متر)',8:'تمشک (~۱.۵ تا ۲.۲ سانتی‌متر)',9:'گیلاس (~۲.۳ تا ۳ سانتی‌متر)',
  10:'توت‌فرنگی کوچک (~۳ تا ۴ سانتی‌متر)',11:'انجیر (~۴ تا ۵ سانتی‌متر)',12:'آلو (~۵.۵ تا ۶.۵ سانتی‌متر)',
  13:'هلو (~۷.۵ سانتی‌متر)',14:'لیموترش (~۸.۵ تا ۹ سانتی‌متر)',15:'سیب کوچک (~۱۰ سانتی‌متر)',
  16:'آووکادو (~۱۱.۵ سانتی‌متر)',17:'شلغم (~۱۳ سانتی‌متر)',18:'فلفل دلمه‌ای (~۱۴ سانتی‌متر)',
  19:'گوجه‌فرنگی بزرگ (~۱۵ سانتی‌متر)',20:'موز (~۲۵ سانتی‌متر با پا)',21:'هویج (~۲۷ سانتی‌متر)',
  22:'کدو سبز (~۲۸ سانتی‌متر)',23:'انبه بزرگ (~۲۹ سانتی‌متر)',24:'ذرت (~۳۰ سانتی‌متر)',
  25:'گل‌کلم کوچک (~۳۴ سانتی‌متر)',26:'کاهو (~۳۵ سانتی‌متر)',27:'گل‌کلم (~۳۶ سانتی‌متر)',
  28:'بادمجان (~۳۷ سانتی‌متر)',29:'کدو حلوایی کوچک (~۳۸ سانتی‌متر)',30:'کلم پیچ (~۴۰ سانتی‌متر)',
  31:'نارگیل (~۴۱ سانتی‌متر)',32:'کلم بروکلی بزرگ (~۴۲ سانتی‌متر)',33:'آناناس (~۴۴ سانتی‌متر)',
  34:'طالبی کوچک (~۴۵ سانتی‌متر)',35:'خربزه (~۴۶ سانتی‌متر)',36:'کاهوی رومی بزرگ (~۴۷ سانتی‌متر)',
  37:'چغندر برگ بزرگ (~۴۸ سانتی‌متر)',38:'هندوانه کوچک (~۴۹ سانتی‌متر)',39:'هندوانه متوسط (~۵۰ سانتی‌متر)',
  40:'کدو تنبل کامل (~۵۱ سانتی‌متر)',41:'ترم متأخر (~۵۱.۵ سانتی‌متر)',42:'پست‌ترم (~۵۲ سانتی‌متر)'
};

function fetalSvg(w){
  const p='#7a2e5c',f1='#f3c6dd',f2='#e89dc4',womb='rgba(122,46,92,.14)';
  const wrap=inner=>`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="${womb}" stroke="#dfb5ce" stroke-width="1.5" stroke-dasharray="3 3"/>${inner}</svg>`;
  if(w<=2)return wrap(`<circle cx="50" cy="50" r="18" fill="${f1}" stroke="${p}" stroke-width="2"/><circle cx="50" cy="50" r="7" fill="${f2}"/><circle cx="56" cy="45" r="2.5" fill="#fff"/>`);
  if(w===3)return wrap(`<circle cx="50" cy="50" r="21" fill="#fdf2f8" stroke="${p}" stroke-width="2"/><circle cx="43" cy="44" r="5" fill="${f2}"/><circle cx="55" cy="43" r="5" fill="${f1}" stroke="${p}" stroke-width="1.2"/><circle cx="46" cy="56" r="5" fill="${f1}" stroke="${p}" stroke-width="1.2"/><circle cx="57" cy="55" r="5" fill="${f2}"/>`);
  if(w===4)return wrap(`<ellipse cx="50" cy="50" rx="22" ry="15" fill="${f1}" stroke="${p}" stroke-width="2"/><path d="M32 50h36" stroke="${p}" stroke-width="2.2" stroke-linecap="round"/><path d="M38 43c8-4 16-4 24 0" fill="none" stroke="#b84b8a" stroke-width="1.8"/>`);
  if(w===5)return wrap(`<path d="M54 26c12 0 20 10 18 24-2 13-11 24-22 24-7 0-12-4-12-9 0-4 4-6 8-4 5 2 9-3 9-10 0-8-6-10-10-10-5 0-8-4-7-9 1-4 8-6 16-6Z" fill="${f1}" stroke="${p}" stroke-width="2.2"/><circle cx="52" cy="46" r="4" fill="#d9468f"/><path d="M40 33c3-2 7-2 10 0" stroke="${p}" stroke-width="1.6" fill="none"/>`);
  if(w===6)return wrap(`<path d="M52 24c14 0 22 10 20 25-2 14-12 26-24 25-7-1-12-5-11-11 1-4 5-5 9-3 5 3 10-3 10-11 0-9-7-11-12-10-6 1-10-4-8-10 2-4 8-5 16-5Z" fill="${f1}" stroke="${p}" stroke-width="2.2"/><circle cx="44" cy="32" r="2.2" fill="${p}"/><circle cx="54" cy="49" r="3.5" fill="#d9468f"/><ellipse cx="62" cy="52" rx="4" ry="2.5" fill="${f2}" stroke="${p}" stroke-width="1.3"/><ellipse cx="57" cy="67" rx="4" ry="2.5" fill="${f2}" stroke="${p}" stroke-width="1.3"/>`);
  if(w<=8)return wrap(`<path d="M52 21c15 0 23 11 21 26-2 14-11 26-23 26-7 0-12-5-11-11 1-4 6-5 10-2 4 3 9-2 9-11 0-8-7-10-13-9-7 1-12-5-10-12 2-6 8-11 17-11Z" fill="${f1}" stroke="${p}" stroke-width="2.2"/><circle cx="43" cy="31" r="2.2" fill="${p}"/><path d="M60 47c5 1 8 4 7 7-1 3-5 3-9 1" fill="${f2}" stroke="${p}" stroke-width="1.5"/><path d="M55 66c5 2 7 6 5 9-2 2-6 1-8-2" fill="${f2}" stroke="${p}" stroke-width="1.5"/>`);
  if(w<=12)return wrap(`<circle cx="48" cy="33" r="14" fill="${f1}" stroke="${p}" stroke-width="2.2"/><circle cx="42" cy="32" r="1.8" fill="${p}"/><path d="M39 39c2 1.5 5 1.5 7 0" stroke="${p}" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M48 47c11 0 17 8 15 19-2 10-10 15-19 14-7-1-10-6-8-13 2-6 4-14 12-20Z" fill="${f1}" stroke="${p}" stroke-width="2.2"/><path d="M44 54c-6 2-9 6-7 9 2 3 6 2 10-1" fill="${f2}" stroke="${p}" stroke-width="1.6"/><path d="M47 73c-6 3-8 7-5 10 3 2 7 0 9-4" fill="${f2}" stroke="${p}" stroke-width="1.6"/>`);
  if(w<=20)return wrap(`<g transform="rotate(14 50 50)"><circle cx="46" cy="30" r="13.5" fill="${f1}" stroke="${p}" stroke-width="2.2"/><circle cx="40" cy="29" r="1.8" fill="${p}"/><path d="M37 35c2 1.5 4.5 1.5 6.5 0" stroke="${p}" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M47 43c11 1 17 10 14 22-3 11-11 15-19 13-7-2-9-8-6-16 2-7 4-15 11-19Z" fill="${f1}" stroke="${p}" stroke-width="2.2"/><path d="M43 51c-7 2-10 7-7 10 3 2 7 1 10-3" fill="${f2}" stroke="${p}" stroke-width="1.6"/><path d="M46 72c-7 3-9 8-6 11 3 2 8 0 10-5" fill="${f2}" stroke="${p}" stroke-width="1.6"/><path d="M58 60c8-4 12-10 11-18" fill="none" stroke="#b84b8a" stroke-width="1.6" stroke-dasharray="2 2"/></g>`);
  if(w<=28)return wrap(`<g transform="rotate(165 50 50)"><circle cx="47" cy="30" r="14.5" fill="${f1}" stroke="${p}" stroke-width="2.2"/><path d="M39 28c1.5-1.5 3.5-1.5 5 0" stroke="${p}" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M38 35c2 1.5 5 1.5 7 0" stroke="${p}" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M48 44c12 1 18 11 15 24-3 11-12 16-20 13-8-2-10-9-7-17 3-8 5-16 12-20Z" fill="${f1}" stroke="${p}" stroke-width="2.2"/><path d="M43 52c-7 2-10 7-7 10 3 2 7 1 10-3" fill="${f2}" stroke="${p}" stroke-width="1.6"/><path d="M47 73c-7 3-9 8-6 11 3 2 8 0 10-5" fill="${f2}" stroke="${p}" stroke-width="1.6"/></g>`);
  return wrap(`<g transform="rotate(175 50 50)"><circle cx="48" cy="30" r="15.5" fill="${f1}" stroke="${p}" stroke-width="2.3"/><path d="M40 27c2-1.8 4.2-1.8 6 0" stroke="${p}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M39 35c2.2 1.8 5.2 1.8 7.4 0" stroke="${p}" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M49 45c13 1 19 12 16 25-3 12-13 16-22 13-8-2-10-10-7-18 3-8 5-16 13-20Z" fill="${f1}" stroke="${p}" stroke-width="2.3"/><path d="M43 52c-7 3-10 8-7 11 3 2 7 1 10-3" fill="${f2}" stroke="${p}" stroke-width="1.7"/><path d="M47 73c-7 4-9 9-6 12 3 2 8 0 10-5" fill="${f2}" stroke="${p}" stroke-width="1.7"/><path d="M56 20c3-2 7-1 9 2" stroke="${p}" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>`);
}

function fetusImgFile(w){
  if(w<=6)return './fetus/w5.jpg';
  if(w<=9)return './fetus/w8.jpg';
  if(w<=13)return './fetus/w12.jpg';
  if(w<=17)return './fetus/w16.jpg';
  if(w<=22)return './fetus/w20.jpg';
  if(w<=28)return './fetus/w26.jpg';
  if(w<=35)return './fetus/w32.jpg';
  return './fetus/w40.jpg';
}

function hydrateFetusImgs(root){
  if(!root)return;
  root.querySelectorAll('img.wdev-photo').forEach(img=>{
    const fb=img.nextElementSibling;
    img.addEventListener('error',()=>{img.hidden=true;if(fb)fb.hidden=false});
    img.addEventListener('load',()=>{img.hidden=false;if(fb)fb.hidden=true});
    if(img.complete&&img.naturalWidth===0){img.hidden=true;if(fb)fb.hidden=false}
  });
}

function renderWdevCard(w){
  const wKey=Math.min(42,Math.max(0,w));
  const wd=WDEV[wKey];
  if(!wd)return '';
  const sz=WSIZE[wKey]||'';
  const src=fetusImgFile(wKey)+'?v=8';
  return `<div class="wdev-card"><div class="wdev-flex"><div class="wdev-illu"><img class="wdev-photo" src="${src}" alt="تکامل جنین هفته ${fa(w)}"><span class="wdev-fb" hidden>${fetalSvg(wKey)}</span></div><div class="wdev-body"><b>تکامل جنین در هفته ${fa(w)} (بر اساس ویلیامز)</b><span class="wdev-meta">${wd[0]}</span>${sz?`<span class="wdev-size">اندازه: ${sz}</span>`:''}<p>${wd[1]}</p><div class="wdev-credit">منبع علمی متن: مامایی ویلیامز | تصویرسازی آموزشی اختصاصی مِرسو</div></div></div></div>`;
}

function renderWdevExplorer(initW){
  const box=$('#wdevExp');if(!box)return;
  const startW=Math.min(42,Math.max(1,initW||12));
  box.innerHTML=`<div class="wdev-exp"><b>مرور تصویری تکامل جنین (هفته ۱ تا ۴۲)</b><p class="hint" style="margin:2px 0 8px">هفته را تغییر دهید تا شکل تقریبی جنین، اندازه و اندام‌های در حال تشکیل بر اساس ویلیامز را ببینید.</p><div class="wdev-ctrl"><button type="button" class="wdev-step" id="wdPrev" aria-label="هفته قبل">−</button><input type="range" id="wdRange" min="1" max="42" value="${startW}"><button type="button" class="wdev-step" id="wdNext" aria-label="هفته بعد">+</button></div><div id="wdView">${renderWdevCard(startW)}</div></div>`;
  const rng=$('#wdRange'),vw=$('#wdView');
  const upd=val=>{const wk=Math.min(42,Math.max(1,+val||1));rng.value=wk;vw.innerHTML=renderWdevCard(wk);hydrateFetusImgs(vw)};
  rng.oninput=()=>upd(rng.value);
  $('#wdPrev').onclick=()=>upd(+rng.value-1);
  $('#wdNext').onclick=()=>upd(+rng.value+1);
  hydrateFetusImgs(vw);
}

const WDEV={
  0:['پیش از لقاح (هفته ۰ تا ۱)','در آغاز سیکل قاعدگی، فولیکول تخمدانی در حال رشد و آماده‌سازی تخمک است و دیواره رحم برای بارداری احتمالی آماده می‌شود.'],
  1:['هفته ۱ (شروع سیکل)','رشد فولیکول غالب در تخمدان و بازسازی لایه داخلی رحم (آندومتر)؛ هنوز لقاح رخ نداده است.'],
  2:['هفته ۲ (تخمک‌گذاری و لقاح)','رها شدن تخمک از تخمدان و لقاح با اسپرم در لوله رحمی؛ تشکیل سلول تخم (زیگوت) و تقسیمات اولیه سلولی تا مرحله بلاستوسیست.'],
  3:['هفته ۳ (لانه‌گزینی)','بلاستوسیست وارد حفره رحم شده و لانه‌گزینی آغاز می‌شود؛ لایه تروفوبلاست (پیش‌ساز جفت) و توده سلولی داخلی (پیش‌ساز جنین) شکل می‌گیرند.'],
  4:['هفته ۴ (دیسک جنینی دو و سه‌لایه)','اکتودرم، مزودرم و اندودرم تشکیل می‌شوند؛ کیسه زرده و پرزهای اولیه جفتی شکل می‌گیرند و حفره آمنیوتیک پدیدار می‌شود.'],
  5:['هفته ۵ (لوله عصبی و لوله قلبی اولیه)','صفحه و شیار عصبی در حال بسته شدن است (پیش‌ساز مغز و نخاع) و لوله قلبی اولیه شروع به تشکیل و تپش‌های نامنظم می‌کند (طول حدود ۲ تا ۳ میلی‌متر).'],
  6:['هفته ۶ (شروع گردش خون و جوانه اندام‌ها)','قلب دوحفره‌ای و ضربان منظم در سونوگرافی واژینال؛ بسته شدن کامل لوله عصبی، پیدایش جوانه‌های دست، حفره‌های چشم و گوش داخلی (CRL حدود ۴ تا ۸ میلی‌متر).'],
  7:['هفته ۷ (حباب‌های مغزی و جوانه پاها)','تقسیم مغز به بخش‌های قدامی، میانی و خلفی؛ پیدایش جوانه‌های اندام تحتانی، شکل‌گیری عدسی چشم، لوله‌های تنفسی اولیه و دیواره بین بطنی قلب (CRL حدود ۹ تا ۱۴ میلی‌متر).'],
  8:['هفته ۸ (شکل‌گیری قلب چهارحفره‌ای و انگشتان اولیه)','تکمیل ساختار قلب چهارحفره‌ای، پیدایش شبکه انگشتان دست، شکل‌گیری لب بالا، بینی، لاله گوش خارجی و شروع حرکات ظریف تنه (CRL حدود ۱۵ تا ۲۲ میلی‌متر).'],
  9:['هفته ۹ (آغاز دوره جنینی و استخوانی‌شدن)','پایان دوره رویانی و شروع دوره جنینی؛ جوانه‌های دندان، پلک‌ها، جدا شدن تدریجی انگشتان دست و پا، و شروع استخوانی‌شدن استخوان ترقوه و فک (CRL حدود ۲۳ تا ۳۰ میلی‌متر).'],
  10:['هفته ۱۰ (شروع تولید ادرار و تکمیل کلیه)','کلیه‌های قطعی (متانفروس) شروع به تولید ادرار می‌کنند؛ ناخن‌های اولیه، بند ناف حاوی دو شریان و یک ورید، و اندام‌های تناسلی خارجی در حال تمایز هستند (CRL حدود ۳۱ تا ۴۰ میلی‌متر).'],
  11:['هفته ۱۱ (بلع مایع آمنیوتیک و تکامل صورت)','دستگاه گوارش حرکات دودی اولیه دارد، جنین مایع آمنیوتیک را می‌بلعد، تیروئید شروع به ساخت هورمون می‌کند و پلک‌ها روی چشم‌ها بسته می‌شوند (CRL حدود ۴۱ تا ۵۲ میلی‌متر).'],
  12:['هفته ۱۲ (تمایز کامل اندام‌ها و جفت بالغ)','تکمیل ساختار ظاهری اندام‌های اصلی؛ بازگشت روده‌ها از بند ناف به داخل حفره شکم، تمایز واضح‌تر دستگاه تناسلی خارجی و تولید صفرا در کبد (CRL حدود ۵۳ تا ۶۶ میلی‌متر).'],
  13:['هفته ۱۳ (استخوانی‌شدن دنده‌ها و جمجمه)','شروع استخوانی‌شدن گسترده در جمجمه و دنده‌ها؛ اثر انگشت روی سرانگشتان در حال شکل‌گیری است و طحال در خون‌سازی مشارکت می‌کند (وزن حدود ۲۵ گرم).'],
  14:['هفته ۱۴ (شروع حرکات تنفسی و مکیدن)','عضلات صورت فعال‌اند (اخم و مکیدن)، غده پروستات در جنین پسر و تخمدان‌ها در جنین دختر به سمت لگن حرکت می‌کنند و پرزهای روده شکل می‌گیرند (وزن حدود ۴۵ گرم).'],
  15:['هفته ۱۵ (پوست نازک و موهای کرکی لانوگو)','پوست بسیار نازک و شفاف با عروق قابل مشاهده است؛ رشد موهای ظریف لانوگو روی بدن و ابروها، و تداوم رشد سریع استخوان‌های دراز (وزن حدود ۷۰ گرم).'],
  16:['هفته ۱۶ (هماهنگی حرکات اندام‌ها و شنوایی اولیه)','مفاصل دست و پا آزادانه حرکت می‌کنند، استخوانچه‌های گوش میانی سفت می‌شوند و ساختارهای شبکیه به نور حساس می‌گردند (وزن حدود ۱۰۰ تا ۱۱۰ گرم).'],
  17:['هفته ۱۷ (شروع تشکیل چربی قهوه‌ای)','چربی قهوه‌ای برای تنظیم دمای بدن پس از تولد در حال ذخیره شدن است و غدد عرق و چربی پوست شکل می‌گیرند (وزن حدود ۱۴۰ گرم).'],
  18:['هفته ۱۸ (تشکیل لایه میلین و ورنیکس)','شروع میلین‌دار شدن رشته‌های عصبی، تشکیل ماده سفید محافظ پوست (ورنیکس کازئوزا) و تکامل دریچه‌های قلب و آئورت (وزن حدود ۱۹۰ تا ۲۰۰ گرم).'],
  19:['هفته ۱۹ (تکامل حواس پنج‌گانه و مژه‌ها)','مراکز حسی مغز (بویایی، چشایی، شنوایی، بینایی و لامسه) در حال تخصصی شدن هستند؛ مژه‌ها و موهای سر شروع به رشد می‌کنند (وزن حدود ۲۴۰ تا ۲۵۰ گرم).'],
  20:['هفته ۲۰ (تجمع مکونیوم و نیمه راه بارداری)','جمع شدن مکونیوم در روده‌ها، تکامل کامل ساختار قلب و اندام‌ها برای بررسی دقیق در سونوگرافی آناتومی؛ جنین صداهای داخلی بدن مادر را می‌شنود (وزن حدود ۳۰۰ تا ۳۲۰ گرم).'],
  21:['هفته ۲۱ (فعالیت مغز استخوان و رفلکس بلع)','مغز استخوان به مرکز اصلی ساخت سلول‌های خونی تبدیل می‌شود، پرزهای چشایی روی زبان کامل شده‌اند و بلع مایع آمنیوتیک به رشد روده کمک می‌کند (وزن حدود ۳۶۰ گرم).'],
  22:['هفته ۲۲ (تکامل لوزالمعده و گیرنده‌های لمس)','پانکراس (لوزالمعده) برای تولید هورمون‌های گوارشی تکامل می‌یابد؛ لب‌ها، ابروها و ناخن‌ها کاملاً مشخص هستند و حس لامسه فعال است (وزن حدود ۴۳۰ تا ۴۵۰ گرم).'],
  23:['هفته ۲۳ (رشد عروق ریه و تنفس تمرینی)','مویرگ‌های خونی در ریه به کیسه‌های هوایی نزدیک‌تر می‌شوند تا زمینه تبادل اکسیژن شکل بگیرد؛ حرکات تنفسی منظم دیافراگم تمرین می‌شود (وزن حدود ۵۰۰ تا ۵۳۰ گرم).'],
  24:['هفته ۲۴ (آستانه حیات‌پذیری و شروع ساخت سورفاکتانت)','سلول‌های نوع دوم ریه شروع به ساخت سورفاکتانت (ماده جلوگیری‌کننده از روی‌هم‌خوابیدن کیسه‌های هوایی) می‌کنند؛ گوش داخلی تعادل جنین را حس می‌کند (وزن حدود ۶۰۰ تا ۶۳۰ گرم).'],
  25:['هفته ۲۵ (تکامل مویرگ‌های پوستی و ستون فقرات)','ساختارهای ستون فقرات (مهره‌ها، مفاصل و رباط‌ها) استحکام می‌گیرند؛ عروق ریه رشد می‌کنند و چرخه خواب و بیداری منظم‌تر می‌شود (وزن حدود ۷۰۰ گرم).'],
  26:['هفته ۲۶ (باز شدن تدریجی پلک‌ها و پاسخ به صدا)','پلک‌ها شروع به باز شدن می‌کنند، شبکیه لایه‌بندی می‌شود و امواج مغزی به صدا و نور واکنش نشان می‌دهند (وزن حدود ۷۸۰ تا ۸۲۰ گرم).'],
  27:['هفته ۲۷ (پایان سه‌ماهه دوم و رشد سریع قشر مغز)','شیارهای قشر مغز (ژیروس‌ها و سولکوس‌ها) در حال شکل‌گیری‌اند، رفلکس مکیدن قوی‌تر می‌شود و سیستم ایمنی مادر آنتی‌بادی‌ها را از جفت عبور می‌دهد (وزن حدود ۹۰۰ گرم).'],
  28:['هفته ۲۸ (آغاز سه‌ماهه سوم و چربی زیرپوستی)','شروع تجمع چربی سفید زیر پوست، حرکت سریع چشم‌ها (خواب REM)، توانایی کنترل نسبی دمای بدن و افزایش تولید سورفاکتانت در ریه (وزن حدود ۱۰۰۰ تا ۱۱۰۰ گرم).'],
  29:['هفته ۲۹ (استحکام استخوان‌ها و افزایش فعالیت عصبی)','تراکم استخوان‌ها با جذب سریع کلسیم بالا می‌رود، عضلات قوی‌تر می‌شوند و مغز میلیاردها سیناپس عصبی جدید می‌سازد (وزن حدود ۱۱۵۰ تا ۱۲۵۰ گرم).'],
  30:['هفته ۳۰ (بلوغ اولیه مغز و ناخن‌های کامل)','مغز با سرعت زیاد چین‌خوردگی پیدا می‌کند، مغز استخوان تمام وظیفه خون‌سازی را به عهده می‌گیرد و موهای کرکی بدن به تدریج کم می‌شوند (وزن حدود ۱۳۰۰ تا ۱۴۰۰ گرم).'],
  31:['هفته ۳۱ (تکامل اتصالات عصبی حسی)','تمام پنج حس فعال‌اند؛ جنین می‌تواند سرش را بچرخاند، به نور شدید واکنش نشان دهد و رفلکس بلع و تنفس هماهنگ‌تر می‌شود (وزن حدود ۱۵۰۰ گرم).'],
  32:['هفته ۳۲ (تکامل کامل ناخن‌ها و ریه رو به بلوغ)','ناخن‌های دست به سر انگشتان می‌رسند، ریه مقادیر بیشتری سورفاکتانت تولید می‌کند و در بسیاری از جنین‌ها چرخش به وضعیت سر به پایین آغاز می‌شود (وزن حدود ۱۷۰۰ تا ۱۸۰۰ گرم).'],
  33:['هفته ۳۳ (انتقال ایمنی مادری و سخت‌شدن استخوان‌ها)','پادتن‌های حفاظتی مادر (IgG) به فراوانی از جفت عبور می‌کنند تا ایمنی نوزاد را پس از تولد تأمین کنند؛ استخوان‌های جمجمه همچنان نرم و منعطف می‌مانند (وزن حدود ۱۹۰۰ تا ۲۰۰۰ گرم).'],
  34:['هفته ۳۴ (بلوغ عملکردی سیستم عصبی و ریه)','سیستم عصبی مرکزی و ریه‌ها به سطح بالایی از آمادگی می‌رسند؛ لایه ورنیکس روی پوست ضخیم‌تر می‌شود تا از پوست محافظت کند (وزن حدود ۲۱۵۰ تا ۲۲۵۰ گرم).'],
  35:['هفته ۳۵ (تکمیل رشد کلیه‌ها و کبد)','کلیه‌ها کاملاً تکامل یافته‌اند و کبد قادر به دفع برخی مواد زائد است؛ ذخیره چربی زیرپوستی در بازوها و پاها ادامه دارد (وزن حدود ۲۴۰۰ گرم).'],
  36:['هفته ۳۶ (گرد شدن اندام‌ها و نزول جنین)','چربی زیرپوستی باعث گرد شدن گونه‌ها و اندام‌ها می‌شود، ریه تقریباً آماده تنفس هواست و جنین معمولاً در وضعیت سفالیک (سر رو به پایین) قرار می‌گیرد (وزن حدود ۲۶۰۰ تا ۲۷۰۰ گرم).'],
  37:['هفته ۳۷ (ترم زودرس و تکمیل هماهنگی مکیدن و بلع)','هماهنگی کامل بین مکیدن، بلع و تنفس برقرار شده و ماهیچه‌های تنفسی قوی‌اند؛ جنین در مرحله ترم زودرس (Early Term) است (وزن حدود ۲۸۵۰ تا ۲۹۵۰ گرم).'],
  38:['هفته ۳۸ (بلوغ کامل اندام‌ها و کاهش لانوگو)','بیشتر موهای کرکی لانوگو و ورنیکس می‌ریزند، تمام اندام‌ها به بلوغ کامل رسیده‌اند و بند ناف و جفت در اوج تبادل هستند (وزن حدود ۳۰۰۰ تا ۳۱۵۰ گرم).'],
  39:['هفته ۳۹ (ترم کامل — آمادگی کامل برای تولد)','ریه، مغز و دستگاه گوارش در بهترین وضعیت برای زندگی خارج رحمی هستند؛ لایه چربی زیرجلدی برای حفظ دمای بدن پس از تولد کامل شده است (وزن حدود ۳۲۵۰ تا ۳۴۰۰ گرم).'],
  40:['هفته ۴۰ (ترم کامل — موعد زایمان)','جنین کاملاً رسیده (Full Term)، استخوان‌های جمجمه برای عبور آسان‌تر از کانال زایمان دارای درزهای منعطف هستند و تمام ارگان‌ها آماده تولدند (وزن میانگین ۳۴۰۰ تا ۳۶۰۰ گرم).'],
  41:['هفته ۴۱ (بارداری متأخر — Late Term)','جنین رشد خود را ادامه می‌دهد، لایه محافظ ورنیکس تقریباً از بین رفته و پوست ممکن است کمی خشک‌تر شود. طبق راهنمای ویلیامز و ACOG، پایش وضعیت جنین (NST و حجم مایع آمنیوتیک) و بررسی نیاز به القای زایمان ضروری است.'],
  42:['هفته ۴۲ به بعد (پست‌ترم — Post-Term)','عبور از ۴۲ هفته کامل؛ عملکرد جفت ممکن است به تدریج کاهش یابد، مایع آمنیوتیک کمتر شود و خطر دفع مکونیوم بالا برود. مراجعه فوری به پزشک یا مرکز زایمان برای ختم ایمن بارداری لازم است.']
};

const MS=[[4,'با تست بارداری قابل تشخیص است. زمان شروع اسید فولیک و گرفتن وقت ویزیت.'],[6,'ضربان قلب جنین معمولاً در سونوگرافی دیده می‌شود.'],[10,'زمان مناسب اولین ویزیت و آزمایش‌های پایه.'],[12,'زمان سونوگرافی NT و غربالگری سه‌ماهه اول.'],[18,'حدود این زمان حرکات ظریف جنین حس می‌شود (در بارداری‌های بعدی زودتر).'],[20,'نیمه بارداری و زمان سونوگرافی آناتومی.'],[24,'آزمایش دیابت بارداری در راه است.'],[28,'شروع سه‌ماهه سوم. شمارش حرکات جنین و ویزیت‌های دوهفتگی.'],[32,'آموزش علائم زایمان و آماده کردن وسایل بیمارستان.'],[36,'ویزیت هفتگی و کشت استرپتوکوک گروه B.'],[37,'ترم شدن بارداری. آمادگی برای زایمان.']];
function pregCard(title,l,t,active,note){
  const n=dd(l,t),w=Math.floor(n/7),r=n%7,edd=add(l,280),rem=Math.max(0,dd(t,edd));
  const tri=w<14?'سه‌ماهه اول':w<28?'سه‌ماهه دوم':'سه‌ماهه سوم';
  return `<div class="preg-card${active?' active':''}"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap"><b>${title}</b>${active?'<span class="pill p-ok">مبنای فعال</span>':''}</div><div class="big">${fa(w)} هفته و ${fa(r)} روز</div><div>${tri}</div><div class="bar"><i style="width:${Math.min(100,Math.max(0,n/280*100))}%"></i></div><div class="hint">تاریخ احتمالی زایمان (${fa(rem)} روز دیگر)</div><div><b>${fmt(edd)}</b></div>${note?`<div class="hint">${note}</div>`:''}</div>`;
}
function preg(){
  const m=$('#meth').value||'auto',o=$('#gOut'),t=today();
  ['meth','lmp2','cyc2','usd','usw','usdd'].forEach(i=>sv(i,$('#'+i).value));
  let lLmp=null,lNt=null,nLmp='',nNt='',errs=[],usDays=0;
  if($('#lmp2').value){
    const rawL=P($('#lmp2').value);
    if(rawL>t)errs.push('تاریخ آخرین پریود (LMP) نباید در آینده باشد.');
    else{const c=Math.min(45,Math.max(21,+$('#cyc2').value||28));lLmp=add(rawL,c-28);if(c!==28)nLmp=`تعدیل‌شده برای سیکل ${fa(c)} روزه`}
  }
  if($('#usd').value&&$('#usw').value!==''){
    const rawU=P($('#usd').value),uw=+$('#usw').value,ud=Math.min(6,Math.max(0,+$('#usdd').value||0));
    if(rawU>t)errs.push('تاریخ سونوگرافی NT نباید در آینده باشد.');
    else if(!(uw>=4&&uw<=42))errs.push('هفته سونوگرافی باید بین ۴ تا ۴۲ باشد.');
    else{usDays=uw*7+ud;const cand=add(rawU,-usDays);if(cand>t)errs.push('سن بارداری محاسبه‌شده از سونوگرافی معتبر نیست.');else{lNt=cand;nNt=`سونو در ${fs(rawU)} (${fa(uw)} هفته و ${fa(ud)} روز)`}}
  }
  sv('lmpLmp',lLmp?iso(lLmp):'');sv('lmpNt',lNt?iso(lNt):'');
  if(!lLmp&&!lNt){
    sv('lmpE','');sv('lmpBasis','');
    o.innerHTML=errs.length?errs.map(e=>`<p class="err">${e}</p>`).join(''):'<p class="hint">تاریخ آخرین پریود (LMP) یا گزارش سونوگرافی NT (یا هر دو) را وارد کنید تا سن بارداری و تاریخ زایمان محاسبه شود.</p>';
    renderWdevExplorer(12);scr();chk();return;
  }
  let recBasis='lmp',thresh=7,diff=0,absDiff=0;
  if(lLmp&&lNt){
    diff=dd(lLmp,lNt);absDiff=Math.abs(diff);
    thresh=usDays<63?5:usDays<=111?7:usDays<=153?10:usDays<=195?14:21;
    recBasis=absDiff>thresh?'us':'lmp';
  }else{recBasis=lNt?'us':'lmp'}
  const activeBasis=(m==='lmp'&&lLmp)?'lmp':(m==='us'&&lNt)?'us':recBasis;
  const l=activeBasis==='us'?lNt:lLmp;
  sv('lmpE',iso(l));sv('lmpBasis',activeBasis);
  const n=dd(l,t),w=Math.floor(n/7);
  const ms=[...MS].reverse().find(x=>x[0]<=w);
  let h=errs.map(e=>`<p class="err">${e}</p>`).join('');
  if(lLmp&&lNt){
    h+='<div class="preg-grid">'+pregCard('📅 بر اساس LMP',lLmp,t,activeBasis==='lmp',nLmp)+pregCard('🔊 بر اساس سونوگرافی NT',lNt,t,activeBasis==='us',nNt)+'</div>';
    const dir=diff===0?'هر دو دقیقاً یکسان هستند.':diff<0?`سونوگرافی NT سن بارداری را ${fa(absDiff)} روز بیشتر از LMP نشان می‌دهد.`:`سونوگرافی NT سن بارداری را ${fa(absDiff)} روز کمتر از LMP نشان می‌دهد.`;
    if(absDiff<=thresh){
      h+=`<div class="lv lv1">تطبیق بالینی (ACOG / ویلیامز): اختلاف ${fa(absDiff)} روز است (حد مجاز اصلاح در این سن سونوگرافی: ${fa(thresh)} روز). ${dir} تاریخ LMP با سونوگرافی NT هم‌خوان است و می‌توان بر اساس LMP ادامه داد.</div>`;
    }else{
      h+=`<div class="lv lv2">تطبیق بالینی (ACOG / ویلیامز): اختلاف ${fa(absDiff)} روز است (بیش از حد مجاز ${fa(thresh)} روز). ${dir} طبق راهنمای مامایی، توصیه می‌شود سن بارداری و تاریخ زایمان بر اساس سونوگرافی NT اصلاح (Redating) شود.</div>`;
    }
  }else if(lLmp){
    h+=pregCard('📅 بر اساس LMP',lLmp,t,true,nLmp)+'<p class="hint">برای مقایسه دقیق‌تر (مناسب ماماها و مادران)، می‌توانید تاریخ و هفته سونوگرافی NT را هم در کادر بالا وارد کنید.</p>';
  }else{
    h+=pregCard('🔊 بر اساس سونوگرافی NT',lNt,t,true,nNt)+'<p class="hint">در صورت دانستن تاریخ آخرین پریود (LMP)، می‌توانید آن را هم وارد کنید تا اختلاف هر دو روش مقایسه شود.</p>';
  }
  if(ms)h+=`<div class="lv lv1">این مرحله: ${ms[1]}</div>`;
  h+=renderWdevCard(w);
  if(n>294)h+='<p class="err">بیش از ۴۲ هفته گذشته است. حتماً با پزشک تماس بگیرید.</p>';
  else if(n>280)h+='<p class="err">از تاریخ احتمالی زایمان گذشته‌اید. با پزشک یا ماما هماهنگ کنید.</p>';
  o.innerHTML=h;hydrateFetusImgs(o);renderWdevExplorer(w);scr();
  if(n<=294){$('#isP').checked=true}
  chk();
}

/* ---- daily guide ---- */
const ST=[
[0,13,'پیش از تخمک‌گذاری (هفته ۰ تا ۱)','پریود یا اوایل سیکل است و هنوز لقاحی انجام نشده؛ شمارش بارداری از اولین روز آخرین پریود شروع می‌شود.',['اسید فولیک ۴۰۰ میکروگرم روزانه (اگر قصد بارداری دارید، از ۱ تا ۳ ماه قبل)','ید کافی: نمک یددار مصرف کنید'],['سیگار و الکل را کنار بگذارید','داروهای مصرفی را با پزشک مرور کنید','اگر به سرخجه یا آبله‌مرغان ایمنی ندارید، واکسن را حداقل ۱ ماه قبل از بارداری بزنید']],
[14,20,'زمان تخمک‌گذاری (هفته ۲)','در سیکل ۲۸ روزه تخمک‌گذاری حدود روز ۱۴ است و پنجره باروری تقریباً روز ۱۰ تا ۱۶.',['اسید فولیک ۴۰۰ میکروگرم روزانه'],['رابطه در پنجره باروری شانس بارداری را بیشتر می‌کند','داروی جدید یا بدون نسخه را بدون مشورت مصرف نکنید','از سونا، تب بالا و الکل پرهیز کنید']],
[21,27,'لانه‌گزینی (هفته ۳)','تخمک لقاح‌یافته در رحم می‌نشیند؛ لکه‌بینی خفیف و کوتاه ممکن است. تست بارداری هنوز زود است.',['اسید فولیک ۴۰۰ میکروگرم روزانه'],['اگر احتمال بارداری هست، الکل، سیگار و داروهای پرخطر را کنار بگذارید','تا تأخیر پریود صبر کنید و بعد تست بدهید','گوشت و تخم‌مرغ خام یا نیم‌پز و شیر غیرپاستوریزه نخورید']],
[28,34,'تأخیر پریود (هفته ۴)','حالا تست بارداری ادراری (اولین ادرار صبح) پاسخ قابل‌اعتمادی می‌دهد.',['اسید فولیک ۴۰۰ میکروگرم روزانه (تا پایان هفته ۱۲)','ویتامین D حدود ۴۰۰ تا ۶۰۰ واحد روزانه (اگر کمبود دارید، دوز را پزشک تعیین می‌کند)'],['اگر تست مثبت شد، برای ویزیت بارداری وقت بگیرید','داروها و مکمل‌هایی که مصرف می‌کنید را به پزشک بگویید','مایعات کافی بنوشید و وعده‌ها را کوچک و پرتکرار کنید']],
[35,48,'قلب و لوله عصبی (هفته ۵ تا ۶)','ضربان قلب جنین شروع می‌شود و لوله عصبی تا حدود هفته ۶ بسته می‌شود؛ تهوع و خستگی شروع می‌شود.',['اسید فولیک ۴۰۰ میکروگرم (در این دوره از همیشه مهم‌تر است)','ویتامین D ادامه'],['ویزیت اول را بین هفته ۶ تا ۱۰ انجام دهید','سونوگرافی تأیید بارداری داخل رحم','درد شدید یک‌طرفه یا خونریزی: همان روز مراجعه کنید']],
[49,62,'ساخته شدن اندام‌ها (هفته ۷ تا ۸)','اندام‌ها و ارگان‌های اصلی شکل می‌گیرند و ضربان قلب در سونوگرافی دیده می‌شود. تهوع معمولاً بین هفته ۶ تا ۱۲ بیشترین است.',['اسید فولیک ۴۰۰ میکروگرم روزانه','ویتامین D ادامه','مولتی‌ویتامین بارداری، اگر پزشک تجویز کرد'],['قبل از بلند شدن از تخت یک بیسکویت بخورید و وعده‌ها را کوچک کنید','استفراغ شدید و ناتوانی در نگه‌داشتن مایعات: به پزشک مراجعه کنید','ماهی پرجیوه، جگر زیاد و پنیر نپاستوریزه نخورید']],
[63,90,'پایان سه‌ماهه اول (هفته ۹ تا ۱۲)','ارگان‌ها تشکیل شده‌اند و جنین رشد می‌کند. بعد از هفته ۱۲ خطر سقط به‌طور محسوسی کمتر می‌شود.',['اسید فولیک ۴۰۰ میکروگرم تا پایان هفته ۱۲','ویتامین D ادامه'],['برای سونوگرافی NT و آزمایش غربالگری ترکیبی وقت بگیرید','سؤال‌های خود را برای ویزیت بنویسید','روزی ۳۰ دقیقه پیاده‌روی سبک']],
[91,111,'آغاز سه‌ماهه دوم (هفته ۱۳ تا ۱۵)','تهوع معمولاً کمتر می‌شود و انرژی برمی‌گردد؛ بهترین دوره برای فعالیت بدنی است.',['مولتی‌ویتامین بارداری (معمولاً حدود ۱۵۰ میکروگرم ید دارد)','ویتامین D ادامه','آهن: از حدود هفته ۱۶ طبق نظر پزشک'],['ورزش سبک تقریباً هر روز','به دندان‌پزشک مراجعه کنید؛ درمان‌های ضروری در بارداری امن است','ماهی کم‌جیوه و کاملاً پخته، ۲ بار در هفته']],
[112,139,'هفته ۱۶ تا ۱۹','حرکات ظریف جنین از حدود هفته ۱۸ تا ۲۰ حس می‌شود (در بارداری‌های بعدی زودتر) و شکم بیشتر دیده می‌شود.',['آهن حدود ۳۰ میلی‌گرم عنصری روزانه طبق نظر پزشک (با ویتامین C، دور از چای و لبنیات)','DHA حدود ۲۰۰ تا ۳۰۰ میلی‌گرم یا ماهی ۲ بار در هفته','ویتامین D ادامه'],['کوآدرومارکر بین هفته ۱۵ تا ۲۲','سونوگرافی آناتومی بین هفته ۱۸ تا ۲۲','وزن خود را هفتگی ثبت کنید']],
[140,167,'هفته ۲۰ تا ۲۳ (نیمه بارداری)','حرکات جنین منظم‌تر می‌شود و رشد سریع ادامه دارد.',['آهن، ویتامین D و DHA ادامه','کلسیم: کل دریافتی حدود ۱۰۰۰ میلی‌گرم در روز؛ اگر لبنیات کم می‌خورید، مکمل را پزشک تعیین کند و ۲ ساعت دور از آهن بخورید'],['اگر سونوگرافی آناتومی انجام نشده، همین حالا انجام دهید','الگوی حرکات جنین را بشناسید','برای کمردرد یا گرفتگی پا، حرکات کششی سبک و راه رفتن مفید است']],
[168,195,'هفته ۲۴ تا ۲۷','ریه‌های جنین رشد می‌کنند؛ درد کمر، گرفتگی پا و ورم خفیف پا شایع است.',['آهن، کلسیم، ویتامین D و DHA ادامه','اگر کم‌خونی دارید، دوز آهن را پزشک تنظیم می‌کند'],['تست تحمل گلوکز (OGTT) بین هفته ۲۴ تا ۲۸','شمارش خون دوم','اگر Rh منفی هستید، برای ایمونوگلوبولین حدود هفته ۲۸ هماهنگ کنید']],
[196,223,'هفته ۲۸ تا ۳۱ (سه‌ماهه سوم)','ویزیت‌ها فشرده‌تر می‌شود و آمادگی زایمان شروع می‌شود.',['آهن، کلسیم، ویتامین D و DHA ادامه'],['هر روز حرکات جنین را بشمارید','واکسن Tdap بین هفته ۲۷ تا ۳۶','در کلاس آمادگی زایمان ثبت‌نام کنید']],
[224,251,'هفته ۳۲ تا ۳۵','جنین وزن می‌گیرد؛ تنگی نفس، سوزش معده و تکرر ادرار بیشتر می‌شود.',['آهن، کلسیم، ویتامین D و DHA ادامه'],['کیف بیمارستان و مدارک را آماده کنید','سردرد شدید، تاری دید یا ورم ناگهانی صورت و دست‌ها: همان روز مراجعه کنید','انقباضات منظم قبل از هفته ۳۷: مراجعه فوری']],
[252,265,'هفته ۳۶ تا ۳۷','ویزیت‌ها هفتگی می‌شود و بدن برای زایمان آماده می‌شود.',['مکمل‌ها را طبق نظر پزشک ادامه دهید'],['کشت استرپتوکوک گروه B (هفته ۳۶ تا ۳۷ و ۶ روز)','محل و روش زایمان را نهایی کنید','کاهش حرکات جنین، آبریزش یا خونریزی: مراجعه فوری']],
[266,279,'هفته ۳۸ تا ۳۹','بارداری ترم است و نوزاد برای تولد آماده می‌شود.',['مکمل‌ها را طبق نظر پزشک ادامه دهید'],['هر لحظه برای رفتن به بیمارستان آماده باشید','حرکات جنین را روزانه بشمارید','استراحت کنید و مایعات کافی بنوشید']],
[280,294,'هفته ۴۰ تا ۴۲ (رسیدن به موعد)','فقط درصد کمی از نوزادها دقیقاً در روز ۲۸۰ به دنیا می‌آیند.',['مکمل‌ها را طبق نظر پزشک ادامه دهید'],['برای بررسی سلامت جنین (NST یا سونوگرافی) با پزشک یا ماما هماهنگ کنید','حرکات جنین را بشمارید','از هفته ۴۱ به بعد پزشک معمولاً پایش یا القای زایمان را مطرح می‌کند']]];
let DN=0;
function dly(d){
  const v=ld('lmpE'),l=v?P(v):null,t=today(),tn=l?dd(l,t):-1,ok=tn>=0&&tn<=294;
  $('#dlyLm').hidden=!!l;
  DN=d==='t'?(ok?tn:+ld('dn')||0):typeof d==='number'?d:DN;
  DN=Math.max(0,Math.min(294,Math.round(DN)||0));sv('dn',DN);
  $('#dlyN').value=DN;$('#dlyR').value=DN;
  const w=Math.floor(DN/7),r=DN%7,s=ST.find(x=>DN>=x[0]&&DN<=x[1]),td=ok&&DN===tn,edd=l?add(l,280):null,
    tri=w<14?'سه‌ماهه اول':w<28?'سه‌ماهه دوم':'سه‌ماهه سوم';
  let ck={};if(td)try{ck=JSON.parse(ld('dk'+iso(t))||'{}')}catch(e){}
  let h=`<div class="res"><div class="hint">${td?'امروز':'روز '+fa(DN)}${l?' | '+fmt(add(l,DN)):''}</div><div class="big">${fa(w)} هفته و ${fa(r)} روز</div><div>${tri}</div><div class="bar"><i style="width:${Math.min(100,DN/280*100)}%"></i></div>${edd?`<div class="hint">تاریخ احتمالی زایمان (${fa(Math.max(0,dd(t,edd)))} روز دیگر)</div><div><b>${fmt(edd)}</b></div>`:''}</div>`;
  h+=renderWdevCard(w);
  h+=`<div class="card"><b>${s[2]}</b><p>${s[3]}</p></div>`;
  h+=`<div class="card"><b>💊 مکمل‌ها</b>${s[4].map((x,i)=>td?`<label class="ck"><input type="checkbox" data-k="${i}"${ck[i]?' checked':''}>${x}</label>`:`<div class="ck">• ${x}</div>`).join('')}<p class="hint">${td?'تیک بزنید تا ثبت امروز بماند. ':''}دوز دقیق مکمل‌ها را پزشک یا ماما برای شما تأیید کند.</p></div>`;
  h+=`<div class="card"><b>✅ کارهای این روزها</b><ul>${s[5].map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
  const q=TT.filter(x=>x[0]<=w&&w<=x[1]&&x[1]-x[0]<20),nx=TT.filter(x=>x[0]*7>DN&&x[1]-x[0]<20).sort((a,b)=>a[0]-b[0])[0];
  if(q.length||nx)h+=`<div class="card"><b>🗓️ آزمایش و سونوگرافی</b>${q.map(x=>`<div class="ck">${TY[x[2]][0]} ${x[3]}</div>`).join('')}${nx?`<p class="hint">مورد بعدی: ${nx[3]} (از هفته ${fa(nx[0])}، ${fa(nx[0]*7-DN)} روز دیگر)</p>`:''}<button class="btn g" data-go="scr">برنامه کامل غربالگری</button></div>`;
  if(DN>=294)h+='<p class="err">به ۴۲ هفته رسیده یا گذشته‌اید؛ همین حالا با پزشک تماس بگیرید.</p>';
  $('#dlyOut').innerHTML=h+'<button class="btn g" data-go="danger">علائم خطر بارداری</button>';
  hydrateFetusImgs($('#dlyOut'));
}
$('#dly').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.go)show(b.dataset.go);else if(b.dataset.d)dly(b.dataset.d==='0'?'t':DN+ +b.dataset.d)});
$('#dlyN').oninput=e=>{if(e.target.value!=='')dly(+e.target.value)};
$('#dlyR').oninput=e=>dly(+e.target.value);
$('#dlyLmp').onchange=e=>{if(e.target.value){$('#lmp2').value=e.target.value;preg();dly('t')}};
$('#dlyOut').onchange=e=>{const k=e.target.dataset.k;if(k===undefined)return;const K='dk'+iso(today());let c={};try{c=JSON.parse(ld(K)||'{}')}catch(x){}c[k]=e.target.checked;sv(K,JSON.stringify(c))};

/* ---- screening ---- */
const S=[
[6,10,'اولین ویزیت بارداری',['شرح حال و معاینه کامل، فشار خون و وزن','آزمایش: شمارش سلول‌های خون، گروه خون و Rh، قند خون، آزمایش ادرار و کشت ادرار','غربالگری هپاتیت B، HIV، سیفلیس و ایمنی در برابر سرخجه','بررسی تیروئید در صورت لزوم','شروع اسید فولیک و مکمل‌ها طبق نظر پزشک']],
[11,13,'غربالگری سه‌ماهه اول',['سونوگرافی NT (شفافیت پشت گردن جنین) بین ۱۱ تا ۱۳ هفته و ۶ روز','آزمایش خون غربالگری ترکیبی (PAPP-A و β-hCG)','تأیید سن بارداری و تعداد جنین']],
[15,22,'غربالگری سه‌ماهه دوم',['آزمایش خون غربالگری (کوآدرومارکر) بین ۱۵ تا ۲۲ هفته','در صورت پرخطر بودن: NIPT یا مشاوره ژنتیک و آمنیوسنتز']],
[18,22,'سونوگرافی آناتومی (ساختار جنین)',['بررسی قلب، مغز، ستون فقرات، اندام‌ها، جفت و مایع آمنیوتیک']],
[24,28,'غربالگری دیابت بارداری',['آزمایش تحمل گلوکز (OGTT) بین ۲۴ تا ۲۸ هفته','تکرار شمارش خون برای کم‌خونی','اگر Rh منفی هستید: تزریق ایمونوگلوبولین Rh حدود هفته ۲۸']],
[27,36,'واکسن و آمادگی',['واکسن سه‌گانه بزرگسال (Tdap) بین ۲۷ تا ۳۶ هفته در هر بارداری','واکسن آنفلوآنزا در فصل مناسب']],
[36,37,'کشت استرپتوکوک گروه B',['سواب واژن و رکتوم بین ۳۶ تا ۳۷ هفته و ۶ روز','برنامه‌ریزی محل و روش زایمان، علائم شروع زایمان']]];
const TY={e:['🩺','ویزیت تخصصی'],s:['🔊','سونوگرافی'],l:['🧪','آزمایش'],v:['💉','واکسن و تزریق']};
const TT=[
[6,10,'s','سونوگرافی تأیید بارداری','تأیید بارداری داخل رحمی، ضربان قلب و تعیین سن دقیق. در لکه‌بینی، درد یا نامعلوم بودن تاریخ پریود لازم است.'],
[6,10,'l','آزمایش‌های اولیه بارداری','شمارش خون (CBC)، گروه خون و Rh، قند ناشتا، آزمایش و کشت ادرار، هپاتیت B، HIV، سیفلیس، ایمنی سرخجه و بررسی تیروئید (TSH) طبق نظر پزشک.'],
[10,22,'l','NIPT (آزمایش DNA آزاد جنین) اختیاری','از هفته ۱۰ به بعد؛ دقیق‌تر برای سندرم داون. در پرخطر یا به درخواست پزشک.'],
[11,13,'s','سونوگرافی NT (غربالگری سه‌ماهه اول)','بین ۱۱ تا ۱۳ هفته و ۶ روز؛ اندازه‌گیری شفافیت پشت گردن و استخوان بینی جنین و تأیید سن بارداری.'],
[11,13,'l','آزمایش خون غربالگری ترکیبی','PAPP-A و free β-hCG همراه NT؛ خطر سندرم داون و تریزومی‌ها را حساب می‌کند.'],
[15,22,'l','کوآدرومارکر (غربالگری سه‌ماهه دوم)','AFP، uE3، hCG و inhibin A بین ۱۵ تا ۲۲ هفته؛ برای نقص لوله عصبی و داون، به‌ویژه اگر غربالگری اول انجام نشده.'],
[18,22,'s','سونوگرافی آناتومی (مورفولوژی)','بررسی دقیق قلب، مغز، ستون فقرات، اندام‌ها، کلیه‌ها، جفت، مایع آمنیوتیک و جنسیت.'],
[18,24,'s','طول دهانه رحم (در پرخطر بودن)','برای سابقه زایمان زودرس یا سقط دیررس؛ سونوگرافی واژینال.'],
[20,24,'s','دوپلر شریان رحمی (در صورت لزوم)','در سابقه پره‌اکلامپسی، فشار خون یا محدودیت رشد؛ طبق نظر پزشک.'],
[24,28,'l','تست تحمل گلوکز (OGTT)','معمولاً ۷۵ گرم گلوکز با اندازه‌گیری ناشتا و ساعت ۱ و ۲ برای دیابت بارداری. تفسیر عددها در بخش «دیابت بارداری».'],
[24,28,'l','شمارش خون دوم','بررسی کم‌خونی و پلاکت.'],
[27,32,'v','ایمونوگلوبولین Rh (اگر Rh منفی هستید)','حدود هفته ۲۸؛ بعد از زایمان هم اگر نوزاد Rh مثبت بود لازم است.'],
[27,36,'v','واکسن Tdap','در هر بارداری بین ۲۷ تا ۳۶ هفته برای محافظت از نوزاد در برابر سیاه‌سرفه.'],
[28,32,'s','سونوگرافی رشد (در صورت لزوم)','در دیابت، فشار خون، کم‌خونی، اختلاف سایز و سن بارداری یا دوقلویی.'],
[32,36,'s','سونوگرافی سه‌ماهه سوم (در صورت نیاز)','وضعیت جنین، مایع آمنیوتیک، محل جفت و تخمین وزن؛ طبق نظر پزشک.'],
[36,37,'l','کشت استرپتوکوک گروه B','سواب واژن و رکتوم در ۳۶ تا ۳۷ هفته و ۶ روز؛ اگر مثبت باشد حین زایمان آنتی‌بیوتیک داده می‌شود.'],
[36,41,'s','ارزیابی سلامت جنین (NST یا سونوگرافی)','در بارداری پرخطر، کاهش حرکات جنین یا بعد از موعد زایمان.'],
[4,40,'v','واکسن آنفلوآنزا (فصل مناسب)','در هر سه‌ماهه امن است؛ قبل از فصل سرما تزریق شود.'],
[6,10,'l','قند ناشتا و HbA1c (غربالگری زودهنگام در پرخطرها)','در سابقه دیابت بارداری، چاقی، پیش‌دیابت یا سابقه خانوادگی دیابت در اولین ویزیت انجام می‌شود.']];
function scr(){
  const v=ld('lmpE'),n=v?dd(P(v),today()):-1,w=n/7,l=v?P(v):null,f=ld('sf')||'all';let dn={};try{dn=JSON.parse(ld('sdone')||'{}')}catch(e){}
  const rows=ttAll().map((x,i)=>x.length>5?x:[...x,i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  let h='<div class="card hint" style="color:var(--ink)">تناوب ویزیت: هر ۴ هفته تا هفته ۲۸، هر ۲ هفته تا هفته ۳۶ و بعد از آن هفتگی. در بارداری پرخطر پزشک برنامه را فشرده‌تر می‌کند.</div>';
  if(l){const nx=rows.find(r=>!dn[r[5]]&&w<r[1]+1&&r[0]!==4);if(nx)h+=`<div class="res"><div class="hint">مورد بعدی</div><div><b>${TY[nx[2]][0]} ${nx[3]}</b></div><div class="hint">${fs(add(l,nx[0]*7))} تا ${fs(add(l,nx[1]*7+6))}</div></div>`}
  else h+='<p class="hint">سن بارداری را در بخش «سن بارداری» وارد کنید تا تاریخ هر مورد و وضعیت فعلی شما مشخص شود.</p>';
  h+=scrP();h+='<div class="chips">'+[['all','همه'],['s','🔊 سونوگرافی'],['l','🧪 آزمایش'],['v','💉 واکسن و تزریق'],['e','🩺 ویزیت تخصصی']].map(c=>`<button class="btn${f===c[0]?'':' g'}" data-f="${c[0]}">${c[1]}</button>`).join('')+'</div>';
  h+=rows.filter(r=>f==='all'||r[2]===f).map(r=>{const now=n>=0&&w>=r[0]&&w<r[1]+1,past=n>=0&&w>=r[1]+1,d=dn[r[5]];
    return `<div class="step${now&&!d?' now':''}"><label class="ck"><input type="checkbox" data-d="${r[5]}"${d?' checked':''}><b>${TY[r[2]][0]} ${r[3]}</b></label><div class="hint">هفته ${fa(r[0])} تا ${fa(r[1])}${l?' | '+fs(add(l,r[0]*7))+' تا '+fs(add(l,r[1]*7+6)):''}${d?' | انجام شد':now?' | الان در این بازه هستید':past?' | گذشته':''}</div><div class="hint" style="color:var(--ink)">${r[4]}</div></div>`}).join('');
  $('#sList').innerHTML=h}
$('#sList').onclick=e=>{const f=e.target.dataset.f;if(f){sv('sf',f);scr()}};
$('#sList').onchange=e=>{const i=e.target.dataset.d;if(i!==undefined){let d={};try{d=JSON.parse(ld('sdone')||'{}')}catch(x){}d[i]=e.target.checked;sv('sdone',JSON.stringify(d));scr()}};

/* ---- danger & normal ---- */
const list=(id,a,c)=>{$(id).innerHTML=a.map(x=>`<details class="${c}"><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')};
list('#dg1',[
['خونریزی واژینال','هر خونریزی در بارداری، به‌ویژه همراه درد یا لخته، نیاز به بررسی فوری دارد.'],
['درد شدید شکم یا کمر','می‌تواند نشانه سقط، بارداری خارج رحمی، جداشدگی جفت یا زایمان زودرس باشد.'],
['خروج ناگهانی مایع آبکی','احتمال پارگی کیسه آب. زمان را یادداشت کنید و فوراً مراجعه کنید.'],
['کاهش یا قطع حرکات جنین (بعد از هفته ۲۸)','اگر حرکت جنین کمتر از حد معمول است یا یک دوره طولانی حس نمی‌کنید، همان روز مراجعه کنید.'],
['سردرد شدید، تاری دید، تورم ناگهانی صورت و دست‌ها، درد زیر دنده‌ها','از نشانه‌های پره‌اکلامپسی (مسمومیت بارداری) است. فشار خون را اندازه بگیرید و فوری مراجعه کنید.'],
['انقباضات منظم قبل از هفته ۳۷','بیش از ۴ تا ۶ انقباض در ساعت یا فشار شدید پایین شکم نشانه زایمان زودرس است.'],
['تب بالای ۳۸ درجه، لرز یا سوزش ادرار همراه درد پهلو','عفونت ادراری و کلیه در بارداری باید سریع درمان شود.'],
['استفراغ شدید و مداوم با ناتوانی در خوردن و آشامیدن','خطر کم‌آبی. احتمال نیاز به سرم و درمان دارد.'],
['درد قفسه سینه، تنگی نفس ناگهانی یا درد و تورم یک ساق پا','می‌تواند نشانه لخته خون باشد و اورژانس است.'],
['تشنج یا از دست دادن هوشیاری','فوری با ۱۱۵ تماس بگیرید.'],
['قند خون بالای ۲۰۰ همراه تهوع و استفراغ، نفس بوی میوه، یا افت قند شدید','کتواسیدوز یا افت قند شدید اورژانس است. جزئیات در بخش «دیابت بارداری» و تب هشدارها.']],'bad');
list('#dg2',[
['خونریزی شدید: خیس شدن نوار بهداشتی هر ساعت، چند ساعت پشت سر هم','یا لخته‌های بزرگ‌تر از یک سکه. خطر کم‌خونی و نیاز به درمان دارد.'],
['تأخیر پریود بیش از ۳ ماه (بدون بارداری و شیردهی) یا نیامدن پریود تا ۱۵ سالگی','نیاز به بررسی هورمونی و ساختاری دارد.'],
['سیکل کوتاه‌تر از ۲۱ روز، طولانی‌تر از ۳۵ روز یا کاملاً نامنظم','می‌تواند نشانه مشکلات تخمک‌گذاری، تیروئید یا کیست تخمدان (PCOS) باشد.'],
['خونریزی بین دو پریود، بعد از رابطه یا بعد از یائسگی','باید علتش مشخص شود.'],
['درد شدید پریود که با مسکن ساده بهتر نمی‌شود یا مانع کار روزمره است','ممکن است اندومتریوز یا فیبروم باشد.'],
['درد لگن همراه تب و ترشح بدبو','احتمال عفونت لگن. زودتر مراجعه کنید.'],
['درد ناگهانی و شدید یک طرف پایین شکم','کیست پاره‌شده، پیچ‌خوردگی تخمدان یا بارداری خارج رحمی را در نظر بگیرید و فوری مراجعه کنید.'],
['توده یا ترشح خونی از پستان','توده پستان هر چند بدون درد باشد باید بررسی شود.'],
['تأخیر پریود با تست بارداری مثبت و درد یا لکه‌بینی','برای رد بارداری خارج رحمی در همان روز مراجعه کنید.']],'bad');
list('#n1',[
['تهوع و استفراغ خفیف صبحگاهی','در سه ماه اول شایع است. وعده‌های کم‌حجم و مکرر کمک می‌کند. اگر نمی‌توانید غذا و مایعات بخورید به پزشک بگویید.'],
['خستگی و خوابالودگی','به‌خاطر افزایش پروژسترون است و معمولاً از سه‌ماهه دوم کمتر می‌شود.'],
['تکرر ادرار','به‌خاطر فشار رحم روی مثانه است. اگر سوزش یا درد ندارد، طبیعی است.'],
['حساس شدن و درد خفیف سینه‌ها','هورمونی است و گذراست.'],
['درد خفیف و کشیده کنار شکم (درد رباط گرد)','هنگام تغییر وضعیت یا بلند شدن ناگهانی رخ می‌دهد و کوتاه‌مدت است.'],
['سوزش سر دل و یبوست','با تغییر تغذیه، فیبر و آب کافی بهتر می‌شود.'],
['تورم خفیف مچ پا در پایان روز','اگر صورت و دست‌ها ورم نکرده و فشار خون نرمال است، معمولاً بی‌خطر است.'],
['انقباضات نامنظم و بدون درد بعد از هفته ۲۰ (براکستون هیکس)','با استراحت و نوشیدن آب کم می‌شود. اگر منظم و دردناک شد مراجعه کنید.'],
['گرفتگی عضلات پا شب‌ها','با کشش ملایم و مایعات کافی بهتر می‌شود.']],'ok');
list('#n2',[
['درد و گرفتگی خفیف ۱ تا ۲ روز قبل و در ابتدای پریود','با گرما، استراحت و مسکن ساده مثل ایبوپروفن (در صورت نداشتن منع مصرف) تسکین می‌یابد.'],
['علائم پیش از قاعدگی (PMS) خفیف: حساسیت سینه، نفخ، تغییر خلق','اگر زندگی روزمره را مختل نمی‌کند طبیعی است.'],
['درد یا لکه‌بینی خفیف وسط سیکل (تخمک‌گذاری)','معمولاً یک یا دو روز طول می‌کشد.'],
['تغییر چند روزه زمان پریود نسبت به ماه قبل','استرس، سفر و تغییر وزن می‌تواند تأثیر بگذارد.'],
['تغییر در مقدار و غلظت ترشح در طول ماه','همان الگوی هورمونی طبیعی سیکل است.']],'ok');

list('#f1',[
['اسید فولیک (فولات)','روزانه ۴۰۰ میکروگرم از حداقل یک ماه قبل از بارداری تا پایان هفته ۱۲ برای پیشگیری از نقص لوله عصبی. سابقه نقص لوله عصبی یا مصرف برخی داروهای صرع دوز بالاتر می‌خواهد و باید پزشک تعیین کند.'],
['آهن','گوشت قرمز و مرغ کم‌چرب، عدس، لوبیا، سبزی‌های برگ‌دار تیره. همراه ویتامین C (مرکبات، گوجه) بهتر جذب می‌شود و چای هم‌زمان با غذا جذب را کم می‌کند. مکمل آهن را پزشک بر اساس آزمایش تجویز می‌کند.'],
['کلسیم و لبنیات پاستوریزه','شیر، ماست و پنیر پاستوریزه. نیاز روزانه حدود ۱۰۰۰ میلی‌گرم است.'],
['ید','استفاده از نمک یددار برای رشد مغز جنین. نمک را زیاد نکنید.'],
['ماهی کم‌جیوه و امگا ۳ (DHA)','در مجموع ۲ تا ۳ وعده در هفته (هر وعده حدود ۱۱۳ گرم) از گروه ماهی‌های کم‌جیوه، مانند سالمون، ساردین، قزل‌آلا یا میگو؛ گونه و اندازه ماهی مهم است.'],
['تخم‌مرغ کاملاً پخته','منبع پروتئین و کولین برای رشد مغز جنین.'],
['میوه، سبزی و غلات کامل','فیبر کافی از یبوست پیشگیری می‌کند. میوه و سبزی را خوب بشویید.'],
['آب کافی','حدود ۸ تا ۱۰ لیوان در روز، بیشتر در هوای گرم.'],
['ویتامین D','با نظر پزشک؛ معمولاً ۶۰۰ واحد در روز. نور آفتاب و ماهی چرب هم کمک می‌کند.']],'ok');
list('#f2',[
['کافئین (قهوه، چای پررنگ، نوشابه، شکلات تلخ)','کل کافئین روزانه زیر ۲۰۰ میلی‌گرم، یعنی حدود یک تا دو فنجان کوچک قهوه. چای و نوشابه هم حساب می‌شوند.'],
['ماهی پرجیوه','کوسه، شمشیرماهی، شاه‌ماهی خال‌مخالی (king mackerel) و بیگ‌آی‌تن از ماهی‌های پرجیوه‌اند و باید پرهیز شوند. پختن، جیوه را از ماهی حذف نمی‌کند.'],
['جگر و مکمل‌های ویتامین A زیاد','ویتامین A بیش از ۱۰٬۰۰۰ واحد در روز می‌تواند ناهنجاری ایجاد کند. جگر را زیاد نخورید.'],
['قند و شیرینی و غذاهای سرخ‌شده','وزن‌گیری زیاد و خطر دیابت بارداری را بالا می‌برند.'],
['نمک زیاد و غذاهای فرآوری‌شده','ورم و فشار خون را بدتر می‌کند.'],
['شیرین‌بیان (عرق و شیرینی شیرین‌بیان)','مصرف زیاد با زایمان زودرس و مشکلات تکامل مرتبط است.']],'chk');
list('#f3',[
['الکل، سیگار و قلیان','هیچ مقدار بی‌خطری ندارند. سندرم الکلی جنین، کم‌وزنی و سقط از عوارض آن‌هاست.'],
['گوشت، مرغ، ماهی و تخم‌مرغ خام یا نیم‌پز (کباب نیم‌پز، سوشی، مایونز خانگی)','خطر سالمونلا و توکسوپلاسما.'],
['شیر و لبنیات غیرپاستوریزه (شیر خام، پنیر محلی تازه و نپاستوریزه)','خطر لیستریا که می‌تواند باعث سقط یا مرگ جنین شود.'],
['سوسیس، کالباس و گوشت سرد بدون حرارت','در بارداری فقط بعد از حرارت‌دادن تا داغ شدن کامل. خطر لیستریا.'],
['جوانه خام (یونجه، ماش)','احتمال آلودگی باکتریایی.'],
['میوه و سبزی نشسته و تماس با مدفوع گربه یا خاک','خطر توکسوپلاسما. برای نظافت جعبه گربه از کسی کمک بگیرید.'],
['مکمل‌ها و چای‌های گیاهی بدون نظر پزشک','بسیاری از گیاهان (مثل پونه‌کوهی در دوز دارویی، آلوئه‌ورا خوراکی، سنا) در بارداری ایمن نیستند.']],'bad');
list('#f4',[
['ایزوترتینوئین (روآکوتان) و رتینوئیدهای خوراکی (آسیترتین)','بسیار تراتوژن: ناهنجاری قلب، مغز و صورت. در دوران مصرف و ماه‌ها بعد از آن بارداری نباید رخ دهد. کرم‌های رتینوئید موضعی هم در بارداری توصیه نمی‌شوند.'],
['مهارکننده‌های ACE و ARB (انالاپریل، کاپتوپریل، لوزارتان، والسارتان)','آسیب کلیه جنین و کمبود مایع آمنیوتیک، به‌ویژه از سه‌ماهه دوم. جایگزین ایمن را پزشک انتخاب می‌کند.'],
['متوترکسات و لفلونومید','باعث سقط و ناهنجاری شدید می‌شوند.'],
['میزوپروستول (سایتوتک)','باعث انقباض رحم و سقط می‌شود. فقط با تجویز در مراکز مجاز.'],
['وارفارین (کومادین)','ناهنجاری استخوان و مغز. در موارد خاص مثل دریچه مصنوعی فقط پزشک تصمیم می‌گیرد.'],
['سدیم والپروات','خطر بالای نقص لوله عصبی و کاهش هوش کودک. زنان در سن باروری باید قبل از بارداری درباره تغییر دارو با نورولوژیست صحبت کنند.'],
['تتراسایکلین و داکسی‌سایکلین','لکه‌دار شدن دندان و اختلال رشد استخوان جنین.'],
['استروژن، تستوسترون، دانازول و داروهای آندروژنی','ممکن است جنس و تکامل جنین را مختل کنند.'],
['تالیدومید و ریباویرین','ناهنجاری شدید اندام‌ها و جنین.'],
['ایبوپروفن، ناپروکسن، دیکلوفناک و سایر مسکن‌های NSAID','بعد از هفته ۲۰ بدون نظر پزشک مصرف نشود؛ باعث کمبود مایع آمنیوتیک و مشکل قلبی جنین می‌شود. بعد از هفته ۳۰ ممنوع است. در سه‌ماهه اول هم فقط با تجویز.'],
['استاتین‌ها (آتورواستاتین، روزواستاتین)','معمولاً هنگام برنامه‌ریزی بارداری یا در بارداری قطع می‌شوند. تصمیم نهایی با پزشک است.'],
['لیتیوم، کاربامازپین، فنی‌توئین و فنوباربیتال','خطر ناهنجاری دارند. در بارداری برنامه درمانی باید با تخصص و پایش دقیق تنظیم شود، نه قطع ناگهانی.'],
['ویتامین A بیش از ۱۰٬۰۰۰ واحد','خطر ناهنجاری. مولتی‌ویتامین‌ها را بر اساس مقدار ویتامین A بررسی کنید.']],'bad');
list('#f5',[
['استامینوفن (پاراستامول)','برای تب و درد، کمترین دوز مؤثر و کوتاه‌مدت. تب بالا باید به پزشک اطلاع داده شود.'],
['آنتی‌هیستامین‌های کم‌عارضه (لوراتادین، ستیریزین)','برای حساسیت و آلرژی با نظر پزشک.'],
['آنتی‌اسید کلسیم‌دار','برای سوزش سر دل. آنتی‌اسیدهای حاوی آلومینیوم یا منیزیم زیاد را محدود کنید.'],
['ویتامین B6 با دوکسیلامین','برای تهوع و استفراغ بارداری، با تجویز پزشک.'],
['لاکتولوز و پسیلیوم','برای یبوست، همراه مایعات و فیبر.'],
['آنتی‌بیوتیک‌های مجاز (مثل آموکسی‌سیلین، سفالکسین)','فقط با تجویز پزشک و پس از اعلام بارداری.']],'ok');
list('#f6',[
['قبل از پریود: کاهش نمک، کافئین و غذاهای فرآوری‌شده','ممکن است نفخ، حساسیت سینه و بی‌قراری را کم کند.'],
['کلسیم، ویتامین D و منیزیم','لبنیات، مغزها و سبزی‌های برگ‌دار. شواهدی برای کاهش علائم PMS وجود دارد.'],
['غذاهای حاوی آهن در روزهای پریود','پریودهای پرخونریزی ذخیره آهن را کم می‌کند. عدس، گوشت، خرما و سبزی‌های برگ‌دار.'],
['آب کافی و حرکت سبک','گرفتگی و نفخ را کم می‌کند.'],
['پیش از تصمیم به بارداری','از ۳ ماه قبل اسید فولیک شروع کنید و مصرف همه داروها را با پزشک مرور کنید.']],'ok');
list('#f7',[
 ['شستن دست و سطوح','قبل و بعد از آماده‌سازی غذا دست‌ها را با آب و صابون بشویید. تخته و چاقوی گوشت خام را از سبزی و غذای آماده جدا نگه دارید؛ سطوح و ابزار را پس از تماس با گوشت خام تمیز کنید.'],
 ['گوشت، مرغ، ماهی و تخم‌مرغ','کاملاً بپزید؛ گوشت نیم‌پز، تخم‌مرغ عسلی یا خام و غذاهای دریایی خام می‌توانند عامل عفونت باشند. در صورت امکان دمای داخلی غذا را با دماسنج بررسی کنید.'],
 ['لبنیات و پنیر','شیر و لبنیات پاستوریزه انتخاب کنید. پنیر محلی یا فله‌ای را فقط وقتی مصرف کنید که از پاستوریزه بودن شیر و نگهداری بهداشتی آن مطمئن باشید.'],
 ['باقی‌مانده غذا و غذای آماده','غذا را سریع در یخچال بگذارید، از ماندن طولانی در دمای اتاق پرهیز کنید و باقی‌مانده‌ها را تا داغ شدن کامل گرم کنید. گوشت‌های فراوری‌شده سرد در بارداری باید تا بخارکردن کامل گرم شوند.'],
 ['میوه و سبزی','زیر آب روان به‌خوبی بشویید؛ سبزی خام آماده و سالادهای مانده یا با نگهداری نامطمئن می‌توانند آلوده باشند.'],
 ['ماهی و جیوه','ماهی را کاملاً پخته و از گونه‌های کم‌جیوه انتخاب کنید. راهنمای FDA برای بارداری و شیردهی ۲ تا ۳ وعده (حدود ۲۲۵ تا ۳۴۰ گرم) در هفته از گروه کم‌جیوه را پیشنهاد می‌کند؛ ماهی‌های پرجیوه مانند کوسه و شمشیرماهی مناسب نیستند.']],'ok');
list('#f8',[
 ['تهوع صبحگاهی','وعده‌های کوچک و متعدد، خوراکی ساده پیش از بلند شدن، نوشیدن جرعه‌جرعه مایعات و دوری از بوهای محرک ممکن است کمک کند. اگر نمی‌توانید مایعات را نگه دارید، ادرار کم یا تیره شده یا سرگیجه دارید، ارزیابی پزشکی لازم است.'],
 ['یبوست','فیبر را تدریجی از سبزی، میوه، حبوبات و غلات کامل افزایش دهید؛ آب کافی و پیاده‌روی ملایم کمک‌کننده‌اند. مکمل آهن ممکن است یبوست را تشدید کند؛ نوع یا زمان مصرف را با پزشک بررسی کنید.'],
 ['سوزش سر دل','وعده‌های کوچک‌تر، نخوابیدن تا ۲ تا ۳ ساعت پس از غذا، محدود کردن غذای محرک و بالا آوردن سر تخت کمک می‌کند. داروی ضداسید را با پزشک یا داروساز هماهنگ کنید.'],
 ['کم‌آبی و استفراغ شدید','استفراغ مکرر، غش، تپش قلب، کاهش واضح ادرار یا ناتوانی در خوردن و نوشیدن را صرفاً با تغییر رژیم درمان نکنید؛ ممکن است به درمان و مایع‌درمانی نیاز باشد.']],'ok');
list('#f9',[
 ['فولات و اسید فولیک','برای بیشتر افرادی که امکان بارداری دارند، ۴۰۰ میکروگرم اسید فولیک روزانه از پیش از بارداری توصیه می‌شود. دوز بالاتر فقط در شرایط پرخطر و با تجویز پزشک است.'],
 ['آهن','آهن غذاهای حیوانی بهتر جذب می‌شود؛ حبوبات و سبزی‌های برگ‌دار را همراه منبع ویتامین C مصرف کنید. چای و قهوه را نزدیک وعده یا قرص آهن نخورید. خستگی به‌تنهایی اثبات کم‌خونی نیست؛ CBC و در صورت نیاز فریتین کمک می‌کنند.'],
 ['کلسیم و ویتامین D','لبنیات پاستوریزه، نوشیدنی‌های غنی‌شده و برخی سبزی‌ها منابع کلسیم‌اند. مکمل ویتامین D یا کلسیم را بر اساس رژیم، سابقه و نظر پزشک انتخاب کنید؛ مصرف بیشتر همیشه بهتر نیست.'],
 ['ید و ویتامین A','نمک یددار در مقدار متعادل منبع ید است؛ از مکمل‌های حاوی دوز بالای ید یا رتینول بدون نظر پزشک استفاده نکنید. ویتامین A از نوع رتینول در دوز بالا می‌تواند برای جنین زیان‌آور باشد.'],
 ['مکمل‌های گیاهی و ورزشی','طبیعی بودن به معنی بی‌خطر بودن نیست. ترکیبات، دوز و آلودگی مکمل‌ها ممکن است نامشخص باشد؛ پیش از مصرف در بارداری یا شیردهی، برچسب کامل را به پزشک یا داروساز نشان دهید.']],'ok');
list('#f11',[
 ['تغذیه در سندرم تخمدان پلی‌کیستیک','هیچ رژیم جادویی یا یک الگوی غذایی برتر برای همه وجود ندارد. وعده‌های منظم، سبزی و حبوبات، غلات کامل، پروتئین کافی و چربی‌های غیراشباع را پایه قرار دهید. نوشیدنی شیرین و کربوهیدرات تصفیه‌شده را کمتر کنید؛ کاهش وزن فقط در صورت اضافه‌وزن و بدون رژیم‌های سخت می‌تواند به برخی شاخص‌های متابولیک کمک کند.'],
 ['پریودهای سنگین و خطر کمبود آهن','اگر خونریزی طولانی یا شدید دارید، لخته‌های بزرگ دفع می‌کنید یا خستگی و تنگی نفس دارید، صرفاً به مصرف غذاهای آهن‌دار اکتفا نکنید. ارزیابی علت خونریزی و آزمایش CBC و فریتین ممکن است لازم باشد.'],
 ['پیش از یائسگی و پس از آن','پروتئین کافی، تمرین مقاومتی و فعالیت تحمل‌کننده وزن برای عضله و استخوان مفیدند. منابع کلسیم غذایی را در برنامه بگنجانید و درباره ویتامین D، ارزیابی خطر پوکی استخوان و مکمل‌ها با پزشک تصمیم بگیرید.'],
 ['PMS و ولع غذایی','ثبت علائم در دو سیکل کمک می‌کند ارتباط آن‌ها با روزهای سیکل روشن شود. خواب منظم، فعالیت بدنی، وعده‌های متعادل و کاهش نمک در صورت نفخ ممکن است کمک کند. علائم شدید خلقی یا اختلال عملکرد نیازمند ارزیابی است.'],
 ['رژیم‌های محدودکننده','حذف کامل گروه‌های غذایی، روزه‌داری سخت یا رژیم‌های بسیار کم‌کالری می‌تواند دریافت آهن، کلسیم، پروتئین و انرژی را ناکافی کند. اگر بیماری زمینه‌ای یا اختلال خوردن دارید، برنامه غذایی باید فردی باشد.']],'ok');
list('#f10',[
 ['نام تجاری کافی نیست','ماده مؤثره، مقدار هر قرص، تعداد دفعات، راه مصرف و زمان آخرین دوز را بررسی کنید. دو محصول با نام متفاوت ممکن است ماده یکسان داشته باشند.'],
 ['داروهای مزمن را ناگهانی قطع نکنید','قطع داروهای ضدتشنج، ضدافسردگی، تیروئید، فشار خون یا دیابت ممکن است برای مادر و جنین خطرناک باشد. پیش از اقدام به بارداری، برنامه جایگزین و پایش را با پزشک تنظیم کنید.'],
 ['سه‌ماهه بارداری مهم است','یک دارو ممکن است در زمان‌های مختلف بارداری خطر متفاوتی داشته باشد. نتیجه جستجوی این صفحه جایگزین بررسی هفته بارداری و شرایط بالینی نیست.'],
 ['شیردهی هم نیازمند بررسی جداگانه است','ایمنی دارو در بارداری و شیردهی یکسان نیست؛ سن نوزاد، نارس بودن، مقدار شیر و دوز دارو مهم‌اند.'],
 ['هنگام تماس با پزشک چه بگویید؟','نام و دوز همه داروها و مکمل‌ها، هفته بارداری یا سن نوزاد، بیماری‌های زمینه‌ای، حساسیت دارویی و زمان مصرف آخرین دوز را آماده کنید.']],'ok');
$('#fq').oninput=e=>{const q=e.target.value.trim();document.querySelectorAll('#food details').forEach(d=>{d.hidden=q&&!d.textContent.includes(q);if(q&&!d.hidden)d.open=true;if(!q)d.open=false})};
const caffeineCalc=()=>{const vals=[['cafCoffee',95],['cafEspresso',63],['cafTea',47],['cafCola',34],['cafEnergy',80]];let total=0;vals.forEach(([id,mg])=>{const el=$('#'+id);if(el)total+=Math.max(0,Math.min(50,+el.value||0))*mg});const out=$('#cafResult');if(!out)return;out.innerHTML='<b>مجموع تخمینی: '+fa(total)+' میلی‌گرم در روز</b><p>'+(total<=200?'در محدوده توصیه معمول بارداری (حداکثر ۲۰۰ میلی‌گرم در روز) است.':'از حد معمول ۲۰۰ میلی‌گرم در روز، حدود '+fa(total-200)+' میلی‌گرم بیشتر است؛ مقدار نوشیدنی‌های کافئین‌دار را کاهش دهید.')+'</p><span class="hint">این محاسبه تقریبی است؛ اندازه فنجان، روش دم‌آوری و برند می‌تواند مقدار واقعی را تغییر دهد.</span>'};
['cafCoffee','cafEspresso','cafTea','cafCola','cafEnergy'].forEach(id=>{const el=$('#'+id);if(el)el.addEventListener('input',caffeineCalc)});caffeineCalc();

/* ---- pregnancy weight tracker ---- */
const wlog=()=>{try{const a=JSON.parse(ld('wlog')||'[]');return Array.isArray(a)?a.filter(x=>Array.isArray(x)&&x.length===2&&/^\d{4}-\d{2}-\d{2}$/.test(x[0])&&Number.isFinite(+x[1])):[]}catch(e){return[]}};
function wchart(band,max,pts){
  const X=w=>34+w/40*278,Y=g=>166-Math.max(0,g)/max*158,hi=[],lo=[];
  for(let w=0;w<=40;w+=2){const b=band(w);hi.push(X(w)+','+Y(b[1]));lo.unshift(X(w)+','+Y(b[0]))}
  let g=`<svg viewBox="0 0 320 190" width="100%" style="direction:ltr" role="img" aria-label="نمودار وزن‌گیری"><polygon points="${hi.concat(lo).join(' ')}" fill="var(--brand2)" stroke="var(--brand)" stroke-dasharray="3 2"/><line x1="34" y1="166" x2="312" y2="166" stroke="var(--line)"/>`;
  [0,10,20,30,40].forEach(w=>g+=`<text x="${X(w)}" y="182" font-size="10" text-anchor="middle" fill="var(--mute)">${fa(w)}</text>`);
  g+=`<text x="30" y="170" font-size="10" text-anchor="end" fill="var(--mute)">۰</text><text x="30" y="14" font-size="10" text-anchor="end" fill="var(--mute)">${fa(Math.round(max))}</text>`;
  if(pts.length){g+=`<polyline fill="none" stroke="var(--brand)" stroke-width="2" points="${pts.map(q=>X(q[0])+','+Y(q[1])).join(' ')}"/>`+pts.map(q=>`<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="3.5" fill="var(--brand)"/>`).join('')}
  return g+'</svg><p class="hint">محور افقی: هفته بارداری؛ محور عمودی: افزایش وزن نسبت به پیش از بارداری (کیلوگرم). ناحیه رنگی محدوده تقریبی و نقاط، وزن‌های ثبت‌شده هستند.</p>';
}
function wt(){
  ['wh','wage','ww0','ww1'].forEach(i=>sv(i,$('#'+i).value));
  const dateStr=$('#wDate').value||iso(today());
  $('#wDate').value=dateStr;sv('wDate',dateStr);sv('wtw',$('#wtw').checked?'1':'');
  const h=+$('#wh').value/100,w0=+$('#ww0').value,w1=+$('#ww1').value,age=+$('#wage').value,tw=$('#wtw').checked,o=$('#wOut'),WL=wlog().slice().sort((a,b)=>a[0].localeCompare(b[0]));
  const lmpValue=ld('lmpE'),lmp=lmpValue?P(lmpValue):null;
  const historyRows=WL.map((x,idx)=>{
    const day=lmp?dd(lmp,P(x[0])):null;
    const gest=day!==null&&day>=0?`هفته ${fa(Math.floor(day/7))} + ${fa(day%7)} روز`:'—';
    const gain=w0?fa((+x[1]-w0).toFixed(1)):'—';
    const prev=idx?WL[idx-1]:null,days=prev?dd(P(prev[0]),P(x[0])):0;
    const rate=prev&&days>0?`${fa(((+x[1]-+prev[1])/days*7).toFixed(2))} کیلو/هفته`:'—';
    return `<tr><td>${fs(P(x[0]))}</td><td>${gest}</td><td>${fa(x[1])}</td><td>${gain}</td><td>${rate}</td><td><button type="button" class="btn g" data-d="${esc(x[0])}" aria-label="حذف وزن ثبت‌شده" style="padding:3px 8px;margin:0">حذف</button></td></tr>`;
  }).join('');
  $('#wLog').innerHTML=WL.length?`<h3>تاریخچه وزن (${fa(WL.length)} ثبت)</h3><div style="overflow-x:auto"><table><thead><tr><th>تاریخ</th><th>سن بارداری</th><th>وزن</th><th>تغییر از قبل بارداری</th><th>روند بین دو ثبت</th><th>حذف</th></tr></thead><tbody>${historyRows}</tbody></table></div>`:'<p class="hint">هنوز وزنی در تاریخچه ثبت نشده است.</p>';
  if(!h||!w0){o.innerHTML='<p class="hint">برای شروع، قد و وزن پیش از بارداری را وارد کنید.</p>';return}
  if(h<1.2||h>2.1||w0<30||w0>200){o.innerHTML='<p class="err">قد یا وزن پیش از بارداری معتبر نیست.</p>';return}
  if(age>0&&age<18){o.innerHTML='<div class="warn">محدوده‌های استاندارد این محاسبه‌گر برای بزرگسالان تدوین شده‌اند و برای افراد زیر ۱۸ سال قابل تعمیم نیستند. هدف افزایش وزن باید به‌صورت فردی توسط متخصص تعیین شود.</div>';return}
  const bmi=w0/(h*h),i=bmi<18.5?0:bmi<25?1:bmi<30?2:3,nm=['کم‌وزن','وزن طبیعی','اضافه‌وزن','چاق'][i];
  const tot=tw?[null,[17,25],[14,23],[11,19]][i]:[[12.5,18],[11.5,16],[7,11.5],[5,9]][i];
  const rt=[[.44,.58],[.35,.50],[.23,.33],[.17,.27]][i];
  let out=`<div class="res"><div class="hint">BMI پیش از بارداری: ${fa(bmi.toFixed(1))} (${nm})</div>`;
  if(!tot){o.innerHTML=out+'<div class="big">محدوده استاندارد مشخص نیست</div><p>برای بارداری دوقلو همراه با BMI کمتر از ۱۸٫۵، هدف افزایش وزن باید به‌صورت فردی تعیین شود.</p></div>';return}
  const band=w=>tw?[tot[0]*w/40,tot[1]*w/40]:w<=13?[.5*w/13,2*w/13]:[.5+(w-13)*(tot[0]-.5)/27,2+(w-13)*(tot[1]-2)/27];
  out+=`<div class="big">${fa(tot[0])} تا ${fa(tot[1])} کیلوگرم</div><div>افزایش وزن کل پیشنهادی تا پایان بارداری ${tw?'(دوقلو)':'(تک‌قلو)'}</div><div class="hint">وزن نهایی تقریبی بر اساس این محدوده: ${fa((w0+tot[0]).toFixed(1))} تا ${fa((w0+tot[1]).toFixed(1))} کیلوگرم</div></div>`;
  if(!tw)out+=`<p class="hint">راهنمای تقریبی سه‌ماهه دوم و سوم: ${fa(rt[0])} تا ${fa(rt[1])} کیلوگرم در هفته؛ افزایش مورد انتظار در سه‌ماهه اول حدود ۰٫۵ تا ۲ کیلوگرم است.</p>`;
  const selectedDate=P(dateStr),day=lmp?dd(lmp,selectedDate):null,wk=day!==null&&day>=0?Math.min(40,day/7):null;
  if(dateStr>iso(today()))out+='<p class="warn">تاریخ اندازه‌گیری نمی‌تواند در آینده باشد.</p>';
  else if(wk===null)out+='<p class="hint">برای نمایش محدوده مورد انتظار در هفته بارداری و نمودار، تاریخ آخرین قاعدگی را در بخش «سن و روزشمار بارداری» ثبت کنید.</p>';
  else{
    const [lo,hi]=band(wk),wkp=Math.floor(wk),wday=day%7;
    out+=`<div class="card"><b>ارزیابی در تاریخ ${fs(selectedDate)}؛ هفته ${fa(wkp)} و ${fa(wday)} روز</b><div class="hint">محدوده افزایش وزن تقریبی تا این زمان: ${fa(lo.toFixed(1))} تا ${fa(hi.toFixed(1))} کیلوگرم</div><div class="hint">وزن متناظر با این محدوده: ${fa((w0+lo).toFixed(1))} تا ${fa((w0+hi).toFixed(1))} کیلوگرم</div></div>`;
    if(w1>=30&&dateStr<=iso(today())){
      const gain=w1-w0;
      const status=gain<lo-.5?['lv2','افزایش وزن کمتر از محدوده تخمینی','در ویزیت بعدی درباره دریافت غذایی، تهوع/استفراغ و روند رشد جنین با پزشک یا ماما صحبت کنید.']:gain>hi+.5?['lv2','افزایش وزن بیشتر از محدوده تخمینی','رژیم کاهش وزن در بارداری را خودسرانه شروع نکنید. افزایش ناگهانی وزن، به‌ویژه همراه سردرد، تاری دید یا ورم صورت و دست‌ها، نیازمند ارزیابی فوری است.']:['lv1','افزایش وزن در محدوده تخمینی','روند را در ویزیت‌های مراقبت بارداری ادامه دهید.'];
      out+=`<div class="lv ${status[0]}">${status[1]}<br><span style="font-weight:400">تغییر وزن نسبت به قبل بارداری: ${fa(gain.toFixed(1))} کیلوگرم</span></div><p class="hint">${status[2]}</p>`;
    }
    let pts=WL.map(x=>[dd(lmp,P(x[0]))/7,+x[1]-w0]).filter(q=>q[0]>=0&&q[0]<=40).sort((a,b)=>a[0]-b[0]);
    if(w1>=30&&!WL.some(x=>x[0]===dateStr))pts.push([wk,w1-w0]);
    pts.sort((a,b)=>a[0]-b[0]);
    out+=wchart(band,Math.max(tot[1]+3,1),pts);
    if(tw)out+='<p class="hint">برای دوقلویی، محدوده کل افزایش وزن ارائه‌شده راهنمای کلی است؛ توزیع هفتگی در نمودار صرفاً تخمینی است و جایگزین پایش اختصاصی رشد جنین و نظر متخصص نیست.</p>';
    if(WL.length>=2){
      const a=WL[WL.length-2],c=WL[WL.length-1],d=dd(P(a[0]),P(c[0]));
      if(d>=7){const rate=(+c[1]-+a[1])/d*7;out+=`<p class="hint">میانگین تغییر بین دو ثبت اخیر: ${fa(rate.toFixed(2))} کیلوگرم در هفته.</p>`;}
    }
  }
  out+='<p class="hint">مبنای محاسبه: توصیه‌های IOM برای بارداری تک‌قلو و محدوده‌های کلی دوقلویی. این برآورد تشخیص پزشکی نیست؛ BMI، وضعیت جنین، بیماری‌های همراه و روند بالینی باید در کنار هم بررسی شوند.</p>';
  o.innerHTML=out;
}
$('#wAdd').onclick=()=>{
  const weight=+$('#ww1').value,date=$('#wDate').value||iso(today());
  if(!Number.isFinite(weight)||weight<30||weight>250){toast('وزن معتبر بین ۳۰ تا ۲۵۰ کیلوگرم وارد کنید.');return}
  if(date>iso(today())){toast('تاریخ اندازه‌گیری نمی‌تواند در آینده باشد.');return}
  const list=wlog().filter(x=>x[0]!==date);list.push([date,+weight.toFixed(1)]);list.sort((a,b)=>a[0].localeCompare(b[0]));
  sv('wlog',JSON.stringify(list.slice(-100)));wt();toast('وزن در تاریخچه ذخیره شد.');
};
$('#wLog').onclick=e=>{const d=e.target.dataset.d;if(d){sv('wlog',JSON.stringify(wlog().filter(x=>x[0]!==d)));wt();toast('ثبت وزن حذف شد.')}};
$('#wExport').onclick=()=>{
  const list=wlog().slice().sort((a,b)=>a[0].localeCompare(b[0]));
  if(!list.length){toast('ابتدا حداقل یک وزن ثبت کنید.');return}
  const lmpValue=ld('lmpE'),lmp=lmpValue?P(lmpValue):null,w0=+$('#ww0').value;
  const rows=[['تاریخ','سن بارداری','وزن (کیلوگرم)','تغییر نسبت به وزن پیش از بارداری (کیلوگرم)']];
  list.forEach(x=>{const days=lmp?dd(lmp,P(x[0])):null;const gest=days!==null&&days>=0?`${Math.floor(days/7)}w+${days%7}d`:'';rows.push([x[0],gest,x[1],w0?(+x[1]-w0).toFixed(1):''])});
  const csv='\uFEFF'+rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\r\n');
  dl('merso-pregnancy-weight-history.csv',csv,'text/csv');toast('فایل تاریخچه آماده شد.');
};
['wh','wage','ww0','ww1'].forEach(i=>{const x=ld(i);if(x)$('#'+i).value=x;$('#'+i).oninput=wt});
const storedWDate=ld('wDate');$('#wDate').value=storedWDate||iso(today());$('#wDate').onchange=wt;
$('#wtw').checked=!!ld('wtw');$('#wtw').onchange=wt;


/* ---- home / tools / extras ---- */
const dl=(n,t,m)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:m+';charset=utf-8'}));a.download=n;a.click()};
const TIPS=['اسید فولیک را تا پایان هفته ۱۲ بارداری ادامه دهید.','پیاده‌روی سبک روزانه برای اغلب بارداری‌های بدون عارضه مفید است.','ماهی کاملاً پخته بخورید و ماهی پرجیوه را حذف کنید.','پستان‌ها را ماهانه و بعد از پریود، وقتی نرم‌ترند، بررسی کنید.','خواب کافی و کم کردن استرس روی نظم سیکل ماهانه اثر دارد.','هر خونریزی غیرعادی را جدی بگیرید و به پزشک بگویید.','آب کافی بنوشید؛ بسیاری از سردردها و گرفتگی‌ها با آن بهتر می‌شود.'];
function home(){
  const t=today(),v=ld('lmpE');let cards=[];
  if(v){const l=P(v),n=dd(l,t);if(n>=0&&n<=294){const nx=S.find(x=>x[1]+1>n/7),bs=ld('lmpBasis')==='us'?'سونوگرافی NT':'LMP';
    const l1=ld('lmpLmp'),l2=ld('lmpNt');let cmp='';
    if(l1&&l2){const n1=dd(P(l1),t),n2=dd(P(l2),t);cmp=`<div class="hint">LMP: ${fa(Math.floor(n1/7))}هـ+${fa(n1%7)}ر | NT: ${fa(Math.floor(n2/7))}هـ+${fa(n2%7)}ر</div>`}
    cards.push(`<div class="res"><div class="hint">بارداری (${bs})</div><div class="big">${fa(Math.floor(n/7))} هفته و ${fa(n%7)} روز</div><div>زایمان: ${fs(add(l,280))}</div>${cmp}${nx?`<div class="hint">بعدی: ${nx[2]}</div>`:''}</div>`)}}
  const lv=ld('lmp1');
  if(lv&&P(lv)<=t&&stg()!=='pregnant'){const L=logArr().sort(),iv=[];for(let i=1;i<L.length;i++)iv.push(dd(P(L[i-1]),P(L[i])));const rv=iv.slice(-6).filter(x=>x>=15&&x<=60);
    const c=rv.length>=2?Math.round(rv.reduce((a,b)=>a+b)/rv.length):(+ld('cyc')||28),cy=calcCycle(P(lv),c,t);
    const ovTxt=cy.isOvToday||cy.ovLeft===0?'امروز!':`${fa(cy.ovLeft)} روز دیگر`;
    cards.push(`<div class="ov-box"><div class="hint">تخمک‌گذاری (سیکل ${fa(c)} روزه)</div><div class="big">${ovTxt}</div><div>${fs(cy.ovNext)}</div><div class="hint">پنجره باروری: ${fs(cy.fStart)} تا ${fs(cy.fEnd)}</div></div>`);
    cards.push(`<div class="res"><div class="hint">پریود بعدی</div><div class="big">${cy.left===0?'امروز':fa(cy.left)+' روز دیگر'}</div><div>${fs(cy.nx)}</div></div>`)}
  const gh=gdmHome();if(gh)cards.push(gh);
  let h=cards.length?`<div class="hgrid">${cards.join('')}</div>`:'';
  h=homeP()+h;$('#hOut').innerHTML=h;homeX();
}
$('#go').onclick=e=>{const g=e.target.dataset.go;if(g)show(g)};
$('#bk').onclick=()=>{const d={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);d[k]=localStorage.getItem(k)}}catch(e){}dl('merso-backup.json',JSON.stringify(d),'application/json')};
$('#rs').onclick=()=>$('#rf').click();
$('#rf').onchange=e=>{const f=e.target.files[0];if(!f)return;if(f.size>2*1024*1024){toast('حجم فایل پشتیبان بیش از حد مجاز است.');return}const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||typeof d!=='object'||Array.isArray(d))throw 0;const bad=new Set(['__proto__','constructor','prototype']);Object.keys(d).forEach(k=>{if(!bad.has(k)&&typeof k==='string'&&k.length<=120&&typeof d[k]==='string'&&d[k].length<=500000){try{localStorage.setItem(k,d[k])}catch(e){}}});location.reload()}catch(x){toast('فایل پشتیبان معتبر نیست.')}};r.readAsText(f)};
$('#ics').onclick=()=>{const v=ld('lmpE');if(!v){toast('ابتدا سن بارداری را در بخش «سن بارداری» وارد کنید.');return}
  const l=P(v),d=x=>iso(x).replace(/-/g,''),r=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Merso//FA//EN'];
  const ev=(x,t)=>r.push('BEGIN:VEVENT','UID:'+d(x)+Math.random().toString(36).slice(2)+'@merso','DTSTAMP:'+d(today())+'T000000Z','DTSTART;VALUE=DATE:'+d(x),'DTEND;VALUE=DATE:'+d(add(x,1)),'SUMMARY:'+t,'END:VEVENT');
  ttAll().forEach(x=>ev(add(l,x[0]*7),TY[x[2]][1]+' - '+x[3]));ev(add(l,280),'تاریخ احتمالی زایمان');r.push('END:VCALENDAR');dl('merso-screening.ics',r.join('\r\n'),'text/calendar')};

const K={n:0,t0:0,iv:null};
function kt(){const s=Math.floor((Date.now()-K.t0)/1000);let m=`زمان: ${fa(Math.floor(s/60))} دقیقه`;$('#kOut').textContent=fa(K.n);
  if(K.n>=10){m+=' | به ۱۰ حرکت رسیدید و شمارش کافی است.';clearInterval(K.iv)}
  else if(s>=7200){m+=' | کمتر از ۱۰ حرکت در ۲ ساعت. همان امروز با پزشک یا مرکز زایمان تماس بگیرید.';clearInterval(K.iv)}
  $('#kT').textContent=m}
$('#kb').onclick=()=>{if(!K.t0){K.t0=Date.now();K.iv=setInterval(kt,1000)}K.n++;kt()};
$('#kr').onclick=()=>{clearInterval(K.iv);K.n=0;K.t0=0;$('#kOut').textContent='۰';$('#kT').textContent='هنوز شروع نشده'};
let Q=[],qs=0;
const tm=x=>new Date(x).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'});
function cr(){
  if(!Q.length){$('#cOut2').innerHTML='';return}
  const rows=Q.map((q,i)=>[tm(q[0]),Math.round((q[1]-q[0])/1000),i?Math.round((q[0]-Q[i-1][0])/60000*10)/10:null]).slice(-8).reverse();
  let h='<table><tr><th>شروع</th><th>مدت (ثانیه)</th><th>فاصله (دقیقه)</th></tr>'+rows.map(r=>`<tr><td>${r[0]}</td><td>${fa(r[1])}</td><td>${r[2]===null?'-':fa(r[2])}</td></tr>`).join('')+'</table>';
  const L=Q.slice(-5);
  if(L.length>=4){const dur=L.reduce((a,q)=>a+(q[1]-q[0])/1000,0)/L.length,gap=(L[L.length-1][0]-L[0][0])/60000/(L.length-1),g=ld('lmpE'),w=g?dd(P(g),today())/7:40;
    h+=`<p class="hint">میانگین: مدت ${fa(Math.round(dur))} ثانیه و فاصله ${fa(gap.toFixed(1))} دقیقه</p>`;
    if(w<37&&gap<=15)h+='<div class="lv lv3">قبل از هفته ۳۷ انقباض منظم می‌تواند زایمان زودرس باشد. همین حالا با مرکز زایمان تماس بگیرید.</div>';
    else if(gap<=5&&dur>=45)h+='<div class="lv lv3">الگوی انقباضات به قاعده ۵-۱-۱ نزدیک است: هر ۵ دقیقه یا کمتر، حدود ۱ دقیقه، به مدت ۱ ساعت. به مرکز زایمان بروید یا تماس بگیرید.</div>';
    else h+='<div class="lv lv1">هنوز الگوی زایمان فعال دیده نمی‌شود. به شمارش ادامه دهید.</div>'}
  h+='<p class="hint">پاره شدن کیسه آب، خونریزی یا کم شدن حرکات جنین را بدون توجه به الگوی انقباض‌ها فوراً اطلاع دهید.</p>';
  $('#cOut2').innerHTML=h}
$('#cb').onclick=()=>{const n=Date.now();if(!qs){qs=n;$('#cb').textContent='پایان انقباض'}else{Q.push([qs,n]);qs=0;$('#cb').textContent='شروع انقباض';cr()}};
$('#cr').onclick=()=>{Q=[];qs=0;$('#cb').textContent='شروع انقباض';cr()};

list('#po1',[
['خونریزی واژینال (لوشیا) تا ۴ تا ۶ هفته','ابتدا قرمز و شبیه پریود سنگین است، بعد صورتی یا قهوه‌ای و در انتها زرد یا سفید می‌شود. لخته‌های کوچک در روزهای اول طبیعی است.'],
['گرفتگی رحم هنگام شیردهی','به‌ویژه چند روز اول و در زایمان‌های بعدی. معمولاً در یک هفته کم می‌شود.'],
['درد و ورم محل بخیه یا پرینه','کمپرس سرد، نشستن در آب ولرم و مسکن مجاز کمک می‌کند.'],
['نوسان خلق و گریه تا حدود دو هفته','شایع است و با حمایت خانواده و خواب بهتر می‌شود.'],
['احتقان و حساسیت سینه‌ها','با شیردهی مکرر و کمپرس گرم یا سرد کم می‌شود.'],
['ریزش مو و تعریق شبانه در هفته‌های اول','به‌خاطر افت هورمون‌هاست و موقتی است.']],'ok');
list('#po2',[
['خونریزی شدید','خیس شدن یک نوار در کمتر از یک ساعت یا لخته‌ای بزرگ‌تر از یک توپ کوچک، به‌ویژه همراه سرگیجه یا تپش قلب. اورژانس است.'],
['تب بالای ۳۸ درجه یا لرز','احتمال عفونت رحم، زخم، ادرار یا سینه.'],
['ترشح بدبو از واژن','نشانه عفونت رحم است.'],
['سردرد شدید، تاری دید، ورم ناگهانی یا فشار خون بالا','پره‌اکلامپسی می‌تواند تا ۶ هفته بعد از زایمان هم رخ دهد.'],
['درد و تورم یک ساق پا، تنگی نفس یا درد قفسه سینه','احتمال لخته خون. اورژانس است.'],
['قرمزی، سفتی و درد یک ناحیه سینه همراه تب','احتمال ماستیت. معاینه و درمان لازم است.'],
['قرمزی، باز شدن یا ترشح چرکی بخیه یا زخم سزارین','نیاز به معاینه زودهنگام.'],
['غم شدید بیش از دو هفته، بی‌علاقگی، بی‌خوابی حتی وقتی نوزاد خواب است، یا فکر آسیب به خود یا نوزاد','افسردگی بعد از زایمان قابل درمان است. فکر آسیب به خود یا نوزاد را فوراً به اورژانس یا ۱۱۵ و یک فرد مورد اعتماد بگویید.']],'bad');

const CU=[[18,99,'فشار خون','حداقل سالی یک بار.'],[20,99,'آشنایی با پستان','ماهانه بعد از پریود. هر تغییر یا توده را به پزشک بگویید.'],[21,65,'پاپ‌اسمیر و HPV','۲۱ تا ۲۹ سال: پاپ‌اسمیر هر ۳ سال. ۳۰ تا ۶۵ سال: آزمایش HPV هر ۵ سال یا پاپ هر ۳ سال، طبق نظر پزشک.'],[12,26,'واکسن HPV','تا ۲۶ سالگی توصیه می‌شود.'],[15,24,'غربالگری کلامیدیا و سوزاک','برای افراد فعال جنسی تا ۲۴ سالگی، و در سنین بالاتر در صورت خطر.'],[35,99,'قند خون','از ۳۵ سالگی، یا زودتر با اضافه‌وزن و سابقه خانوادگی دیابت.'],[40,99,'چربی خون','از ۴۰ سالگی یا زودتر با عوامل خطر قلبی.'],[40,74,'ماموگرافی','با نظر پزشک از ۴۰ تا ۵۰ سالگی شروع کنید و تا ۷۴ سالگی هر ۱ تا ۲ سال ادامه دهید. سابقه خانوادگی سرطان پستان یا تخمدان شروع را جلو می‌اندازد.'],[45,75,'غربالگری سرطان روده بزرگ','از ۴۵ سالگی با آزمایش مدفوع یا کولونوسکوپی طبق نظر پزشک.'],[45,60,'یائسگی','نامنظمی پریود، گرگرفتگی و خشکی واژن نشانه نزدیک شدن به یائسگی است. هر خونریزی بعد از یائسگی باید بررسی شود.'],[50,99,'تراکم استخوان','از ۶۵ سالگی، یا در زنان یائسه کمتر از ۶۵ سال با عوامل خطر (سیگار، شکستگی قبلی، مصرف طولانی کورتون).'],[18,99,'واکسن‌ها','آنفلوآنزا هر سال و واکسن کزاز و دیفتری (Td یا Tdap) هر ۱۰ سال.']];
function cu(){const a=+$('#cuAge').value;sv('cuAge',a||'');
  $('#cuOut').innerHTML=!a?'<p class="hint">سن را وارد کنید تا چکاپ‌های مناسب نمایش داده شود.</p>':CU.filter(c=>a>=c[0]&&a<=c[1]).map(c=>`<div class="step"><b>${c[2]}</b><div class="hint">${c[3]}</div></div>`).join('')+personalCU(a)+'<p class="hint">این‌ها توصیه‌های عمومی هستند. با سابقه خانوادگی یا بیماری، برنامه شما متفاوت می‌شود.</p>'}
$('#cuAge').value=ld('cuAge')||'';$('#cuAge').oninput=cu;cu();

const BAG=['مدارک: کارت ملی، دفترچه بیمه، پرونده بارداری و جواب آزمایش‌ها و سونوگرافی‌ها','لباس راحت و جلوباز برای شیردهی، لباس زیر یدک','نوار بهداشتی بعد از زایمان و وسایل بهداشتی','دمپایی، حوله و کیسه پلاستیکی','شارژر موبایل','لباس، پوشک و پتوی نوزاد','صندلی مخصوص نوزاد برای ماشین'];
const QS=['علائم خطری که باید فوری مراجعه کنم چیست؟','داروها و مکمل‌هایم برای بارداری مناسب است؟','آزمایش‌ها و سونوگرافی‌های بعدی چه زمانی است؟','چه ورزشی برای من مناسب است؟','برای زایمان چه مرکزی و چه زمانی بروم؟','وزن‌گیری من در محدوده مناسب است؟'];
let CK={};try{CK=JSON.parse(ld('cl')||'{}')}catch(e){}
const clr=(id,a,pre)=>{$(id).innerHTML=a.map((x,i)=>`<label class="ck"><input type="checkbox" data-k="${pre+i}"${CK[pre+i]?' checked':''}>${x}</label>`).join('')};
clr('#cl1',BAG,'b');clr('#cl2',QS,'q');
$('#cl').onchange=e=>{const k=e.target.dataset.k;if(k){CK[k]=e.target.checked;sv('cl',JSON.stringify(CK))}};

/* ---- discharge checker ---- */
$('#dgo').onclick=()=>{
  const c=$('#dc').value,k=$('#dk').value,od=$('#do').value,pg=$('#dpg').value==='1',it=$('#di').checked,pn=$('#dpn').checked,sx=$('#dsx').checked,np=$('#dnp').checked;
  let lv=1,t='ترشح فیزیولوژیک (طبیعی)',x='با تغییر مقدار در طول ماه همراه است و نیاز به درمان ندارد.';
  if(pn){lv=3;t='ترشح همراه درد لگن یا تب';x='احتمال عفونت دهانه رحم یا لگن. زودتر معاینه شوید؛ تأخیر می‌تواند به لوله‌ها آسیب بزند.'}
  else if(pg&&k==='watery'){lv=3;t='ترشح آبکی فراوان در بارداری';x='احتمال پاره شدن کیسه آب. فوراً به مرکز زایمان مراجعه کنید.'}
  else if(c==='brown'&&np){lv=pg?3:2;t='ترشح قهوه‌ای یا خونی خارج از پریود';x=pg?'خونریزی در بارداری نیاز به بررسی فوری دارد.':'خونریزی بین دو پریود نیاز به بررسی دارد (پولیپ، عفونت، هورمونی).'}
  else if(sx){lv=2;t='خونریزی یا درد بعد از رابطه';x='ممکن است ناشی از عفونت، پولیپ یا مشکل دهانه رحم باشد و باید معاینه شود.'}
  else if(k==='foamy'||c==='green'||(c==='yellow'&&od!=='none')){lv=2;t='شبیه عفونت تریکوموناس یا دهانه رحم';x='معمولاً از راه تماس جنسی منتقل می‌شود؛ تشخیص با آزمایش ترشح و درمان همسر لازم است.'}
  else if(k==='cheese'||(c==='white'&&it&&od==='none')){lv=2;t='شبیه عفونت قارچی (کاندیدا)';x='قبل از شروع داروی ضدقارچ تشخیص تأیید شود، مخصوصاً اگر تکرار می‌شود.'}
  else if(c==='gray'||od==='fish'){lv=2;t='شبیه واژینوز باکتریال';x='با معاینه و آزمایش تأیید و با آنتی‌بیوتیک درمان می‌شود؛ در بارداری حتماً درمان شود.'}
  else if(od==='foul'||it||c==='yellow'){lv=2;t='ترشح غیرعادی';x='ترکیب علائم شما طبیعی نیست و نیاز به معاینه دارد.'}
  else if(k==='stretch')x='ترشح کشسان و شفاف نزدیک تخمک‌گذاری طبیعی است.';
  else if(pg)x='افزایش ترشح سفید و بدون بو در بارداری طبیعی است.';
  const M={1:'طبیعی',2:'نیاز به معاینه ظرف چند روز',3:'مراجعه فوری'};
  $('#dOut').innerHTML=`<div class="lv lv${lv}">${M[lv]}: ${t}</div><p class="hint">${x}${pg&&lv===2?' در بارداری هیچ دارویی را بدون نظر پزشک مصرف نکنید.':''}</p>`};

/* ---- daily log ---- */
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let DY={};try{DY=JSON.parse(ld('diary')||'{}')}catch(e){}
function dy(){const ks=Object.keys(DY).sort().reverse().slice(0,10);
  $('#dyOut').innerHTML=ks.length?'<table><tr><th>تاریخ</th><th>خونریزی</th><th>درد</th><th>خلق</th><th>یادداشت</th></tr>'+ks.map(k=>`<tr><td>${fs(P(k))}</td><td>${esc(DY[k][0])}</td><td>${esc(DY[k][1])}</td><td>${esc(DY[k][2])}</td><td>${esc(DY[k][3])}</td></tr>`).join('')+'</table>':'<p class="hint">هنوز چیزی ثبت نشده.</p>'}
$('#dyd').value=iso(today());
$('#dys').onclick=()=>{const d=$('#dyd').value||iso(today());DY[d]=[$('#dyf').value,$('#dyp2').value,$('#dym').value,$('#dyn').value];sv('diary',JSON.stringify(DY));
  if($('#dyp').checked){const L=logArr();if(!L.includes(d))L.push(d);L.sort();sv('log',JSON.stringify(L.slice(-12)));sv('lmp1',L[L.length-1]);$('#lmp1').value=L[L.length-1];period();$('#dyp').checked=false}
  $('#dyn').value='';dy()};
let BP=[];try{BP=JSON.parse(ld('bpl')||'[]')}catch(e){}
const bc=(s,d)=>s>=160||d>=110?[3,'فشار خیلی بالا: فوراً به اورژانس یا مرکز زایمان مراجعه کنید.']:s>=140||d>=90?[2,'فشار بالا: ۱۵ دقیقه استراحت کنید، دوباره اندازه بگیرید و همان روز با پزشک یا ماما تماس بگیرید. اگر سردرد شدید، تاری دید یا درد زیر دنده‌ها دارید فوراً مراجعه کنید.']:s<90||d<60?[2,'فشار پایین است. اگر سرگیجه یا ضعف دارید بنشینید، مایعات بخورید و به پزشک بگویید.']:[1,'فشار طبیعی است.'];
function bp(show){const L=BP.slice(-7).reverse();let h='';
  if(show&&BP.length){const c=BP[BP.length-1],r=bc(c[2],c[3]);h+=`<div class="lv lv${r[0]}">${fa(c[2])}/${fa(c[3])}: ${r[1]}</div>`}
  if(L.length)h+='<table><tr><th>تاریخ</th><th>فشار</th></tr>'+L.map(c=>`<tr><td>${fs(P(c[0]))}</td><td>${fa(c[2])}/${fa(c[3])}</td></tr>`).join('')+'</table>';
  $('#bpOut').innerHTML=h}
$('#bpa').onclick=()=>{const a=+$('#bps').value,b=+$('#bpd').value;if(a<50||a>300||b<30||b>200||b>=a){$('#bpOut').innerHTML='<p class="err">اعداد واردشده معتبر نیست.</p>';return}
  BP.push([iso(today()),0,a,b]);BP=BP.slice(-30);sv('bpl',JSON.stringify(BP));bp(true)};
dy();bp(false);

/* ---- smart symptom check ---- */
const C=[
['خونریزی شدید: خیس شدن نوار بهداشتی هر ساعت',3,3],
['خونریزی یا لکه‌بینی خارج از پریود (یا بعد از رابطه)',3,2],
['درد شدید شکم یا لگن',3,3],
['تب بالای ۳۸ درجه',3,2],
['خروج ناگهانی مایع آبکی از واژن',3,0],
['کاهش یا قطع حرکات جنین',3,0,20],
['سردرد شدید، تاری دید یا تورم ناگهانی صورت و دست‌ها',3,0,20],
['انقباضات منظم و دردناک رحم',3,0,20],
['درد قفسه سینه، تنگی نفس یا تورم و درد یک ساق',3,3],
['استفراغ مداوم و ناتوانی در نوشیدن مایعات',2,0],
['سوزش ادرار یا درد پهلو',2,2],
['ترشح زرد‌سبز، بدبو یا پنیری همراه خارش',2,2],
['توده یا ترشح خونی از پستان',2,2],
['نیامدن پریود بیش از ۳ ماه',0,2],
['درد شدید پریود که مانع کارهای روزمره می‌شود',0,2],
['تهوع خفیف صبحگاهی',1,0],
['خستگی و خواب‌آلودگی',1,0],
['ورم خفیف مچ پا در پایان روز',1,0],
['درد خفیف کنار شکم هنگام تغییر وضعیت',1,0],
['گرفتگی یا علائم خفیف قبل از پریود (PMS)',0,1],
['لکه‌بینی یا درد خفیف وسط سیکل',0,1],
['تشنگی شدید، تکرر زیاد ادرار یا تاری دید (قند بالا)',2,2],
['لرزش، تعریق سرد، تپش قلب یا گیجی ناگهانی (افت قند)',2,2],
['نفس با بوی میوه یا استون، تنفس عمیق و تند، تهوع و استفراغ با قند بالا',3,3]];
const S2=new Set();
function gaW(){const v=ld('lmpE');return v?dd(P(v),today())/7:null}
function chk(){
  const p=$('#isP').checked,g=gaW();
  $('#cList').innerHTML=C.map((c,i)=>{const lv=p?c[1]:c[2];if(!lv||(p&&c[3]&&g!==null&&g<c[3]))return'';
    return `<label class="ck"><input type="checkbox" data-i="${i}"${S2.has(i)?' checked':''}>${c[0]}</label>`}).join('');
  $('#cOut').innerHTML='';cP();
}
function evalC(){
  const p=$('#isP').checked,sel=[...S2].filter(i=>(p?C[i][1]:C[i][2])>0);
  if(!sel.length){$('#cOut').innerHTML='<p class="hint">حداقل یک علامت را انتخاب کنید.</p>';return}
  const L=i=>p?C[i][1]:C[i][2];
  let mx=Math.max(...sel.map(L)),extra=[];
  const has=i=>sel.includes(i);
  if(p&&has(1)&&has(2)){mx=3;extra.push('خونریزی همراه درد در بارداری می‌تواند نشانه سقط، بارداری خارج رحمی یا جداشدگی جفت باشد.')}
  if(has(3)&&has(10)){mx=3;extra.push('تب همراه سوزش ادرار یا درد پهلو، احتمال عفونت کلیه را مطرح می‌کند.')}
  if(p&&has(6)){extra.push('اگر فشار خون دارید اندازه بگیرید. فشار ۱۴۰/۹۰ یا بالاتر همراه این علائم نشانه پره‌اکلامپسی است.')}
  symExtra(sel,p,has).forEach(x=>{if(x[0]>mx)mx=x[0];extra.push(x[1])});
  const amb=sel.filter(i=>L(i)===2).length;
  if(mx<3&&amb>=3){extra.push('چند علامت هم‌زمان دارید؛ بهتر است همان روز یا فردا ویزیت شوید.')}
  const M={3:['فوری: همین حالا به اورژانس یا مرکز زایمان مراجعه کنید یا با ۱۱۵ تماس بگیرید.','lv3'],2:['نیاز به ویزیت: ظرف ۲۴ تا ۴۸ ساعت به پزشک یا ماما مراجعه کنید.','lv2'],1:['علائم شما معمولاً طبیعی است و نیاز به مراجعه فوری ندارد. مراقبت‌های دوره‌ای را ادامه دهید.','lv1']};
  const m=M[mx];
  $('#cOut').innerHTML=`<div class="lv ${m[1]}">${m[0]}</div>`+extra.map(e=>`<p class="hint">${e}</p>`).join('')+
   '<div class="card">'+sel.sort((a,b)=>L(b)-L(a)).map(i=>`<div class="ck ${L(i)===3?'r':L(i)===2?'a':''}">${L(i)===3?'فوری':L(i)===2?'نیاز به ویزیت':'طبیعی'}: ${C[i][0]}</div>`).join('')+'</div><p class="hint">این ارزیابی راهنما است و جایگزین معاینه نیست. اگر نگران هستید، حتی با علائم خفیف هم مراجعه کنید.</p>';
}
$('#cList').onchange=e=>{const i=+e.target.dataset.i;e.target.checked?S2.add(i):S2.delete(i)};
$('#cGo').onclick=evalC;$('#isP').onchange=chk;
$('#addLog').onclick=()=>{const v=$('#lmp1').value;if(!v)return;const L=logArr();if(!L.includes(v))L.push(v);L.sort();sv('log',JSON.stringify(L.slice(-12)));period()};
$('#logList').onclick=e=>{const d=e.target.dataset.d;if(d){sv('log',JSON.stringify(logArr().filter(x=>x!==d)));period()}};

/* ---- gestational diabetes (GDM) ---- */
const GSUB=[['ov','📊 خلاصه'],['gl','🩸 دفتر قند'],['meal','🍽️ برنامه غذایی'],['risk','🎯 خطر من'],['dx','🧪 تفسیر آزمایش'],['act','🏃 ورزش و دارو'],['fet','👶 جنین و زایمان'],['warn','⚠️ هشدارها'],['pp','🔄 بعد از زایمان'],['faq','❓ پرسش‌ها']];
$('#gsub').innerHTML=GSUB.map(s=>`<button role="tab" data-g="${s[0]}">${s[1]}</button>`).join('');
function gsub(id){if(!GSUB.some(s=>s[0]===id))id='ov';
  document.querySelectorAll('.gp').forEach(p=>p.classList.toggle('on',p.id==='g-'+id));
  document.querySelectorAll('#gsub button').forEach(b=>{b.classList.toggle('on',b.dataset.g===id);b.setAttribute('aria-selected',b.dataset.g===id)});
  sv('gsub',id);gdm()}
$('#gsub').onclick=e=>{const b=e.target.closest('button');if(b)gsub(b.dataset.g)};

const GL={ok:['p-ok','در هدف'],hi:['p-hi','بالاتر از هدف'],vh:['p-vh','خیلی بالا'],lo:['p-lo','پایین']};
const GS=['ناشتا','بعد صبحانه','بعد ناهار','بعد شام','تصادفی','قبل ناهار','قبل شام'];
const isPre=s=>s===0||s===5||s===6;
const isPost=s=>s===1||s===2||s===3;
const glog=()=>{try{const a=JSON.parse(ld('gl')||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
const gst=(s,m,v)=>v<70?'lo':s===4?(v>=200?'vh':'ok'):isPre(s)?(v<95?'ok':v>=126?'vh':'hi'):(v<(m===2?120:140)?'ok':v>=200?'vh':'hi');
const gtype=()=>ld('gTy')||'none';
const HYPO='قانون ۱۵: ۱۵ گرم قند سریع (۳ تا ۴ حبه قند، یا نصف لیوان آب‌میوه، یا یک قاشق غذاخوری عسل) بخورید، ۱۵ دقیقه صبر کنید و دوباره اندازه بگیرید. اگر هنوز زیر ۷۰ است تکرار کنید. بعد از بهبود یک میان‌وعده با پروتئین و نان بخورید.';
const ring=(p,c)=>{const r=34,C=2*Math.PI*r;return `<svg width="86" height="86" viewBox="0 0 86 86" role="img" aria-label="${fa(p)} درصد در هدف"><circle cx="43" cy="43" r="${r}" fill="none" stroke="var(--line)" stroke-width="9"/><circle cx="43" cy="43" r="${r}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(C*p/100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 43 43)"/><text x="43" y="49" text-anchor="middle" font-size="17" font-weight="800" fill="var(--ink)">${fa(p)}٪</text></svg>`};

function gstats(days){const t=today(),L=glog().filter(r=>{const a=dd(P(r[0]),t);return a>=0&&a<days});
  const o={n:L.length,tot:0,ok:0,lo:0,vh:0,k:0,sl:[0,0,0,0,0,0,0],days:new Set(L.map(r=>r[0])).size,fv:[]};
  L.forEach(r=>{const c=gst(r[1],r[2],r[3]);if(c==='lo')o.lo++;if(c==='vh')o.vh++;if(r[4])o.k++;
    if(r[1]!==4){o.tot++;if(c==='ok')o.ok++;else if(o.sl[r[1]]!==undefined)o.sl[r[1]]++}if(r[1]===0)o.fv.push(r[3])});
  o.pct=o.tot?Math.round(o.ok/o.tot*100):null;
  o.af=o.fv.length?Math.round(o.fv.reduce((a,b)=>a+b)/o.fv.length):null;return o}

function gadv(s,m,v,k){const c=gst(s,m,v);
  if(c==='lo')return['lv3',`قند پایین است (${fa(v)}). ${HYPO} اگر گیج یا بی‌حال شدید، نمی‌توانید بخورید یا بهتر نشدید، با ۱۱۵ تماس بگیرید. دلیل آن را به پزشک بگویید (دوز دارو، ناشتا ماندن طولانی، ورزش زیاد).`];
  if(c==='vh')return['lv3',`قند خیلی بالا است (${fa(v)}). همان روز با پزشک یا ماما تماس بگیرید. اگر تهوع، استفراغ، تشنگی شدید، نفس با بوی میوه یا تنفس عمیق و تند دارید فوراً به اورژانس بروید.`];
  if(k)return['lv2','کتون مثبت است. کم‌خوری یا فاصله طولانی بین وعده‌ها از علل رایج است ولی همان روز به پزشک خبر بدهید. میان‌وعده شبانه را حذف نکنید و غذا را بدون مشورت کم نکنید.'];
  if(c==='hi'){const tip=s===0?'شام سبک‌تر و کم‌کربوهیدرات، یک میان‌وعده شبانه با پروتئین (ماست ساده، تخم‌مرغ یا مشتی آجیل خام) و ۱۰ تا ۱۵ دقیقه پیاده‌روی بعد از شام کمک می‌کند. ناشتای بالا اغلب به دارو نیاز پیدا می‌کند؛ اگر چند روز تکرار شد به پزشک بگویید.':s===5?'هدف قند قبل از ناهار زیر ۹۵ است. کربوهیدرات صبحانه و میان‌وعده صبح را کمی کمتر کنید و قبل از ناهار ۱۰ دقیقه پیاده‌روی سبک داشته باشید.':s===6?'هدف قند قبل از شام زیر ۹۵ است. مقدار کربوهیدرات ناهار و میان‌وعده عصر را سبک‌تر کنید و بین وعده‌ها تحرک سبک داشته باشید.':s===1?'صبحانه را کم‌کربوهیدرات‌تر کنید (حدود ۱۵ تا ۳۰ گرم)، نان سبوس‌دار را با پروتئین بخورید و میوه، آبمیوه، مربا و خرما را از صبحانه حذف کنید. صبح مقاومت به انسولین بیشتر است.':s===4?'علت را بررسی کنید و اگر تکرار شد به پزشک بگویید.':'حجم برنج، نان یا ماکارونی وعده را کم کنید، ابتدا سبزی و پروتئین بخورید و ۱۰ تا ۱۵ دقیقه بعد از غذا راه بروید.';
    return['lv2',`بالاتر از هدف است (${fa(v)}). ${tip}${isPost(s)?' مطمئن شوید زمان را از اولین لقمه حساب کرده‌اید.':''}`]}
  return['lv1','در هدف است. همین روند را ادامه دهید.']}

function gadvise(o){const ty=gtype(),A=[],med=ty==='gdm2'||ty==='pre';
  if(!o.n)return[['lv1','هنوز قندی در ۷ روز اخیر ثبت نشده. معمولاً ۴ بار در روز اندازه‌گیری می‌شود: ناشتا و بعد از هر وعده اصلی.']];
  if(o.vh)A.push(['lv3',`${fa(o.vh)} قند خیلی بالا ثبت شده (ناشتا ۱۲۶ یا بیشتر، یا ۲۰۰ و بالاتر). همان روز به پزشک یا ماما خبر بدهید. اگر با تهوع، استفراغ، تشنگی شدید یا نفس بوی میوه‌ای همراه بود فوراً به اورژانس بروید.`]);
  if(o.lo)A.push(['lv3',`${fa(o.lo)} بار قند زیر ۷۰ ثبت شده. ${HYPO} دلیلش را به پزشک بگویید${med?' (ممکن است دوز دارو نیاز به تغییر داشته باشد)':''}.`]);
  if(o.k)A.push(['lv2','کتون ادرار مثبت ثبت شده. کم‌خوری یا فاصله طولانی بین وعده‌ها از علل رایج است ولی همان روز به پزشک بگویید. میان‌وعده شبانه را حذف نکنید.']);
  if(o.sl[0]>=2)A.push(['lv2',`ناشتا ${fa(o.sl[0])} بار خارج از هدف بوده. شام سبک‌تر، میان‌وعده شبانه پروتئین‌دار و پیاده‌روی بعد از شام را امتحان کنید. ناشتای بالا اغلب نیاز به انسولین یا دارو پیدا می‌کند و دلیل بر کوتاهی شما نیست.`]);
  if(o.sl[1]>=2)A.push(['lv2',`بعد از صبحانه ${fa(o.sl[1])} بار بالا بوده. کربوهیدرات صبحانه را کم کنید و میوه، شیرینی و آبمیوه را از آن حذف کنید.`]);
  if(o.sl[2]>=2)A.push(['lv2',`بعد از ناهار ${fa(o.sl[2])} بار بالا بوده. مقدار برنج یا نان را کم کنید، سبزی و پروتئین را اول بخورید و بعد از ناهار راه بروید.`]);
  if(o.sl[5]>=2)A.push(['lv2',`قبل از ناهار ${fa(o.sl[5])} بار بالاتر از هدف (زیر ۹۵) بوده. کربوهیدرات صبحانه و میان‌وعده صبح را کمتر کنید و به پزشک بگویید.`]);
  if(o.sl[6]>=2)A.push(['lv2',`قبل از شام ${fa(o.sl[6])} بار بالاتر از هدف (زیر ۹۵) بوده. ناهار و میان‌وعده عصر را سبک‌تر کنید و به پزشک بگویید.`]);
  if(o.sl[3]>=2)A.push(['lv2',`بعد از شام ${fa(o.sl[3])} بار بالا بوده. شام را سبک‌تر و زودتر بخورید و ۱۰ تا ۱۵ دقیقه راه بروید.`]);
  if(o.tot>=8&&o.pct<70)A.push(['lv2',med?`حدود ${fa(100-o.pct)}٪ اندازه‌گیری‌ها خارج از هدف است. دفتر را به ویزیت ببرید؛ دوز دارو را فقط پزشک تغییر می‌دهد.`:`حدود ${fa(100-o.pct)}٪ اندازه‌گیری‌ها خارج از هدف است. وقتی بعد از ۱ تا ۲ هفته رژیم و ورزش حدود یک‌سوم یا بیشتر عددها بالا بماند، معمولاً دارو (انسولین یا متفورمین) پیشنهاد می‌شود. این شکست شما نیست؛ هورمون‌های جفت مقاومت به انسولین ایجاد می‌کنند. دفتر را به ویزیت ببرید.`]);
  if(o.pct!==null&&o.pct>=80&&!o.vh&&!o.lo&&!o.k)A.push(['lv1','عالی است. بیشتر قندهای شما در هدف است؛ ثبت منظم و ویزیت‌ها را ادامه دهید.']);
  if(o.days&&o.n/o.days<3)A.push(['lv1','میانگین اندازه‌گیری شما کمتر از ۳ بار در روز است. برای تصویر دقیق، ناشتا و بعد از هر وعده اصلی را بسنجید.']);
  return A}

function ghero(){const ty=gtype(),v=ld('lmpE'),w=v?dd(P(v),today())/7:null,N={none:'دیابت بارداری',gdm1:'دیابت بارداری | رژیم و ورزش',gdm2:'دیابت بارداری | درمان دارویی',pre:'دیابت قبل از بارداری'};
  let s='راهنمای کامل، ابزارهای هوشمند و دفتر قند. بر پایه منابع مامایی ویلیامز و راهنماهای ACOG و ADA.';
  if(w!==null&&w>=0&&w<=42){const wf=Math.floor(w);s=`هفته ${fa(wf)} بارداری. `+(ty==='none'?(wf<24?`تا بازه غربالگری (هفته ۲۴ تا ۲۸) حدود ${fa(24-wf)} هفته مانده است. اگر عامل خطر دارید آزمایش زودتر لازم است.`:wf<=28?'الان در بازه غربالگری دیابت بارداری (هفته ۲۴ تا ۲۸) هستید.':'اگر هنوز آزمایش قند ندادید همین حالا انجام دهید.'):'قند را ۴ بار در روز ثبت کنید و دفتر را به ویزیت ببرید.')}
  $('#gHero').innerHTML=`<div class="gh"><div class="ic">🍬</div><div><b>${N[ty]}</b><p>${s}</p></div></div>`}

function gdash(){const o=gstats(7),c=o.pct===null?'var(--mute)':o.pct>=80?'var(--ok)':o.pct>=60?'var(--chk)':'var(--bad)',td=iso(today()),T=glog().filter(r=>r[0]===td);
  let h=`<div class="card gcard">${ring(o.pct||0,c)}<div><b>۷ روز اخیر</b><div class="hint">${o.n?`${fa(o.n)} اندازه‌گیری در ${fa(o.days)} روز`+(o.af!==null?` | میانگین ناشتا ${fa(o.af)}`:''):'هنوز ثبتی ندارید'}</div><div>${[0,1,5,2,6,3].map(i=>`<span class="pill ${T.some(r=>r[1]===i)?'p-ok':'p-no'}">${GS[i]}</span>`).join('')}</div><div class="hint">امروز</div></div></div>`;
  gadvise(o).forEach(a=>h+=`<div class="lv ${a[0]}">${a[1]}</div>`);
  $('#gDash').innerHTML=h}

function gchart(){const o=$('#glChart'),t=today(),W=14,pts=glog().filter(r=>{const a=dd(P(r[0]),t);return a>=0&&a<W});
  if(pts.length<2){o.innerHTML='';return}
  const X=a=>36+(W-1-a)*(268/(W-1)),Y=v=>170-(Math.min(240,Math.max(40,v))-40)/200*155,col={ok:'var(--ok)',hi:'var(--chk)',vh:'var(--bad)',lo:'var(--bad)'};
  let g=`<svg viewBox="0 0 320 200" width="100%" style="direction:ltr" role="img" aria-label="نمودار قند ۱۴ روز اخیر"><rect x="36" y="${Y(95)}" width="268" height="${Y(70)-Y(95)}" fill="var(--okb)" opacity=".7"/>`;
  [[120,'۱۲۰'],[140,'۱۴۰']].forEach(l=>g+=`<line x1="36" x2="304" y1="${Y(l[0])}" y2="${Y(l[0])}" stroke="var(--mute)" stroke-dasharray="3 3" stroke-width=".7"/>`);
  [[70,'۷۰'],[95,'۹۵'],[120,'۱۲۰'],[140,'۱۴۰'],[200,'۲۰۰']].forEach(l=>g+=`<text x="32" y="${Y(l[0])+3}" font-size="9" text-anchor="end" fill="var(--mute)">${l[1]}</text>`);
  g+=`<line x1="36" x2="304" y1="170" y2="170" stroke="var(--line)"/>`;
  [13,7,0].forEach(a=>g+=`<text x="${X(a)}" y="188" font-size="9" text-anchor="middle" fill="var(--mute)">${fs(add(t,-a))}</text>`);
  const off={0:-6,1:-4,5:-2,2:0,6:2,3:4,4:6};
  pts.forEach(r=>{const a=dd(P(r[0]),t),x=X(a)+(off[r[1]]||0),y=Y(r[3]),c=col[gst(r[1],r[2],r[3])];
    g+=r[1]===0?`<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`:(r[1]===5||r[1]===6)?`<polygon points="${x},${y-4.5} ${x+4.5},${y} ${x},${y+4.5} ${x-4.5},${y}" fill="${c}"/>`:r[1]===4?`<circle cx="${x}" cy="${y}" r="3.5" fill="none" stroke="${c}" stroke-width="2"/>`:`<rect x="${x-3.5}" y="${y-3.5}" width="7" height="7" rx="1.5" fill="${c}"/>`});
  o.innerHTML='<h2>روند ۱۴ روز اخیر</h2><div class="card">'+g+'</svg><p class="hint">دایره پر: ناشتا. لوزی: قبل ناهار/شام. مربع: بعد از غذا. دایره توخالی: تصادفی. ناحیه سبز: محدوده هدف ناشتا و قبل غذا (۷۰ تا ۹۵). خط‌چین‌ها: ۱۲۰ و ۱۴۰.</p></div>'}

function gtbl(){const L=glog(),days=[...new Set(L.map(r=>r[0]))].sort().reverse().slice(0,7),o=$('#glTbl');
  o.innerHTML=days.length?'<h2>آخرین ثبت‌ها</h2>'+days.map(d=>`<div class="gday"><b>${fs(P(d))}</b><div>`+L.filter(r=>r[0]===d).map(r=>{const m=GL[gst(r[1],r[2],r[3])];return `<span class="pill ${m[0]}" title="${m[1]}">${GS[r[1]]}${r[1]>0&&r[1]<4?` (${fa(r[2])} ساعت)`:''}: ${fa(r[3])}${r[4]?' | کتون':''}<button data-del="${r[6]}" aria-label="حذف">×</button></span>`+(r[5]?`<span class="hint"> ${esc(r[5])}</span>`:'')}).join('')+'</div></div>').join(''):'<p class="hint">هنوز ثبتی ندارید.</p>'}
$('#glTbl').onclick=e=>{const t=e.target.dataset.del;if(t){sv('gl',JSON.stringify(glog().filter(r=>String(r[6])!==t)));gdm()}};
$('#gls').onchange=()=>{const s=+$('#gls').value;$('#glmw').style.visibility=s>0&&s<4?'visible':'hidden'};
$('#glAdd').onclick=()=>{const s=+$('#gls').value,m=s>0&&s<4?+$('#glm').value:0,v=+$('#glv').value,d=$('#gld').value||iso(today()),k=$('#glk').checked,o=$('#glRes');
  if(!(v>=20&&v<=600)){o.innerHTML='<p class="err">عدد قند معتبر نیست (۲۰ تا ۶۰۰).</p>';return}
  if(P(d)>today()){o.innerHTML='<p class="err">تاریخ نباید در آینده باشد.</p>';return}
  const L=glog();L.push([d,s,m,v,k?1:0,$('#gln').value.slice(0,60),Date.now()]);
  L.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[6]-b[6]);sv('gl',JSON.stringify(L.slice(-300)));
  const a=gadv(s,m,v,k);o.innerHTML=`<div class="lv ${a[0]}">${a[1]}</div>`;
  $('#glv').value='';$('#gln').value='';$('#glk').checked=false;gdm()};
$('#glX').onclick=()=>{const L=glog(),r=['تاریخ,زمان,فاصله بعد غذا,قند,کتون,یادداشت'].concat(L.map(x=>[x[0],GS[x[1]],x[2]?x[2]+' ساعت':'',x[3],x[4]?'مثبت':'',String(x[5]||'').replace(/[,\r\n"]/g,' ').replace(/^[=+\-@]/,"'$&")].join(',')));dl('glucose-log.csv','﻿'+r.join('\r\n'),'text/csv')};

/* risk */
const RF=[['سن ۳۵ سال یا بیشتر',1],['نمایه توده بدنی قبل از بارداری ۲۵ یا بیشتر',1],['نمایه توده بدنی ۳۰ یا بیشتر',2],['دیابت بارداری در بارداری قبلی',3],['نوزاد با وزن ۴ کیلوگرم یا بیشتر در بارداری قبلی',2],['پیش‌دیابت یا قند ناشتا یا HbA1c مرزی قبل از بارداری',3],['پدر، مادر، خواهر یا برادر مبتلا به دیابت',1],['سندرم تخمدان پلی‌کیستیک (PCOS)',1],['فشار خون یا چربی خون بالا',1],['سابقه مرده‌زایی بی‌علت یا نوزاد ناهنجار',1],['قند در ادرار در ویزیت‌های بارداری',2],['بارداری دوقلو یا چندقلو',1],['مصرف طولانی کورتون',1],['وزن‌گیری سریع در ماه‌های اول بارداری',1]];
$('#gRk').innerHTML=RF.map((x,i)=>`<label class="ck"><input type="checkbox" data-r="${i}">${x[0]}</label>`).join('');
$('#gRkG').onclick=()=>{const s=[...document.querySelectorAll('#gRk input:checked')].map(i=>RF[+i.dataset.r]),sc=s.reduce((a,x)=>a+x[1],0),mj=s.some(x=>x[1]>=3);let lv,t,x;
  if(mj||sc>=4){lv=3;t='خطر بالا';x='در اولین ویزیت (یا همین حالا) قند ناشتا و HbA1c بدهید تا دیابت قبل از بارداری یا دیابت بارداری زودرس رد شود. اگر طبیعی بود، تست ۷۵ گرمی را در هفته ۲۴ تا ۲۸ انجام دهید و اگر پزشک صلاح دید زودتر تکرار کنید. از همین حالا تغذیه و فعالیت را مرتب کنید.'}
  else if(sc>=2){lv=2;t='خطر متوسط';x='غربالگری استاندارد در هفته ۲۴ تا ۲۸ لازم است. پزشک ممکن است قند ناشتا را زودتر هم بخواهد.'}
  else{lv=1;t='خطر عادی';x='عامل خطر مهمی انتخاب نکردید، ولی همه بارداران باید بین هفته ۲۴ تا ۲۸ غربالگری شوند چون بسیاری از موارد بدون عامل خطر رخ می‌دهد.'}
  $('#gRkO').innerHTML=`<div class="lv lv${lv}">${t}</div><p class="hint">${x}</p><p class="hint">برای کم کردن خطر: رسیدن به وزن مناسب قبل از بارداری، فعالیت منظم، تغذیه کم‌قند و پرفیبر و وزن‌گیری در محدوده توصیه‌شده. این ارزیابی تشخیص نیست.</p>`};

/* diagnosis */
const DX={ogtt75:{f:[['قند ناشتا',92],['قند ۱ ساعت بعد از ۷۵ گرم گلوکز',180],['قند ۲ ساعت بعد',153]],need:1},ogtt100:{f:[['قند ناشتا',95],['قند ۱ ساعت',180],['قند ۲ ساعت',155],['قند ۳ ساعت',140]],need:2}};
function dxRender(){const k=$('#dxT').value;let h='';
  if(k==='gct50')h='<label for="dxf0">قند ۱ ساعت بعد از ۵۰ گرم گلوکز (ناشتایی لازم نیست)</label><input type="number" id="dxf0" min="20" max="600"><label for="dxcut">حد آزمایشگاه شما</label><select id="dxcut"><option>130</option><option selected>135</option><option>140</option></select>';
  else if(k==='early')h='<label for="dxf0">قند ناشتا</label><input type="number" id="dxf0" min="20" max="600"><label for="dxf1">HbA1c (درصد)</label><input type="number" id="dxf1" min="3" max="15" step="0.1"><label for="dxf2">قند تصادفی (اختیاری)</label><input type="number" id="dxf2" min="20" max="600">';
  else h=DX[k].f.map((x,i)=>`<label for="dxf${i}">${x[0]} (حد: ${fa(x[1])})</label><input type="number" id="dxf${i}" min="20" max="600">`).join('');
  $('#dxF').innerHTML=h;$('#dxO').innerHTML=''}
$('#dxT').onchange=dxRender;dxRender();
$('#dxG').onclick=()=>{const k=$('#dxT').value,V=[0,1,2,3].map(i=>{const e=$('#dxf'+i);return e?+e.value:0}),o=$('#dxO');let lv=1,t,x;
  if(k==='gct50'){const c=+$('#dxcut').value,v=V[0];if(!v){o.innerHTML='<p class="hint">عدد را وارد کنید.</p>';return}
    if(v>=200){lv=3;t='عدد بسیار بالا';x='این عدد می‌تواند نشانه دیابت باشد. همان روز با پزشک تماس بگیرید.'}
    else if(v>=c){lv=2;t='غربالگری مثبت';x='این به‌تنهایی تشخیص نیست. باید تست ۱۰۰ گرمی ناشتا انجام شود (یا طبق نظر پزشک، تست ۷۵ گرمی).'}
    else{t='غربالگری طبیعی';x='نیاز به تست ۱۰۰ گرمی ندارید. اگر علائم یا عامل خطر دارید پزشک ممکن است تکرار کند.'}}
  else if(k==='early'){const f=V[0],a=V[1],r=V[2];if(!f&&!a&&!r){o.innerHTML='<p class="hint">حداقل یک عدد وارد کنید.</p>';return}
    if(f>=126||a>=6.5){lv=3;t='در محدوده دیابت آشکار (قبل از بارداری)';x='با آزمایش تکراری تأیید می‌شود. زودتر به پزشک یا متخصص غدد مراجعه کنید؛ پایش جنین، چشم و کلیه و انسولین ممکن است لازم باشد.'}
    else if(r>=200){lv=3;t='قند تصادفی بسیار بالا';x='با علائم تشنگی و تکرر ادرار، دیابت آشکار مطرح است؛ در غیر این صورت آزمایش تکراری لازم است. همان روز به پزشک بگویید.'}
    else if(f>=92){lv=2;t='دیابت بارداری (ناشتا ۹۲ تا ۱۲۵)';x='طبق معیار IADPSG همین عدد برای تشخیص دیابت بارداری کافی است. تغذیه، قندسنجی و ویزیت را شروع کنید.'}
    else if(a>=5.7){lv=2;t='HbA1c در محدوده پیش‌دیابت';x='خطر دیابت بارداری بالا است. تست ۷۵ گرمی را زودتر و در هفته ۲۴ تا ۲۸ دوباره انجام دهید.'}
    else{t='طبیعی';x='بارداری تازه شروع شده؛ تست ۷۵ گرمی را در هفته ۲۴ تا ۲۸ تکرار کنید.'}}
  else{const d=DX[k];if(!V.slice(0,d.f.length).some(v=>v)){o.innerHTML='<p class="hint">اعداد را وارد کنید.</p>';return}
    const ab=d.f.map((x,i)=>V[i]&&V[i]>=x[1]?x[0]:null).filter(Boolean);
    if(k==='ogtt75'&&(V[0]>=126||V[2]>=200)){lv=3;t='احتمال دیابت آشکار';x='ناشتای ۱۲۶ یا بیشتر یا قند ۲ ساعته ۲۰۰ یا بیشتر در محدوده دیابت است. به پزشک اطلاع دهید.'}
    else if(ab.length>=d.need){lv=2;t='دیابت بارداری';x=`مقدار غیرطبیعی: ${ab.join('، ')}. ${k==='ogtt75'?'یک عدد غیرطبیعی کافی است.':'دو عدد یا بیشتر غیرطبیعی است.'} مرحله بعد: آموزش قندسنجی، برنامه غذایی و ویزیت.`}
    else if(ab.length){lv=2;t='یک عدد مرزی';x='طبق معیار دومرحله‌ای یک عدد غیرطبیعی تشخیص قطعی نیست. معمولاً با رعایت رژیم و تکرار آزمایش حدود ۳ تا ۴ هفته بعد پیگیری می‌شود؛ نظر پزشک را بگیرید.'}
    else{t='طبیعی';x='همه اعداد زیر حد تشخیصی هستند. اگر علائم یا عامل خطر دارید، پزشک ممکن است تکرار آزمایش را در سه‌ماهه سوم بخواهد.'}}
  o.innerHTML=`<div class="lv lv${lv}">${t}</div><p class="hint">${x} این تفسیر راهنما است و تشخیص نهایی با پزشک است.</p>`};

/* meal planner + counter */
const GMN=['صبحانه','میان‌وعده صبح','ناهار','میان‌وعده عصر','شام','میان‌وعده شب'],GMP=[.12,.10,.27,.10,.27,.14];
let GM=null,GT=[],GMi=0;
const GF=[['نان سنگک یا جو','۳۰ گرم، یک کف‌دست کوچک',15],['نان بربری','۳۰ گرم',15],['نان لواش','یک تکه کف‌دست',15],['برنج پخته','۱/۳ پیمانه',15],['ماکارونی پخته','۱/۳ پیمانه',15],['سیب‌زمینی آب‌پز','نصف متوسط',15],['عدس یا لوبیا یا نخود پخته','نصف پیمانه',20],['جو دوسر پخته','نصف پیمانه',15],['شیر','۱ لیوان',12],['ماست ساده','۱ پیمانه',12],['سیب یا پرتقال یا هلو','۱ عدد کوچک تا متوسط',15],['گلابی یا موز','نصف عدد',13],['هندوانه','۱ پیمانه',11],['خرمای مضافتی','۱ عدد',10],['کشمش','۱ قاشق غذاخوری',8],['آجیل خام','۳۰ گرم',5],['سالاد خیار و گوجه','۱ پیمانه',5],['خورشت بدون برنج','۱ ملاقه',6],['تخم‌مرغ، گوشت، مرغ، ماهی، پنیر','یک سهم',0],['شکر','۱ قاشق چای‌خوری',4,1],['آبمیوه طبیعی','۱ لیوان',26,1],['نوشابه','۱ قوطی',35,1],['شیرینی یا حلوا','یک تکه کوچک',25,1]];
$('#gFb').innerHTML=GF.map((f,i)=>`<button class="${f[3]?'bd':''}" data-i="${i}">${f[0]}<small>${f[1]} | ${fa(f[2])} گرم</small></button>`).join('');
$('#gmi').innerHTML=GMN.map((n,i)=>`<option value="${i}">${n}</option>`).join('');
$('#gmi').onchange=()=>{GMi=+$('#gmi').value;GT=[];gcount()};
$('#gFb').onclick=e=>{const b=e.target.closest('button');if(b){GT.push(+b.dataset.i);gcount()}};
$('#gCntO').onclick=e=>{const r=e.target.dataset.r;if(r==='all'){GT=[];gcount()}else if(r!==undefined){GT.splice(+r,1);gcount()}};
function gcount(){const T=GM||[20,15,45,15,45,25],tg=T[GMi],tot=GT.reduce((a,i)=>a+GF[i][2],0),c=tot<=tg?'lv1':tot<=tg+10?'lv2':'lv3';
  [...$('#gmi').options].forEach((o,i)=>o.textContent=`${GMN[i]} (هدف ${fa(T[i])} گرم)`);
  $('#gCntO').innerHTML=GT.length?`<div>${GT.map((i,j)=>`<span class="chip">${GF[i][0]} <button data-r="${j}" aria-label="حذف">×</button></span>`).join('')}</div><div class="bar"><i style="width:${Math.min(100,tot/Math.max(1,tg)*100)}%"></i></div><div class="lv ${c}">${fa(tot)} گرم از هدف ${fa(tg)} گرم. ${c==='lv1'?'در محدوده هدف است.':c==='lv2'?'کمی بیشتر است؛ یک قلم کربوهیدرات را کم کنید.':'بیشتر از هدف است؛ مقدار را کم یا بین دو وعده تقسیم کنید.'}</div><button class="btn g" data-r="all">پاک کردن</button>`:'<p class="hint">هنوز چیزی انتخاب نشده.</p>'}
function gmeal(){['gmh','gmw','gmc'].forEach(i=>sv(i,$('#'+i).value));
  const h=+$('#gmh').value/100,w0=+$('#gmw').value,wc=+$('#gmc').value,o=$('#gMeal');
  if(!h||!w0){o.innerHTML='<p class="hint">قد و وزن قبل از بارداری را وارد کنید تا برنامه شخصی شود. اگر در بخش وزن‌گیری وارد کرده‌اید خودکار پر می‌شود.</p>';GM=null;gcount();return}
  if(h<1.2||h>2.1||w0<30||w0>200){o.innerHTML='<p class="err">قد یا وزن معتبر نیست.</p>';GM=null;gcount();return}
  const b=w0/(h*h),i=b<18.5?0:b<25?1:b<30?2:3,F=[[35,40],[30,35],[25,30],[22,25]][i],w=wc>=30?wc:w0;
  const k1=Math.max(1600,Math.round(w*F[0]/50)*50),k2=Math.max(k1+100,Math.round(w*F[1]/50)*50),km=(k1+k2)/2;
  const mid=Math.max(175,Math.round(km*.40/4/5)*5),lo=Math.max(175,Math.round(km*.35/4/5)*5),hi=Math.max(mid,Math.round(km*.45/4/5)*5),pr=Math.max(71,Math.round(w*1.1));
  GM=GMP.map(p=>Math.round(mid*p/5)*5);
  let h2=`<div class="res"><div class="hint">انرژی روزانه تقریبی</div><div class="big">${fa(k1)} تا ${fa(k2)} کیلوکالری</div><div class="hint">کربوهیدرات: حدود ${fa(mid)} گرم (بازه ${fa(lo)} تا ${fa(hi)}، حداقل ۱۷۵) | پروتئین: حداقل ${fa(pr)} گرم | فیبر: ۲۸ گرم</div></div>`;
  h2+='<table><tr><th>وعده</th><th>کربوهیدرات (گرم)</th><th>واحد ۱۵ گرمی</th></tr>'+GMN.map((n,j)=>`<tr><td>${n}</td><td>${fa(GM[j])}</td><td>${fa(Math.round(GM[j]/7.5)/2)}</td></tr>`).join('')+'</table>';
  h2+='<p class="hint">صبحانه بیشتر از ۳۰ گرم نباشد، چون صبح مقاومت به انسولین بیشتر است. میان‌وعده شب را با پروتئین همراه کنید تا ناشتای فردا و کتون بهتر شود. این برنامه رژیم لاغری نیست و کمتر از ۱۶۰۰ کیلوکالری توصیه نمی‌شود. در سه‌ماهه اول معمولاً به کالری اضافه نیاز نیست.</p>';
  if(i===0||i===3)h2+='<div class="lv lv2">در این گروه وزنی، دیدن متخصص تغذیه کمک می‌کند برنامه دقیق‌تر شود.</div>';
  o.innerHTML=h2;gcount()}
['gmh','gmw','gmc'].forEach(i=>{$('#'+i).value=ld(i)||(i==='gmh'?ld('wh'):i==='gmw'?ld('ww0'):'')||'';$('#'+i).oninput=gmeal});
list('#gFd1',[['کربوهیدرات‌های کندجذب','نان سنگک و جو، جو دوسر، برنج به مقدار کم (ترجیحاً پخته و سردشده)، حبوبات (عدس، لوبیا، نخود، ماش) به مقدار کنترل‌شده.'],['پروتئین','تخم‌مرغ، مرغ و ماهی کاملاً پخته، گوشت کم‌چرب، ماست و پنیر پاستوریزه.'],['سبزیجات','نصف بشقاب هر وعده: خیار، کاهو، کلم، کدو، بادمجان، اسفناج، سبزی خوردن (خوب شسته‌شده).'],['چربی‌های خوب','آجیل خام (یک مشت کوچک)، روغن زیتون، آووکادو.'],['میوه','سیب، گلابی، پرتقال، هلو، توت. یک واحد (۱۵ گرم) در هر نوبت، ترجیحاً همراه پروتئین و نه در صبحانه.']],'ok');
list('#gFd2',[['برنج سفید و پلو','حدود ۱/۳ پیمانه در هر وعده. کته و پلوی پرحجم قند را سریع بالا می‌برد.'],['نان‌های سفید','لواش، بربری و باگت نسبت به نان سبوس‌دار قند را سریع‌تر بالا می‌برند.'],['سیب‌زمینی و ماکارونی','مقدار کم و همراه سبزی و پروتئین.'],['خرما، کشمش و انجیر خشک','فقط مقدار کم و جایگزین یک واحد کربوهیدرات؛ خرما برای افت قند خوب است نه به‌عنوان خوراکی روزانه.'],['موز رسیده، انگور، هندوانه','مقدار کم و جدا از صبحانه.'],['غلات صبحانه و ذرت','مقدار را کنترل کنید و برچسب کربوهیدرات را بخوانید.']],'chk');
list('#gFd3',[['شربت، نوشابه و آبمیوه','حتی آبمیوه طبیعی قند را به‌سرعت بالا می‌برد.'],['شکر، عسل، مربا، قند','به‌جز برای درمان افت قند.'],['شیرینی، حلوا، زولبیا، بامیه، کیک، بستنی','قند و چربی زیاد.'],['چای و شربت شیرین','چای را کم‌رنگ و بدون قند بنوشید.'],['فست‌فود و سرخ‌کردنی‌ها','قند را بالا و وزن‌گیری را زیاد می‌کند.'],['صبحانه شیرین (کره و شیره، حلوا ارده)','صبح مقاومت به انسولین بیشتر است.']],'bad');
list('#gTips',[['ترتیب خوردن','ابتدا سبزی و پروتئین و در پایان کربوهیدرات؛ قند بعد از غذا را کمتر می‌کند.'],['۳ وعده اصلی و ۳ میان‌وعده','بین وعده‌ها بیش از ۳ ساعت فاصله نیندازید. شب‌ها بیش از ۸ تا ۱۰ ساعت ناشتا نمانید.'],['بشقاب سالم','نصف بشقاب سبزی، یک‌چهارم پروتئین، یک‌چهارم کربوهیدرات سبوس‌دار و میوه جداگانه.'],['برچسب غذا','به کربوهیدرات کل نگاه کنید نه فقط قند. «بدون شکر» یعنی بدون کربوهیدرات نیست. شیرین‌کننده‌های بدون کالری در مقدار کم معمولاً مشکلی ندارند؛ با پزشک مشورت کنید.'],['حذف کامل کربوهیدرات ممنوع','رژیم بدون کربوهیدرات باعث کتون می‌شود و برای جنین مناسب نیست.']],'ok');

/* activity + drugs */
list('#gAct',[['چقدر ورزش؟','حدود ۱۵۰ دقیقه در هفته فعالیت متوسط (۳۰ دقیقه، ۵ روز). ۱۰ تا ۱۵ دقیقه پیاده‌روی بعد از هر وعده، به‌ویژه شام، قند بعد غذا را خوب پایین می‌آورد.'],['چه ورزشی؟','پیاده‌روی، شنا، دوچرخه ثابت، یوگای بارداری و تمرین مقاومتی سبک. از ورزش‌های برخوردی، گرمای شدید و خوابیدن طاق‌باز طولانی بعد از هفته ۲۰ پرهیز کنید.'],['چه زمانی ورزش نکنید؟','خونریزی، جفت سر راهی، پارگی کیسه آب، انقباضات زودرس، پره‌اکلامپسی، یا هر منع پزشک. با کتون مثبت یا قند بالای ۲۵۰ ورزش نکنید.'],['اگر انسولین می‌زنید','قبل از ورزش قند را بسنجید. اگر پایین است (مثلاً زیر ۱۰۰) یک میان‌وعده کوچک بخورید و همیشه قند سریع همراه داشته باشید.'],
['انسولین','در بسیاری از راهنماها انتخاب اول است و از جفت عبور نمی‌کند. معمولاً انسولین پایه (NPH یا دتمیر/گلارژین) برای ناشتای بالا و انسولین سریع (رگولار، آسپارت، لیسپرو) برای بعد غذا. دوز با پیشرفت بارداری بالا می‌رود و فقط پزشک آن را تنظیم می‌کند. اعتیادآور نیست و در دیابت بارداری بعد از زایمان معمولاً قطع می‌شود.'],['متفورمین','قرص خوراکی است و گزینه‌ای معقول در بعضی راهنماها، ولی از جفت عبور می‌کند و بخشی از بیماران برای کنترل کافی به انسولین هم نیاز پیدا می‌کنند. عوارض گوارشی شایع است. تصمیم با پزشک است.'],['گلی‌بورید','قرص گروه سولفونیل‌اوره؛ در مطالعات خطر نوزاد درشت و افت قند نوزاد بیشتر از انسولین گزارش شده و معمولاً ترجیح داده نمی‌شود.'],['کورتون برای رسیدن ریه جنین','بتامتازون قند را حدود ۳ تا ۵ روز بالا می‌برد. حتماً با تیم درمان هماهنگ کنید تا دوز دارو موقتاً تنظیم شود.'],['تزریق و نگهداری انسولین','محل تزریق را بچرخانید، سوزن را یک‌بار مصرف کنید و انسولین را طبق برگه دارو نگه دارید (یخچال، نه فریزر).'],['قندسنجی درست','دست‌ها را بشویید و خشک کنید و کنار نوک انگشت بزنید. ناشتا یعنی ۸ ساعت بدون غذا. زمان بعد از غذا از اولین لقمه حساب می‌شود. نوار تاریخ‌گذشته یا خیس نتیجه را خراب می‌کند. دستگاه خانگی چند درصد خطا دارد.'],['پایش مداوم قند (CGM)','برای دیابت نوع ۱ و بعضی موارد مفید است؛ با پزشک مشورت کنید.']],'ok');

/* fetal */
list('#gFet',[['سونوگرافی رشد','معمولاً بین هفته ۲۸ تا ۳۲ و در صورت نیاز هر ۴ هفته؛ وزن تخمینی، دور شکم و مایع آمنیوتیک را بررسی می‌کند. تخمین وزن خطای قابل توجهی دارد.'],['تست‌های سلامت جنین (NST و BPP)','در نوع دارویی یا دیابت قبل از بارداری معمولاً از حدود هفته ۳۲ هفتگی یا دو بار در هفته. در نوع رژیمی با کنترل خوب معمولاً از حدود ۴۰ هفته؛ طبق نظر پزشک.'],['شمارش حرکات جنین','از هفته ۲۸ هر روز. کاهش حرکات یعنی مراجعه همان روز. ابزار آن در بخش «ابزارهای بارداری» است.'],['اکوی قلب جنین','در دیابت قبل از بارداری یا قند بالا در اوایل بارداری حدود هفته ۲۰ تا ۲۴ توصیه می‌شود.'],['زمان زایمان','دیابت بارداری رژیمی با کنترل خوب: معمولاً تا ۳۹ هفته و ۰ روز تا ۴۰ هفته و ۶ روز. دیابت دارویی یا قبل از بارداری با کنترل خوب: ۳۹ تا ۳۹ هفته و ۶ روز. کنترل ضعیف یا عوارض عروقی: ۳۶ تا ۳۸ هفته و ۶ روز با تصمیم فردی. زایمان زودتر از ۳۹ هفته بدون ضرورت پزشکی توصیه نمی‌شود.'],['روش زایمان','دیابت به‌تنهایی دلیل سزارین نیست. اگر وزن جنین ۴۵۰۰ گرم یا بیشتر تخمین زده شود سزارین پیشنهاد می‌شود؛ بین ۴۰۰۰ و ۴۵۰۰ گرم تصمیم فردی است. خطر گیر کردن شانه در جنین درشت بیشتر است.'],['حین زایمان','قند هر ۱ تا ۲ ساعت کنترل و حدود ۷۰ تا ۱۱۰ نگه داشته می‌شود و در صورت نیاز انسولین یا سرم همراه گلوکز داده می‌شود. به تیم زایمان درباره دیابت و داروهایتان بگویید.'],['نوزاد','قند نوزاد در ساعات اول (معمولاً ۳۰ تا ۶۰ دقیقه بعد تولد) و بعد طبق پروتکل کنترل می‌شود. شیردهی زودهنگام و مکرر کمک می‌کند. بیلی‌روبین، کلسیم و تنفس هم پایش می‌شود.'],['عوارض احتمالی برای مادر','پره‌اکلامپسی، مایع آمنیوتیک زیاد، سزارین، عفونت‌های ادراری و قارچی. فشار خون را در ویزیت‌ها و در صورت نیاز در خانه کنترل کنید.']],'ok');
function groad(){const o=$('#gRoad'),v=ld('lmpE'),ty=gtype(),med=ty==='gdm2'||ty==='pre';
  if(!v){o.innerHTML='<div class="card hint">سن بارداری را در بخش «سن بارداری» وارد کنید تا تاریخ‌های مراقبت شما حساب شود.</div>';return}
  const l=P(v),n=dd(l,today())/7;
  const R=[[20,24,'اکوی قلب جنین','در دیابت قبل از بارداری توصیه می‌شود.','pre'],[18,22,'سونوگرافی آناتومی','بررسی دقیق قلب، مغز و ستون فقرات.','all'],[28,32,'سونوگرافی رشد جنین','وزن تخمینی و مایع آمنیوتیک؛ تکرار هر ۴ هفته در صورت نیاز.','all'],[32,36,'شروع تست‌های سلامت جنین (NST یا BPP)','در دیابت دارویی یا قبل از بارداری طبق نظر پزشک.','med'],[36,36,'تخمین وزن جنین و برنامه زایمان','گفت‌وگو درباره روش و زمان زایمان.','all'],[39,39,'زمان پیشنهادی زایمان','دیابت دارویی یا قبل از بارداری با کنترل خوب (۳۹ هفته تا ۳۹ هفته و ۶ روز).','med'],[39,40,'بازه معمول زایمان','دیابت بارداری رژیمی با کنترل خوب تا ۴۰ هفته و ۶ روز؛ زودتر یا دیرتر با نظر پزشک.','a1']];
  const rows=R.filter(r=>r[4]==='all'||(r[4]==='pre'&&ty==='pre')||(r[4]==='med'&&med)||(r[4]==='a1'&&!med));
  o.innerHTML='<h2>نقشه راه مراقبت شما</h2>'+rows.map(r=>{const now=n>=r[0]&&n<r[1]+1;return `<div class="step${now?' now':''}"><b>${r[2]}</b><div class="hint">هفته ${fa(r[0])} تا ${fa(r[1])} | ${fs(add(l,r[0]*7))} تا ${fs(add(l,r[1]*7+6))}${now?' | الان':''}</div><div class="hint" style="color:var(--ink)">${r[3]}</div></div>`}).join('')+(ty==='none'?'<p class="hint">نوع تشخیص را در بخش «خلاصه» انتخاب کنید تا نقشه راه دقیق‌تر شود.</p>':'')}

/* warnings */
const WQ=['تشنگی شدید و تکرر زیاد ادرار','تاری دید','تهوع یا استفراغ مداوم','نفس با بوی میوه یا استون، تنفس عمیق و تند','لرزش، تعریق سرد، تپش قلب یا گرسنگی ناگهانی','گیجی، خواب‌آلودگی شدید یا ناتوانی در بلعیدن','کاهش حرکات جنین','سردرد شدید، ورم ناگهانی صورت و دست‌ها یا درد زیر دنده‌ها'];
$('#wqL').innerHTML=WQ.map((x,i)=>`<label class="ck"><input type="checkbox" data-q="${i}">${x}</label>`).join('');
$('#wqG').onclick=()=>{const v=+$('#wqv').value,c=+$('#wqc').value,s=[...document.querySelectorAll('#wqL input:checked')].map(i=>+i.dataset.q),h=i=>s.includes(i),A=[],up=(l,t)=>A.push([l,t]);
  if(!v&&!s.length){$('#wqO').innerHTML='<p class="hint">یک عدد یا حداقل یک علامت وارد کنید.</p>';return}
  if(h(5)||h(3))up(3,'علائم خطرناک (گیجی شدید یا نفس بوی میوه/تند). فوراً با ۱۱۵ تماس بگیرید. در بارداری کتواسیدوز حتی با قند حدود ۲۰۰ ممکن است رخ دهد.');
  if(h(6))up(3,'کاهش حرکات جنین: همین حالا به مرکز زایمان مراجعه کنید.');
  if(h(7))up(3,'علائم احتمالی پره‌اکلامپسی: فشار خون را اندازه بگیرید و فوری مراجعه کنید.');
  if(h(2)&&(v>=200||h(0)))up(3,'تهوع یا استفراغ همراه قند بالا: خطر کتواسیدوز؛ فوراً به اورژانس بروید.');
  else if(h(2))up(2,'استفراغ مداوم: دارو را بدون مشورت قطع نکنید و همان روز با پزشک تماس بگیرید. اگر نمی‌توانید مایعات بخورید به اورژانس بروید.');
  if(v){const sl=(c===0||c===5)?c:c===4?4:1,m=c===2?2:1,k=gst(sl,m,v);
    if(k==='lo')up(h(5)?3:2,`قند پایین است. ${HYPO}`);
    else if(k==='vh')up(v>=300?3:2,'قند خیلی بالا است. همان روز با پزشک تماس بگیرید و تا آن زمان آب بنوشید. اگر علائم کتواسیدوز پیدا کردید به اورژانس بروید.');
    else if(k==='hi')up(2,'بالاتر از هدف است. غذای وعده بعدی را سبک‌تر کنید، ۱۰ تا ۱۵ دقیقه راه بروید و اگر تکرار شد به پزشک بگویید.');
    else up(1,'قند در هدف است.')}
  if((h(0)||h(1))&&!v)up(2,'علائم قند بالا است؛ قند را اندازه بگیرید و اگر بالاتر از هدف بود به پزشک اطلاع دهید.');
  if(h(4)&&!v)up(2,`ممکن است افت قند باشد: اگر ممکن است اندازه بگیرید، وگرنه قند سریع بخورید. ${HYPO}`);
  A.sort((a,b)=>b[0]-a[0]);$('#wqO').innerHTML=A.map(a=>`<div class="lv lv${a[0]}">${a[1]}</div>`).join('')+'<p class="hint">این ارزیابی جایگزین معاینه نیست.</p>'};
list('#gW1',[['تشنگی شدید و دهان خشک','نشانه بالا بودن قند است.'],['تکرر ادرار زیاد','به‌ویژه شب‌ها و بیشتر از معمول بارداری.'],['تاری دید و خستگی شدید',''],['عفونت‌های مکرر قارچی یا ادراری','قند بالا زمینه را فراهم می‌کند.'],['چند روز پشت سر هم عدد بالا','ناشتا ۹۵ یا بیشتر یا بعد غذا بالاتر از هدف؛ به پزشک بگویید.']],'chk');
list('#gW2',[['علائم','لرزش، تعریق سرد، گرسنگی ناگهانی، تپش قلب، سردرد، گیجی، تاری دید، تحریک‌پذیری. شدید: ناتوانی در خوردن، تشنج، بیهوشی.'],['درمان: قانون ۱۵',HYPO],['اگر بیهوش شد','چیزی نخوراند و با ۱۱۵ تماس بگیرید.'],['پیشگیری','قند سریع همراه داشته باشید، وعده یا میان‌وعده را حذف نکنید و قبل از ورزش یا رانندگی قند را بسنجید.']],'bad');
list('#gW3',[['نشانه‌ها','تهوع، استفراغ، درد شکم، تنفس عمیق و تند، بوی استون یا میوه، خواب‌آلودگی و تشنگی شدید.'],['نکته مهم بارداری','کتواسیدوز در بارداری ممکن است با قند کمتر از ۲۰۰ هم رخ دهد و برای جنین بسیار خطرناک است. بیماری، استفراغ، کورتون و قطع انسولین خطر را بالا می‌برند.'],['چه کنم','فوراً به اورژانس بروید یا با ۱۱۵ تماس بگیرید.']],'bad');
list('#gW4',[['همان روز اورژانس','قند خیلی بالا با تهوع یا استفراغ، نفس بوی میوه، گیجی، تشنج، قند زیر ۷۰ که بهتر نمی‌شود، کاهش حرکات جنین، خونریزی، آب آمدن، سردرد شدید و ورم ناگهانی.'],['تماس با پزشک یا ماما در همان روز','ناشتا ۱۲۶ یا بیشتر، بعد غذا ۲۰۰ یا بیشتر، کتون مثبت، افت قند مکرر، تب یا عفونت، استفراغ و ناتوانی در غذا خوردن.'],['در ویزیت بعدی بگویید','چند عدد بالا در هفته، تغییر اشتها یا وزن، مشکل با دارو یا انسولین، سؤال‌های تغذیه.']],'chk');

/* postpartum */
function gpp(){const d=ld('gdel')||'',lm=ld('lmpE');$('#gDel').value=d;
  const base=d?P(d):lm?add(P(lm),280):null;
  $('#gPpO').innerHTML=base?`<div class="res"><div class="hint">آزمایش قند بعد از زایمان (۷۵ گرمی، ناشتا و ۲ ساعته)</div><div class="big">${fs(add(base,28))} تا ${fs(add(base,84))}</div><div class="hint">۴ تا ۱۲ هفته بعد از زایمان${d?'':' (بر اساس تاریخ احتمالی؛ بعد از زایمان تاریخ واقعی را وارد کنید)'}. بعد از آن حداقل هر ۱ تا ۳ سال.</div></div>`:'<p class="hint">تاریخ زایمان یا سن بارداری را وارد کنید تا زمان آزمایش حساب شود.</p>'}
$('#gDel').onchange=()=>{sv('gdel',$('#gDel').value);gpp()};
list('#gPp',[['روزهای اول','در دیابت بارداری معمولاً داروها بعد از زایمان قطع می‌شوند و قند چند روز بعد طبق پروتکل بیمارستان بررسی می‌شود. در دیابت قبل از بارداری نیاز به انسولین ناگهان کم می‌شود و خطر افت قند هست؛ دوز را تیم درمان تعیین می‌کند.'],['آزمایش ۴ تا ۱۲ هفته بعد','تست ۷۵ گرمی: ناشتای ۱۲۶ یا بیشتر یا ۲ ساعته ۲۰۰ یا بیشتر دیابت است؛ ناشتا ۱۰۰ تا ۱۲۵ یا ۲ ساعته ۱۴۰ تا ۱۹۹ پیش‌دیابت است. حتی اگر طبیعی بود هر ۱ تا ۳ سال تکرار کنید.'],['خطر آینده','خطر دیابت نوع ۲ چند برابر می‌شود و در بعضی مطالعات تا یک‌سوم یا بیشتر زنان در ۱۰ سال بعد مبتلا می‌شوند.'],['پیشگیری','کاهش تدریجی وزن، حدود ۱۵۰ دقیقه فعالیت در هفته، تغذیه کم‌قند و پرفیبر و پرهیز از دخانیات. در پیش‌دیابت گاهی متفورمین مطرح می‌شود.'],['شیردهی','توصیه می‌شود؛ هم برای نوزاد و هم برای کم کردن خطر دیابت مادر. با انسولین حین شیردهی مراقب افت قند باشید.'],['بارداری بعدی','احتمال تکرار بالا است. قبل از بارداری HbA1c و وزن را بررسی کنید، اسید فولیک شروع کنید و در اولین ویزیت قند ناشتا بدهید.'],['فرزند شما','خطر چاقی و دیابت بیشتر است؛ شیردهی، تغذیه سالم و تحرک محافظ است.']],'ok');

list('#gFaq',[['شیرینی را کامل حذف کنم؟','قند ساده و شیرینی را حذف کنید ولی کربوهیدرات را به‌طور کامل حذف نکنید؛ بدون آن کتون ایجاد می‌شود.'],['باید رژیم لاغری بگیرم؟','نه. هدف ثابت کردن قند و وزن‌گیری در محدوده توصیه‌شده است. در چاقی ممکن است کالری کمی کمتر شود ولی فقط با نظر متخصص تغذیه.'],['میوه می‌توانم بخورم؟','بله، یک واحد (۱۵ گرم) در هر نوبت، ترجیحاً با پروتئین و نه در صبحانه. آبمیوه ممنوع است.'],['انسولین به نوزاد آسیب می‌زند؟','نه. انسولین از جفت عبور نمی‌کند و ایمن‌ترین گزینه شناخته می‌شود.'],['نوزادم دیابتی به دنیا می‌آید؟','معمولاً نه. مشکل اصلی افت قند ساعات اول است که پایش و درمان می‌شود.'],['می‌توانم زایمان طبیعی داشته باشم؟','در بیشتر موارد بله؛ دیابت به‌تنهایی دلیل سزارین نیست.'],['بعد از زایمان خوب می‌شود؟','در بیشتر موارد قند به حالت عادی برمی‌گردد ولی حتماً ۴ تا ۱۲ هفته بعد آزمایش بدهید.'],['قبلاً دیابت بارداری داشتم، این بار هم می‌شود؟','خطر تکرار بالا است. در اولین ویزیت قند ناشتا و HbA1c بدهید و رژیم و ورزش را از ابتدا شروع کنید.'],['دستگاه قندسنجی دقیق است؟','دستگاه خانگی چند درصد خطا دارد. بیشتر به روند توجه کنید و دستگاه را با آزمایشگاه مقایسه کنید.'],['روزه گرفتن چطور؟','در دیابت بارداری روزه توصیه نمی‌شود و حتماً باید با پزشک مشورت کنید.']],'ok');

function gdm(){ghero();gdash();gchart();gtbl();groad();gpp()}
function gdmHome(){const ty=gtype(),o=gstats(7);if(ty==='none'&&!o.n)return'';const td=glog().some(r=>r[0]===iso(today()));
  return `<div class="res"><div class="hint">دیابت بارداری | ۷ روز اخیر</div><div class="big">${o.pct===null?'ثبتی ندارید':fa(o.pct)+'٪ در هدف'}</div>${o.n?`<div class="hint">${fa(o.n)} اندازه‌گیری${o.af!==null?' | میانگین ناشتا '+fa(o.af):''}</div>`:''}${td?'':'<div class="hint">امروز هنوز قندی ثبت نکرده‌اید.</div>'}</div>`}
$('#gTy').value=ld('gTy')||'none';
$('#gTy').onchange=()=>{sv('gTy',$('#gTy').value);gdm()};
$('#gld').value=iso(today());
$('#gls').onchange();
gmeal();
gsub(ld('gsub')||'ov');

/* ================= شخصی‌سازی و پروفایل ================= */
const STG={cycle:'سیکل ماهانه',trying:'برنامه‌ریزی بارداری',pregnant:'بارداری',postpartum:'پس از زایمان',meno:'نزدیک یائسگی یا یائسه'};
const COND=[['pcos','سندرم تخمدان پلی‌کیستیک (PCOS)'],['endo','اندومتریوز'],['fib','فیبروم رحم'],['thy','بیماری تیروئید'],['dm','دیابت نوع ۱ یا ۲ یا پیش‌دیابت'],['gdmh','سابقه دیابت بارداری'],['htn','فشار خون بالا'],['anem','کم‌خونی یا فقر آهن'],['epi','صرع'],['asth','آسم'],['mood','افسردگی یا اضطراب'],['migr','میگرن'],['clot','سابقه لخته خون یا ترومبوفیلی'],['autoi','بیماری خودایمنی (لوپوس، RA، APS)'],['renal','بیماری کلیه'],['prevpe','سابقه پره‌اکلامپسی'],['prevpt','سابقه زایمان زودرس یا سقط مکرر'],['smk','مصرف سیگار یا قلیان'],['fhbc','سابقه خانوادگی سرطان پستان یا تخمدان'],['fhdm','سابقه خانوادگی دیابت (درجه یک)']];
const CN={};COND.forEach(c=>CN[c[0]]=c[1]);
const nz=s=>String(s).toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s‌‎‏]/g,'');
const splitL=s=>String(s||'').split(/[\n،,;؛]+/).map(x=>x.trim()).filter(Boolean);

/* پایگاه داروها: [نام‌ها، شدت (۳ بسیار پرخطر، ۲ احتیاط، ۱ معمولاً قابل‌قبول)، عنوان، توضیح، قطع ناگهانی خطرناک] */
const DRUGS=[
[['isotretinoin','roaccutane','acnotin','ایزوترتینوئین','روآکوتان','ایزوتان','acitretin','آسیترتین','soriatane'],3,'رتینوئید خوراکی','بسیار تراتوژن است (ناهنجاری قلب، مغز و صورت).'],
[['enalapril','captopril','lisinopril','ramipril','benazepril','انالاپریل','کاپتوپریل','لیزینوپریل','رامیپریل','losartan','valsartan','candesartan','irbesartan','telmisartan','لوزارتان','والسارتان','کاندسارتان','ایربسارتان','تلمیسارتان'],3,'مهارکننده ACE یا ARB','در بارداری (به‌ویژه از سه‌ماهه دوم) به کلیه جنین آسیب می‌زند و مایع آمنیوتیک را کم می‌کند.'],
[['methotrexate','متوترکسات','leflunomide','لفلونومید','arava'],3,'متوترکسات یا لفلونومید','باعث سقط و ناهنجاری شدید می‌شود.'],
[['misoprostol','میزوپروستول','cytotec','سایتوتک'],3,'میزوپروستول','باعث انقباض رحم و سقط می‌شود.'],
[['warfarin','وارفارین','coumadin','کومادین'],3,'وارفارین','می‌تواند ناهنجاری استخوان و مغز ایجاد کند؛ در موارد خاص (مثل دریچه مصنوعی) فقط پزشک تصمیم می‌گیرد.',1],
[['valpro','والپروات','والپروئیک','epilim','اپیلیم','depakine','دپاکین'],3,'سدیم والپروات','خطر بالای نقص لوله عصبی و کاهش هوش کودک.',1],
[['thalidomide','تالیدومید','ribavirin','ریباویرین'],3,'تالیدومید یا ریباویرین','باعث ناهنجاری شدید جنین می‌شوند.'],
[['testosterone','تستوسترون','danazol','دانازول'],3,'داروی آندروژنی','ممکن است تکامل جنین را مختل کند.'],
[['tetracycline','doxycycline','تتراسایکلین','داکسی‌سایکلین','داکسیسایکلین','minocycline','مینوسیکلین'],2,'تتراسایکلین‌ها','باعث لکه‌دار شدن دندان و اختلال رشد استخوان جنین می‌شوند و معمولاً جایگزین می‌شوند.'],
[['atorvastatin','rosuvastatin','simvastatin','pravastatin','آتورواستاتین','روزواستاتین','سیمواستاتین','پراواستاتین'],2,'استاتین','معمولاً هنگام برنامه‌ریزی یا در بارداری قطع می‌شود؛ تصمیم نهایی با پزشک است.'],
[['ibuprofen','naproxen','diclofenac','ketoprofen','piroxicam','mefenamic','nimesulide','ketorolac','celecoxib','ایبوپروفن','بروفن','ناپروکسن','دیکلوفناک','ژلوفن','کتوپروفن','پیروکسیکام','مفنامیک','نایمسولاید','کتورولاک','سلکوکسیب'],2,'مسکن NSAID','از حدود هفته ۲۰ می‌تواند باعث اختلال کلیه جنین و کاهش مایع آمنیوتیک شود؛ در هفته‌های ۲۰ تا ۲۹ فقط در صورت ضرورت و با دستور پزشک، با کمترین دوز و کوتاه‌ترین مدت؛ از هفته ۳۰ به بعد باید از آن اجتناب شود. آسپرین کم‌دوز تجویزشده برای پیشگیری از پره‌اکلامپسی استثنای جداگانه‌ای است.'],
[['lithium','لیتیوم','carbamazepine','کاربامازپین','tegretol','phenytoin','فنی‌توئین','فنیتوئین','phenobarbital','فنوباربیتال','topiramate','توپیرامات'],2,'داروی صرع یا خلق (پرخطرتر)','خطر ناهنجاری دارد ولی قطع ناگهانی هم خطرناک است؛ برنامه را با متخصص تنظیم کنید.',1],
[['paroxetine','پاروکستین','paxil'],2,'پاروکستین','ممکن است خطر ناهنجاری قلبی را کمی بالا ببرد؛ بدون مشورت قطع نکنید.',1],
[['fluconazole','فلوکونازول','diflucan'],2,'فلوکونازول','دوز بالا یا طولانی در سه‌ماهه اول خطر ناهنجاری دارد؛ حتی دوز تکی را با پزشک چک کنید.'],
[['vitamina','ویتامینa','ویتامینآ','retinol','رتینول','روغنکبدماهی'],2,'ویتامین A یا روغن کبد ماهی','بیش از ۱۰٬۰۰۰ واحد ویتامین A در روز می‌تواند ناهنجاری ایجاد کند.'],
[['acetaminophen','paracetamol','استامینوفن','پاراستامول','تیلنول','tylenol'],1,'استامینوفن','در صورت نیاز، معمولاً بر NSAIDها ترجیح داده می‌شود؛ کمترین دوز مؤثر و کوتاه‌ترین مدت، پس از هماهنگی با پزشک یا داروساز. تب پایدار یا شدید نیاز به بررسی علت دارد.'],
[['amoxicillin','cephalexin','cefixime','penicillin','azithromycin','آموکسی','سفالکسین','سفیکسیم','پنیسیلین','آزیترومایسین'],1,'آنتی‌بیوتیک رایج','معمولاً در بارداری قابل استفاده است ولی فقط با تجویز پزشک.'],
[['loratadine','cetirizine','لوراتادین','ستیریزین'],1,'آنتی‌هیستامین','معمولاً با نظر پزشک قابل‌قبول است.'],
[['levothyroxine','لووتیروکسین','euthyrox','یوتیروکس'],1,'لووتیروکسین','باید ادامه یابد؛ در بارداری معمولاً دوز بالا می‌رود، پس زود به پزشک خبر دهید.'],
[['insulin','انسولین','glargine','detemir','aspart','lispro'],1,'انسولین','ایمن‌ترین گزینه است و از جفت عبور نمی‌کند؛ دوز را فقط پزشک تنظیم می‌کند.'],
[['metformin','متفورمین','گلوکوفاژ','glucophage'],1,'متفورمین','در بعضی راهنماها قابل استفاده است؛ ادامه یا تغییر با پزشک.'],
[['labetalol','لابتالول','nifedipine','نیفدیپین','methyldopa','متیلدوپا'],1,'داروی فشار خون سازگار با بارداری','از انتخاب‌های رایج در بارداری است؛ دوز را پزشک تنظیم می‌کند.'],
[['folic','اسیدفولیک','فولیک','فولات','folate'],1,'اسید فولیک','مفید است؛ دوز مناسب (۴۰۰ میکروگرم یا بیشتر در پرخطرها) را پزشک تعیین می‌کند.'],
[['ferrous','سولفاتفروس','فروس','آهن'],1,'مکمل آهن','با آزمایش و نظر پزشک؛ همراه ویتامین C و دور از چای و لبنیات بهتر جذب می‌شود.'],
[['ویتامیند','ویتامیند','cholecalciferol','calcium','کلسیم'],1,'ویتامین D یا کلسیم','معمولاً مفید است؛ دوز را بر اساس آزمایش و نظر پزشک تنظیم کنید.'],
[['lamotrigine','levetiracetam','لاموتریژین','لوتیراستام','کپرا','keppra'],1,'داروی صرع نسبتاً کم‌خطر','معمولاً انتخاب ترجیحی در بارداری است؛ سطح دارو (به‌ویژه لاموتریژین) نیاز به پایش دارد و نباید ناگهانی قطع شود.'],
[['sertraline','fluoxetine','citalopram','escitalopram','سرترالین','فلوکستین','سیتالوپرام','اس‌سیتالوپرام','اسسیتالوپرام'],1,'داروی ضدافسردگی (SSRI)','قطع ناگهانی خطر عود دارد؛ ادامه یا تغییر با پزشک.'],
[['salbutamol','سالبوتامول','ventolin','ونتولین','budesonide','بودزوناید','fluticasone','فلوتیکازون'],1,'اسپری آسم','کنترل آسم مهم‌تر است؛ ادامه دهید.'],
[['omeprazole','pantoprazole','famotidine','امپرازول','اومپرازول','پنتوپرازول','فاموتیدین'],1,'داروی ضداسید','با نظر پزشک معمولاً قابل‌قبول است.'],
[['aspirin','آسپرین'],1,'آسپرین','آسپرین کم‌دوز ممکن است برای افراد منتخب جهت پیشگیری از پره‌اکلامپسی تجویز شود؛ مقدار و زمان شروع را پزشک تعیین می‌کند. آسپرین با دوز مسکن را خودسرانه مصرف نکنید و آسپرین تجویزشده را هم خودسرانه قطع نکنید.'],
[['hydroxychloroquine','هیدروکسیکلروکین','plaquenil'],1,'هیدروکسی‌کلروکین','در لوپوس معمولاً در بارداری ادامه داده می‌شود؛ با روماتولوژیست هماهنگ کنید.'],
[['levonorgestrel','ethinyl','لووراسپتیو','ضدبارداری'],1,'قرص ضدبارداری','اگر باردار شدید قطع کنید؛ آسیب مشخصی گزارش نشده. در شیردهی روش‌های فقط پروژسترونی ترجیح داده می‌شوند.']
];
function medLv(sev,st,a){
  if(st==='pregnant'||st==='trying')return sev;
  if(st==='meno'||a>=52)return sev?1:0;
  if(st==='postpartum')return sev>=3?2:sev>=2?1:sev;
  return sev>=3?2:sev>=1?1:0}
function medMsg(d,st,a){let t=d[3];
  if(st==='pregnant'){
    if(d[1]>=3)t+=' '+(d[4]?'همان روز با پزشک تماس بگیرید و دارو را خودسرانه و ناگهانی قطع نکنید؛ پزشک جایگزین یا برنامه مناسب را تعیین می‌کند.':'همان روز با پزشک تماس بگیرید؛ معمولاً مصرف باید فوراً متوقف یا تعویض شود.');
    else if(d[1]===2)t+=' در اولین فرصت (ترجیحاً همان روز) به پزشک بگویید'+(d[4]?' و دارو را ناگهانی قطع نکنید.':'.')}
  else if(st==='trying'){if(d[1]>=2)t+=' قبل از اقدام به بارداری درباره تعویض یا قطع برنامه‌ریزی‌شده با پزشک صحبت کنید.'}
  else if(st==='cycle'&&d[1]>=3&&a<52)t+=' تا زمانی که این دارو را مصرف می‌کنید یک روش مطمئن پیشگیری از بارداری لازم است؛ با پزشک هماهنگ کنید.';
  else if(st==='postpartum'&&d[1]>=3)t+=' اگر شیر می‌دهید یا قصد بارداری بعدی دارید با پزشک مشورت کنید.';
  return t}
function medsRes(p){const st=p.st||'cycle',a=pAge(p);
  return splitL(p.md).slice(0,40).map(raw=>{const n=nz(raw),d=DRUGS.find(x=>x[0].some(al=>n.indexOf(nz(al))>=0));
    if(!d)return{raw,d:null,l:0,msg:'این مورد در فهرست برنامه نیست؛ مصرفش را در بارداری یا شیردهی از پزشک یا داروساز بپرسید.'};
    return{raw,d,l:medLv(d[1],st,a),msg:medMsg(d,st,a)}})}

/* راهنمای بیماری‌ها: a عمومی، t قبل از بارداری، p بارداری، pp بعد از زایمان، q سؤال برای پزشک */
const CG={
pcos:{a:['سیکل ممکن است نامنظم باشد؛ تخمک‌گذاری قابل پیش‌بینی نیست و محاسبه روزهای باروری تقریبی‌تر است.','کاهش ۵ تا ۱۰٪ وزن (در صورت اضافه‌وزن)، فعالیت منظم و رژیم کم‌شاخص گلیسمی به نظم سیکل و مقاومت به انسولین کمک می‌کند.','قند ناشتا یا تست تحمل گلوکز و چربی خون را هر ۱ تا ۳ سال بررسی کنید.','اگر سالی کمتر از ۴ بار پریود می‌شوید، برای محافظت از پوشش رحم با پزشک صحبت کنید.'],t:['اگر بعد از ۶ تا ۱۲ ماه بدون نتیجه بود زودتر برای القای تخمک‌گذاری مراجعه کنید؛ دارو را پزشک تجویز می‌کند.'],p:['خطر دیابت بارداری، فشار خون و پره‌اکلامپسی بیشتر است؛ قند ناشتا و HbA1c را در اولین ویزیت و تست ۷۵ گرمی را در هفته ۲۴ تا ۲۸ انجام دهید.'],q:['آیا نیاز به آزمایش قند یا چربی دارم؟','برای تنظیم سیکل یا باردار شدن چه درمانی مناسب است؟']},
endo:{a:['درد شدید پریود یا درد حین رابطه که مانع زندگی روزمره است نیاز به ارزیابی دارد؛ درمان‌های هورمونی و ضددرد وجود دارد.','اندومتریوز ممکن است باروری را کم کند؛ اگر قصد بارداری دارید زودتر مشورت کنید.'],t:['اگر بعد از ۶ ماه تلاش (بالای ۳۵ سال) یا ۱۲ ماه (زیر ۳۵ سال) باردار نشدید بررسی ناباروری کنید.'],p:['درد گاهی در بارداری بهتر می‌شود؛ درد ناگهانی و یک‌طرفه یا خونریزی را فوراً بررسی کنید (خطر بارداری خارج رحمی و برخی عوارض جفت کمی بیشتر است).'],q:['درمان مناسب برای کنترل درد من چیست؟']},
fib:{a:['خونریزی زیاد پریود می‌تواند باعث فقر آهن شود؛ فریتین و CBC را کنترل کنید.'],p:['فیبروم ممکن است رشد کند یا درد ایجاد کند؛ محل آن در سونوگرافی بررسی می‌شود و می‌تواند روی روش زایمان اثر بگذارد.'],q:['فیبروم من روی بارداری یا زایمان اثر دارد؟']},
thy:{a:['TSH را معمولاً سالی یک بار یا طبق نظر پزشک بررسی کنید.','لووتیروکسین را ناشتا و با فاصله حدود ۴ ساعت از آهن و کلسیم مصرف کنید.'],t:['قبل از بارداری TSH کنترل شود (هدف معمولاً زیر ۲٫۵ میلی‌واحد بر لیتر، طبق نظر پزشک).'],p:['با مثبت شدن تست بارداری به پزشک خبر دهید؛ نیاز به لووتیروکسین معمولاً زیاد می‌شود و TSH در نیمه اول بارداری هر ۴ تا ۶ هفته پایش می‌شود. دارو را قطع نکنید.'],pp:['دوز دارو بعد از زایمان معمولاً به مقدار قبل از بارداری برمی‌گردد؛ TSH را ۶ هفته بعد بررسی کنید.'],q:['آخرین TSH من چه بوده و دوز دارو مناسب است؟']},
dm:{a:['HbA1c را هر ۳ تا ۶ ماه و معاینه چشم، کلیه و پا را سالانه انجام دهید.'],t:['هدف قبل از بارداری معمولاً HbA1c زیر ۶٫۵٪ (در صورت امکان بدون افت قند) است. بارداری را برنامه‌ریزی کنید، اسید فولیک را زودتر شروع کنید و ACE/ARB و استاتین را قبل از بارداری با پزشک مرور کنید.'],p:['از بخش «دیابت بارداری» با گزینه «دیابت قبل از بارداری» استفاده کنید. معاینه چشم در سه‌ماهه اول، اکوی قلب جنین حدود هفته ۲۰ تا ۲۴ و پایش رشد جنین لازم است و پزشک معمولاً آسپرین کم‌دوز پیشنهاد می‌کند.'],pp:['نیاز به انسولین بعد از زایمان ناگهان کم می‌شود و خطر افت قند هست؛ دوز را تیم درمان تعیین کند.'],q:['هدف قند و HbA1c من در بارداری چیست؟','نیاز به آسپرین کم‌دوز دارم؟']},
gdmh:{a:['خطر دیابت نوع ۲ در آینده بیشتر است؛ آزمایش قند را حداقل هر ۱ تا ۳ سال تکرار کنید.'],t:['قبل از بارداری HbA1c و وزن را بررسی کنید.'],p:['در اولین ویزیت قند ناشتا و HbA1c بدهید و آزمایش ۷۵ گرمی را در هفته ۲۴ تا ۲۸ تکرار کنید.'],pp:['آزمایش قند ۷۵ گرمی را ۴ تا ۱۲ هفته بعد از زایمان انجام دهید.']},
htn:{a:['فشار خون را مرتب اندازه بگیرید و ثبت کنید؛ نمک را کم کنید (کمتر از ۵ گرم در روز).'],t:['اگر ACE/ARB مصرف می‌کنید، قبل از بارداری با پزشک جایگزین ایمن (مثل لابتالول یا نیفدیپین) تعیین کنید.'],p:['خطر پره‌اکلامپسی بیشتر است؛ فشار را در خانه ثبت کنید. پزشک ممکن است آسپرین کم‌دوز و سونوگرافی رشد پیشنهاد کند. فشار ۱۴۰/۹۰ یا بالاتر یا سردرد شدید و تاری دید یعنی مراجعه فوری.'],pp:['فشار خون را تا ۶ هفته بعد از زایمان پیگیری کنید؛ پره‌اکلامپسی ممکن است بعد از زایمان هم رخ دهد.'],q:['داروی فشار من برای بارداری مناسب است؟']},
anem:{a:['فریتین و CBC را بررسی کنید؛ آهن را همراه ویتامین C و دور از چای، قهوه و لبنیات مصرف کنید.'],p:['کم‌خونی در بارداری (هموگلوبین زیر ۱۱) باید درمان شود؛ آزمایش خون در اولین ویزیت و هفته ۲۴ تا ۲۸ تکرار می‌شود.'],pp:['فریتین را ۶ تا ۱۲ هفته بعد از زایمان بررسی کنید.']},
epi:{a:['داروی صرع را بدون پزشک قطع یا کم نکنید.'],t:['حتماً قبل از بارداری با نورولوژیست مشورت کنید تا داروی کم‌خطرتر و دوز اسید فولیک (اغلب بالاتر از معمول) تعیین شود. والپروات پرخطر است.'],p:['دارو را ناگهانی تغییر ندهید؛ سطح خونی بعضی داروها (مثل لاموتریژین) در بارداری تغییر می‌کند. تشنج اورژانس است.'],q:['داروی صرع من برای بارداری مناسب است و اسید فولیک چقدر؟']},
asth:{a:['اسپری‌های پیشگیری‌کننده را طبق برنامه ادامه دهید.'],p:['آسم کنترل‌نشده برای جنین خطرناک‌تر از داروهای استنشاقی معمول است؛ اسپری را قطع نکنید و واکسن آنفلوآنزا بزنید.']},
mood:{a:['علائم افسردگی و اضطراب قابل درمان‌اند؛ داروی خود را ناگهانی قطع نکنید.'],t:['قبل از بارداری درباره دارو مشورت کنید؛ بعضی داروها (مثل پاروکستین) معمولاً جایگزین می‌شوند.'],p:['خطر عود در بارداری و بعد از زایمان بیشتر است؛ حمایت و مشاوره را برنامه‌ریزی کنید و دارو را فقط با نظر پزشک تغییر دهید.'],pp:['غربالگری افسردگی بعد از زایمان را جدی بگیرید؛ غم شدید بیش از دو هفته یا فکر آسیب به خود یا نوزاد را فوراً به اورژانس یا ۱۱۵ و یک فرد مورد اعتماد بگویید.']},
migr:{a:['از ایبوپروفن و ناپروکسن در بارداری (به‌ویژه بعد از هفته ۲۰) پرهیز کنید؛ استامینوفن معمولاً انتخاب اول است.','میگرن همراه اورا و روش‌های پیشگیری استروژن‌دار هم‌زمان نشود؛ با پزشک مشورت کنید.'],p:['سردرد جدید یا شدید در بارداری، به‌ویژه با تاری دید یا ورم، را با اندازه‌گیری فشار خون بررسی کنید.']},
clot:{a:['از قرص‌ها و روش‌های پیشگیری استروژن‌دار پرهیز کنید مگر با نظر پزشک.'],t:['قبل از بارداری با هماتولوژیست مشورت کنید؛ وارفارین باید تعویض شود و ممکن است در بارداری و بعد از زایمان داروی ضدانعقاد تزریقی لازم باشد.'],p:['تورم و درد یک ساق، تنگی نفس یا درد قفسه سینه فوری است.'],pp:['خطر لخته بعد از زایمان بالاتر است؛ برنامه دارویی را قبل از ترخیص مشخص کنید.']},
autoi:{t:['بهترین زمان بارداری دوره‌ای است که بیماری حداقل ۶ ماه آرام بوده است؛ داروهایی مثل متوترکسات و لفلونومید باید قبل از بارداری با نظر پزشک قطع یا تعویض شوند.'],p:['پایش مشترک مامایی و روماتولوژی لازم است؛ داروهایی مثل هیدروکسی‌کلروکین را طبق نظر پزشک ادامه دهید.'],a:['فعالیت بیماری و داروها را با روماتولوژیست مرور کنید.']},
renal:{a:['کراتینین و پروتئین ادرار را طبق نظر پزشک پایش کنید.'],t:['قبل از بارداری ارزیابی کلیه و مشاوره نفرولوژیست لازم است.'],p:['خطر پره‌اکلامپسی و زایمان زودرس بیشتر است؛ فشار و پروتئین ادرار را مرتب بررسی کنید.']},
prevpe:{a:['به پزشک و ماما بگویید که سابقه پره‌اکلامپسی دارید؛ خطر بیماری قلبی و فشار خون در آینده هم بیشتر است.'],t:['در بارداری بعدی معمولاً آسپرین کم‌دوز و پایش فشار پیشنهاد می‌شود.'],p:['آسپرین کم‌دوز (طبق نظر پزشک، ترجیحاً شروع قبل از هفته ۱۶)، ثبت فشار خون و آگاهی از علائم هشدار.']},
prevpt:{t:['علت سقط یا زایمان زودرس قبلی را با پزشک مرور کنید؛ ارزیابی رحم و دهانه رحم و درمان عفونت‌ها اهمیت دارد.'],p:['اندازه‌گیری طول دهانه رحم با سونوگرافی (معمولاً هفته ۱۶ تا ۲۴) و گفت‌وگو درباره پروژسترون با پزشک.'],a:['فاصله مناسب بین بارداری‌ها و درمان عفونت‌ها را با پزشک مرور کنید.']},
smk:{a:['ترک سیگار و قلیان مهم‌ترین اقدام قابل انجام است؛ از پزشک درباره کمک ترک (مشاوره، دارو) بپرسید.'],p:['سیگار خطر سقط، کم‌وزنی نوزاد و زایمان زودرس را بالا می‌برد؛ هر زمان ترک کنید مفید است.']},
fhbc:{a:['درباره شروع زودتر ماموگرافی (و گاهی MRI) و مشاوره ژنتیک (BRCA) با پزشک صحبت کنید.'],q:['از چه سنی غربالگری پستان را شروع کنم و آیا مشاوره ژنتیک لازم است؟']},
fhdm:{a:['قند ناشتا را از سنین پایین‌تر و حداقل هر ۳ سال بررسی کنید.'],p:['خطر دیابت بارداری بیشتر است؛ آزمایش هفته ۲۴ تا ۲۸ را حتماً انجام دهید.']}
};

/* ---------- خطرها و نیازها ---------- */
function preRisk(p){const a=pAge(p),b=bmiOf(p),hi=[],mod=[];
  if(hasC(p,'prevpe'))hi.push('سابقه پره‌اکلامپسی');
  if(p.tw)hi.push('بارداری چندقلو');
  if(hasC(p,'htn'))hi.push('فشار خون بالا');
  if(hasC(p,'dm'))hi.push('دیابت یا پیش‌دیابت');
  if(hasC(p,'renal'))hi.push('بیماری کلیه');
  if(hasC(p,'autoi'))hi.push('بیماری خودایمنی');
  if(String(p.pa)==='0')mod.push('اولین زایمان');
  if(b>=30)mod.push('BMI ۳۰ یا بیشتر');
  if(a>=35)mod.push('سن ۳۵ یا بیشتر');
  return{hi,mod,asp:hi.length>=1||mod.length>=2}}
const earlyGdm=p=>{const b=bmiOf(p);return hasC(p,'gdmh')||hasC(p,'dm')||(b>=25&&(hasC(p,'pcos')||hasC(p,'fhdm')||hasC(p,'htn')))};
function needs(p){const a=pAge(p),w=+p.w,h=+p.h;if(!a||!w||!h)return null;
  const st=p.st||'cycle',lm=ld('lmpE'),preg=st==='pregnant',lac=st==='postpartum'&&!!p.bf,wk=preg&&lm?dd(P(lm),today())/7:null;
  const act={s:1.2,l:1.375,m:1.55,h:1.725}[p.ac||'l']||1.375;
  let kc=(10*w+6.25*h-5*a-161)*act,ad=0;
  if(preg)ad=wk===null||wk<14?0:p.tw?600:wk<28?340:450;
  if(lac)ad=400;
  kc=Math.round((kc+ad)/50)*50;if(preg||lac)kc=Math.max(1600,kc);
  const pr=Math.max(preg||lac?71:46,Math.round(w*(preg?1.1:lac?1.3:0.8)));
  const fe=a<14?8:a>50?8:a<=18?(preg?27:lac?10:15):(preg?27:lac?9:18);
  const ca=a<=18?1300:a>50?1200:1000;
  return{kc,pr,water:preg?3:lac?3.8:2.7,fe,ca,fol:preg?600:lac?500:400,vd:a>70?800:600,io:preg?220:lac?290:150,fib:preg?28:lac?29:25,ad}}
const compl=p=>Math.round([p.b,p.h,p.w,p.ac,(p.c&&p.c.length)||p.none].filter(Boolean).length/5*100);

/* ---------- اولویت‌های شخصی ---------- */
function actions(){
  const p=PR(),A=[],st=p.st||'cycle',a=pAge(p),b=bmiOf(p),t=today(),lm=ld('lmpE'),wk=lm?dd(P(lm),t)/7:null;
  const hc=k=>hasC(p,k),add=(l,x,go)=>A.push({l,x,go});
  if(!p.b)add(1,'تاریخ تولد را در پروفایل وارد کنید تا چکاپ‌ها و نیازهای غذایی بر اساس سن دقیق شوند.','prof');
  if(!p.h||!p.w)add(1,'قد و وزن را در پروفایل وارد کنید تا BMI، کالری و پروتئین شما حساب شود.','prof');
  const M=medsRes(p);
  M.forEach(m=>{if(m.l>=2)add(m.l,esc(m.raw)+' ('+m.d[2]+'): '+m.msg,'plan')});
  if((st==='pregnant'||st==='trying')&&M.some(m=>!m.d))add(1,'برای داروها یا مکمل‌هایی که در فهرست برنامه نیستند، از پزشک یا داروساز بپرسید.','plan');
  if(BP.length){const c=BP[BP.length-1],r=bc(c[2],c[3]);if(r[0]>=2&&dd(P(c[0]),t)<=14)add(r[0],'آخرین فشار خون ثبت‌شده '+fa(c[2])+'/'+fa(c[3])+': '+r[1],'log')}
  const g=gstats(7);
  if(g.n){if(g.vh||g.lo)add(3,'در ۷ روز اخیر قند خیلی بالا یا پایین ثبت کرده‌اید؛ با پزشک یا ماما در تماس باشید.','gdm');else if(g.tot>=8&&g.pct!==null&&g.pct<70)add(2,'حدود '+fa(100-g.pct)+'٪ قندهای هفته اخیر خارج از هدف است؛ دفتر قند را به ویزیت ببرید.','gdm')}
  if(st==='pregnant'){
    const r=preRisk(p);
    if(wk===null)add(1,'سن بارداری را محاسبه کنید تا برنامه مراقبت و تاریخ‌ها برای شما شخصی شود.','preg');
    if(r.hi.length)add(2,'بارداری شما به‌دلیل «'+r.hi.join('، ')+'» پرخطر محسوب می‌شود؛ ویزیت‌ها معمولاً نزدیک‌تر و پایش بیشتر است. برنامه مراقبت پرخطر را با پزشک یا ماما مشخص کنید.','scr');
    if(r.asp&&(wk===null||wk<=28))add(2,'عامل‌های خطر پره‌اکلامپسی ('+r.hi.concat(r.mod).join('، ')+'): پزشک معمولاً آسپرین کم‌دوز را بین هفته ۱۲ تا ۲۸، ترجیحاً قبل از هفته ۱۶، پیشنهاد می‌کند. خودسرانه شروع نکنید و در اولین فرصت درباره‌اش بپرسید.','scr');
    if(earlyGdm(p)&&(wk===null||wk<24))add(2,'خطر دیابت بارداری شما بالاتر از معمول است؛ قند ناشتا و HbA1c را در اولین ویزیت بدهید و تست ۷۵ گرمی را در هفته ۲۴ تا ۲۸ هم انجام دهید.','gdm');
    if(hc('thy'))add(2,'تیروئید: نیاز به لووتیروکسین معمولاً در بارداری زیاد می‌شود؛ به پزشک خبر داده باشید و TSH را در نیمه اول هر ۴ تا ۶ هفته چک کنید.','plan');
    if(hc('epi'))add(2,'صرع: داروی خود را ناگهانی قطع نکنید؛ هماهنگی نورولوژیست و ماما برای دوز دارو و اسید فولیک لازم است.','plan');
    if(hc('clot'))add(2,'سابقه لخته: برنامه داروی ضدانعقاد در بارداری و بعد از زایمان را با هماتولوژیست مشخص کنید.','plan');
    if(hc('smk'))add(2,'ترک سیگار و قلیان در بارداری، هر زمان که انجام شود، به جنین کمک می‌کند؛ از پزشک درباره کمک ترک بپرسید.','plan');
    if(hc('prevpt'))add(2,'سابقه زایمان زودرس یا سقط: اندازه‌گیری طول دهانه رحم (معمولاً هفته ۱۶ تا ۲۴) و بحث درباره پروژسترون را با پزشک مطرح کنید.','scr');
    if(hc('mood'))add(1,'افسردگی یا اضطراب: خطر عود در بارداری و بعد از زایمان بیشتر است؛ حمایت و مشاوره را از حالا برنامه‌ریزی کنید.','plan');
    if(hc('anem'))add(1,'کم‌خونی: CBC و فریتین را در اولین ویزیت و هفته ۲۴ تا ۲۸ بررسی کنید.','plan');
    if(hc('htn')||hc('prevpe')||hc('dm')||hc('renal'))add(1,'فشار خون را طبق توصیه پزشک ثبت کنید و علائم هشدار پره‌اکلامپسی را بشناسید.','log');
    if(a&&a<18)add(1,'سن زیر ۱۸ سال: ویزیت‌ها و پایش تغذیه و وزن‌گیری نزدیک‌تر است؛ از یک ماما یا پزشک مورد اعتماد کمک بگیرید.');
    if(a>=35)add(1,'سن ۳۵ سال یا بیشتر: درباره غربالگری ژنتیکی (NIPT یا آمنیوسنتز) و پایش رشد جنین با پزشک صحبت کنید.','scr');
    if(b>=30)add(1,'BMI ۳۰ یا بیشتر: محدوده وزن‌گیری شما کمتر است (برای تک‌قلو ۵ تا ۹ کیلوگرم).','wt');
    if(b&&b<18.5)add(1,'BMI کمتر از ۱۸٫۵: وزن‌گیری بیشتری لازم است (برای تک‌قلو ۱۲٫۵ تا ۱۸ کیلوگرم).','wt');
    if(wk!==null&&wk>=28)add(1,'شمارش روزانه حرکات جنین را شروع کنید.','tools');
  }
  if(st==='trying'){
    add(2,'اسید فولیک ۴۰۰ میکروگرم روزانه را از حداقل یک ماه قبل از بارداری شروع کنید (در صرع، دیابت یا سابقه نقص لوله عصبی دوز را پزشک تعیین می‌کند).','food');
    add(1,'یک ویزیت پیش از بارداری برای مرور داروها، واکسن‌ها (سرخجه، آبله‌مرغان، آنفلوآنزا) و آزمایش‌های پایه رزرو کنید.');
    if(['dm','htn','epi','autoi','clot','renal','mood','thy'].some(hc))add(2,'بیماری‌های شما قبل از بارداری نیاز به برنامه‌ریزی تخصصی دارند (دارو، کنترل بیماری، زمان مناسب)؛ «راهنمای بیماری‌های شما» را در همین صفحه ببینید.','plan');
    if(hc('dm'))add(2,'دیابت: هدف معمولاً HbA1c زیر ۶٫۵٪ است و معاینه چشم و کلیه قبل از بارداری لازم است.','gdm');
    if(hc('smk'))add(2,'قبل از بارداری سیگار و قلیان را ترک کنید.','plan');
    if(hc('pcos'))add(1,'PCOS: ثبت پریود و علائم تخمک‌گذاری کمک می‌کند؛ اگر بعد از ۶ ماه نتیجه نبود زودتر مراجعه کنید.','period');
    if(a>=40)add(1,'سن ۴۰ یا بیشتر: بهتر است بررسی باروری را زودتر (حتی از ابتدا) شروع کنید.');
    else if(a>=35)add(1,'سن ۳۵ تا ۳۹: اگر بعد از ۶ ماه تلاش باردار نشدید بررسی ناباروری انجام دهید.');
    else if(a)add(1,'اگر بعد از ۱۲ ماه تلاش منظم باردار نشدید بررسی ناباروری انجام دهید.');
    if(b>=30||(b&&b<18.5))add(1,'رسیدن به BMI حدود ۱۸٫۵ تا ۲۴٫۹ قبل از بارداری شانس باروری را بالا می‌برد و خطر عوارض بارداری را کم می‌کند.','wt');
  }
  if(st==='postpartum'){
    add(1,'ویزیت یا تماس ظرف ۱ تا ۲ هفته اول و ویزیت کامل ۴ تا ۶ هفته بعد؛ روش پیشگیری را همان‌جا تعیین کنید.','post');
    if(hc('gdmh')||hc('dm'))add(2,'آزمایش قند ۷۵ گرمی را ۴ تا ۱۲ هفته بعد از زایمان انجام دهید.','gdm');
    if(hc('mood'))add(2,'با سابقه افسردگی یا اضطراب، خطر عود بعد از زایمان بیشتر است؛ حمایت و پیگیری منظم داشته باشید.','post');
    if(hc('htn')||hc('prevpe'))add(2,'فشار خون را تا ۶ هفته بعد از زایمان پیگیری کنید؛ پره‌اکلامپسی ممکن است بعد از زایمان هم رخ دهد.','log');
    if(hc('clot'))add(2,'خطر لخته بعد از زایمان بالاتر است؛ برنامه دارویی را با هماتولوژیست مرور کنید.');
    if(hc('anem'))add(1,'فریتین و CBC را ۶ تا ۱۲ هفته بعد از زایمان بررسی کنید.');
    if(p.bf)add(1,'در شیردهی هر دارو و مکملی را قبل از شروع با پزشک یا داروساز مرور کنید و مایعات کافی بنوشید.','plan');
  }
  if(st==='cycle'){
    const L=logArr().sort(),iv=[];for(let i=1;i<L.length;i++)iv.push(dd(P(L[i-1]),P(L[i])));const rv=iv.slice(-6).filter(x=>x>=15&&x<=60);
    if(rv.length>=2&&Math.max.apply(null,rv)-Math.min.apply(null,rv)>7)add(2,'سیکل‌های ثبت‌شده شما نامنظم است (اختلاف بیش از ۷ روز)؛ اگر ادامه داشت به پزشک بگویید.','period');
    if(hc('pcos'))add(1,'PCOS: قند و چربی خون را هر ۱ تا ۳ سال بررسی کنید و اگر کمتر از ۴ پریود در سال دارید با پزشک صحبت کنید.','plan');
    if(hc('anem')||hc('fib'))add(1,'پریودهای پرخونریزی را با فریتین و CBC پیگیری کنید.','plan');
  }
  if(st==='meno'||a>=50){
    add(1,'تراکم استخوان (از ۶۵ سالگی یا زودتر با عوامل خطر) و ماموگرافی منظم را برنامه‌ریزی کنید.','cu');
    add(1,'هر خونریزی بعد از یائسگی باید بررسی شود.','danger');
  }
  if(hc('smk')&&st!=='pregnant'&&st!=='trying')add(1,'ترک سیگار و قلیان را با کمک پزشک (مشاوره و دارو) شروع کنید.','plan');
  if(hc('fhbc'))add(1,'سابقه خانوادگی سرطان پستان یا تخمدان: درباره شروع زودتر ماموگرافی و مشاوره ژنتیک با پزشک صحبت کنید.','cu');
  if(hc('thy')&&st!=='pregnant')add(1,'TSH را حداقل سالی یک بار کنترل کنید.','cu');
  if(b>=30&&st!=='pregnant')add(1,'BMI ۳۰ یا بیشتر: قند، چربی و فشار خون را سالانه کنترل و کاهش تدریجی وزن را با پزشک یا متخصص تغذیه برنامه‌ریزی کنید.');
  if(b&&b<18.5&&st!=='pregnant')add(1,'BMI کمتر از ۱۸٫۵: علت را با پزشک بررسی کنید؛ کم‌وزنی روی سیکل و استخوان اثر می‌گذارد.');
  if(a)add(1,'چکاپ‌های مناسب سن و سابقه شما آماده است.','cu');
  A.sort((x,y)=>y.l-x.l);
  return A}

/* ---------- برنامه من ---------- */
function plan(){
  const p=PR(),o=$('#plOut');
  if(!ld('prof')){o.innerHTML='<div class="card"><b>برنامه شخصی شما هنوز ساخته نشده</b><p class="hint">با ساختن پروفایل، اولویت‌ها، هشدار داروها، نیازهای غذایی و راهنمای بیماری‌ها مخصوص شما حساب می‌شود.</p><button class="btn" data-go="prof">ساخت پروفایل</button></div>';return}
  const a=pAge(p),b=bmiOf(p),st=p.st||'cycle',A=actions(),n=needs(p),M=medsRes(p),bcat=b?(b<18.5?'کم‌وزن':b<25?'طبیعی':b<30?'اضافه‌وزن':'چاق'):'';
  const cs=(p.c||[]).map(k=>CN[k]).filter(Boolean),al=splitL(p.al);
  let h=`<div class="card"><b style="font-size:18px">${esc(p.n||'پروفایل من')}</b><div><span class="pill p-ok">${STG[st]}</span>${a?`<span class="pill p-no">${fa(a)} ساله</span>`:''}${b?`<span class="pill ${b>=30||b<18.5?'p-hi':'p-ok'}">BMI ${fa(b.toFixed(1))} (${bcat}${st==='pregnant'||st==='postpartum'?'، قبل از بارداری':''})</span>`:''}</div>${cs.length?`<div class="hint">سابقه: ${cs.map(esc).join('، ')}</div>`:''}${al.length?`<div class="hint">حساسیت: ${al.map(esc).join('، ')}</div>`:''}<div class="bar"><i style="width:${compl(p)}%"></i></div><div class="hint">کامل بودن پروفایل: ${fa(compl(p))}٪ ${compl(p)<100?'| هرچه کامل‌تر، توصیه‌ها دقیق‌تر':''}</div><button class="btn g" data-go="prof">ویرایش پروفایل</button></div>`;
  h+='<h2>اولویت‌های شما</h2>'+A.slice(0,12).map(x=>`<div class="act a${x.l}"><div>${x.l===3?'🔴':x.l===2?'🟠':'💡'}</div><div>${x.x}${x.go?` <button class="btn g" style="padding:2px 12px;margin:4px 0;font-size:13px" data-go="${x.go}">بخش مربوط</button>`:''}</div></div>`).join('');
  if(M.length){h+='<h2>بررسی داروها و مکمل‌ها</h2><div class="card">'+M.map(m=>`<div class="act a${m.l===0?1:m.l}" style="margin:6px 0"><div>${m.l>=3?'🔴':m.l===2?'🟠':m.l===1?'🟢':'⚪'}</div><div><b>${esc(m.raw)}</b>${m.d?` <span class="hint">(${m.d[2]})</span>`:''}<div class="hint">${m.msg}</div></div></div>`).join('')+'<p class="hint">این بررسی بر اساس نام دارو و مرحله فعلی شماست و جامع نیست. هیچ دارویی را خودسرانه شروع یا قطع نکنید.</p></div>'}
  if(n){h+=`<h2>نیازهای روزانه شما (تقریبی)</h2><div class="tg"><div><b>${fa(n.kc)}</b><span>کیلوکالری</span></div><div><b>${fa(n.pr)}</b><span>گرم پروتئین (حداقل)</span></div><div><b>${fa(n.water)}</b><span>لیتر مایعات از آب و غذا</span></div></div><div class="tg"><div><b>${fa(n.fe)}</b><span>میلی‌گرم آهن</span></div><div><b>${fa(n.ca)}</b><span>میلی‌گرم کلسیم</span></div><div><b>${fa(n.fol)}</b><span>میکروگرم فولات</span></div></div><div class="tg"><div><b>${fa(n.vd)}</b><span>واحد ویتامین D</span></div><div><b>${fa(n.io)}</b><span>میکروگرم ید</span></div><div><b>${fa(n.fib)}</b><span>گرم فیبر</span></div></div><p class="hint">کالری با فرمول میفلین سنت‌جئور و سطح فعالیت شما${n.ad?` (به‌علاوه حدود ${fa(n.ad)} کیلوکالری برای ${st==='pregnant'?'بارداری':'شیردهی'})`:''} و بقیه مقادیر بر اساس جدول نیازهای روزانه (DRI) برای سن و مرحله شما حساب شده‌اند. این اعداد رژیم لاغری نیستند و جایگزین نظر متخصص تغذیه نیستند.${hasC(p,'dm')||hasC(p,'gdmh')?' برای کربوهیدرات به بخش «دیابت بارداری» (برنامه غذایی) مراجعه کنید.':''}</p>`}
  else h+='<div class="card hint">با وارد کردن تاریخ تولد، قد و وزن، نیازهای روزانه شما حساب می‌شود.</div>';
  const gl=(p.c||[]).filter(k=>CG[k]);
  if(gl.length)h+='<h2>راهنمای بیماری‌های شما</h2>'+gl.map(k=>{const g=CG[k];let L=(g.a||[]).slice();
    if(st==='trying')L=L.concat(g.t||[]);else if(st==='pregnant')L=L.concat(g.p||[]);else if(st==='postpartum')L=L.concat(g.pp||[]);else if(g.t)L=L.concat(g.t.map(x=>'اگر قصد بارداری دارید: '+x));
    return L.length?`<details class="chk"><summary>${CN[k]}</summary><ul>${L.map(x=>'<li>'+x+'</li>').join('')}</ul></details>`:''}).join('');
  const Q=[];(p.c||[]).forEach(k=>{if(CG[k]&&CG[k].q)CG[k].q.forEach(x=>Q.push(x))});
  if(st==='pregnant')Q.push('علائم خطری که باید فوری مراجعه کنم چیست؟','آزمایش‌ها و سونوگرافی‌های بعدی من چه زمانی است؟');
  if(st==='trying')Q.push('چه آزمایش‌ها و واکسن‌هایی قبل از بارداری لازم است؟','داروها و مکمل‌های من برای بارداری مناسب است؟');
  if(st==='meno')Q.push('درمان علائم یائسگی (از جمله هورمونی) برای من مناسب است؟','چه زمانی تراکم استخوان بدهم؟');
  if(st==='postpartum')Q.push('چه روش پیشگیری با شیردهی و شرایط من سازگار است؟','چه زمانی ورزش را شروع کنم؟');
  if(st==='cycle')Q.push('الگوی پریود من طبیعی است؟');
  Q.push('با سابقه و داروهایم، کدام چکاپ‌ها را زودتر یا مکرر‌تر بدهم؟');
  h+='<h2>سؤال‌هایی برای ویزیت بعدی شما</h2><div class="card">'+Q.map(x=>'<div class="ck">• '+x+'</div>').join('')+'<button class="btn" id="plDl">دانلود خلاصه برای پزشک (متن)</button><p class="hint">خلاصه شامل پروفایل، داروها، سوابق و آخرین فشار خون، وزن و قند شماست. فقط خودتان آن را ارسال می‌کنید.</p></div>';
  o.innerHTML=h}
function visitSummary(){
  const p=PR(),a=pAge(p),b=bmiOf(p),st=p.st||'cycle',L=[];
  L.push('خلاصه سلامت برای ویزیت | '+(p.n||''));L.push('تاریخ: '+fmt(today()));L.push('');
  L.push('سن: '+(a?a+' سال':'ثبت نشده')+' | قد: '+(p.h||'-')+' سانتی‌متر | وزن: '+(p.w||'-')+' کیلوگرم'+(b?' | BMI: '+b.toFixed(1):''));
  L.push('مرحله: '+STG[st]);
  const lm=ld('lmpE');if(st==='pregnant'&&lm){const n=dd(P(lm),today());L.push('سن بارداری: '+Math.floor(n/7)+' هفته و '+(n%7)+' روز | تاریخ احتمالی زایمان: '+fmt(add(P(lm),280)))}
  if(st==='pregnant'||st==='postpartum'){if(p.w0)L.push('وزن قبل از بارداری: '+p.w0+' کیلوگرم');if(p.tw)L.push('دوقلو یا چندقلو')}
  L.push('سابقه و بیماری‌ها: '+((p.c||[]).map(k=>CN[k]).filter(Boolean).join('، ')||'ثبت نشده'));
  L.push('حساسیت‌ها: '+(p.al||'ثبت نشده'));
  L.push('داروها و مکمل‌ها:');splitL(p.md).forEach(x=>L.push(' - '+x));if(!splitL(p.md).length)L.push(' - ثبت نشده');
  if(BP.length){const c=BP[BP.length-1];L.push('آخرین فشار خون: '+c[2]+'/'+c[3]+' ('+c[0]+')')}
  const wl=wlog();if(wl.length){const c=wl[wl.length-1];L.push('آخرین وزن ثبت‌شده: '+c[1]+' کیلوگرم ('+c[0]+')')}
  const g=gstats(7);if(g.n)L.push('قند ۷ روز اخیر: '+g.n+' اندازه‌گیری'+(g.pct!==null?'، '+g.pct+'٪ در هدف':'')+(g.af!==null?'، میانگین ناشتا '+g.af:''));
  if(p.nt)L.push('یادداشت: '+p.nt);
  L.push('');L.push('اولویت‌های برنامه:');actions().filter(x=>x.l>=2).forEach(x=>L.push(' - '+x.x.replace(/<[^>]+>/g,'')));
  return L.join('\r\n')}
$('#plOut').onclick=e=>{const g=e.target.closest('[data-go]');if(g){show(g.dataset.go);return}if(e.target.id==='plDl')dl('visit-summary.txt','﻿'+visitSummary(),'text/plain')};
$('#hOut').onclick=e=>{const g=e.target.closest('[data-go]');if(g)show(g.dataset.go)};

/* ---------- صفحه اصلی ---------- */
const GO={old:[['period','پریود و تخمک‌گذاری'],['preg','سن بارداری (LMP و NT)'],['check','پایش علائم'],['gdm','دیابت بارداری']],
cycle:[['period','پریود و تخمک‌گذاری'],['check','پایش علائم'],['plan','برنامه من'],['cu','مراقبت‌ها و چکاپ']],
trying:[['period','روزهای باروری'],['food','تغذیه و دارو'],['plan','برنامه من'],['check','پایش علائم']],
pregnant:[['preg','سن بارداری (LMP و NT)'],['check','پایش علائم'],['gdm','دیابت بارداری'],['scr','غربالگری و ابزارها']],
postpartum:[['post','پس از زایمان'],['check','پایش علائم'],['plan','برنامه من'],['cu','مراقبت‌ها و چکاپ']],
meno:[['cu','مراقبت‌ها و چکاپ'],['check','پایش علائم'],['plan','برنامه من'],['food','تغذیه و دارو']]};
const TIPS_ST={
cycle:['ثبت منظم پریود و علائم، بعد از ۳ ماه الگوی شما را روشن‌تر می‌کند.','آهن کافی در روزهای پریود مهم است؛ عدس، گوشت و سبزی‌های برگ‌دار.'],
trying:['اسید فولیک را حداقل یک ماه قبل از اقدام به بارداری شروع کنید.','سیگار، قلیان و الکل را قبل از بارداری کنار بگذارید.','روزهای باروری از حدود ۵ روز قبل تا روز تخمک‌گذاری است.'],
pregnant:['از هفته ۲۸ شمارش حرکات جنین را روزانه انجام دهید.','هر داروی جدید، حتی گیاهی، را قبل از مصرف با پزشک مرور کنید.','ماهی کاملاً پخته و لبنیات پاستوریزه را فراموش نکنید.'],
postpartum:['استراحت، تغذیه و کمک گرفتن از خانواده، بخشی از درمان است.','ویزیت ۴ تا ۶ هفته بعد از زایمان را از دست ندهید.'],
meno:['کلسیم، ویتامین D و تمرین مقاومتی از استخوان‌ها محافظت می‌کنند.','هر خونریزی بعد از یائسگی را به پزشک بگویید.']};
function homeP(){
  const p=PR(),has=!!ld('prof'),name=p.n&&p.n!=='من'?p.n:'دوست عزیز';
  const gn=$('#greetName'),gd=$('#greetDate');
  if(gn)gn.textContent=`سلام ${esc(name)} جان 👋`;
  if(gd)gd.textContent=fs(today());
  const lmp=ld('lmpE');
  let lbl='وضعیت فعلی',big='سیکل ماهانه',sub='برای محاسبه دقیق، پروفایل خود را کامل کنید',pct=has?compl(p):25,goTab=has?'plan':'prof',btnTxt=has?'مشاهده جزئیات':'ساخت پروفایل';
  if(lmp){
    const l=P(lmp),days=dd(l,today());
    if(days>=0&&days<=294){
      const wk=Math.floor(days/7),rm=days%7,edd=add(l,280);
      const tri=wk<14?'سه‌ماهه اول':wk<28?'سه‌ماهه دوم':'سه‌ماهه سوم';
      const wd=WDEV[Math.min(42,Math.max(0,wk))];
      pct=Math.min(100,Math.max(5,Math.round(days/280*100)));
      lbl=`هفته بارداری (${tri})`;big=`هفته ${fa(wk)} و ${fa(rm)} روز`;sub=`زایمان تخمینی: ${fs(edd)}${wd?' • '+wd[0]:''}`;goTab='preg';btnTxt='مشاهده جزئیات';
    }
  }else if(has){
    big=STG[p.st||'cycle']||'سیکل ماهانه';
    const A=actions().filter(x=>x.l>=2);
    sub=A.length?A[0].x:'برنامه مراقبت شخصی شما آماده است';
  }
  const circ=188.4,off=circ-(circ*pct/100);
  return `<div class="hero-app"><div class="hero-top"><div><div class="hero-lbl">${lbl}</div><div class="hero-big">${big}</div></div><div class="ring-wrap"><svg width="72" height="72" viewBox="0 0 72 72"><circle cx="36" cy="36" r="30" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="6"/><circle cx="36" cy="36" r="30" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${off.toFixed(1)}"/></svg><span class="ring-txt">${fa(pct)}٪</span></div></div><div class="hero-bar"><i style="width:${pct}%"></i></div><div class="hero-bot"><div class="hero-lbl" style="font-weight:400">${sub}</div><button type="button" class="hero-btn" data-go="${goTab}">${btnTxt}</button></div></div>`;
}
function homeX(){const t=today(),st=stg(),has=!!ld('prof');
  const A=has?(TIPS_ST[st]||[]).concat(TIPS):TIPS;if($('#tip'))$('#tip').textContent=A[(t.getDate()+t.getMonth())%A.length]}


/* ---------- ناوبری ---------- */
const HID={cycle:['preg','dly','wt','scr','gdm','tools','post','cl'],trying:['wt','scr','tools','post','cl'],pregnant:['period','post'],postpartum:['preg','dly','wt','scr','tools','cl'],meno:['period','preg','dly','wt','scr','gdm','tools','post','cl']};
const ORD={pregnant:['home','plan','preg','dly','scr','check','wt','gdm','tools','log'],trying:['home','plan','period','preg','dly','food','check','gdm'],postpartum:['home','plan','post','check','period','food','gdm'],cycle:['home','plan','period','check','disch','log'],meno:['home','plan','cu','check','food']};
function renderNav(){
  const p=PR(),st=p.st||'cycle',on=!!ld('prof');
  const cur=NAV_OF[ld('tab')]||ld('tab')||'home';
  const hid=(!on||p.sa)?[]:(HID[st]||[]).filter(id=>!(id==='gdm'&&st!=='meno'&&(hasC(p,'dm')||hasC(p,'gdmh'))));
  const o=on?(ORD[st]||[]):[];
  const L=o.map(id=>tabs.find(t=>t[0]===id)).filter(Boolean).concat(tabs.filter(t=>o.indexOf(t[0])<0)).filter(t=>hid.indexOf(t[0])<0||t[0]===cur);
  const groups=[
    {id:'account',title:'خانه و پرونده من',desc:'نمای کلی، برنامه شخصی و اطلاعات حساب',items:['home','plan','prof']},
    {id:'pregnancy',title:'بارداری و زایمان',desc:'سن بارداری، وزن، قند، تغذیه و مراقبت‌ها',items:['preg','wt','gdm','scr','food','post','cu']},
    {id:'women',title:'سلامت عمومی زنان',desc:'قاعدگی، ترشحات و ارزیابی‌های سلامت زنان',items:['women','period','disch']},
    {id:'prevention',title:'پیشگیری و تنظیم خانواده',desc:'روش‌های پیشگیری، اثربخشی، ایمنی و پیشگیری اورژانسی',items:['contraception']},
    {id:'tracking',title:'پایش و ثبت علائم',desc:'بررسی علائم، راهنمای فوریت و دفتر ثبت روزانه',items:['check','log']},
    {id:'services',title:'مشاوره و خدمات',desc:'درخواست ویزیت و ارتباط با کارشناس',items:['consult']}
  ];
  const markup=groups.map(g=>{
    const items=L.filter(t=>g.items.includes(t[0]));
    if(!items.length)return '';
    const active=items.some(t=>t[0]===cur);
    return `<details class="nav-group" data-nav-group="${g.id}" ${active?'open':''}>
      <summary><span class="nav-group-copy"><b>${g.title}</b><small>${g.desc}</small></span><span class="nav-group-count">${fa(items.length)}</span></summary>
      <div class="nav-group-items">${items.map(t=>`<button type="button" class="nav-item" role="tab" data-t="${t[0]}" aria-selected="${t[0]===cur}">${ic(t[0])}<span>${t[1]}</span></button>`).join('')}</div>
    </details>`;
  }).join('');
  $('#nav').innerHTML=`<div class="nav-topline"><div><b>دسته‌بندی امکانات مِرسو</b><small>بخش موردنظر را از دسته‌های زیر انتخاب کنید.</small></div><button type="button" id="navClose" aria-label="بستن دسته‌بندی">×</button></div>`+markup;
  $('#nav').querySelectorAll('.nav-group').forEach(g=>g.addEventListener('toggle',()=>{
    if(g.open)$('#nav').querySelectorAll('.nav-group').forEach(other=>{if(other!==g)other.open=false});
  }));
}
function pbar(){const L=profs(),me=L.find(x=>x.id===PID)||L[0];
  $('#pbar').innerHTML=`<div class="av">${esc((me.name||'؟').charAt(0))}</div><select id="pSel" aria-label="انتخاب پروفایل">${L.map(x=>`<option value="${esc(x.id)}"${x.id===PID?' selected':''}>${esc(x.name)}</option>`).join('')}</select><button class="btn g" style="margin:0;padding:6px 14px" data-t2="prof">پروفایل</button>`}
$('#pbar').onchange=e=>{if(e.target.id==='pSel'){try{localStorage.setItem('g:active',e.target.value)}catch(x){}location.reload()}};
$('#pbar').onclick=e=>{if(e.target.dataset.t2)show(e.target.dataset.t2)};

/* ---------- فرم پروفایل ---------- */
const g$=id=>$('#'+id);
function pfVis(){const s=g$('pfst').value;g$('pfx1').hidden=!(s==='pregnant'||s==='postpartum');g$('pfpaW').hidden=s!=='pregnant';g$('pftwW').hidden=s!=='pregnant';g$('pfbfW').hidden=s!=='postpartum'}
function pfInfo(){const p=PR(),a=pAge(p),b=bmiOf(p);
  g$('pfo').innerHTML=`<div class="bar"><i style="width:${compl(p)}%"></i></div><div class="hint">کامل بودن پروفایل: ${fa(compl(p))}٪${a?` | سن: ${fa(a)}`:''}${b?` | BMI: ${fa(b.toFixed(1))}`:''}</div>`}
function profUI(){
  const p=PR(),has=!!ld('prof'),me=profs().find(x=>x.id===PID);
  const defSt=(()=>{const v=ld('lmpE');if(v){const n=dd(P(v),today());if(n>=0&&n<=294)return'pregnant'}return'cycle'})();
  g$('pfn').value=p.n||(me?me.name:'')||'';
  g$('pfb').value=p.b||'';
  g$('pfh').value=p.h||(!has?ld('wh')||'':'');
  g$('pfw').value=p.w||(!has?(ld('ww1')||ld('ww0')||''):'');
  g$('pfst').value=p.st||defSt;
  g$('pfw0').value=p.w0||(!has?ld('ww0')||'':'');
  g$('pfpa').value=p.pa===undefined?'':p.pa;
  g$('pftw').checked=!!p.tw||(!has&&!!ld('wtw'));
  g$('pfbf').checked=!!p.bf;
  g$('pfac').value=p.ac||'l';
  g$('pfdt').value=p.dt||'n';
  g$('pfal').value=p.al||'';g$('pfmd').value=p.md||'';g$('pfnt').value=p.nt||'';
  g$('pfsa').checked=!!p.sa;g$('pfnone').checked=!!p.none;
  g$('pfc').innerHTML=COND.map(c=>`<label class="ck"><input type="checkbox" data-c="${c[0]}"${hasC(p,c[0])?' checked':''}>${c[1]}</label>`).join('');
  g$('pdel').textContent=profs().length>1?'حذف این پروفایل و همه داده‌هایش':'پاک کردن همه اطلاعات این پروفایل';
  pfVis();pfInfo()}
function syncP(p){
  const set=(id,v)=>{if(v===undefined||v===''||v===null)return;const e=$('#'+id);if(e){e.value=v;sv(id,String(v))}};
  const a=pAge(p),pre=(p.st==='pregnant'||p.st==='postpartum');
  set('wh',p.h);set('wage',a);set('ww1',p.w);set('ww0',pre?p.w0:p.w);set('cuAge',a);
  set('gmh',p.h);set('gmw',pre?p.w0:p.w);set('gmc',p.w);
  $('#wtw').checked=!!p.tw;sv('wtw',p.tw?'1':'');
  if(p.st==='pregnant')$('#isP').checked=true;else if(!ld('lmpE'))$('#isP').checked=false;
  if((hasC(p,'dm'))&&(p.st==='pregnant'||p.st==='trying')&&(ld('gTy')||'none')==='none'){sv('gTy','pre');$('#gTy').value='pre'}
  try{wt();cu();gmeal();chk();gdm()}catch(e){}}
let navKey='';
function pfSave(){
  const v=id=>g$(id).value,num=(id,lo,hi)=>{const x=+v(id);return x>=lo&&x<=hi?x:''};
  const p={n:v('pfn').trim().slice(0,30),b:v('pfb'),h:num('pfh',120,210),w:num('pfw',30,250),st:v('pfst'),w0:num('pfw0',30,200),pa:v('pfpa'),tw:g$('pftw').checked,bf:g$('pfbf').checked,ac:v('pfac'),dt:v('pfdt'),al:v('pfal').trim().slice(0,120),md:v('pfmd').slice(0,600),nt:v('pfnt').slice(0,300),sa:g$('pfsa').checked,none:g$('pfnone').checked,c:[].slice.call(document.querySelectorAll('#pfc input:checked')).map(i=>i.dataset.c)};
  if(p.b){const d=P(p.b);if(isNaN(d)||d>today())p.b=''}
  sv('prof',JSON.stringify(p));
  const L=profs(),me=L.find(x=>x.id===PID);
  if(me&&p.n&&me.name!==p.n){me.name=p.n;try{localStorage.setItem('g:profiles',JSON.stringify(L))}catch(e){}pbar()}
  syncP(p);pfInfo();
  const k=p.st+'|'+p.sa+'|'+(hasC(p,'dm')||hasC(p,'gdmh'));
  if(k!==navKey){navKey=k;renderNav()}
  const ps=$('#pfSaved');if(ps)ps.textContent='✓ ذخیره خودکار انجام شد';
  if(window._idbSync)window._idbSync();}
function pfEv(e){const t=e.target,id=t.id||'';
  if(id==='pnn')return;
  if(t.dataset&&t.dataset.c&&t.checked)g$('pfnone').checked=false;
  if(id==='pfnone'&&t.checked)document.querySelectorAll('#pfc input').forEach(i=>i.checked=false);
  if(id==='pfst')pfVis();
  pfSave()}
$('#prof').addEventListener('input',pfEv);$('#prof').addEventListener('change',pfEv);
$('#pnb').onclick=()=>{const n=g$('pnn').value.trim().slice(0,30);if(!n){g$('pnn').focus();return}
  const L=profs(),id='u'+Date.now().toString(36);L.push({id,name:n});
  try{localStorage.setItem('g:profiles',JSON.stringify(L));localStorage.setItem('g:active',id)}catch(e){}location.reload()};
let delArm=0;
$('#pdel').onclick=()=>{const btn=$('#pdel'),lab=btn.textContent;
  if(!delArm){delArm=1;btn.textContent='برای تأیید دوباره بزنید';setTimeout(()=>{delArm=0;btn.textContent=lab},4000);return}
  const L=profs(),ks=[];for(let i=0;i<localStorage.length;i++)ks.push(localStorage.key(i));
  ks.forEach(k=>{if(PID==='p1'?k.indexOf(':')<0:k.indexOf(PID+':')===0)localStorage.removeItem(k)});
  const R=L.filter(x=>x.id!==PID);
  if(R.length){localStorage.setItem('g:profiles',JSON.stringify(R));localStorage.setItem('g:active',R[0].id)}else localStorage.setItem('g:profiles',JSON.stringify([{id:PID,name:'من'}]));
  location.reload()};

/* ---------- علائم ---------- */
function cP(){const o=$('#cP');if(!o)return;if(!ld('prof')){o.innerHTML='';return}
  const p=PR(),cs=(p.c||[]).map(k=>CN[k]).filter(Boolean);
  o.innerHTML=`<p class="hint">ارزیابی با توجه به پروفایل <b>${esc(p.n||'شما')}</b> (${STG[p.st||'cycle']}${cs.length?' | '+cs.map(esc).join('، '):''}) انجام می‌شود.</p>`}
function symExtra(sel,preg,has){const R=[],hc=k=>hasC(PR(),k),rp=hc('htn')||hc('prevpe')||hc('dm')||hc('renal')||hc('autoi');
  if(preg&&rp&&has(6))R.push([3,'طبق پروفایل در گروه پرخطر پره‌اکلامپسی هستید؛ سردرد، تاری دید یا ورم ناگهانی را جدی بگیرید، فشار خون را اندازه بگیرید و همین حالا به مرکز زایمان مراجعه کنید.']);
  if(preg&&rp&&has(17))R.push([2,'با زمینه فشار خون یا خطر پره‌اکلامپسی، ورم را حتی خفیف نگیرید: فشار خون را اندازه بگیرید و همان روز به پزشک یا ماما خبر دهید.']);
  if(preg&&hc('prevpt')&&(has(7)||has(1)||has(18)))R.push([3,'با سابقه زایمان زودرس یا سقط دیررس، انقباض، خونریزی یا فشار پایین شکم را همین حالا بررسی کنید.']);
  if(hc('dm')&&(has(21)||has(22)))R.push([2,'با دیابت، قند خون را همین حالا بسنجید و طبق عدد عمل کنید (بخش دیابت بارداری، تب هشدارها). اگر کتون دارید یا حالتان بد است به اورژانس بروید.']);
  if(hc('migr')&&preg&&has(6))R.push([0,'میگرن دارید، اما سردرد جدید یا شدیدتر از معمول در بارداری را همیشه با اندازه‌گیری فشار خون بررسی کنید.']);
  if(hc('asth')&&has(8))R.push([2,'با سابقه آسم: اگر اسپری نجات اثر نمی‌کند یا تنگی نفس شدید است به اورژانس بروید.']);
  if(hc('clot')&&has(8))R.push([3,'با سابقه لخته خون، تورم و درد ساق یا تنگی نفس را فوراً بررسی کنید.']);
  if(hc('anem')&&has(16))R.push([0,'با زمینه کم‌خونی، خستگی می‌تواند مرتبط باشد؛ CBC و فریتین را کنترل کنید.']);
  if(hc('thy')&&(has(16)||has(19)))R.push([0,'با بیماری تیروئید، خستگی یا تغییرات پریود می‌تواند به دوز دارو مربوط باشد؛ TSH را کنترل کنید.']);
  if(hc('pcos')&&has(13))R.push([0,'در PCOS تأخیر طولانی پریود شایع است ولی بارداری را رد کنید و اگر بیش از ۳ ماه ادامه داشت به پزشک بگویید.']);
  if(hc('endo')&&(has(14)||has(2)))R.push([0,'با اندومتریوز، درد شدید باید ارزیابی و درمان شود؛ درد ناگهانی و یک‌طرفه یا همراه تب را فوری ببینید.']);
  if(hc('fib')&&has(0))R.push([0,'با فیبروم، خونریزی زیاد شایع است ولی باعث کم‌خونی می‌شود؛ فریتین را بررسی کنید.']);
  return R}

/* ---------- غربالگری ---------- */
function ttAll(){const p=PR();if(!ld('prof'))return TT;const r=preRisk(p),X=[],hc=k=>hasC(p,k),a=pAge(p);
  const ad=(id,s,e,t,nm,d)=>X.push([s,e,t,nm,d,id]);
  if(r.asp)ad(101,12,16,'v','گفت‌وگو درباره آسپرین کم‌دوز (طبق عامل‌های خطر شما)','عامل‌ها: '+r.hi.concat(r.mod).join('، ')+'. پزشک معمولاً بین هفته ۱۲ تا ۲۸ (ترجیحاً قبل از ۱۶) شروع می‌کند؛ خودسرانه مصرف نکنید.');
  if(hc('thy'))ad(102,6,10,'l','TSH و پیگیری هر ۴ تا ۶ هفته (بیماری تیروئید)','با مثبت شدن تست بارداری TSH بدهید؛ پزشک دوز لووتیروکسین را اغلب افزایش می‌دهد و در نیمه اول بارداری مرتب پایش می‌کند.');
  if(hc('dm')){ad(103,6,12,'e','معاینه چشم (شبکیه) و آزمایش کلیه','در دیابت قبل از بارداری معمولاً در سه‌ماهه اول و بعد طبق نظر چشم‌پزشک انجام می‌شود.');ad(104,20,24,'s','اکوی قلب جنین','در دیابت قبل از بارداری یا قند بالا در اوایل بارداری توصیه می‌شود.')}
  if(hc('htn')||hc('prevpe')||hc('renal')||hc('autoi'))ad(105,6,12,'l','آزمایش پایه برای پایش پره‌اکلامپسی','کراتینین، آنزیم‌های کبدی، پلاکت و پروتئین ادرار به‌عنوان مبنای مقایسه بعدی.');
  if(hc('epi'))ad(106,6,12,'e','ویزیت نورولوژیست و بررسی دوز داروی صرع','دارو را ناگهانی تغییر ندهید؛ دوز دارو و اسید فولیک با نظر تخصصی تنظیم شود.');
  if(hc('prevpt'))ad(107,16,24,'s','سنجش طول دهانه رحم (سابقه زایمان زودرس یا سقط)','معمولاً هر ۲ هفته از هفته ۱۶ تا ۲۴؛ درباره پروژسترون با پزشک صحبت کنید.');
  if(hc('mood'))ad(108,6,12,'e','غربالگری افسردگی و برنامه حمایتی','خطر عود در بارداری و بعد از زایمان بیشتر است؛ مشاوره و پیگیری منظم برنامه‌ریزی شود.');
  if(hc('clot'))ad(109,6,10,'e','ویزیت هماتولوژی و تصمیم درباره داروی ضدانعقاد','قبل از بارداری یا در همان اوایل انجام شود؛ برنامه بعد از زایمان هم مشخص شود.');
  if(hc('autoi'))ad(110,6,10,'e','ویزیت روماتولوژیست و مرور داروها','فعالیت بیماری و داروهای سازگار با بارداری را مرور کنید.');
  if(p.tw)ad(111,16,32,'s','سونوگرافی پایش دوقلویی','رشد، مایع و طول دهانه رحم، معمولاً هر ۲ تا ۴ هفته از حدود هفته ۱۶ تا ۲۰ بسته به نوع جفت.');
  if(a>=35)ad(112,11,15,'e','مشاوره غربالگری ژنتیک (سن ۳۵ یا بیشتر)','درباره NIPT، آمنیوسنتز و پایش رشد جنین با پزشک صحبت کنید.');
  if(hc('smk'))ad(115,6,12,'e','مشاوره ترک سیگار و قلیان','ترک در هر زمان از بارداری مفید است.');
  return TT.concat(X)}
function scrP(){if(!ld('prof'))return'';const p=PR(),r=preRisk(p),a=pAge(p),b=bmiOf(p),F=r.hi.slice();
  ['thy','epi','clot','autoi','renal','prevpt','gdmh','mood','htn','dm'].forEach(k=>{if(hasC(p,k))F.push(CN[k])});
  if(a>=35)F.push('سن ۳۵ یا بیشتر');if(a&&a<18)F.push('سن زیر ۱۸');if(b>=30)F.push('BMI ۳۰ یا بیشتر');
  const u=F.filter((x,i)=>F.indexOf(x)===i);
  return u.length?`<div class="lv lv2">با توجه به پروفایل شما (${u.map(esc).join('، ')}) برنامه مراقبت ممکن است نزدیک‌تر باشد. موردهای مخصوص شما در فهرست زیر اضافه شده‌اند؛ برنامه نهایی را پزشک تعیین می‌کند.</div>`:''}

/* ---------- چکاپ‌ها ---------- */
function personalCU(a){const p=PR();if(!ld('prof'))return'';const S2=[],h=(t,x)=>S2.push(`<div class="step"><b>${t}</b><div class="hint">${x}</div></div>`),b=bmiOf(p);
  if(hasC(p,'thy'))h('TSH (تیروئید)','حداقل سالی یک بار یا طبق نظر پزشک.');
  if(hasC(p,'dm'))h('HbA1c، معاینه چشم، کلیه و پا','HbA1c هر ۳ تا ۶ ماه؛ معاینه چشم، آزمایش کلیه (آلبومین ادرار) و معاینه پا سالانه.');
  if(hasC(p,'gdmh'))h('آزمایش قند','با سابقه دیابت بارداری، حداقل هر ۱ تا ۳ سال.');
  if(hasC(p,'htn'))h('فشار خون و آزمایش کلیه','فشار را در خانه ثبت کنید؛ کراتینین و پتاسیم طبق نظر پزشک.');
  if(hasC(p,'anem'))h('CBC و فریتین','هر ۳ تا ۶ ماه تا برطرف شدن و بعد سالانه.');
  if(hasC(p,'pcos'))h('قند و چربی خون','قند ناشتا یا تست تحمل گلوکز و چربی خون هر ۱ تا ۳ سال؛ وزن و فشار در هر ویزیت.');
  if(hasC(p,'fhbc'))h('مشاوره ژنتیک و ماموگرافی زودتر','با پزشک درباره شروع زودتر از سن معمول (و گاهی MRI) صحبت کنید.');
  if(hasC(p,'fhdm')&&a<35)h('قند خون زودتر','با سابقه خانوادگی دیابت، غربالگری را از سن پایین‌تر شروع کنید.');
  if(hasC(p,'smk'))h('ترک سیگار و بررسی قلب و ریه','مشاوره ترک، فشار و چربی خون؛ با سابقه طولانی مصرف از ۵۰ سالگی درباره غربالگری ریه بپرسید.');
  if(hasC(p,'mood'))h('بازبینی درمان افسردگی یا اضطراب','حداقل هر ۶ تا ۱۲ ماه با پزشک.');
  if(b>=30)h('قند و چربی خون سالانه','با BMI ۳۰ یا بیشتر، خطر دیابت و بیماری قلبی بیشتر است.');
  if(stg()==='meno'||a>=50)h('تراکم استخوان و ماموگرافی','تراکم استخوان از ۶۵ سالگی یا زودتر با عوامل خطر؛ درباره درمان علائم یائسگی با پزشک صحبت کنید.');
  return S2.length?'<h2>مخصوص شما</h2>'+S2.join(''):''}

/* ---------- پریود ---------- */
function periodP(c,iv){const p=PR(),st=p.st||'cycle',a=pAge(p);let h='';if(!ld('prof'))return h;
  if(st==='trying')h+='<div class="lv lv1">برای شانس بیشتر بارداری: از حدود ۵ روز قبل تا روز تخمک‌گذاری هر ۱ تا ۲ روز رابطه داشته باشید. ترشح کشسان یا کیت تخمک‌گذاری می‌تواند زمان را دقیق‌تر کند.</div>';
  if(hasC(p,'pcos'))h+='<p class="hint">PCOS: تخمک‌گذاری ممکن است جابه‌جا شود یا انجام نشود؛ این پیش‌بینی را با احتیاط ببینید. اگر کمتر از ۴ پریود در سال دارید با پزشک صحبت کنید.</p>';
  if(hasC(p,'thy'))h+='<p class="hint">اختلال تیروئید می‌تواند نظم سیکل را به هم بزند؛ TSH را کنترل کنید.</p>';
  if(hasC(p,'anem')||hasC(p,'fib'))h+='<p class="hint">پریودهای پرخونریزی ذخیره آهن را کم می‌کنند؛ فریتین را کنترل و غذاهای آهن‌دار مصرف کنید.</p>';
  if(hasC(p,'endo'))h+='<p class="hint">اگر درد پریود مانع کارهای روزمره است، برای درمان به پزشک مراجعه کنید.</p>';
  if(a>=45&&iv.length>=2&&Math.max.apply(null,iv)-Math.min.apply(null,iv)>7)h+='<p class="hint">نامنظمی سیکل در این سن می‌تواند نشانه پیش‌یائسگی باشد؛ با پزشک در میان بگذارید.</p>';
  return h}

/* ---------- تغذیه و دارو ---------- */
function foodP(){const o=$('#fPers');if(!o)return;if(!ld('prof')){o.innerHTML='<div class="card hint">با ساختن پروفایل، توصیه‌های تغذیه و بررسی داروها برای شما شخصی می‌شود.</div>';return}
  const p=PR(),st=p.st||'cycle',n=needs(p),L=[],hc=k=>hasC(p,k),al=splitL(p.al);
  if(al.length)L.push('حساسیت شما: <b>'+al.map(esc).join('، ')+'</b>. در جستجوی بالا اگر نام مورد مشابهی بزنید هشدار داده می‌شود.');
  if(n)L.push(`نیاز تقریبی روزانه: ${fa(n.kc)} کیلوکالری، حداقل ${fa(n.pr)} گرم پروتئین، ${fa(n.fe)} میلی‌گرم آهن، ${fa(n.ca)} میلی‌گرم کلسیم و ${fa(n.fol)} میکروگرم فولات (جزئیات در «برنامه من»).`);
  if(p.dt==='v')L.push('گیاهخواری: آهن (عدس، لوبیا، سبزی‌های تیره با ویتامین C)، ویتامین B12 (لبنیات و تخم‌مرغ یا مکمل)، روی و امگا ۳ را زیر نظر داشته باشید.');
  if(p.dt==='g')L.push('وگان بودن: مکمل ویتامین B12 ضروری است؛ آهن، کلسیم، ید، روی و امگا ۳ (DHA جلبکی) را با متخصص تغذیه برنامه‌ریزی کنید.');
  if(hc('anem'))L.push('کم‌خونی: عدس، گوشت قرمز و مرغ، سبزی‌های تیره، همراه ویتامین C؛ چای و قهوه را دور از غذا بنوشید.');
  if(hc('htn'))L.push('فشار خون: نمک کمتر از ۵ گرم در روز (حدود یک قاشق چای‌خوری)، غذاهای فرآوری‌شده و شور را کم کنید و میوه و سبزی بیشتر بخورید.');
  if(hc('dm')||hc('gdmh'))L.push('دیابت: شمارنده کربوهیدرات و برنامه غذایی در بخش «دیابت بارداری» با پروفایل شما پر می‌شود.');
  if(hc('pcos'))L.push('PCOS: کربوهیدرات‌های کندجذب و پرفیبر، پروتئین در هر وعده و پرهیز از قند ساده به مقاومت به انسولین کمک می‌کند.');
  if(hc('thy'))L.push('تیروئید: لووتیروکسین را ناشتا و با فاصله حدود ۴ ساعت از آهن، کلسیم و مولتی‌ویتامین مصرف کنید؛ از نمک یددار استفاده کنید ولی زیاده‌روی نکنید.');
  if(hc('migr'))L.push('میگرن: وعده‌های منظم، مایعات کافی و کنترل کافئین؛ محرک‌های خود را یادداشت کنید.');
  if(st==='pregnant')L.push('در بارداری: لبنیات و گوشت کاملاً پخته و پاستوریزه، کافئین زیر ۲۰۰ میلی‌گرم، و پرهیز از ماهی پرجیوه.');
  if(st==='trying')L.push('قبل از بارداری: اسید فولیک ۴۰۰ میکروگرم روزانه، ترک الکل و سیگار و کاهش کافئین.');
  if(st==='postpartum'&&p.bf)L.push('شیردهی: مایعات کافی، حدود ۴۰۰ کیلوکالری اضافه و کافئین معتدل (تا حدود ۳۰۰ میلی‌گرم)؛ الکل را حذف یا محدود کنید.');
  if(st==='meno'||pAge(p)>50)L.push('بعد از ۵۰ سالگی: کلسیم حدود ۱۲۰۰ میلی‌گرم، ویتامین D، پروتئین کافی و فیبر برای استخوان و قلب.');
  const M=medsRes(p).filter(m=>m.l>=2);
  if(M.length)L.push('<b>هشدار دارو:</b> '+M.map(m=>esc(m.raw)).join('، ')+' (جزئیات در «برنامه من»).');
  o.innerHTML='<h2>توصیه‌های مخصوص شما</h2><div class="card">'+L.map(x=>'<div class="ck">• '+x+'</div>').join('')+'</div>'}
$('#fq').addEventListener('input',e=>{
  const o=$('#fqR'),q=nz(e.target.value);
  if(q.length<2){o.innerHTML='';return}
  const p=PR(),st=p.st||'cycle',a=pAge(p),week=Math.max(0,Math.min(42,+($('#medWeek')?.value||0)));
  let h='',found=0;
  const al=splitL(p.al).map(nz).filter(s=>s.length>1);
  if(al.some(x=>x.indexOf(q)>=0||q.indexOf(x)>=0)){h+='<div class="lv lv3">این عبارت با حساسیت ثبت‌شده در پروفایل شما مطابقت دارد؛ از مصرف آن خودداری کنید و ترکیبات محصول را بررسی کنید.</div>';found++}
  DRUGS.filter(d=>d[0].some(x=>nz(x).indexOf(q)>=0)).slice(0,5).forEach(d=>{
    found++;
    const l=medLv(d[1],st,a);
    let msg=medMsg(d,st,a);
    if(d[2]==='مسکن NSAID'){
      msg+=' از هفته ۲۰ به بعد فقط در صورت دستور مشخص پزشک؛ در هفته‌های ۲۰ تا ۲۹ مصرف باید محدود به ضرورت، کمترین دوز و کوتاه‌ترین مدت باشد و از هفته ۳۰ به بعد معمولاً باید اجتناب شود. آسپرین کم‌دوز تجویزشده برای پیشگیری از پره‌اکلامپسی استثنای جداگانه‌ای است.';
      if(week>=30)msg+=' هفته واردشده شما '+fa(week)+' است؛ خودسرانه مصرف نکنید و همان روز با پزشک/داروساز تماس بگیرید.';
      else if(week>=20)msg+=' هفته واردشده شما '+fa(week)+' است؛ پیش از هر مصرف با پزشک تماس بگیرید.';
      else if(!week)msg+=' اگر باردارید و هفته بارداری را نمی‌دانید، تا روشن شدن وضعیت از مصرف خودسرانه پرهیز کنید.';
    }
    h+='<div class="lv lv'+(l>=3?3:l===2?2:1)+'"><b>'+d[2]+'</b><br><span style="font-weight:400">'+msg+'</span></div>';
  });
  const foodMatch=[...document.querySelectorAll('#food details')].some(d=>nz(d.textContent).indexOf(q)>=0);
  if(!found&&!foodMatch)h='<div class="warn">این نام در فهرست محدود داروهای سایت پیدا نشد؛ این به معنی بی‌خطر بودن دارو نیست. مادهٔ مؤثره را از روی جعبه پیدا کنید و از پزشک یا داروساز بپرسید. نام تجاری ممکن است ترکیبات مختلفی داشته باشد.</div>';
  else if(!found&&foodMatch)h='<p class="hint">راهنمای مرتبط با این غذا در فهرست پایین صفحه مشخص شده است.</p>';
  o.innerHTML=h;
});

/* ---- Pregnancy nutrition tools ---- */
(function initPregnancyNutritionTools(){
  const mealBtn=$('#mealBuild'),mealOut=$('#mealOut');
  if(mealBtn&&mealOut){
    const menus={
      standard:[
        ['صبحانه','نان سبوس‌دار + تخم‌مرغ کاملاً پخته + پنیر پاستوریزه + خیار و گوجه شسته'],
        ['میان‌وعده','یک میوه شسته + چند عدد مغز بدون نمک'],
        ['ناهار','عدس‌پلو یا مرغ کاملاً پخته با برنج و سالاد شسته؛ ماست پاستوریزه'],
        ['عصرانه','ماست یا شیر پاستوریزه + جو دوسر یا میوه'],
        ['شام','ماهی کم‌جیوه و کاملاً پخته یا خوراک لوبیا + نان سبوس‌دار و سبزیجات پخته']
      ],
      vegetarian:[
        ['صبحانه','نان سبوس‌دار + تخم‌مرغ کاملاً پخته یا پنیر پاستوریزه + سبزی شسته'],
        ['میان‌وعده','میوه شسته + گردو یا بادام'],
        ['ناهار','عدسی یا خوراک لوبیا با لیموترش + نان سبوس‌دار و سالاد شسته'],
        ['عصرانه','ماست پاستوریزه یا نوشیدنی سویای غنی‌شده + جو دوسر'],
        ['شام','خوراک نخود/لوبیا یا املت کاملاً پخته + سبزیجات پخته']
      ],
      vegan:[
        ['صبحانه','نان سبوس‌دار + حمص + گوجه و خیار شسته'],
        ['میان‌وعده','میوه شسته + مغزها'],
        ['ناهار','عدس یا لوبیا با غلات کامل + سبزیجات؛ منبع ویتامین C کنار غذا'],
        ['عصرانه','نوشیدنی سویای غنی‌شده با کلسیم و بدون شکر + جو دوسر'],
        ['شام','توفوی کاملاً پخته یا خوراک نخود + برنج قهوه‌ای/نان سبوس‌دار']
      ]
    };
    mealBtn.onclick=()=>{
      const key=$('#mealStyle').value||'standard';
      mealOut.innerHTML='<div class="card">'+menus[key].map(x=>'<p><b>'+x[0]+'؛</b> '+x[1]+'</p>').join('')+
      '<p class="hint">این فقط الگوی نمونه است، نه رژیم درمانی یا برنامه کالری. مقدار غذا را بر اساس اشتها، وزن‌گیری، دیابت بارداری، حساسیت غذایی و توصیه تیم مراقبت تنظیم کنید. در رژیم وگان، ویتامین B12 و دریافت آهن، کلسیم، ید، روی و DHA باید با متخصص بررسی شود.</p></div>';
    };
    mealBtn.click();
  }

  const checkBtn=$('#suppCheck'),checkOut=$('#suppOut');
  if(checkBtn&&checkOut){
    checkBtn.onclick=()=>{
      const fol=Number($('#suppFolate').value),iron=Number($('#suppIron').value),ret=Number($('#suppRetinol').value),type=$('#suppVitA').value;
      const lines=[];
      if($('#suppFolate').value!==''){
        if(fol<400)lines.push('مقدار اسیدفولیک درج‌شده کمتر از ۴۰۰ میکروگرم است؛ برای بیشتر افراد در سن باروری، ۴۰۰ میکروگرم از پیش از بارداری توصیه می‌شود. در شرایط پرخطر ممکن است دوز متفاوتی لازم باشد.');
        else lines.push('مقدار اسیدفولیک درج‌شده: '+fa(fol)+' میکروگرم؛ دوز مناسب به سابقه پزشکی و ترکیب سایر مکمل‌ها بستگی دارد.');
      }
      if($('#suppIron').value!=='')lines.push('آهن درج‌شده: '+fa(iron)+' میلی‌گرم در هر وعده روزانه. نیاز به مکمل و مقدار آن را بر اساس آزمایش و دستور پزشک بررسی کنید؛ آهن اضافی می‌تواند عارضه ایجاد کند.');
      if(type==='retinol'&&ret>0)lines.push('هشدار: ویتامین A از نوع رتینول/رتینیل در مکمل بارداری باید با دقت بررسی شود؛ از دوز بالا و مصرف هم‌زمان چند مکمل حاوی رتینول پرهیز کنید.');
      if(type==='beta')lines.push('بتاکاروتن با رتینول یکسان نیست؛ با این حال مجموع ترکیبات و مقدار مصرف را طبق برچسب و نظر پزشک بررسی کنید.');
      if(type==='unknown')lines.push('نوع ویتامین A مشخص نیست؛ شکل شیمیایی آن را از برچسب کامل یا داروساز بپرسید.');
      if(!lines.length)lines.push('مقادیر روی برچسب را وارد کنید. این ابزار فقط نکات قابل توجه را نشان می‌دهد و مکمل را تأیید یا رد نمی‌کند.');
      checkOut.innerHTML='<div class="res">'+lines.map(x=>'<p>'+x+'</p>').join('')+'</div><p class="hint">از دو برابر کردن دوز مولتی‌ویتامین برای جبران کمبود خودداری کنید. مکمل‌های جداگانه و مولتی‌ویتامین ممکن است مواد یکسان داشته باشند.</p>';
    };
  }

  const checks=[...document.querySelectorAll('[data-nutri-check]')],progress=$('#nutriProgress');
  const key='pregNutri:'+iso(today());
  let state={};try{state=JSON.parse(ld(key)||'{}')}catch(e){}
  const render=()=>{
    const done=checks.filter(x=>x.checked).length;
    if(progress)progress.textContent=fa(done)+' از '+fa(checks.length)+' مورد امروز علامت خورده است.';
    const obj={};checks.forEach(x=>{obj[x.dataset.nutriCheck]=x.checked});sv(key,JSON.stringify(obj));
  };
  checks.forEach(x=>{x.checked=!!state[x.dataset.nutriCheck];x.addEventListener('change',render)});
  render();
})(); 

/* ---- Interactive pregnancy food guide ---- */
(function initFoodFinder(){
  const root=$('#foodFinder');
  if(!root)return;
  const items=[
    {n:'شیر، ماست و دوغ پاستوریزه',keys:'شیر ماست دوغ لبنیات pasteurized milk yogurt',cat:'dairy',s:'safe',why:'اگر از شیر پاستوریزه تهیه و درست در یخچال نگهداری شده باشند، معمولاً انتخاب مناسبی هستند.',alt:'شیر یا ماست پاستوریزه کم‌چرب یا معمولی، بر اساس نیاز و تحمل شما.'},
    {n:'پنیر فتا، موزارلا و پنیر خامه‌ای پاستوریزه',keys:'پنیر فتا پنیر سفید موزارلا خامه ای feta mozzarella cream cheese',cat:'dairy',s:'safe',why:'در صورت اطمینان از تهیه با شیر پاستوریزه و نگهداری سرد، قابل مصرف‌اند.',alt:'برچسب پاستوریزه بودن شیر را بررسی کنید؛ پنیر بسته‌بندی‌شده معتبر انتخاب بهتری است.'},
    {n:'پنیر محلی یا پنیر تازه با شیر نامشخص',keys:'پنیر محلی پنیر سنتی پنیر فله پنیر تازه raw cheese',cat:'dairy',s:'avoid',why:'اگر پاستوریزه بودن شیر مشخص نباشد، احتمال آلودگی به لیستریا و میکروب‌های دیگر مطرح است.',alt:'پنیر بسته‌بندی‌شده‌ای بخرید که روی آن صریحاً شیر پاستوریزه درج شده باشد.'},
    {n:'شیر خام و لبنیات غیرپاستوریزه',keys:'شیر خام شیر نجوشیده لبنیات غیرپاستوریزه raw milk',cat:'dairy',s:'avoid',why:'ممکن است حامل لیستریا، سالمونلا و عوامل عفونت غذایی باشد؛ جوشاندن یا پاستوریزه‌کردن صنعتی قابل اتکاتر است.',alt:'شیر، ماست و پنیر تهیه‌شده از شیر پاستوریزه.'},
    {n:'پنیر بری، کاممبر و پنیر آبی',keys:'بری کاممبر پنیر آبی blue cheese brie camembert',cat:'dairy',s:'caution',why:'نوع نرم و کپکی به‌ویژه اگر سرد مصرف شود می‌تواند خطر آلودگی داشته باشد؛ نوع پاستوریزه را هم طبق توصیه‌های ایمنی، تا داغ و بخارکردن کامل حرارت دهید.',alt:'پنیر سفت پاستوریزه یا پنیر فتا/موزارلای پاستوریزه؛ یا پنیر نرم را در غذای کاملاً داغ مصرف کنید.'},
    {n:'تخم‌مرغ کاملاً پخته',keys:'تخم مرغ نیمرو آبپز املت egg',cat:'meat',s:'safe',why:'وقتی سفیده و زرده کاملاً بسته شده باشند، خطر سالمونلا بسیار کمتر است.',alt:'تخم‌مرغ آب‌پز سفت یا املت کاملاً پخته.'},
    {n:'تخم‌مرغ عسلی، خام یا مایونز خانگی با تخم‌مرغ خام',keys:'تخم مرغ عسلی تخم مرغ خام زرده شل مایونز خانگی سس سزار raw egg',cat:'meat',s:'avoid',why:'تخم‌مرغ خام یا نیم‌پز ممکن است سالمونلا داشته باشد؛ غذاهای حاوی تخم‌مرغ خام هم همین نگرانی را دارند.',alt:'تخم‌مرغ کاملاً پخته یا محصولی که با تخم‌مرغ پاستوریزه تهیه شده باشد.'},
    {n:'گوشت، مرغ و کباب کاملاً پخته',keys:'گوشت مرغ کباب جوجه کباب استیک پخته meat chicken kebab',cat:'meat',s:'safe',why:'مصرف گوشت تازه که از داخل کاملاً پخته شده و آب خام آن باقی نمانده، معمولاً ایمن‌تر است.',alt:'گوشت یا مرغ کاملاً پخته؛ تخته و چاقوی گوشت خام را جدا نگه دارید.'},
    {n:'گوشت نیم‌پز، جگر خام یا کباب آبدار',keys:'گوشت نیم پز کباب آبدار استیک خون دار جگر خام rare meat',cat:'meat',s:'avoid',why:'گوشت نیم‌پز می‌تواند توکسوپلاسما و باکتری‌های بیماری‌زا منتقل کند.',alt:'گوشت را تا پخت کامل حرارت دهید؛ از دماسنج غذایی در صورت دسترسی استفاده کنید.'},
    {n:'سوسیس، کالباس و ژامبون سرد',keys:'سوسیس کالباس ژامبون هات داگ گوشت سرد deli meat hot dog',cat:'meat',s:'caution',why:'غذاهای آماده و سردِ گوشتی ممکن است به لیستریا آلوده شوند؛ مصرف سرد آن‌ها در بارداری توصیه نمی‌شود.',alt:'فقط پس از حرارت دادن کامل تا بخارکردن و داغ شدن یکنواخت مصرف کنید؛ یا گوشت تازه کاملاً پخته انتخاب کنید.'},
    {n:'جگر و فرآورده‌های پررتینول',keys:'جگر جگر مرغ جگر گوسفند پاته ویتامین آ retinol liver pate',cat:'meat',s:'avoid',why:'جگر می‌تواند مقدار زیادی ویتامین A از نوع رتینول داشته باشد؛ دریافت زیاد رتینول در بارداری برای جنین زیان‌آور است.',alt:'برای آهن از گوشت کاملاً پخته، حبوبات و سبزی‌های برگ‌دار استفاده کنید؛ مکمل آهن فقط طبق توصیه مراقب بارداری.'},
    {n:'ماهی سالمون، ساردین، قزل‌آلا و میگو کاملاً پخته',keys:'ماهی سالمون ساردین قزل آلا میگو seafood salmon sardine trout shrimp',cat:'fish',s:'safe',why:'این‌ها معمولاً از انتخاب‌های کم‌جیوه‌ترند. راهنمای FDA برای بارداری ۲ تا ۳ وعده در هفته از گروه کم‌جیوه را پیشنهاد می‌کند؛ هر وعده حدود ۱۱۳ گرم است.',alt:'گونه‌های متنوع کم‌جیوه را کاملاً بپزید؛ توصیه محلی و نوع دقیق ماهی را هم بررسی کنید.'},
    {n:'ماهی تن کنسروی لایت (canned light tuna)',keys:'ماهی تن کنسرو تن لایت skipjack tuna light tuna',cat:'fish',s:'safe',why:'در راهنمای FDA در گروه انتخاب‌های بهتر قرار می‌گیرد؛ در مجموع با سایر ماهی‌ها، ۲ تا ۳ وعده کم‌جیوه در هفته را رعایت کنید.',alt:'تنوع را حفظ کنید و تمام سهم هفتگی ماهی را فقط از تن تأمین نکنید.'},
    {n:'تن آلباکور یا سفید',keys:'تن سفید آلباکور albacore white tuna',cat:'fish',s:'caution',why:'جیوه آن از تن لایت بیشتر است؛ راهنمای FDA حداکثر یک وعده از گروه انتخاب‌های خوب در هفته و بدون ماهی دیگر در همان هفته را توصیه می‌کند.',alt:'به‌جای آن سالمون، ساردین، قزل‌آلا یا تن لایت انتخاب کنید.'},
    {n:'کوسه، شمشیرماهی، شاه‌ماهی خال‌مخالی و بیگ‌آی‌تن',keys:'کوسه شمشیرماهی شاه ماهی خال مخالی king mackerel shark swordfish bigeye tuna tilefish',cat:'fish',s:'avoid',why:'این ماهی‌های بزرگ یا دیرزیست می‌توانند جیوه بالایی داشته باشند و برای رشد مغز و دستگاه عصبی جنین مناسب نیستند.',alt:'از گروه ماهی‌های کم‌جیوه در فهرست FDA انتخاب کنید؛ پختن جیوه را حذف نمی‌کند.'},
    {n:'سوشی و صدف خام یا ماهی خام',keys:'سوشی ساشیمی صدف خام ماهی خام oyster sushi sashimi raw seafood',cat:'fish',s:'avoid',why:'غذای دریایی خام یا نیم‌پز می‌تواند باکتری، ویروس یا انگل منتقل کند.',alt:'سوشی با مواد کاملاً پخته و ماهی کم‌جیوه یا غذای دریایی کاملاً پخته انتخاب کنید.'},
    {n:'ماهی دودی سرد و یخچالی',keys:'ماهی دودی سرد سالمون دودی lox smoked fish refrigerated',cat:'fish',s:'caution',why:'ماهی دودی سردِ یخچالی ممکن است لیستریا داشته باشد؛ سرد بودن یا دودی بودن به معنی پخت کامل نیست.',alt:'در غذای پخته‌ای مصرف کنید که تا داغ و بخارکردن کامل حرارت دیده باشد؛ یا ماهی تازه کاملاً پخته بخورید.'},
    {n:'میوه و سبزی کاملاً شسته‌شده',keys:'میوه سبزی کاهو خیار گوجه سیب پرتقال produce fruit vegetable',cat:'produce',s:'safe',why:'میوه و سبزی بخش مهمی از رژیم متعادل‌اند؛ آن‌ها را زیر آب روان بشویید و سطوح آماده‌سازی را تمیز نگه دارید.',alt:'میوه کامل و سبزی تازه را در خانه بشویید؛ از شوینده‌های خانگی روی خوراکی استفاده نکنید.'},
    {n:'سبزی، کاهو و میوه نشسته',keys:'سبزی نشسته کاهو نشسته میوه نشسته unwashed produce',cat:'produce',s:'avoid',why:'خاک و آلودگی می‌توانند انگل توکسوپلاسما یا میکروب‌های دیگر را منتقل کنند.',alt:'زیر آب روان با دست تمیز به‌خوبی بشویید؛ قسمت‌های آسیب‌دیده را جدا کنید.'},
    {n:'جوانه خام (ماش، یونجه و شبدر)',keys:'جوانه خام ماش یونجه شبدر sprouts alfalfa',cat:'produce',s:'avoid',why:'باکتری‌ها ممکن است داخل جوانه رشد کنند و شستن ساده همیشه آن‌ها را حذف نمی‌کند.',alt:'جوانه را تا داغ و بخارکردن کامل بپزید یا فعلاً حذف کنید.'},
    {n:'سالاد آماده و سالاد الویه یا مرغِ آماده یخچالی',keys:'سالاد آماده سالاد الویه سالاد مرغ سالاد تن deli salad coleslaw',cat:'produce',s:'caution',why:'سالادهای آماده و نگهداری‌شده در یخچال ممکن است در مرحله آماده‌سازی یا نگهداری آلوده شوند.',alt:'سالاد را تازه در خانه با مواد شسته و مرغ/تخم‌مرغ کاملاً پخته آماده کنید و سریع سرد نگه دارید.'},
    {n:'قهوه، چای، نوشابه و شکلات کافئین‌دار',keys:'قهوه چای نوشابه شکلات کافئین coffee tea cola chocolate caffeine',cat:'drinks',s:'caution',why:'مجموع کافئین از همه منابع را حساب کنید؛ در بارداری معمولاً توصیه می‌شود از ۲۰۰ میلی‌گرم در روز بیشتر نشود.',alt:'قهوه بدون کافئین یا نوشیدنی کم‌کافئین؛ اندازه فنجان و مقدار واقعی کافئین را بررسی کنید.'},
    {n:'نوشیدنی انرژی‌زا',keys:'انرژی زا انرژی‌زا energy drink',cat:'drinks',s:'avoid',why:'مقدار کافئین ممکن است زیاد و متغیر باشد و ترکیبات محرک دیگری هم داشته باشد؛ انتخاب مناسبی در بارداری نیست.',alt:'آب، شیر پاستوریزه یا نوشیدنی بدون کافئین و بدون ترکیبات محرک.'},
    {n:'آبمیوه یا شیره غیرپاستوریزه',keys:'آبمیوه طبیعی غیرپاستوریزه آب سیب خام unpasteurized juice cider',cat:'drinks',s:'avoid',why:'آبمیوه غیرپاستوریزه ممکن است میکروب‌های بیماری‌زا داشته باشد.',alt:'آبمیوه پاستوریزه یا میوه کاملِ شسته‌شده.'},
    {n:'دمنوش و مکمل گیاهی با ترکیب نامشخص',keys:'دمنوش گیاهی عرقیات گیاه دارویی مکمل گیاهی herbal tea supplement',cat:'other',s:'caution',why:'طبیعی بودن به معنی ایمن بودن نیست؛ ترکیب، غلظت و دوز فرآورده‌های گیاهی متفاوت است و اطلاعات ایمنی بسیاری از آن‌ها کافی نیست.',alt:'پیش از مصرف منظم یا درمانی، نام دقیق محصول و ترکیباتش را به پزشک یا داروساز نشان دهید.'},
    {n:'غذای مانده در دمای اتاق',keys:'غذای مانده غذای بیرون یخچال leftovers room temperature',cat:'other',s:'caution',why:'ماندن طولانی غذا در دمای اتاق فرصت رشد میکروب‌ها را افزایش می‌دهد.',alt:'غذا را سریع در ظرف کم‌عمق داخل یخچال بگذارید و هنگام مصرف تا داغ شدن کامل گرم کنید.'}
  ];
  const labels={safe:'معمولاً قابل مصرف',caution:'با محدودیت یا شرط',avoid:'پرهیز در بارداری'};
  const colors={safe:'lv1',caution:'lv2',avoid:'lv3'};
  const norm=x=>String(x||'').toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/\u200c/g,' ').replace(/[‌\s]+/g,' ').trim();
  const search=$('#foodSearch'),status=$('#foodStatus'),category=$('#foodCategory'),out=$('#foodResults'),count=$('#foodCount');
  function render(){
    const q=norm(search.value),st=status.value,cat=category.value;
    const found=items.filter(x=>(st==='all'||x.s===st)&&(cat==='all'||x.cat===cat)&&(!q||norm(x.n+' '+x.keys+' '+x.why+' '+x.alt).includes(q)));
    count.textContent=fa(found.length)+' مورد پیدا شد';
    if(!found.length){out.innerHTML='<div class="warn">موردی پیدا نشد. املای دیگری امتحان کن یا دسته‌بندی را روی «همه گروه‌ها» بگذار. پیدا نشدن غذا به معنی بی‌خطر بودن آن نیست.</div>';return}
    out.innerHTML=found.map(x=>'<article class="card" style="margin:10px 0"><div class="lv '+colors[x.s]+'"><b>'+labels[x.s]+'</b></div><h3>'+esc(x.n)+'</h3><p><b>چرا؟</b> '+esc(x.why)+'</p><p><b>جایگزین بهتر:</b> '+esc(x.alt)+'</p></article>').join('');
  }
  search.addEventListener('input',render);status.addEventListener('change',render);category.addEventListener('change',render);
  render();
})(); 

/* ---- Smart 3D Medical Background Engine ---- */
const BG_MOODS={
  home:{c1:'122,46,92',c2:'56,163,165',c3:'186,104,160',veil:'linear-gradient(180deg,rgba(255,250,253,.46) 0%,rgba(253,246,250,.42) 50%,rgba(244,251,255,.50) 100%)',spd:1},
  period:{c1:'176,56,112',c2:'224,122,158',c3:'138,79,158',veil:'linear-gradient(180deg,rgba(255,247,251,.48) 0%,rgba(254,240,246,.44) 50%,rgba(251,245,254,.50) 100%)',spd:1.05},
  preg:{c1:'122,46,92',c2:'72,175,152',c3:'168,118,196',veil:'linear-gradient(180deg,rgba(253,249,255,.46) 0%,rgba(246,253,250,.42) 50%,rgba(252,244,251,.50) 100%)',spd:.9},
  gdm:{c1:'42,138,168',c2:'122,46,92',c3:'72,175,152',veil:'linear-gradient(180deg,rgba(246,252,255,.48) 0%,rgba(250,248,254,.44) 50%,rgba(243,252,249,.50) 100%)',spd:1},
  check:{c1:'47,127,88',c2:'122,46,92',c3:'88,158,186',veil:'linear-gradient(180deg,rgba(247,253,250,.48) 0%,rgba(253,249,252,.44) 50%,rgba(246,251,255,.50) 100%)',spd:1.1}
};
let _mood=BG_MOODS.home;
function setBgMood(id){
  const k=(id==='period'||id==='log')?'period':(id==='preg'||id==='dly'||id==='scr'||id==='wt'||id==='tools'||id==='post')?'preg':id==='gdm'?'gdm':(id==='check'||id==='danger'||id==='norm'||id==='disch')?'check':'home';
  _mood=BG_MOODS[k]||BG_MOODS.home;
  const v=$('#medVeil');if(v)v.style.background=_mood.veil;
}
(function initMed3D(){
  const cv=$('#med3d'),st=$('#medStage');
  if(!cv||!cv.getContext)return;
  const ctx=cv.getContext('2d');
  if(!ctx)return;
  const rm=typeof window.matchMedia==='function'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W=0,H=0,dpr=1,mx=0,my=0,tx=0,ty=0,sc=0,t=0,raf=0;
  function resize(){
    dpr=Math.min(window.devicePixelRatio||1,2);
    W=window.innerWidth||800;H=window.innerHeight||600;
    cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  resize();
  window.addEventListener('resize',resize,{passive:true});
  window.addEventListener('pointermove',e=>{
    mx=(e.clientX/Math.max(1,W)-.5)*2;
    my=(e.clientY/Math.max(1,H)-.5)*2;
  },{passive:true});
  window.addEventListener('scroll',()=>{sc=Math.min(1,(window.scrollY||0)/Math.max(1,H))},{passive:true});

  // 3D floating translucent medical particles & rings
  const pts=[];
  for(let i=0;i<26;i++){
    pts.push({
      x:(Math.random()-.5)*2.2,
      y:(Math.random()-.5)*2.0,
      z:Math.random()*1.6+.35,
      r:3+Math.random()*9,
      vx:(Math.random()-.5)*.0008,
      vy:-.0004-Math.random()*.0007,
      ring:i%5===0,
      cross:i%7===0,
      col:i%3
    });
  }

  function proj(x,y,z){
    const fov=520,dz=z+1.35;
    const s=fov/(dz*260);
    return{sx:W*.5+(x*W*.45)*s+tx*26/dz,sy:H*.5+(y*H*.45)*s+ty*18/dz,s};
  }

  function draw(){
    if(document.hidden){raf=requestAnimationFrame(draw);return}
    tx+=(mx-tx)*.045;ty+=(my-ty)*.045;
    if(st){
      const rx=(-ty*3.2-sc*1.5).toFixed(2),ry=(tx*3.8).toFixed(2),tz=(-sc*14).toFixed(1);
      st.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg) translate3d(${(tx*-12).toFixed(1)}px,${(ty*-8-sc*18).toFixed(1)}px,${tz}px)`;
    }
    ctx.clearRect(0,0,W,H);
    const cols=[_mood.c1,_mood.c2,_mood.c3];

    // 1) Rotating 3D DNA / Life Double Helix along left edge (subtle, airy, 3D depth-sorted)
    const hxBase=W<640?W*.08:W*.09,hyTop=H*.14,hySpan=H*.72,steps=20;
    const helixNodes=[];
    for(let i=0;i<=steps;i++){
      const u=i/steps,ang=u*Math.PI*3.2+t*1.15,rad=W<640?22:34;
      const y=hyTop+u*hySpan+ty*14;
      const x1=hxBase+Math.cos(ang)*rad+tx*18,z1=Math.sin(ang);
      const x2=hxBase+Math.cos(ang+Math.PI)*rad+tx*18,z2=Math.sin(ang+Math.PI);
      helixNodes.push({x1,z1,x2,z2,y,zAvg:(z1+z2)*.5});
    }
    // Draw rungs first
    for(let i=0;i<helixNodes.length;i+=2){
      const n=helixNodes[i];
      const g=ctx.createLinearGradient(n.x1,n.y,n.x2,n.y);
      g.addColorStop(0,`rgba(${cols[0]},.18)`);
      g.addColorStop(1,`rgba(${cols[1]},.18)`);
      ctx.strokeStyle=g;ctx.lineWidth=1.4;
      ctx.beginPath();ctx.moveTo(n.x1,n.y);ctx.lineTo(n.x2,n.y);ctx.stroke();
    }
    // Draw 3D spheres on both strands
    for(const n of helixNodes){
      const r1=3.2+(n.z1+1)*2.4,a1=.12+(n.z1+1)*.16;
      const r2=3.2+(n.z2+1)*2.4,a2=.12+(n.z2+1)*.16;
      ctx.fillStyle=`rgba(${cols[0]},${a1.toFixed(2)})`;
      ctx.beginPath();ctx.arc(n.x1,n.y,r1,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=`rgba(${cols[1]},${a2.toFixed(2)})`;
      ctx.beginPath();ctx.arc(n.x2,n.y,r2,0,Math.PI*2);ctx.fill();
    }

    // 2) 3D Depth-Sorted Floating Medical Bokeh, Wireframe Rings & Crosses
    pts.sort((a,b)=>b.z-a.z);
    for(const p of pts){
      p.x+=p.vx*_mood.spd;p.y+=p.vy*_mood.spd;
      if(p.y<-1.15){p.y=1.15;p.x=(Math.random()-.5)*2.2}
      if(p.x>1.25)p.x=-1.25;if(p.x<-1.25)p.x=1.25;
      const q=proj(p.x,p.y,p.z),rr=Math.max(1.5,p.r*q.s);
      const alpha=Math.min(.32,Math.max(.06,.24/p.z));
      const c=cols[p.col];
      if(p.cross){
        ctx.strokeStyle=`rgba(${c},${(alpha*1.15).toFixed(2)})`;
        ctx.lineWidth=1.8;ctx.lineCap='round';
        ctx.beginPath();
        ctx.moveTo(q.sx-rr,q.sy);ctx.lineTo(q.sx+rr,q.sy);
        ctx.moveTo(q.sx,q.sy-rr);ctx.lineTo(q.sx,q.sy+rr);
        ctx.stroke();
      }else if(p.ring){
        ctx.strokeStyle=`rgba(${c},${(alpha*1.1).toFixed(2)})`;
        ctx.lineWidth=1.5;
        ctx.beginPath();ctx.ellipse(q.sx,q.sy,rr*1.8,rr*(1.1+Math.sin(t+p.z)*.35),t*.3+p.z,0,Math.PI*2);ctx.stroke();
      }else{
        const gr=ctx.createRadialGradient(q.sx,q.sy,0,q.sx,q.sy,rr*2.2);
        gr.addColorStop(0,`rgba(${c},${alpha.toFixed(2)})`);
        gr.addColorStop(1,`rgba(${c},0)`);
        ctx.fillStyle=gr;
        ctx.beginPath();ctx.arc(q.sx,q.sy,rr*2.2,0,Math.PI*2);ctx.fill();
      }
    }

    t+=.014*_mood.spd;
    if(!rm)raf=requestAnimationFrame(draw);
  }
  draw();
})();

/* ---- Pure Shamsi Date Picker (replaces native Gregorian/Qamari date inputs) ---- */
(function initShamsiPickers(){
  const bg=$('#jcalBg'),selM=$('#jcM'),selY=$('#jcY'),grid=$('#jcGrid');
  if(!bg||!selM||!selY||!grid)return;
  const calSvg='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="flex:none;color:var(--brand)"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>';
  const tJ=(()=>{const t=today();return g2j(t.getFullYear(),t.getMonth()+1,t.getDate())})();
  selM.innerHTML=J_MON.map((m,i)=>`<option value="${i+1}">${m}</option>`).join('');
  let yOpts='';for(let y=1310;y<=tJ.jy+5;y++)yOpts+=`<option value="${y}">${String(y).replace(/\d/g,c=>'۰۱۲۳۴۵۶۷۸۹'[c])}</option>`;
  selY.innerHTML=yOpts;

  let activeInp=null,viewY=tJ.jy,viewM=tJ.jm;
  const syncBtn=(inp,btn)=>{
    const txt=fmtShort(inp.value);
    btn.classList.toggle('empty',!txt);
    btn.querySelector('span').textContent=txt||'انتخاب تاریخ شمسی';
  };
  const desc=typeof HTMLInputElement!=='undefined'?Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value'):null;

  document.querySelectorAll('input[type="date"]').forEach(inp=>{
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='jdate-btn empty';
    btn.setAttribute('aria-label',inp.id||'انتخاب تاریخ شمسی');
    btn.innerHTML='<span>انتخاب تاریخ شمسی</span>'+calSvg;
    inp.hidden=true;
    inp.parentNode.insertBefore(btn,inp.nextSibling);
    btn.onclick=()=>openCal(inp);
    if(desc&&desc.set){
      Object.defineProperty(inp,'value',{
        get(){return desc.get.call(this)},
        set(v){desc.set.call(this,v);syncBtn(this,btn)}
      });
    }
    inp._syncJ=()=>syncBtn(inp,btn);
    syncBtn(inp,btn);
  });

  function renderCal(){
    selM.value=String(viewM);selY.value=String(viewY);
    const firstG=j2g(viewY,viewM,1),firstD=new Date(firstG.gy,firstG.gm-1,firstG.gd,12);
    const startCol=(firstD.getDay()+1)%7; // Saturday = 0
    const len=jLen(viewY,viewM);
    let selJ=null;
    if(activeInp&&activeInp.value){const d=P(activeInp.value);if(!isNaN(d))selJ=g2j(d.getFullYear(),d.getMonth()+1,d.getDate())}
    let h='';
    for(let i=0;i<startCol;i++)h+='<div></div>';
    for(let d=1;d<=len;d++){
      const isTd=viewY===tJ.jy&&viewM===tJ.jm&&d===tJ.jd;
      const isSel=selJ&&viewY===selJ.jy&&viewM===selJ.jm&&d===selJ.jd;
      h+=`<button type="button" class="jcal-d${isTd?' td':''}${isSel?' sel':''}" data-jd="${d}">${fa(d)}</button>`;
    }
    grid.innerHTML=h;
  }
  function openCal(inp){
    activeInp=inp;
    const base=inp.value?P(inp.value):today();
    const j=g2j(base.getFullYear(),base.getMonth()+1,base.getDate());
    viewY=j.jy;viewM=j.jm;
    renderCal();
    bg.hidden=false;
  }
  function pickIso(val){
    if(!activeInp)return;
    activeInp.value=val;
    if(typeof Event==='function'){
      activeInp.dispatchEvent(new Event('input',{bubbles:true}));
      activeInp.dispatchEvent(new Event('change',{bubbles:true}));
    }
    if(typeof activeInp.oninput==='function')activeInp.oninput({target:activeInp});
    if(typeof activeInp.onchange==='function')activeInp.onchange({target:activeInp});
    bg.hidden=true;
  }
  grid.onclick=e=>{
    const b=e.target.closest('[data-jd]');if(!b)return;
    const g=j2g(viewY,viewM,+b.dataset.jd);
    pickIso(`${g.gy}-${String(g.gm).padStart(2,'0')}-${String(g.gd).padStart(2,'0')}`);
  };
  selM.onchange=()=>{viewM=+selM.value;renderCal()};
  selY.onchange=()=>{viewY=+selY.value;renderCal()};
  $('#jcPrev').onclick=()=>{viewM--;if(viewM<1){viewM=12;viewY--}renderCal()};
  $('#jcNext').onclick=()=>{viewM++;if(viewM>12){viewM=1;viewY++}renderCal()};
  $('#jcToday').onclick=()=>pickIso(iso(today()));
  $('#jcClear').onclick=()=>pickIso('');
  $('#jcClose').onclick=()=>{bg.hidden=true};
  bg.onclick=e=>{if(e.target===bg)bg.hidden=true};
})();

/* ---- init ---- */
$('#lmp1').value=ld('lmp1')||'';$('#cyc').value=ld('cyc')||28;
['meth','lmp2','cyc2','usd','usw','usdd'].forEach(i=>{const x=ld(i);if(x!==null&&x!=='')$('#'+i).value=x});if(!ld('meth'))$('#meth').value='auto';
$('#lmp1').oninput=$('#cyc').oninput=period;['meth','lmp2','cyc2','usd','usw','usdd'].forEach(i=>{$('#'+i).oninput=preg;$('#'+i).onchange=preg});
if(stg()==='pregnant')$('#isP').checked=true;
period();preg();
renderNav();pbar();
show(ALL_SEC.includes(ld('tab'))?ld('tab'):(ld('prof')?'home':'prof'));


/* ---- Install on Phone & Backup Toggle ---- */
let _dp=null;
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').catch(()=>{});}
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();_dp=e;
  const sub=$('#instSub');if(sub)sub.textContent='نصب مستقیم روی گوشی با یک لمس آماده است';
});
window.addEventListener('appinstalled',()=>{
  _dp=null;const btn=$('#installBtn'),sub=$('#instSub');
  if(btn)btn.textContent='نصب شد';if(sub)sub.textContent='اپلیکیشن روی گوشی شما نصب شده است';const tb=$('#topInstBtn');if(tb)tb.hidden=true;
  toast('مِرسو روی گوشی نصب شد.');
});
(function(){
  const stAlone=(typeof window.matchMedia==='function'&&window.matchMedia('(display-mode: standalone)').matches)||window.navigator.standalone;
  if(stAlone){const c=$('#instCard'),tb=$('#topInstBtn');if(c)c.hidden=true;if(tb)tb.hidden=true;}
})();
async function triggerInstall(){
  if(_dp){_dp.prompt();try{await _dp.userChoice}catch(e){}_dp=null;return;}
  const ua=navigator.userAgent||'';
  const isIOS=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const steps=isIOS
    ?'<ol><li>دکمه <b>اشتراک‌گذاری (Share)</b> در نوار پایین سافاری را بزنید.</li><li>گزینه <b>Add to Home Screen</b> (افزودن به صفحه اصلی) را انتخاب کنید.</li><li>در بالا روی <b>Add</b> بزنید تا آیکون مِرسو روی گوشی ساخته شود.</li></ol>'
    :'<ol><li>در مرورگر کروم، دکمه <b>سه‌نقطه (⋮)</b> در گوشه بالا را بزنید.</li><li>گزینه <b>Install app</b> یا <b>Add to Home screen</b> را انتخاب کنید.</li><li>دکمه <b>Install</b> را بزنید تا مِرسو مثل یک اپ مستقل روی گوشی باز شود.</li></ol><p class="hint">نکته: در آیفون (سافاری) از دکمه Share و گزینه Add to Home Screen استفاده کنید.</p>';
  $('#instSteps').innerHTML=steps;
  $('#instModal').hidden=false;
}
$('#installBtn').onclick=triggerInstall;
$('#topInstBtn').onclick=triggerInstall;
$('#instClose').onclick=()=>{$('#instModal').hidden=true};
$('#instModal').onclick=e=>{if(e.target===$('#instModal'))$('#instModal').hidden=true};
$('#bkToggle').onclick=()=>{$('#bkBox').hidden=!$('#bkBox').hidden};

/* ---------- آمار بازدید ---------- */
(function initVisits(){
  const sub=$('#visitSub'),nums=$('#visitNums');
  if(!sub||!nums)return;
  const d=iso(today());
  let st={total:0,days:[],today:0,last:''};
  try{const raw=JSON.parse(localStorage.getItem('g:visits')||'{}');if(raw&&typeof raw==='object'&&!Array.isArray(raw)){st.total=+raw.total||0;st.days=Array.isArray(raw.days)?raw.days.slice(-90):[];st.today=+raw.today||0;st.last=typeof raw.last==='string'?raw.last:''}}catch(e){}
  if(st.last!==d){st.today=0;st.last=d}
  let counted=false;
  try{counted=!!sessionStorage.getItem('merso_v_done')}catch(e){}
  if(!counted){
    st.total+=1;st.today+=1;
    if(!st.days.includes(d))st.days.push(d);
    try{localStorage.setItem('g:visits',JSON.stringify(st));sessionStorage.setItem('merso_v_done','1')}catch(e){}
  }
  const render=(gTotal,gToday,isGlobal)=>{
    const pill=(lbl,val)=>`<span class="pill p-ok" style="font-size:12.5px">${lbl}: <b>${fa(val)}</b></span>`;
    if(isGlobal){
      sub.textContent='آمار لحظه‌ای بازدیدکنندگان وب‌سایت مِرسو (بدون کوکی و ردیابی)';
      nums.innerHTML=pill('بازدید امروز',gToday)+pill('کل بازدیدها',gTotal)+pill('بازدید شما',st.total);
    }else{
      sub.textContent='آمار استفاده شما روی این دستگاه (برای آمار کل سایت، KV کلادفلر را وصل کنید)';
      nums.innerHTML=pill('بازدید امروز شما',st.today)+pill('کل بازدید شما',st.total)+pill('روزهای فعال',st.days.length);
    }
  };
  render(0,0,false);
  fetch('/api/visits',{method:counted?'GET':'POST',headers:{'Accept':'application/json'}}).then(r=>r.ok?r.json():null).then(j=>{
    if(j&&j.global===true&&typeof j.total==='number'){render(j.total,j.today||0,true)}
  }).catch(()=>{});
})();


/* ---- Modern App UI Wiring ---- */
(function(){
  const nav=$('#nav'),bnav=$('#bnav');
  $('#home').addEventListener('click',e=>{
    const g=e.target.closest('[data-go],[data-jump]');
    if(g){show(g.dataset.go||g.dataset.jump);return}
  });
  const allBtn=$('#allToolsBtn');
  if(allBtn&&nav){allBtn.onclick=()=>{nav.classList.toggle('open');if(nav.classList.contains('open'))nav.scrollIntoView({behavior:'smooth',block:'nearest'})}}
  if(bnav){
    bnav.onclick=e=>{
      const b=e.target.closest('[data-bn]');if(!b)return;
      const t=b.dataset.bn;
      bnav.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
      if(t==='toolsMenu'){
        if(nav){nav.classList.toggle('open');if(nav.classList.contains('open'))nav.scrollIntoView({behavior:'smooth',block:'start'})}
        return;
      }
      if(nav)nav.classList.remove('open');
      show(t);
    };
  }
})();


/* ---- Persistent Storage & IndexedDB Auto-Backup ---- */
(function(){
  if(navigator.storage&&navigator.storage.persist){navigator.storage.persist().catch(()=>{})}
  if(typeof indexedDB==='undefined')return;
  const DB='MersoVaultDB',STN='kv';
  const openDB=()=>new Promise((res,rej)=>{
    const req=indexedDB.open(DB,1);
    req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STN))req.result.createObjectStore(STN)};
    req.onsuccess=()=>res(req.result);
    req.onerror=()=>rej(req.error);
  });
  let _t=null;
  const syncNow=()=>{
    clearTimeout(_t);
    _t=setTimeout(()=>{
      const snap={};
      try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);snap[k]=localStorage.getItem(k)}}catch(e){return}
      if(!Object.keys(snap).length)return;
      openDB().then(db=>{
        const tx=db.transaction(STN,'readwrite');
        tx.objectStore(STN).put(snap,'ls_backup');
      }).catch(()=>{});
    },300);
  };
  window._idbSync=syncNow;
  window.addEventListener('pagehide',syncNow);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')syncNow()});
  document.addEventListener('change',syncNow,true);
  // Auto-restore if localStorage is empty (e.g., cleared by browser)
  let hasData=false;
  try{hasData=!!localStorage.getItem('prof')||!!localStorage.getItem('g:profiles')||!!localStorage.getItem('lmpE')}catch(e){}
  if(!hasData){
    openDB().then(db=>new Promise(res=>{
      const req=db.transaction(STN,'readonly').objectStore(STN).get('ls_backup');
      req.onsuccess=()=>res(req.result);
      req.onerror=()=>res(null);
    })).then(snap=>{
      if(snap&&typeof snap==='object'&&Object.keys(snap).length){
        Object.keys(snap).forEach(k=>{if(typeof snap[k]==='string')try{localStorage.setItem(k,snap[k])}catch(e){}});
        try{
          PID=localStorage.getItem('g:active')||'p1';
          profUI();pbar();renderNav();period();preg();dly('t');home();
          toast('اطلاعات پروفایل شما به‌صورت خودکار بازیابی شد.');
        }catch(e){}
      }
    }).catch(()=>{});
  }else{
    syncNow();
  }
})();


/* ---- Midwife Consultation Copy ID & Smart Telegram Link ---- */
(function(){
  const cp=$('#copyMidwifeId');
  if(cp){
    cp.onclick=()=>{
      const id='@midwife_soniya';
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(id).then(()=>toast('آیدی @midwife_soniya کپی شد.')).catch(()=>toast('آیدی: @midwife_soniya'));
      }else{
        const ta=document.createElement('textarea');ta.value=id;document.body.appendChild(ta);ta.select();
        try{document.execCommand('copy');toast('آیدی @midwife_soniya کپی شد.')}catch(e){toast('آیدی: @midwife_soniya')}
        document.body.removeChild(ta);
      }
    };
  }
  const tg=$('#tgConsultLink');
  if(tg){
    tg.onclick=e=>{
      const isMob=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||'');
      if(isMob){
        e.preventDefault();
        window.location.href='tg://resolve?domain=midwife_soniya';
        setTimeout(()=>{window.open('https://t.me/midwife_soniya','_blank','noopener,noreferrer')},900);
      }
    };
  }
})();


/* ---- Appointment request flow (confirmation by provider) ---- */
(function initConsultServices(){
  const form=$('#consultRequest');
  if(!form)return;
  const dateInput=$('#consultDate');
  if(dateInput){dateInput.min=iso(today());}
  document.addEventListener('click',e=>{
    const pick=e.target.closest('[data-service]');
    if(!pick)return;
    const sel=$('#consultService');
    if(sel)sel.value=pick.dataset.service||'';
    const box=$('#consultRequest');
    if(box){box.scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>$('#consultDate')?.focus(),250)}
  });
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const service=$('#consultService')?.value||'';
    const date=$('#consultDate')?.value||'';
    const time=$('#consultTime')?.value||'';
    const name=($('#consultName')?.value||'').trim();
    const phone=($('#consultPhone')?.value||'').trim();
    const note=($('#consultNote')?.value||'').trim();
    if(!service||!date||!time||!name||!phone||!note){toast('لطفاً همه فیلدهای ضروری را تکمیل کنید.');return}
    const phoneDigits=phone.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\\s-]/g,'');
    if(!/^09\d{9}$/.test(phoneDigits)){toast('شماره موبایل را با فرمت ۰۹xxxxxxxxx وارد کنید.');return}
    const dateLabel=typeof fmtShort==='function'?fmtShort(date):date;
    const message=['سلام، درخواست نوبت از سایت مِرسو دارم.','نوع خدمت: '+service,'تاریخ پیشنهادی: '+dateLabel,'بازه زمانی پیشنهادی: '+time,'نام: '+name,'شماره تماس: '+phoneDigits,'توضیحات: '+note,'توجه: این درخواست تا زمان تأیید ارائه‌دهنده، نوبت قطعی محسوب نمی‌شود.'].join('\n');
    const chatWindow=window.open('https://t.me/midwife_soniya','_blank','noopener,noreferrer');
    let copied=false;
    try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(message);copied=true}}catch(err){}
    if(copied){
      toast('متن درخواست کپی شد؛ آن را در گفت‌وگوی تلگرام ارسال کنید.');
    }else{
      const noteBox=$('#consultNote');
      if(noteBox){noteBox.value=message;noteBox.focus();noteBox.select()}
      toast('متن درخواست آماده شد؛ آن را کپی و در تلگرام ارسال کنید.');
    }
    if(!chatWindow)toast('تلگرام را باز کنید و متن درخواست را ارسال کنید.');
  });
})();;


/* ---- Women's health: PCOS symptom guide (education, not diagnosis) ---- */
(function initPCOSGuide(){
 const btn=document.getElementById('pcosAssess');
 if(!btn)return;
 btn.addEventListener('click',()=>{
  const cycle=document.getElementById('pcosCycle').value;
  const hair=document.getElementById('pcosHair').checked;
  const acne=document.getElementById('pcosAcne').checked;
  const scalp=document.getElementById('pcosScalp').checked;
  const weight=document.getElementById('pcosWeight').checked;
  const androgen=hair||acne||scalp;
  const out=document.getElementById('pcosResult');
  if(!cycle){out.innerHTML='<div class="warn">لطفاً وضعیت قاعدگی را انتخاب کنید.</div>';return;}
  let title='',body='';
  if(cycle==='irregular'||cycle==='few'){
   title='بهتر است برای ارزیابی وقت بگیرید.';
   body='نامنظمی قاعدگی می‌تواند علت‌های مختلفی داشته باشد؛ از جمله PCOS، اختلالات تیروئید، تغییر وزن، استرس و افزایش پرولاکتین. '+(androgen?'همراهی آن با علائم پوستی یا موهای زائد، بررسی PCOS را هم مهم می‌کند.':'حتی بدون علائم پوستی نیز بهتر است علت نامنظمی بررسی شود.');
  }else if(androgen){
   title='در صورت تداوم علائم، با پزشک مشورت کنید.';
   body='آکنه، موهای زائد یا کم‌پشتی مو به‌تنهایی به معنی PCOS نیستند. اگر این علائم جدید، پیشرونده یا آزاردهنده‌اند، ارزیابی علت‌های هورمونی و غیرهورمونی مفید است.';
  }else{
   title='از پاسخ‌ها نشانه واضحی برای نگرانی فوری دیده نمی‌شود.';
   body='این نتیجه PCOS را رد نمی‌کند. اگر علامت دیگری دارید، قاعدگی تغییر کرده یا نگرانی‌تان ادامه دارد، برای ارزیابی فردی مراجعه کنید.';
  }
  out.innerHTML='<div class="res"><b>'+title+'</b><p>'+body+'</p><p class="hint">این ابزار غربالگری تشخیصی نیست. تشخیص PCOS نیازمند بررسی بالینی و کنار گذاشتن علت‌های مشابه است.</p></div>';
 });
})();


/* ---- Women's health: breast symptom guide (live, per-symptom guidance) ---- */
(function initBreastGuide(){
 const btn=document.getElementById('breastAssess');
 const out=document.getElementById('breastResult');
 if(!out)return;
 const ids=['brLump','brAxilla','brSkin','brNipple','brDischarge','brPain','brRed','brFever'];
 const checked=id=>!!document.getElementById(id)?.checked;
 const links=(urgent)=>'<div class="breast-contact-links" style="display:flex;gap:7px;flex-wrap:wrap;margin-top:9px"><a class="consult-btn cb-bale" href="https://ble.ir/midwife_soniya" target="_blank" rel="noopener noreferrer" style="font-size:11px;padding:6px 10px;border-radius:10px">'+(urgent?'هماهنگی غیر اورژانسی در بله':'درخواست ویزیت در بله')+'</a><a class="consult-btn cb-tg" href="https://t.me/midwife_soniya" target="_blank" rel="noopener noreferrer" style="font-size:11px;padding:6px 10px;border-radius:10px">'+(urgent?'پیام غیر اورژانسی در تلگرام':'مشاوره در تلگرام')+'</a></div>';
 const rules={
  brLump:{title:'توده یا ضخیم‌شدن تازه در پستان',level:'معاینه حضوری در اولین فرصت نزدیک',cls:'warn',body:'هر توده یا ضخیم‌شدن تازه باید با معاینه پزشک بررسی شود؛ بیشتر توده‌ها خوش‌خیم‌اند، اما از روی لمس یا این فرم نمی‌توان علت را مشخص کرد. برای ارزیابی حضوری وقت بگیرید و آن را به چرخه بعدی پریود موکول نکنید.',note:'برحسب سن و معاینه ممکن است سونوگرافی، ماموگرافی تشخیصی یا نمونه‌برداری درخواست شود.'},
  brAxilla:{title:'توده یا تورم تازه در زیربغل',level:'معاینه حضوری در اولین فرصت نزدیک',cls:'warn',body:'توده یا تورم جدید زیربغل می‌تواند علت‌های مختلفی از جمله غدد لنفاوی واکنشی داشته باشد، اما باید همراه با معاینه پستان و ناحیه زیربغل بررسی شود.',note:'اگر همراه تب، قرمزی، گرمی یا درد واضح است، ارزیابی همان روز مناسب‌تر است.'},
  brSkin:{title:'فرورفتگی، پوست پرتقالی یا تغییر تازه اندازه و شکل پستان',level:'معاینه حضوری سریع',cls:'warn',body:'فرورفتگی یا جمع‌شدن پوست، ضخیم‌شدن موضعی، تغییر جدید اندازه یا شکل یک پستان یا قرمزی/پوسته‌ریزی پایدار باید معاینه شود. این تغییرات همیشه به معنی سرطان نیستند، ولی نباید نادیده گرفته شوند.',note:'اگر تغییر پوست با گرمی، تورم، درد یا تب همراه است، همان روز ارزیابی حضوری شوید.'},
  brNipple:{title:'فرورفتگی تازه یا زخم و راش ماندگار نوک پستان',level:'معاینه حضوری در اولین فرصت نزدیک',cls:'warn',body:'فرورفتگی جدید نوک پستان، تغییر جهت آن، زخم یا راش/پوسته‌ریزی ماندگار اطراف نوک پستان نیازمند معاینه است؛ به‌خصوص اگر فقط یک طرف را درگیر کرده یا قبلاً وجود نداشته است.',note:'اگر این حالت از مدت‌ها قبل وجود داشته و تغییری نکرده، فوریت ممکن است کمتر باشد؛ تغییر تازه باید بررسی شود.'},
  brDischarge:{title:'ترشح خودبه‌خودی از نوک پستان',level:'معاینه حضوری در اولین فرصت نزدیک',cls:'warn',body:'ترشح خودبه‌خودی، به‌ویژه اگر خونی یا شفاف، یک‌طرفه یا از یک مجرا باشد، باید توسط پزشک بررسی شود. ترشح شیری در بارداری یا شیردهی می‌تواند فیزیولوژیک باشد، اما ترشح جدید یا غیرمعمول نیز نیاز به ارزیابی دارد.',note:'برای بررسی ترشح، نوک پستان را مرتب فشار ندهید؛ رنگ، یک‌طرفه یا دوطرفه بودن و خودبه‌خودی بودن آن را یادداشت کنید.'},
  brPain:{title:'درد تازه، موضعی یا ماندگار پستان و زیربغل',level:'ویزیت پزشکی در صورت تداوم یا تشدید',cls:'res',body:'درد پستان به‌تنهایی معمولاً نشانه سرطان نیست و علل خوش‌خیم شایعی دارد. اگر درد جدید، موضعی، ماندگار، رو به تشدید یا مختل‌کننده فعالیت روزانه است، برای معاینه وقت بگیرید؛ به‌خصوص اگر تغییر دیگری هم وجود دارد.',note:'اگر درد با قرمزی، گرمی، تورم یا تب همراه شد، ارزیابی همان روز لازم است.'},
  brRed:{title:'قرمزی، گرمی، تورم یا درد واضح یک پستان',level:'ارزیابی حضوری همان روز',cls:'warn',body:'این ترکیب می‌تواند با التهاب یا عفونت پستان و گاهی آبسه دیده شود؛ در شیردهی شایع‌تر است اما محدود به شیردهی نیست. امروز برای معاینه حضوری مراجعه کنید، به‌خصوص اگر علائم سریع شروع شده یا رو به بدترشدن‌اند.',note:'اگر بدحالی شدید، گیجی، غش یا ضعف قابل‌توجه دارید، مستقیماً به اورژانس مراجعه کنید. پیام آنلاین نباید مراجعه را به تأخیر بیندازد.'},
  brFever:{title:'تب، لرز یا احساس ناخوشی عمومی',level:'بسته به علائم همراه، ارزیابی همان روز',cls:'warn',body:'اگر تب یا لرز همراه درد، قرمزی، گرمی، تورم یا توده دردناک پستان است، همان روز معاینه شوید؛ احتمال عفونت یا آبسه باید بررسی شود. اگر تب به علامت پستانی مربوط نیست، علت تب نیز به ارزیابی جداگانه نیاز دارد.',note:'در بدحالی شدید، گیجی، غش، تنگی نفس یا ضعف شدید، اورژانس را انتخاب کنید؛ منتظر پاسخ بله یا تلگرام نمانید.'}
 };
 function render(){
  const selected=ids.filter(checked);
  if(!selected.length){
   out.innerHTML='<p class="hint">با انتخاب هر علامت، راهنمای اختصاصی آن در این قسمت ظاهر می‌شود.</p>';
   return;
  }
  const hasUrgent=selected.includes('brRed')||selected.includes('brFever');
  let html='';
  if(hasUrgent){
   html+='<div class="warn"><b>توجه به فوریت:</b> به‌دلیل انتخاب قرمزی/گرمی/تورم پستان یا تب، در صورت وجود علائم عفونت پستان ارزیابی حضوری همان روز لازم است. در بدحالی شدید به اورژانس مراجعه کنید؛ مشاوره آنلاین را جایگزین مراجعه نکنید.</div>';
  }else if(selected.some(id=>['brLump','brAxilla','brSkin','brNipple','brDischarge'].includes(id))){
   html+='<div class="res"><b>اقدام پیشنهادی:</b> یک یا چند تغییر تازه پستان انتخاب شده است. برای معاینه حضوری در اولین فرصت نزدیک وقت بگیرید؛ این فرم نمی‌تواند علت را تشخیص دهد.</div>';
  }
  html+='<h3 style="margin:12px 0 6px">راهنمای هر علامت انتخاب‌شده</h3>';
  selected.forEach(id=>{
   const r=rules[id],urgent=(id==='brRed'||id==='brFever');
   html+='<div class="step" style="margin:9px 0"><b>'+r.title+'</b><div class="pill '+(urgent?'p-vh':id==='brPain'?'p-hi':'p-hi')+'">'+r.level+'</div><p style="margin:7px 0">'+r.body+'</p><p class="hint" style="margin:4px 0">'+r.note+'</p><p class="hint" style="margin:6px 0 0">'+(urgent?'این لینک‌ها فقط برای هماهنگی غیر اورژانسی هستند و نباید مراجعه حضوری را عقب بیندازند.':'برای هماهنگی ویزیت یا مشاوره غیر اورژانسی می‌توانید از این راه‌ها استفاده کنید؛ پیام آنلاین جایگزین معاینه نیست.')+'</p>'+links(urgent)+'</div>';
  });
  html+='<p class="hint">این راهنما فقط سطح اقدام را پیشنهاد می‌کند و سرطان یا بیماری دیگری را تشخیص یا رد نمی‌کند. حتی اگر علامت با انتخاب تیک برطرف شد، اگر تغییر تازه یا پایدار است، ارزیابی پزشکی را پیگیری کنید.</p>';
  out.innerHTML=html;
 }
 ids.forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('change',render)});
 if(btn)btn.addEventListener('click',render);
 render();
})();


/* MERSO_UPDATE_CENTER_V1 */
(()=>{
  const RELEASE_URL='./app-update.json';
  const VERSION_KEY='merso_applied_release';
  const DISMISS_KEY='merso_update_dismissed_session';
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const addStyle=()=>{
    if(document.getElementById('merso-update-style'))return;
    const st=document.createElement('style');st.id='merso-update-style';
    st.textContent="#merso-update-card{position:fixed;z-index:99999;inset:auto 14px 18px 14px;max-width:560px;margin:auto;background:#fff;border:1px solid #ead7e4;border-radius:20px;box-shadow:0 14px 48px #35132935;padding:18px;color:#30212d;font-family:inherit;direction:rtl}#merso-update-card .mu-top{display:flex;align-items:center;gap:11px;margin-bottom:10px}#merso-update-card .mu-icon{width:42px;height:42px;border-radius:14px;background:#f8e8f1;display:grid;place-items:center;font-size:23px}#merso-update-card .mu-title{font-size:17px;font-weight:800}#merso-update-card .mu-sub{font-size:12px;color:#766574;margin-top:3px}#merso-update-card ul{padding-right:22px;margin:10px 0 14px;line-height:1.9;font-size:13px}#merso-update-card .mu-actions{display:flex;gap:8px;flex-wrap:wrap}#merso-update-card button{border:0;border-radius:12px;padding:11px 15px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}#merso-update-card .mu-primary{background:#7a2e5c;color:white;flex:1}#merso-update-card .mu-later{background:#f5edf2;color:#624a5b}#merso-update-card .mu-version{font-size:11px;color:#897987;margin-top:10px}@media(min-width:600px){#merso-update-card{left:22px;right:auto;width:calc(100% - 44px)}}";
    document.head.appendChild(st);
  };
  const show=release=>{
    if(document.getElementById('merso-update-card'))return;
    addStyle();
    const changes=Array.isArray(release.changes)?release.changes:[];
    const card=document.createElement('section');
    card.id='merso-update-card';card.setAttribute('role','dialog');card.setAttribute('aria-live','polite');card.setAttribute('aria-label','بروزرسانی جدید مرسو');
    card.innerHTML='<div class="mu-top"><div class="mu-icon">✨</div><div><div class="mu-title">'+esc(release.title||'مرسو بروزرسانی شد!')+'</div><div class="mu-sub">'+esc(release.date_label||'نسخه جدید آماده است')+'</div></div></div><div style="font-size:13px;line-height:1.8">'+esc(release.summary||'امکانات و محتوای تازه به مرسو اضافه شده است.')+'</div>'+(changes.length?'<ul>'+changes.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+'<div class="mu-actions"><button type="button" class="mu-primary" id="merso-update-now">دریافت نسخه جدید</button><button type="button" class="mu-later" id="merso-update-later">فعلاً نه</button></div><div class="mu-version">نسخه '+esc(release.version||'جدید')+' · مرسو</div>';
    document.body.appendChild(card);
    card.querySelector('#merso-update-later').addEventListener('click',()=>{
      try{sessionStorage.setItem(DISMISS_KEY,release.version||'latest')}catch(e){}
      card.remove();
    });
    card.querySelector('#merso-update-now').addEventListener('click',()=>{
      try{localStorage.setItem(VERSION_KEY,release.version||'latest')}catch(e){}
      const b=card.querySelector('#merso-update-now');b.disabled=true;b.textContent='در حال دریافت نسخه جدید…';
      const u=new URL(location.href);u.searchParams.set('merso_refresh',String(Date.now()));
      location.replace(u.toString());
    });
  };
  const check=async()=>{
    try{
      const res=await fetch(RELEASE_URL+'?t='+Date.now(),{cache:'no-store',credentials:'same-origin'});
      if(!res.ok)return;
      const release=await res.json();
      if(!release.version)return;
      let applied='',dismissed='';
      try{applied=localStorage.getItem(VERSION_KEY)||'';dismissed=sessionStorage.getItem(DISMISS_KEY)||''}catch(e){}
      if(applied!==release.version && dismissed!==release.version)show(release);
    }catch(e){}
  };
  if('serviceWorker' in navigator){
    window.addEventListener('load',()=>{
      navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'})
        .then(reg=>reg.update()).catch(()=>{});
    },{once:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',check,{once:true});
  else check();
})();
