'use strict';
/*
 * Contact form logic as a pure-ish function, so it can be reused later
 * in a serverless function (see md-files/md-back/contact-form.md).
 *
 * handleContact(body, ctx) -> Promise<{ status:number, json:object }>
 *   body : parsed JSON from the browser
 *   ctx  : { ip, limiter, send }  (send(message) delivers or logs the message)
 */
const { validate } = require('../js/contact-validation.js');

const RATE_LIMIT = { max: 5, windowMs: 60 * 60 * 1000 }; // 5 requests / hour / IP

function createRateLimiter(opts = RATE_LIMIT) {
  const hits = new Map(); // ip -> array of timestamps
  return {
    check(ip, now = Date.now()) {
      const since = now - opts.windowMs;
      const list = (hits.get(ip) || []).filter((t) => t > since);
      if (list.length >= opts.max) {
        hits.set(ip, list);
        return false;
      }
      list.push(now);
      hits.set(ip, list);
      return true;
    },
    reset() {
      hits.clear();
    }
  };
}

async function handleContact(body, ctx) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { status: 400, json: { ok: false, errors: { form: 'Invalid request.' } } };
  }

  if (!ctx.limiter.check(ctx.ip || 'unknown')) {
    return { status: 429, json: { ok: false, error: 'Too many messages. Please try again later.' } };
  }

  // Honeypot: real people never fill the hidden "website" field.
  // Answer as if it worked so bots learn nothing; do not send anything.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return { status: 200, json: { ok: true } };
  }

  const lang = body.lang === 'az' ? 'az' : 'en';
  const result = validate(body, lang);
  if (!result.ok) {
    return { status: 400, json: { ok: false, errors: result.errors } };
  }

  try {
    await ctx.send(result.values);
    return { status: 200, json: { ok: true } };
  } catch (err) {
    // Never leak internal details to the browser.
    console.error('[contact] delivery failed:', err && err.message ? err.message : err);
    return { status: 500, json: { ok: false, error: 'Something went wrong. Please try again later.' } };
  }
}

module.exports = { handleContact, createRateLimiter, RATE_LIMIT };
