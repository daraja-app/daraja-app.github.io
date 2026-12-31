/* DARAJA «Хифз» — draft, admin-only. Path: al-Fatiha, then Juz Amma from short and familiar to long.
   Daily lesson: new (5 steps) → recent (learned this week) → old (spaced repetition). Per-ayah audio from everyayah. */
(()=>{
const H=window.HZH,{esc,haptic,toast,sfx,save,render,sheetIn,getDay,today,addD}=H,S=H.S,li=H.li;
const AYC=[7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
const PATH=[1,112,113,114,108,103,110,109,111,105,106,107,102,97,104,101,100,99,95,94,93,98,96,92,91,90,89,88,87,86,85,84,83,82,81,80,79,78];
const STG=[[0,4],[4,12],[12,22],[22,30],[30,38]];
const RC={hus:['Husary_64kbps','Махмуд аль-Хусари','Mahmud əl-Husari','Mahmoud Al-Husary'],min:['Minshawy_Murattal_128kbps','Мухаммад аль-Минщави','Məhəmməd əl-Minşavi','Muhammad Al-Minshawi'],afs:['Alafasy_64kbps','Мишари аль-Афаси','Mişari əl-Əfasi','Mishary Alafasy']};
const IV=[1,1,3,7,14,30,60],OLDCAP=5;
const T={ru:{t:'Хифз',goal:'Цель · Фатиха и Джуз Амма',of:'из',ay:'аятов',until:'до',today:'Сегодня',nw:'Новое',rc:'Недавнее',ol:'Старое',none:'нет на сегодня',start:'Начать урок',cont:'Продолжить урок',done:'Урок пройден',min:'мин',map:'Карта · Джуз Амма',sur:'сур',leg:['твёрдо','повторить','учу','впереди'],other:'Все суры Корана',tjT:'Таджвид',tjL:{m6:'Мадд 6',m4:'Мадд 4–5',m2:'Мадд 2/4/6',m1:'Мадд 2',gn:'Гунна · ихфа · идгам · икляб',qq:'Калькаля',sl:'Не читается'},tjE:{m6:'Мадд — тянуть 6 счётов',m4:'Мадд — тянуть 4–5 счётов: рядом хамза',m2:'Мадд при остановке — 2, 4 или 6 счётов',m1:'Естественный мадд — 2 счёта',gn:'Гунна — звук в нос на 2 счёта (ихфа, идгам, икляб, нун и мим с шаддой)',qq:'Калькаля — лёгкий «отскок» звука на этой букве',sl:'Эта буква не читается при слитном чтении'},psg:'Важные отрывки',psgS:'Учите в любое время, отдельно от пути',learnP:'Учить этот отрывок',fr:'Повторить выученное',frS:'Любая сура, которую вы знаете — когда захотите',frE:'Пока нечего повторять — сначала выучите или отметьте суру',frOk:'Повторение готово',rvThis:'Повторить эту суру',rvThisP:'Повторить этот отрывок',set:'Чтец и темп',st:['Для намаза','Короткие и знакомые','Короткие','Средние','Длинные'],
 k0:'Что вы уже знаете?',k0s:'Отметьте суры, которые уже знаете наизусть. Они пойдут сразу в повторение.',next:'Дальше',rcT:'Ваш чтец',rcS:'Выберите одного и не меняйте: память запоминает аят вместе с мелодией чтеца.',rec:'советую',pace:'Новых аятов в день',paceS:['1 аят','3 аята','5 аятов'],save:'Сохранить',
 s:['Слушайте','Читайте вместе с чтецом','Повторите за чтецом','По памяти с подсказкой','По памяти'],sH:['Послушайте каждый аят 3 раза, следите за текстом','Читайте вслух вместе с чтецом','После чтеца — пауза: повторите аят вслух','Видны только первые буквы. Прочитайте вслух, потом проверьте','Прочитайте весь отрывок по памяти, потом откройте и оцените себя'],step:'Шаг',
 rep:'повтор',your:'Ваша очередь…',show:'Показать текст',hint:'Первые буквы',hide:'Скрыть',again:'Ещё раз',mean:'Смысл',r:['Твёрдо','С запинками','Забыл'],rvT:'Повторение',rvS:'Прочитайте по памяти, потом откройте и оцените',listen:'Послушать',hide:'Скрыть',stop:'Стоп',
 fin:'МашаАллах',finN:'— выучено',finR:'Повторение пройдено',when:'Когда повторим',tomorrow:'завтра',inD:'через {n} дн.',tip:'Выученное лучше всего закрепляется в намазе. Прочитайте сегодня {s} в одном из ракаатов.',ok:'Готово',more:'Выучить ещё порцию',moreS:'Без дополнительных очков — для себя',
 learnThis:'Учить эту суру',known:'Я уже знаю её',knownP:'Я уже знаю',reset:'Начать суру заново',resetP:'Начать отрывок заново',resetQ:'Сбросить прогресс суры?',prog:'Выучено {a} из {b} {w}',focus:'Сейчас учу',days:'дней подряд',learned:'сур выучено',quran:'Корана',
 card:'Путь: Фатиха и Джуз Амма, от лёгкого к сложному',pts:'Хифз до +10 · 5 минут урока засчитываются как «Чтение Корана» +8',draft:'Черновик · видно только вам',rd:'Чтение Корана',rdS:'5 минут урока',rm:'Напоминание',rmS:'Один тихий пуш в выбранное время, если урок ещё не пройден',rmOff:'Выкл',allDone:'Джуз Амма выучен! Выберите следующую суру в «Все суры Корана».',chooseNext:'Выберите суру',forgot:'Ничего страшного — повторим ещё раз за чтецом',jz:'Джуз',wait:'Загрузка…',net:'Нет связи — звук не загрузился'},
az:{t:'Hifz',goal:'Hədəf · Fatihə və Əmmə cüzü',of:'/',ay:'ayə',until:'son tarix',today:'Bu gün',nw:'Yeni',rc:'Yaxın',ol:'Köhnə',none:'bu gün yoxdur',start:'Dərsə başla',cont:'Dərsi davam et',done:'Dərs keçildi',min:'dəq',map:'Xəritə · Əmmə cüzü',sur:'surə',leg:['möhkəm','təkrar','öyrənirəm','qarşıda'],other:'Quranın bütün surələri',tjT:'Təcvid',tjL:{m6:'Mədd 6',m4:'Mədd 4–5',m2:'Mədd 2/4/6',m1:'Mədd 2',gn:'Ğunnə · ixfa · idğam · iqlab',qq:'Qəlqələ',sl:'Oxunmur'},tjE:{m6:'Mədd — 6 hərəkə uzadılır',m4:'Mədd — 4–5 hərəkə: yanında həmzə var',m2:'Dayanarkən mədd — 2, 4 və ya 6 hərəkə',m1:'Təbii mədd — 2 hərəkə',gn:'Ğunnə — burundan 2 hərəkəlik səs (ixfa, idğam, iqlab, şəddəli nun və mim)',qq:'Qəlqələ — bu hərfdə yüngül «sıçrayış»',sl:'Bu hərf birləşik oxunuşda oxunmur'},psg:'Vacib hissələr',psgS:'İstənilən vaxt, yoldan ayrı öyrənin',learnP:'Bu hissəni öyrən',fr:'Öyrəndiklərini təkrarla',frS:'Bildiyiniz istənilən surə — istədiyiniz vaxt',frE:'Hələ təkrar ediləcək surə yoxdur — əvvəlcə surə öyrənin və ya qeyd edin',frOk:'Təkrar hazırdır',rvThis:'Bu surəni təkrarla',rvThisP:'Bu hissəni təkrarla',set:'Qari və temp',st:['Namaz üçün','Qısa və tanış','Qısa','Orta','Uzun'],
 k0:'Artıq nəyi bilirsiniz?',k0s:'Əzbər bildiyiniz surələri qeyd edin. Onlar dərhal təkrara keçəcək.',next:'Davam',rcT:'Qariniz',rcS:'Birini seçin və dəyişməyin: yaddaş ayəni qarinin melodiyası ilə birlikdə xatırlayır.',rec:'tövsiyə',pace:'Gündə yeni ayə',paceS:['1 ayə','3 ayə','5 ayə'],save:'Yadda saxla',
 s:['Dinləyin','Qari ilə birlikdə oxuyun','Qaridən sonra təkrarlayın','İpucu ilə əzbərdən','Əzbərdən'],sH:['Hər ayəni 3 dəfə dinləyin, mətnə baxın','Qari ilə birlikdə ucadan oxuyun','Qaridən sonra fasilə: ayəni ucadan təkrarlayın','Yalnız ilk hərflər görünür. Ucadan oxuyun, sonra yoxlayın','Bütün hissəni əzbərdən oxuyun, sonra açıb özünüzü qiymətləndirin'],step:'Addım',
 rep:'təkrar',your:'Sizin növbəniz…',show:'Mətni göstər',hint:'İlk hərflər',hide:'Gizlət',again:'Yenə',mean:'Məna',r:['Möhkəm','Tərəddüdlə','Unutdum'],rvT:'Təkrar',rvS:'Əzbərdən oxuyun, sonra açıb qiymətləndirin',listen:'Dinlə',hide:'Gizlət',stop:'Dayan',
 fin:'MaşaAllah',finN:'— öyrənildi',finR:'Təkrar keçildi',when:'Nə vaxt təkrarlayacağıq',tomorrow:'sabah',inD:'{n} gündən sonra',tip:'Öyrənilən ən yaxşı namazda möhkəmlənir. Bu gün {s} surəsini rükətlərin birində oxuyun.',ok:'Hazır',more:'Daha bir hissə öyrən',moreS:'Əlavə xal yoxdur — özünüz üçün',
 learnThis:'Bu surəni öyrən',known:'Artıq bilirəm',knownP:'Artıq bilirəm',reset:'Surəni yenidən başla',resetP:'Hissəni yenidən başla',resetQ:'Surənin irəliləyişi sıfırlansın?',prog:'{b} ayədən {a} öyrənilib',focus:'İndi öyrənirəm',days:'gün ardıcıl',learned:'surə öyrənilib',quran:'Quranın',
 card:'Yol: Fatihə və Əmmə cüzü, asandan çətinə',pts:'Hifz +10-a qədər · 5 dəqiqəlik dərs «Quran oxumaq» +8 kimi sayılır',draft:'Qaralama · yalnız sizə görünür',rd:'Quran oxumaq',rdS:'5 dəqiqəlik dərs',rm:'Xatırlatma',rmS:'Dərs hələ keçilməyibsə, seçilmiş vaxtda bir sakit bildiriş',rmOff:'Söndür',allDone:'Əmmə cüzü öyrənildi! Növbəti surəni «Quranın bütün surələri»ndən seçin.',chooseNext:'Surə seçin',forgot:'Narahat olmayın — qari ilə yenə təkrarlayaq',jz:'Cüz',wait:'Yüklənir…',net:'Bağlantı yoxdur — səs yüklənmədi'},
en:{t:'Hifz',goal:'Goal · al-Fatiha and Juz Amma',of:'of',ay:'ayahs',until:'by',today:'Today',nw:'New',rc:'Recent',ol:'Old',none:'nothing today',start:'Start lesson',cont:'Continue lesson',done:'Lesson done',min:'min',map:'Map · Juz Amma',sur:'surahs',leg:['solid','review','learning','ahead'],other:'All surahs of the Quran',tjT:'Tajweed',tjL:{m6:'Madd 6',m4:'Madd 4–5',m2:'Madd 2/4/6',m1:'Madd 2',gn:'Ghunnah · ikhfa · idgham · iqlab',qq:'Qalqalah',sl:'Not pronounced'},tjE:{m6:'Madd — stretch 6 counts',m4:'Madd — stretch 4–5 counts: a hamza follows',m2:'Madd at a stop — 2, 4 or 6 counts',m1:'Natural madd — 2 counts',gn:'Ghunnah — nasal sound for 2 counts (ikhfa, idgham, iqlab, noon and meem with shadda)',qq:'Qalqalah — a light bounce on this letter',sl:'This letter is not pronounced when reading on'},psg:'Important passages',psgS:'Learn any time, apart from the path',learnP:'Learn this passage',fr:'Review what I know',frS:'Any surah you know — whenever you like',frE:'Nothing to review yet — learn or mark a surah first',frOk:'Review done',rvThis:'Review this surah',rvThisP:'Review this passage',set:'Reciter and pace',st:['For prayer','Short and familiar','Short','Medium','Long'],
 k0:'What do you already know?',k0s:'Tick the surahs you know by heart. They go straight to review.',next:'Next',rcT:'Your reciter',rcS:'Pick one and keep him: memory stores an ayah together with the reciter\'s melody.',rec:'recommended',pace:'New ayahs per day',paceS:['1 ayah','3 ayahs','5 ayahs'],save:'Save',
 s:['Listen','Read along with the reciter','Repeat after the reciter','From memory with hints','From memory'],sH:['Listen to each ayah 3 times, follow the text','Read aloud together with the reciter','After the reciter there is a pause: repeat the ayah aloud','Only first letters are shown. Recite aloud, then check','Recite the whole passage from memory, then reveal and rate yourself'],step:'Step',
 rep:'repeat',your:'Your turn…',show:'Show text',hint:'First letters',hide:'Hide',again:'Again',mean:'Meaning',r:['Solid','Hesitant','Forgot'],rvT:'Review',rvS:'Recite from memory, then reveal and rate',listen:'Listen',hide:'Hide',stop:'Stop',
 fin:'MashaAllah',finN:'— memorized',finR:'Review done',when:'Next review',tomorrow:'tomorrow',inD:'in {n} days',tip:'What you memorize settles best in prayer. Recite {s} today in one of the rak‘ahs.',ok:'Done',more:'Learn one more portion',moreS:'No extra points — just for you',
 learnThis:'Learn this surah',known:'I already know it',knownP:'I already know it',reset:'Restart this surah',resetP:'Restart this passage',resetQ:'Reset this surah?',prog:'{a} of {b} {w} memorized',focus:'Learning now',days:'day streak',learned:'surahs learned',quran:'of the Quran',
 card:'Path: al-Fatiha and Juz Amma, from easy to hard',pts:'Hifz up to +10 · 5 minutes of lessons count as «Reading the Quran» +8',draft:'Draft · only you see this',rd:'Reading the Quran',rdS:'5 minutes of lessons',rm:'Reminder',rmS:'One quiet push at the chosen time if the lesson is not done yet',rmOff:'Off',allDone:'Juz Amma memorized! Pick your next surah in «All surahs of the Quran».',chooseNext:'Choose a surah',forgot:'No worries — let\'s repeat after the reciter once more',jz:'Juz',wait:'Loading…',net:'No connection — audio did not load'}};
const L=()=>T[S().lang]||T.ru;
/* «из N аята/аятов»: genitive after «из» (1, 21… аята; otherwise аятов) */
const ayG=n=>{const lg=S().lang;if(lg==='ru')return n%10===1&&n%100!==11?'аята':'аятов';return lg==='en'?(n===1?'ayah':'ayahs'):''};
const ptW=n=>{const lg=S().lang;if(lg==='ru'){const a=n%10,b=n%100;return a===1&&b!==11?'часть':a>=2&&a<=4&&(b<12||b>14)?'части':'частей'}return lg==='en'?(n===1?'part':'parts'):'hissə'};
const ayN=n=>{const lg=S().lang;if(lg==='ru'){const a=n%10,b=n%100;return n+' '+(a===1&&b!==11?'аят':a>=2&&a<=4&&(b<12||b>14)?'аята':'аятов')}return n+' '+(lg==='en'&&n===1?'ayah':L().ay)};
const st=()=>{const s=S();if(!s.hz)s.hz={rc:'hus',pace:3,b:{},foc:0,day:null,str:0,last:'',on:0};const h=s.hz;if(!h.b||typeof h.b!=='object')h.b={};for(const k in h.b){const x=h.b[k];if(!x||typeof x!=='object'||!(K(k) in PU||(+k>=1&&+k<=114)))delete h.b[k];else{if(!(x.n>=0))x.n=0;if(!x.due)x.due=today()}}if(h.foc&&!(h.foc in PU||(+h.foc>=1&&+h.foc<=114)))h.foc=0;return h};
/* important passages, learned as their own units: key -> surah, first ayah, length */
const PU={k:{s:2,a:255,n:7,pt:1,nm:['Аят аль-Курси','Ayətəl-Kürsi','Ayat al-Kursi']},b2:{s:2,a:285,n:2,nm:['Конец аль-Бакара · 285–286','Bəqərənin sonu · 285–286','End of al-Baqarah · 285–286']},kf:{s:18,a:1,n:10,nm:['Аль-Кахф · 1–10','Əl-Kəhf · 1–10','Al-Kahf · 1–10']}};
const PB=['k','b2','kf',67,36];
const K=k=>isNaN(+k)?String(k):+k;
/* a long ayah learned in parts: split where all three reciters pause (checked by ear-level analysis of their recordings);
   text groups of the waqf-mark pieces, and where each part starts in the recording (seconds from the ayah start) */
const PT=u=>!!(PU[u]&&PU[u].pt);
const PTG={k:[[0],[1],[2],[3],[4,5],[6,7],[8]]};
const PTT={k:{hus:[0,8.4,14.7,20.45,29.25,45.2,54.65],min:[0,8.75,15.2,21.65,31.75,51,62.2],afs:[0,8.15,14.2,18.8,26.75,41.6,49.7]}};
const ptKey=(s,a)=>{for(const u in PU)if(PU[u].pt&&PU[u].s===s&&PU[u].a===a)return u;return null};
const items=(u,a1,a2)=>{const o=[];for(let i=a1;i<=a2;i++)o.push(PT(u)?[PU[u].s,PU[u].a,i]:[uS(u),uA(u)+i-1]);return o};
const uS=u=>PU[u]?PU[u].s:u,uA=u=>PU[u]?PU[u].a:1;
const sur=s=>PU[s]?PU[s].nm[li()]:H.sur(s);
const tot=s=>PU[s]?PU[s].n:AYC[s-1];
const nwU=p=>p&&p.nw?(p.nw[3]!=null?p.nw[3]:p.nw[0]):0;
const nOf=s=>(st().b[s]||{}).n||0;
const full=s=>nOf(s)>=tot(s),full2=(x,s)=>x.n>=tot(s);
/* ---------- data: arabic text + meaning ---------- */
let AR=null,TR={};
const arDo=f=>AR?f():arLoad().then(f).catch(()=>toast(L().net));
const arLoad=()=>AR?Promise.resolve(AR):fetch('qr/ar.json').then(r=>r.json()).then(j=>AR=j);
const trLoad=s=>{const k=S().lang+s;if(TR[k])return Promise.resolve(TR[k]);return fetch(`tr/${S().lang==='az'?'az':S().lang==='en'?'en':'ru'}/${s}.json`).then(r=>r.json()).then(j=>TR[k]=j).catch(()=>[])};
const ayT=(s,a,j)=>{if(!AR)return '';const t=AR[s-1][a-1];if(!j)return t;const u=ptKey(s,a);if(!u)return t;const pc=t.split(/(?<=[\u06D6-\u06DB])\s+/);return (PTG[u][j-1]||[]).map(i=>pc[i]).join(' ')};
/* tajweed colours (tj.js, loaded once); size of the Arabic text */
const tjOn=()=>st().tj!==0,FS=[22,26,30,34,38],fsz=()=>FS[st().fs!=null?st().fs:1];
let TJL=0;function tjLoad(){if(window.TJ||TJL)return;TJL=1;const x=document.createElement('script');x.src='tj.js?v=1';x.onload=()=>{try{if(V&&V.v==='ln')paint();else if(V&&V.v==='rv')rvPaint()}catch(_){}};document.head.appendChild(x)}
function colAy(t){if(!tjOn()||!window.TJ)return esc(t);let o='',p=0;for(const [x,y,g] of window.TJ(t)){o+=esc(t.slice(p,x))+`<i class="tj ${g}" data-a="hztj" data-v="${g}">${esc(t.slice(x,y))}</i>`;p=y}return o+esc(t.slice(p))}
function tjBar(){const l=L();return `<div class="hztjb"><button class="hzsw ${tjOn()?'on':''}" data-a="hztjo"><i></i></button><span>${l.tjT}</span><span style="flex:1"></span><button class="hzfs" data-a="hzfs" data-v="-1" aria-label="A-">A−</button><button class="hzfs" data-a="hzfs" data-v="1" aria-label="A+">A+</button></div>`}
function tjLeg(){if(!tjOn())return '';const l=L();return `<p class="hzleg">${['m6','m4','m2','m1','gn','qq','sl'].map(g=>`<span><b class="tj ${g}">●</b>${l.tjL[g]}</span>`).join('')}</p>`}
const strip=t=>t.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'');
const DIA=/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/;
const fl=t=>t.split(/\s+/).map(w=>{const c=[...w],base=c.filter(x=>!DIA.test(x));let need=/^[اٱأإآ]ل/.test(base.join(''))&&base.length>3?3:1;let o='',got=0,i=0;while(i<c.length&&DIA.test(c[i]))i++;for(;i<c.length;i++){if(!DIA.test(c[i])){if(got===need)break;got++}o+=c[i]}return o+(got<base.length?'…':'')}).join(' ');
/* ---------- what to learn ---------- */
function nextSur(){const a=st();if(a.foc&&!full(a.foc))return a.foc;for(const s of PATH)if(!full(s))return s;for(let s=1;s<=114;s++)if(!full(s))return s;return 0}
function chunk(s){const a=st(),n=nOf(s),T0=tot(s),p=a.pace||3;let b=Math.min(T0,n+p);if(T0-b<=2&&T0-n<=p+2)b=T0;const o=PT(s)?0:uA(s)-1;return [uS(s),o+n+1,o+b,s]}
function plan(){const a=st(),d=today();if(a.day&&a.day.d===d)return a.day;
  const s=nextSur(),nw=s?chunk(s):null,rc=[],ol=[];
  for(const k in a.b){const x=a.b[k];if(!x.n||x.due>d)continue;const s2=K(k);if(nw&&s2===(nw[3]!=null?nw[3]:nw[0]))continue;(x.t>=addD(d,-7)?rc:ol).push(s2)}
  ol.sort((p,q)=>a.b[p].due<a.b[q].due?-1:1);
  a.day={d,nw,rc,ol:ol.slice(0,OLDCAP),n:0,r:0};save();return a.day}
const lessonDone=p=>(!p.nw||p.n)&&(!(p.rc.length+p.ol.length)||p.r);
function streak(){const a=st(),d=today();if(a.last===d)return;a.str=a.last===addD(d,-1)?a.str+1:1;a.last=d}
const curStr=()=>{const a=st();return a.str&&(a.last===today()||a.last===addD(today(),-1))?a.str:0};
/* ---------- audio ---------- */
let PL=null;const url=(s,a)=>'';
/* sound goes through the «Коран» player itself (same element, same files, same iPhone handling) */
const QE=()=>H.qEl&&H.qEl();
function unlock(){}
function stopA(){const was=!!PL;PL=null;clearInterval(EW);if(was)try{aSt('')}catch(_){}if(was||OWN){OWN=false;try{H.qStop()}catch(_){}}}
let OWN=false;
let AST='';function aSt(x){AST=x;const e=document.getElementById('hzau');if(!e)return;e.innerHTML=x?`<span class="mut sm">🔊 ${esc(x)}</span>`:''}
/* «Аузу билляхи…» in the reciter's own voice: [surah file, start, end] where it is recorded (found by listening analysis) */
const ISTI={hus:[18,0.5,5.6],min:[1,1.9,6.9],afs:[67,0.9,7.3]};let ISD=0;
/* basmala before ayah 1: from the start of the surah file up to ayah 1 (after the isti'adha, if that file begins with one) */
function bsm(tm,s,rc){if(!tm)return null;const a1=tm.find(x=>+x[0]===1);if(!a1)return null;const z=tm.find(x=>+x[0]===0);let b=z?z[1]:0;const I=ISTI[rc];if(I&&I[0]===s)b=Math.max(b,I[2]);const e=z&&z[2]>b?Math.min(z[2]+0.15,a1[1]-0.12):a1[1]-0.3;return e-b>1?[b,e,I&&I[0]===s?0:0.2]:null}
/* play a list of [s,a(,part)] — each rep times; gap: pause = the ayah's own length (repeat-after-me).
   A new reading starts with the isti'adha (and the basmala when it starts at ayah 1). */
function playSeq(list,rep,gap,onAy,onEnd,solo){stopA();const tk={};PL=tk;const rc=st().rc||'hus';
  const Q=[];
  if(list.length&&Date.now()-ISD>3e5){const I=ISTI[rc];if(I)Q.push({s:I[0],fx:[I[1],I[2]],i:-1})}
  if(list.length&&!solo){const [s0,a0,p0]=list[0];if(a0===1&&!p0&&s0!==1&&s0!==9)Q.push({s:s0,bs:1,i:-1})}
  list.forEach(([s,a,pj],i)=>{for(let r=0;r<rep;r++)Q.push({s,a,pj,i,r})});
  if(list.length)tmGet(rc,list[0][0]);
  let q=0;
  const fin=()=>{PL=null;clearInterval(EW);OWN=false;try{H.qStop()}catch(_){}onEnd&&onEnd()};
  const fail=()=>{if(PL!==tk)return;aSt('');toast(L().net);fin()};
  const go=()=>{if(PL!==tk)return;clearInterval(EW);if(q>=Q.length){fin();return}const c=Q[q];if(c.i>=0)onAy&&onAy(c.i,c.r,false);
    const s=c.s,k=rc+s,cur=rc+':'+s;
    const run=tm=>{if(PL!==tk)return;const se=c.fx||(c.bs?bsm(tm,s,rc):seg(tm,s,c.a,c.pj));if(!se){if(c.i<0){q++;go();return}fail();return}
      /* start a little before the first word: the iPhone loses the first fraction of a second when sound starts, and the timings begin right at the voice */
      const t1=Math.max(0,se[0]-(c.fx?0:se[2]!=null?se[2]:0.3));
      const el=QE();
      if(!el||H.qCur()!==cur){OWN=true;H.qStart(rc,s,c.a||1,t1||0.01)}
      else{el.muted=false;try{el.currentTime=t1}catch(_){}if(el.paused){const p=el.play();if(p)p.catch(()=>{})}}
      aSt('загрузка…');const t0=Date.now();let seen=false,lastT=-1,stT=Date.now();
      const done=()=>{if(PL!==tk)return;clearInterval(EW);const e=QE();try{e&&e.pause()}catch(_){}q++;
        if(c.i>=0&&gap){onAy&&onAy(c.i,c.r,true);setTimeout(go,Math.max(1500,(se[1]-t1)*1100))}else setTimeout(go,c.i<0?800:1000)};
      EW=setInterval(()=>{if(PL!==tk){clearInterval(EW);return}const e=QE();if(!e){PL=null;clearInterval(EW);aSt('');onEnd&&onEnd();return}
        const t2=se[1]<1e8?se[1]:(e.duration||1e9)-0.25;
        const ct=e.currentTime,mv=ct!==lastT;if(mv){lastT=ct;stT=Date.now()}
        /* really playing = the position moves inside the clip (paused=false alone is set as soon as play() is called, even with no network) */
        if(!seen&&mv&&!e.paused&&e.readyState>=2&&ct>=t1-0.5&&ct<t2){seen=true;aSt('');if(c.i<0)ISD=Date.now()}
        if(seen&&ct>=t2-0.03)done();
        else if((!seen&&Date.now()-t0>20000)||(seen&&!e.paused&&Date.now()-stT>15000))fail()},25)};
    if(c.fx){run(null);return}
    if(TMC[k]!==undefined){run(TMC[k]);return}
    /* timings not here yet: start the player inside the tap (silent), jump once they arrive */
    if(H.qCur()!==cur){OWN=true;H.qStart(rc,s,c.a||1);const e=QE();if(e)e.muted=true}
    aSt('загрузка…');tmGet(rc,s).then(run)};
  go();return tk}
/* ayah timings of the surah file, cached: [[ayah,startSec],…] → [start,end] of one ayah */
let EW=0;const TMC={};
function tmGet(rc,s){const k=rc+s;if(TMC[k]!==undefined)return Promise.resolve(TMC[k]);return Promise.resolve(H.krTm(rc,s)).then(t=>{TMC[k]=t||null;return TMC[k]}).catch(()=>null)}
function seg(tm,s,a,j){const r0=segA(tm,s,a);if(!r0||!j)return r0;const u=ptKey(s,a),P=u&&PTT[u][st().rc||'hus'];if(!P)return r0;return [r0[0]+P[j-1],j<P.length?r0[0]+P[j]-0.08:r0[1],j>1?0.2:r0[2]]}
function segA(tm,s,a){if(!tm)return null;const i0=tm.findIndex(x=>+x[0]===a);if(i0<0)return null;const x=tm[i0],pv=tm[i0-1],nx=tm.slice(i0+1).find(y=>y[1]>x[1]);
  const pe=pv?(pv[2]||pv[1]):0,ne=nx?nx[1]:1e9;let e=x[2]&&x[2]>x[1]?Math.min(x[2]+0.15,ne-0.12):ne-0.3;
  return [x[1],e,Math.max(0,Math.min(0.6,(x[1]-pe)*0.6))]}
function segOld(tm,s,a){if(!tm)return null;const i=tm.findIndex(x=>+x[0]===a);if(i<0)return null;const t1=tm[i][1],nx=tm.slice(i+1).find(x=>x[1]>t1);return [t1,nx?nx[1]:1e9]}
/* ---------- UI helpers ---------- */
let V=null;
const hd=t=>`<div class="krhd hzw"><button class="zx" data-a="${V&&V.v!=='home'?'hzhome':'close'}" aria-label="back">${V&&V.v!=='home'?'‹':'✕'}</button><h2 class="h2">${t}</h2><span></span></div>`;
const rng=(s,a1,a2,u)=>u!=null&&PU[u]?sur(u)+(PT(u)?` · ${ptW(a2>a1?2:1)} ${a1===a2?a1:a1+'–'+a2}`:(a1===uA(u)&&a2===uA(u)+tot(u)-1?'':` · ${a1===a2?a1:a1+'–'+a2}`)):`${sur(s)} ${a1===1&&a2===tot(s)?'':a1===a2?a1:a1+'–'+a2}`.trim();
/* lesson = listen ×3, along ×1, after-reciter ×3 (with pauses), two rounds from memory ≈ 14 × the passage's length, + a minute of reading the steps */
const secOf=l=>l.reduce((t,[s,a,j])=>t+strip(ayT(s,a,j)).replace(/\s/g,'').length/({hus:2.5,min:2.9,afs:3.1}[st().rc]||2.7),0);
const nwMin=p=>{if(!p.nw)return 0;if(!AR)return Math.max(3,(p.nw[2]-p.nw[1]+1)*2);const [s,a1,a2,u]=p.nw;return Math.max(2,Math.round(14*secOf(PT(u)?items(u,a1,a2):(()=>{const o=[];for(let a=a1;a<=a2;a++)o.push([s,a]);return o})())/60+1))};
const rvMin=p=>{const q=p.rc.concat(p.ol);if(!AR)return q.length*2;return Math.round(q.reduce((t,u)=>t+Math.max(0.5,2.5*secOf(items(u,1,Math.min(nOf(u),tot(u))))/60),0))};
const estMin=p=>Math.max(1,nwMin(p)+rvMin(p));
function goalPct(){let a=0,b=0;for(const s of PATH){a+=Math.min(nOf(s),tot(s));b+=tot(s)}return [a,b]}
function untilDate(){const [a,b]=goalPct(),p=st().pace||3,f=st().foc,fx=f&&PU[f]&&!full(f)?tot(f)-nOf(f):0;if(a>=b)return '';const d=new Date(today()+'T12:00');d.setDate(d.getDate()+Math.ceil((b-a+fx)/p));if(S().lang==='az')return d.getDate()+' '+['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'][d.getMonth()];return d.toLocaleDateString(S().lang==='az'?'az-AZ':S().lang==='en'?'en-GB':'ru-RU',{day:'numeric',month:'long'})}
const qPct=()=>{let n=0;for(const k in st().b)n+=PU[k]?0:Math.min(st().b[k].n||0,tot(+k));return n/6236*100};
function col(s){const x=st().b[s];if(!x||!x.n)return 's';if(!full(s))return 'b';return x.due<=today()?'y':'g'}
const sab=s=>{const n=sur(s)||'';return n.replace(/^(аль-|ан-|ат-|ас-|аш-|аз-|ад-|ар-|əl-|ən-|ət-|əs-|əş-|əz-|əd-|ər-|al-|an-|at-|as-|ash-|az-|ad-|ar-)/i,'');};
/* ---------- card in the Quran tab ---------- */
function card(){const a=st(),l=L(),p=plan(),[x,y]=goalPct(),pc=Math.round(x/y*100),dn=lessonDone(p);
  return `<section class="card krc hzc"><div class="hd"><h2 class="u-fs20px h2">${l.t}</h2><button class="krlk" data-a="hzhome">${pc}% ›</button></div>
  <p class="mut sm" style="margin:0 0 8px">${l.card}</p><div class="hzbar"><b style="width:${pc}%"></b></div>
  <div class="krgo" style="margin-top:12px"><button class="krgb" data-a="hzgo" aria-label="${l.start}"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button><button class="krgt" data-a="hzgo"><b>${dn?l.done:(p.n||p.r)?l.cont:l.start}</b><small>${p.nw?l.nw+': '+rng(...p.nw):''}${(p.rc.length+p.ol.length)?' · '+l.rvT.toLowerCase()+' '+(p.rc.length+p.ol.length):''}</small></button></div>
  <p class="mut sm rqcn">${l.pts} · ${l.draft}</p></section>`}
/* ---------- home ---------- */
function home(){stopA();V={v:'home'};arLoad().catch(()=>{});try{const p0=st().on&&plan();if(p0&&p0.nw)tmGet(st().rc||'hus',p0.nw[0]);PB.forEach(u=>tmGet(st().rc||'hus',uS(u)))}catch(_){}const a=st(),l=L();if(!a.on){known0();return}
  const p=plan(),[x,y]=goalPct(),pc=Math.round(x/y*100),ud=untilDate(),dn=lessonDone(p);
  const row=(ok,t,sub,pt)=>`<div class="hzit"><span class="hzck ${ok?'on':''}">${ok?'✓':''}</span><span class="hzl"><b>${t}</b><small class="mut">${sub}</small></span>${pt?`<span class="hzpt">+${pt}</span>`:''}</div>`;
  const rv=p.rc.length+p.ol.length;
  let g='';for(const s of PATH){const nm=sab(s);g+=`<button class="${col(s)}" data-a="hzs" data-v="${s}"><b>${s}</b><span${nm.length>9?' class="lg"':''}>${esc(nm)}</span></button>`}
  sheetIn(hd(l.t)+`<div class="hzw">
  <div class="hzcard"><div class="mut sm">${l.goal}</div><div class="hzbig"><b>${pc}%</b><span class="mut sm">${x} ${l.of} ${y} ${l.ay}${ud?' · '+l.until+' '+ud:''}</span></div><div class="hzbar"><b style="width:${pc}%"></b></div>${(()=>{const dn2=PB.filter(u=>full(u)).length,on2=PB.some(u=>nOf(u)>0);return on2?`<p class="mut sm" style="margin:8px 0 0">${l.psg} · ${dn2} ${l.of} ${PB.length}</p>`:''})()}${x>=y?`<p class="sm" style="margin:10px 0 0;color:var(--acc)">${l.allDone}</p>`:''}</div>
  <div class="hzcard"><div class="b" style="margin-bottom:2px">${l.today}</div>
  ${row(p.n,l.nw,p.nw?rng(...p.nw)+' · ~'+nwMin(p)+' '+l.min:l.none,10)}
  ${row(p.r&&p.rc.length,l.rc,p.rc.length?p.rc.map(sur).join(' · '):l.none,rv&&!p.nw?5:0)}
  ${row(p.r&&p.ol.length,l.ol,p.ol.length?p.ol.map(sur).join(' · '):l.none,0)}
  ${row(getDay(today()).done.quran,l.rd,l.rdS+' · '+Math.min(5,Math.floor((p.sec||0)/60))+' / 5 '+l.min,8)}
  ${dn?`<p class="hzok">${l.done} ✓</p>${moreB()}`:`<button class="btn" data-a="hzgo" style="margin-top:12px;width:100%">${(p.n||p.r)?l.cont:l.start} · ~${estMin(p)} ${l.min}</button>`}</div>
  <div class="hzcard"><div class="hzrow"><b>${l.map}</b><span class="mut sm">${PATH.filter(full).length} ${l.of} ${PATH.length} ${l.sur}</span></div><div class="hzg">${g}</div>
  <p class="mut sm hzlg"><i class="g"></i>${l.leg[0]}<i class="y"></i>${l.leg[1]}<i class="b"></i>${l.leg[2]}<i class="s"></i>${l.leg[3]}</p></div>
  <div class="hzstat"><div><b>🔥 ${curStr()}</b><small>${l.days}</small></div><div><b>${Object.keys(a.b).filter(k=>full(K(k))).length}</b><small>${l.learned}</small></div><div><b>${qPct().toFixed(1).replace('.',S().lang==='en'?'.':',')}%</b><small>${l.quran}</small></div></div>
  <div class="hzcard"><div class="b">${l.psg}</div><p class="mut sm" style="margin:2px 0 4px">${l.psgS}</p>${PB.map(sRow).join('')}</div>
  <button class="row hzlink" data-a="hzfree"><span class="lb"><span>${l.fr}</span><em>${l.frS}</em></span><span>›</span></button>
  <button class="row hzlink" data-a="hzall"><span class="lb"><span>${l.other}</span></span><span>›</span></button>
  <button class="row hzlink" data-a="hzset"><span class="lb"><span>${l.set}</span><em>${RC[a.rc][1+li()]} · ${l.paceS[[1,3,5].indexOf(a.pace||3)]||a.pace} · ${l.rm.toLowerCase()} ${a.rm||l.rmOff.toLowerCase()}</em></span><span>›</span></button>
  <p class="mut sm" style="text-align:center;margin:10px 0 0">${l.draft} · v24</p></div>`)}
/* redraw the same screen without jumping to the top */
function keep(fn){const sh=document.querySelector('#sheetW .sh'),y=sh?sh.scrollTop:0;fn();const s2=document.querySelector('#sheetW .sh');if(s2)s2.scrollTop=y}
/* ---------- step 0: what do you know + reciter ---------- */
function known0(){V={v:'k0',sel:V&&V.sel||[]};const l=L();
  const L0=PATH.slice(0,12).concat([102,97,95,94,93]);
  sheetIn(hd(l.k0)+`<div class="hzw"><p class="mut sm" style="margin:0 0 10px">${l.k0s}</p><div class="hzcard">${L0.map(s=>`<button class="hzit hzpick" data-a="hzk" data-v="${s}"><span class="hzck ${V.sel.includes(s)?'on':''}">${V.sel.includes(s)?'✓':''}</span><span class="hzl"><b>${esc(sur(s))}</b><small class="mut">${ayN(tot(s))}</small></span></button>`).join('')}</div>
  <button class="btn" data-a="hzk0ok" style="width:100%">${l.next}</button></div>`)}
function setSheet(first){V={v:'set',first:!!first,rc:st().rc,pace:st().pace||3,rm:st().rm||''};drawSet()}
function drawSet(){const l=L();
  sheetIn(hd(l.rcT)+`<div class="hzw"><p class="mut sm" style="margin:0 0 10px">${l.rcS}</p><div class="hzcard">${Object.keys(RC).map(k=>`<button class="hzit hzpick" data-a="hzrc" data-v="${k}"><span class="hzck ${V.rc===k?'on':''}">${V.rc===k?'✓':''}</span><span class="hzl"><b>${RC[k][1+li()]}</b>${k==='hus'?`<small style="color:var(--acc)">${l.rec}</small>`:''}</span><span class="hzplay" data-a="hzrcp" data-v="${k}">▶︎</span></button>`).join('')}</div>
  <div class="hzcard"><div class="b" style="margin-bottom:8px">${l.pace}</div><div class="hztab">${[1,3,5].map((n,i)=>`<button class="${V.pace===n?'on':''}" data-a="hzpace" data-v="${n}">${l.paceS[i]}</button>`).join('')}</div></div>
  <div class="hzcard"><div class="b">${l.rm}</div><p class="mut sm" style="margin:2px 0 10px">${l.rmS}</p><div class="hztab">${['','06:30','08:00','20:00'].map(t=>`<button class="${V.rm===t?'on':''}" data-a="hzrm" data-v="${t}">${t||l.rmOff}</button>`).join('')}</div>
  <input type="time" class="hztime" value="${V.rm||''}" data-a="hzrmt" aria-label="${l.rm}"></div>
  <button class="btn" data-a="hzsetok" style="width:100%">${V.first?l.next:l.save}</button></div>`)}
/* ---------- all surahs ---------- */
function allS(){stopA();V={v:'all'};const l=L();let h='';
  STG.forEach(([a,b],i)=>{h+=`<p class="hzsh">${i+1} · ${l.st[i]}</p><div class="hzcard">`+PATH.slice(a,b).map(sRow).join('')+'</div>'});
  h+=`<p class="hzsh">${l.other}</p><div class="hzcard">`;for(let s=1;s<=114;s++)if(!PATH.includes(s))h+=sRow(s);h+='</div>';
  sheetIn(hd(l.other)+`<div class="hzw">${h}</div>`)}
function sRow(s){const l=L(),n=nOf(s),c=col(s);return `<button class="hzit hzpick" data-a="hzs" data-v="${s}"><span class="hzdot ${c}"></span><span class="hzl"><b>${PU[s]?'':s+'. '}${esc(sur(s))}</b><small class="mut">${n?Math.min(n,tot(s))+' / ':''}${(PT(s)?tot(s)+' '+ptW(tot(s)):ayN(tot(s)))}${st().foc===s?' · '+l.focus:''}</small></span><span class="mut">›</span></button>`}
function surS(s){stopA();V={v:'sur',s};const l=L(),n=nOf(s);
  sheetIn(hd(`${PU[s]?'':s+'. '}${esc(sur(s))}`)+`<div class="hzw"><div class="hzcard"><p style="margin:0 0 8px">${l.prog.replace('{w}',(PT(s)?ptW(tot(s)):ayG(tot(s)))).replace('{a}',Math.min(n,tot(s))).replace('{b}',tot(s))}</p><div class="hzbar"><b style="width:${Math.min(100,n/tot(s)*100)}%"></b></div></div>
  ${full(s)?'':`<button class="btn" data-a="hzfoc" data-v="${s}" style="width:100%">${PU[s]?l.learnP:l.learnThis}</button>`}
  ${full(s)?'':`<button class="btn ghost" data-a="hzknow" data-v="${s}" style="width:100%;margin-top:8px">${PU[s]?l.knownP:l.known}</button>`}
  ${n?`<button class="btn" data-a="hzfr" data-v="${s}" style="width:100%;margin-bottom:8px">${(PU[s]?l.rvThisP:l.rvThis)}</button>`:''}
  ${n?`<button class="btn ghost" data-a="hzrst" data-v="${s}" style="width:100%;margin-top:8px;color:var(--red)">${(PU[s]?l.resetP:l.reset)}</button>`:''}</div>`)}
/* ---------- free review: any surah already known, any time ---------- */
const knownS=()=>Object.keys(st().b).map(K).filter(s=>nOf(s)>0).sort((p,q)=>PATH.indexOf(p)<0?1:PATH.indexOf(q)<0?-1:PATH.indexOf(p)-PATH.indexOf(q));
function freeS(){stopA();V={v:'fr'};const l=L(),k=knownS();
  sheetIn(hd(l.fr)+`<div class="hzw"><p class="mut sm" style="margin:0 0 10px">${l.frS}</p>${k.length?`<div class="hzcard">${k.map(s=>`<button class="hzit hzpick" data-a="hzfr" data-v="${s}"><span class="hzdot ${col(s)}"></span><span class="hzl"><b>${esc(sur(s))}</b><small class="mut">${full(s)?(PT(s)?tot(s)+' '+ptW(tot(s)):ayN(tot(s))):Math.min(nOf(s),tot(s))+' / '+(PT(s)?tot(s)+' '+ptW(tot(s)):ayN(tot(s)))}</small></span><span>›</span></button>`).join('')}</div>`:`<p class="mut">${l.frE}</p>`}
  <button class="btn ghost" data-a="hzhome" style="width:100%">${l.ok}</button></div>`)}
/* ---------- lesson ---------- */
function go(){const p=plan();if(p.nw&&!p.n){if(AR){trLoad(p.nw[0]);learn(0);return}arLoad().then(()=>{trLoad(p.nw[0]);learn(0)}).catch(()=>toast(L().net));return}
  const q=p.rc.concat(p.ol);if(q.length&&!p.r){if(AR){rev(0);return}arLoad().then(()=>rev(0)).catch(()=>toast(L().net));return}
  finish()}
function ays(){const [s,a1,a2,u]=plan().nw;if(PT(u))return items(u,a1,a2);const o=[];for(let a=a1;a<=a2;a++)o.push([s,a]);return o}
function learn(k){stopA();tjLoad();try{const p0=plan();if(p0.nw)tmGet(st().rc||'hus',p0.nw[0])}catch(_){}const l=L(),p=plan(),[s,a1,a2]=p.nw;V={v:'ln',k,show:0,cur:-1,rp:0,your:0,mean:V&&V.mean||0};
  const list=ays();
  const steps=`<div class="hzsteps">${[0,1,2,3,4].map(i=>`<i class="${i<=k?'on':''}"></i>`).join('')}</div>`;
  sheetIn(hd(PU[nwU(p)]?esc(sur(nwU(p)))+(PT(nwU(p))?` · ${a1===a2?a1:a1+'–'+a2} / ${tot(nwU(p))}`:''):rng(s,a1,a2))+`<div class="hzw"><p class="mut sm" style="margin:0">${l.step} ${k+1} / 5 · <b>${l.s[k]}</b></p>${steps}
  <p class="mut sm" style="margin:0 0 10px">${l.sH[k]}</p>
  ${tjBar()}<div class="hzcard hzar" id="hzar" style="--hzfs:${fsz()}px">${arBlock(list,k)}</div>${k<=2?tjLeg():''}
  <div id="hzst" class="hzst mut sm"></div><div id="hzau"></div>
  ${k<=2?`<div class="hzctl"><button class="btn ghost" data-a="hzpl" id="hzplb">${PL?'■ '+l.stop:'▶︎ '+l.listen}</button><button class="btn ghost" data-a="hzmean">${l.mean}</button></div>`:''}
  ${k===3?`<button class="btn ghost" data-a="hzshow" style="width:100%">${l.show}</button>`:''}
  ${k===4?`<button class="btn ghost" data-a="hzshow" style="width:100%">${l.show}</button><div class="hzrate" id="hzrate" hidden>${l.r.map((t,i)=>`<button class="r${i}" data-a="hzlr" data-v="${i}">${t}</button>`).join('')}</div>`:`<button class="btn" data-a="hznx" style="width:100%;margin-top:10px">${l.next} →</button>`}
  </div>`);
  if(k<=2){plSteps();paint()}}
function arBlock(list,k){const tr=TR[S().lang+list[0][0]]||[];return list.map(([s,a,pj],i)=>{const t=ayT(s,a,pj);let h;
  if(k<=2||V.show)h=colAy(t);else if(k===3)h=esc(fl(t));else h=`<span class="hzhid">${'•'.repeat(Math.min(14,Math.ceil(strip(t).length/3)))}</span>`;
  return `<div class="hzay ${V.cur===i?'cur':''}" data-i="${i}"><span class="hzt">${h}</span><span class="hzn">${pj||a}</span>${V.mean&&k<=2&&tr[a-1]&&(!pj||pj===tot(ptKey(s,a)))?`<p class="hzm">${esc(tr[a-1])}</p>`:''}</div>`}).join('')}
function paint(){const el=document.getElementById('hzar');if(!el||V.v!=='ln')return;el.innerHTML=arBlock(ays(),V.k);const st0=document.getElementById('hzst');const l=L();
  const pb=document.getElementById('hzplb');if(pb)pb.textContent=PL?'■ '+l.stop:'▶︎ '+l.listen;
  if(st0)st0.textContent=V.cur<0?'':V.your?l.your:(V.k===0||V.k===2?`${l.rep} ${V.rp+1} / 3`:'')}
function plSteps(){const k=V.k,list=ays(),me=V;
  playSeq(list,k===1?1:3,k===2,(i,r,y)=>{if(V!==me)return;V.cur=i;V.rp=r;V.your=y;paint()},()=>{if(V!==me)return;V.cur=-1;V.your=0;paint()})}
function rev(i,fq){stopA();tjLoad();try{const q0=fq||plan().rc.concat(plan().ol);if(q0[i]!=null)tmGet(st().rc||'hus',uS(q0[i]))}catch(_){}const l=L(),p=plan(),q=fq||p.rc.concat(p.ol);if(i>=q.length){p.r=1;streak();save();finish();return}
  const s=q[i],n=Math.min(nOf(s),tot(s));V={v:'rv',i,s,show:0,hint:0,fq,cur:-1};
  const list=items(s,1,n);
  const body=()=>list.map(([s2,a,pj],j)=>{const t=ayT(s2,a,pj);return `<div class="hzay hztap ${V.cur===j?'cur':''}" data-a="hzay" data-v="${j}"><span class="hzt">${V.show||V.solo===j?colAy(t):V.hint?esc(fl(t)):`<span class="hzhid">${'•'.repeat(Math.min(14,Math.ceil(strip(t).length/3)))}</span>`}</span><span class="hzn">${pj||a}</span></div>`}).join('');
  V.body=body;V.list=list;
  sheetIn(hd(l.rvT+` · ${i+1} / ${q.length}`)+`<div class="hzw"><p class="b" style="margin:0">${esc(PU[s]?sur(s):rng(s,1,n))}</p><p class="mut sm" style="margin:2px 0 10px">${l.rvS}</p>
  ${tjBar()}<div class="hzcard hzar" id="hzrv" style="--hzfs:${fsz()}px">${body()}</div><div id="hzleg">${V.show?tjLeg():''}</div>
  <div class="hztab hzrvm" id="hzrvm">${rvTabs()}</div>
  <button class="btn ghost" data-a="hzlis" id="hzlisb" style="width:100%;margin-top:8px">▶︎ ${l.listen}</button><div id="hzau" style="text-align:center;margin-top:6px"></div>
  <div class="hzrate">${l.r.map((t,j)=>`<button class="r${j}" data-a="hzrr" data-v="${j}">${t}</button>`).join('')}</div></div>`)}
function rvTabs(){const l=L(),m=V.show?2:V.hint?1:0;return [[0,l.hide],[1,l.hint],[2,l.show]].map(([k,t])=>`<button class="${m===k?'on':''}" data-a="hzvm" data-v="${k}">${t}</button>`).join('')}
function rvPaint(){const b=document.getElementById('hzrv');if(b&&V.body){b.innerHTML=V.body();b.style.setProperty('--hzfs',fsz()+'px')}const lg=document.getElementById('hzleg');if(lg)lg.innerHTML=V.show?tjLeg():'';const m=document.getElementById('hzrvm');if(m)m.innerHTML=rvTabs();const lb=document.getElementById('hzlisb');if(lb)lb.textContent=(PL?'■ '+L().stop:'▶︎ '+L().listen)}
function finish(){stopA();const l=L(),p=plan(),a=st();V={v:'fin'};
  const nxt=[];for(const u of (p.ln||(p.nw&&p.n?[nwU(p)]:[]))){const x=a.b[u];if(x)nxt.push([u,x.due])}for(const s of p.rc.concat(p.ol)){const x=a.b[s];if(x)nxt.push([s,x.due])}
  const dd=d=>{const n=Math.round((new Date(d)-new Date(today()))/864e5);return n<=1?l.tomorrow:l.inD.replace('{n}',n)};
  const tipS=p.nw&&p.n?nwU(p):(p.rc[0]||p.ol[0]);
  sheetIn(hd(l.done)+`<div class="hzw" style="text-align:center"><div class="hzbadge">✓</div><div class="hzbigt">${l.fin}</div>
  <p class="mut" style="margin:2px 0 14px">${p.nw&&p.n?esc(rng(...p.nw))+' '+l.finN:l.finR}</p>
  <div class="hzcard" style="text-align:left">${p.nw?`<div class="hzit"><span class="hzck ${p.n?'on':''}">${p.n?'✓':''}</span><span class="hzl"><b>${l.nw}</b><small class="mut">${esc(rng(...p.nw))}</small></span><span class="hzpt">+10</span></div>`:''}
  ${(p.rc.length+p.ol.length)?`<div class="hzit"><span class="hzck ${p.r?'on':''}">${p.r?'✓':''}</span><span class="hzl"><b>${l.rvT}</b><small class="mut">${p.rc.concat(p.ol).map(sur).join(' · ')}</small></span><span class="hzpt">${p.nw&&p.n?'':'+5'}</span></div>`:''}<div class="hzit"><span class="hzck ${getDay(today()).done.quran?'on':''}">${getDay(today()).done.quran?'✓':''}</span><span class="hzl"><b>${l.rd}</b><small class="mut">${l.rdS} · ${Math.min(5,Math.floor((p.sec||0)/60))} / 5 ${l.min}</small></span><span class="hzpt">+8</span></div></div>
  ${nxt.length?`<div class="hzcard" style="text-align:left"><b class="sm">${l.when}</b><p class="mut sm" style="margin:4px 0 0">${nxt.slice(0,4).map(([s,d])=>esc(sur(s))+' — '+dd(d)).join(' · ')}</p></div>`:''}
  ${tipS?`<div class="hztip">${l.tip.replace('{s}',esc(sur(tipS)))}</div>`:''}
  ${moreB()}<button class="btn" data-a="hzhome" style="width:100%;margin-top:12px">${l.ok}</button></div>`)}
/* one more portion of new ayahs today (same pace; points stay at the daily cap) */
function moreB(){const p=plan(),s=nextSur();if(!lessonDone(p)||!s)return '';const l=L(),c=chunk(s);return `<button class="btn ghost" data-a="hzmore" style="width:100%;margin-top:12px">${l.more} · ${esc(rng(...c))}</button><p class="mut sm" style="margin:6px 0 0;text-align:center">${l.moreS}</p>`}
/* ---------- points ---------- */
function give(){const p=plan(),d=today(),day=getDay(d);
  if(p.n&&!day.done.q_hifz){day.done.q_hifz=true;toast('✓ '+L().nw+' · +10');try{haptic('medium')}catch(_){}}
  if(p.r&&!day.hzr){day.hzr=1}
  save()}
/* ---------- 5 minutes of lessons = «Reading the Quran» (+8 once a day) ---------- */
setInterval(()=>{if(!V||(V.v!=='ln'&&V.v!=='rv')||document.hidden)return;const w=document.getElementById('sheetW');if(!w||w.hidden||!w.querySelector('.hzw'))return;
  const p=plan();p.sec=(p.sec||0)+5;const day=getDay(today());if(p.sec>=300&&!day.done.quran){day.done.quran=true;toast('✓ '+L().rd+' · +8');try{haptic('medium')}catch(_){}}save()},5000);
/* ---------- clicks ---------- */
function click(a,v,b){if(!a||a.slice(0,2)!=='hz')return false;window.HZ.dirty=1;const A=st(),d=today();if(a!=='hzau')unlock();
  if(a==='hzhome'){home();return true}
  if(a==='hzgo'){if(!A.on){home();return true}const p=plan();if(lessonDone(p)){if(!document.querySelector('#sheetW:not([hidden]) .hzw'))home();else finish();return true}go();return true}
  if(a==='hzk'){const s=+v,i=V.sel.indexOf(s);i<0?V.sel.push(s):V.sel.splice(i,1);keep(known0);return true}
  if(a==='hzk0ok'){for(const s of V.sel)A.b[s]={n:tot(s),bx:2,due:d,t:addD(d,-30)};A.day=null;save();setSheet(true);return true}
  if(a==='hzrc'){V.rc=v;keep(drawSet);return true}
  if(a==='hzrcp'){const k=v,o=A.rc;A.rc=k;playSeq([[1,2]],1,false);A.rc=o;return true}
  if(a==='hzpace'){V.pace=+v;keep(drawSet);return true}
  if(a==='hzrm'){V.rm=v;keep(drawSet);return true}
  if(a==='hzrmt')return true;
  if(a==='hzsetok'){stopA();const ti=document.querySelector('.hztime');if(ti&&/^\d\d:\d\d$/.test(ti.value)&&!['06:30','08:00','20:00'].includes(ti.value))V.rm=ti.value;A.rc=V.rc;A.pace=V.pace;A.rm=V.rm;H.sync();if(V.first)A.on=1;if(A.day&&!A.day.n)A.day=null;save();home();return true}
  if(a==='hzset'){setSheet(false);return true}
  if(a==='hzall'){allS();return true}
  if(a==='hzfree'){freeS();return true}
  if(a==='hzay'){if(V.v!=='rv'||!V.list)return true;const j=+v,me=V;if(PL&&V.solo===j){stopA();V.cur=-1;V.solo=null;rvPaint();return true}
    V.cur=j;V.solo=j;rvPaint();playSeq([V.list[j]],1,false,()=>{},()=>{if(V!==me)return;V.cur=-1;V.solo=null;rvPaint()},1);rvPaint();return true}
  if(a==='hztj'){if(V&&V.v==='rv'){const el=b&&b.closest&&b.closest('[data-a="hzay"]');if(el)return click('hzay',el.dataset.v,el)}const e=L().tjE[v];if(e)toast(e);return true}
  if(a==='hztjo'){A.tj=tjOn()?0:1;save();const x=document.querySelector('.hzsw');if(x)x.classList.toggle('on',tjOn());if(V.v==='ln'){paint();const lg=document.querySelector('.hzleg');if(V.k<=2){if(lg)lg.outerHTML=tjLeg()||'<p class="hzleg" hidden></p>';else{const c=document.getElementById('hzar');if(c&&tjOn())c.insertAdjacentHTML('afterend',tjLeg())}}}else if(V.v==='rv')rvPaint();return true}
  if(a==='hzfs'){const i=Math.max(0,Math.min(FS.length-1,(A.fs!=null?A.fs:1)+(+v)));A.fs=i;save();const c=document.getElementById('hzar')||document.getElementById('hzrv');if(c)c.style.setProperty('--hzfs',fsz()+'px');return true}
  if(a==='hzmore'){const p=plan(),s=nextSur();if(!s||!lessonDone(p))return true;p.nw=chunk(s);p.n=0;p.ex=(p.ex||0)+1;save();arDo(()=>{trLoad(uS(s));learn(0)});return true}
  if(a==='hzfr'){const s=K(v);arDo(()=>rev(0,[s]));return true}
  if(a==='hzs'){surS(K(v));return true}
  if(a==='hzfoc'){A.foc=K(v);if(A.day&&!A.day.n)A.day=null;save();home();return true}
  if(a==='hzknow'){const s=K(v);A.b[s]={n:tot(s),bx:2,due:d,t:addD(d,-30)};if(A.foc===s)A.foc=0;if(A.day&&!A.day.r)A.day=null;save();surS(s);return true}
  if(a==='hzrst'){if(!confirm(L().resetQ))return true;delete A.b[K(v)];if(A.day&&!A.day.n)A.day=null;save();surS(K(v));return true}
  if(a==='hzpl'){if(V.v!=='ln')return true;if(PL){stopA();V.cur=-1;V.your=0;paint()}else{plSteps();paint()}return true}
  if(a==='hzmean'){if(V.v!=='ln')return true;V.mean=!V.mean;trLoad(plan().nw[0]).then(()=>paint());return true}
  if(a==='hznx'){if(V.v!=='ln')return true;learn(V.k+1);return true}
  if(a==='hzshow'){V.show=1;if(V.v==='ln'){paint();const r=document.getElementById('hzrate');if(r)r.hidden=false}else if(V.v==='rv'){rvPaint()}return true}
  if(a==='hzhint'){if(V.v==='rv'){V.hint=1;rvPaint()}return true}
  if(a==='hzvm'){if(V.v==='rv'){const k=+v;V.show=k===2?1:0;V.hint=k===1?1:0;rvPaint()}return true}
  if(a==='hzlis'){if(V.v!=='rv')return true;const wasSolo=V.solo!=null;V.solo=null;if(PL&&wasSolo){stopA();V.cur=-1}if(PL){stopA();V.cur=-1;rvPaint();return true}const n=Math.min(nOf(V.s),tot(V.s)),list=items(V.s,1,n),me=V;
    playSeq(list,1,false,i=>{if(V!==me)return;V.cur=i;rvPaint();const c=document.querySelector('#hzrv .hzay.cur');if(c)c.scrollIntoView({block:'nearest',behavior:'smooth'})},()=>{if(V!==me)return;V.cur=-1;rvPaint()});rvPaint();return true}
  if(a==='hzlr'){if(V.v!=='ln'||V.k!==4)return true;const p=plan(),s=nwU(p),a2=PT(s)?p.nw[2]:p.nw[2]-uA(s)+1;
    if(v==='2'){toast(L().forgot);learn(2);return true}
    const x=A.b[s]||{n:0,bx:0,due:d,t:d};x.n=Math.max(x.n,a2);x.bx=1;x.due=addD(d,1);x.t=d;if(full2(x,s))x.lv=1;A.b[s]=x;if(full(s)&&A.foc===s)A.foc=0;if(PU[s]&&full(s))x.lv=0;
    p.n=1;p.ln=(p.ln||[]).filter(u=>u!==s).concat([s]);streak();save();give();H.sync();sfx&&sfx('tick');const q=p.rc.concat(p.ol);if(q.length&&!p.r)rev(0);else finish();return true}
  if(a==='hzrr'){if(V.v!=='rv')return true;const x=A.b[V.s];if(x){const j=+v;if(j===0){x.bx=Math.min(6,(x.bx||1)+1);x.due=addD(d,IV[x.bx])}else if(j===1){x.bx=Math.max(1,Math.min(x.bx||1,2));x.due=addD(d,1)}else{x.bx=0;x.due=addD(d,1)}}
    if(V.fq){const day=getDay(d);if(!day.hzr)day.hzr=1;streak();save();toast('✓ '+L().frOk);freeS();return true}
    const p=plan(),q=p.rc.concat(p.ol);if(V.i+1>=q.length){p.r=1;streak();save();give();finish()}else{save();rev(V.i+1)}return true}
  return false}
/* stop audio when the sheet closes */
new MutationObserver(()=>{const w=document.getElementById('sheetW');if(w&&(w.hidden||!w.querySelector('.hzw')))stopA()}).observe(document.getElementById('sheetW'),{attributes:true,childList:true});
const css=document.createElement('style');css.textContent=`
.hzw{padding:0 2px 10px}.hzw .h2{flex:1}
.hzcard{background:var(--card);border-radius:20px;padding:14px 16px;margin:0 0 12px;box-shadow:0 4px 14px rgba(20,60,140,.06)}
.hzbar{height:8px;border-radius:5px;background:var(--track);overflow:hidden}.hzbar b{display:block;height:100%;background:var(--acc);border-radius:5px}
.hzbig{display:flex;align-items:baseline;gap:8px;margin:2px 0 8px}.hzbig b{font-size:30px;font-weight:800}
.hzit{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--track);width:100%;background:none;border-left:0;border-right:0;border-bottom:0;text-align:left;color:inherit;font:inherit}.hzcard>.hzit:first-child,.hzcard>.b+.hzit{border-top:0}
.hzck{width:26px;height:26px;border-radius:50%;border:2px solid var(--track);flex:none;display:grid;place-items:center;font-size:14px;color:#fff}.hzck.on{background:var(--acc);border-color:var(--acc)}
.hzl{flex:1;display:flex;flex-direction:column;min-width:0}.hzl small{font-size:13px}
.hzpt{font-size:12px;font-weight:700;color:var(--acc);background:rgba(47,107,255,.1);border-radius:12px;padding:4px 9px}
.hzok{text-align:center;color:var(--acc);font-weight:700;margin:12px 0 0}
.hzrow{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}
.hztap{cursor:pointer;-webkit-tap-highlight-color:transparent}
.hzg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.hzg button{height:46px;border:0;border-radius:12px;font:600 10px Inter,sans-serif;color:#fff;padding:0 2px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.15}
.hzg button b{font-size:13px;font-weight:700}.hzg button span{font-size:10px;font-weight:500;white-space:nowrap;max-width:100%;overflow:hidden}.hzg button span.lg{font-size:8.5px;letter-spacing:-.2px}
.hzg .g,.hzdot.g,.hzlg i.g{background:#34C759}.hzg .y,.hzdot.y,.hzlg i.y{background:#F2B33D}.hzg .b,.hzdot.b,.hzlg i.b{background:var(--acc)}.hzg .s{background:var(--track);color:var(--mut)}.hzdot.s,.hzlg i.s{background:var(--track)}
.hzlg{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;margin:10px 0 0}.hzlg i{width:10px;height:10px;border-radius:50%;display:inline-block;margin-right:-6px}
.hzstat{display:flex;justify-content:space-around;text-align:center;margin:0 0 12px}.hzstat b{display:block;font-size:17px}.hzstat small{color:var(--mut);font-size:12px}
.hzlink{margin-bottom:8px}
.hzsh{font-size:13px;font-weight:700;color:var(--mut);margin:14px 2px 6px;text-transform:uppercase;letter-spacing:.04em}
.hzdot{width:12px;height:12px;border-radius:50%;flex:none}
.tj{font-style:normal}.tj.m6{color:#B0102B}.tj.m4{color:#E0332B}.tj.m2{color:#E8740F}.tj.m1{color:#B98800}.tj.gn{color:#14923A}.tj.qq{color:#1E6FD6}.tj.sl{color:#9AA3B2}
[data-theme=dark] .tj.m6{color:#FF5A72}[data-theme=dark] .tj.m4{color:#FF7A6B}[data-theme=dark] .tj.m2{color:#FFA14D}[data-theme=dark] .tj.m1{color:#F2C94C}[data-theme=dark] .tj.gn{color:#4ED17A}[data-theme=dark] .tj.qq{color:#6FB0FF}[data-theme=dark] .tj.sl{color:#76829C}
.hztjb{display:flex;align-items:center;gap:10px;margin:0 0 8px;font:600 14px Inter,sans-serif}.hzsw{width:44px;height:26px;border-radius:13px;border:0;background:var(--track);position:relative;padding:0;flex:none}.hzsw i{position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:left .15s}.hzsw.on{background:#22B26B}.hzsw.on i{left:21px}
.hzfs{min-width:44px;height:34px;border-radius:10px;border:1px solid var(--track);background:var(--card);color:var(--ink);font:600 14px Inter,sans-serif}
.hzleg{display:flex;flex-wrap:wrap;gap:4px 12px;font:12px Inter,sans-serif;color:var(--mut);margin:8px 2px 0}.hzleg span{display:inline-flex;align-items:center;gap:4px}.hzleg b{font-size:11px}
.hzau span[data-d]::after{content:attr(data-d)}
#hzau span[data-d]::after{content:attr(data-d)}
.hztime{width:100%;margin-top:8px;padding:10px 12px;border-radius:12px;border:1px solid var(--track);background:var(--card);color:var(--ink);font:500 15px Inter,sans-serif}
.hztab{display:flex;background:var(--track);border-radius:12px;padding:3px}.hztab button{flex:1;border:0;background:none;padding:9px 4px;border-radius:9px;font:600 13px Inter,sans-serif;color:var(--mut)}.hztab button.on{background:var(--card);color:var(--ink)}
.hzplay{width:36px;height:36px;border-radius:50%;background:rgba(47,107,255,.1);color:var(--acc);display:grid;place-items:center;flex:none}
.hzsteps{display:flex;gap:5px;margin:6px 0 10px}.hzsteps i{flex:1;height:5px;border-radius:3px;background:var(--track)}.hzsteps i.on{background:var(--acc)}
.hzar{direction:rtl}.hzay{padding:6px 4px;border-radius:12px;transition:background .2s}.hzay.cur{background:rgba(47,107,255,.09)}
.hzt{font-family:"Sch",serif;font-size:var(--hzfs,26px);line-height:2.05}.hzn{display:inline-grid;place-items:center;min-width:24px;height:24px;border-radius:50%;border:1.5px solid var(--goldD);color:var(--goldD);font:600 11px Inter,sans-serif;margin-right:6px;vertical-align:middle;direction:ltr}
.hzhid{color:var(--mut);letter-spacing:4px;font-family:Inter,sans-serif;font-size:20px}
.hzm{direction:ltr;text-align:left;font-size:13px;color:var(--mut);margin:2px 0 4px;line-height:1.45}
.hzst{text-align:center;min-height:20px;margin:-4px 0 8px;font-weight:600}
.hzctl{display:flex;gap:8px}
.hzay.cur{background:color-mix(in srgb,var(--acc) 12%,transparent);border-radius:10px}.hzrvm{margin-top:10px}.hzctl .btn{flex:1;padding-left:6px;padding-right:6px}
.hzrate{display:flex;gap:8px;margin-top:10px}.hzrate button{flex:1;border:0;border-radius:14px;padding:13px 4px;font:700 14px Inter,sans-serif}
.hzrate .r0{background:rgba(52,199,89,.15);color:#1E8A43}.hzrate .r1{background:rgba(242,179,61,.2);color:#9A6A08}.hzrate .r2{background:rgba(217,58,64,.12);color:#B3262C}
.hzbadge{width:80px;height:80px;border-radius:50%;background:var(--acc);color:#fff;font-size:38px;display:grid;place-items:center;margin:6px auto 10px}.hzbigt{font-size:28px;font-weight:800}
.hztip{background:rgba(232,196,106,.18);border-radius:16px;padding:12px;font-size:14px;color:var(--goldD);text-align:left}
[data-theme=dark] .hzrate .r0{color:#8FE3B4}[data-theme=dark] .hzrate .r1{color:#F5D28A}[data-theme=dark] .hzrate .r2{color:#FFA8A8}[data-theme=dark] .hztip{color:var(--gold)}`;
document.head.appendChild(css);
function push(at){const a=st(),o=[];if(!a.rm||!a.on)return o;const [h,m]=a.rm.split(':').map(Number),now=new Date(),d0=today();
  for(let i=0;i<14;i++){const d=addD(d0,i);if(i===0&&lessonDone(plan()))continue;const f=new Date(d+'T12:00');f.setHours(h,m,0,0);if(f>=now)o.push(at(f)+'^hz')}return o}
/* surahs finished through lessons (for the surah medals) and Juz Amma complete (78–114) */
const medS=()=>Object.keys(st().b).filter(k=>!PU[k]&&st().b[k].lv&&full(+k)).map(Number);
const amma=()=>{for(let s=78;s<=114;s++)if(!full(s))return false;return true};
window.HZ={card,click,push,medS,amma,tot,playing:()=>!!PL};
/* opened from the hifz push */
try{const q=new URLSearchParams(location.search);if(q.get('hz')){history.replaceState(null,'',location.pathname);setTimeout(()=>{if(S().onboarded)home()},700)}}catch(_){}
})();
