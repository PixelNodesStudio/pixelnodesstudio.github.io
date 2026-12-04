'use strict';
/*
 * PixelNodes local development server.
 * - Serves the site with the same URLs the live site uses:
 *     /images/* -> docs/images   /fonts/* -> docs/fonts   /video/* -> docs/video
 *     everything else -> code/
 * - Never serves code/backend/ or hidden files (.env, .git ...).
 * - POST /api/contact -> contact-handler.js (dry-run by default, no real e-mail).
 * - Listens on 127.0.0.1 only by default; HOST=0.0.0.0 shares it on the local network (team preview).
 * Docs: md-files/md-back/dev-server.md, md-files/md-back/contact-form.md
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { handleContact, createRateLimiter } = require('./contact-handler.js');
const { escapeHtml } = require('../js/contact-validation.js');

const ROOT = path.resolve(__dirname, '..', '..');
const CODE_DIR = path.join(ROOT, 'code');
const MOUNTS = [
  { prefix: '/images/', dir: path.join(ROOT, 'docs', 'images') },
  { prefix: '/fonts/', dir: path.join(ROOT, 'docs', 'fonts') },
  { prefix: '/video/', dir: path.join(ROOT, 'docs', 'video') }
];
const BLOCKED_PREFIXES = ['/backend/', '/backend'];
const MAX_BODY_BYTES = 16 * 1024;
const LOG_DIR = path.join(ROOT, 'local-data');
const LOG_FILE = path.join(LOG_DIR, 'messages.log');

loadEnv(path.join(ROOT, '.env'));
const PORT = Number(process.env.PORT) || 3000;
// 127.0.0.1 = only this computer (default, START-LOCAL.bat).
// HOST=0.0.0.0 = also other computers on the same network (START-LOCAL-TEAM.bat).
const HOST = process.env.HOST === '0.0.0.0' ? '0.0.0.0' : '127.0.0.1';
const MODE = (process.env.CONTACT_MODE || 'dry-run').toLowerCase();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
  '.webmanifest': 'application/manifest+json'
};

/* ---------- tiny .env reader (no dependency) ---------- */
function loadEnv(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    let v = m[2];
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    if (process.env[m[1]] === undefined) process.env[m[1]] = v;
  }
}

/* ---------- message delivery ---------- */
function makeSender() {
  if (MODE === 'smtp') {
    const need = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'CONTACT_TO'];
    const missing = need.filter((k) => !process.env[k]);
    if (missing.length) {
      console.warn(`[contact] CONTACT_MODE=smtp but missing ${missing.join(', ')} in .env -> using dry-run.`);
    } else {
      let nodemailer;
      try {
        nodemailer = require('nodemailer');
      } catch (e) {
        console.warn('[contact] nodemailer is not installed -> using dry-run. Run START-LOCAL.bat again.');
      }
      if (nodemailer) {
        const transport = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT),
          secure: Number(process.env.SMTP_PORT) === 465,
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        });
        console.log('[contact] SMTP mode: real e-mails WILL be sent to CONTACT_TO.');
        return async (m) => {
          await transport.sendMail({
            from: process.env.CONTACT_FROM || process.env.SMTP_USER,
            to: process.env.CONTACT_TO,
            replyTo: m.email,
            subject: `[PixelNodes Contact] ${m.subject}`,
            text: `Name: ${m.name}\nEmail: ${m.email}\nSubject: ${m.subject}\n\n${m.message}`,
            html:
              `<p><b>Name:</b> ${escapeHtml(m.name)}<br><b>Email:</b> ${escapeHtml(m.email)}<br>` +
              `<b>Subject:</b> ${escapeHtml(m.subject)}</p><p>${escapeHtml(m.message).replace(/\n/g, '<br>')}</p>`
          });
        };
      }
    }
  }
  console.log('[contact] dry-run mode: messages go to local-data/messages.log, no e-mail is sent.');
  return async (m) => {
    fs.mkdirSync(LOG_DIR, { recursive: true });
    const entry = { at: new Date().toISOString(), ...m };
    fs.appendFileSync(LOG_FILE, JSON.stringify(entry) + '\n', 'utf8');
    console.log(`[contact] (dry-run) new message saved: "${m.subject}"`);
  };
}

const send = makeSender();
const limiter = createRateLimiter();

/* ---------- static files ---------- */
function resolveFile(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch (e) {
    return null;
  }
  if (decoded.includes('\0')) return null;
  // Hidden files/folders (.env, .git, ...) and the backend are never served.
  if (decoded.split('/').some((seg) => seg.startsWith('.'))) return null;
  if (BLOCKED_PREFIXES.some((p) => decoded === p || decoded.startsWith(p.endsWith('/') ? p : p + '/'))) return null;

  let baseDir = CODE_DIR;
  let rel = decoded;
  for (const m of MOUNTS) {
    if (decoded.startsWith(m.prefix)) {
      baseDir = m.dir;
      rel = decoded.slice(m.prefix.length - 1);
      break;
    }
  }
  const full = path.resolve(baseDir, '.' + rel);
  if (full !== baseDir && !full.startsWith(baseDir + path.sep)) return null;
  return full;
}

function serveStatic(req, res, pathname) {
  let file = resolveFile(pathname);
  if (!file) return notFound(res);

  fs.stat(file, (err, stat) => {
    if (!err && stat.isDirectory()) {
      if (!pathname.endsWith('/')) {
        res.writeHead(301, { Location: pathname + '/' });
        return res.end();
      }
      file = path.join(file, 'index.html');
      return fs.stat(file, (e2, s2) => (e2 ? notFound(res) : sendFile(req, res, file, s2)));
    }
    if (err) return notFound(res);
    sendFile(req, res, file, stat);
  });
}

function sendFile(req, res, file, stat) {
  const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
  const headers = {
    'Content-Type': type,
    'Cache-Control': 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    'Accept-Ranges': 'bytes'
  };
  const range = req.headers.range;
  if (range) {
    // Byte ranges are needed for video playback (Safari requires them).
    const m = /^bytes=(\d*)-(\d*)$/.exec(range);
    let start = m && m[1] ? parseInt(m[1], 10) : 0;
    let end = m && m[2] ? parseInt(m[2], 10) : stat.size - 1;
    if (m && !m[1] && m[2]) {
      start = Math.max(0, stat.size - parseInt(m[2], 10));
      end = stat.size - 1;
    }
    if (!m || start > end || end >= stat.size) {
      res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` });
      return res.end();
    }
    res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Content-Length': end - start + 1 });
    if (req.method === 'HEAD') return res.end();
    return fs.createReadStream(file, { start, end }).pipe(res);
  }
  res.writeHead(200, { ...headers, 'Content-Length': stat.size });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file).pipe(res);
}

function notFound(res) {
  const page = path.join(CODE_DIR, '404.html');
  fs.readFile(page, (err, data) => {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(err ? '<h1>404 Not Found</h1>' : data);
  });
}

/* ---------- API ---------- */
function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}

function handleApiContact(req, res) {
  if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'Method not allowed.' });
  const ctype = req.headers['content-type'] || '';
  if (!ctype.includes('application/json')) return json(res, 415, { ok: false, error: 'Send JSON.' });

  let size = 0;
  const chunks = [];
  let aborted = false;
  req.on('data', (c) => {
    size += c.length;
    if (size > MAX_BODY_BYTES && !aborted) {
      aborted = true;
      json(res, 413, { ok: false, error: 'Message is too large.' });
      req.destroy();
      return;
    }
    chunks.push(c);
  });
  req.on('end', async () => {
    if (aborted) return;
    let body;
    try {
      body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    } catch (e) {
      return json(res, 400, { ok: false, errors: { form: 'Invalid JSON.' } });
    }
    const ip = req.socket.remoteAddress || 'unknown';
    const result = await handleContact(body, { ip, limiter, send });
    json(res, result.status, result.json);
  });
}

/* ---------- server ---------- */
const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = new URL(req.url, `http://${req.headers.host || 'localhost'}`).pathname;
  } catch (e) {
    return notFound(res);
  }
  if (pathname === '/api/contact') return handleApiContact(req, res);
  if (pathname.startsWith('/api/')) return json(res, 404, { ok: false, error: 'Not found.' });
  if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { ok: false, error: 'Method not allowed.' });
  serveStatic(req, res, pathname);
});

function openBrowser() {
  if (process.env.OPEN_BROWSER !== '1') return;
  const url = `http://localhost:${PORT}`;
  const { exec } = require('child_process');
  const cmd = process.platform === 'win32' ? `start "" "${url}"` : process.platform === 'darwin' ? `open "${url}"` : `xdg-open "${url}"`;
  exec(cmd, () => {});
}

server.listen(PORT, HOST, () => {
  console.log('');
  console.log(`  PixelNodes local site is running: http://localhost:${PORT}`);
  if (HOST === '0.0.0.0') {
    const lan = [];
    Object.values(os.networkInterfaces()).forEach((list) => (list || []).forEach((a) => {
      if (a.family === 'IPv4' && !a.internal) lan.push(a.address);
    }));
    console.log('');
    console.log('  Komanda ucun (eyni sebekede, Ethernet/Wi-Fi) bu linkler:');
    lan.forEach((ip) => console.log(`    http://${ip}:${PORT}`));
    if (!lan.length) console.log('    (sebeke adresi tapilmadi)');
  }
  console.log('  Sayt lokalda isleyir. Dayandirmaq ucun bu pencereni bagla.');
  console.log('');
  openBrowser();
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use (the site is probably already running in another window).`);
    console.error('Sayt artiq basqa pencerede acigdir. Brauzeri onun ucun aciram.');
    openBrowser();
    setTimeout(() => process.exit(1), 1500);
    return;
  } else {
    console.error(err);
  }
  process.exit(1);
});
