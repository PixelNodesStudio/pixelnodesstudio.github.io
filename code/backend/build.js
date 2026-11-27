'use strict';
/*
 * Builds the live website into dist/ (the same URL layout the local server uses):
 *   code/*            -> dist/          (without code/backend/)
 *   docs/images       -> dist/images
 *   docs/fonts        -> dist/fonts
 *   docs/video        -> dist/video
 *   CNAME             -> dist/CNAME
 * and switches the contact form to e-mail mode (CONTACT_ENDPOINT = '') because GitHub Pages
 * cannot run server code. Used by .github/workflows/deploy.yml; locally: npm run build.
 * Docs: md-files/md-back/deploy-notes.md
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const DIST = path.join(ROOT, 'dist');
const LIVE_CONTACT_ENDPOINT = process.env.LIVE_CONTACT_ENDPOINT || '';

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

const skipHidden = (src) => !path.basename(src).startsWith('.');
fs.cpSync(path.join(ROOT, 'code'), DIST, {
  recursive: true,
  filter: (src) => skipHidden(src) && !src.startsWith(path.join(ROOT, 'code', 'backend'))
});
for (const dir of ['images', 'fonts', 'video']) {
  fs.cpSync(path.join(ROOT, 'docs', dir), path.join(DIST, dir), { recursive: true, filter: skipHidden });
}
fs.copyFileSync(path.join(ROOT, 'CNAME'), path.join(DIST, 'CNAME'));
fs.writeFileSync(path.join(DIST, '.nojekyll'), '');

// Live contact form mode
const cfgPath = path.join(DIST, 'js', 'config.js');
const cfg = fs.readFileSync(cfgPath, 'utf8');
const liveCfg = cfg.replace(/CONTACT_ENDPOINT:\s*'[^']*'/, `CONTACT_ENDPOINT: '${LIVE_CONTACT_ENDPOINT.replace(/'/g, '')}'`);
if (liveCfg === cfg && LIVE_CONTACT_ENDPOINT !== '/api/contact') throw new Error('config.js: CONTACT_ENDPOINT not found');
fs.writeFileSync(cfgPath, liveCfg);

// Small report
let files = 0, bytes = 0;
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p); else { files++; bytes += fs.statSync(p).size; }
  }
})(DIST);
console.log(`Built dist/: ${files} files, ${(bytes / 1048576).toFixed(1)} MB. Contact form: ${LIVE_CONTACT_ENDPOINT ? LIVE_CONTACT_ENDPOINT : 'e-mail app (mailto)'}.`);
