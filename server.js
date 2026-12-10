// سيرفر ربط بث تيك توك بلعبة «خمّن الصورة»
// اللعبة تتصل بـ  wss://عنوان-السيرفر/?user=اسم_الحساب
// والسيرفر يقرأ تعليقات البث ويرسلها للعبة.
import http from 'node:http';
import fs from 'node:fs';
import nodePath from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { TikTokLiveConnection, WebcastEvent, ControlEvent } from 'tiktok-live-connector';

const PORT = process.env.PORT || 8080;
const SIGN_KEY = process.env.EULER_API_KEY || undefined; // اختياري
const rooms = new Map(); // user -> {conn, clients:Set, state, retry}

const send = (ws, o) => { if (ws.readyState === 1) ws.send(JSON.stringify(o)) };
const status = (room, state, msg) => {
  room.state = { state, msg };
  for (const c of room.clients) send(c, { event: 'status', data: room.state });
};

function picOf(u) {
  if (!u) return '';
  if (typeof u.profilePictureUrl === 'string') return u.profilePictureUrl;
  for (const k of ['avatarThumb', 'avatarMedium', 'avatarLarge']) { const a = u[k]; if (a && Array.isArray(a.urlList) && a.urlList.length) return a.urlList[0] } // الإصدار 2.5: صيغة v3
  const p = u.profilePicture;
  if (p && Array.isArray(p.urls) && p.urls.length) return p.urls[p.urls.length - 1];
  if (p && Array.isArray(p.url) && p.url.length) return p.url[0];
  return '';
}

function openRoom(user) {
  const room = { user, clients: new Set(), conn: null, state: null, retry: null, closed: false };
  rooms.set(user, room);
  connect(room);
  return room;
}

function connect(room) {
  if (room.closed) return;
  status(room, 'wait', 'جارٍ الاتصال ببث @' + room.user + '…');
  const conn = new TikTokLiveConnection(room.user, { signApiKey: SIGN_KEY, enableExtendedGiftInfo: false });
  room.conn = conn;

  const current = () => room.conn === conn && !room.closed;
  conn.on(WebcastEvent.CHAT, d => {
    if (!current()) return;
    const u = d.user || {};
    // الإصدار 2.5 من المكتبة يرسل نص التعليق في content واسم الحساب في displayId (الصيغ القديمة: comment و uniqueId)
    const text = String(d.content || d.comment || '').trim();
    if (!text) return;
    room.chats = (room.chats || 0) + 1;
    const id = u.displayId || u.uniqueId || '';
    const msg = { event: 'chat', data: {
      comment: text,
      user: { uniqueId: id, nickname: u.nickname || id || 'مشاهد', profilePictureUrl: picOf(u) }
    } };
    const s = JSON.stringify(msg);
    for (const c of room.clients) if (c.readyState === 1) c.send(s);
  });
  conn.on(WebcastEvent.STREAM_END, () => { if (!current()) return; status(room, 'offline', 'انتهى البث'); retryLater(room, 30000) });
  conn.on(ControlEvent.DISCONNECTED, () => { if (!current()) return; status(room, 'wait', 'انقطع الاتصال — إعادة المحاولة…'); retryLater(room, 8000) });
  conn.on(ControlEvent.ERROR, () => {});

  conn.connect().then(st => {
    if (!current()) { stop(conn); return } // الغرفة أُغلقت أو بدأ اتصال أحدث أثناء الانتظار
    status(room, 'connected', 'متصل ببث @' + room.user + ' ✔');
    console.log('connected', room.user, st.roomId);
  }).catch(err => {
    if (!current()) return;
    const t = String(err && (err.message || err));
    console.log('connect fail', room.user, t);
    if (/offline|not.*live|isn't online|UserOffline/i.test(t + (err && err.name))) status(room, 'offline', 'الحساب @' + room.user + ' مو في بث الحين — أعيد المحاولة كل ٣٠ ثانية');
    else status(room, 'error', 'تعذّر الاتصال — أعيد المحاولة…');
    retryLater(room, 30000);
  });
}

// disconnect() غير متزامن: نلتقط الرفض حتى لا يسقط السيرفر بخطأ unhandled rejection
function stop(conn) {
  if (!conn) return;
  try { Promise.resolve(conn.disconnect()).catch(() => {}) } catch (_) {}
}

function retryLater(room, ms) {
  clearTimeout(room.retry);
  const old = room.conn; room.conn = null; stop(old);
  if (!room.closed) room.retry = setTimeout(() => connect(room), ms);
}

function closeRoom(room) {
  console.log('room closed', room.user, 'comments:', room.chats || 0);
  room.closed = true; clearTimeout(room.retry);
  const old = room.conn; room.conn = null; stop(old);
  if (rooms.get(room.user) === room) rooms.delete(room.user);
}

// ملفات اللعبة: من GAME_DIR، أو مجلد public بجانب السيرفر، أو مجلد ../game
const HERE = nodePath.dirname(fileURLToPath(import.meta.url));
const GAME_DIR = [process.env.GAME_DIR, nodePath.join(HERE, 'public'), nodePath.join(HERE, '..', 'game')]
  .filter(Boolean).find(d => fs.existsSync(nodePath.join(d, 'index.html')));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
function gameFile(urlPath) {
  if (!GAME_DIR) return null;
  let p; try { p = decodeURIComponent(urlPath) } catch (_) { return null }
  if (p === '/') p = '/index.html';
  if (!/^\/(index\.html|script\.js|style\.css|data\/[a-z0-9_-]+\.js)$/i.test(p)) return null; // قائمة بيضاء فقط
  const f = nodePath.join(GAME_DIR, p);
  return f.startsWith(GAME_DIR + nodePath.sep) && fs.existsSync(f) ? f : null;
}
// صور القسم الثالث: public/images/cartoons و public/images/posters، كل صورة باسم إجابتها
const IMG_DIRS = ['cartoons', 'posters', 'kids', 'devices', 'nature'];
const IMG_TYPES = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif' };
function imageRoute(urlPath) {
  let p; try { p = decodeURIComponent(urlPath) } catch (_) { return null }
  const m = /^\/images\/([a-z]+)\/([^/\\]*)$/.exec(p);
  if (!GAME_DIR || !m || !IMG_DIRS.includes(m[1])) return null;
  const dir = nodePath.join(GAME_DIR, 'images', m[1]);
  if (m[2] === '') { // قائمة الصور الموجودة
    let names = []; try { names = fs.readdirSync(dir).filter(n => IMG_TYPES[nodePath.extname(n).toLowerCase()]) } catch (_) {}
    return { list: names };
  }
  const f = nodePath.join(dir, m[2]);
  if (!IMG_TYPES[nodePath.extname(f).toLowerCase()] || !f.startsWith(dir + nodePath.sep) || !fs.existsSync(f)) return null;
  return { file: f };
}
const server = http.createServer((req, res) => {
  const path = (req.url || '/').split('?')[0];
  const im = imageRoute(path);
  if (im && im.list) {
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-cache' });
    res.end(JSON.stringify(im.list));
    return;
  }
  if (im && im.file) {
    res.writeHead(200, { 'content-type': IMG_TYPES[nodePath.extname(im.file).toLowerCase()], 'cache-control': 'public, max-age=600' });
    fs.createReadStream(im.file).pipe(res);
    return;
  }
  const f = gameFile(path);
  if (f) {
    res.writeHead(200, { 'content-type': TYPES[nodePath.extname(f)], 'cache-control': f.endsWith('.html') ? 'no-cache' : 'public, max-age=3600' });
    fs.createReadStream(f).pipe(res);
    return;
  }
  res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8', 'access-control-allow-origin': '*' });
  res.end('سيرفر ربط البث شغّال ✔  البثوث المتصلة: ' + rooms.size);
});

const wss = new WebSocketServer({ server });
wss.on('connection', (ws, req) => {
  const q = new URL(req.url, 'http://x').searchParams;
  const user = String(q.get('user') || '').trim().replace(/^@/, '').toLowerCase();
  if (!/^[a-z0-9._]{2,30}$/.test(user)) { send(ws, { event: 'status', data: { state: 'error', msg: 'اسم الحساب غير صحيح' } }); ws.close(); return }
  const room = rooms.get(user) || openRoom(user);
  room.clients.add(ws);
  if (room.state) send(ws, { event: 'status', data: room.state });
  ws.isAlive = true; ws.on('pong', () => ws.isAlive = true);
  ws.on('close', () => { room.clients.delete(ws); if (!room.clients.size) closeRoom(room) });
});

// نبض كل ٢٥ ثانية حتى ما ينقطع الاتصال
setInterval(() => { for (const ws of wss.clients) { if (!ws.isAlive) { ws.terminate(); continue } ws.isAlive = false; ws.ping() } }, 25000);

server.listen(PORT, () => console.log('listening on', PORT, GAME_DIR ? '— game: ' + GAME_DIR : '— (no game files found)'));
