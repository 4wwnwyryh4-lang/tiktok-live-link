// سيرفر ربط بث تيك توك بلعبة «خمّن الصورة»
// اللعبة تتصل بـ  wss://عنوان-السيرفر/?user=اسم_الحساب
// والسيرفر يقرأ تعليقات البث ويرسلها للعبة.
import http from 'node:http';
import fs from 'node:fs';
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

  conn.on(WebcastEvent.CHAT, d => {
    const u = d.user || {};
    const msg = { event: 'chat', data: {
      comment: String(d.comment || ''),
      user: { uniqueId: u.uniqueId || '', nickname: u.nickname || u.uniqueId || 'مشاهد', profilePictureUrl: picOf(u) }
    } };
    const s = JSON.stringify(msg);
    for (const c of room.clients) if (c.readyState === 1) c.send(s);
  });
  conn.on(WebcastEvent.STREAM_END, () => { status(room, 'offline', 'انتهى البث'); retryLater(room, 30000) });
  conn.on(ControlEvent.DISCONNECTED, () => { if (!room.closed) { status(room, 'wait', 'انقطع الاتصال — إعادة المحاولة…'); retryLater(room, 8000) } });
  conn.on(ControlEvent.ERROR, () => {});

  conn.connect().then(st => {
    status(room, 'connected', 'متصل ببث @' + room.user + ' ✔');
    console.log('connected', room.user, st.roomId);
  }).catch(err => {
    const t = String(err && (err.message || err));
    console.log('connect fail', room.user, t);
    if (/offline|not.*live|UserOffline/i.test(t + (err && err.name))) status(room, 'offline', 'الحساب @' + room.user + ' مو في بث الحين — أعيد المحاولة كل ٣٠ ثانية');
    else status(room, 'error', 'تعذّر الاتصال — أعيد المحاولة…');
    retryLater(room, 30000);
  });
}

function retryLater(room, ms) {
  clearTimeout(room.retry);
  try { room.conn && room.conn.disconnect() } catch (_) {}
  if (!room.closed) room.retry = setTimeout(() => connect(room), ms);
}

function closeRoom(room) {
  room.closed = true; clearTimeout(room.retry);
  try { room.conn && room.conn.disconnect() } catch (_) {}
  rooms.delete(room.user);
}

// صفحة اللعبة: ملف index.html في نفس المجلد
const GAME = new URL('./index.html', import.meta.url);
const server = http.createServer((req, res) => {
  const path = (req.url || '/').split('?')[0];
  if ((path === '/' || path === '/index.html') && fs.existsSync(GAME)) {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' });
    fs.createReadStream(GAME).pipe(res);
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

server.listen(PORT, () => console.log('listening on', PORT));
