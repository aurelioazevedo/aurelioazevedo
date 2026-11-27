/* Aurélio Azevedo — interactions & motion (no dependencies) */
(() => {
  'use strict';

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

  /* ---------- Text splitting ---------- */
  const splitWords = (el, wrap) => {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach((word, i) => {
      el.appendChild(wrap(word, i));
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
  };

  document.querySelectorAll('[data-split]').forEach((el) => {
    el.setAttribute('aria-label', el.textContent.trim().replace(/\s+/g, ' '));
    splitWords(el, (word, i) => {
      const outer = document.createElement('span');
      const inner = document.createElement('span');
      outer.className = 'w';
      outer.setAttribute('aria-hidden', 'true');
      inner.style.setProperty('--i', i);
      inner.textContent = word;
      outer.appendChild(inner);
      return outer;
    });
  });

  const wordGroups = [...document.querySelectorAll('[data-words]')].map((el) => {
    splitWords(el, (word) => {
      const s = document.createElement('span');
      s.className = 'wd';
      s.textContent = word;
      return s;
    });
    return { el, words: [...el.querySelectorAll('.wd')], lit: -1 };
  });

  /* ---------- Line-drawn glyphs ---------- */
  document.querySelectorAll('.pillar__glyph .d').forEach((el) => {
    el.removeAttribute('pathLength');
    el.style.setProperty('--len', `${Math.ceil(el.getTotalLength()) + 1}px`);
  });

  /* ---------- Hero: neural network background (decorative) ---------- */
  const neural = document.querySelector('[data-neural]');
  if (neural) {
    const NS = 'http://www.w3.org/2000/svg';
    let seed = 7;
    const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const make = (tag, attrs, parent) => {
      const el = document.createElementNS(NS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      parent.appendChild(el);
      return el;
    };
    // Denser toward the portrait side, sparse behind the copy.
    const nodes = Array.from({ length: 54 }, () => ({
      x: 1440 * (0.08 + 0.92 * Math.pow(rand(), 0.6)),
      y: 40 + rand() * 820,
    }));
    const edges = [];
    nodes.forEach((a, i) => {
      nodes
        .map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) }))
        .filter((o) => o.j > i && o.d < 240)
        .sort((p, q) => p.d - q.d)
        .slice(0, 2)
        .forEach((o) => edges.push([a, nodes[o.j], o.d]));
    });
    const net = make('g', { class: 'net' }, neural);
    neural.insertBefore(net, neural.firstChild);
    edges.forEach(([a, b]) => make('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'net__edge' }, net));
    // Impulses travel along a subset of connections.
    edges.filter(() => rand() < 0.18).forEach(([a, b, d]) => {
      const fwd = rand() < 0.5;
      const p = make('line', fwd ? { x1: a.x, y1: a.y, x2: b.x, y2: b.y } : { x1: b.x, y1: b.y, x2: a.x, y2: a.y }, net);
      p.setAttribute('class', 'net__pulse');
      p.style.setProperty('--len', `${Math.ceil(d)}px`);
      p.style.animationDuration = `${(5 + d / 60 + rand() * 4).toFixed(2)}s`;
      p.style.animationDelay = `${(-rand() * 9).toFixed(2)}s`;
    });
    nodes.forEach((n) => {
      const c = make('circle', { cx: n.x, cy: n.y, r: (1.2 + rand() * 2).toFixed(1), class: 'net__node' }, net);
      c.style.animationDelay = `${(-rand() * 5).toFixed(2)}s`;
      c.style.animationDuration = `${(3 + rand() * 4).toFixed(2)}s`;
    });
    // Logo behind the portrait: a light traces its outline every few seconds.
    const trace = document.querySelector('[data-hero-logo] .hero__logo-trace');
    if (trace) trace.style.setProperty('--len', `${Math.ceil(trace.getTotalLength())}px`);
    // Stop the loops while the hero is off screen.
    const heroEl = neural.closest('.hero');
    if ('IntersectionObserver' in window && heroEl) {
      new IntersectionObserver(([entry]) => {
        heroEl.classList.toggle('is-paused', !entry.isIntersecting);
      }).observe(heroEl);
    }
  }

  /* ---------- Reveal on scroll ---------- */
  // Elements entering together are staggered as a batch, so a late item never waits on its index.
  // Clipped image reveals are observed through their parent: a fully clipped target never intersects.
  const revealTargets = document.querySelectorAll('[data-reveal], [data-split]');
  if ('IntersectionObserver' in window) {
    const watched = new Map();
    const io = new IntersectionObserver((entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, i) => {
          const el = watched.get(entry.target);
          el.style.setProperty('--delay', `${Math.min(i, 8) * 70}ms`);
          el.classList.add('is-in');
          io.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealTargets.forEach((el) => {
      const target = el.dataset.reveal === 'image' ? el.parentElement : el;
      watched.set(target, el);
      io.observe(target);
    });

    const lineIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-lit');
        lineIO.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -38% 0px' });
    document.querySelectorAll('[data-lines] p').forEach((p) => lineIO.observe(p));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-in'));
    document.querySelectorAll('[data-lines] p').forEach((p) => p.classList.add('is-lit'));
  }

  /* ---------- Header, menu ---------- */
  const header = document.querySelector('[data-header]');
  const menu = document.querySelector('[data-menu]');
  const toggle = document.querySelector('[data-menu-toggle]');
  const toggleLabel = toggle.querySelector('.sr-only');
  let menuOpen = false;
  let closeTimer;

  const focusables = () => [toggle, ...menu.querySelectorAll('a[href]')];

  const setMenu = (open) => {
    if (open === menuOpen) return;
    menuOpen = open;
    clearTimeout(closeTimer);
    toggle.setAttribute('aria-expanded', String(open));
    toggleLabel.textContent = open ? 'Fechar menu' : 'Abrir menu';
    root.classList.toggle('menu-open', open);
    root.style.overflow = open ? 'hidden' : '';
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
      menu.querySelector('a').focus({ preventScroll: true });
    } else {
      menu.classList.remove('is-open');
      closeTimer = setTimeout(() => { menu.hidden = true; }, reduceMotion.matches ? 200 : 600);
    }
  };

  toggle.addEventListener('click', () => setMenu(!menuOpen));
  // Unlock scrolling first, then jump: the anchor can't scroll while the page is locked.
  menu.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) { if (e.target.closest('a')) setMenu(false); return; }
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    setMenu(false);
    history.pushState(null, '', link.getAttribute('href'));
    requestAnimationFrame(() => target.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' }));
  });
  document.addEventListener('keydown', (e) => {
    if (!menuOpen) return;
    if (e.key === 'Escape') { setMenu(false); toggle.focus(); return; }
    if (e.key !== 'Tab') return;
    const items = focusables();
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.matchMedia('(min-width: 1200px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- Active nav link ---------- */
  const navLinks = [...document.querySelectorAll('.nav__link')];
  const navMap = new Map(navLinks.map((a) => [a.getAttribute('href').slice(1), a]));
  const sectionFor = { identificacao: 'inicio', demandas: 'abordagem', espaco: 'abordagem', 'como-funciona': 'atendimento', depoimentos: 'sobre', investimento: 'sobre', 'cta-final': 'contato' };
  if ('IntersectionObserver' in window) {
    const navIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = sectionFor[entry.target.id] || entry.target.id;
        navLinks.forEach((a) => a.classList.toggle('is-active', a === navMap.get(id)));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach((s) => navIO.observe(s));
  }

  /* ---------- WhatsApp float visibility ---------- */
  const wa = document.querySelector('[data-wa]');
  const endZones = new Set();
  if ('IntersectionObserver' in window) {
    const endIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) endZones.add(entry.target); else endZones.delete(entry.target);
      });
      requestTick();
    }, { rootMargin: '0px 0px -20% 0px' });
    document.querySelectorAll('#cta-final, #contato, .footer').forEach((el) => endIO.observe(el));
  }

  /* ---------- Accordion ---------- */
  const accButtons = [...document.querySelectorAll('.acc__btn')];
  accButtons.forEach((btn, i) => {
    const item = btn.closest('.acc');
    const panel = item.querySelector('.acc__panel');
    let anim;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      const from = panel.getBoundingClientRect().height;
      if (anim) anim.cancel();
      btn.setAttribute('aria-expanded', String(open));
      item.classList.toggle('is-open', open);
      const to = open ? panel.scrollHeight : 0;
      if (reduceMotion.matches) return;
      anim = panel.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration: 450, easing: 'cubic-bezier(.77, 0, .175, 1)' });
    });
    btn.addEventListener('keydown', (e) => {
      const keys = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: accButtons.length - 1 };
      if (!(e.key in keys)) return;
      e.preventDefault();
      accButtons[(keys[e.key] + accButtons.length) % accButtons.length].focus();
    });
  });

  /* ---------- Scroll-linked motion (single rAF loop) ---------- */
  const parallax = [...document.querySelectorAll('[data-parallax]')].map((el) => ({ el, f: parseFloat(el.dataset.parallax) || 0 }));
  const welcome = document.querySelector('[data-welcome]');
  const process = document.querySelector('[data-process]');
  const processTrack = process && process.querySelector('.process__track');
  const processFill = process && process.querySelector('[data-process-fill]');
  const steps = process ? [...process.querySelectorAll('[data-step]')] : [];
  let stepStops = [];
  const hero = document.querySelector('[data-hero]');
  let heroBottom = 0;
  let ticking = false;
  let vh = window.innerHeight;
  let rich = false;

  const heroLogo = document.querySelector('[data-hero-logo]');
  const headerLogo = document.querySelector('.header__logo');
  const LOGO_GAP = 20;
  const LOGO_SCALE = 0.9; // animated logo at 90% of the 20px-to-20px box, centred in it

  const measure = () => {
    vh = window.innerHeight;
    if (hero) heroBottom = hero.offsetTop + hero.offsetHeight;
    // Desktop: the logo spans the hero from 20px below its top to 20px above its end,
    // centred on the portrait (its parent figure).
    if (heroLogo && hero) {
      if (window.innerWidth >= 1024) {
        const media = heroLogo.parentElement.getBoundingClientRect();
        const vb = heroLogo.viewBox.baseVal;
        const box = hero.offsetHeight - LOGO_GAP * 2;
        const h = box * LOGO_SCALE;
        const top = hero.getBoundingClientRect().top + LOGO_GAP + (box - h) / 2;
        heroLogo.style.top = `${(top - media.top).toFixed(1)}px`;
        heroLogo.style.height = `${h}px`;
        heroLogo.style.width = `${(h * vb.width / vb.height).toFixed(1)}px`;
      } else {
        heroLogo.style.top = heroLogo.style.height = heroLogo.style.width = '';
      }
      // Put the apex of the "A" right above the centre of the head.
      const HEAD_X = 0.483; // head centre, as a fraction of the portrait width (measured from the cutout)
      const APEX_X = (1053 - 5) / 1936; // apex of the mark, as a fraction of the logo's viewBox width
      const mediaW = heroLogo.parentElement.offsetWidth;
      heroLogo.style.left = `${(mediaW * HEAD_X - heroLogo.getBoundingClientRect().width * APEX_X).toFixed(1)}px`;
      heroLogo.style.transform = 'none';
    }
    rich = !reduceMotion.matches && finePointer.matches && window.innerWidth >= 1024;
    if (!processTrack) return;
    const t = processTrack.getBoundingClientRect();
    const horizontal = window.innerWidth >= 900;
    stepStops = steps.map((s) => {
      const d = s.querySelector('.step__dot').getBoundingClientRect();
      return horizontal ? (d.left - t.left) / t.width : (d.top - t.top) / t.height;
    });
    if (!rich) parallax.forEach(({ el }) => { el.style.transform = ''; });
  };

  const update = () => {
    ticking = false;
    const y = window.scrollY;

    // Header stays pinned; it only gains a backdrop once the page moves
    header.classList.toggle('is-scrolled', y > 24);

    // Header logo: large at the top, back to its normal size over the first ~160px of scroll
    if (headerLogo) {
      const maxScale = window.innerWidth >= 1024 ? 2.4 : 1.6;
      const s = 1 + (maxScale - 1) * (1 - clamp(y / 160));
      headerLogo.style.transform = s > 1.001 ? `scale(${s.toFixed(3)})` : '';
    }
    header.classList.toggle('is-on-dark', !!hero && y < heroBottom - header.offsetHeight / 2);

    // WhatsApp
    wa.classList.toggle('is-visible', y > vh * 0.75 && endZones.size === 0);

    // Parallax (desktop, fine pointer, motion allowed)
    if (rich) {
      parallax.forEach(({ el, f }) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const offset = (r.top + r.height / 2 - vh / 2) * -f;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
    }

    // Welcome section opens from an inset frame to full-bleed
    if (welcome) {
      let inset = 0;
      if (!reduceMotion.matches && window.innerWidth >= 768) {
        const r = welcome.getBoundingClientRect();
        inset = clamp((r.top - vh * 0.1) / (vh * 0.8));
      }
      welcome.style.setProperty('--inset', inset.toFixed(3));
    }

    // Process line progress
    if (processTrack) {
      const r = processTrack.getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (vh * 0.3 + r.height));
      processFill.parentElement.style.setProperty('--p', p.toFixed(3));
      steps.forEach((s, i) => s.classList.toggle('is-active', p >= stepStops[i] - 0.001));
    }

    // Psicoterapia statement: words light up while reading
    wordGroups.forEach((g) => {
      const r = g.el.getBoundingClientRect();
      const p = reduceMotion.matches ? 1 : clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35));
      const lit = Math.round(p * g.words.length);
      if (lit === g.lit) return;
      g.words.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
      g.lit = lit;
    });
  };

  function requestTick() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  measure();
  update();
  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', () => { measure(); requestTick(); }, { passive: true });
  window.addEventListener('load', () => { measure(); requestTick(); });

  /* ---------- Misc ---------- */
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
