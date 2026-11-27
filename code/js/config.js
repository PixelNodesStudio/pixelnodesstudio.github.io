/*
 * Site settings that change between local and live.
 * CONTACT_ENDPOINT: where the contact form sends messages.
 *   Local: '/api/contact' (handled by code/backend/dev-server.js, dry-run by default).
 *   Live:  ''  -> the form opens the visitor's email app (mailto), because GitHub Pages cannot send e-mail.
 *          code/backend/build.js writes '' into the live copy automatically.
 *          When a form service is chosen, put its address here and in build.js (see md-files/md-back/deploy-notes.md).
 */
window.PN_CONFIG = {
  CONTACT_ENDPOINT: '/api/contact',
  CONTACT_EMAIL: 'pixelnodesofficial@gmail.com'
};
