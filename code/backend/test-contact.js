'use strict';
/*
 * Quick self-test for the contact logic (no server, no e-mail).
 * Run with: npm test
 */
const assert = require('assert');
const { handleContact, createRateLimiter } = require('./contact-handler.js');
const { validate, escapeHtml } = require('../js/contact-validation.js');

const good = { name: 'Test Person', email: 'test@example.com', subject: 'Hello there', message: 'This is a test message.' };
let sent = [];
const ctx = () => ({ ip: '1.2.3.4', limiter: createRateLimiter({ max: 5, windowMs: 60000 }), send: async (m) => sent.push(m) });

(async () => {
  // validation rules
  assert.ok(validate(good).ok, 'valid input passes');
  assert.ok(validate({ ...good, name: ' a ' }).errors.name, 'name too short');
  assert.ok(validate({ ...good, email: 'nope' }).errors.email, 'bad email');
  assert.ok(validate({ ...good, subject: 'Hi\r\nBcc: x@y.z' }).errors.subject, 'line break in subject blocked');
  assert.ok(validate({ ...good, message: 'x'.repeat(3001) }).errors.message, 'message too long');
  assert.ok(validate({ ...good, name: '' }, 'az').errors.name.includes('mütləq'), 'AZ messages');
  assert.strictEqual(escapeHtml('<b>"x"&</b>'), '&lt;b&gt;&quot;x&quot;&amp;&lt;/b&gt;');

  // handler
  let c = ctx();
  let r = await handleContact(good, c);
  assert.strictEqual(r.status, 200); assert.strictEqual(sent.length, 1, 'valid message delivered');
  assert.strictEqual(sent[0].name, 'Test Person');

  r = await handleContact({ ...good, website: 'http://spam' }, c);
  assert.strictEqual(r.status, 200); assert.strictEqual(sent.length, 1, 'honeypot: OK answer but nothing sent');

  r = await handleContact({ ...good, email: 'bad' }, c);
  assert.strictEqual(r.status, 400); assert.ok(r.json.errors.email);

  r = await handleContact([], c);
  assert.strictEqual(r.status, 400, 'array body rejected');

  c = ctx();
  for (let i = 0; i < 5; i++) await handleContact(good, c);
  r = await handleContact(good, c);
  assert.strictEqual(r.status, 429, '6th request in the window is rate limited');

  c = ctx(); c.send = async () => { throw new Error('smtp down: secret details'); };
  const origErr = console.error; console.error = () => {};
  r = await handleContact(good, c);
  console.error = origErr;
  assert.strictEqual(r.status, 500); assert.ok(!JSON.stringify(r.json).includes('secret'), 'no internal details leak');

  console.log('contact tests: all passed');
})().catch((e) => { console.error('contact tests FAILED:', e.message); process.exit(1); });
