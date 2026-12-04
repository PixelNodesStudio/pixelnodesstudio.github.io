/*
 * PixelNodes site behaviour (redesign 2026-11). Plain JavaScript, no framework.
 * Sections:
 *   1. helpers + language (EN/AZ)
 *   2. content loading (games.json, team.json, about.json) and rendering
 *   3. header: nav indicator, smooth scroll, scroll-spy, mobile menu, logo
 *   4. Card Kingdom hero video (two parts in a loop)
 *   5. contact form
 * Docs: md-files/md-front/*.md
 */
(function () {
  'use strict';

  var CONFIG = window.PN_CONFIG || { CONTACT_ENDPOINT: '/api/contact', CONTACT_EMAIL: 'pixelnodesofficial@gmail.com' };
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var LANG_KEY = 'pn-lang';

  /* ---------------- 1. helpers + language ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] === null || attrs[k] === undefined || attrs[k] === false) return;
        if (k === 'text') node.textContent = attrs[k];
        else if (k === 'html') node.innerHTML = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }
  function icon(name) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#i-' + name);
    svg.appendChild(use);
    return svg;
  }
  function isSafeUrl(url) {
    return typeof url === 'string' && /^https:\/\//i.test(url.trim());
  }

  function storageGet(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } }
  function storageSet(key, val) { try { window.localStorage.setItem(key, val); } catch (e) { /* private mode */ } }

  var lang = storageGet(LANG_KEY) === 'az' ? 'az' : 'en';
  var content = { games: null, team: null, about: null };
  var onLangChange = [];

  function pick(value) {
    // value can be a string or { en, az }; empty AZ falls back to EN.
    if (value && typeof value === 'object') return value[lang] || value.en || '';
    return value || '';
  }

  /*
   * Brand name protection: "PixelNodes" is always written as one word. In Azerbaijani,
   * CSS text-transform: uppercase turns "i" into "İ" (correct for Azerbaijani words, wrong
   * for the brand). Wrapping the brand in <span lang="en"> keeps it "PIXELNODES" in capitals.
   */
  var BRAND_RE = /PixelNodes/gi;
  function protectBrand(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || /^(SCRIPT|STYLE|TEXTAREA|TITLE)$/.test(p.nodeName) || (p.classList && p.classList.contains('brand'))) return NodeFilter.FILTER_REJECT;
        BRAND_RE.lastIndex = 0;
        return BRAND_RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var frag = document.createDocumentFragment();
      var text = n.nodeValue;
      var last = 0;
      text.replace(BRAND_RE, function (match, offset) {
        if (offset > last) frag.appendChild(document.createTextNode(text.slice(last, offset)));
        frag.appendChild(el('span', { class: 'brand', lang: 'en', text: match }));
        last = offset + match.length;
        return match;
      });
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      n.parentNode.replaceChild(frag, n);
    });
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    $all('[data-en][data-az]').forEach(function (node) {
      var text = node.getAttribute('data-' + lang) || node.getAttribute('data-en');
      if (node.textContent !== text) node.textContent = text;
    });
    $all('[data-en-label][data-az-label]').forEach(function (node) {
      node.setAttribute('aria-label', node.getAttribute('data-' + lang + '-label'));
    });
    $all('[data-lang-code]').forEach(function (node) {
      node.classList.toggle('is-current', node.getAttribute('data-lang-code') === lang);
    });
    // Whole-page translations (legal pages): one block per language, each with its own lang attribute,
    // so capital letters follow the right language rules (English I, Azerbaijani İ).
    var blocks = $all('[data-lang-block]');
    if (blocks.length) {
      var hasLang = blocks.some(function (b) { return b.getAttribute('data-lang-block') === lang; });
      var shown = hasLang ? lang : 'en';
      blocks.forEach(function (b) {
        var on = b.getAttribute('data-lang-block') === shown;
        b.hidden = !on;
        if (on && b.getAttribute('data-title')) document.title = b.getAttribute('data-title');
      });
    }
    onLangChange.forEach(function (fn) { fn(); });
    protectBrand(document.body);
  }

  $all('[data-lang-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      lang = lang === 'en' ? 'az' : 'en';
      storageSet(LANG_KEY, lang);
      applyLanguage();
    });
  });

  var yearNode = $('[data-year]');
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());

  /* ---------------- 2. content ---------------- */
  function loadJson(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return r.json();
    });
  }

  function visibleSorted(list) {
    return (list || [])
      .filter(function (item) { return item && item.visible !== false; })
      .sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
  }

  var gamesGrid = $('[data-games-grid]');
  var featuredBox = $('[data-featured-game]');
  var LEARN = { en: 'Learn more', az: 'Ətraflı' };
  var WISH = { en: 'Wishlist now!', az: 'İstək siyahısına əlavə et' };

  function gameImage(game, cls) {
    var img = el('img', {
      class: cls,
      src: game.image,
      alt: game.title,
      width: game.imageWidth || 600,
      height: game.imageHeight || 300,
      loading: 'lazy',
      decoding: 'async'
    });
    if (game.imageFallback) {
      img.addEventListener('error', function onErr() {
        img.removeEventListener('error', onErr);
        img.src = game.imageFallback;
      });
    }
    return img;
  }

  function gameLink(game) {
    return isSafeUrl(game.url) ? game.url : (isSafeUrl(game.steamUrl) ? game.steamUrl : '');
  }

  function renderFeatured(game) {
    if (!featuredBox) return;
    if (!game) { featuredBox.replaceChildren(); return; }
    var body = [];
    if (game.badge && pick(game.badge)) body.push(el('p', { class: 'badge', text: pick(game.badge) }));
    // Game titles are names: always English letters, so capitals stay CARD KINGDOM (not KİNGDOM) in AZ
    body.push(el('h3', { class: 'featured__title', lang: 'en', text: game.title }));
    body.push(el('p', { class: 'featured__text', text: pick(game.description) }));
    var wish = el('a', { class: 'btn btn--primary btn--sm', href: '#', 'data-wishlist': '', 'aria-disabled': 'true' }, [
      icon('steam'), el('span', { text: WISH[lang] })
    ]);
    body.push(el('div', { class: 'featured__actions' }, [wish]));
    featuredBox.replaceChildren(el('article', { class: 'featured' }, [
      el('div', { class: 'featured__media' }, [gameImage(game, 'featured__img')]),
      el('div', { class: 'featured__body' }, body)
    ]));
  }

  function renderGames() {
    if (!content.games) return;
    var list = visibleSorted(content.games.games).filter(function (g) { return g.featured !== false; });
    renderFeatured(list.filter(function (g) { return g.group === 'featured'; })[0]);
    if (!gamesGrid) return;
    var frag = document.createDocumentFragment();
    list.filter(function (g) { return g.group !== 'featured'; }).forEach(function (game) {
      var link = gameLink(game);
      var more;
      if (link) {
        more = el('a', { class: 'learn-more', href: link, target: '_blank', rel: 'noopener noreferrer' }, [
          el('span', { text: LEARN[lang] }),
          el('span', { class: 'sr-only', text: (lang === 'az' ? ' — ' : ' about ') + game.title }),
          icon('arrow')
        ]);
      } else {
        // No link: show a disabled label instead of a broken link
        more = el('span', { class: 'learn-more is-disabled', 'aria-disabled': 'true', title: lang === 'az' ? 'Link tezliklə' : 'Link coming soon' }, [
          el('span', { text: LEARN[lang] }), icon('arrow')
        ]);
      }
      frag.appendChild(el('li', { class: 'game-card', 'data-platforms': (game.platforms || []).join(' ') }, [
        gameImage(game, 'game-card__img'),
        el('div', { class: 'game-card__body' }, [
          el('h4', { class: 'game-card__title', lang: 'en', text: game.title }),
          el('p', { class: 'game-card__text', text: pick(game.description) })
        ]),
        el('div', { class: 'game-card__footer' }, [more])
      ]));
    });
    gamesGrid.replaceChildren(frag);
  }

  function renderWishlist() {
    if (!content.games) return;
    var ck = (content.games.games || []).filter(function (g) { return g.id === 'card-kingdom'; })[0];
    var url = ck && isSafeUrl(ck.steamUrl) ? ck.steamUrl : '';
    $all('[data-wishlist]').forEach(function (btn) {
      if (url) {
        btn.setAttribute('href', url);
        btn.setAttribute('target', '_blank');
        btn.setAttribute('rel', 'noopener noreferrer');
        btn.removeAttribute('aria-disabled');
        btn.removeAttribute('tabindex');
        btn.removeAttribute('role');
      } else {
        // No Steam link in games.json: keep the button visibly disabled
        btn.setAttribute('aria-disabled', 'true');
        btn.removeAttribute('href');
        btn.setAttribute('role', 'link');
        btn.setAttribute('tabindex', '-1');
      }
    });
  }

  var teamGrid = $('[data-team-grid]');
  var SOCIAL = [
    { key: 'linkedin', label: 'LinkedIn' },
    { key: 'github', label: 'GitHub' },
    { key: 'instagram', label: 'Instagram' },
    { key: 'artstation', label: 'ArtStation' }
  ];
  function renderTeam() {
    if (!teamGrid || !content.team) return;
    var frag = document.createDocumentFragment();
    visibleSorted(content.team.members).forEach(function (m) {
      var name = pick(m.name);
      var links = el('ul', { class: 'icon-row', 'aria-label': name + ' links' });
      SOCIAL.forEach(function (s) {
        var url = m.links && m.links[s.key];
        if (!isSafeUrl(url)) return;
        links.appendChild(el('li', null, [
          el('a', { class: 'icon-btn', href: url, target: '_blank', rel: 'noopener noreferrer', 'aria-label': s.label + ': ' + name }, [icon(s.key)])
        ]));
      });
      frag.appendChild(el('li', { class: 'team-card' }, [
        el('div', { class: 'team-card__photo' }, [
          el('img', { src: m.photo, alt: name, width: 855, height: 779, loading: 'lazy', decoding: 'async' })
        ]),
        el('div', { class: 'team-card__info' }, [
          el('h3', { class: 'team-card__name', text: name }),
          el('p', { class: 'team-card__role', text: pick(m.role) }),
          links.children.length ? links : null
        ])
      ]));
    });
    teamGrid.replaceChildren(frag);
  }

  function renderAbout() {
    if (!content.about) return;
    var data = content.about[lang] || content.about.en;
    if (!data) return;
    $all('[data-about]').forEach(function (node) {
      var key = node.getAttribute('data-about');
      if (typeof data[key] === 'string') {
        node.textContent = data[key];
        node.hidden = data[key] === '';
      }
    });
    var box = $('[data-about-paragraphs]');
    if (box && Array.isArray(data.paragraphs)) {
      box.replaceChildren.apply(box, data.paragraphs.map(function (p) { return el('p', { text: p }); }));
    }
  }

  // Gameplay trailer: a YouTube "facade". Nothing loads from YouTube until the visitor presses play;
  // then the player is embedded from youtube-nocookie.com (privacy-enhanced mode).
  var trailerFrame = $('[data-trailer]');
  function renderTrailer() {
    if (!trailerFrame || !content.games || trailerFrame.getAttribute('data-playing') === 'true') return;
    var ck = (content.games.games || []).filter(function (g) { return g.id === 'card-kingdom'; })[0];
    var id = ck && /^[A-Za-z0-9_-]{11}$/.test(ck.trailerYoutubeId || '') ? ck.trailerYoutubeId : '';
    var btn = $('[data-trailer-play]', trailerFrame);
    var soon = $('[data-trailer-soon]', trailerFrame);
    var note = $('[data-trailer-note]', trailerFrame);
    trailerFrame.setAttribute('data-youtube-id', id);
    if (btn) btn.disabled = !id;
    if (soon) soon.hidden = !!id;
    if (note) note.hidden = !id;
  }
  if (trailerFrame) {
    trailerFrame.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-trailer-play]');
      var id = trailerFrame.getAttribute('data-youtube-id');
      if (!btn || btn.disabled || !id) return;
      var iframe = el('iframe', {
        class: 'trailer__video',
        src: 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1&hl=' + lang,
        title: lang === 'az' ? 'Card Kingdom oyun treyleri' : 'Card Kingdom gameplay trailer',
        allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
        allowfullscreen: '',
        referrerpolicy: 'strict-origin-when-cross-origin'
      });
      trailerFrame.setAttribute('data-playing', 'true');
      trailerFrame.replaceChildren(iframe);
      iframe.focus();
    });
  }

  function renderAll() {
    renderGames();
    renderWishlist();
    renderTeam();
    renderAbout();
    renderTrailer();
    protectBrand(document.body);
  }
  onLangChange.push(renderAll);

  var contentReady = Promise.all([
    gamesGrid || featuredBox || $('[data-wishlist]') ? loadJson('/content/games.json').then(function (d) { content.games = d; }) : null,
    teamGrid ? loadJson('/content/team.json').then(function (d) { content.team = d; }) : null,
    $('[data-about]') ? loadJson('/content/about.json').then(function (d) { content.about = d; }) : null
  ]).then(renderAll).catch(function (err) {
    console.warn('[content] could not load content:', err.message);
    renderAll();
  });

  /* ---------------- 3. header ---------------- */
  var header = $('.site-header');
  var navLinks = $all('.nav-link[data-nav]');
  var indicator = $('.nav-indicator');
  var navMenu = $('#primary-nav');
  var menuToggle = $('.menu-toggle');
  var sections = $all('[data-nav-section]');
  var isHomePage = !!document.getElementById('home');
  var activeKey = null;
  var spyLocked = false;
  var unlockTimer = null;

  function headerHeight() { return header ? header.getBoundingClientRect().height : 0; }

  function positionIndicator() {
    if (!indicator) return;
    var link = navLinks.filter(function (l) { return l.getAttribute('data-nav') === activeKey; })[0];
    if (!link || !link.offsetWidth) { indicator.classList.remove('is-ready'); return; }
    var inset = Math.round(link.offsetWidth * 0.08);
    indicator.style.width = (link.offsetWidth - inset * 2) + 'px';
    indicator.style.transform = 'translateX(' + (link.offsetLeft + inset) + 'px)';
    indicator.classList.add('is-ready');
  }

  function setActive(key) {
    if (!key || key === activeKey) { positionIndicator(); return; }
    activeKey = key;
    navLinks.forEach(function (l) {
      var on = l.getAttribute('data-nav') === key;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
    positionIndicator();
  }

  function targetKey(target) {
    var holder = target.closest('[data-nav-section]');
    return holder ? holder.getAttribute('data-nav-section') : null;
  }

  function lockSpyUntilScrollEnds(key) {
    spyLocked = true;
    var done = function () {
      spyLocked = false;
      window.removeEventListener('scroll', onScrollWhileLocked);
      if (key) setActive(key);
    };
    function onScrollWhileLocked() {
      clearTimeout(unlockTimer);
      unlockTimer = setTimeout(done, 160);
    }
    if ('onscrollend' in window) {
      window.addEventListener('scrollend', function handler() {
        window.removeEventListener('scrollend', handler);
        clearTimeout(unlockTimer);
        done();
      });
      unlockTimer = setTimeout(done, 1600); // safety net
    } else {
      window.addEventListener('scroll', onScrollWhileLocked, { passive: true });
      unlockTimer = setTimeout(done, 1200);
    }
  }

  function scrollToId(id, opts) {
    var target = document.getElementById(id);
    if (!target) return false;
    var key = targetKey(target);
    if (key) setActive(key);
    lockSpyUntilScrollEnds(key);
    var behavior = reducedMotion.matches || (opts && opts.instant) ? 'auto' : 'smooth';
    var top = id === 'home' ? 0 : target.getBoundingClientRect().top + window.pageYOffset - headerHeight();
    window.scrollTo({ top: Math.max(0, Math.round(top)), behavior: behavior });
    return true;
  }

  // In-page links: header, hero buttons, footer ("#games" or "/#games")
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var href = a.getAttribute('href');

    if (a.hasAttribute('data-logo') && isHomePage) {
      e.preventDefault();
      closeMenu();
      scrollToId('home');
      history.replaceState(null, '', location.pathname + location.search);
      return;
    }

    var m = /^(?:\/)?#([\w-]+)$/.exec(href || '');
    if (!m || !isHomePage) return;
    var id = m[1] === 'team' ? 'about' : m[1];
    if (!document.getElementById(id)) return;
    e.preventDefault();
    closeMenu();
    scrollToId(id);
    history.replaceState(null, '', id === 'home' ? location.pathname + location.search : '#' + id);
  });

  // Scroll-spy: the section crossing a thin line at ~40% of the viewport is "active".
  if (isHomePage && 'IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      if (spyLocked) return;
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.getAttribute('data-nav-section'));
      });
    }, { rootMargin: '-40% 0px -59% 0px', threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });

    // At the very bottom the last section may never reach the line.
    window.addEventListener('scroll', function () {
      if (spyLocked) return;
      if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 4) setActive('contact');
    }, { passive: true });
  }

  // Mobile menu
  function closeMenu() {
    if (!menuToggle || !navMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('is-open');
  }
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      var open = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(open));
      navMenu.classList.toggle('is-open', open);
      if (open) positionIndicator();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('is-open')) { closeMenu(); menuToggle.focus(); }
    });
  }

  var resizeRaf = 0;
  window.addEventListener('resize', function () {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(function () {
      positionIndicator();
      if (window.innerWidth >= 768) closeMenu();
    });
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(positionIndicator);
  // Late font swaps change the link widths; keep the indicator glued to the active link.
  if ('ResizeObserver' in window && $('.nav-list')) new ResizeObserver(positionIndicator).observe($('.nav-list'));
  onLangChange.push(function () { requestAnimationFrame(positionIndicator); });

  // Initial state
  applyLanguage();
  if (isHomePage) {
    setActive('home');
    var hash = location.hash.replace('#', '');
    if (hash === 'team') { hash = 'about'; history.replaceState(null, '', '#about'); }
    if (hash && document.getElementById(hash)) {
      // Wait for games/team/about to render (they change the page height), then jump.
      contentReady.then(function () { requestAnimationFrame(function () { scrollToId(hash, { instant: true }); }); });
    }
    // Typed/old links on the same page (e.g. someone opens ".../#team" while the site is open)
    window.addEventListener('hashchange', function () {
      var h = location.hash.replace('#', '');
      if (h === 'team') { h = 'about'; history.replaceState(null, '', '#about'); }
      if (h && document.getElementById(h)) scrollToId(h);
    });
  }

  /* ---------------- 4. Card Kingdom hero video ---------------- */
  (function heroVideo() {
    var hero = $('.ck-hero');
    if (!hero) return;
    var videos = $all('.ck-hero__video', hero);
    var fade = $('.ck-hero__fade', hero);
    if (videos.length < 2) return;

    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    var saveData = !!(conn && conn.saveData);
    if (reducedMotion.matches || saveData) return; // poster only

    var small = window.matchMedia('(max-width: 768px)').matches;
    var current = 0;      // index of the part that is playing
    var started = false;
    var inView = false;
    var failed = false;

    function attach(v, preload) {
      if (v.getAttribute('src')) return;
      v.preload = preload;
      v.src = v.getAttribute(small ? 'data-src-small' : 'data-src');
    }

    function giveUp() {
      failed = true;
      videos.forEach(function (v) { v.pause(); v.classList.remove('is-active'); v.removeAttribute('src'); v.load(); });
      if (fade) fade.classList.remove('is-on');
    }

    function playPart(i) {
      var v = videos[i];
      var p = v.play();
      if (p && p.catch) p.catch(giveUp);
    }

    videos.forEach(function (v, i) {
      v.muted = true;
      v.addEventListener('playing', function () {
        if (failed) return;
        // Show this part only once it actually plays, so there is never a black gap.
        videos.forEach(function (o, j) { o.classList.toggle('is-active', j === i); });
        current = i;
        if (fade) fade.classList.remove('is-on');
        if (i === 0) attach(videos[1], 'auto'); // preload part 2 while part 1 plays
      });
      v.addEventListener('ended', function () {
        if (failed) return;
        var next = (i + 1) % videos.length;
        attach(videos[next], 'auto');
        videos[next].currentTime = 0;
        if (next === 0) {
          // Loop seam (end of part 2 -> start of part 1): short black fade hides the jump.
          if (fade) fade.classList.add('is-on');
          setTimeout(function () { if (inView) playPart(0); }, 400);
        } else if (inView) {
          playPart(next);
        }
      });
      v.addEventListener('error', function () { if (v.getAttribute('src')) giveUp(); });
      // Begin fading to black ~400ms before the loop seam.
      if (i === videos.length - 1) {
        v.addEventListener('timeupdate', function () {
          if (fade && v.duration && v.duration - v.currentTime < 0.45) fade.classList.add('is-on');
        });
      }
    });

    function onVisibility(visible) {
      inView = visible;
      if (failed) return;
      var v = videos[current];
      if (visible) {
        if (!started) { started = true; attach(videos[0], 'auto'); }
        playPart(current);
      } else if (started) {
        v.pause();
      }
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        onVisibility(entries[0].isIntersecting);
      }, { threshold: 0.1 }).observe(hero);
    } else {
      onVisibility(true);
    }

    document.addEventListener('visibilitychange', function () {
      if (failed || !started) return;
      if (document.hidden) videos[current].pause();
      else if (inView) playPart(current);
    });

    reducedMotion.addEventListener && reducedMotion.addEventListener('change', function (e) { if (e.matches) giveUp(); });
  })();

  /* ---------------- 5. contact form ---------------- */
  (function contactForm() {
    var form = $('#contact-form');
    if (!form || !window.ContactValidation) return;
    var status = $('[data-form-status]', form);
    var submit = $('button[type="submit"]', form);
    var FIELDS = ['name', 'email', 'subject', 'message'];
    var T = {
      en: {
        sending: 'Sending…',
        success: 'Thank you! Your message has been sent. We will get back to you soon.',
        fix: 'Please check the highlighted fields.',
        rate: 'You have sent several messages in a short time. Please try again later.',
        fail: 'Sorry, the message could not be sent right now. You can email us directly at ',
        mailto: 'Your email app should open with your message ready to send. If it does not open, write to us at ',
        send: 'Send'
      },
      az: {
        sending: 'Göndərilir…',
        success: 'Təşəkkürlər! Mesajın göndərildi. Tezliklə cavab verəcəyik.',
        fix: 'Zəhmət olmasa qeyd olunan sahələri yoxla.',
        rate: 'Qısa müddətdə bir neçə mesaj göndərmisən. Bir az sonra yenidən yoxla.',
        fail: 'Bağışla, mesajı indi göndərmək alınmadı. Bizə birbaşa yaza bilərsən: ',
        mailto: 'E-poçt proqramın mesajın hazır şəkildə açılmalıdır, sadəcə göndər. Açılmasa, bizə bu ünvana yaz: ',
        send: 'Göndər'
      }
    };

    function field(name) { return form.elements[name]; }
    function setError(name, msg) {
      var input = field(name);
      var box = document.getElementById('cf-' + name + '-error');
      if (!input || !box) return;
      box.textContent = msg || '';
      if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    }
    function setStatus(type, text, mailto) {
      status.className = 'form-status' + (type ? ' is-' + type : '');
      status.textContent = text || '';
      if (mailto) {
        status.appendChild(el('a', { href: mailto, text: CONFIG.CONTACT_EMAIL }));
        status.appendChild(document.createTextNode('.'));
      }
    }
    function values() {
      return {
        name: field('name').value,
        email: field('email').value,
        subject: field('subject').value,
        message: field('message').value,
        website: field('website').value,
        lang: lang
      };
    }
    function mailtoFor(v) {
      return 'mailto:' + CONFIG.CONTACT_EMAIL +
        '?subject=' + encodeURIComponent(v.subject || '') +
        '&body=' + encodeURIComponent('Name: ' + (v.name || '') + '\nEmail: ' + (v.email || '') + '\n\n' + (v.message || ''));
    }

    FIELDS.forEach(function (name) {
      field(name).addEventListener('input', function () {
        if (field(name).getAttribute('aria-invalid') === 'true') setError(name, '');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = values();
      var check = window.ContactValidation.validate(v, lang);
      FIELDS.forEach(function (n) { setError(n, check.errors[n]); });
      if (!check.ok) {
        setStatus('error', T[lang].fix);
        var first = FIELDS.filter(function (n) { return check.errors[n]; })[0];
        if (first) field(first).focus();
        return;
      }

      // Live site without a form service (CONTACT_ENDPOINT empty): open the visitor's email app,
      // like the old site did. The text stays in the form in case the app does not open.
      if (!CONFIG.CONTACT_ENDPOINT) {
        if (v.website) return; // honeypot
        setStatus('success', T[lang].mailto, mailtoFor(v));
        window.location.href = mailtoFor(v);
        return;
      }

      submit.disabled = true;
      submit.classList.add('is-loading');
      submit.setAttribute('aria-busy', 'true');
      submit.textContent = T[lang].sending;
      setStatus('', '');

      fetch(CONFIG.CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(v)
      }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (body) { return { res: res, body: body }; });
      }).then(function (r) {
        if (r.res.ok && r.body.ok) {
          form.reset();
          FIELDS.forEach(function (n) { setError(n, ''); });
          setStatus('success', T[lang].success);
        } else if (r.res.status === 400 && r.body.errors) {
          FIELDS.forEach(function (n) { setError(n, r.body.errors[n]); });
          setStatus('error', T[lang].fix);
        } else if (r.res.status === 429) {
          setStatus('error', T[lang].rate);
        } else {
          setStatus('error', T[lang].fail, mailtoFor(v));
        }
      }).catch(function () {
        setStatus('error', T[lang].fail, mailtoFor(v));
      }).then(function () {
        submit.disabled = false;
        submit.classList.remove('is-loading');
        submit.removeAttribute('aria-busy');
        submit.textContent = T[lang].send;
      });
    });
  })();
})();
