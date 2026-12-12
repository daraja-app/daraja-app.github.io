// DARAJA API: world rating, friends, push reminders. Cloudflare Worker + D1 (binding DB).
// Secrets: VAPID_JWK (private P-256 JWK as JSON), optional BOT_TOKEN (Telegram bot, for Mini App users).
const DAY_MAX = 450, DAY_MIN = -300, BAKU = 240, REF_PTS = 100, WELCOME_PTS = 30, REF_DAYS = 3;
const CODE_ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const H = { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization,content-type', 'access-control-allow-methods': 'GET,POST,OPTIONS', 'cache-control': 'no-store' };
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: H });
const E = (code, s = 400) => J({ error: code }, s);
const enc = new TextEncoder();
const now = () => Date.now();

const b64u = buf => { let s = ''; const b = new Uint8Array(buf); for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') };
const ub64 = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const r = atob(s), o = new Uint8Array(r.length); for (let i = 0; i < r.length; i++) o[i] = r.charCodeAt(i); return o };
const hex = buf => [...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, '0')).join('');
const sha = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const rnd = n => crypto.getRandomValues(new Uint8Array(n));
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length } return o };

// dates: YYYY-MM-DD in a fixed offset (minutes)
const dk = (ms, tz) => new Date(ms + tz * 60000).toISOString().slice(0, 10);
const addD = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
function weekRange(ms = now()) {
  const d = dk(ms, BAKU), wd = (new Date(d + 'T00:00:00Z').getUTCDay() + 6) % 7;
  const a = addD(d, -wd); return [a, addD(a, 6)];
}

const clean = (s, n) => String(s || '').replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, n);
const BADW=['хуй','хуе','хуё','хуя','пизд','ебат','ебан','ебал','ёбан','ебуч','ебл','заеб','уеб','выеб','бля','сучк','мудак','мудил','пидор','пидар','педик','гандон','шлюх','залуп','дроч','говн','жопа','дерьм','шалав','pidor','pidar','pidr','blya','ebat','eban','ebal','pizd','pisd','mudak','gandon','shluh','zalup','droch','govno','zhopa','jopa','sikim','sikdir','sikis','siktir','amcig','amciq','qehbe','gehbe','qahba','peyser','dalbayov','dolbayob','ogrash','ogras','orospu','yarrak','fuck','shit','bitch','cunt','whore','nigg','slut','porn','pussy','asshole','bastard','nazi','hitler','admin','админ','moderator','модератор','daraja'];
const BADX=['сука','суки','сучара','лох','чмо','suka','suki','lox','loh','chmo','hui','huy','xuy','xui','xuylo','huilo','gay','sex','секс','gotveren','got'];
const LAT2C={a:'а',e:'е',o:'о',p:'р',c:'с',x:'х',y:'у',k:'к',m:'м',t:'т',b:'в',h:'н',u:'и'};
function nameNorm(n){return n.toLowerCase().replace(/ё/g,'е').replace(/[ıİ]/g,'i').replace(/ə/g,'e').replace(/ş/g,'sh').replace(/ç/g,'ch').replace(/[ğ]/g,'g').replace(/[ö]/g,'o').replace(/[ü]/g,'u').replace(/[^a-zа-я]/g,'')}
function nameNormS(n){return n.toLowerCase().replace(/ё/g,'е').replace(/[ıİ]/g,'i').replace(/ə/g,'e').replace(/ş/g,'sh').replace(/ç/g,'ch').replace(/ğ/g,'g').replace(/ö/g,'o').replace(/ü/g,'u').replace(/[^a-zа-я]/g,'')}
// names: letters only (no digits/symbols), no profanity or impersonation; a rejected name becomes empty
function cleanName(v) {
  const n = clean(v, 24).replace(/[^\p{L}\p{M} '’\-]/gu, '').replace(/\s+/g, ' ').trim();
  if (n.length < 2) return '';
  const a = nameNormS(n), c = a.replace(/[a-z]/g, ch => LAT2C[ch] || ch), sh = a.replace(/sh/g, 's').replace(/ch/g, 'c');
  if (BADW.some(x => a.includes(x) || c.includes(x) || sh.includes(x.replace(/sh/g, 's')))) return '';
  const ws = n.toLowerCase().split(/[\s'’\-]+/).map(nameNormS);
  if (ws.some(x => BADX.includes(x) || BADX.includes(x.replace(/[a-z]/g, ch => LAT2C[ch] || ch)))) return '';
  return n;
}
const okDay = d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d);

async function auth(req, env) {
  const m = /^Bearer ([A-Za-z0-9_-]{16,40})\.([A-Za-z0-9_-]{32,64})$/.exec(req.headers.get('authorization') || '');
  if (!m) return null;
  const u = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(m[1]).first();
  if (!u || u.kh !== await sha(m[2])) return null;
  return u;
}

async function newCode(env) {
  for (let k = 0; k < 20; k++) {
    const r = rnd(4); let c = 'DRJ-'; for (const x of r) c += CODE_ABC[x % CODE_ABC.length];
    if (!await env.DB.prepare('SELECT 1 FROM users WHERE code=?').bind(c).first()) return c;
  }
  throw new Error('code');
}

const phOk = u => (u.phv && u.phok === u.phv ? u.phv : 0); // a photo is shown to others only after an admin approved it
const pub = u => ({ p: u.pid, n: u.name, r: u.rank, t: u.tier || 0, g: u.gender, a: u.ava, ph: phOk(u), mc: u.mc || 0, xp: u.xp || 0 });
const mlClean = v => typeof v === 'string' && /^[a-z0-9_:,]{0,400}$/.test(v) ? v : '';

// Points never go below 0: a running balance by day, where a penalty takes it down to 0 at most.
// WKS(cond) gives the table ws(uid,s): each user's week score; ?1/?2 are the week's first and last day.
const WKS = (cond = '') => `WITH RECURSIVE r AS (SELECT uid,pts p,ROW_NUMBER() OVER(PARTITION BY uid ORDER BY day) n FROM days WHERE day>=?1 AND day<=?2 ${cond}),
  f(uid,n,s) AS (SELECT DISTINCT uid,0,0 FROM r UNION ALL SELECT f.uid,r.n,MAX(0,f.s+r.p) FROM f JOIN r ON r.uid=f.uid AND r.n=f.n+1),
  ws AS (SELECT uid,s FROM (SELECT uid,s,ROW_NUMBER() OVER(PARTITION BY uid ORDER BY n DESC) k FROM f) WHERE k=1) `;
// all-time total, same rule, over daily points and bonuses; ?1 is the user id
const TOT = `UPDATE users SET total=(WITH RECURSIVE r AS (SELECT p,ROW_NUMBER() OVER(ORDER BY day) n FROM (SELECT day,SUM(pts) p FROM pts WHERE uid=?1 GROUP BY day)),
  f(n,s) AS (SELECT 0,0 UNION ALL SELECT r.n,MAX(0,f.s+r.p) FROM f JOIN r ON r.n=f.n+1) SELECT s FROM f ORDER BY n DESC LIMIT 1) WHERE id=?1`;
async function weekScore(env, uid, w = weekRange()) {
  const r = await env.DB.prepare(WKS('AND uid=?3') + 'SELECT COALESCE((SELECT s FROM ws),0) s').bind(w[0], w[1], uid).first();
  return r.s;
}
async function pendingIn(env, uid) {
  return (await env.DB.prepare('SELECT COUNT(*) c FROM friends f JOIN users x ON x.id=f.a WHERE f.b=? AND f.st=0 AND x.del IS NULL').bind(uid).first()).c;
}

// ---------- telegram ----------
async function hmac(key, data) {
  const k = await crypto.subtle.importKey('raw', typeof key === 'string' ? enc.encode(key) : key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(data)));
}
async function tgUser(initData, env) {
  if (!env.BOT_TOKEN || !initData) return null;
  const p = new URLSearchParams(initData), h = p.get('hash'); if (!h) return null;
  p.delete('hash');
  const dcs = [...p.entries()].sort((a, b) => a[0] < b[0] ? -1 : 1).map(([k, v]) => k + '=' + v).join('\n');
  const sec = await hmac('WebAppData', env.BOT_TOKEN);
  if (hex(await hmac(sec, dcs)) !== h) return null;
  try { return JSON.parse(p.get('user')).id } catch (e) { return null }
}
async function tgSend(env, chat, text) {
  if (!env.BOT_TOKEN || !chat) return false;
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ chat_id: chat, text, reply_markup: { inline_keyboard: [[{ text: 'DARAJA', web_app: { url: 'https://daraja-app.github.io/' } }]] } }) });
  return r.ok;
}

// ---------- web push (RFC 8291 aes128gcm + RFC 8292 VAPID) ----------
let VK = null;
async function vapid(env) {
  if (VK) return VK;
  const jwk = JSON.parse(env.VAPID_JWK);
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const pubRaw = cat(new Uint8Array([4]), ub64(jwk.x), ub64(jwk.y));
  VK = { key, pub: b64u(pubRaw) };
  return VK;
}
async function vapidHeader(env, endpoint) {
  const v = await vapid(env), aud = new URL(endpoint).origin;
  const h = b64u(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const p = b64u(enc.encode(JSON.stringify({ aud, exp: Math.floor(now() / 1000) + 12 * 3600, sub: 'https://daraja-app.github.io/' })));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, v.key, enc.encode(h + '.' + p));
  return `vapid t=${h}.${p}.${b64u(sig)}, k=${v.pub}`;
}
async function hkdf(salt, ikm, info, len) {
  const k = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, len * 8));
}
export async function encryptPush(p256dh, authS, payload) {
  const ua = ub64(p256dh), au = ub64(authS);
  const eph = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const as = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', ua, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, eph.privateKey, 256));
  const ikm = await hkdf(au, shared, cat(enc.encode('WebPush: info\0'), ua, as), 32);
  const salt = rnd(16);
  const cek = await hkdf(salt, ikm, enc.encode('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdf(salt, ikm, enc.encode('Content-Encoding: nonce\0'), 12);
  const k = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, k, cat(enc.encode(payload), new Uint8Array([2]))));
  const hdr = new Uint8Array(21); hdr.set(salt); new DataView(hdr.buffer).setUint32(16, 4096); hdr[20] = 65;
  return cat(hdr, as, ct);
}
async function pushOne(env, s, msg) {
  try {
    const body = await encryptPush(s.p256dh, s.auth, JSON.stringify(msg));
    const r = await fetch(s.ep, { method: 'POST', headers: { authorization: await vapidHeader(env, s.ep), 'content-encoding': 'aes128gcm', 'content-type': 'application/octet-stream', ttl: String(msg.ttl || 86400), urgency: msg.ttl ? 'high' : 'normal' }, body });
    if (r.status === 404 || r.status === 410) await env.DB.prepare('DELETE FROM subs WHERE ep=?').bind(s.ep).run();
    return r.status;
  } catch (e) { return 0 }
}
async function notify(env, u, msg) {
  if (u.del) return false;
  const subs = (await env.DB.prepare('SELECT * FROM subs WHERE uid=?').bind(u.id).all()).results;
  let ok = false;
  for (const s of subs) { const st = await pushOne(env, s, msg); if (st >= 200 && st < 300) ok = true }
  if (!ok && u.tgid) ok = await tgSend(env, u.tgid, msg.title + '\n' + msg.body);
  return ok;
}

// ---------- texts for notifications [az, ru, en] ----------
const TX = {
  fr: ['{n} sizə dostluq sorğusu göndərdi', '{n} отправил(а) вам заявку в друзья', '{n} sent you a friend request'],
  frs: ['Qəbul etmək üçün açın', 'Откройте, чтобы принять', 'Open to accept'],
  fok: ['{n} sorğunuzu qəbul etdi', '{n} принял(а) вашу заявку', '{n} accepted your request'],
  foks: ['İndi birlikdə yarışırsınız', 'Теперь вы соревнуетесь вместе', 'Now you compete together'],
  rem: ['Bu gün {n} tapşırıq qalıb', 'Осталось заданий на сегодня: {n}', '{n} tasks left for today'],
  rems: ['Seriyanı itirməyin 🔥 {s} gün', 'Не теряйте серию 🔥 {s} дн.', 'Keep your streak 🔥 {s} days'],
  rems0: ['Günü tamamlayın, seriya başlayır', 'Закройте день — начнётся серия', 'Close the day and start a streak'],
  morn: ['Sabahınız xeyir', 'Доброе утро', 'Good morning'],
  morns: ['Bu gün {n} tapşırıq. Bismillah', 'Сегодня {n} заданий. Бисмиллях', '{n} tasks today. Bismillah'],
  wk: ['Həftənin yekunu: {p}-ci yer', 'Итоги недели: {p}-е место', 'Week result: place {p}'],
  wks: ['{s} xal. Yeni həftə sabah başlayır', '{s} очков. Новая неделя начинается завтра', '{s} points. A new week starts tomorrow'],
  rj: ['{n} dəvətinizlə qoşuldu', '{n} присоединился(ась) по вашему приглашению', '{n} joined with your invite'],
  rjs: ['3 aktiv gündən sonra +{p} xal alacaqsınız', 'Через 3 активных дня вы получите +{p} очков', 'You get +{p} points after their 3 active days'],
  ra: ['+{p} xal: {n} aktivdir', '+{p} очков: {n} держится', '+{p} points: {n} is active'],
  ras: ['Dəvət sayılır. Daha çox dost çağırın', 'Приглашение засчитано. Зовите ещё', 'Invite counted. Invite more'],
  fbr: ['DARAJA rəyinizə cavab verdi', 'DARAJA ответил на ваш отзыв', 'DARAJA replied to your feedback'],
  fbn: ['Yeni rəy: {n}', 'Новый отзыв: {n}', 'New feedback: {n}'],
  phn: ['Yoxlanılacaq yeni foto: {n}', 'Новое фото на проверку: {n}', 'New photo to review: {n}'],
  phr: ['Fotoya şikayət: {n}', 'Жалоба на фото: {n}', 'Photo reported: {n}'],
  phx: ['Foto yoxlamadan keçmədi', 'Фото не прошло проверку', 'Your photo was not approved'],
  phxs: ['Başqa foto seç: üz, 18+ olmadan', 'Выбери другое фото: лицо, без 18+', 'Choose another photo: a face, nothing 18+'],
  rem2: ['Fənər sönməsin 🏮', 'Не дай фонарю погаснуть 🏮', 'Don’t let the lantern go out 🏮'],
  rem2s: ['Seriya {s} gün, {n} tapşırıq qalıb. Gün sübh namazında bağlanır', 'Серия {s} дн., осталось заданий: {n}. День закроется на Фаджре', 'Streak {s} days, {n} tasks left. The day closes at Fajr'],
  fri: ['Bu gün cümədir', 'Сегодня Джума', 'Today is Jumu’a'],
  frim: ['Qüsl, «əl-Kəhf» surəsi və cümə namazı', 'Гусль, сура «Аль-Кахф» и Джума-намаз', 'Ghusl, Surah al-Kahf and Jumu’a prayer'],
  eve: ['🌇 Axşam zikrləri', '🌇 Вечерние азкары', '🌇 Evening adhkar'],
  eves: ['Əsr qılındı — axşam zikrlərinin vaxtıdır. Bir neçə dəqiqə, məğribə qədər.', 'Аср позади — время вечерних азкаров. Пара минут, до магриба.', 'Asr is done — time for the evening adhkar. A few minutes, before Maghrib.'],
  fdua: ['🤲 Cümənin son saatı', '🤲 Последний час пятницы', '🤲 The last hour of Friday'],
  fduas: ['Məğribə bir saat qaldı — duaların qəbul olunduğu vaxtdır. Allahdan ən vacib olanı istəyin.', 'До магриба остался час — время, когда дуа принимается. Попросите Аллаха о самом важном.', 'One hour until Maghrib — the time when duas are answered. Ask Allah for what matters most.'],
  fris: ['Qüsl, «əl-Kəhf» surəsi və çoxlu salavat', 'Гусль, сура «Аль-Кахф» и больше салавата', 'Ghusl, Surah al-Kahf and more salawat'],
  nd: ['{n} xatırladır: bu günün tapşırıqları', '{n} напоминает: задания на сегодня', '{n} reminds you: today’s tasks'],
  nds: ['Birlikdə daha asandır 🤝', 'Вместе легче 🤝', 'It’s easier together 🤝'],
  ptn: ['🕌 {p} namazının vaxtıdır · {t}', '🕌 Время намаза {p} · {t}', '🕌 {p} time · {t}'],
  ptns: ['Allahu Əkbər. Qıldıqdan sonra DARAJA-da qeyd edin.', 'Аллаху акбар. Отметьте намаз в DARAJA, когда совершите.', 'Allahu Akbar. Mark it in DARAJA once you have prayed.'],
  ptr: ['{p} namazı hələ qeyd olunmayıb', 'Намаз {p} ещё не отмечен', '{p} not marked yet'],
  ptrs: ['Vaxtın çıxmasına {m} dəqiqə qalıb', 'Время выходит через {m} мин', 'Time runs out in {m} min'],
  ptk: ['✓ Qıldım', '✓ Совершено', '✓ Prayed'],
  test: ['Bildirişlər işləyir ✓', 'Уведомления работают ✓', 'Notifications work ✓'],
};
const tx = (u, k, v = {}) => { const a = TX[k], i = { az: 0, ru: 1, en: 2 }[u.lang] ?? 0; return (a[i] || a[1]).replace(/\{(\w)\}/g, (_, x) => v[x] ?? '') };

// ---------- invites ----------
async function invStats(env, uid) {
  const r = await env.DB.prepare('SELECT COUNT(*) n, COALESCE(SUM(act),0) act FROM refs WHERE a=?').bind(uid).first();
  const b = await env.DB.prepare('SELECT COALESCE(SUM(pts),0) s FROM bonus WHERE uid=?').bind(uid).first();
  return { n: r.n, act: r.act, bonus: b.s, need: REF_DAYS, pts: REF_PTS, wel: WELCOME_PTS };
}
async function refCheck(env, u) {
  const rf = await env.DB.prepare('SELECT * FROM refs WHERE b=? AND act=0').bind(u.id).first();
  if (!rf) return;
  const c = (await env.DB.prepare('SELECT COUNT(*) c FROM days WHERE uid=? AND pts>0 AND day>=? AND day<=?').bind(u.id, dk(u.created, -720), dk(now(), 840)).first()).c;
  if (c < REF_DAYS) return;
  const r = await env.DB.prepare('UPDATE refs SET act=1 WHERE b=? AND act=0').bind(u.id).run();
  if (!r.meta.changes) return;
  const d = dk(now(), BAKU);
  await env.DB.batch([
    env.DB.prepare('INSERT INTO bonus(uid,day,pts,why,ref) VALUES(?,?,?,?,?)').bind(rf.a, d, REF_PTS, 'ref', u.id),
    env.DB.prepare('INSERT INTO bonus(uid,day,pts,why,ref) VALUES(?,?,?,?,?)').bind(u.id, d, WELCOME_PTS, 'welcome', rf.a),
    env.DB.prepare(TOT).bind(rf.a),
    env.DB.prepare(TOT).bind(u.id),
  ]);
  const inv = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(rf.a).first();
  if (inv && inv.n_on) await notify(env, inv, { title: tx(inv, 'ra', { p: REF_PTS, n: u.name || 'DARAJA' }), body: tx(inv, 'ras'), tag: 'ref', url: '/?tab=top&seg=fr' });
}

// ---------- handlers ----------
async function reg(req, env) {
  const b = await req.json().catch(() => ({}));
  if (!/^[A-Za-z0-9_-]{16,40}$/.test(b.id || '') || !/^[A-Za-z0-9_-]{32,64}$/.test(b.key || '')) return E('bad');
  const ex = await env.DB.prepare('SELECT kh FROM users WHERE id=?').bind(b.id).first();
  if (ex) return ex.kh === await sha(b.key) ? J({ ok: 1 }) : E('taken', 409);
  const code = await newCode(env), pid = b64u(rnd(9)), t = now();
  await env.DB.prepare('INSERT INTO users(id,kh,pid,code,name,created,seen) VALUES(?,?,?,?,?,?,?)').bind(b.id, await sha(b.key), pid, code, cleanName(b.name), t, t).run();
  const rc = String(b.ref || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^DRJ/, '');
  if (rc.length === 4) {
    const inv = await env.DB.prepare('SELECT * FROM users WHERE code=? AND del IS NULL').bind('DRJ-' + rc).first();
    if (inv) {
      await env.DB.batch([
        env.DB.prepare('INSERT OR IGNORE INTO refs(b,a,ts,act) VALUES(?,?,?,0)').bind(b.id, inv.id, t),
        env.DB.prepare('INSERT OR IGNORE INTO friends(a,b,st,ts) VALUES(?,?,1,?)').bind(inv.id, b.id, t),
      ]);
      if (inv.n_on) await notify(env, inv, { title: tx(inv, 'rj', { n: cleanName(b.name) || 'DARAJA' }), body: tx(inv, 'rjs', { p: REF_PTS }), tag: 'ref', url: '/?tab=top&seg=fr' });
    }
  }
  return J({ ok: 1, code });
}

async function sync(req, env, u) {
  const b = await req.json().catch(() => ({}));
  const p = b.p || {}, st = [];
  let newPh = 0;
  const tz = Math.max(-720, Math.min(840, parseInt(p.tz) || 0));
  const g = p.g === 'f' ? 'f' : 'm';
  const ava = g === 'f' && Number.isInteger(p.a) && p.a >= 0 && p.a < 30 ? p.a : null;
  st.push(env.DB.prepare('UPDATE users SET tier=?,name=?,rank=?,gender=?,ava=?,lang=?,tz=?,streak=?,tday=?,tdone=?,tneed=?,pub=?,seen=?,src=? WHERE id=?')
    .bind(Math.max(0, Math.min(2, parseInt(p.t) || 0)), cleanName(p.n), Math.max(0, Math.min(5, parseInt(p.r) || 0)), g, ava, ['az', 'ru', 'en'].includes(p.l) ? p.l : 'az', tz,
      Math.max(0, Math.min(5000, parseInt(p.s) || 0)), okDay(p.td) ? p.td : null, Math.max(0, Math.min(60, parseInt(p.dn) || 0)), Math.max(0, Math.min(60, parseInt(p.nd) || 0)), p.pub === 0 ? 0 : 1, now(), ['tg', 'app', 'web'].includes(p.src) ? p.src : null, u.id));
  // photo (men only): small JPEG data URL, or null to delete
  if (p.ph !== undefined) {
    if (g === 'm' && typeof p.ph === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p.ph) && p.ph.length < 40000) {
      st.push(env.DB.prepare('INSERT OR REPLACE INTO photos(uid,img) VALUES(?,?)').bind(u.id, p.ph));
      st.push(env.DB.prepare('UPDATE users SET phv=phv+1,phrep=0 WHERE id=?').bind(u.id));newPh = 1;
    } else if (p.ph === null || g === 'f') {
      st.push(env.DB.prepare('DELETE FROM photos WHERE uid=?').bind(u.id));
      st.push(env.DB.prepare('UPDATE users SET phv=0 WHERE id=?').bind(u.id));
    }
  }
  if (p.mc !== undefined) st.push(env.DB.prepare('UPDATE users SET mc=?,ml=? WHERE id=?').bind(Math.max(0, Math.min(999, parseInt(p.mc) || 0)), mlClean(p.ml), u.id));
  if (p.cev !== undefined) { let c = []; try { const a = JSON.parse(String(p.cev).slice(0, 4000)); if (Array.isArray(a)) c = a.slice(0, 8).filter(x => Array.isArray(x) && /^\d{4}-\d{2}-\d{2}$/.test(x[0])).map(x => [x[0], clip(x[1], 90), clip(x[2], 160)]) } catch (e) { } st.push(env.DB.prepare('UPDATE users SET cev=? WHERE id=?').bind(JSON.stringify(c), u.id)) }
  if (p.pt !== undefined) st.push(env.DB.prepare('UPDATE users SET ptt=?,pdn=? WHERE id=?').bind(typeof p.pt === 'string' && /^\d{4}-\d{2}-\d{2}\|[0-9,:;]{0,700}$/.test(p.pt) ? p.pt : '', typeof p.pdn === 'string' && /^\d{4}-\d{2}-\d{2}\|\d{1,2}$/.test(p.pdn) && +p.pdn.slice(11) < 64 ? p.pdn : '', u.id));
  if (p.xp !== undefined) st.push(env.DB.prepare('UPDATE users SET xp=? WHERE id=?').bind(Math.max(0, Math.min(1e7, parseInt(p.xp) || 0)), u.id));
  if (g === 'f' && u.phv) { st.push(env.DB.prepare('DELETE FROM photos WHERE uid=?').bind(u.id)); st.push(env.DB.prepare('UPDATE users SET phv=0 WHERE id=?').bind(u.id)) }
  // daily points: capped; after the first sync only recent days are accepted
  const loc = dk(now(), tz), lo = addD(loc, -3), hi = addD(loc, 1);
  const hist = u.hist && !b.reset, c0 = dk(u.created, -720);
  if (b.reset) st.push(env.DB.prepare('DELETE FROM days WHERE uid=?').bind(u.id));
  const days = b.d && typeof b.d === 'object' ? Object.entries(b.d).slice(0, 2000) : [];
  for (const [d, v] of days) {
    if (!okDay(d) || (hist && d < lo) || d > hi || d < c0) continue;
    const pts = Math.max(DAY_MIN, Math.min(DAY_MAX, Math.round(+v) || 0));
    st.push(env.DB.prepare('INSERT INTO days(uid,day,pts) VALUES(?,?,?) ON CONFLICT(uid,day) DO UPDATE SET pts=excluded.pts').bind(u.id, d, pts));
  }
  st.push(env.DB.prepare('UPDATE users SET hist=1 WHERE id=?').bind(u.id));
  st.push(env.DB.prepare(TOT).bind(u.id));
  if (b.tg) { const id = await tgUser(b.tg, env); if (id) st.push(env.DB.prepare('UPDATE users SET tgid=? WHERE id=?').bind(String(id), u.id)) }
  await env.DB.batch(st);
  await refCheck(env, u);
  if (newPh) await admPush(env, u, a => ({ title: tx(a, 'phn', { n: u.name || u.code }), body: '', tag: 'ph', url: '/?ph=adm' }));
  const me = await env.DB.prepare('SELECT code,total,phv,phok FROM users WHERE id=?').bind(u.id).first();
  const adm = isAdm(env, me);
  const fbr = (await env.DB.prepare('SELECT COALESCE(MAX(rts),0) m FROM fb WHERE uid=?').bind(u.id).first()).m;
  const fbn = adm ? (await env.DB.prepare('SELECT COUNT(*) c FROM fb WHERE done=0').first()).c : 0;
  const phn = adm ? (await env.DB.prepare('SELECT COUNT(*) c FROM users WHERE phv>0 AND COALESCE(phok,0)<>phv').first()).c : 0;
  const phs = !me.phv ? 'no' : me.phok === me.phv ? 'ok' : 'wait';
  return J({ fbr, fbn, phn, phs, code: me.code, all: me.total, week: await weekScore(env, u.id), req: await pendingIn(env, u.id), ph: me.phv, inv: await invStats(env, u.id), adm: adm ? 1 : 0 });
}

async function top(url, env, u) {
  const all = url.searchParams.get('w') === 'all', w = weekRange();
  let list, mine;
  if (all) {
    list = (await env.DB.prepare('SELECT pid,name,rank,tier,gender,ava,phv,phok,mc,total s FROM users WHERE pub=1 AND hid=0 AND del IS NULL AND total>0 ORDER BY total DESC,created ASC LIMIT 100').all()).results;
    mine = u.total;
  } else {
    list = (await env.DB.prepare(WKS() + 'SELECT u.pid,u.name,u.rank,u.tier,u.gender,u.ava,u.phv,u.phok,u.mc,ws.s FROM ws JOIN users u ON u.id=ws.uid WHERE u.pub=1 AND u.hid=0 AND u.del IS NULL AND ws.s>0 ORDER BY ws.s DESC,u.created ASC LIMIT 100').bind(w[0], w[1]).all()).results;
    mine = await weekScore(env, u.id, w);
  }
  const higher = all
    ? await env.DB.prepare('SELECT COUNT(*) c, MIN(total) m FROM users WHERE pub=1 AND hid=0 AND del IS NULL AND id<>? AND total>0 AND (total>? OR (total=? AND created<?))').bind(u.id, mine, mine, u.created).first()
    : await env.DB.prepare(WKS() + 'SELECT COUNT(*) c, MIN(ws.s) m FROM ws JOIN users u ON u.id=ws.uid WHERE u.pub=1 AND u.hid=0 AND u.del IS NULL AND ws.uid<>?3 AND ws.s>0 AND (ws.s>?4 OR (ws.s=?4 AND u.created<?5))').bind(w[0], w[1], u.id, mine, u.created).first();
  const place = higher.c + 1;
  const me = { s: mine, place, up: higher.c ? higher.m - mine + 1 : 0, top: 0, pub: u.pub, mc: u.mc || 0 };
  if (place > 100 && list.length >= 100) me.top = list[99].s - mine + 1;
  const ids = list.map(x => ({ p: x.pid, n: x.name, r: x.rank, t: x.tier || 0, g: x.gender, a: x.ava, ph: phOk(x), mc: x.mc || 0, s: x.s }));
  return J({ list: ids, me, mypid: u.pid, week: w, req: await pendingIn(env, u.id) });
}

async function friends(env, u) {
  const w = weekRange();
  const reqs = (await env.DB.prepare('SELECT u.pid,u.name,u.rank,u.tier,u.gender,u.ava,u.phv,u.phok FROM friends f JOIN users u ON u.id=f.a WHERE f.b=? AND f.st=0 AND u.del IS NULL ORDER BY f.ts DESC LIMIT 50').bind(u.id).all()).results.map(pub);
  const sent = (await env.DB.prepare('SELECT u.pid,u.name,u.rank,u.tier,u.gender,u.ava,u.phv,u.phok FROM friends f JOIN users u ON u.id=f.b WHERE f.a=? AND f.st=0 AND u.del IS NULL ORDER BY f.ts DESC LIMIT 50').bind(u.id).all()).results.map(pub);
  const fl = (await env.DB.prepare(WKS('AND uid IN (SELECT b FROM friends WHERE a=?3 AND st=1 UNION SELECT a FROM friends WHERE b=?3 AND st=1 UNION SELECT ?3)') + `SELECT u.id,u.pid,u.name,u.rank,u.tier,u.gender,u.ava,u.phv,u.phok,u.streak,u.total,u.mc,u.ml,u.l_nd,u.tz,u.xp,
     COALESCE(ws.s,0) s
     FROM users u LEFT JOIN ws ON ws.uid=u.id WHERE u.del IS NULL AND u.id IN (SELECT b FROM friends WHERE a=?3 AND st=1 UNION SELECT a FROM friends WHERE b=?3 AND st=1 UNION SELECT ?3)`).bind(w[0], w[1], u.id).all()).results
    .map(x => ({ ...pub(x), s: x.s, all: x.total, st: x.streak, ml: x.ml || '', me: x.id === u.id ? 1 : 0, nd: x.id !== u.id && ndWho(x).includes(u.pid) ? 1 : 0 }))
    .sort((a, b) => b.s - a.s || b.all - a.all);
  return J({ code: u.code, reqs, sent, list: fl, week: w, inv: await invStats(env, u.id) });
}

async function freq(req, env, u) {
  const b = await req.json().catch(() => ({}));
  let c = String(b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (c.startsWith('DRJ')) c = c.slice(3);
  // from the public ranking a request can be sent by pid, only to someone who is public
  const t = b.p ? await env.DB.prepare('SELECT * FROM users WHERE pid=? AND pub=1 AND del IS NULL').bind(String(b.p)).first()
    : c.length === 4 ? await env.DB.prepare('SELECT * FROM users WHERE code=? AND del IS NULL').bind('DRJ-' + c).first() : null;
  if (!t) return E('notfound', 404);
  if (t.id === u.id) return E('self');
  if (await env.DB.prepare('SELECT 1 FROM blocks WHERE a=? AND b=?').bind(t.id, u.id).first()) return E('blocked', 403);
  const ex = await env.DB.prepare('SELECT * FROM friends WHERE (a=? AND b=?) OR (a=? AND b=?)').bind(u.id, t.id, t.id, u.id).first();
  if (ex && ex.st === 1) return E('already');
  if (ex && ex.a === u.id) return E('sent');
  if (ex && ex.a === t.id) { // they already asked me: accept
    await env.DB.prepare('UPDATE friends SET st=1,ts=? WHERE a=? AND b=?').bind(now(), t.id, u.id).run();
    if (t.n_on && t.n_fr) await notify(env, t, { title: tx(t, 'fok', { n: u.name || 'DARAJA' }), body: tx(t, 'foks'), tag: 'fr', url: '/?tab=top&seg=fr' });
    return J({ ok: 1, accepted: 1, n: t.name });
  }
  const out = (await env.DB.prepare('SELECT COUNT(*) c FROM friends WHERE a=? AND st=0').bind(u.id).first()).c;
  if (out >= 30) return E('limit', 429);
  // to one and the same person: at most 3 requests in 30 days (cancel + resend counts)
  const pr = (await env.DB.prepare('SELECT COUNT(*) c FROM freqlog WHERE a=? AND b=? AND ts>?').bind(u.id, t.id, now() - 30 * 864e5).first()).c;
  if (pr >= 3) return E('pairlim', 429);
  await env.DB.batch([
    env.DB.prepare('INSERT INTO friends(a,b,st,ts) VALUES(?,?,0,?)').bind(u.id, t.id, now()),
    env.DB.prepare('INSERT INTO freqlog(a,b,ts) VALUES(?,?,?)').bind(u.id, t.id, now()),
    env.DB.prepare('DELETE FROM freqlog WHERE ts<?').bind(now() - 31 * 864e5),
  ]);
  if (t.n_on && t.n_fr) await notify(env, t, { title: tx(t, 'fr', { n: u.name || 'DARAJA' }), body: tx(t, 'frs'), tag: 'fr', url: '/?tab=top&seg=fr' });
  return J({ ok: 1, n: t.name });
}

// public profile card: anyone in the ranking (pub=1), a friend, or yourself
async function pubProfile(url, env, u) {
  const x = await env.DB.prepare('SELECT * FROM users WHERE pid=? AND del IS NULL').bind(String(url.searchParams.get('p') || '')).first();
  if (!x) return E('nf', 404);
  const f = x.id === u.id ? null : await env.DB.prepare('SELECT * FROM friends WHERE (a=? AND b=?) OR (a=? AND b=?)').bind(u.id, x.id, x.id, u.id).first();
  const fr = x.id === u.id ? 9 : !f ? 0 : f.st === 1 ? 1 : f.a === u.id ? 2 : 3;
  if (!x.pub && fr !== 1 && fr !== 9) return E('nf', 404);
  const ld = dk(now(), x.tz), st = x.tday === ld || x.tday === addD(ld, -1) ? x.streak : 0;
  const nd = fr === 1 && ndWho(x).includes(u.pid) ? 1 : 0;
  const bl = fr !== 9 && await env.DB.prepare('SELECT 1 FROM blocks WHERE a=? AND b=?').bind(u.id, x.id).first() ? 1 : 0;
  return J({ ...pub(x), ml: x.ml || '', all: x.total, st, s: await weekScore(env, x.id), fr, nd, bl });
}

async function fans(req, env, u) {
  const b = await req.json().catch(() => ({}));
  const o = await env.DB.prepare('SELECT * FROM users WHERE pid=?').bind(String(b.p || '')).first();
  if (!o) return E('notfound', 404);
  if (b.act === 'ok') {
    const r = await env.DB.prepare('UPDATE friends SET st=1,ts=? WHERE a=? AND b=? AND st=0').bind(now(), o.id, u.id).run();
    if (r.meta.changes && o.n_on && o.n_fr) await notify(env, o, { title: tx(o, 'fok', { n: u.name || 'DARAJA' }), body: tx(o, 'foks'), tag: 'fr', url: '/?tab=top&seg=fr' });
  } else if (b.act === 'no') await env.DB.prepare('DELETE FROM friends WHERE a=? AND b=? AND st=0').bind(o.id, u.id).run();
  else if (b.act === 'cancel') await env.DB.prepare('DELETE FROM friends WHERE a=? AND b=? AND st=0').bind(u.id, o.id).run();
  else if (b.act === 'del') await env.DB.prepare('DELETE FROM friends WHERE st=1 AND ((a=? AND b=?) OR (a=? AND b=?))').bind(u.id, o.id, o.id, u.id).run();
  else if (b.act === 'block') { // they can never send me a request again; they are not told
    if (o.id === u.id) return E('self');
    await env.DB.batch([
      env.DB.prepare('DELETE FROM friends WHERE (a=? AND b=?) OR (a=? AND b=?)').bind(u.id, o.id, o.id, u.id),
      env.DB.prepare('INSERT OR IGNORE INTO blocks(a,b,ts) VALUES(?,?,?)').bind(u.id, o.id, now()),
    ]);
  } else if (b.act === 'unblock') await env.DB.prepare('DELETE FROM blocks WHERE a=? AND b=?').bind(u.id, o.id).run();
  else return E('bad');
  return J({ ok: 1, req: await pendingIn(env, u.id) });
}

// who has already nudged this person today: l_nd = 'YYYY-MM-DD|pid,pid'
const ndWho = (x, d = dk(now(), x.tz)) => (x.l_nd || '').startsWith(d + '|') ? x.l_nd.slice(11).split(',').filter(Boolean) : [];
const hm = s => typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s) ? s : '';
async function nudge(req, env, u) {
  const b = await req.json().catch(() => ({}));
  const f = await env.DB.prepare('SELECT * FROM users WHERE pid=? AND del IS NULL').bind(String(b.p || '')).first();
  if (!f || f.id === u.id) return E('nf', 404);
  const ok = await env.DB.prepare('SELECT 1 FROM friends WHERE st=1 AND ((a=? AND b=?) OR (a=? AND b=?))').bind(u.id, f.id, f.id, u.id).first();
  if (!ok) return E('nf', 404);
  // one reminder per friend per day, and a friend gets at most 3 a day from everyone (by the friend's local date)
  const fd = dk(now(), f.tz), who = ndWho(f, fd);
  if (who.includes(u.pid)) return J({ ok: 1, dup: 1 });
  const cnt = (f.l_ndc || '').startsWith(fd + ':') ? +f.l_ndc.split(':')[1] : 0;
  if (cnt >= 3) return J({ ok: 1, cap: 1 });
  await env.DB.prepare('UPDATE users SET l_nd=?,l_ndc=? WHERE id=?').bind(fd + '|' + who.concat(u.pid).join(','), fd + ':' + (cnt + 1), f.id).run();
  const sent = f.n_on && f.n_fr !== 0 ? await notify(env, f, { title: tx(f, 'nd', { n: u.name || u.code }), body: tx(f, 'nds'), tag: 'nd', url: '/' }) : false;
  return J({ ok: 1, sent: sent ? 1 : 0 });
}

async function prefs(req, env, u) {
  const b = await req.json().catch(() => ({}));
  const st = [];
  if (b.sub && typeof b.sub.endpoint === 'string' && /^https:\/\//.test(b.sub.endpoint) && b.sub.keys && b.sub.keys.p256dh && b.sub.keys.auth) {
    st.push(env.DB.prepare('INSERT INTO subs(ep,uid,p256dh,auth,ts) VALUES(?,?,?,?,?) ON CONFLICT(ep) DO UPDATE SET uid=excluded.uid,p256dh=excluded.p256dh,auth=excluded.auth,ts=excluded.ts')
      .bind(b.sub.endpoint.slice(0, 1000), u.id, String(b.sub.keys.p256dh).slice(0, 200), String(b.sub.keys.auth).slice(0, 100), now()));
  }
  if (b.unsub) st.push(env.DB.prepare('DELETE FROM subs WHERE ep=? AND uid=?').bind(String(b.unsub), u.id));
  const n = b.n || {};
  st.push(env.DB.prepare('UPDATE users SET n_on=?,n_fr=?,n_rem=?,n_morn=?,n_wk=?,n_pt=?,n_ptr=?,n_cal=?,n_eve=? WHERE id=?').bind(n.on ? 1 : 0, n.fr === 0 ? 0 : 1, hm(n.rem), hm(n.morn), n.wk === 0 ? 0 : 1, n.pt === 0 ? 0 : 1, n.ptr === 0 ? 0 : 1, n.cal === 0 ? 0 : 1, n.eve === 0 ? 0 : 1, u.id));
  await env.DB.batch(st);
  if (b.test) {
    const fu = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(u.id).first();
    return J({ ok: 1, sent: await notify(env, fu, { title: 'DARAJA', body: tx(fu, 'test'), tag: 'test', url: '/' }) });
  }
  return J({ ok: 1 });
}

async function photo(pid, env) {
  const r = await env.DB.prepare('SELECT p.img FROM photos p JOIN users u ON u.id=p.uid WHERE u.pid=? AND u.phv>0 AND u.phok=u.phv').bind(pid).first();
  if (!r) return new Response('', { status: 404, headers: { 'access-control-allow-origin': '*' } });
  const b = ub64(r.img.split(',')[1].replace(/\+/g, '-').replace(/\//g, '_'));
  return new Response(b, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=604800, immutable', 'access-control-allow-origin': '*' } });
}

// ---------- cron: reminders every 5 minutes ----------
const mins = s => { const [h, m] = s.split(':'); return +h * 60 + +m };
async function cron(env, at = now()) {
  { const d = new Date(at); if (d.getUTCHours() === 2 && d.getUTCMinutes() < 5) await sweepEmpty(env, at).catch(() => 0); await purgeDel(env, at).catch(() => 0) }
  const us = (await env.DB.prepare('SELECT * FROM users WHERE n_on=1 AND del IS NULL').all()).results;
  const w = weekRange(at);
  for (const u of us) {
    const loc = new Date(at + u.tz * 60000), ld = loc.toISOString().slice(0, 10), m = loc.getUTCHours() * 60 + loc.getUTCMinutes();
    const due = s => s && m >= mins(s) && m < mins(s) + 20;
    const left = u.tday === ld ? Math.max(0, u.tneed - u.tdone) : u.tneed;
    const st = u.tday === addD(ld, -1) || u.tday === ld ? u.streak : 0;
    if (due(u.n_rem) && u.l_rem !== ld) {
      await env.DB.prepare('UPDATE users SET l_rem=? WHERE id=?').bind(ld, u.id).run();
      if (left > 0 && u.tneed > 0) await notify(env, u, { title: tx(u, 'rem', { n: left }), body: st > 0 ? tx(u, 'rems', { s: st }) : tx(u, 'rems0'), tag: 'rem', url: '/' });
    }
    // second, firmer reminder in the last hour of the day, only to keep a streak alive
    if (u.n_rem && m >= 23 * 60 && m < 23 * 60 + 20 && u.l_rem2 !== ld && mins(u.n_rem) < 23 * 60 && left > 0 && u.tneed > 0 && st > 0) {
      await env.DB.prepare('UPDATE users SET l_rem2=? WHERE id=?').bind(ld, u.id).run();
      await notify(env, u, { title: tx(u, 'rem2'), body: tx(u, 'rem2s', { s: st, n: left }), tag: 'rem', url: '/' });
    }
    await ptCron(env, u, ld, m, loc);
    // Islamic calendar: the evening before a special day (texts come ready from the phone, for this person only)
    if (u.n_cal !== 0 && u.cev && due('18:00') && u.l_cev !== ld) {
      let a = []; try { a = JSON.parse(u.cev).filter(x => x[0] === ld) } catch (e) { }
      if (a.length) {
        await env.DB.prepare('UPDATE users SET l_cev=? WHERE id=?').bind(ld, u.id).run();
        await notify(env, u, { title: '🌙 ' + a.map(x => x[1]).join(' · '), body: a[0][2] || '', tag: 'cal', url: '/?cal=1' });
      }
    }
    // Friday morning: Jumu'a reminder (men) / Friday sunnahs (everyone)
    if (loc.getUTCDay() === 5 && due('09:30') && u.l_fri !== ld) {
      await env.DB.prepare('UPDATE users SET l_fri=? WHERE id=?').bind(ld, u.id).run();
      await notify(env, u, { title: tx(u, 'fri'), body: tx(u, u.gender === 'f' ? 'fris' : 'frim'), tag: 'fri', url: '/' });
    }
    if (due(u.n_morn) && u.l_morn !== ld) {
      await env.DB.prepare('UPDATE users SET l_morn=? WHERE id=?').bind(ld, u.id).run();
      await notify(env, u, { title: tx(u, 'morn'), body: tx(u, 'morns', { n: u.tneed || 3 }), tag: 'morn', url: '/' });
    }
    if (u.n_wk && loc.getUTCDay() === 0 && due('20:00') && u.l_wk !== ld) {
      await env.DB.prepare('UPDATE users SET l_wk=? WHERE id=?').bind(ld, u.id).run();
      const s = await weekScore(env, u.id, w);
      if (s > 0) {
        const c = (await env.DB.prepare(WKS() + 'SELECT COUNT(*) c FROM ws JOIN users x ON x.id=ws.uid WHERE x.pub=1 AND x.hid=0 AND x.del IS NULL AND ws.uid<>?3 AND ws.s>?4').bind(w[0], w[1], u.id, s).first()).c;
        await notify(env, u, { title: tx(u, 'wk', { p: c + 1 }), body: tx(u, 'wks', { s }), tag: 'wk', url: '/?tab=top' });
      }
    }
  }
}

const clip = (x, n) => String(x || '').replace(/[\u0000-\u001f\u007f]/g, '').slice(0, n);
// prayer times: the phone sends ready times for 7 days ('YYYY-MM-DD|mask:fajr,sunrise,dhuhr,asr,maghrib,isha;...', minutes, local)
const PK = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'], PI = { fajr: 0, dhuhr: 2, asr: 3, maghrib: 4, isha: 5 };
const PN = { fajr: ['Sübh', 'Фаджр', 'Fajr'], dhuhr: ['Zöhr', 'Зухр', 'Dhuhr'], asr: ['Əsr', 'Аср', 'Asr'], maghrib: ['Məğrib', 'Магриб', 'Maghrib'], isha: ['İşa', 'Иша', 'Isha'], jum: ['Cümə', 'Джума', 'Jumu’a'] };
async function ptCron(env, u, ld, m, loc) {
  if (!u.ptt) return;
  const [d0, rest] = u.ptt.split('|'), idx = Math.round((Date.parse(ld) - Date.parse(d0)) / 864e5), days = (rest || '').split(';');
  if (!(idx >= 0 && idx < days.length) || !days[idx]) return;
  const [mk, ts] = days[idx].split(':'), mask = +mk || 0, T = (ts || '').split(',').map(Number);
  if (T.length < 6 || T.some(isNaN)) return;
  let sent = (u.l_pt || '').startsWith(ld + '|') ? u.l_pt.slice(11).split(',').filter(Boolean) : [];
  const done = (u.pdn || '').startsWith(ld + '|') ? +u.pdn.slice(11) || 0 : 0, n0 = sent.length;
  const li = { az: 0, ru: 1, en: 2 }[u.lang] ?? 0, fri = loc.getUTCDay() === 5 && u.gender !== 'f';
  // Friday: the last hour before Maghrib, when duas are answered (Abu Dawud 1048) — for everyone, men and women
  if (loc.getUTCDay() === 5 && T[4] - 60 > T[3] && m >= T[4] - 60 && m < T[4] - 45 && !sent.includes('fd')) {
    sent.push('fd');
    await notify(env, u, { title: tx(u, 'fdua'), body: tx(u, 'fduas'), tag: 'fdua', url: '/', ttl: 2700 });
  }
  // evening adhkar: 30 min after Asr, while at least 20 min remain before Maghrib; not if already read today
  if (u.n_eve !== 0 && !(done & 32) && T[4] - T[3] >= 50 && m >= T[3] + 30 && m < T[3] + 45 && !sent.includes('ev')) {
    sent.push('ev');
    await notify(env, u, { title: tx(u, 'eve'), body: tx(u, 'eves'), tag: 'eve', url: '/?zk=e', ttl: 3600 });
  }
  if (u.n_pt === 0 && u.n_ptr === 0) { if (sent.length !== n0) await env.DB.prepare('UPDATE users SET l_pt=? WHERE id=?').bind(ld + '|' + sent.join(','), u.id).run(); return }
  for (let i = 0; i < 5; i++) {
    const k = PK[i], bit = 1 << i, at = T[PI[k]];
    if (!(mask & bit)) continue;
    const nm = (fri && k === 'dhuhr' ? PN.jum : PN[k])[li];
    const hhmm = String(Math.floor(at / 60) % 24).padStart(2, '0') + ':' + String(at % 60).padStart(2, '0');
    if (u.n_pt !== 0 && m >= at && m < at + 15 && !sent.includes(k) && !(done & bit)) {
      sent.push(k);
      await notify(env, u, { title: tx(u, 'ptn', { p: nm, t: hhmm }), body: tx(u, 'ptns'), tag: 'pt', url: '/', tick: k, d: ld, act: tx(u, 'ptk'), ttl: 900 });
    }
    // gentle reminder 30 min before the time runs out, only if it is not marked (Isha: none, the late streak reminder covers the night)
    const end = k === 'fajr' ? T[1] : k === 'isha' ? null : T[PI[PK[i + 1]]];
    if (end && u.n_ptr !== 0 && end - at > 45 && m >= end - 30 && m < end - 15 && !sent.includes('r' + k) && !(done & bit)) {
      sent.push('r' + k);
      await notify(env, u, { title: tx(u, 'ptr', { p: nm }), body: tx(u, 'ptrs', { m: end - m }), tag: 'pt', url: '/', tick: k, d: ld, act: tx(u, 'ptk'), ttl: 600 });
    }
  }
  if (sent.length !== n0) await env.DB.prepare('UPDATE users SET l_pt=? WHERE id=?').bind(ld + '|' + sent.join(','), u.id).run();
}

// ---------- backup & recovery code ----------
const rcNorm = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
async function backupPut(req, env, u) {
  const b = await req.json().catch(() => ({}));
  if (typeof b.data !== 'string' || b.data.length > 900000 || b.data[0] !== '{') return E('bad');
  const t = now();
  await env.DB.prepare('INSERT INTO backups(uid,data,ts) VALUES(?,?,?) ON CONFLICT(uid) DO UPDATE SET data=excluded.data,ts=excluded.ts').bind(u.id, b.data, t).run();
  return J({ ok: 1, ts: t });
}
async function backupGet(env, u) {
  const r = await env.DB.prepare('SELECT data,ts FROM backups WHERE uid=?').bind(u.id).first();
  return J(r ? { data: r.data, ts: r.ts } : { data: null });
}
async function rcode(env, u) {
  let c = '';
  for (const x of rnd(16)) c += CODE_ABC[x % CODE_ABC.length];
  c = c.match(/.{4}/g).join('-');
  await env.DB.prepare('UPDATE users SET rc=? WHERE id=?').bind(await sha('rc:' + rcNorm(c)), u.id).run();
  return J({ rc: c });
}
// A device that restores / signs into another account leaves its own account unreachable.
// Fold it into the account it moved to: points (max per day), bonuses, friends, invites,
// push subscriptions and feedback move over, then the empty shell is deleted. Nothing is lost.
async function absorb(env, oldId, newId) {
  if (!oldId || oldId === newId) return;
  const o = await env.DB.prepare('SELECT id,gsub,gmail,tgid,n_on FROM users WHERE id=?').bind(oldId).first();
  const n = await env.DB.prepare('SELECT id,gsub FROM users WHERE id=?').bind(newId).first();
  if (!o || !n) return;
  if (o.gsub && n.gsub && o.gsub !== n.gsub) return; // two different Google identities: keep both
  const P = (q, ...a) => env.DB.prepare(q).bind(...a);
  await env.DB.batch([
    P('INSERT INTO days(uid,day,pts) SELECT ?,day,pts FROM days WHERE uid=? AND 1 ON CONFLICT(uid,day) DO UPDATE SET pts=MAX(days.pts,excluded.pts)', newId, oldId),
    P('DELETE FROM days WHERE uid=?', oldId),
    P('UPDATE bonus SET uid=? WHERE uid=?', newId, oldId),
    P('INSERT OR IGNORE INTO friends(a,b,st,ts) SELECT CASE WHEN a=?1 THEN ?2 ELSE a END, CASE WHEN b=?1 THEN ?2 ELSE b END, st, ts FROM friends WHERE (a=?1 OR b=?1) AND a<>?2 AND b<>?2', oldId, newId),
    P('DELETE FROM friends WHERE a=? OR b=?', oldId, oldId),
    P('DELETE FROM freqlog WHERE a=? OR b=?', oldId, oldId),
    P('INSERT OR IGNORE INTO blocks(a,b,ts) SELECT ?,b,ts FROM blocks WHERE a=? AND b<>?', newId, oldId, newId),
    P('DELETE FROM blocks WHERE a=? OR b=?', oldId, oldId),
    P('UPDATE OR IGNORE refs SET b=? WHERE b=? AND a<>?', newId, oldId, newId),
    P('UPDATE refs SET a=? WHERE a=? AND b<>?', newId, oldId, newId),
    P('DELETE FROM refs WHERE a=? OR b=? OR (a=? AND b=?)', oldId, oldId, newId, newId),
    P('UPDATE subs SET uid=? WHERE uid=?', newId, oldId),
    P('UPDATE fb SET uid=? WHERE uid=?', newId, oldId),
    P('INSERT OR IGNORE INTO photos(uid,img) SELECT ?,img FROM photos WHERE uid=?', newId, oldId),
    P('DELETE FROM photos WHERE uid=?', oldId),
    P('DELETE FROM backups WHERE uid=?', oldId),
    P('DELETE FROM users WHERE id=?', oldId),
    P('UPDATE users SET gsub=COALESCE(gsub,?),gmail=COALESCE(gmail,?),tgid=COALESCE(tgid,?),n_on=MAX(n_on,?) WHERE id=?', o.gsub, o.gmail, o.tgid, o.n_on || 0, newId),
    P(TOT, newId),
  ]);
}
// Daily: remove only accounts that hold nothing at all (no points, no friends, no login method) and were idle 30+ days.
async function sweepEmpty(env, at) {
  const lim = at - 30 * 864e5;
  const adm = admCodes(env), ids = (await env.DB.prepare(`SELECT id,code FROM users u WHERE created<?1 AND COALESCE(seen,0)<?1 AND gsub IS NULL AND rc IS NULL AND COALESCE(total,0)<=0
    AND NOT EXISTS(SELECT 1 FROM days d WHERE d.uid=u.id AND d.pts<>0) AND NOT EXISTS(SELECT 1 FROM bonus x WHERE x.uid=u.id)
    AND NOT EXISTS(SELECT 1 FROM friends f WHERE f.a=u.id OR f.b=u.id) AND NOT EXISTS(SELECT 1 FROM refs r WHERE r.a=u.id)
    AND NOT EXISTS(SELECT 1 FROM fb WHERE fb.uid=u.id) LIMIT 200`).bind(lim).all()).results.filter(r => !adm.includes(r.code)).map(r => r.id);
  for (const id of ids) await env.DB.batch(['days', 'subs', 'photos', 'backups'].map(tb => env.DB.prepare(`DELETE FROM ${tb} WHERE uid=?`).bind(id))
    .concat(env.DB.prepare('DELETE FROM refs WHERE b=?').bind(id), env.DB.prepare('DELETE FROM users WHERE id=?').bind(id)));
  return ids.length;
}
async function restore(req, env) {
  const b = await req.json().catch(() => ({}));
  const n = rcNorm(b.rc);
  if (n.length !== 16) return E('rc', 404);
  const u = await env.DB.prepare('SELECT id,code FROM users WHERE rc=?').bind(await sha('rc:' + n)).first();
  if (!u) return E('rc', 404);
  const key = b64u(rnd(32));
  await env.DB.prepare('UPDATE users SET kh=?,seen=?,del=NULL WHERE id=?').bind(await sha(key), now(), u.id).run();
  const me = await auth(req, env).catch(() => null);
  if (me && me.id !== u.id) await absorb(env, me.id, u.id);
  const r = await env.DB.prepare('SELECT data,ts FROM backups WHERE uid=?').bind(u.id).first();
  return J({ id: u.id, key, code: u.code, data: r ? r.data : null, ts: r ? r.ts : 0 });
}

// ---------- account deletion: frozen 30 days (restorable), then erased ----------
const DEL_DAYS = 30;
async function delAcc(req, env, u) {
  const b = await req.json().catch(() => ({}));
  if (b.ok !== 1) return E('bad');
  await env.DB.prepare('UPDATE users SET del=?,pub=0 WHERE id=?').bind(now(), u.id).run();
  return J({ ok: 1, until: now() + DEL_DAYS * 864e5 });
}
async function undel(env, u) {
  await env.DB.prepare('UPDATE users SET del=NULL,seen=? WHERE id=?').bind(now(), u.id).run();
  const r = await env.DB.prepare('SELECT data,ts FROM backups WHERE uid=?').bind(u.id).first();
  return J({ id: u.id, code: u.code, data: r ? r.data : null, ts: r ? r.ts : 0 });
}
async function purgeDel(env, at) {
  const ids = (await env.DB.prepare('SELECT id FROM users WHERE del IS NOT NULL AND del<? LIMIT 100').bind(at - DEL_DAYS * 864e5).all()).results.map(r => r.id);
  for (const id of ids) await env.DB.batch(['days', 'bonus', 'subs', 'photos', 'backups', 'fb'].map(tb => env.DB.prepare(`DELETE FROM ${tb} WHERE uid=?`).bind(id)).concat(
    env.DB.prepare('DELETE FROM friends WHERE a=?1 OR b=?1').bind(id), env.DB.prepare('DELETE FROM freqlog WHERE a=?1 OR b=?1').bind(id),
    env.DB.prepare('DELETE FROM blocks WHERE a=?1 OR b=?1').bind(id), env.DB.prepare('DELETE FROM refs WHERE a=?1 OR b=?1').bind(id),
    env.DB.prepare('DELETE FROM users WHERE id=?').bind(id)));
  return ids.length;
}

// ---------- admin: unusual points (the admin decides; nothing is automatic) ----------
async function susp(req, env) {
  if (req.method === 'POST') {
    const b = await req.json().catch(() => ({}));
    await env.DB.prepare('UPDATE users SET hid=? WHERE pid=?').bind(b.hid ? 1 : 0, String(b.p || '').slice(0, 40)).run();
    return J({ ok: 1 });
  }
  const t = now(), w = weekRange(t), d7 = dk(t - 7 * 864e5, 240);
  const rows = (await env.DB.prepare(WKS() + `SELECT u.pid,u.code,u.name,u.total,u.hid,u.created,u.seen,u.pub,COALESCE(ws.s,0) wk,
     (SELECT MAX(pts) FROM days WHERE uid=u.id) dmax, (SELECT COUNT(*) FROM days WHERE uid=u.id AND pts>=250) d250, (SELECT COUNT(*) FROM days WHERE uid=u.id AND pts>0) nd,
     (SELECT COUNT(*) FROM refs WHERE a=u.id) inv, (SELECT COUNT(*) FROM refs WHERE a=u.id AND ts>=?3) inv7, (SELECT COALESCE(SUM(pts),0) FROM bonus WHERE uid=u.id) bon
     FROM users u LEFT JOIN ws ON ws.uid=u.id WHERE u.del IS NULL AND (u.total>0 OR u.hid=1)`).bind(w[0], w[1], t - 7 * 864e5).all()).results;
  const list = rows.map(r => {
    const age = Math.max(1, Math.ceil((t - r.created) / 864e5)), why = [];
    if (r.dmax >= 350) why.push('max'); else if (r.dmax >= 250) why.push('hi');
    if (r.d250 >= 3) why.push('often');
    if (r.inv7 >= 5) why.push('inv');
    if (r.total / age >= 200 && age <= 14) why.push('fast');
    const sc = (r.dmax >= 350 ? 3 : r.dmax >= 250 ? 1 : 0) + Math.min(5, r.d250) + (r.inv7 >= 5 ? 2 : 0) + (why.includes('fast') ? 2 : 0) + (r.hid ? 10 : 0);
    return { p: r.pid, c: r.code, n: r.name, all: r.total, wk: r.wk, mx: r.dmax || 0, h: r.d250, nd: r.nd, inv: r.inv, inv7: r.inv7, bon: r.bon, age, hid: r.hid ? 1 : 0, pub: r.pub, why, sc };
  }).sort((a, b) => b.sc - a.sc || b.all - a.all).slice(0, 60);
  return J({ list, n: rows.length });
}

// ---------- Sign in with Google (OIDC implicit, form_post to /glogin) ----------
const GCID = '639491197891-nd7bkrckqkfebs234h3f17vfi7nf62p9.apps.googleusercontent.com';
const APP = 'https://daraja-app.github.io/';
const redir = u => new Response(null, { status: 303, headers: { location: u, 'cache-control': 'no-store' } });
async function gVerify(tok, nonce) {
  const [h, p, sig] = String(tok || '').split('.');
  if (!sig) return null;
  const hd = JSON.parse(new TextDecoder().decode(ub64(h))), pl = JSON.parse(new TextDecoder().decode(ub64(p)));
  if (hd.alg !== 'RS256') return null;
  const ks = await (await fetch('https://www.googleapis.com/oauth2/v3/certs', { cf: { cacheTtl: 3600 } })).json();
  const jwk = (ks.keys || []).find(k => k.kid === hd.kid);
  if (!jwk) return null;
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, ub64(sig), enc.encode(h + '.' + p))) return null;
  if (pl.aud !== GCID || !['accounts.google.com', 'https://accounts.google.com'].includes(pl.iss)) return null;
  if (!(pl.exp * 1000 > now() - 60000) || !pl.sub || pl.nonce !== nonce) return null;
  return pl;
}
async function glogin(req, env) {
  let f = new URL(req.url).searchParams;
  if (req.method === 'POST') f = new URLSearchParams(await req.text());
  const st = String(f.get('state') || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64);
  if (!f.get('id_token') || !st) return redir(APP + '#gerr=' + (f.get('error') === 'access_denied' ? 'cancel' : '1'));
  const pl = await gVerify(f.get('id_token'), st).catch(() => null);
  if (!pl) return redir(APP + '#gerr=1');
  const t = b64u(rnd(24));
  await env.DB.prepare('DELETE FROM gtk WHERE ts<?').bind(now() - 864e5).run();
  await env.DB.prepare('INSERT INTO gtk(t,sub,email,name,ts) VALUES(?,?,?,?,?)').bind(await sha('gt:' + t), String(pl.sub), clean(pl.email, 120), clean(pl.name, 40), now()).run();
  return redir(APP + '#g=' + t + '&s=' + st);
}
async function gclaim(req, env) {
  const b = await req.json().catch(() => ({}));
  const th = await sha('gt:' + String(b.t || ''));
  const g = await env.DB.prepare('SELECT * FROM gtk WHERE t=? AND ts>?').bind(th, now() - 864e5).first();
  if (!g) return E('gt', 404);
  const me = await auth(req, env);
  const own = await env.DB.prepare('SELECT id,code,name FROM users WHERE gsub=?').bind(g.sub).first();
  const done = () => env.DB.prepare('DELETE FROM gtk WHERE t=?').bind(th).run();
  if (own && me && own.id === me.id) { await done(); return J({ linked: 1, email: g.email }) }
  if (own) {
    if (me && !b.take) return J({ other: 1, name: own.name });
    const key = b64u(rnd(32));
    if (me && me.id !== own.id) await absorb(env, me.id, own.id);
    await env.DB.prepare('UPDATE users SET kh=?,seen=?,gmail=?,del=NULL WHERE id=?').bind(await sha(key), now(), g.email, own.id).run();
    const r = await env.DB.prepare('SELECT data,ts FROM backups WHERE uid=?').bind(own.id).first();
    await done();
    return J({ id: own.id, key, code: own.code, data: r ? r.data : null, ts: r ? r.ts : 0, email: g.email });
  }
  if (!me) return J({ none: 1, email: g.email });
  await env.DB.prepare('UPDATE users SET gsub=?,gmail=? WHERE id=?').bind(g.sub, g.email, me.id).run();
  await done();
  return J({ linked: 1, email: g.email });
}

// ---------- photo moderation ----------
async function admPush(env, u, mk) {
  const codes = admCodes(env);
  if (!codes.length) return;
  const adm = (await env.DB.prepare(`SELECT * FROM users WHERE code IN (${codes.map(() => '?').join(',')}) AND n_on=1`).bind(...codes).all()).results;
  for (const a of adm) if (a.id !== u.id) await notify(env, a, mk(a)).catch(() => 0);
}
async function phRep(req, env, u) {
  const b = await req.json().catch(() => ({}));
  const t = await env.DB.prepare('SELECT id,phv,phok,phrep,name,code FROM users WHERE pid=?').bind(String(b.p || '').slice(0, 40)).first();
  if (!t || !t.phv || t.id === u.id) return J({ ok: 1 });
  // one person: at most 5 reports a day, and a repeat report on the same photo is ignored
  const d = dk(now(), u.tz), [ld, ln, lp] = String(u.l_rep || '').split(':');
  const n = ld === d ? +ln || 0 : 0;
  if (n >= 5 || (ld === d && (lp || '').split(',').includes(t.id.slice(0, 8)))) return J({ ok: 1 });
  await env.DB.prepare('UPDATE users SET l_rep=? WHERE id=?').bind(d + ':' + (n + 1) + ':' + (ld === d && lp ? lp + ',' : '') + t.id.slice(0, 8), u.id).run();
  // a report hides the photo again until an admin re-checks it
  await env.DB.prepare('UPDATE users SET phok=0,phrep=COALESCE(phrep,0)+1 WHERE id=?').bind(t.id).run();
  await admPush(env, u, a => ({ title: tx(a, 'phr', { n: t.name || t.code }), body: '', tag: 'ph', url: '/?ph=adm' }));
  return J({ ok: 1 });
}
async function phAdm(req, env) {
  if (req.method === 'POST') {
    const b = await req.json().catch(() => ({}));
    const t = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(String(b.id || '')).first();
    if (!t) return E('nf', 404);
    if (b.ok) await env.DB.prepare('UPDATE users SET phok=phv,phrep=0 WHERE id=?').bind(t.id).run();
    else {
      await env.DB.batch([env.DB.prepare('DELETE FROM photos WHERE uid=?').bind(t.id), env.DB.prepare('UPDATE users SET phv=0,phok=0,phrep=0 WHERE id=?').bind(t.id)]);
      if (t.n_on) await notify(env, t, { title: tx(t, 'phx'), body: tx(t, 'phxs'), tag: 'ph', url: '/?tab=profile' }).catch(() => 0);
    }
    return J({ ok: 1 });
  }
  const r = (await env.DB.prepare('SELECT u.id,u.name,u.code,u.gender,u.phrep,p.img FROM users u JOIN photos p ON p.uid=u.id WHERE u.phv>0 AND COALESCE(u.phok,0)<>u.phv ORDER BY u.phrep DESC LIMIT 30').all()).results;
  return J({ list: r });
}

// ---------- feedback ----------
const admCodes = env => String(env.ADMINS || '').split(',').map(x => x.trim()).filter(Boolean);
async function fbPost(req, env, u) {
  const b = await req.json().catch(() => ({}));
  const txt = String(b.txt || '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, 2000);
  if (txt.length < 2) return E('short');
  const n = (await env.DB.prepare('SELECT COUNT(*) c FROM fb WHERE uid=? AND ts>?').bind(u.id, now() - 864e5).first()).c;
  if (n >= 10) return E('limit', 429);
  await env.DB.prepare('INSERT INTO fb(uid,txt,meta,ts) VALUES(?,?,?,?)').bind(u.id, txt, clean(b.meta, 200), now()).run();
  const codes = admCodes(env);
  if (codes.length) {
    const adm = (await env.DB.prepare(`SELECT * FROM users WHERE code IN (${codes.map(() => '?').join(',')}) AND n_on=1`).bind(...codes).all()).results;
    for (const a of adm) if (a.id !== u.id) await notify(env, a, { title: tx(a, 'fbn', { n: u.name || u.code }), body: txt.slice(0, 120), tag: 'fb', url: '/?fb=adm' });
  }
  return J({ ok: 1 });
}
async function fbMine(env, u) {
  const r = (await env.DB.prepare('SELECT id,txt,ts,reply,rts FROM fb WHERE uid=? ORDER BY id DESC LIMIT 30').bind(u.id).all()).results;
  return J({ list: r });
}
async function fbAdm(req, env) {
  if (req.method === 'POST') {
    const b = await req.json().catch(() => ({}));
    const id = parseInt(b.id) || 0, rep = String(b.reply || '').trim().slice(0, 2000);
    const f = await env.DB.prepare('SELECT uid FROM fb WHERE id=?').bind(id).first();
    if (!f) return E('nf', 404);
    if (b.done !== undefined) await env.DB.prepare('UPDATE fb SET done=? WHERE id=?').bind(b.done ? 1 : 0, id).run();
    if (rep) {
      await env.DB.prepare('UPDATE fb SET reply=?,rts=?,done=1 WHERE id=?').bind(rep, now(), id).run();
      const to = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(f.uid).first();
      if (to && to.n_on) await notify(env, to, { title: tx(to, 'fbr'), body: rep.slice(0, 120), tag: 'fbr', url: '/?fb=1' });
    }
    return J({ ok: 1 });
  }
  const r = (await env.DB.prepare('SELECT f.id,f.txt,f.meta,f.ts,f.reply,f.rts,f.done,u.name,u.code,u.rank,u.tier,u.lang,u.src,u.streak FROM fb f LEFT JOIN users u ON u.id=f.uid ORDER BY f.done ASC, f.id DESC LIMIT 150').all()).results;
  return J({ list: r });
}

const isAdm = (env, u) => String(env.ADMINS || '').split(',').map(x => x.trim()).filter(Boolean).includes(u.code);
async function stats(env) {
  const D = env.DB, t = now(), td = dk(t, 240), from = addD(td, -29);
  const one = async (q, ...a) => (await D.prepare(q).bind(...a).first()).c;
  const act = d => one('SELECT COUNT(DISTINCT uid) c FROM days WHERE pts>0 AND day>=? AND day<=?', d, td);
  const first = (await D.prepare('SELECT MIN(created) m FROM users').first()).m || t;
  const dau = (await D.prepare('SELECT day,COUNT(DISTINCT uid) c FROM days WHERE pts>0 AND day>=? AND day<=? GROUP BY day').bind(from, td).all()).results;
  const map = Object.fromEntries(dau.map(r => [r.day, r.c])), f0 = dk(first, 240), series = [];
  for (let i = 29; i >= 0; i--) { const d = addD(td, -i); if (d >= f0) series.push([d, map[d] || 0]) }
  const avg = n => { const s = series.slice(-n); return s.length ? Math.round(s.reduce((a, x) => a + x[1], 0) / s.length * 10) / 10 : 0 };
  const src = (await D.prepare("SELECT COALESCE(src,'?') k,COUNT(*) c FROM users GROUP BY k").all()).results;
  return J({
    today: td, total: await one('SELECT COUNT(*) c FROM users'),
    new1: await one('SELECT COUNT(*) c FROM users WHERE created>=?', t - 864e5), new7: await one('SELECT COUNT(*) c FROM users WHERE created>=?', t - 7 * 864e5),
    open1: await one('SELECT COUNT(*) c FROM users WHERE seen>=?', t - 864e5), open7: await one('SELECT COUNT(*) c FROM users WHERE seen>=?', t - 7 * 864e5),
    a1: await act(td), a3: await act(addD(td, -2)), a7: await act(addD(td, -6)), a30: await act(from),
    avg7: avg(7), avg30: avg(30), series, src: Object.fromEntries(src.map(r => [r.k, r.c])),
    push: await one('SELECT COUNT(DISTINCT uid) c FROM subs'), inv: await one('SELECT COUNT(*) c FROM refs'), invAct: await one('SELECT COUNT(*) c FROM refs WHERE act=1'),
    fr: await one('SELECT COUNT(*) c FROM friends WHERE st=1'),
  });
}

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });
    const url = new URL(req.url), p = url.pathname;
    try {
      if (p === '/' ) return J({ app: 'DARAJA', ok: 1 });
      if (p === '/vapid') return J({ key: env.VAPID_JWK ? (await vapid(env)).pub : null });
      if (p.startsWith('/ph/')) return photo(p.slice(4), env);
      if (p === '/reg' && req.method === 'POST') return reg(req, env);
      if (p === '/restore' && req.method === 'POST') return restore(req, env);
      if (p === '/glogin') return glogin(req, env);
      if (p === '/gclaim' && req.method === 'POST') return gclaim(req, env);
      const u = await auth(req, env);
      if (!u) return E('auth', 401);
      if (p === '/undel' && req.method === 'POST') return undel(env, u);
      if (u.del) return E('del', 410);
      if (p === '/delacc' && req.method === 'POST') return delAcc(req, env, u);
      if (p === '/susp') return isAdm(env, u) ? susp(req, env) : E('nf', 404);
      if (p === '/sync' && req.method === 'POST') return sync(req, env, u);
      if (p === '/top') return top(url, env, u);
      if (p === '/friends') return friends(env, u);
      if (p === '/pub') return pubProfile(url, env, u);
      if (p === '/freq' && req.method === 'POST') return freq(req, env, u);
      if (p === '/fans' && req.method === 'POST') return fans(req, env, u);
      if (p === '/blocks') return J({ list: (await env.DB.prepare('SELECT u.pid,u.name,u.rank,u.tier,u.gender,u.ava,u.phv,u.phok,u.mc FROM blocks k JOIN users u ON u.id=k.b WHERE k.a=? ORDER BY k.ts DESC LIMIT 200').bind(u.id).all()).results.map(pub) });
      if (p === '/backup') return req.method === 'POST' ? backupPut(req, env, u) : backupGet(env, u);
      if (p === '/rcode' && req.method === 'POST') return rcode(env, u);
      if (p === '/fb') return req.method === 'POST' ? fbPost(req, env, u) : fbMine(env, u);
      if (p === '/phrep' && req.method === 'POST') return phRep(req, env, u);
      if (p === '/phadm') return isAdm(env, u) ? phAdm(req, env) : E('nf', 404);
      if (p === '/fbadm') return isAdm(env, u) ? fbAdm(req, env) : E('nf', 404);
      if (p === '/stats') return isAdm(env, u) ? stats(env) : E('nf', 404);
      if (p === '/prefs' && req.method === 'POST') return prefs(req, env, u);
      if (p === '/nudge' && req.method === 'POST') return nudge(req, env, u);
      return E('nf', 404);
    } catch (e) { return J({ error: 'server', m: String(e && e.message || e) }, 500) }
  },
  async scheduled(ev, env, ctx) { ctx.waitUntil(cron(env, ev.scheduledTime)) },
};
export { cron, weekRange, purgeDel };
