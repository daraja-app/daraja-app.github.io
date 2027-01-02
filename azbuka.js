/* DARAJA «Азбука Корана». Order of the Turkish Elifba: letters → fatha, kasra, damma → tanwin → (later) long vowels,
   letter forms, words, sukun and shadda, madd and special rules. Lesson = short exercises, pass mark 80%, lessons open one by one.
   Sound: one adult male voice, 28 letters × fatha/kasra/damma (abc/NNa|i|u.mp3). Tanwin: abc/NNan|in|un.mp3. Recordings cut from the Elifba lessons and cleaned. */
(()=>{
const H=window.ABH,{esc,haptic,toast,save,sheetIn}=H,S=H.S,li=H.li;
const AR='ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('');
const NM=[['Алиф','Əlif','Alif'],['Ба','Be','Ba'],['Та','Te','Ta'],['Са','Se','Tha'],['Джим','Cim','Jim'],['Ха','Ha','Ḥa'],['Хо','Xı','Kha'],['Даль','Dal','Dal'],['Заль','Zal','Dhal'],['Ра','Re','Ra'],['Зай','Ze','Zay'],['Син','Sin','Sin'],['Шин','Şin','Shin'],['Сад','Sad','Ṣad'],['Дад','Dad','Ḍad'],['Та','Tı','Ṭa'],['За','Zı','Ẓa'],['Айн','Ayn','ʿAyn'],['Гайн','Ğayn','Ghayn'],['Фа','Fe','Fa'],['Каф','Qaf','Qaf'],['Кяф','Kaf','Kaf'],['Лям','Lam','Lam'],['Мим','Mim','Mim'],['Нун','Nun','Nun'],['Ха','He','Ha'],['Вав','Vav','Waw'],['Йа','Ye','Ya']];
/* a short hint that tells apart letters with the same Russian/Azerbaijani spelling */
const HN=[['','',''],['','',''],['','',''],['межзубная','dişarası','like "th" in think'],['','',''],['гортанная','boğaz','from the throat'],['хриплая','xırıltılı','rough'],['','',''],['межзубная','dişarası','like "th" in this'],['','',''],['','',''],['','',''],['','',''],['толстая','qalın','heavy'],['толстая','qalın','heavy'],['толстая','qalın','heavy'],['толстая, межзубная','qalın, dişarası','heavy'],['','',''],['','',''],['','',''],['глубокая','dərin','deep'],['','',''],['','',''],['','',''],['','',''],['лёгкая','yüngül','light'],['','',''],['','','']];
const CN=[['','',''],['б','b','b'],['т','t','t'],['с̱','s̱','th'],['дж','c','j'],['х̣','ḥ','ḥ'],['х','x','kh'],['д','d','d'],['з̱','ẕ','dh'],['р','r','r'],['з','z','z'],['с','s','s'],['ш','ş','sh'],['с̣','ṣ','ṣ'],['д̣','ḍ','ḍ'],['т̣','ṭ','ṭ'],['з̣','ẓ','ẓ'],['ʿ','ʿ','ʿ'],['г','ğ','gh'],['ф','f','f'],['к̣','q','q'],['к','k','k'],['л','l','l'],['м','m','m'],['н','n','n'],['һ','h','h'],['в','v','w'],['й','y','y']];
const TIP=[
 ['Сама по себе звука не даёт: читается по своей огласовке — а, и, у.','Özü səs vermir: hərəkəsinə görə oxunur — a, i, u.','Has no sound of its own: read by its vowel sign — a, i, u.'],0,0,
 ['Кончик языка между передними зубами, как английское th в «think».','Dilin ucu ön dişlərin arasında, ingiliscə «think» sözündəki th kimi.','Tip of the tongue between the front teeth, like th in “think”.'],0,
 ['Глухой выдох из середины горла, без хрипа.','Boğazın ortasından xırıltısız nəfəs.','A breathy sound from the middle of the throat, no rasp.'],
 ['Хрип из верхней части горла, как «х» в слове «Бах».','Boğazın yuxarısından xırıltı, «x» kimi.','A rasp from the top of the throat, like ch in “Bach”.'],0,
 ['Кончик языка между зубами, как th в английском «this».','Dilin ucu dişlərin arasında, ingiliscə «this» sözündəki th kimi.','Tip of the tongue between the teeth, like th in “this”.'],
 ['Одно лёгкое касание кончиком языка.','Dilin ucu ilə bir yüngül toxunuş.','One light tap with the tip of the tongue.'],0,0,0,
 ['Толстое «с»: спинка языка поднята к нёбу.','Qalın «s»: dilin arxası damağa qalxır.','A heavy “s”: the back of the tongue is raised.'],
 ['Толстое «д»: край языка прижат к верхним коренным зубам.','Qalın «d»: dilin kənarı yuxarı azı dişlərə sıxılır.','A heavy “d”: the side of the tongue presses on the upper molars.'],
 ['Толстое «т»: спинка языка поднята.','Qalın «t»: dilin arxası qalxır.','A heavy “t”: the back of the tongue is raised.'],
 ['Толстое межзубное «з».','Qalın, dişarası «z».','A heavy “th” (as in this).'],
 ['Горло слегка сжимается в середине.','Boğazın ortası yüngülcə sıxılır.','The middle of the throat tightens slightly.'],
 ['Как картавое «р» во французском, из верха горла.','Fransızca «r» kimi, boğazın yuxarısından.','Like a French “r”, from the top of the throat.'],0,
 ['Глубокое «к» — у самого язычка.','Dərin «q» — kiçik dilin yanında.','A deep “k” — near the uvula.'],0,0,0,0,
 ['Лёгкий выдох, как h в английском «hello».','Yüngül nəfəs, ingiliscə «hello» sözündəki h kimi.','A light breath, like h in “hello”.'],
 ['Губы округлены, как английское w.','Dodaqlar yumrulanır, ingiliscə w kimi.','Rounded lips, like English w.'],0];
const THICK=new Set([6,13,14,15,16,18,20]);
/* letters that look alike or sound alike: used as the first wrong answers */
const SIM=[[1,2,3,24,27],[2,3,1,24,27],[3,2,1,24],[5,6,4],[4,6,5],[4,5,17],[8,9,10],[7,10,9],[10,9,7],[9,8,7],[12,13],[11,13],[14,11,10],[13,8,15],[16,14],[15,16,8],[18,26,5],[17,19],[20,21],[19,21,22],[20,19],[22,20],[21,23],[24,26],[1,2,27],[5,17,8],[25,8,10],[24,1,2]];
const VW=[['а','a','a'],['и','i','i'],['у','u','u']],HC=['a','i','u'],HK=['\u064E','\u0650','\u064F'],TK=['\u064B','\u064D','\u064C'];
const TNW=[['ан','an','an'],['ин','in','in'],['ун','un','un']];
const T={ru:{ex1:'не больше одной ошибки',exF:'Экзамен не сдан',first:'с первого раза',failEx:'На экзамене можно ошибиться только один раз. Попробуйте ещё раз.',wU:'Вав после даммы тянет звук: «якуулу», «тякуулу». В конце — слова с долгим «и» и «у» вместе.',twU:'Слова с долгим «у»',cA:'Сукун — кружок над буквой: у неё нет гласной, её читают слитно с предыдущей: «ан», «лям», «кям».',tcA:'Сукун: короткие слова',cB:'Слоги с сукуном, как в Коране: «кул», «кун», «тягфир». Буква с сукуном не тянется и не получает гласной.',tcB:'Слоги с сукуном',cC:'Ещё слоги с сукуном: «тум», «лимтум», «шук». Следите за гласной перед сукуном.',tcC:'Слоги с сукуном 2',sA:'Шадда — знак удвоения: букву читают дважды — сначала с сукуном, потом с гласной: «джалля», «марра».',tsA:'Шадда',sB:'Шадда в частых словах Корана: «инна», «иннама», «фаламма».',tsB:'Шадда в словах',sC:'Шадда вместе с танвином и долгим «а»: «хаккун», «раззаакун».',tsC:'Шадда и танвин',wF:'Слоги с фатхой складываются в слово: «да-ра-ка» → «дарака». Читайте слитно, без остановок.',twF:'Слова с фатхой',wA:'В словах алиф после фатхи тянет звук: «каала», «кяана».',twA:'Слова с долгим «а»',wK:'Кясра в середине слова и йа, которое тянет «и»: «шариба», «раамии».',twK:'Слова с кясрой и долгим «и»',wD:'Дамма в словах: «кутиба», «карума». В конце — короткие выражения с «иза».',twD:'Слова с даммой',mA:'Алиф после фатхи тянет звук: «ба» → «баа». Тянуть на длину одного алифа.',mI:'Йа после кясры тянет звук: «би» → «бии».',mU:'Вав после даммы тянет звук: «бу» → «буу».',mM:'Короткие и долгие вперемешку',noSndW:'Для этого урока пока нет записи — только чтение.',hearW:'Услышьте и выберите',readW:'Как читается?',t:'Азбука Корана',lv:'Уровень',ls:'Урок',exam:'Экзамен',start:'Начать урок',cont:'Следующий урок',rep:'Повторить',of:'из',lt:'Буквы',learned:'выучено',today:'сегодня',ahead:'впереди',q0:'Умеете читать по-арабски?',q0s:'Подберём, с чего начать',z0:'Нет, с нуля',z0s:'начнём с первой буквы',z1:'Немного знаю',z1s:'экзамен по буквам — пройдёте, сразу к огласовкам',z2:'Да, читаю',z2s:'сразу в Хифз',soon:'Готовится',lock:'Откроется после предыдущего урока',lockL:'Откроется после экзамена прошлого уровня',hear:'Услышьте и выберите букву',hearS:'Услышьте и выберите слог',see:'Какая это буква?',pick:'Найдите букву «{n}»',read:'Как читается?',again:'Послушать ещё раз',play:'Послушать',next:'Дальше',right:'Верно',wrong:'Ошибка — правильно:',new:'Новая буква',newS:'Новый знак',done:'Урок пройден',fail:'Нужно 80% — попробуйте ещё раз',score:'верно',retry:'Ещё раз',fin:'Готово',all:'Все уроки',nx:'Дальше:',sim:'Похожие буквы',thick:'толстая буква — звучит «толще»',draft:'Черновик · для проверки',ptsT:'Урок Азбуки',back:'Назад',min:'мин',lvN:['Буквы','Огласовки','Танвин','Долгие гласные','Слова','Сукун','Шадда и танвин','Особые правила'],
  hF:'Фатха — чёрточка над буквой. Читается коротко «а».',hK:'Кясра — чёрточка под буквой. Читается коротко «и».',hD:'Дамма — маленькая «запятая» над буквой. Читается коротко «у».',hM:'Фатха, кясра и дамма вперемешку',
  tF:'Фатхатан — две чёрточки над буквой. Читается «-ан».',tK:'Кясратан — две чёрточки под буквой. Читается «-ин».',tD:'Даммятан — две «запятые» над буквой. Читается «-ун».',tM:'Танвин и огласовки вперемешку',noSnd:'Для танвина звука пока нет — только чтение.',exS:'Все буквы · не больше одной ошибки'},
 az:{ex1:'ən çox bir səhv',exF:'İmtahan keçilmədi',first:'ilk cəhddən',failEx:'İmtahanda yalnız bir səhv ola bilər. Yenidən cəhd edin.',wU:'Zəmmədən sonra gələn vav səsi uzadır: «yaqûlu», «taqûlu». Sonda uzun «i» və «u» birlikdə.',twU:'Uzun «u» ilə sözlər',cA:'Sükun — hərfin üstündəki dairədir: hərf hərəkəsizdir, əvvəlki hərflə bitişik oxunur: «an», «lam», «kam».',tcA:'Sükun: qısa sözlər',cB:'Qurandakı kimi sükunlu hecalar: «qul», «kun», «tağfir». Sükunlu hərf uzadılmır və sait almır.',tcB:'Sükunlu hecalar',cC:'Daha çox sükunlu heca: «tum», «limtum», «şuk». Sükundan əvvəlki hərəkəyə diqqət edin.',tcC:'Sükunlu hecalar 2',sA:'Şəddə — təkrar işarəsidir: hərf iki dəfə oxunur, əvvəl sükunlu, sonra hərəkəli: «calla», «marra».',tsA:'Şəddə',sB:'Quranın tez-tez gələn sözlərində şəddə: «inna», «innamâ», «falammâ».',tsB:'Sözlərdə şəddə',sC:'Şəddə tənvin və uzun «a» ilə birlikdə: «haqqun», «razzâqun».',tsC:'Şəddə və tənvin',wF:'Fəthəli hecalar sözə birləşir: «da-ra-ka» → «daraka». Dayanmadan, bitişik oxuyun.',twF:'Fəthəli sözlər',wA:'Sözdə fəthədən sonra gələn əlif səsi uzadır: «qâla», «kâna».',twA:'Uzun «a» ilə sözlər',wK:'Sözün ortasında kəsrə və «i»-ni uzadan ye: «şariba», «râmî».',twK:'Kəsrə və uzun «i» ilə sözlər',wD:'Sözlərdə zəmmə: «kutiba», «karuma». Sonda «izâ» ilə qısa ifadələr.',twD:'Zəmməli sözlər',mA:'Fəthədən sonra gələn əlif səsi uzadır: «bə» → «bâ». Bir əlif miqdarı uzadılır.',mI:'Kəsrədən sonra gələn ye səsi uzadır: «bi» → «bî».',mU:'Zəmmədən sonra gələn vav səsi uzadır: «bu» → «bû».',mM:'Qısa və uzun qarışıq',noSndW:'Bu dərs üçün hələ səs yazısı yoxdur — yalnız oxumaq.',hearW:'Dinləyin və seçin',readW:'Necə oxunur?',t:'Quran əlifbası',lv:'Səviyyə',ls:'Dərs',exam:'İmtahan',start:'Dərsə başla',cont:'Növbəti dərs',rep:'Təkrar et',of:'/',lt:'Hərflər',learned:'öyrənilib',today:'bu gün',ahead:'qarşıda',q0:'Ərəbcə oxuya bilirsiniz?',q0s:'Haradan başlayacağımızı seçək',z0:'Xeyr, sıfırdan',z0s:'ilk hərfdən başlayaq',z1:'Bir az bilirəm',z1s:'hərflər imtahanı — keçsəniz, hərəkələrə',z2:'Bəli, oxuyuram',z2s:'birbaşa Hifzə',soon:'Hazırlanır',lock:'Əvvəlki dərsdən sonra açılacaq',lockL:'Əvvəlki səviyyənin imtahanından sonra açılacaq',hear:'Eşidin və hərfi seçin',hearS:'Eşidin və hecanı seçin',see:'Bu hansı hərfdir?',pick:'«{n}» hərfini tapın',read:'Necə oxunur?',again:'Yenidən dinlə',play:'Dinlə',next:'Davam',right:'Düzdür',wrong:'Səhv — düzgün:',new:'Yeni hərf',newS:'Yeni işarə',done:'Dərs keçildi',fail:'80% lazımdır — yenidən cəhd edin',score:'düz',retry:'Yenidən',fin:'Hazır',all:'Bütün dərslər',nx:'Növbəti:',sim:'Oxşar hərflər',thick:'qalın hərf — «qalın» səslənir',draft:'Qaralama · yoxlama üçün',ptsT:'Əlifba dərsi',back:'Geri',min:'dəq',lvN:['Hərflər','Hərəkələr','Tənvin','Uzun saitlər','Sözlər','Sükun','Şəddə və tənvin','Xüsusi qaydalar'],
  hF:'Fəthə (üstün) — hərfin üstündə xətt. Qısa «a» oxunur.',hK:'Kəsrə (əsrə) — hərfin altında xətt. Qısa «i» oxunur.',hD:'Zəmmə (ötrə) — hərfin üstündə kiçik «vergül». Qısa «u» oxunur.',hM:'Fəthə, kəsrə və zəmmə qarışıq',
  tF:'İki üstün — hərfin üstündə iki xətt. «-an» oxunur.',tK:'İki əsrə — hərfin altında iki xətt. «-in» oxunur.',tD:'İki ötrə — hərfin üstündə iki «vergül». «-un» oxunur.',tM:'Tənvin və hərəkələr qarışıq',noSnd:'Tənvin üçün hələ səs yoxdur — yalnız oxumaq.',exS:'Bütün hərflər · ən çox bir səhv'},
 en:{ex1:'at most one mistake',exF:'Exam not passed',first:'first try',failEx:'The exam allows only one mistake. Try again.',wU:'Waw after damma lengthens the sound: “yaqūlu”, “taqūlu”. At the end, long “ī” and “ū” together.',twU:'Words with long “u”',cA:'Sukun is the small circle over a letter: it has no vowel and joins the letter before it: “an”, “lam”, “kam”.',tcA:'Sukun: short words',cB:'Syllables with sukun, as in the Quran: “qul”, “kun”, “taghfir”. A letter with sukun is not lengthened and takes no vowel.',tcB:'Syllables with sukun',cC:'More syllables with sukun: “tum”, “limtum”, “shuk”. Watch the vowel before the sukun.',tcC:'Syllables with sukun 2',sA:'Shadda doubles a letter: read it twice, first with sukun, then with the vowel: “jalla”, “marra”.',tsA:'Shadda',sB:'Shadda in frequent Quran words: “inna”, “innamā”, “falammā”.',tsB:'Shadda in words',sC:'Shadda together with tanwin and long “a”: “ḥaqqun”, “razzāqun”.',tsC:'Shadda and tanwin',wF:'Syllables with fatha join into a word: “da-ra-ka” → “daraka”. Read it smoothly, without stopping.',twF:'Words with fatha',wA:'In words an alif after fatha lengthens the sound: “qāla”, “kāna”.',twA:'Words with long “a”',wK:'Kasra inside a word, and ya that lengthens “i”: “shariba”, “rāmī”.',twK:'Words with kasra and long “i”',wD:'Damma in words: “kutiba”, “karuma”. At the end, short phrases with “idhā”.',twD:'Words with damma',mA:'Alif after fatha lengthens the sound: “ba” → “bā”. Hold it for one alif.',mI:'Ya after kasra lengthens the sound: “bi” → “bī”.',mU:'Waw after damma lengthens the sound: “bu” → “bū”.',mM:'Short and long mixed',noSndW:'No recording for this lesson yet — reading only.',hearW:'Listen and choose',readW:'How is it read?',t:'Quran Alphabet',lv:'Level',ls:'Lesson',exam:'Exam',start:'Start lesson',cont:'Next lesson',rep:'Repeat',of:'of',lt:'Letters',learned:'learned',today:'today',ahead:'ahead',q0:'Can you read Arabic?',q0s:'Let’s pick where to start',z0:'No, from zero',z0s:'start with the first letter',z1:'A little',z1s:'letters exam — pass it to go to vowels',z2:'Yes, I read',z2s:'go straight to Hifz',soon:'Coming soon',lock:'Opens after the previous lesson',lockL:'Opens after the previous level’s exam',hear:'Listen and pick the letter',hearS:'Listen and pick the syllable',see:'Which letter is this?',pick:'Find the letter “{n}”',read:'How is it read?',again:'Listen again',play:'Listen',next:'Next',right:'Correct',wrong:'Wrong — correct:',new:'New letter',newS:'New sign',done:'Lesson complete',fail:'80% needed — try again',score:'correct',retry:'Try again',fin:'Done',all:'All lessons',nx:'Next:',sim:'Similar letters',thick:'heavy letter — sounds “thicker”',draft:'Draft · for review',ptsT:'Alphabet lesson',back:'Back',min:'min',lvN:['Letters','Vowel signs','Tanwin','Long vowels','Words','Sukun','Shadda and tanwin','Special rules'],
  hF:'Fatha — a stroke above the letter. Read as a short “a”.',hK:'Kasra — a stroke below the letter. Read as a short “i”.',hD:'Damma — a small “comma” above the letter. Read as a short “u”.',hM:'Fatha, kasra and damma mixed',
  tF:'Fathatan — two strokes above. Read “-an”.',tK:'Kasratan — two strokes below. Read “-in”.',tD:'Dammatan — two “commas” above. Read “-un”.',tM:'Tanwin and vowels mixed',noSnd:'No recordings for tanwin yet — reading only.',exS:'All letters · at most one mistake'}};
const L=()=>T[['ru','az','en'][li()]];
const nm=i=>NM[i][li()],hn=i=>HN[i][li()];
const syl=(i,h)=>AR[i]+HK[h],tsyl=(i,h)=>AR[i]+TK[h];
const tr=(i,h)=>{const c=CN[i][li()];return (c||'')+VW[h][li()]};
const ttr=(i,h)=>{const c=CN[i][li()];return (c||'')+TNW[h][li()]};
/* ---------- course ---------- */
const G1=[[0,1,2,3],[4,5,6],[7,8,9,10],[11,12,13,14],[15,16,17,18],[19,20,21,22],[23,24,25,26,27]];
const ALL=[...Array(28).keys()];
/* ---------- word items: {w: written, t: [ru,az,en], a: audio file or ''} ---------- */
const LNG=[['аа','â','ā'],['ии','î','ī'],['уу','û','ū']],LM=['\u0627','\u064A','\u0648'];
/* recordings cut from the Elifba lessons: long a — all 28 (lam read as لا); long i — all but lam; long u — none yet */
const HASL=(i,h)=>h===0||(h===1&&i!==22);
function unit(i,h,l){const c=CN[i];if(!l)return {w:syl(i,h),t:[0,1,2].map(k=>(c[k]||'')+VW[h][k]),a:String(i+1).padStart(2,'0')+HC[h],i,h,l:0};
  const w=i===0&&h===0?'\u0622':i===22&&h===0?'\u0644\u064E\u0627':AR[i]+HK[h]+LM[h];
  return {w,t:[0,1,2].map(k=>(c[k]||'')+LNG[h][k]),a:HASL(i,h)?String(i+1).padStart(2,'0')+['aa','ii'][h]:'',i,h,l:1}}
const uT=u=>u.t[li()];
/* transliteration of a fully vowelled word, per interface language (0 ru, 1 az, 2 en) */
const SUK='\u0652',SHD='\u0651';
function trW(s,k){s=s.replace(/([\u064B-\u0650])\u0651/g,'\u0651$1');let o='',pv=-1,lc='';const c=[...s];
  for(let j=0;j<c.length;j++){const ch=c[j],nx=c[j+1]||'',h=HK.indexOf(ch),tn=TK.indexOf(ch);
    if(h>=0){o+=VW[h][k];pv=h;continue}
    if(tn>=0){o+=TNW[tn][k];pv=-1;continue}
    if(ch===' '){o+=' ';pv=-1;continue}
    if(ch===SUK){pv=-1;continue}
    if(ch===SHD){o+=lc;continue}
    const vow=HK.includes(nx)||TK.includes(nx)||nx===SHD;
    if(!vow&&pv>=0&&((ch==='\u0627'||ch==='\u0649')&&pv===0||ch==='\u064A'&&pv===1||ch==='\u0648'&&pv===2)){o=o.slice(0,o.length-VW[pv][k].length)+LNG[pv][k];pv=-1;continue}
    if(ch==='\u0622'){o+=LNG[0][k];pv=-1;lc='';continue}
    let i=AR.indexOf(ch);if(ch==='\u0623'||ch==='\u0625')i=0;if(ch==='\u0629')i=2;if(ch==='\u0649'||ch==='\u0627'&&!vow){pv=-1;continue}
    lc=i>=0?(CN[i][k]||''):'';o+=lc;pv=-1}
  return o}
const wU=(w,a)=>({w,t:[0,1,2].map(k=>trW(w,k)),a,l:1});
/* words read aloud in the Elifba lessons 28–31; audio abc/w<set><NN>.mp3 */
const WS={
 f:'دَرَكَ دَرَجَ وَرَدَ وَزَنَ وَزَرَ رَزَقَ ذَهَبَ وَجَبَ وَجَدَ وَلَدَ جَلَدَ كَذَبَ جَذَبَ جَزَرَ تَرَكَ نَزَلَ كَسَرَ كَسَبَ كَتَبَ جَلَبَ وَثَبَ رَزَقَ صَدَقَ فَرَقَ صَدَرَ قَدَرَ دَخَلَ خَلَدَ رَصَدَ حَسَدَ قَتَلَ خَلَقَ وَقَبَ نَصَرَ خَبَرَ صَبَرَ',
 a:'دَامَ رَامَ زَادَ زَارَ زَانَ مَادَامَ مَازَادَ مَارَامَ مَازَارَ مَازَانَ قَالَ قَامَ شَانَ كَانَ ذَاقَ مَاقَالَ مَاكَانَ مَاشَانَ مَاذَاقَالَ جَابَ طَابَ طَارَ فَاتَ مَاتَ أَمَاتَ أَجَابَ أَجَادَ أَذَابَ أَرَادَ بَادَرَ بَاذَلَ جَاوَرَ جَاوَبَ جَاهَدَ بَاعَدَ تَبَاعَدَ تَبَارَكَ تَجَاوَبَ تَجَاهَدَ',
 k:'وَرِمَ وَرِثَ أَزِفَ أَذِنَ رَدِفَ لَزِمَ شَرِبَ شَهِدَ حَسِبَ رَكِبَ رَغِبَ رَحِمَ خَدِمَ رَبِحَ سَلِمَ حَمِدَ حَفِظَ غَرِقَ قَبِلَ فَهِمَ رَضِيَ بَقِيَ غَبِيَ لَقِيَ خَشِيَ رَامِي رَاجِي رَاضِي نَادِي نَابِي كَافِي وَافِي سَاعِي رَاعِي عَالِي زِيدَ قِيلَ قِيدَ نِيلَ كِيدَ',
 u:'يَقُولُ تَقُولُ يَقُومُ يَصُونُ يَكُونُ يَصُومُ تَصُومُ يَزُولُ أَعُوذُ نَعُوذُ لَا_يَقُولُ لَا_يَكُونُ لَا_يَزُولُ لَا_يَدُومُ مَا_يَصُومُ مَا_يَنُومُ مَا_يَدُورُ مَا_يَعُودُ يَقُولُونَ تَقُولُونَ يَصُومُونَ تَصُومُونَ يَفُوتُونَ يَعُودُونَ يَمُوتُونَ يَعُوذُونَ يُرِيدُ يُشِيرُ يُجِيبُ يُقِيمُ يُمِيتُ يُرِيدُونَ يُشِيرُونَ يُجِيبُونَ يُقِيمُونَ يُمِيتُونَ',
 c:'أَنْ أَوْ لَنْ لَمْ كَمْ أَمْ هَلْ عَنْ مَنْ أَيْ كَيْ إِنْ إِذْ مِنْ سَوْ كَيْ نِعْ قُلْ كُنْ خُذْ مُرْ بِعْ خَفْ تَغْفِرْ هَلْ مَتْ لِدْ لَدْ لَنْ يَعْ يَرْ يَقْ نَحْ نَرْ جَدْ لَقْ سَمْ هُمْ مِنْ لَيْ تُمْ رَتْ عَتْ بَتْ خَذْ كَرْ تُمْ لِمْتُمْ هِمْ يَغْفِرْ يَضْ نَحْ قَدْ وَعْ سُلْ مَقْ جُزْ حِزْ شُكْ إِرْ عَفْ عَبْ حَمْ',
 s:'جَلَّ ضَلَّ سَلَّ سَرَّ مَرَّ فَرَّ مَسَّ سَدَّ مَدَّ سَنَّ ظَنَّ عَدَّ تَبَّ رَدَّ إِنَّ أَنَّ إِنِّي إِنَّا إِنَّمَا إِنَّهَا إِنَّنَا عَنَّا مِنَّا أَمَّا مِمَّا وَلَمَّا فَلَمَّا أَيُّهَا ثُمَّ كُنَّ كَأَنَّ إِلَّا لَعَلَّ كَلَّا حَقٌّ رَبٌّ مَدٌّ شَدٌّ سَلٌّ بَثٌّ رَزَّاقٌ خَلَّاقٌ غَفَّارٌ سَتَّارٌ مَنَّانٌ زُرَّاعٌ زُوَّارٌ كُفَّارٌ كُتَّابٌ خُدَّامٌ',
 d:'وُزِنَ رُزِقَ ذُكِرَ نُشِرَ شُكِرَ زُرِعَ كُتِبَ تُرِكَ كُشِفَ أُجِرَ كَرُمَ كَبُرَ كَمُلَ قَرُبَ حَسُنَ كَثُرَ عَشُبَ عَظُمَ ضَعُفَ حَمُرَ حُشِرَ وُجِدَ وُصِفَ شُرِعَ جُمِعَ إِذَا_ذُكِرَ إِذَا_وُصِفَ إِذَا_جُمِعَ إِذَا_شُرِعَ إِذَا_وُجِدَ إِذَا_ضَعُفَ إِذَا_تُرِكَ إِذَا_قَرُبَ إِذَا_كُتِبَ إِذَا_زُرِعَ إِذَا_شُكِرَ إِذَا_نُشِرَ'};
const WSA={};/* set -> list of units (filled lazily); words without a verified recording get a:'' */
const WOK={u:'1111111111'+'00000000'+'111111111111111111'};/* set -> string of 0/1 per word: recording verified */
function wset(k){if(WSA[k])return WSA[k];const L=WS[k].split(' ').map(x=>x.replace(/_/g,' ')),ok=WOK[k]||'';
  return WSA[k]=L.map((w,j)=>wU(w,ok[j]==='0'?'':'w'+k+String(j+1).padStart(2,'0')))}
function wP(x){const seen=new Set(),P=[];for(const k of x.set){const L=wset(k),r=x.rng||[1,L.length];for(const u of L.slice(r[0]-1,r[1]))if(!seen.has(u.w)){seen.add(u.w);P.push(u)}}return P}
const LV=[
 {k:'lt',ls:G1.map((g,i)=>({id:'1.'+(i+1),ty:'let',nw:g,rv:G1.slice(0,i).flat()})).concat([{id:'1.x',ty:'lex',ex:1}])},
 {k:'hr',ls:[{id:'2.1',ty:'har',h:[0],intro:'hF'},{id:'2.2',ty:'har',h:[1],intro:'hK'},{id:'2.3',ty:'har',h:[2],intro:'hD'},{id:'2.4',ty:'har',h:[0,1,2],intro:'hM',part:0},{id:'2.5',ty:'har',h:[0,1,2],intro:'hM',part:1},{id:'2.x',ty:'har',h:[0,1,2],ex:1}]},
 {k:'tn',ls:[{id:'3.1',ty:'tan',h:[0],intro:'tF'},{id:'3.2',ty:'tan',h:[1],intro:'tK'},{id:'3.3',ty:'tan',h:[2],intro:'tD'},{id:'3.4',ty:'tan',h:[0,1,2],mix:1,intro:'tM'},{id:'3.x',ty:'tan',h:[0,1,2],mix:1,ex:1}]},
 {k:'md',ls:[{id:'4.1',ty:'md',h:[0],intro:'mA'},{id:'4.2',ty:'md',h:[1],intro:'mI'},{id:'4.3',ty:'md',h:[2],intro:'mU'},{id:'4.4',ty:'md',h:[0,1,2],mix:1,intro:'mM'},{id:'4.x',ty:'md',h:[0,1,2],mix:1,ex:1}]},
 {k:'wd',ls:[{id:'5.1',ty:'wd',set:['f'],intro:'wF'},{id:'5.2',ty:'wd',set:['a'],intro:'wA'},{id:'5.3',ty:'wd',set:['k'],intro:'wK'},{id:'5.4',ty:'wd',set:['d'],intro:'wD'},{id:'5.5',ty:'wd',set:['u'],intro:'wU'},{id:'5.x',ty:'wd',set:['f','a','k','d','u'],ex:1}]},
 {k:'sk',ls:[{id:'6.1',ty:'wd',set:['c'],rng:[1,16],intro:'cA'},{id:'6.2',ty:'wd',set:['c'],rng:[17,40],intro:'cB'},{id:'6.3',ty:'wd',set:['c'],rng:[41,63],intro:'cC'},{id:'6.x',ty:'wd',set:['c'],ex:1}]},
 {k:'sh',ls:[{id:'7.1',ty:'wd',set:['s'],rng:[1,14],intro:'sA'},{id:'7.2',ty:'wd',set:['s'],rng:[15,34],intro:'sB'},{id:'7.3',ty:'wd',set:['s'],rng:[35,50],intro:'sC'},{id:'7.x',ty:'wd',set:['s'],ex:1}]},
 {soon:1}];
const st=()=>{const s=S();if(!s.abc||typeof s.abc!=='object')s.abc={};const a=s.abc;if(!a.d||typeof a.d!=='object'||Array.isArray(a.d))a.d={};if(typeof a.lv!=='number'||a.lv<0||a.lv>7)a.lv=0;return a};
const sc=id=>{const v=st().d[id];return typeof v==='number'&&v>=0&&v<=100?v:-1};
const passed=id=>sc(id)>=80;
const lvOpen=n=>n===0||(!LV[n].soon&&passed(LV[n-1].ls[LV[n-1].ls.length-1].id));
const lsOpen=(n,j)=>lvOpen(n)&&(j===0||passed(LV[n].ls[j-1].id));
const stars=v=>v>=95?3:v>=88?2:v>=80?1:0;
function nextLs(){for(let n=0;n<LV.length;n++){if(LV[n].soon)return null;for(let j=0;j<LV[n].ls.length;j++)if(!passed(LV[n].ls[j].id))return lsOpen(n,j)?[n,j]:null}return null}
const known=()=>{const s=new Set();G1.forEach((g,i)=>{if(passed('1.'+(i+1)))g.forEach(x=>s.add(x))});if(passed('1.x'))ALL.forEach(x=>s.add(x));return s};
const lsTitle=(n,j)=>{const x=LV[n].ls[j],l=L();if(x.ex)return l.exam;if(x.ty==='let')return x.nw.map(i=>AR[i]).join(' ');if(x.ty==='har')return x.h.length>1?l.hM:hName(x.h[0]);if(x.ty==='wd')return l['t'+x.intro]||l.exam;if(x.ty==='md')return x.mix?l.mM:unit(1,x.h[0],1).w+' · '+uT(unit(1,x.h[0],1));return x.mix?l.tM:tName(x.h[0])};
const lsSub=(n,j)=>{const x=LV[n].ls[j],l=L();if(x.ex)return n===0?l.exS:l.lvN[n]+' · '+l.ex1;if(x.ty==='let')return x.nw.map(nm).join(', ');if(x.ty==='har')return x.h.map(h=>'بَ بِ بُ'.split(' ')[h]).join(' ');if(x.ty==='md')return x.h.map(h=>unit(1,h,1).w).join(' ');if(x.ty==='wd')return wP(x).slice(0,3).map(u=>u.w).join(' ');return x.h.map(h=>AR[1]+TK[h]).join(' ')};
const hName=h=>[['Фатха','Fəthə','Fatha'],['Кясра','Kəsrə','Kasra'],['Дамма','Zəmmə','Damma']][h][li()];
const tName=h=>[['Фатхатан','İki üstün','Fathatan'],['Кясратан','İki əsrə','Kasratan'],['Даммятан','İki ötrə','Dammatan']][h][li()];
/* ---------- sound ---------- */
let AU=null;const AUB='abc/';
function play(i,h,t){try{if(!AU){AU=new Audio();AU.setAttribute('playsinline','')}AU.pause();AU.src=AUB+String(i+1).padStart(2,'0')+(t?['an','in','un'][h]:HC[h])+'.mp3';AU.currentTime=0;const p=AU.play();if(p&&p.catch)p.catch(()=>{})}catch(_){}}
function playF(f){if(!f)return;try{if(!AU){AU=new Audio();AU.setAttribute('playsinline','')}AU.pause();AU.src=AUB+f+'.mp3';AU.currentTime=0;const p=AU.play();if(p&&p.catch)p.catch(()=>{})}catch(_){}}
function stop(){try{if(AU)AU.pause()}catch(_){}}
/* ---------- helpers ---------- */
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>sh(a).slice(0,n);
function wrongL(i,pool,n){const out=[];for(const s of SIM[i])if(out.length<n&&pool.includes(s)&&s!==i)out.push(s);for(const s of sh(pool))if(out.length<n&&s!==i&&!out.includes(s))out.push(s);for(const s of sh(ALL))if(out.length<n&&s!==i&&!out.includes(s))out.push(s);return out}
/* ---------- build a lesson: list of steps ---------- */
function build(n,j){const x=LV[n].ls[j],Q=[];
  if(x.ty==='let'||x.ty==='lex'){
    const nw=x.ex?[]:x.nw,pool=x.ex?ALL:nw.concat(x.rv);
    for(const i of nw)Q.push({k:'intro',i});
    const tgt=x.ex?pick(ALL,20):sh(nw.concat(nw,nw).concat(pick(x.rv,Math.min(3,x.rv.length)))).slice(0,12);
    tgt.forEach((i,q)=>{const kind=['hear','see','pick'][q%3];Q.push({k:kind,i,opt:sh([i,...wrongL(i,pool,3)])})});
  }else if(x.ty==='har'){
    Q.push({k:'sign',s:x.intro,h:x.h});
    const kn=ALL;const N=x.ex?20:12;
    for(let q=0;q<N;q++){const i=kn[Math.floor(Math.random()*28)],h=x.h[Math.floor(Math.random()*x.h.length)];
      const ops=new Map();ops.set(i+':'+h,[i,h]);
      if(x.h.length>1)for(const hh of [0,1,2])ops.set(i+':'+hh,[i,hh]);
      for(const s of wrongL(i,kn,6)){if(ops.size>=4)break;const k=s+':'+h;if(tr(s,h)!==tr(i,h))ops.set(k,[s,h])}
      const opt=sh([...ops.values()].slice(0,4));
      Q.push(q%2===0?{k:'hsyl',i,h,opt}:{k:'rsyl',i,h,opt:opt})}
  }else if(x.ty==='wd'){
    const P=wP(x);if(!x.ex)Q.push({k:'usign',s:x.intro,ex:P.slice(0,3)});
    const N=x.ex?18:12,tg=pick(P,N);
    tg.forEach((u,q)=>{const M=new Map([[u.w,u]]);for(const o of sh(P.slice())){if(M.size>=4)break;if(!M.has(o.w)&&uT(o)!==uT(u))M.set(o.w,o)}
      Q.push({k:u.a&&q%2===0?'hu':'ru',u,opt:sh([...M.values()])})});
  }else if(x.ty==='md'){
    const ex=[1,7,12].map(i=>unit(i,x.h[0],1));Q.push({k:'usign',s:x.intro,ex:x.mix?[unit(1,0,1),unit(1,1,1),unit(1,2,1)]:ex});
    const N=x.ex?18:12;let last=-1;
    for(let q=0;q<N;q++){let i;do{i=Math.floor(Math.random()*28)}while(i===last);last=i;const h=x.h[Math.floor(Math.random()*x.h.length)];
      const tg=(x.mix&&Math.random()<.35)?unit(i,h,0):unit(i,h,1);
      const M=new Map([[tg.w,tg]]);const alt=[unit(i,h,tg.l?0:1)];if(x.mix)for(const hh of [0,1,2])alt.push(unit(i,hh,1),unit(i,hh,0));
      for(const u of sh(alt))if(M.size<3&&!M.has(u.w))M.set(u.w,u);
      for(const s2 of wrongL(i,ALL,6)){if(M.size>=4)break;const u=unit(s2,h,tg.l);if(!M.has(u.w)&&uT(u)!==uT(tg))M.set(u.w,u)}
      const opt=sh([...M.values()]);const hear=tg.a&&q%2===0;
      Q.push({k:hear?'hu':'ru',u:tg,opt})}
  }else{
    Q.push({k:'sign',s:x.intro,h:x.h,tan:1});const N=x.ex?16:10;
    for(let q=0;q<N;q++){const i=Math.floor(Math.random()*28),h=x.h[Math.floor(Math.random()*x.h.length)],tn=x.mix?Math.random()<.6:true;
      const ans=tn?ttr(i,h):tr(i,h);const set=new Set([ans]);const cand=[ttr(i,0),ttr(i,1),ttr(i,2),tr(i,0),tr(i,1),tr(i,2)];
      for(const c of sh(cand))if(set.size<4)set.add(c);
      if(tn&&q%3===1){const ops=new Map();ops.set(i+':'+h,[i,h]);for(const hh of sh([0,1,2]))if(ops.size<3)ops.set(i+':'+hh,[i,hh]);for(const s2 of wrongL(i,ALL,6)){if(ops.size>=4)break;ops.set(s2+':'+h,[s2,h])}Q.push({k:'htan',i,h,tn:1,opt:sh([...ops.values()])});continue}
      Q.push({k:'rtan',i,h,tn,ans,opt:sh([...set])})}
  }
  return {n,j,Q,p:0,ok:0,tot:Q.filter(q=>!['intro','sign','usign'].includes(q.k)).length,ans:null}}
/* ---------- views ---------- */
let V=null,R=null;
const hd=(t,back)=>`<div class="krhd abhd"><button class="zx" data-a="${back?'abhome':'close'}" aria-label="${L().back}">${back?'‹':'✕'}</button><h2 class="h2">${t}</h2><span></span></div>`;
function card(){const l=L(),nx=nextLs(),k=known().size;
  return `<section class="card abcd"><div class="hd"><h2 class="u-fs20px h2">${l.t}</h2><button class="krlk" data-a="abhome">${l.lv} ${(nx?nx[0]:7)+1} ›</button></div><p class="mut sm" style="margin:0 0 10px">${l.lt}: ${k} ${l.of} 28 · ${l.draft}</p><button class="btn" data-a="abgo" style="width:100%">${nx?l.start+' · '+lsTitle(nx[0],nx[1]):l.rep}</button></section>`}
function first(){const l=L();V={v:'q0'};
  sheetIn(hd(l.t)+`<div class="abw"><div class="abq0"><div class="abbig zf">ا ب ت</div><h2 class="h2">${l.q0}</h2><p class="mut">${l.q0s}</p></div>
  <button class="row hzlink" data-a="abst" data-v="0"><span class="lb"><span>${l.z0}</span><em>${l.z0s}</em></span><span>›</span></button>
  <button class="row hzlink" data-a="abst" data-v="1"><span class="lb"><span>${l.z1}</span><em>${l.z1s}</em></span><span>›</span></button>
  <button class="row hzlink" data-a="abst" data-v="2"><span class="lb"><span>${l.z2}</span><em>${l.z2s}</em></span><span>›</span></button></div>`)}
function home(){home0();try{requestAnimationFrame(tabFix)}catch(_){}}
function tabFix(){const t=document.querySelector('.abtabs'),o=t&&t.querySelector('.chip.on');if(t&&o)t.scrollLeft=Math.max(0,o.offsetLeft-t.offsetLeft-(t.clientWidth-o.offsetWidth)/2)}
function home0(){stop();R=null;const a=st(),l=L();if(!a.st){first();return}V={v:'home'};
  const K=known(),nx=nextLs(),tn=nx&&nx[0]===0?new Set(LV[0].ls[nx[1]].nw||[]):new Set();
  const grid=AR.map((c,i)=>`<span class="${K.has(i)?'k':tn.has(i)?'t':''}">${c}</span>`).join('');
  const sel=Math.min(a.lv,7);
  const tabs=l.lvN.map((t,i)=>`<button class="chip ${i===sel?'on':''}" data-a="ablv" data-v="${i}">${lvOpen(i)?'':'🔒 '}${i+1} ${t}</button>`).join('');
  let list='';
  if(LV[sel].soon)list=`<div class="hzcard"><p class="mut" style="margin:4px 0">${l.soon}</p></div>`;
  else list=`<div class="hzcard">${LV[sel].ls.map((x,j)=>{const op=lsOpen(sel,j),v=sc(x.id),s=stars(v);
    return `<button class="hzit abls ${op?'':'lk'}" ${op?`data-a="abls" data-v="${sel}.${j}"`:''}><span class="hzck ${v>=80?'on':''}">${v>=80?'✓':x.ex?'★':j+1}</span><span class="hzl"><b class="${x.ty==='let'?'zf abt':''}">${esc(lsTitle(sel,j))}</b><small class="mut">${esc(lsSub(sel,j))}</small></span>${v>=80?`<span class="abst">${'★'.repeat(s)}</span>`:op?'<span class="abpl">▶</span>':'<span>🔒</span>'}</button>`}).join('')}${!lvOpen(sel)?`<p class="mut sm">${l.lockL}</p>`:''}</div>`;
  sheetIn(hd(l.t)+`<div class="abw"><p class="abdr">${l.draft}</p><div class="abtabs">${tabs}</div>
  <div class="hzcard"><div class="hzrow"><b>${l.lt} · ${K.size} ${l.of} 28</b></div><div class="abgrid zf">${grid}</div><p class="mut sm hzlg"><i class="abk"></i>${l.learned}<i class="abt2"></i>${l.today}<i class="s"></i>${l.ahead}</p></div>
  ${nx?`<button class="btn" data-a="abgo" style="width:100%;margin:0 0 12px">${l.start} · ${l.ls} ${nx[1]+1}: ${esc(lsTitle(nx[0],nx[1]))}</button>`:''}
  ${list}</div>`)}
function go(n,j){R=build(n,j);V={v:'ls'};step()}
function bar(){const p=R.Q.length?R.p/R.Q.length:0;return `<div class="abtop"><button class="zx" data-a="abhome" aria-label="✕">✕</button><span class="mut sm">${L().ls} ${R.j+1} · ${esc(L().lvN[R.n])}</span><span class="mut sm">${Math.min(R.p+1,R.Q.length)} / ${R.Q.length}</span></div><div class="hzbar abbar"><b style="width:${Math.round(p*100)}%"></b></div>`}
function optB(o,q){const l=L();let inner,ok;
  if(q.k==='hear'||q.k==='pick'){inner=`<span class="zf abo">${AR[o]}</span>`;ok=o===q.i}
  else if(q.k==='see'){inner=`<span class="abon">${esc(nm(o))}${hn(o)?`<small>${esc(hn(o))}</small>`:''}</span>`;ok=o===q.i}
  else if(q.k==='hsyl'){inner=`<span class="zf abo">${syl(o[0],o[1])}</span>`;ok=o[0]===q.i&&o[1]===q.h}
  else if(q.k==='htan'){inner=`<span class="zf abo">${tsyl(o[0],o[1])}</span>`;ok=o[0]===q.i&&o[1]===q.h}
  else if(q.k==='hu'){inner=`<span class="zf abo">${o.w}</span>`;ok=o.w===q.u.w}
  else if(q.k==='ru'){inner=`<span class="abon">${esc(uT(o))}</span>`;ok=uT(o)===uT(q.u)}
  else if(q.k==='rsyl'){inner=`<span class="abon">${esc(tr(o[0],o[1]))}</span>`;ok=tr(o[0],o[1])===tr(q.i,q.h)}
  else{inner=`<span class="abon">${esc(o)}</span>`;ok=o===q.ans}
  const A=R.ans;let c='';if(A){if(ok)c='ok';else if(A.pick===o)c='no'}
  return `<button class="abopt ${c}" ${A?'disabled':''} data-a="abans" data-v="${A?'':encodeURIComponent(JSON.stringify(o))}">${inner}</button>`}
function step(){const l=L();if(R.p>=R.Q.length){finish();return}const q=R.Q[R.p];let body='';
  if(q.k==='intro'){const i=q.i,tp=TIP[i]?TIP[i][li()]:'';const sim=SIM[i].slice(0,2);
    body=`<p class="abk0">${l.new}</p><div class="abnew"><div class="abbig zf">${AR[i]}</div><b>${esc(nm(i))}${hn(i)?` · <span class="mut">${esc(hn(i))}</span>`:''}</b><div class="absy zf">${[0,1,2].map(h=>`<button data-a="abpl" data-v="${i}.${h}">${syl(i,h)}<small>${esc(tr(i,h))}</small></button>`).join('')}</div>${tp?`<p class="mut sm">${esc(tp)}</p>`:''}${THICK.has(i)?`<p class="abth">${l.thick}</p>`:''}</div>
    <div class="absim"><span class="mut sm">${l.sim}:</span> ${sim.map(s=>`<span class="zf">${AR[s]}</span> <small class="mut">${esc(nm(s))}</small>`).join(' · ')}</div>
    <button class="btn abnx" data-a="abnx">${l.next}</button>`;setTimeout(()=>play(i,0),250)}
  else if(q.k==='sign'){const ex=q.tan?q.h.map(h=>tsyl(1,h)).join(' · '):q.h.map(h=>syl(1,h)).join(' · ');
    body=`<p class="abk0">${l.newS}</p><div class="abnew"><div class="abbig zf">${ex}</div><p>${esc(l[q.s])}</p>${q.tan?`<div class="absy zf">${q.h.map(h=>`<button data-a="abpl" data-v="1.${h}.1">${tsyl(1,h)}<small>${esc(ttr(1,h))}</small></button>`).join('')}</div>`:`<div class="absy zf">${q.h.map(h=>`<button data-a="abpl" data-v="1.${h}">${syl(1,h)}<small>${esc(tr(1,h))}</small></button>`).join('')}</div>`}</div><button class="btn abnx" data-a="abnx">${l.next}</button>`}
  else if(q.k==='usign'){const anyA=q.ex.some(u=>u.a);
    body=`<p class="abk0">${l.newS}</p><div class="abnew"><div class="abbig zf">${q.ex[0].w}</div><p>${esc(l[q.s])}</p><div class="absy zf">${q.ex.map(u=>`<button ${u.a?`data-a="abpf" data-v="${u.a}"`:''}>${u.w}<small>${esc(uT(u))}</small></button>`).join('')}</div>${anyA?'':`<p class="mut sm">${l.noSndW}</p>`}</div><button class="btn abnx" data-a="abnx">${l.next}</button>`;if(q.ex[0].a)setTimeout(()=>playF(q.ex[0].a),250)}
  else{let ttl,prm='';
    if(q.k==='hear'){ttl=l.hear;prm=`<button class="chip abag" data-a="abpl" data-v="${q.i}.0">▶ ${l.again}</button>`;if(!R.ans)setTimeout(()=>play(q.i,0),200)}
    else if(q.k==='hsyl'){ttl=l.hearS;prm=`<button class="chip abag" data-a="abpl" data-v="${q.i}.${q.h}">▶ ${l.again}</button>`;if(!R.ans)setTimeout(()=>play(q.i,q.h),200)}
    else if(q.k==='htan'){ttl=l.hearS;prm=`<button class="chip abag" data-a="abpl" data-v="${q.i}.${q.h}.1">▶ ${l.again}</button>`;if(!R.ans)setTimeout(()=>play(q.i,q.h,1),200)}
    else if(q.k==='see'){ttl=l.see;prm=`<div class="abbig zf">${AR[q.i]}</div>`}
    else if(q.k==='pick'){ttl=l.pick.replace('{n}',nm(q.i)+(hn(q.i)?' ('+hn(q.i)+')':''));prm=''}
    else if(q.k==='hu'){ttl=l.hearW;prm=`<button class="chip abag" data-a="abpf" data-v="${q.u.a}">▶ ${l.again}</button>`;if(!R.ans)setTimeout(()=>playF(q.u.a),200)}
    else if(q.k==='ru'){ttl=l.readW;prm=`<div class="abbig zf">${q.u.w}</div>`}
    else if(q.k==='rsyl'){ttl=l.read;prm=`<div class="abbig zf">${syl(q.i,q.h)}</div>`}
    else{ttl=l.read;prm=`<div class="abbig zf">${q.tn?tsyl(q.i,q.h):syl(q.i,q.h)}</div>`}
    let fb='';if(R.ans){const rt=q.u?q.u.w+' · '+uT(q.u):q.k==='rtan'?q.ans:q.k==='htan'?tsyl(q.i,q.h)+' · '+ttr(q.i,q.h):q.k==='rsyl'?tr(q.i,q.h):q.k==='hsyl'?syl(q.i,q.h)+' · '+tr(q.i,q.h):AR[q.i]+' · '+nm(q.i);
      fb=`<div class="abfb ${R.ans.ok?'ok':'no'}"><b>${R.ans.ok?l.right:l.wrong} <span class="zf">${esc(rt)}</span></b>${!R.ans.ok&&q.i!=null&&TIP[q.i]&&q.k!=='rtan'&&!q.u?`<p class="mut sm">${esc(TIP[q.i][li()])}</p>`:''}</div><button class="btn abnx" data-a="abnx">${l.next}</button>`}
    body=`<h2 class="h2 abttl">${esc(ttl)}</h2>${prm}<div class="abops">${q.opt.map(o=>optB(o,q)).join('')}</div>${fb}`}
  sheetIn(`<div class="abw abls2">${bar()}${body}</div>`)}
function answer(v){const q=R.Q[R.p];if(!q||R.ans||!q.opt)return;let o;try{o=JSON.parse(decodeURIComponent(v))}catch(_){return}
  let ok;if(q.k==='hear'||q.k==='see'||q.k==='pick')ok=o===q.i;else if(q.k==='hsyl'||q.k==='htan')ok=Array.isArray(o)&&o[0]===q.i&&o[1]===q.h;else if(q.k==='rsyl')ok=Array.isArray(o)&&tr(o[0],o[1])===tr(q.i,q.h);else if(q.k==='hu')ok=!!o&&o.w===q.u.w;else if(q.k==='ru')ok=!!o&&Array.isArray(o.t)&&uT(o)===uT(q.u);else ok=o===q.ans;
  R.ans={ok,pick:q.opt.find(x=>JSON.stringify(x)===JSON.stringify(o))};
  /* a wrong answer comes back at the end of the lesson until it is answered correctly */
  if(!ok){if(!q.rt)R.miss=(R.miss||0)+1;R.Q.push(Object.assign({},q,{opt:sh(q.opt.slice()),rt:1}))}
  if(ok){if(!q.rt)R.ok++;try{haptic('light')}catch(_){}}else{try{haptic('medium')}catch(_){}if(q.i!=null&&(q.k==='hear'||q.k==='hsyl'))play(q.i,q.h||0)}if(q.k==='rtan'||q.k==='htan')play(q.i,q.h,q.tn);if(q.u&&q.u.a&&(q.k==='ru'||!ok))playF(q.u.a)
  step()}
function finish(){stop();const l=L(),x=LV[R.n].ls[R.j],pc=R.tot?Math.round(R.ok/R.tot*100):100,a=st(),pass=x.ex?(R.miss||0)<=1:true,sv=pass?Math.max(pc,80):Math.min(pc,79);
  if(sv>sc(x.id))a.d[x.id]=sv;a.last=H.today();
  /* a passed lesson gives +8 once a day (day.abc; counted in index.html point totals) */
  if(pass&&H.getDay){const dy=H.getDay(H.today());if(!dy.abc){dy.abc=1;setTimeout(()=>{try{toast('✓ '+l.ptsT+' · +8')}catch(_){}},400)}}
  save();const s=stars(sv),nx=nextLs();V={v:'fin'};
  sheetIn(`<div class="abw abfin"><p class="abk0">${pass?l.done:l.exF}</p>${pass?'':`<p class="mut sm" style="text-align:center;margin:6px 0 0">${l.failEx}</p>`}<div class="abstar">${pass?'★'.repeat(s)+'<i>'+'★'.repeat(3-s)+'</i>':''}</div>
  <div class="hzstat"><div><b>${R.ok}/${R.tot}</b><small>${l.score}</small></div><div><b>${pc}%</b><small>${l.first}</small></div></div>
  ${pass&&nx?`<p class="mut sm" style="text-align:center">${l.nx} ${esc(lsTitle(nx[0],nx[1]))}</p>`:''}
  ${pass?`<button class="btn" data-a="${nx?'abgo':'abhome'}" style="width:100%">${nx?l.cont:l.fin}</button><button class="btn ghost" data-a="abhome" style="width:100%;margin-top:10px">${l.all}</button>`:`<button class="btn" data-a="abls" data-v="${R.n}.${R.j}" style="width:100%">${l.retry}</button><button class="btn ghost" data-a="abhome" style="width:100%;margin-top:10px">${l.all}</button>`}</div>`);
  R=null}
/* ---------- clicks ---------- */
function click(a,v,b){
  if(a==='abhome'){home();return true}
  if(a==='abst'){const a2=st();if(v==='2'){a2.st='yes';save();H.hz();return true}a2.st=v==='1'?'some':'zero';save();if(v==='1'){go(0,LV[0].ls.length-1);return true}home();return true}
  if(a==='ablv'){const n=+v;if(n>=0&&n<8){st().lv=n;save();home()}return true}
  if(a==='abgo'){const nx=nextLs();if(!st().st){first();return true}if(nx)go(nx[0],nx[1]);else home();return true}
  if(a==='abls'){const m=/^(\d)\.(\d+)$/.exec(v||'');if(!m)return true;const n=+m[1],j=+m[2];if(LV[n]&&LV[n].ls&&LV[n].ls[j]&&lsOpen(n,j))go(n,j);return true}
  if(a==='abpl'){const m=/^(\d+)\.(\d)(\.1)?$/.exec(v||'');if(m)play(+m[1],+m[2],!!m[3]);return true}
  if(a==='abpf'){if(/^[a-z0-9_]{2,24}$/.test(v||''))playF(v);return true}
  if(a==='abans'){if(R&&v)answer(v);return true}
  if(a==='abnx'){if(!R)return true;R.p++;R.ans=null;step();return true}
  return false}
const css=document.createElement('style');css.textContent=`
.abw{padding:0 2px 12px}.abls2,.abfin{min-height:74vh}.abhd .h2{flex:1}.abw .zf,.zf{font-family:"Sch","Geeza Pro","Noto Naskh Arabic",serif}
.abdr{font-size:12px;color:#8A5A00;background:#FFF1C9;border-radius:10px;padding:4px 10px;display:inline-block;margin:0 0 10px}
.abtabs{display:flex;gap:6px;overflow-x:auto;padding:0 0 10px;scrollbar-width:none}.abtabs .chip{white-space:nowrap;flex:none}.abtabs .chip.on{background:var(--navy,#0E1A33);color:#fff}
.abgrid{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;direction:rtl}.abgrid span{height:44px;border-radius:12px;display:grid;place-items:center;font-size:26px;background:var(--track);color:var(--mut)}
.abgrid span.k{background:#0E1A33;color:#F2CD6B}.abgrid span.t{background:var(--card);color:var(--acc);box-shadow:inset 0 0 0 2px var(--acc)}
.hzlg i.abk{background:#0E1A33}.hzlg i.abt2{background:var(--acc)}
.abls.lk{opacity:.5}.abt{font-size:24px;font-weight:400;direction:rtl;text-align:left}.abst{color:#C9962B;font-size:14px;letter-spacing:1px}.abpl{color:var(--acc)}
.abtop{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 8px}.abbar{margin:0 0 14px}
.abk0{text-align:center;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#C9962B;margin:6px 0}
.abnew{background:var(--card);border-radius:22px;padding:16px;text-align:center;margin:0 0 12px}.abnew b{font-size:20px}
.abbig{font-size:92px;line-height:1.5;text-align:center;direction:rtl}
.absy{display:flex;gap:8px;justify-content:center;margin:12px 0 6px;direction:rtl}.absy button{flex:1;max-width:96px;border:0;border-radius:16px;background:var(--card2,#EEF3FB);color:var(--ink);font-size:34px;line-height:1.6;padding:4px 0;cursor:pointer;font-family:inherit}.absy small{display:block;font:600 13px Inter,sans-serif;color:var(--mut);line-height:1.2;padding-bottom:4px}
.abth{font-size:13px;color:#B0801B;margin:6px 0 0}.absim{text-align:center;margin:0 0 12px}.absim .zf{font-size:24px}
.abttl{text-align:center;margin:6px 0 10px}.abag{display:block;margin:0 auto 12px}
.abops{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:4px 0 12px}
.abopt{min-height:96px;border:0;border-radius:20px;background:var(--card);color:var(--ink);box-shadow:0 4px 14px rgba(20,60,140,.06);cursor:pointer;font:inherit;padding:6px}
.abopt .abo{font-size:52px;line-height:1.5}.abon{font-size:20px;font-weight:700;display:block}.abon small{display:block;font-size:12px;font-weight:500;color:var(--mut);margin-top:2px}
.abopt.ok{box-shadow:inset 0 0 0 3px #2FA86A;background:rgba(47,168,106,.12)}.abopt.no{box-shadow:inset 0 0 0 3px #E0566C;background:rgba(224,86,108,.12)}
.abfb{border-radius:16px;padding:10px 14px;margin:0 0 12px}.abfb.ok{background:rgba(47,168,106,.12);color:#1E8A52}.abfb.no{background:rgba(224,86,108,.12);color:#C23B52}.abfb .zf{font-size:22px}.abfb p{margin:4px 0 0}
.abnx{width:100%}.abq0{text-align:center;margin:10px 0 18px}.abq0 .abbig{font-size:64px;color:var(--acc)}
.abfin{text-align:center}.abstar{font-size:40px;color:#E3A93B;letter-spacing:4px;margin:4px 0 10px}.abstar i{font-style:normal;color:var(--track)}
.abcd .btn{margin-top:2px}
[data-theme=dark] .abgrid span.k{background:#F2CD6B;color:#0E1A33}[data-theme=dark] .hzlg i.abk{background:#F2CD6B}[data-theme=dark] .abdr{background:#3A2F12;color:#F2CD6B}
[data-theme=dark] .abtabs .chip.on{background:#fff;color:#0E1A33}[data-theme=dark] .abfb.ok{color:#5FD48E}[data-theme=dark] .abfb.no{color:#FF8A9C}
`;document.head.appendChild(css);
/* for automated checks: index of the right option on the current question */
const okIdx=()=>{if(!R||!R.Q[R.p]||!R.Q[R.p].opt)return -1;const q=R.Q[R.p];return q.opt.findIndex(o=>q.k==='hear'||q.k==='see'||q.k==='pick'?o===q.i:q.k==='hsyl'||q.k==='htan'?o[0]===q.i&&o[1]===q.h:q.k==='rsyl'?tr(o[0],o[1])===tr(q.i,q.h):q.k==='hu'?o.w===q.u.w:q.k==='ru'?uT(o)===uT(q.u):o===q.ans)};
window.ABC={card,click,home,open:home,okIdx,playing:()=>!!(AU&&!AU.paused)};
})();
