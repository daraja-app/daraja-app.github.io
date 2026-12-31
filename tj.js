/* DARAJA · tajweed colouring for the Medina (Uthmani) text in qr/ar.json.
   Rules are read from the marks the mushaf itself writes: sukun or its absence, open tanween,
   the small meem of iqlab, the maddah sign, shadda and the round "silent" sukun.
   tj(text, isFirstAyah) -> [[start,end,group], …]  (character offsets; group = m6 m4 m2 m1 gn qq sl)
   m6 madd 6 (lazim) · m4 madd 4–5 (muttasil, munfasil) · m2 madd 2/4/6 at a stop · m1 natural madd 2
   gn ghunnah · ikhfa · idgham with ghunnah · iqlab · qq qalqalah · sl not pronounced (wasl, shamsi lam, silent letters, idgham without ghunnah) */
(function(){
const SUK=0x6E1,RSUK=0x652,SHD=0x651,MDD=0x653,ZERO=0x6E0,DAG=0x670,SW=0x6E5,SY=0x6E6,WASL=0x671;
const VOW=new Set([0x64E,0x64F,0x650]),TANZ=new Set([0x64B,0x64C,0x64D]),TANO=new Set([0x657,0x65E,0x656]);
const IQ=new Set([0x6E2,0x6ED]),PAUSE=new Set([0x6D6,0x6D7,0x6D8,0x6D9,0x6DA,0x6DB,0x6DC,0x6DE,0x6E9]);
const HAMZA=new Set([...'ءأإؤئ'].map(c=>c.charCodeAt(0)));
const QQ=new Set([...'قطبجد'].map(c=>c.charCodeAt(0))),N=0x646,M=0x645,ALIF=0x627,WAW=0x648,YA=0x64A,AM=0x649,LAM=0x644,TAT=0x640;
const IDG=new Set([...'ينمو'].map(c=>c.charCodeAt(0))),IDN=new Set([LAM,0x631]);
const MUT=new Set([...'تدطثذظبلق'].map(c=>c.charCodeAt(0)));
/* combining marks that belong to the letter before them (dagger alif and small waw/yeh are letters of their own here: they carry madd) */
const isMark=c=>(c>=0x64B&&c<=0x65F)||c===0x654||c===0x655||(c>=0x6D6&&c<=0x6ED&&c!==SW&&c!==SY&&c!==0x6DE&&c!==0x6E9);
function clusters(t){const C=[];for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);
    if(c===32||c===0x2009){C.push({b:32,s:i,e:i+1,m:new Set()});continue}
    if(isMark(c)&&C.length&&C[C.length-1].b!==32&&c!==DAG){const k=C[C.length-1];k.m.add(c);k.e=i+1;continue}
    if(c===TAT&&C.length){const k=C[C.length-1];k.e=i+1;continue}
    C.push({b:c,s:i,e:i+1,m:new Set()})}
  return C}
const vowelOf=k=>{for(const v of k.m)if(VOW.has(v)||TANZ.has(v)||TANO.has(v))return v;return 0};
const bare=k=>!vowelOf(k)&&!k.m.has(SHD)&&!k.m.has(SUK)&&!k.m.has(RSUK);
const silent=k=>k.m.has(RSUK)||k.m.has(ZERO);
function tj(t,first){const C=clusters(t),R=new Array(C.length).fill(null),n=C.length;
  const sp=k=>k.b===32||PAUSE.has(k.b);
  /* the next letter that is actually pronounced when reading on (skips spaces, pause signs, silent letters, alif after open fathatan, wasl) */
  const nextP=(i,wordOnly)=>{let crossed=false;for(let j=i+1;j<n;j++){const k=C[j];if(sp(k)){crossed=true;if(wordOnly)return -1;continue}
      if(silent(k))continue;if(k.b===WASL){crossed=true;continue}
      if((k.b===ALIF||k.b===AM)&&bare(k)&&j===i+1&&(TANO.has(vowelOf(C[i]))||TANZ.has(vowelOf(C[i]))))continue;
      if(k.b===LAM&&bare(k)&&j>0&&C[j-1].b===WASL)continue;
      return j}return -1};
  const lastP=(()=>{for(let j=n-1;j>=0;j--){const k=C[j];if(!sp(k)&&!silent(k))return j}return -1})();
  const wordEnd=i=>{for(let j=i+1;j<n;j++){const k=C[j];if(sp(k))return true;if(silent(k))continue;return false}return true};
  for(let i=0;i<n;i++){const k=C[i],b=k.b;if(sp(k))continue;let g=null;
    const j=nextP(i),nk=j>=0?C[j]:null,v=vowelOf(k);
    if(silent(k))g='sl';
    else if(b===WASL)g=i===0?null:'sl';
    else if(b===LAM&&bare(k)&&i>0&&C[i-1].b===WASL&&nk&&nk.m.has(SHD)&&nk.b!==LAM)g='sl';
    else if(b===WAW&&bare(k)&&i+1<n&&C[i+1].b===DAG)g='sl';
    else if(k.m.has(MDD)){
      const jw=nextP(i,true),w=jw>=0?C[jw]:null;
      if(w&&(w.m.has(SHD)||w.m.has(SUK)))g='m6';
      else if(w&&(HAMZA.has(w.b)||w.m.has(0x654)))g='m4';
      else if(HAMZA.has(b))g=null; /* ءَا written as hamza with maddah (badal): two counts, left plain */
      else if(b!==ALIF&&b!==WAW&&b!==YA&&b!==AM&&b!==DAG&&b!==SW&&b!==SY)g='m6';
      else g='m4'}
    else if(IQ.has([...k.m].find(x=>IQ.has(x))||0))g='gn';
    else if((b===N||b===M)&&k.m.has(SHD))g='gn';
    else if((b===N&&bare(k)&&i<lastP)||TANO.has(v)){
      if(nk){const nb=nk.b;if(IDN.has(nb))g='sl';else if(IDG.has(nb))g='gn';else if(!HAMZA.has(nb)&&nb!==0x647&&nb!==0x639&&nb!==0x62D&&nb!==0x63A&&nb!==0x62E)g='gn'}}
    else if(b===M&&bare(k)&&nk&&(nk.b===M||nk.b===0x628))g='gn';
    else if(MUT.has(b)&&bare(k)&&b!==LAM&&nk&&nk.m.has(SHD)&&j===i+2)g='sl';
    else if(b===LAM&&bare(k)&&nk&&nk.b===0x631&&nk.m.has(SHD))g='sl';
    else if(QQ.has(b)&&(k.m.has(SUK)||i===lastP))g='qq';
    if(!g&&i<lastP){
      /* madd at a stop: the madd letter (or leen) right before the last letter */
      const isMaddL=(b===DAG||b===SW||b===SY)||((b===ALIF||b===AM)&&bare(k)&&i>0&&vowelOf(C[i-1])===0x64E)||(b===WAW&&bare(k)&&i>0&&vowelOf(C[i-1])===0x64F)||(b===YA&&bare(k)&&i>0&&vowelOf(C[i-1])===0x650);
      const leen=(b===WAW||b===YA)&&k.m.has(SUK)&&i>0&&vowelOf(C[i-1])===0x64E;
      if((isMaddL||leen)&&nextP(i)===lastP&&!C[lastP].m.has(SHD))g='m2';
      else if((b===DAG&&!(i>0&&C[i-1].b===AM&&wordEnd(i)))||b===SW||b===SY)g='m1'}
    R[i]=g;
    /* a madd carried by the dagger alif over alif maqsura colours the maqsura too */
    if(g&&b===DAG&&i>0&&C[i-1].b===AM&&!R[i-1])R[i-1]=g}
  const out=[];for(let i=0;i<n;i++){if(!R[i])continue;const L=out[out.length-1];if(L&&L[2]===R[i]&&L[1]===C[i].s)L[1]=C[i].e;else out.push([C[i].s,C[i].e,R[i]])}
  return out}
if(typeof module!=='undefined')module.exports={tj,clusters};else window.TJ=tj;
})();
