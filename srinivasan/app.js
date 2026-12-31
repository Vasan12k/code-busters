/* ==========================================================================
   FORGE 3 — shared behaviour (master copy in _design/app.js)
   Plain ES5-compatible JavaScript, no dependencies, no secrets.
   Handles: navigation, scroll reveal, GitHub profile fetch, product cards
   with README image carousels, filters, case studies, approach/highlights.
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.STUDIO_DATA || {};
  var CACHE_TTL = 30 * 60 * 1000;

  var LANG_COLORS = {
    TypeScript: '#3178C6', JavaScript: '#F7DF1E', Python: '#3776AB',
    Solidity: '#AA6746', HTML: '#E34F26', CSS: '#663399', Rust: '#DEA584',
    Dart: '#0175C2', Kotlin: '#7F52FF', 'C++': '#00599C', Java: '#B07219'
  };
  var CATEGORY_LABELS = { web: 'Web', ai: 'AI', web3: 'Web3', security: 'Security' };

  var ICON_PREV = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
  var ICON_NEXT = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>';

  /* ---------- Small DOM helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* el(tag, attrs, children) — text always goes through textContent */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var val = attrs[key];
        if (val === null || val === undefined || val === false) return;
        if (key === 'text') node.textContent = val;
        else if (key === 'trustedHtml') node.innerHTML = val; /* constants only */
        else if (key === 'class') node.className = val;
        else if (key === 'dataset') {
          Object.keys(val).forEach(function (d) { node.dataset[d] = val[d]; });
        } else {
          node.setAttribute(key, val === true ? '' : val);
        }
      });
    }
    (children || []).forEach(function (child) {
      if (child === null || child === undefined) return;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    });
    return node;
  }

  /* Only https (or http for demo links) URLs from GitHub are ever rendered */
  function safeUrl(raw, allowHttp) {
    if (!raw || typeof raw !== 'string') return null;
    try {
      var u = new URL(raw.trim());
      if (u.protocol === 'https:') return u.href;
      if (allowHttp && u.protocol === 'http:') return u.href;
    } catch (e) { /* invalid URL */ }
    return null;
  }

  function cacheGet(key) {
    try {
      var raw = sessionStorage.getItem(key);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      if (!obj || typeof obj.t !== 'number' || Date.now() - obj.t > CACHE_TTL) return null;
      return obj.d;
    } catch (e) { return null; }
  }
  function cacheSet(key, data) {
    try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d: data })); } catch (e) { /* private mode / quota */ }
  }

  function fetchWithTimeout(url, asText, timeoutMs) {
    return new Promise(function (resolve, reject) {
      if (typeof fetch !== 'function') { reject(new Error('fetch unavailable')); return; }
      var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = setTimeout(function () {
        if (ctrl) ctrl.abort();
        reject(new Error('timeout'));
      }, timeoutMs || 7000);
      fetch(url, {
        headers: { 'Accept': asText ? 'text/plain' : 'application/vnd.github+json' },
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return asText ? res.text() : res.json();
      }).then(function (data) {
        clearTimeout(timer);
        resolve(data);
      }).catch(function (err) {
        clearTimeout(timer);
        reject(err);
      });
    });
  }

  /* ---------- GitHub API budget ----------
     /rate_limit is free (does not count against the quota). Before spending calls we
     check what is left and skip API requests entirely when the shared IP is exhausted,
     so the page quietly uses its baked snapshot instead of firing requests that 403. */
  var ghBudgetState = null;

  function claimGhBudget(cost) {
    if (!cost || cost <= 0) return Promise.resolve(true);
    if (!ghBudgetState) {
      ghBudgetState = fetchWithTimeout('https://api.github.com/rate_limit', false, 5000)
        .then(function (d) {
          var core = d && d.resources && d.resources.core;
          return { remaining: core && typeof core.remaining === 'number' ? core.remaining : 5000 };
        })
        .catch(function () { return { remaining: 5000 }; });
    }
    return ghBudgetState.then(function (state) {
      if (state.remaining >= cost) { state.remaining -= cost; return true; }
      return false;
    });
  }

  /* ---------- Navigation ---------- */
  function initNav() {
    var header = $('#site-header');
    var toggle = $('.nav-toggle');
    var menu = $('#mobile-menu');
    if (!header) return;

    function syncHeader() {
      var open = document.body.classList.contains('menu-open');
      header.classList.toggle('is-scrolled', window.scrollY > 12 || open);
    }
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });

    if (!toggle || !menu) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      header.classList.toggle('menu-open', open);
      menu.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      syncHeader();
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    $$('a', menu).forEach(function (link) {
      link.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && toggle.getAttribute('aria-expanded') === 'true') setOpen(false);
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealObserver = null;

  function registerReveal(node) {
    if (!node) return;
    if (!revealObserver) { node.classList.add('is-visible'); return; }
    revealObserver.observe(node);
  }

  function initReveal() {
    var nodes = $$('[data-reveal]');
    if (!nodes.length) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver !== 'function') {
      nodes.forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    nodes.forEach(function (n) { revealObserver.observe(n); });
  }

  /* ---------- GitHub profile fetch (live repo/follower counts; portraits are baked into the HTML) ---------- */
  function applyProfile(login, profile) {
    if (typeof profile.public_repos === 'number') {
      $$('[data-stat-repos="' + login + '"]').forEach(function (n) { n.textContent = String(profile.public_repos); });
    }
    if (typeof profile.followers === 'number') {
      $$('[data-stat-followers="' + login + '"]').forEach(function (n) { n.textContent = String(profile.followers); });
    }
    var avatar = safeUrl(profile.avatar_url, false);
    if (!avatar) return;
    $$('[data-avatar-for="' + login + '"]').forEach(function (wrap) {
      if (wrap.classList.contains('has-avatar')) return;
      var alt = wrap.getAttribute('data-avatar-alt') || (login + ' avatar');
      var img = el('img', { src: avatar, alt: alt, width: '120', height: '120', loading: 'lazy', decoding: 'async' });
      img.addEventListener('load', function () { wrap.classList.add('has-avatar'); });
      img.addEventListener('error', function () { img.remove(); });
      wrap.appendChild(img);
    });
  }

  function initProfileFetches() {
    var logins = {};
    $$('[data-github-user], [data-avatar-for], [data-stat-repos], [data-stat-followers]').forEach(function (n) {
      var login = n.getAttribute('data-github-user') || n.getAttribute('data-avatar-for') ||
                  n.getAttribute('data-stat-repos') || n.getAttribute('data-stat-followers');
      if (login) logins[login] = true;
    });
    var pending = [];
    Object.keys(logins).forEach(function (login) {
      var cached = cacheGet('aps:gh:user:' + login);
      if (cached) applyProfile(login, cached);
      else pending.push(login);
    });
    if (!pending.length) return;
    claimGhBudget(pending.length).then(function (ok) {
      if (!ok) return; /* quota exhausted — keep the baked monograms and counts */
      pending.forEach(function (login) {
        fetchWithTimeout('https://api.github.com/users/' + encodeURIComponent(login), false, 6500).then(function (p) {
          var slim = { avatar_url: p.avatar_url, public_repos: p.public_repos, followers: p.followers };
          cacheSet('aps:gh:user:' + login, slim);
          applyProfile(login, slim);
        }).catch(function () { /* keep baked monogram + counts */ });
      });
    });
  }

  /* ---------- README image extraction (raw.githubusercontent.com, no API limit) ---------- */
  var BADGE_PATTERN = /(shields\.io|badgen\.net|badge\.fury|codecov\.io|coveralls\.io|travis-ci|circleci\.com|opencollective\.com|visitor-badge|star-history|api\.netlify\.com|github\.com\/[^"'\s)]*\/workflows|github\.com\/[^"'\s)]*\/actions|youtube\.com|ytimg\.com|giphy\.com)/i;

  function resolveReadmeImage(raw, owner, repo) {
    var s = String(raw || '').trim().replace(/^<|>$/g, '');
    if (!s || /^data:/i.test(s)) return null;
    if (/^https?:\/\//i.test(s)) return safeUrl(s, false);
    if (/^\/\//.test(s)) return safeUrl('https:' + s, false);
    var path = s.replace(/^\.\//, '').replace(/^\//, '').split('#')[0].split('?')[0];
    if (!path || path.indexOf('..') !== -1) return null;
    var encoded = path.split('/').map(encodeURIComponent).join('/');
    return 'https://raw.githubusercontent.com/' + owner + '/' + repo + '/HEAD/' + encoded;
  }

  function isAllowedReadmeImage(url) {
    if (BADGE_PATTERN.test(url)) return false;
    try {
      var u = new URL(url);
      var host = u.hostname.toLowerCase();
      var path = u.pathname;
      if (/\.svg$/i.test(path) || /badge/i.test(path)) return false;
      if (/\.(png|jpe?g|webp|gif|avif)$/i.test(path)) return true;
      if (host === 'github.com' && path.indexOf('/user-attachments/') === 0) return true;
      if (host === 'private-user-images.githubusercontent.com') return true;
      return false;
    } catch (e) { return false; }
  }

  function extractReadmeImages(md, owner, repo) {
    var out = [], seen = {};
    function add(rawUrl, rawAlt) {
      var url = resolveReadmeImage(rawUrl, owner, repo);
      if (!url || seen[url] || !isAllowedReadmeImage(url)) return;
      seen[url] = true;
      var alt = String(rawAlt || '').replace(/[\[\]`*_#]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 90);
      out.push({ url: url, alt: alt || 'Screenshot from the project README' });
    }
    var m;
    var mdRe = /!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+["'][^"']*["'])?\s*\)/g;
    while ((m = mdRe.exec(md))) { add(m[2], m[1]); if (out.length >= 4) return out; }
    var htmlRe = /<img[^>]+src\s*=\s*["']([^"']+)["'][^>]*>/gi;
    while ((m = htmlRe.exec(md))) {
      var altMatch = /alt\s*=\s*["']([^"']*)["']/i.exec(m[0]);
      add(m[1], altMatch ? altMatch[1] : '');
      if (out.length >= 4) return out;
    }
    return out;
  }

  /* ---------- Slide carousel (per product card) ---------- */
  function Carousel(state, displayName) {
    var self = this;
    this.state = state;
    this.name = displayName;
    this.owner = state.item.owner;
    this.repo = state.item.repo;
    this.slides = [];
    this.index = 0;
    this.failed = {};

    this.root = el('div', {
      class: 'carousel', role: 'group',
      'aria-roledescription': 'carousel', 'aria-label': displayName + ' preview images'
    });
    this.viewport = el('div', { class: 'carousel-viewport' });
    this.track = el('div', { class: 'carousel-track' });
    this.prev = el('button', { class: 'carousel-btn carousel-btn--prev', type: 'button', 'aria-label': 'Previous image', hidden: true });
    this.next = el('button', { class: 'carousel-btn carousel-btn--next', type: 'button', 'aria-label': 'Next image', hidden: true });
    this.prev.innerHTML = ICON_PREV;
    this.next.innerHTML = ICON_NEXT;
    this.bar = el('div', { class: 'carousel-bar' });
    this.dots = el('div', { class: 'carousel-dots' });
    this.count = el('span', { class: 'carousel-count', 'aria-live': 'polite' });

    this.bar.appendChild(this.dots);
    this.bar.appendChild(this.count);
    this.viewport.appendChild(this.track);
    this.viewport.appendChild(this.prev);
    this.viewport.appendChild(this.next);
    this.root.appendChild(this.viewport);
    this.root.appendChild(this.bar);

    this.prev.addEventListener('click', function () { self.go(self.index - 1); });
    this.next.addEventListener('click', function () { self.go(self.index + 1); });
    this.root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { self.go(self.index - 1); }
      else if (e.key === 'ArrowRight') { self.go(self.index + 1); }
    });

    /* swipe (horizontal only; vertical scroll stays native via touch-action: pan-y) */
    var startX = null, startY = null;
    this.viewport.addEventListener('pointerdown', function (e) {
      if (e.target && e.target.closest && e.target.closest('button')) return;
      startX = e.clientX; startY = e.clientY;
    });
    this.viewport.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      startX = null; startY = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) self.go(self.index + (dx < 0 ? 1 : -1));
    });
    this.viewport.addEventListener('pointercancel', function () { startX = null; startY = null; });

    this.setSlides(this.defaultSlides());
  }

  Carousel.prototype.defaultSlides = function () {
    var m = this.state.meta, out = [];
    if (!Array.isArray(this.state.item.media) || !this.state.item.media.length) {
      var home = safeUrl(m.homepage, true);
      if (home) {
        out.push({
          url: 'https://s.wordpress.com/mshots/v1/' + encodeURIComponent(home) + '?w=1200',
          alt: this.name + ' live site preview'
        });
      }
    }
    out.push({
      url: 'https://opengraph.githubassets.com/1/' + encodeURIComponent(this.owner) + '/' + encodeURIComponent(this.repo),
      alt: this.name + ' repository preview'
    });
    return out;
  };

  Carousel.prototype.setSlides = function (list) {
    var self = this;
    this.slides = (list || []).filter(function (s) { return s && s.url && !self.failed[s.url]; });
    if (this.index >= this.slides.length) this.index = 0;
    this.render();
  };

  Carousel.prototype.render = function () {
    var self = this;
    var total = this.slides.length;
    this.track.textContent = '';
    this.dots.textContent = '';

    if (!total) {
      this.track.appendChild(el('div', { class: 'carousel-slide' }, [
        el('div', { class: 'carousel-fallback' }, [
          el('span', { class: 'carousel-fallback-glyph', 'aria-hidden': 'true', text: this.name.charAt(0).toUpperCase() }),
          el('span', { class: 'carousel-fallback-label', text: this.owner + '/' + this.repo })
        ])
      ]));
      this.prev.hidden = true;
      this.next.hidden = true;
      this.bar.hidden = true;
      this.track.style.transform = 'translateX(0)';
      return;
    }

    this.slides.forEach(function (slide, i) {
      var img = el('img', {
        src: slide.url,
        alt: slide.alt || (self.name + ' preview ' + (i + 1)),
        loading: i === 0 ? 'eager' : 'lazy',
        decoding: 'async',
        draggable: 'false'
      });
      img.addEventListener('error', function () {
        if (self.failed[slide.url]) return;
        self.failed[slide.url] = true;
        self.setSlides(self.slides);
      }, { once: true });
      self.track.appendChild(el('div', {
        class: 'carousel-slide', role: 'group',
        'aria-roledescription': 'slide', 'aria-label': (i + 1) + ' of ' + total
      }, [img]));
    });

    this.prev.hidden = total < 2;
    this.next.hidden = total < 2;
    this.bar.hidden = total < 2;

    this.slides.forEach(function (slide, i) {
      var dot = el('button', { class: 'carousel-dot', type: 'button', 'aria-label': 'Show image ' + (i + 1) + ' of ' + total });
      dot.addEventListener('click', function () { self.go(i); });
      self.dots.appendChild(dot);
    });
    this.update();
  };

  Carousel.prototype.update = function () {
    var total = this.slides.length, idx = this.index;
    this.track.style.transform = 'translateX(' + (-idx * 100) + '%)';
    $$('.carousel-dot', this.dots).forEach(function (dot, i) {
      if (i === idx) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    this.count.textContent = total ? (idx + 1) + ' / ' + total : '';
  };

  Carousel.prototype.go = function (i) {
    var total = this.slides.length;
    if (total < 2) return;
    this.index = (i + total) % total;
    this.update();
  };

  /* ---------- Product card build / update ---------- */
  function buildProductCard(state) {
    var item = state.item;
    var display = item.name || item.repo;
    var card = el('article', {
      class: 'card product-card',
      dataset: { category: item.category || 'web', repo: item.owner + '/' + item.repo }
    });
    var carousel = new Carousel(state, display);
    var lang = el('span', { class: 'lang' });
    var metaRow = el('div', { class: 'product-meta' }, [
      el('span', { class: 'cat-chip', text: CATEGORY_LABELS[item.category] || 'Project' }),
      lang
    ]);
    var desc = el('p', { class: 'product-desc' });
    var tags = el('ul', { class: 'chip-row product-tags', 'aria-label': 'Stack' });
    var stats = el('div', { class: 'product-stats' });
    var links = el('div', { class: 'product-links' });
    var foot = el('div', { class: 'product-foot' }, [stats, links]);
    var body = el('div', { class: 'product-body' }, [
      metaRow,
      el('h3', { class: 'product-name', text: display }),
      desc,
      tags,
      foot
    ]);
    card.appendChild(carousel.root);
    card.appendChild(body);
    state.els = { carousel: carousel, lang: lang, desc: desc, tags: tags, stats: stats, links: links };
    return card;
  }

  function updateProductCard(entry) {
    var state = entry.state, item = state.item, m = state.meta, els = state.els;

    els.lang.textContent = '';
    if (m.language) {
      var dot = el('span', { class: 'lang-dot', 'aria-hidden': 'true' });
      dot.style.background = LANG_COLORS[m.language] || '#8B93A1';
      els.lang.appendChild(dot);
      els.lang.appendChild(document.createTextNode(m.language));
      els.lang.hidden = false;
    } else {
      els.lang.hidden = true;
    }

    /* Description priority: curated blurb → GitHub description → neutral fallback */
    els.desc.textContent = item.blurb || m.description ||
      ('A public project by ' + item.owner + ', built and shared on GitHub.');

    var tags = (Array.isArray(item.tags) && item.tags.length) ? item.tags : m.topics.slice(0, 4);
    els.tags.textContent = '';
    tags.forEach(function (t) { els.tags.appendChild(el('li', { class: 'chip', text: String(t) })); });
    els.tags.hidden = tags.length === 0;

    els.stats.textContent = '';
    els.stats.appendChild(el('span', { text: '★ ' + m.stars }));
    if (m.updated_at) {
      var d = new Date(m.updated_at);
      if (!isNaN(d.getTime())) {
        els.stats.appendChild(el('span', {
          text: 'Updated ' + d.toLocaleDateString('en', { month: 'short', year: 'numeric' })
        }));
      }
    }

    els.links.textContent = '';
    var home = safeUrl(m.homepage, true);
    if (home) {
      els.links.appendChild(el('a', {
        class: 'is-primary', href: home, target: '_blank', rel: 'noopener noreferrer',
        text: 'Live demo', 'aria-label': (item.name || item.repo) + ' live demo (opens in a new tab)'
      }));
    }
    els.links.appendChild(el('a', {
      href: 'https://github.com/' + encodeURIComponent(item.owner) + '/' + encodeURIComponent(item.repo),
      target: '_blank', rel: 'noopener noreferrer',
      text: 'Code', 'aria-label': (item.name || item.repo) + ' source code on GitHub (opens in a new tab)'
    }));
  }

  /* ---------- README slides enrichment ---------- */
  function applyReadme(carousel, imgs) {
    if (!Array.isArray(imgs) || !imgs.length) return; /* keep default live preview + OG slides */
    var og = carousel.defaultSlides().slice(-1);
    carousel.index = 0;
    carousel.setSlides(imgs.concat(og));
  }

  function enrichSlides(entry) {
    var state = entry.state, item = state.item, carousel = state.els.carousel;

    /* Curated media in data.js always wins */
    if (Array.isArray(item.media) && item.media.length) {
      var curated = item.media.map(function (m) {
        var raw = typeof m === 'string' ? m : (m && m.url);
        var url = safeUrl(raw, false);
        return url ? { url: url, alt: (m && m.alt) || ((item.name || item.repo) + ' preview') } : null;
      }).filter(Boolean);
      if (curated.length) { carousel.setSlides(curated); return; }
    }

    /* Repos known to have no README.md skip the request entirely (avoids noisy 404s) */
    if (item.skipReadme) return;

    var key = 'aps:gh:readme:' + item.owner + '/' + item.repo;
    var cached = cacheGet(key);
    if (cached) { applyReadme(carousel, cached); return; }

    fetchWithTimeout('https://raw.githubusercontent.com/' + encodeURIComponent(item.owner) + '/' +
      encodeURIComponent(item.repo) + '/HEAD/README.md', true, 8000)
      .then(function (md) {
        if (typeof md !== 'string' || !md) throw new Error('empty README');
        var imgs = extractReadmeImages(md.slice(0, 60000), item.owner, item.repo);
        cacheSet(key, imgs);
        applyReadme(carousel, imgs);
      })
      .catch(function () { /* silently keep the default slides */ });
  }

  /* ---------- Products section ---------- */
  function initProducts() {
    var grid = $('[data-products]');
    if (!grid) return;
    var items = Array.isArray(DATA.products) ? DATA.products : [];
    var status = $('[data-sync-status]');
    grid.textContent = '';
    if (!items.length) {
      if (status) status.textContent = 'No products configured yet.';
      return;
    }
    if (status) {
      status.textContent = 'Updating from GitHub…';
      status.className = 'sync-status mono is-loading';
    }

    var entries = [];
    items.forEach(function (item) {
      var snap = (DATA.snapshot && DATA.snapshot[item.owner + '/' + item.repo]) || {};
      var state = {
        item: item,
        meta: {
          description: typeof snap.description === 'string' ? snap.description : null,
          language: snap.language || null,
          stars: typeof snap.stars === 'number' ? snap.stars : 0,
          forks: typeof snap.forks === 'number' ? snap.forks : 0,
          topics: Array.isArray(snap.topics) ? snap.topics : [],
          homepage: snap.homepage || null,
          updated_at: snap.updated_at || null
        },
        els: null
      };
      var entry = { state: state, card: buildProductCard(state) };
      entries.push(entry);
      grid.appendChild(entry.card);
      updateProductCard(entry);
    });

    /* Live repo metadata; falls back to the baked snapshot in data.js */
    function applyRemote(entry, remote) {
      var m = entry.state.meta;
      if (typeof remote.description === 'string' && remote.description) m.description = remote.description;
      if (remote.language) m.language = remote.language;
      if (typeof remote.stargazers_count === 'number') m.stars = remote.stargazers_count;
      if (typeof remote.forks_count === 'number') m.forks = remote.forks_count;
      if (Array.isArray(remote.topics) && remote.topics.length) m.topics = remote.topics;
      if (typeof remote.homepage === 'string' && remote.homepage) m.homepage = remote.homepage;
      if (remote.updated_at) m.updated_at = remote.updated_at;
      updateProductCard(entry);
    }

    var attempted = entries.length, settled = 0, liveCount = 0, liveEntries = [];
    entries.forEach(function (entry) {
      var item = entry.state.item;
      var key = 'aps:gh:repo:' + item.owner + '/' + item.repo;
      var cached = cacheGet(key);
      if (cached) {
        applyRemote(entry, cached);
        liveCount += 1;
        settled += 1;
      } else {
        liveEntries.push({ entry: entry, key: key });
      }
    });

    function updateSyncStatus() {
      if (!status || settled < attempted) return;
      if (liveCount > 0) {
        status.textContent = 'Synced with GitHub';
        status.className = 'sync-status mono';
      } else {
        status.textContent = 'Showing saved snapshot — GitHub is busy right now';
        status.className = 'sync-status mono is-fallback';
      }
    }
    updateSyncStatus();

    if (liveEntries.length) {
      claimGhBudget(liveEntries.length).then(function (ok) {
        if (!ok) {
          /* Quota exhausted (or unknown) — stay on the snapshot without failed requests */
          settled = attempted;
          updateSyncStatus();
          return;
        }
        liveEntries.forEach(function (pending) {
          var entry = pending.entry, item = entry.state.item;
          fetchWithTimeout('https://api.github.com/repos/' + encodeURIComponent(item.owner) + '/' +
            encodeURIComponent(item.repo), false, 7000)
            .then(function (data) {
              var slim = {
                description: data.description, language: data.language,
                stargazers_count: data.stargazers_count, forks_count: data.forks_count,
                topics: data.topics, homepage: data.homepage, updated_at: data.updated_at
              };
              cacheSet(pending.key, slim);
              liveCount += 1;
              applyRemote(entry, slim);
            })
            .catch(function () { /* keep snapshot values; nothing is logged as an error */ })
            .then(function () { settled += 1; updateSyncStatus(); });
        });
      });
    }

    entries.forEach(enrichSlides);

    /* Category filters (hub) */
    var filterButtons = $$('[data-filter]');
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-filter');
        filterButtons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        entries.forEach(function (entry) {
          entry.card.hidden = !(value === 'all' || entry.state.item.category === value);
        });
      });
    });
  }

  /* ---------- Case studies (hub, content lives in hub/data.js) ---------- */
  function renderCases() {
    var wrap = $('#case-studies');
    if (!wrap) return;
    var cases = Array.isArray(DATA.cases) ? DATA.cases : [];
    wrap.textContent = '';
    cases.forEach(function (c, i) {
      var rowsBox = el('div', { class: 'case-rows' });
      [['The brief', c.challenge], ['What we built', c.built], ['The result', c.result]].forEach(function (row) {
        var hasContent = row[1] && String(row[1]).trim();
        rowsBox.appendChild(el('div', { class: 'case-row' }, [
          el('span', { class: 'case-label', text: row[0] }),
          el('p', { class: hasContent ? '' : 'is-placeholder', text: hasContent ? String(row[1]) : 'Details coming soon.' })
        ]));
      });

      var stack = Array.isArray(c.stack) ? c.stack : [];
      var chips = el('ul', { class: 'chip-row', 'aria-label': 'Stack' });
      stack.forEach(function (s) { chips.appendChild(el('li', { class: 'chip', text: String(s) })); });
      if (!stack.length) chips.hidden = true;

      var foot = el('div', { class: 'case-foot' });
      var link = safeUrl(c.link, true);
      if (link) foot.appendChild(el('a', { class: 'card-link', href: link, target: '_blank', rel: 'noopener noreferrer', text: 'Visit live project ↗' }));

      /* Screenshot strip: curated images from data.js, or a labelled placeholder tile */
      var shots = el('div', { class: 'case-shots' });
      var images = Array.isArray(c.images) ? c.images : [];
      var added = 0;
      images.forEach(function (m) {
        var raw = typeof m === 'string' ? m : (m && m.url);
        var url = safeUrl(raw, false);
        if (!url) return;
        var alt = (m && m.alt) || ((c.name || 'Case study') + ' screenshot ' + (added + 1));
        var img = el('img', { src: url, alt: alt, loading: 'lazy', decoding: 'async' });
        shots.appendChild(el('figure', { class: 'case-shot' }, [img]));
        added += 1;
      });
      if (!added) {
        shots.appendChild(el('div', { class: 'case-shot case-shot--placeholder' }, [
          el('span', { text: '[ Screenshots coming soon ]' })
        ]));
      }

      var card = el('article', { class: 'card case-card' }, [
        el('div', { class: 'case-main' }, [
          el('div', { class: 'case-top' }, [
            el('span', { class: 'case-tag', text: c.tag || ('Case study ' + String(i + 1).padStart(2, '0')) })
          ]),
          el('h3', { class: 'case-name', text: c.name || 'Untitled project' }),
          el('p', { class: 'case-summary', text: c.summary || 'Project write-up in progress.' }),
          chips,
          foot
        ]),
        el('div', { class: 'case-detail' }, [shots, rowsBox])
      ]);
      wrap.appendChild(card);
      registerReveal(card);
    });
  }

  /* ---------- Approach (stacked colour cards) / highlights (marquee) ---------- */
  var APPROACH_TONES = ['magenta', 'orange', 'yellow', 'white'];
  var HIGHLIGHT_TONES = ['paper', 'yellow', 'ink'];

  function renderInfoCards(selector, list, kind) {
    var wrap = $(selector);
    if (!wrap) return;
    var items = Array.isArray(list) ? list : [];
    wrap.textContent = '';
    items.forEach(function (it, i) {
      if (kind === 'highlights') {
        var hTone = HIGHLIGHT_TONES[i % HIGHLIGHT_TONES.length];
        wrap.appendChild(el('article', { class: 'card info-card highlight-card highlight-card--' + hTone }, [
          el('span', { class: 'info-tag', text: it.tag || 'Highlight' }),
          el('h3', { text: it.title || '' }),
          el('p', { text: it.detail || it.text || '' })
        ]));
        return;
      }
      var aTone = APPROACH_TONES[i % APPROACH_TONES.length];
      wrap.appendChild(el('article', { class: 'card info-card stack-card stack-card--' + aTone }, [
        el('span', { class: 'info-index', text: String(i + 1).padStart(2, '0') }),
        el('h3', { text: it.title || '' }),
        el('p', { text: it.detail || it.text || '' })
      ]));
    });
  }

  /* ---------- Marquees: clone the item set once for a seamless loop ---------- */
  function initMarquees() {
    $$('[data-marquee-track]').forEach(function (track) {
      if (track.getAttribute('data-marquee-ready') === 'true') return;
      var items = Array.prototype.slice.call(track.children);
      if (!items.length) return;
      items.forEach(function (item) {
        var clone = item.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        $$('[id]', clone).forEach(function (n) { n.removeAttribute('id'); });
        track.appendChild(clone);
      });
      track.setAttribute('data-marquee-ready', 'true');
    });
  }

  /* ---------- Link overrides from data.js ---------- */
  function safeHref(raw) {
    if (!raw || typeof raw !== 'string') return null;
    var s = raw.trim();
    if (/^(\.{1,2}\/|\/(?!\/)|#)/.test(s)) return s;
    return safeUrl(s, true);
  }

  function initLinks() {
    var hub = safeHref(DATA.hubUrl);
    if (hub) $$('[data-hub-link]').forEach(function (a) { a.setAttribute('href', hub); });
    if (DATA.personUrls && typeof DATA.personUrls === 'object') {
      Object.keys(DATA.personUrls).forEach(function (key) {
        var url = safeHref(DATA.personUrls[key]);
        if (!url) return;
        $$('[data-person-link="' + key.replace(/[^a-z0-9_-]/gi, '') + '"]').forEach(function (a) { a.setAttribute('href', url); });
      });
    }
  }

  function initYear() {
    var year = String(new Date().getFullYear());
    $$('[data-year]').forEach(function (n) { n.textContent = year; });
  }

  /* ---------- Boot ---------- */
  function init() {
    initNav();
    initReveal();
    initLinks();
    initYear();
    renderCases();
    renderInfoCards('#approach-grid', DATA.approach, 'approach');
    renderInfoCards('#highlights-grid', DATA.highlights, 'highlights');
    initMarquees();       /* after dynamic cards exist: duplicates tracks for seamless loops */
    initProducts();       /* claims API budget first: product metadata before profile stats */
    initProfileFetches();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

})();
