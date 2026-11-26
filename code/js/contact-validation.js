/*
 * Contact form validation rules, shared by the browser (code/js/main.js)
 * and the local server (code/backend/contact-handler.js).
 * Keep this file dependency-free so it works in both places.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ContactValidation = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var LIMITS = {
    name: { min: 2, max: 80 },
    email: { min: 3, max: 254 },
    subject: { min: 3, max: 120 },
    message: { min: 10, max: 3000 }
  };

  // Pragmatic e-mail check: one @, no spaces, a dot in the domain part.
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  // Single-line fields must not contain line breaks (header injection).
  var LINE_BREAK_RE = /[\r\n]/;

  var MESSAGES = {
    en: {
      required: 'This field is required.',
      tooShort: 'Please enter at least {n} characters.',
      tooLong: 'Please keep it under {n} characters.',
      email: 'Please enter a valid email address.',
      lineBreak: 'Line breaks are not allowed here.'
    },
    az: {
      required: 'Bu sahə mütləqdir.',
      tooShort: 'Ən azı {n} simvol yazın.',
      tooLong: 'Ən çox {n} simvol yazın.',
      email: 'Düzgün e-poçt ünvanı yazın.',
      lineBreak: 'Bu sahədə yeni sətir olmamalıdır.'
    }
  };

  function clean(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  function msg(lang, key, n) {
    var table = MESSAGES[lang] || MESSAGES.en;
    return table[key].replace('{n}', n);
  }

  /**
   * @param {{name?:string,email?:string,subject?:string,message?:string}} input
   * @param {string} [lang] 'en' | 'az'
   * @returns {{ok:boolean, values:object, errors:object}}
   */
  function validate(input, lang) {
    input = input || {};
    var values = {
      name: clean(input.name),
      email: clean(input.email),
      subject: clean(input.subject),
      message: clean(input.message)
    };
    var errors = {};

    Object.keys(LIMITS).forEach(function (field) {
      var v = values[field];
      var lim = LIMITS[field];
      if (!v) {
        errors[field] = msg(lang, 'required');
      } else if (field !== 'message' && LINE_BREAK_RE.test(v)) {
        errors[field] = msg(lang, 'lineBreak');
      } else if (v.length < lim.min) {
        errors[field] = msg(lang, 'tooShort', lim.min);
      } else if (v.length > lim.max) {
        errors[field] = msg(lang, 'tooLong', lim.max);
      } else if (field === 'email' && !EMAIL_RE.test(v)) {
        errors[field] = msg(lang, 'email');
      }
    });

    return { ok: Object.keys(errors).length === 0, values: values, errors: errors };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  return { LIMITS: LIMITS, validate: validate, escapeHtml: escapeHtml };
});
