/*
 * Site settings that change between local and live.
 * CONTACT_ENDPOINT: where the contact form sends messages.
 *   Local: '/api/contact' (handled by code/backend/dev-server.js).
 *   Live:  will point to the chosen form service (see md-files/md-back/deploy-notes.md).
 */
window.PN_CONFIG = {
  CONTACT_ENDPOINT: '/api/contact',
  CONTACT_EMAIL: 'pixelnodesofficial@gmail.com'
};
