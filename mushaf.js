/* DARAJA «Мусхаф» — draft, owner-only for now.
   Pages follow the Madani mushaf (604 pages; page starts from Tanzil metadata in qr/mp.json).
   Night (navy/gold) and Paper themes, optional tajweed colours (same rules as the reciters' text),
   tap an ayah: translation, Husary per ayah (everyayah), repeat ×3, to the end of the page, ★, bookmark.
   Reading plan (khatm in N days), daily wird, streak, 30-juz progress. A page counts as read after 20 s on it. */
(()=>{
const H=window.MSH,{esc,haptic,toast,save,render}=H,S=H.S;
const T={
 ru:{rtT:'Чтение засчитается через 5 минут · {m} из {n} мин',auTap:'Нажмите ▶ ещё раз',lsT:'Слушать',lsFrom:'С аята',lsTo:'По аят',lsThis:'Этот аят',lsPage:'До конца страницы',lsSur:'До конца суры',lsRepA:'Повтор каждого аята',lsRepAll:'Повтор отрывка',lsGap:'Пауза между повторами',lsSec:'с',lsRate:'Скорость',lsHide:'Скрыть текст (проверить себя)',lsHideS:'нажмите на аят, чтобы увидеть',lsGo:'Слушать',lsAy:'аят',lsRp:'повтор',lsLast:'Здесь вы остановились',t:'Мусхаф',draft:'Черновик · видно только вам',cont:'Продолжить',pg:'стр.',juz:'джуз',read:'Читать',today:'Сегодня',of:'из',
  wird:'Вирд на сегодня',streak:'дн. подряд',plan:'Хатм по плану',planS:'Выберите срок — приложение разделит 604 страницы по дням',
  days:'дней',perDay:'стр. в день',until:'закончите к',hatm:'Хатм',hatmN:'Хатм №',done:'завершено',idx:'Оглавление',suras:'Суры',juzs:'Джузы',
  search:'Поиск суры',ay:'аятов',fav:'Избранные суры',favE:'Нажмите ☆ у суры в оглавлении — она появится здесь',my:'Мои аяты',myE:'Нажмите на аят и ★ — он сохранится здесь',
  bm:'Закладка',bmSet:'Закладка поставлена',pages:'Страницы',lenta:'Лента',tr:'Перевод',tj:'Таджвид',night:'Ночь',paper:'Бумага',size:'Шрифт',
  listen:'Слушать',rep3:'×3',toEnd:'До конца страницы',slow:'Медленнее',copy:'Скопировать',copied:'Скопировано',star:'В мои аяты',unstar:'Убрать из моих',
  husary:'Хусари',trLoad:'Загружаю перевод…',trErr:'Нет связи — перевод не загрузился',auErr:'Нет связи — звук не загрузился',
  credit:'Чтение Корана · +8',hatmDone:'Хатм завершён',hatmDoneS:'Машаллах! Вы прочитали весь Коран',newHatm:'Начать новый хатм',
  left:'осталось',pagesRead:'прочитано',noPlan:'без срока',change:'Изменить',close:'Закрыть',hint:'Листайте пальцем: вправо — следующая страница',repN:'повтор',
  sura:'сура',ayah:'аят',setPlan:'Выбрать',startHere:'Начать отсюда'},
 az:{rtT:'Oxu 5 dəqiqədən sonra sayılacaq · {m}/{n} dəq',auTap:'▶ düyməsinə yenidən basın',lsT:'Dinlə',lsFrom:'Ayədən',lsTo:'Ayəyədək',lsThis:'Bu ayə',lsPage:'Səhifənin sonunadək',lsSur:'Surənin sonunadək',lsRepA:'Hər ayənin təkrarı',lsRepAll:'Hissənin təkrarı',lsGap:'Təkrarlar arası fasilə',lsSec:'san',lsRate:'Sürət',lsHide:'Mətni gizlət (özünü yoxla)',lsHideS:'görmək üçün ayəyə basın',lsGo:'Dinlə',lsAy:'ayə',lsRp:'təkrar',lsLast:'Burada dayanmışdınız',t:'Mushaf',draft:'Qaralama · yalnız sizə görünür',cont:'Davam et',pg:'səh.',juz:'cüz',read:'Oxu',today:'Bu gün',of:'/',
  wird:'Bu günün virdi',streak:'gün ardıcıl',plan:'Planlı xətm',planS:'Müddəti seçin — 604 səhifə günlərə bölünəcək',
  days:'gün',perDay:'səh. gündə',until:'bitmə tarixi',hatm:'Xətm',hatmN:'Xətm №',done:'tamamlandı',idx:'Mündəricat',suras:'Surələr',juzs:'Cüzlər',
  search:'Surə axtar',ay:'ayə',fav:'Seçilmiş surələr',favE:'Mündəricatda surənin yanındakı ☆ düyməsinə basın',my:'Ayələrim',myE:'Ayəyə basın və ★ — burada saxlanacaq',
  bm:'Əlfəcin',bmSet:'Əlfəcin qoyuldu',pages:'Səhifələr',lenta:'Lent',tr:'Tərcümə',tj:'Təcvid',night:'Gecə',paper:'Kağız',size:'Şrift',
  listen:'Dinlə',rep3:'×3',toEnd:'Səhifənin sonunadək',slow:'Yavaş',copy:'Kopyala',copied:'Kopyalandı',star:'Ayələrimə',unstar:'Ayələrimdən sil',
  husary:'Husari',trLoad:'Tərcümə yüklənir…',trErr:'İnternet yoxdur — tərcümə yüklənmədi',auErr:'İnternet yoxdur — səs yüklənmədi',
  credit:'Quran oxumaq · +8',hatmDone:'Xətm tamamlandı',hatmDoneS:'Maşallah! Bütün Quranı oxudunuz',newHatm:'Yeni xətmə başla',
  left:'qalıb',pagesRead:'oxunub',noPlan:'müddətsiz',change:'Dəyiş',close:'Bağla',hint:'Barmağınızla sürüşdürün: sağa — növbəti səhifə',repN:'təkrar',
  sura:'surə',ayah:'ayə',setPlan:'Seç',startHere:'Buradan başla'},
 en:{rtT:'Reading counts after 5 minutes · {m} of {n} min',auTap:'Tap ▶ again',lsT:'Listen',lsFrom:'From ayah',lsTo:'To ayah',lsThis:'This ayah',lsPage:'To end of page',lsSur:'To end of surah',lsRepA:'Repeat each ayah',lsRepAll:'Repeat passage',lsGap:'Pause between repeats',lsSec:'s',lsRate:'Speed',lsHide:'Hide text (test yourself)',lsHideS:'tap an ayah to reveal it',lsGo:'Listen',lsAy:'ayah',lsRp:'repeat',lsLast:'You stopped here',t:'Mushaf',draft:'Draft · only you see this',cont:'Continue',pg:'p.',juz:'juz',read:'Read',today:'Today',of:'of',
  wird:'Today\u2019s wird',streak:'days in a row',plan:'Khatm plan',planS:'Pick a period — the 604 pages are split across the days',
  days:'days',perDay:'pages a day',until:'finish by',hatm:'Khatm',hatmN:'Khatm #',done:'done',idx:'Contents',suras:'Surahs',juzs:'Juz',
  search:'Search surah',ay:'ayahs',fav:'Favourite surahs',favE:'Tap ☆ next to a surah in Contents to add it here',my:'My ayahs',myE:'Tap an ayah and ★ to save it here',
  bm:'Bookmark',bmSet:'Bookmark set',pages:'Pages',lenta:'Scroll',tr:'Translation',tj:'Tajweed',night:'Night',paper:'Paper',size:'Font',
  listen:'Listen',rep3:'×3',toEnd:'To end of page',slow:'Slower',copy:'Copy',copied:'Copied',star:'Save to my ayahs',unstar:'Remove from mine',
  husary:'Husary',trLoad:'Loading translation…',trErr:'No connection — translation not loaded',auErr:'No connection — audio not loaded',
  credit:'Reading the Quran · +8',hatmDone:'Khatm complete',hatmDoneS:'MashaAllah! You have read the whole Quran',newHatm:'Start a new khatm',
  left:'left',pagesRead:'read',noPlan:'no deadline',change:'Change',close:'Close',hint:'Swipe: to the right — next page',repN:'repeat',
  sura:'surah',ayah:'ayah',setPlan:'Choose',startHere:'Start here'}};
const L=()=>T[S().lang]||T.ru;
const FZ=[30,36,42,48,56],NP=604,AUD='https://api.daraja.workers.dev/qa/Husary_64kbps/',AUD2='https://everyayah.com/data/Husary_64kbps/';
const ad=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
let Q=null,MP=null,TR={},ld=null;
function load(){if(Q&&MP)return Promise.resolve();if(!ld)ld=Promise.all([H.quran(),fetch('qr/mp.json').then(r=>{if(!r.ok)throw 0;return r.json()})]).then(([q,m])=>{Q=q;MP=m}).catch(e=>{ld=null;throw e});return ld}
/* ---------- state ---------- */
function st(){const s=S();if(!s.mush||typeof s.mush!=='object')s.mush={p:1,h:{n:1,st:H.today(),d:30,r:''},hc:0,f:[],a:[],th:'n',fz:1,md:'pg',tr:0,dl:{}};const m=s.mush;if(!m.h||typeof m.h!=='object')m.h={n:1,st:H.today(),d:30,r:''};if(typeof m.h.r!=='string')m.h.r='';if(!m.dl||typeof m.dl!=='object')m.dl={};if(!Array.isArray(m.f))m.f=[];if(!Array.isArray(m.a))m.a=[];if(!(m.p>=1&&m.p<=604))m.p=1;m.p=Math.round(m.p);if(m.lp&&typeof m.lp!=='object')delete m.lp;if(m.la&&!/^\d+:\d+$/.test(m.la))delete m.la;return m}
const isRead=p=>st().h.r.charAt(p-1)==='1';
function setRead(p){const h=st().h;let r=h.r.padEnd(NP,'0');if(r.charAt(p-1)==='1')return false;r=r.slice(0,p-1)+'1'+r.slice(p);h.r=r.replace(/0+$/,'');return true}
const readCnt=()=>{const r=st().h.r;let n=0;for(const c of r)if(c==='1')n++;return n};
const dayDiff=(a,b)=>Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/864e5);
function planInfo(){const m=st(),h=m.h,done=readCnt(),left=NP-done;const el=h.d?Math.max(0,dayDiff(h.st,H.today())):0;const dl=h.d?Math.max(1,h.d-el):0;
  const todayN=m.dl[H.today()]||0;const need=h.d?Math.ceil((left+todayN)/dl):0;return {done,left,need,todayN,end:h.d?H.addD(h.st,h.d-1):''}}
function streak(){const m=st();let d=H.today(),n=0;if(!m.dl[d])d=H.addD(d,-1);while(m.dl[d]){n++;d=H.addD(d,-1)}return n}
/* ---------- mushaf geometry ---------- */
const cmp=(a,b)=>a[0]-b[0]||a[1]-b[1];
function pageOf(s,a){let lo=0,hi=NP-1;while(lo<hi){const mid=(lo+hi+1)>>1;if(cmp(MP.p[mid],[s,a])<=0)lo=mid;else hi=mid-1}return lo+1}
function pageAyat(p){const a=MP.p[p-1],b=p<NP?MP.p[p]:[115,1];const out=[];let s=a[0],i=a[1];while(cmp([s,i],b)<0){out.push([s,i]);i++;if(i>Q[s-1].length){s++;i=1;if(s>114)break}}return out}
const juzOf=p=>{let j=0;for(let k=0;k<30;k++)if(pageOf(MP.j[k][0],MP.j[k][1])<=p)j=k;return j+1};
const juzPages=k=>{const a=pageOf(MP.j[k][0],MP.j[k][1]),b=k<29?pageOf(MP.j[k+1][0],MP.j[k+1][1])-1:NP;return [a,b]};
const surName=s=>H.sur(s),surAr=s=>H.surAr(s);
/* ---------- style ---------- */
const css=`#msW{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;--bg:#0B1530;--card:#142245;--gold:#E8C46A;--mut:#A9B8D8;--ink:#F2F6FF;--txt:#EDE6D2;--pg:#0F1B3A;--ln:#24345E;--hl:rgba(110,155,255,.22);background:var(--bg);color:var(--ink);font-family:inherit;-webkit-user-select:none;user-select:none}
#msW.p{--bg:#F5EEDC;--card:#FFFBF0;--gold:#8C6A22;--mut:#6B5C3A;--ink:#2A2110;--txt:#1E170A;--pg:#FFFBF0;--ln:#E4D2A4;--hl:rgba(47,107,255,.14)}
#msW .mst{display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 8px}
#msW .mst b{flex:1;font-size:16px;text-align:center;line-height:1.2}#msW .mst small{display:block;color:var(--mut);font-size:12px;font-weight:400}
#msW .mib{min-width:40px;height:40px;border-radius:20px;border:1px solid var(--ln);background:transparent;color:var(--ink);font-size:15px;padding:0 10px;font-family:inherit}
#msW .mib.on{background:var(--gold);color:var(--bg);border-color:var(--gold)}
#msW .msbx{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:4px 8px calc(env(safe-area-inset-bottom,0px) + 90px)}
#msW .mcard{background:var(--card);border-radius:20px;padding:16px;margin:0 0 12px}
#msW .mh{font-size:12px;color:var(--gold);font-weight:700;letter-spacing:1px;margin:16px 2px 8px}
#msW .mbtn{display:flex;align-items:center;justify-content:center;height:48px;border-radius:24px;border:0;background:var(--gold);color:var(--bg);font-weight:700;font-size:16px;width:100%;font-family:inherit}
#msW .mbtn.g{background:transparent;border:1px solid var(--ln);color:var(--ink)}
#msW .mjz{display:flex;gap:2px;margin:12px 0 8px}#msW .mjz i{flex:1;height:14px;border-radius:2px;background:var(--ln);position:relative;overflow:hidden}#msW .mjz i b{position:absolute;inset:0;background:var(--gold)}
#msW .mrow{display:flex;align-items:center;gap:12px;padding:12px 14px;background:var(--card);border-radius:16px;margin-bottom:8px;width:100%;border:0;color:var(--ink);text-align:start;font-family:inherit;font-size:15px}
#msW .mrow .n{color:var(--gold);font-weight:700;width:26px;text-align:center;flex:none}#msW .mrow .x{flex:1;min-width:0}#msW .mrow small{display:block;color:var(--mut);font-size:12px}
#msW .mrow .ar{font-family:Sch,serif;color:var(--gold);font-size:20px;direction:rtl}
#msW .mstar{background:transparent;border:0;color:var(--gold);font-size:22px;padding:4px 6px;flex:none}
#msW .mseg{display:flex;gap:6px;margin:0 0 10px;flex-wrap:wrap}#msW .mseg button{padding:7px 13px;border-radius:999px;border:0;background:var(--card);color:var(--mut);font-size:13px;font-family:inherit}#msW .mseg button.on{background:var(--gold);color:var(--bg)}
#msW .msrch{width:100%;height:42px;border-radius:12px;border:1px solid var(--ln);background:var(--card);color:var(--ink);padding:0 12px;font-size:15px;margin-bottom:10px;font-family:inherit}
#msW .mpg{background:var(--pg);border:1px solid var(--ln);border-radius:18px;padding:10px 10px 8px;color:var(--txt)}
#msW.p .mpg{border:2px solid var(--gold);border-radius:6px;box-shadow:inset 0 0 0 4px var(--pg),inset 0 0 0 5px #1F5E4B}
#msW .mhdx{display:flex;justify-content:space-between;font-family:Sch,serif;font-size:13px;color:var(--mut);direction:rtl;margin-bottom:2px}
#msW .msu{text-align:center;margin:22px 0 8px;padding-top:14px;border-top:1px dashed color-mix(in srgb,var(--gold) 45%,transparent);scroll-margin-top:10px}.mpg>.msu:first-of-type,.mhdx+.msu{margin-top:6px;border-top:0;padding-top:0}.msu small{display:block;margin-top:6px;font-size:13px;color:var(--mut);font-family:inherit}.msu.fl span{animation:msfl 1.6s ease 2}@keyframes msfl{50%{box-shadow:0 0 0 6px color-mix(in srgb,var(--gold) 35%,transparent)}}#msW .msu span{display:inline-block;font-family:Sch,serif;padding:6px 34px;border:1.5px solid var(--gold);border-radius:14px;color:var(--gold);font-size:24px}
#msW.p .msu span{border:1.5px solid var(--gold);border-radius:20px;background:linear-gradient(90deg,#E9DDB8,#FFF6DC,#E9DDB8);color:#1F5E4B;padding:2px 40px}
#msW .mbs{font-family:Sch,serif;text-align:center;direction:rtl;font-size:calc(var(--fz)*.9);line-height:2}
#msW .mqx{font-family:Sch,serif;direction:rtl;text-align:justify;text-align-last:center;font-size:var(--fz);line-height:2.25;word-spacing:.04em}
#msW .mqx.ln{text-align:right;text-align-last:right}
#msW .mA{border-radius:6px;cursor:pointer;-webkit-tap-highlight-color:transparent}#msW .mA.sel,#msW .mA.play{background:var(--hl)}
#msW .mN{display:inline-flex;min-width:1.05em;height:1.05em;border-radius:.6em;border:1px solid var(--gold);color:var(--gold);font-size:.62em;align-items:center;justify-content:center;vertical-align:middle;margin:0 3px;padding:0 3px;font-family:Sch,serif}
#msW .mli{padding:10px 2px;border-bottom:1px solid var(--ln)}#msW .mli .mqx{text-align:right;text-align-last:right;line-height:2}
#msW .mtr{font-size:14px;line-height:1.5;color:var(--mut);direction:ltr;text-align:start;font-family:inherit}
#msW .mpn{text-align:center;font-family:Sch,serif;color:var(--mut);font-size:13px;margin-top:4px}
#msW .mrt{text-align:center;color:var(--mut);font-size:12px;margin:8px 0 0;min-height:1em}.mnav{display:flex;justify-content:space-between;align-items:center;margin:12px 0 0;color:var(--mut);font-size:13px}#msW .mnav button{background:var(--card);border:0;color:var(--ink);border-radius:20px;height:40px;padding:0 16px;font-family:inherit;font-size:14px}
#msW .mpanx{position:absolute;left:0;right:0;bottom:0;background:var(--card);border-radius:24px 24px 0 0;padding:10px 16px calc(env(safe-area-inset-bottom,0px) + 14px);box-shadow:0 -10px 30px rgba(0,0,0,.35);max-height:70vh;overflow-y:auto;z-index:2}
#msW .mpanx .grab{width:40px;height:5px;border-radius:3px;background:var(--ln);margin:0 auto 10px}
#msW .mpb{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}#msW .mpb button{height:46px;border-radius:14px;border:0;background:var(--bg);color:var(--ink);font-size:13px;font-family:inherit}#msW .mpb button.on,#msW .mpb button.pri{background:var(--gold);color:var(--bg);font-weight:700}
#msW .mpl{position:absolute;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 12px);background:var(--card);border-radius:20px;padding:10px 12px;display:flex;align-items:center;gap:10px;box-shadow:0 6px 24px rgba(0,0,0,.35);z-index:1}
#msW .mpl .pp{width:44px;height:44px;border-radius:22px;border:0;background:var(--gold);color:var(--bg);font-size:16px;flex:none}#msW .mpl .x{flex:1;min-width:0;font-size:14px}#msW .mpl small{display:block;color:var(--mut);font-size:12px}
#msW .mpl .c{background:transparent;border:0;color:var(--mut);font-size:18px;padding:6px}
#msW .mset{position:absolute;right:12px;top:calc(env(safe-area-inset-top,0px) + 58px);background:var(--card);border-radius:18px;padding:12px;z-index:3;box-shadow:0 10px 30px rgba(0,0,0,.4);width:250px}
#msW .mset .mseg{margin:6px 0 10px}#msW .mset small{color:var(--mut);font-size:12px}
#msW .mplan{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}#msW .mplan button{border:0;border-radius:14px;padding:12px 4px;background:var(--bg);color:var(--ink);font-family:inherit}#msW .mplan button.on{background:var(--gold);color:var(--bg)}#msW .mplan b{display:block;font-size:20px}
.mslg{margin-top:10px}
#msW .mls{max-height:82vh;overflow-y:auto}#msW .mls>small{display:block;color:var(--mut);font-size:12px;margin:12px 2px 6px}#msW .mls .mseg{margin:0}
#msW .mlr{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}#msW .mlr small{display:block;color:var(--mut);font-size:12px;margin:0 2px 6px}
#msW .mstp{display:flex;align-items:center;background:var(--bg);border-radius:14px;height:48px}#msW .mstp button{width:48px;height:48px;border:0;background:none;color:var(--gold);font-size:24px}#msW .mstp button:disabled{opacity:.25}#msW .mstp b{flex:1;text-align:center;font-size:20px}
#msW .mchips{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}#msW .mchips button{border:1px solid var(--ln);background:none;color:var(--ink);border-radius:14px;padding:7px 12px;font:inherit;font-size:13px}#msW .mchips button.on{background:var(--gold);color:var(--bg);border-color:var(--gold)}
#msW .mtg{display:flex;align-items:center;gap:10px;width:100%;margin-top:14px;background:var(--bg);border:0;border-radius:14px;padding:12px;color:var(--ink);text-align:start;font:inherit}#msW .mtg span{flex:1}#msW .mtg b{display:block;font-size:14px;font-weight:600}#msW .mtg small{color:var(--mut);font-size:12px}
#msW .mtg i{width:44px;height:26px;border-radius:13px;background:var(--ln);position:relative;flex:none}#msW .mtg i:after{content:'';position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:10px;background:#fff;transition:left .2s}#msW .mtg i.on{background:var(--gold)}#msW .mtg i.on:after{left:21px}
#msW .mgo{width:100%;height:54px;margin-top:14px;border:0;border-radius:16px;background:var(--gold);color:var(--bg);font:inherit;font-size:17px;font-weight:700}
#msW .mst,#msW .mnav,#msW .mslg{transition:opacity .35s}#msW.quiet .mst,#msW.quiet .mnav,#msW.quiet .mslg{opacity:0;pointer-events:none}
#msW.hid .mA:not(.show):not(.play){filter:blur(7px);opacity:.7}#msW.hid .mA{transition:filter .25s}
#msW .mA.last{background:rgba(212,175,55,.18);border-radius:8px}

#msW .mttl{background:var(--card);border:1px solid var(--ln);color:var(--ink);border-radius:16px;padding:6px 14px;font:inherit;font-size:16px;font-weight:700;max-width:100%;line-height:1.2}#msW .mttl small{display:block;color:var(--mut);font-size:12px;font-weight:400}#msW .mcar{color:var(--gold);font-size:12px}
#msW .mpk{position:absolute;inset:0;background:var(--bg);z-index:5;display:flex;flex-direction:column}
#msW .mpk .mpkl{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 14px calc(env(safe-area-inset-bottom,0px) + 30px)}
#msW .mpkh{padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 8px;display:flex;flex-direction:column;gap:8px}
#msW .msu2{display:flex;align-items:center;gap:12px;padding:12px 14px;background:var(--card);border-radius:16px;margin-bottom:8px;width:100%;border:0;color:var(--ink);text-align:start;font:inherit;font-size:16px;min-height:60px}
#msW .msu2.cur{outline:2px solid var(--gold)}#msW .msu2 .n{color:var(--gold);font-weight:700;width:30px;text-align:center;flex:none}#msW .msu2 .x{flex:1;min-width:0}#msW .msu2 small{display:block;color:var(--mut);font-size:12px}
#msW .msu2 .ar{font-family:Sch,serif;color:var(--gold);font-size:22px;direction:rtl}
#msW .mjg{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}#msW .mjg button{height:56px;border-radius:14px;border:0;background:var(--card);color:var(--ink);font:inherit;font-size:17px;font-weight:700}#msW .mjg button small{display:block;font-size:10px;color:var(--mut);font-weight:400}#msW .mjg button.cur{background:var(--gold);color:var(--bg)}#msW .mjg button.cur small{color:var(--bg);opacity:.8}#msW .mjg button small{font-size:11px}
#msW.p .mslg .tjch{background:#fff;color:#2A2110}
body:has(#msW) #sheetW{z-index:70}body:has(#msW) #toast{z-index:75}
.mscard{background:linear-gradient(135deg,#0B1530,#1C2B52)!important;color:#F2F6FF!important}.mscard .msk{font-size:12px;color:#E8C46A;font-weight:700;letter-spacing:1px}.mscard .mut2{color:#B4C2DE;font-size:13px}
.mscard .mjz{display:flex;gap:2px;margin:12px 0 6px}.mscard .mjz i{flex:1;height:10px;border-radius:2px;background:#2A3A63;position:relative;overflow:hidden}.mscard .mjz i b{position:absolute;inset:0;background:#E8C46A}
.mscard .mgo{display:flex;gap:10px;margin-top:12px}.mscard .mgo button{height:46px;border-radius:23px;border:0;font-weight:700;font-size:15px;font-family:inherit}`;
function addCss(){if(document.getElementById('mscss'))return;const e=document.createElement('style');e.id='mscss';e.textContent=css;document.head.appendChild(e)}
/* ---------- UI state ---------- */
let V=null;/* {v:'home'|'idx'|'read'|'plan', sel:[s,a], set:bool, q:'', it:'s'|'j'} */
let pgT=null,pgAt=0,wl=null;
function juzBar(){if(!MP)return '';let h='';for(let k=0;k<30;k++){const [a,b]=juzPages(k);let n=0;for(let p=a;p<=b;p++)if(isRead(p))n++;const f=n/(b-a+1);h+=`<i><b style="transform:scaleX(${f.toFixed(3)});transform-origin:right"></b></i>`}return `<div class="mjz" dir="rtl">${h}</div>`}
/* ---------- card in the Quran tab ---------- */
function card(){addCss();const l=L(),m=st();
  if(!Q||!MP){load().then(()=>{try{render()}catch(_){}}).catch(()=>{if(!card.e){card.e=1;setTimeout(()=>{card.e=0;try{render()}catch(_){}},4000)}});return `<section class="card mscard"><div class="msk">${l.t.toUpperCase()}</div><div class="mut2" style="margin-top:6px">…</div></section>`}
  const pi=planInfo(),p=m.p||1,s=pageAyat(p)[0][0];
  return `<section class="card mscard"><div style="display:flex;justify-content:space-between;align-items:center"><span class="msk">${l.t.toUpperCase()}</span><span class="mut2">${l.hatmN}${m.h.n} · ${Math.round(pi.done/NP*100)}%</span></div>
  <div style="font-size:20px;font-weight:700;margin:8px 0 2px">${l.cont}: ${l.pg} ${p}</div><div class="mut2">${esc(surName(s))} · ${l.juz} ${juzOf(p)}</div>${juzBar()}
  <div class="mut2">${l.today}: ${pi.todayN}${m.h.d?' '+l.of+' '+pi.need:''} ${l.pg} · 🔥 ${streak()}</div>
  <div class="mgo"><button data-a="msopen" style="flex:1;background:#E8C46A;color:#0B1530">${l.read}</button><button data-a="mshome" style="padding:0 16px;background:#24345E;color:#F2F6FF">☰</button></div></section>`}
/* ---------- overlay ---------- */
function wrap(){let w=document.getElementById('msW');if(!w){w=document.createElement('div');w.id='msW';document.body.appendChild(w);bindSwipe(w)}w.className=(st().th==='p'?'p':'')+(AU.on?' quiet':'')+(AU.on&&lp().hide?' hid':'');w.style.setProperty('--fz',FZ[Math.min(4,st().fz??1)]+'px');return w}
function open(v){addCss();if(H.shut)H.shut();if(S().tjw&&!H.tjReady())H.tjLoad().then(()=>{if(V){V.keep=1;draw()}}).catch(()=>{});load().then(()=>{V={v,it:'s',q:'',dir:v==='read',last:v==='read'};draw();if(v==='read')enterPage()}).catch(()=>toast(L().trErr))}
function close(){stopAu();leavePage();relWake();const w=document.getElementById('msW');if(w)w.remove();V=null;try{render()}catch(_){}}
function draw(){const w=wrap(),l=L();let h='';
  if(V.v==='home')h=homeH();else if(V.v==='idx')h=idxH();else if(V.v==='plan')h=planH();else if(V.v==='done')h=doneH();else h=readH();
  const sc=w.querySelector('.msbx');const y=sc&&V.keep?sc.scrollTop:0;w.innerHTML=h;V.keep=0;const nb=w.querySelector('.msbx');if(nb&&y)nb.scrollTop=y;
  if(V.v==='read'){if(AU.on)w.insertAdjacentHTML('beforeend',playerH());if(V.ls)w.insertAdjacentHTML('beforeend',lsH());else if(V.sel)w.insertAdjacentHTML('beforeend',panelH());if(V.set)w.insertAdjacentHTML('beforeend',setH());if(V.rule!=null)w.insertAdjacentHTML('beforeend',ruleH());if(V.pick){w.insertAdjacentHTML('beforeend',pickH());const c=w.querySelector('#mpkl .cur');if(c)c.scrollIntoView({block:'center'})}markPlay();if(V.last){V.last=0;const la=st().la,e=la&&document.getElementById('ma'+la.replace(':','_'));if(e&&!AU.on){e.classList.add('last');setTimeout(()=>e.scrollIntoView({block:'center'}),50);setTimeout(()=>e.classList.remove('last'),4000);toast(L().lsLast)}}}}
const topH=(title,sub,right='')=>`<div class="mst"><button class="mib" data-a="msback" aria-label="${L().close}">‹</button><b>${title}${sub?`<small>${sub}</small>`:''}</b>${right||'<span style="width:40px"></span>'}</div>`;
function homeH(){const l=L(),m=st(),pi=planInfo(),p=m.p||1;
  const from=p,to=Math.min(NP,p+Math.max(0,(pi.need||0)-pi.todayN)-1);
  let h=topH(l.t,'')+`<div class="msbx"><div class="mcard" style="background:radial-gradient(circle at 80% 0%,rgba(110,155,255,.25),var(--card) 60%)"><div class="mh" style="margin:0">${l.wird.toUpperCase()}</div>
  <div style="font-size:20px;font-weight:700;margin:8px 0 2px">${m.h.d?(pi.todayN>=pi.need?'✓ ':'')+`${pi.todayN} ${l.of} ${pi.need} ${l.pg}`:`${pi.todayN} ${l.pg}`}</div>
  <div style="color:var(--mut);font-size:13px">${m.h.d&&to>from&&pi.todayN<pi.need?`${l.pg} ${from}–${to} · `:''}🔥 ${streak()} ${l.streak}</div>${juzBar()}
  <div style="display:flex;justify-content:space-between;color:var(--mut);font-size:12px;margin-bottom:12px"><span>${l.hatmN}${m.h.n} · ${pi.done} / ${NP}</span><span>${m.h.d?l.until+' '+fmtD(pi.end):l.noPlan}</span></div>
  <button class="mbtn" data-a="msread">${l.cont} · ${l.pg} ${p}</button></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="mrow" data-a="msidx" style="margin:0"><span class="x"><b>${l.idx}</b><small>114 · 30 ${l.juz}</small></span></button><button class="mrow" data-a="msplan" style="margin:0"><span class="x"><b>${l.plan}</b><small>${m.h.d?m.h.d+' '+l.days:l.noPlan}</small></span></button></div>`;
  if(m.bm)h+=`<button class="mrow" data-a="msgo" data-v="${m.bm}" style="margin-top:8px"><span class="n">🔖</span><span class="x"><b>${l.bm}</b><small>${l.pg} ${m.bm} · ${esc(surName(pageAyat(m.bm)[0][0]))}</small></span></button>`;
  h+=`<div class="mh">${l.fav.toUpperCase()}</div>`;
  h+=m.f.length?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${m.f.map(s=>`<button class="mrow" data-a="msgo" data-v="${pageOf(s,1)}:${s}" style="display:block;margin:0"><div class="ar" style="text-align:right">${esc(surAr(s))}</div><b>${esc(surName(s))}</b><small>${l.pg} ${pageOf(s,1)}</small></button>`).join('')}</div>`:`<p style="color:var(--mut);font-size:13px;margin:0 2px">${l.favE}</p>`;
  h+=`<div class="mh">${l.my.toUpperCase()} ★</div>`;
  h+=m.a.length?m.a.map(k=>{const [s,a]=k.split(':').map(Number);return `<button class="mrow" data-a="msgoay" data-v="${k}"><span class="x"><b>${esc(surName(s))} ${a}</b><small class="ar" style="font-family:Sch,serif;direction:rtl;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(Q[s-1][a-1])}</small></span></button>`}).join(''):`<p style="color:var(--mut);font-size:13px;margin:0 2px">${l.myE}</p>`;
  return h+'</div>'}
function fmtD(d){if(!d)return '';const [y,mo,da]=d.split('-').map(Number);return new Date(y,mo-1,da).toLocaleDateString({ru:'ru-RU',az:'az-Latn-AZ',en:'en-GB'}[S().lang]||'ru-RU',{day:'numeric',month:'long'})}
function idxH(){const l=L(),m=st();let h=topH(l.idx,'')+`<div class="msbx"><div class="mseg"><button class="${V.it==='s'?'on':''}" data-a="msit" data-v="s">${l.suras}</button><button class="${V.it==='j'?'on':''}" data-a="msit" data-v="j">${l.juzs}</button></div>`;
  if(V.it==='s'){h+=`<input class="msrch" id="msq" placeholder="${l.search}" value="${esc(V.q)}" autocomplete="off">`;const q=V.q.trim().toLowerCase();
    for(let s=1;s<=114;s++){const nm=surName(s);if(q&&!(String(s)===q||nm.toLowerCase().includes(q)||surAr(s).includes(q)))continue;const fv=m.f.includes(s);
      h+=`<div class="mrow" style="padding:6px 8px 6px 14px"><button data-a="msgo" data-v="${pageOf(s,1)}:${s}" style="display:flex;align-items:center;gap:12px;flex:1;background:transparent;border:0;color:inherit;text-align:start;padding:6px 0;font-family:inherit;font-size:15px;min-width:0"><span class="n">${s}</span><span class="x"><b>${esc(nm)}</b><small>${Q[s-1].length} ${l.ay} · ${l.pg} ${pageOf(s,1)}</small></span><span class="ar">${esc(surAr(s))}</span></button><button class="mstar" data-a="msfav" data-v="${s}" aria-label="${l.fav}">${fv?'★':'☆'}</button></div>`}}
  else{for(let k=0;k<30;k++){const [a,b]=juzPages(k);let n=0;for(let p=a;p<=b;p++)if(isRead(p))n++;h+=`<button class="mrow" data-a="msgo" data-v="${a}"><span class="n">${k+1}</span><span class="x"><b>${l.juz} ${k+1}</b><small>${esc(surName(MP.j[k][0]))} ${MP.j[k][1]} · ${l.pg} ${a}</small></span><small>${n}/${b-a+1}</small></button>`}}
  return h+'</div>'}
function planH(){const l=L(),m=st();const opts=[7,15,30,60,90,0];let h=topH(l.plan,'')+`<div class="msbx"><p style="color:var(--mut);font-size:14px;margin:0 2px 4px">${l.planS}</p><div class="mplan">${opts.map(d=>`<button class="${(m.h.d||0)===d?'on':''}" data-a="msdays" data-v="${d}">${d?`<b>${d}</b>${l.days}<br><small style="opacity:.75">~${Math.ceil(NP/d)} ${l.perDay}</small>`:`<b>∞</b>${l.noPlan}`}</button>`).join('')}</div>`;
  const pi=planInfo();h+=`<div class="mcard"><b>${l.hatmN}${m.h.n}</b><div style="color:var(--mut);font-size:13px;margin-top:4px">${l.pagesRead}: ${pi.done} / ${NP} · ${l.left}: ${pi.left}${m.h.d?` · ${l.until} ${fmtD(pi.end)}`:''}</div>${juzBar()}</div>`;
  if(m.hc)h+=`<div class="mcard" style="display:flex;justify-content:space-between"><span>🏅 ${l.hatm} · ${l.done}</span><b>${m.hc}</b></div>`;
  return h+'</div>'}
function doneH(){const l=L(),m=st();return topH(l.hatm,'')+`<div class="msbx" style="text-align:center;padding-top:60px"><div style="font-size:56px">🌙</div><div class="mh" style="text-align:center">${l.hatmDone.toUpperCase()}</div><div style="font-size:24px;font-weight:700;margin:8px 0">${l.hatmDoneS}</div><div style="color:var(--mut);margin-bottom:24px">${NP} ${l.pg} · ${l.hatmN}${m.h.n-1}</div><button class="mbtn" data-a="msread">${l.read}</button></div>`}
/* ---------- reader ---------- */
function ayH(s,a){let x=Q[s-1][a-1];const tj=S().tjw&&H.tjReady();const inner=tj?H.tjH(s,a,x):esc(x);return `<span class="mA" data-a="msay" data-v="${s}:${a}" id="ma${s}_${a}">${inner}</span><span class="mN">${ad(a)}</span> `}
function basm(){const x=Q[0][0];return `<div class="mbs">${S().tjw&&H.tjReady()?H.tjH(1,0,x):esc(x)}</div>`}
function readH(){const l=L(),m=st(),p=m.p||1,A=pageAyat(p),s0=A[0][0];const ln=m.md==='ln'||m.tr;
  let body='',cur=null;const flush=()=>{if(cur){body+=`<div class="mqx">${cur}</div>`;cur=null}};
  for(const [s,a] of A){if(a===1){flush();body+=`<div class="msu${V&&V.focus===s?' fl':''}" id="msu${s}"><span>سُورَةُ ${esc(surAr(s))}</span><small>${s}. ${esc(surName(s))} · ${Q[s-1].length} ${l.ay}</small></div>`;if(s!==1&&s!==9)body+=basm()}
    if(ln){body+=`<div class="mli"><div class="mqx ln">${ayH(s,a)}</div>${m.tr?`<div class="mtr" id="mt${s}_${a}">${trTxt(s,a)}</div>`:''}</div>`}else{cur=(cur||'')+ayH(s,a)}}
  flush();
  const right=`<div style="display:flex;gap:6px"><button class="mib ${S().tjw?'on':''}" data-a="mstj" aria-pressed="${!!S().tjw}">●</button><button class="mib" data-a="msset">Aa</button></div>`;
  return topH(`<button class="mttl" data-a="mspick">${esc(surName(V&&V.focus&&A.some(x=>x[0]===V.focus)?V.focus:s0))} <span class="mcar">▾</span><small>${l.juz} ${juzOf(p)} · ${l.pg} ${p}</small></button>`,'',right)+`<div class="msbx" id="msbody"><div class="mpg"><div class="mhdx"><span>${esc(surAr(s0))}</span><span>الجزء ${ad(juzOf(p))}</span></div>${body}<div class="mpn">${ad(p)}</div></div>${S().tjw&&H.tjLg?`<div class="mslg">${H.tjLg()}</div>`:''}
  <div class="mnav"><button data-a="mspg" data-v="${p+1}" ${p>=NP?'disabled style="opacity:.3"':''}>‹ ${l.pg} ${Math.min(NP,p+1)}</button><span>${isRead(p)?'✓':''} ${p} / ${NP}</span><button data-a="mspg" data-v="${p-1}" ${p<=1?'disabled style="opacity:.3"':''}>${l.pg} ${Math.max(1,p-1)} ›</button></div><p id="msrt" class="mrt"></p></div>`}
function trTxt(s,a){const lg=S().lang||'ru',k=lg+s;if(TR[k])return esc(TR[k][a-1]||'');loadTr(s);return `<span style="opacity:.6">${L().trLoad}</span>`}
function loadTr(s){const lg=S().lang||'ru',k=lg+s;if(TR[k]||TR['_'+k])return;TR['_'+k]=1;fetch(`tr/${lg}/${s}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{TR[k]=j;delete TR['_'+k];if(V){V.keep=1;draw()}}).catch(()=>{delete TR['_'+k];toast(L().trErr)})}
const nrm=x=>String(x).toLowerCase().replace(/ё/g,'е').replace(/йа/g,'я').replace(/йу/g,'ю').replace(/[ıİ]/g,'i').replace(/ə/g,'e').replace(/[\s\-‘’'`ʼ]/g,'').replace(/[\u064B-\u065F\u0670]/g,'');
function pickH(){const l=L(),m=st(),p=m.p||1,cs=pageAyat(p)[0][0],cj=juzOf(p);let list='';
  if(V.it!=='j'){for(let s=1;s<=114;s++){const fv=m.f.includes(s);list+=`<div class="msu2${s===cs?' cur':''}" data-k="${s}" data-n="${esc(nrm(surName(s)+'|'+surAr(s)))}"><button data-a="msgo" data-v="${pageOf(s,1)}:${s}" style="display:flex;align-items:center;gap:12px;flex:1;background:none;border:0;color:inherit;text-align:start;padding:0;font:inherit;min-width:0"><span class="n">${s}</span><span class="x"><b>${esc(surName(s))}</b><small>${Q[s-1].length} ${l.ay} · ${l.pg} ${pageOf(s,1)}</small></span><span class="ar">${esc(surAr(s))}</span></button><button class="mstar" data-a="msfav" data-v="${s}" aria-label="${l.fav}">${fv?'★':'☆'}</button></div>`}}
  else{list='<div class="mjg">'+Array.from({length:30},(_,k)=>`<button class="${k+1===cj?'cur':''}" data-a="msgo" data-v="${juzPages(k)[0]}">${k+1}<small>${l.pg} ${juzPages(k)[0]}</small></button>`).join('')+'</div>'}
  return `<div class="mpk"><div class="mpkh"><div style="display:flex;align-items:center;gap:8px"><b style="flex:1;font-size:20px">${l.idx}</b><button class="mib" data-a="mspickx">✕</button></div>
  <div class="mseg" style="margin:0"><button class="${V.it!=='j'?'on':''}" data-a="msit" data-v="s">${l.suras}</button><button class="${V.it==='j'?'on':''}" data-a="msit" data-v="j">${l.juzs}</button></div>
  ${V.it!=='j'?`<input class="msrch" id="msq2" placeholder="${l.search}" autocomplete="off" style="margin:0" enterkeyhint="search">`:''}</div><div class="mpkl" id="mpkl">${list}</div></div>`}
function lsH(){const l=L(),o=lp(),{s,a1,a2}=V.ls,n=Q[s-1].length;const seg=(k,vals,lab)=>`<div class="mseg">${vals.map(v=>`<button class="${o[k]===v?'on':''}" data-a="mslo" data-v="${k}:${v}">${lab(v)}</button>`).join('')}</div>`;
  const stp=(k,v)=>`<div class="mstp"><button data-a="msrg" data-v="${k}:-1" ${k==='a1'&&v<=1||k==='a2'&&v<=a1?'disabled':''}>−</button><b>${v}</b><button data-a="msrg" data-v="${k}:1" ${k==='a1'&&v>=a2||k==='a2'&&v>=n?'disabled':''}>+</button></div>`;
  const pe=pageAyat(st().p).filter(q=>q[0]===s).pop();
  return `<div class="mpanx mls" id="mslsp"><div class="grab"></div><div style="display:flex;justify-content:space-between;align-items:center"><b>${l.lsT} · ${esc(surName(s))}</b><button class="mstar" data-a="mslsx" style="color:var(--mut)">✕</button></div>
  <div class="mlr"><div><small>${l.lsFrom}</small>${stp('a1',a1)}</div><div><small>${l.lsTo}</small>${stp('a2',a2)}</div></div>
  <div class="mchips"><button class="${a2===a1?'on':''}" data-a="msrq" data-v="${a1}">${l.lsThis}</button>${pe&&pe[1]>a1?`<button class="${a2===pe[1]?'on':''}" data-a="msrq" data-v="${pe[1]}">${l.lsPage}</button>`:''}${n>a1?`<button class="${a2===n?'on':''}" data-a="msrq" data-v="${n}">${l.lsSur}</button>`:''}</div>
  <small>${l.lsRepA}</small>${seg('rep',[1,3,5,10,0],v=>v||'∞')}
  <small>${l.lsRepAll}</small>${seg('all',[1,3,0],v=>v||'∞')}
  <small>${l.lsGap}</small>${seg('gap',[0,2,5],v=>v+' '+l.lsSec)}
  <small>${l.lsRate}</small>${seg('rate',[.75,1,1.25],v=>v+'×')}
  <button class="mtg" data-a="mshide"><span><b>${l.lsHide}</b><small>${l.lsHideS}</small></span><i class="${o.hide?'on':''}"></i></button>
  <button class="mgo" data-a="mslsgo">▶ ${l.lsGo}</button></div>`}
function setH(){const l=L(),m=st();return `<div class="mset"><small>${l.night} / ${l.paper}</small><div class="mseg"><button class="${m.th!=='p'?'on':''}" data-a="msth" data-v="n">${l.night}</button><button class="${m.th==='p'?'on':''}" data-a="msth" data-v="p">${l.paper}</button></div>
  <small>${l.pages} / ${l.lenta}</small><div class="mseg"><button class="${m.md!=='ln'?'on':''}" data-a="msmd" data-v="pg">${l.pages}</button><button class="${m.md==='ln'?'on':''}" data-a="msmd" data-v="ln">${l.lenta}</button><button class="${m.tr?'on':''}" data-a="mstr">${l.tr}</button></div>
  <small>${l.size}</small><div class="mseg">${[0,1,2,3,4].map(i=>`<button class="${(m.fz??1)===i?'on':''}" data-a="msfz" data-v="${i}" style="font-size:${12+i*2}px">Aa</button>`).join('')}</div>
  <small>${l.tj}</small><div class="mseg"><button class="${S().tjw?'on':''}" data-a="mstj">${l.tj} ${S().tjw?'✓':''}</button></div></div>`}
function ruleH(){const R=H.tjRules(),g=V.rule;const rows=(g>=0?[R[g]]:R).map(([c,n,d])=>`<div style="display:flex;gap:12px;align-items:flex-start;margin:10px 0"><i class="tjd ${c}" style="flex:none;margin-top:5px"></i><div><b>${esc(n)}</b><div class="mtr">${esc(d)}</div></div></div>`).join('');
  return `<div class="mpanx"><div class="grab"></div><div style="display:flex;justify-content:space-between;align-items:center"><b>${L().tj}</b><button class="mstar" data-a="msrulex" style="color:var(--mut)">✕</button></div>${g<0?`<p class="mtr">${esc(H.tjNote())}</p>`:''}${rows}${g>=0?`<button class="mbtn g" data-a="tjall" style="margin-top:8px">${esc(H.tjAll())} ›</button>`:''}</div>`}
function panelH(){const l=L(),[s,a]=V.sel,m=st(),k=s+':'+a,fav=m.a.includes(k);
  return `<div class="mpanx" id="mspan"><div class="grab"></div><div style="display:flex;justify-content:space-between;align-items:center"><b>${esc(surName(s))} · ${a}</b><button class="mstar" data-a="msunsel" style="color:var(--mut)">✕</button></div>
  <div class="mqx ln" style="font-size:22px;line-height:2;margin:6px 0">${esc(Q[s-1][a-1])}</div><div class="mtr" id="mp${s}_${a}">${trTxt(s,a)}</div>
  <div class="mpb"><button class="pri" data-a="msls">▶ ${l.lsT}…</button>
  <button class="${fav?'on':''}" data-a="msstar">${fav?'★':'☆'} ${fav?l.unstar:l.star}</button><button data-a="msbm">🔖 ${l.bm}</button><button data-a="mscopy">⎘ ${l.copy}</button></div></div>`}
/* ---------- page timing / credit ---------- */
function enterPage(){leavePage();reqWake();pgAt=Date.now();actAt=Date.now();pgT=setTimeout(()=>{markRead(st().p)},20000);if(!rtT)rtT=setInterval(rtTick,10000);rtShow()}
/* Quran reading counts for the day after 5 minutes of reading (visible reader, some activity in the last 8 min) */
const RT_NEED=300;let rtT=null,actAt=0;
function rtSec(){const m=st(),d=H.today();if(!m.rt||m.rt.d!==d)m.rt={d,s:0};return m.rt}
function rtTick(){const w=document.getElementById('msW');if(!V||V.v!=='read'||!w||document.visibilityState!=='visible'){if(!w&&rtT){clearInterval(rtT);rtT=null}return}
  if(Date.now()-actAt>480000)return;const r=rtSec();r.s=Math.min(86400,r.s+10);
  const day=H.getDay(H.today());if(r.s>=RT_NEED&&!day.done.quran){day.done.quran=true;toast('✓ '+L().credit);try{haptic('medium')}catch(_){}save();H.sync()}else if(r.s%60===0)save();rtShow()}
function rtShow(){const e=document.getElementById('msrt');if(!e)return;const r=rtSec(),done=H.getDay(H.today()).done.quran;e.textContent=done?'':L().rtT.replace('{m}',Math.min(5,Math.floor(r.s/60))).replace('{n}',5)}
function leavePage(){if(pgT){clearTimeout(pgT);pgT=null}}
function markRead(p){if(!setRead(p))return;const m=st(),d=H.today();m.dl[d]=(m.dl[d]||0)+1;for(const k of Object.keys(m.dl))if(dayDiff(k,d)>120)delete m.dl[k];
    if(readCnt()>=NP){m.hc=(m.hc||0)+1;m.h={n:m.h.n+1,st:d,d:m.h.d,r:''};save();H.sync();if(V){V.v='done';draw()}return}
  save();H.sync();if(V&&V.v==='read'){const e=document.querySelector('#msW .mnav span');if(e)e.textContent='✓ '+p+' / '+NP}}
function goPage(p,sel,kf){p=Math.max(1,Math.min(NP,p));if(!kf)V.focus=0;const m=st();stopAuIfOff(p);m.p=p;save();V.v='read';V.sel=sel||null;V.ls=null;V.set=false;V.rule=null;V.pick=false;draw();enterPage();const b=document.getElementById('msbody');if(b&&!sel)b.scrollTop=0;if(sel){const e=document.getElementById(`ma${sel[0]}_${sel[1]}`);if(e)e.scrollIntoView({block:'center'})}}
/* ---------- swipe (RTL book: finger to the right = next page) ---------- */
function bindSwipe(w){const act=()=>{actAt=Date.now()};w.addEventListener('touchstart',act,{passive:true});w.addEventListener('scroll',act,{passive:true,capture:true});w.addEventListener('click',act);let x0=0,y0=0,t0=0;w.addEventListener('touchstart',e=>{if(!V||V.v!=='read'||e.touches.length>1)return;x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now()},{passive:true});
  w.addEventListener('touchend',e=>{if(!V||V.v!=='read'||!t0)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;t0=0;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.6){if(e.target.closest('.mpanx,.mset,.mpl'))return;goPage(st().p+(dx>0?1:-1))}},{passive:true});
  w.addEventListener('input',e=>{if((e.target.id==='msq'||e.target.id==='msq2')&&V){V.q=e.target.value;const q=nrm(V.q.trim());w.querySelectorAll('[data-k]').forEach(r=>{r.style.display=!q||r.dataset.k===q||(!/^\d+$/.test(q)&&(r.dataset.n||'').includes(q))?'':'none'})}})}
/* ---------- wake lock ---------- */
async function reqWake(){try{if(!wl&&navigator.wakeLock)wl=await navigator.wakeLock.request('screen');if(wl)wl.addEventListener('release',()=>{wl=null})}catch(_){}}
function relWake(){try{if(wl)wl.release()}catch(_){}wl=null}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&V&&V.v==='read')reqWake()});
/* ---------- Husary per ayah ---------- */
const AU={on:false,el:null,q:[],i:0,rep:1,r:0,all:1,ar:0,gap:0,rate:1,page:0,fb:0,gt:0};
const lp=()=>{const m=st();if(!m.lp||typeof m.lp!=='object')m.lp={rep:1,all:1,gap:0,rate:1,hide:0};return m.lp};
const pad=n=>String(n).padStart(3,'0');
function playQ(list,rep,page){try{H.qStop()}catch(_){}if(!AU.el){const e=document.createElement('audio');e.preload='auto';e.setAttribute('playsinline','');e.setAttribute('webkit-playsinline','');if(/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))e.crossOrigin='anonymous';e.style.display='none';document.body.appendChild(e);AU.el=e;e.addEventListener('ended',nextAu);e.addEventListener('playing',()=>{e.playbackRate=AU.rate;updPl()});e.addEventListener('pause',updPl);e.addEventListener('error',()=>{if(!AU.on)return;if(!AU.fb){AU.fb=1;playCur();return}toast(L().auErr+(e.error?' ('+e.error.code+')':''));stopAu()})}
  const o=lp();clearTimeout(AU.gt);AU.q=list;AU.i=0;AU.rep=rep;AU.r=0;AU.all=o.all;AU.ar=0;AU.gap=o.gap;AU.rate=o.rate||1;AU.on=true;AU.page=page||0;playCur();V.sel=null;V.ls=null;quiet(1);draw()}
function playCur(){const [s,a]=AU.q[AU.i];const m=st();m.la=s+':'+a;const pg=pageOf(s,a);if(V&&V.v==='read'&&pg!==m.p){AU.page=pg;goPage(pg)}const e=AU.el;e.src=(AU.fb?AUD2:AUD)+pad(s)+pad(a)+'.mp3';try{e.load()}catch(_){}e.defaultPlaybackRate=AU.rate;e.playbackRate=AU.rate;e.muted=false;e.volume=1;const pr=e.play();if(pr&&pr.catch)pr.catch(x=>{if(x&&x.name==='AbortError')return;if(x&&x.name==='NotAllowedError'){toast(L().auTap);return}toast(L().auErr+' · '+(x&&x.name||''))});clearTimeout(AU.wd);const src=e.src;AU.wd=setTimeout(()=>{if(AU.on&&e.src===src&&e.currentTime<0.05&&!e.paused){if(!AU.fb){AU.fb=1;playCur()}else toast(L().auErr+' · '+e.readyState+'/'+e.networkState)}},9000);markPlay()}
function nextAu(){const go=()=>{if(AU.on){playCur();updPl()}};const g=AU.gap*1000;AU.r++;if(!AU.rep||AU.r<AU.rep){AU.gt=setTimeout(go,g);return}AU.r=0;AU.i++;if(AU.i<AU.q.length){AU.gt=setTimeout(go,g?300:0);return}AU.ar++;if(!AU.all||AU.ar<AU.all){AU.i=0;AU.gt=setTimeout(go,g||600);return}save();stopAu()}
function stopAu(){AU.on=false;clearTimeout(AU.gt);quiet(0);if(AU.el){try{AU.el.pause()}catch(_){}}document.querySelectorAll('#msW .mA.play').forEach(e=>e.classList.remove('play'));const p=document.querySelector('#msW .mpl');if(p)p.remove()}
function stopAuIfOff(p){if(AU.on&&AU.page!==p)stopAu()}
function quiet(on){const w=document.getElementById('msW');if(w)w.classList.toggle('quiet',!!on);if(w)w.classList.toggle('hid',!!on&&!!lp().hide)}
function markPlay(){document.querySelectorAll('#msW .mA.play').forEach(e=>e.classList.remove('play'));if(!AU.on||!AU.q.length)return;const [s,a]=AU.q[AU.i];const e=document.getElementById(`ma${s}_${a}`);if(e){e.classList.add('play');const b=document.getElementById('msbody');if(b){const r=e.getBoundingClientRect(),br=b.getBoundingClientRect();if(r.top<br.top+40||r.bottom>br.bottom-120)e.scrollIntoView({block:'center',behavior:'smooth'})}}updPl()}
function playerH(){const l=L(),[s,a]=AU.q[AU.i]||[1,1];return `<div class="mpl"><button class="pp" data-a="mspp">${AU.el&&!AU.el.paused?'❚❚':'▶'}</button><div class="x" data-a="msquiet"><b>${l.husary} · ${esc(surName(s))} ${a}</b><small>${AU.q.length>1?`${l.lsAy} ${AU.i+1} ${l.of} ${AU.q.length}`:''}${AU.rep!==1?`${AU.q.length>1?' · ':''}${l.lsRp} ${AU.r+1}${AU.rep?' '+l.of+' '+AU.rep:''}`:''}${AU.all!==1?` · ⟳ ${AU.ar+1}${AU.all?'/'+AU.all:''}`:''}</small></div><button class="mib" data-a="msrate" style="font-size:12px;width:auto;padding:0 8px">${AU.rate}×</button><button class="c" data-a="msstop">✕</button></div>`}
function updPl(){const w=document.getElementById('msW');if(!w)return;const o=w.querySelector('.mpl');if(!AU.on){if(o)o.remove();return}const h=playerH();if(o)o.outerHTML=h;else w.insertAdjacentHTML('beforeend',h)}
/* ---------- clicks ---------- */
function click(a,v,b){
  if(a==='msopen'){open('read');return true}
  if(a==='mshome'){open('home');return true}
  if(a==='msgoS'){addCss();if(H.shut)H.shut();load().then(()=>{V={v:'read',it:'s',q:'',dir:1};goPage(pageOf(+v,1))}).catch(()=>toast(L().trErr));return true}
  if(V&&(a==='tjr'||a==='tjall')){V.rule=a==='tjr'?+v:-1;V.sel=null;V.set=false;V.keep=1;draw();return true}
  if(a==='msrulex'){V.rule=null;V.keep=1;draw();return true}
  if(!a.startsWith('ms'))return false;if(!V)return true;const m=st(),l=L();
  switch(a){
  case 'msback':if(V.v==='read'&&(V.sel||V.ls||V.set||V.rule!=null||V.pick)){V.sel=null;V.ls=null;V.set=false;V.rule=null;V.pick=false;draw();return true}if(V.v==='home'||(V.v==='read'&&V.dir)){close();return true}leavePage();stopAu();V.v='home';V.sel=null;V.set=false;draw();return true;
  case 'msread':V.dir=0;goPage(m.p||1);return true;
  case 'msidx':V.dir=0;goPage(m.p||1);V.pick=true;V.it='s';draw();return true;
  case 'msplan':V.v='plan';draw();return true;
  case 'msit':V.it=v;V.keep=!V.pick;draw();return true;
  case 'msgo':{V.dir=0;const [pg,su]=String(v).split(':');V.focus=+su||0;goPage(+pg,null,1);if(V.focus){const e=document.getElementById('msu'+V.focus);if(e&&e.offsetTop>40)e.scrollIntoView({block:'start'})}return true}
  case 'msgoay':{const [s,x]=v.split(':').map(Number);goPage(pageOf(s,x),[s,x]);return true}
  case 'msfav':{const s=+v,i=m.f.indexOf(s);if(i>=0)m.f.splice(i,1);else m.f.push(s);save();if(b&&V.pick){b.textContent=i>=0?'☆':'★';try{haptic('light')}catch(_){}return true}V.keep=1;draw();try{haptic('light')}catch(_){}return true}
  case 'msdays':{const d=+v;if(d!==(m.h.d||0)){m.h.d=d;m.h.st=H.today();save();H.sync()}V.keep=1;draw();return true}
  case 'mspg':goPage(+v);return true;
  case 'msay':{st().la=v;if(AU.on&&lp().hide&&b&&!b.classList.contains('show')){b.classList.add('show');return true}const [s,x]=v.split(':').map(Number);V.sel=[s,x];V.set=false;V.keep=1;draw();try{haptic('light')}catch(_){}return true}
  case 'msunsel':V.sel=null;V.keep=1;draw();return true;
  case 'mspick':V.pick=true;V.sel=null;V.set=false;V.rule=null;V.it='s';draw();return true;
  case 'mspickx':V.pick=false;V.keep=1;draw();return true;
  case 'msset':V.set=!V.set;V.sel=null;V.keep=1;draw();return true;
  case 'msth':m.th=v;save();V.keep=1;draw();return true;
  case 'msmd':m.md=v;if(v==='pg')m.tr=0;save();V.keep=1;draw();return true;
  case 'mstr':m.tr=m.tr?0:1;save();V.keep=1;draw();return true;
  case 'msfz':m.fz=+v;save();V.keep=1;draw();return true;
  case 'mstj':{const s=S();s.tjw=s.tjw?0:1;if(!s.tjw)delete s.tjw;save();if(s.tjw&&!H.tjReady())H.tjLoad().then(()=>{if(V){V.keep=1;draw()}}).catch(()=>toast(l.trErr));V.keep=1;draw();return true}
  case 'msplay':{if(!V.sel)return true;const [s,x]=V.sel;if(v==='page'){const A=pageAyat(m.p);const i=A.findIndex(q=>q[0]===s&&q[1]===x);playQ(A.slice(Math.max(0,i)),1,m.p)}else playQ([[s,x]],+v,m.p);return true}
  case 'mspp':if(AU.el){if(AU.el.paused){const pr=AU.el.play();if(pr&&pr.catch)pr.catch(()=>{})}else AU.el.pause()}updPl();return true;
  case 'msstop':stopAu();V.keep=1;draw();return true;
  case 'msls':{if(!V.sel)return true;const [s,x]=V.sel;V.ls={s,a1:x,a2:x};V.keep=1;draw();return true}
  case 'msquiet':{const w=document.getElementById('msW');w.classList.toggle('quiet');return true}
  case 'mslsx':V.ls=null;V.keep=1;draw();return true;
  case 'msrg':{if(!V.ls)return true;const [k,d]=v.split(':'),n=Q[V.ls.s-1].length;V.ls[k]=Math.max(1,Math.min(n,V.ls[k]+ +d));if(V.ls.a2<V.ls.a1)V.ls.a2=V.ls.a1;V.keep=1;draw();try{haptic('light')}catch(_){}return true}
  case 'msrq':if(!V.ls)return true;V.ls.a2=+v;V.keep=1;draw();return true;
  case 'mslo':{const [k,x]=v.split(':');lp()[k]=+x;save();V.keep=1;draw();return true}
  case 'mshide':lp().hide=lp().hide?0:1;save();V.keep=1;draw();return true;
  case 'mslsgo':{if(!V.ls)return true;const {s,a1,a2}=V.ls,L2=[];for(let x=a1;x<=a2;x++)L2.push([s,x]);playQ(L2,lp().rep,pageOf(s,a1));return true}
  case 'msrate':{const r=[.75,1,1.25],i=(r.indexOf(AU.rate)+1)%3;AU.rate=r[i];lp().rate=r[i];save();if(AU.el){AU.el.defaultPlaybackRate=AU.rate;AU.el.playbackRate=AU.rate}updPl();return true}
  case 'msstar':{if(!V.sel)return true;const [s,x]=V.sel,k=s+':'+x,i=m.a.indexOf(k);if(i>=0)m.a.splice(i,1);else m.a.unshift(k);if(m.a.length>200)m.a.length=200;save();V.keep=1;draw();try{haptic('light')}catch(_){}return true}
  case 'msbm':m.bm=m.p;save();toast('🔖 '+l.bmSet);V.sel=null;V.keep=1;draw();return true;
  case 'mscopy':{if(!V.sel)return true;const [s,x]=V.sel;const txt=Q[s-1][x-1]+` (${surName(s)} ${x})`;try{navigator.clipboard.writeText(txt).then(()=>toast(l.copied),()=>toast(l.copied))}catch(_){}return true}
  }return true}
function info(){if(!Q||!MP){load().then(()=>{try{render()}catch(_){}}).catch(()=>{});return null}const m=st(),p=m.p||1,s=pageAyat(p)[0][0],l=L();return {p,sur:surName(s),pg:l.pg+' '+p,sub:`${l.t} · ${l.hatm} ${Math.round(readCnt()/NP*100)}%`}}
window.MUS={card,click,open,close,info};
})();
