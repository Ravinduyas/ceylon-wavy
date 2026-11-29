// =========================================================
// Ceylon Wave — shared site script (all pages)
// =========================================================

// Set your WhatsApp number here, digits only with country code (e.g. 94771234567).
const WHATSAPP_NUMBER = "";

(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // ---------- Loader: full logo loader on the first visit, quick fade after ----------
  const seen = sessionStorage.getItem('cw-seen');
  if (seen) body.classList.add('quick');
  sessionStorage.setItem('cw-seen', '1');
  const start = performance.now(), minTime = seen ? 0 : 600;
  const done = () => setTimeout(() => body.classList.add('loaded'), Math.max(0, minTime - (performance.now() - start)));
  if (document.readyState === 'complete') done(); else addEventListener('load', done);
  setTimeout(() => body.classList.add('loaded'), 3000);
  addEventListener('pageshow', e => { if (e.persisted) body.classList.remove('leaving'); });

  // ---------- Page transitions: fade out before going to another page ----------
  if (!reduce) {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a || a.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (!/\.html$|\/$/.test(url.pathname)) return;
      e.preventDefault();
      body.classList.add('leaving');
      setTimeout(() => { location.href = url.href; }, 380);
    });
  }

  // ---------- Active nav link for the current page ----------
  const page = location.pathname.split('/').pop() || 'index.html';
  $$('nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page) a.setAttribute('aria-current', 'page');
  });

  // ---------- Wrap card photos so they can zoom on hover ----------
  $$('.card > img').forEach(img => {
    const w = document.createElement('div'); w.className = 'zoom';
    img.replaceWith(w); w.appendChild(img);
  });

  // ---------- Scroll reveal ----------
  const groups = [
    ['.head', 'up'], ['.camp .txt', 'left'], ['.camp .pic', 'wipe'],
    ['.pillars > div', 'up', 1], ['.day', 'up', 1],
    ['.incl > div:first-child', 'left'], ['.card', 'up', 1],
    ['.pk > div', 'up', 1], ['.rooms .txt', 'left'], ['.rlist > div', 'zoom', 1],
    ['.spots .pic', 'wipe'], ['.slist > div', 'right', 1],
    ['.team > div', 'up', 1], ['.steps > div', 'up', 1], ['.rev blockquote', 'up', 1],
    ['.faq > div:first-child', 'left'], ['details', 'up', 1],
    ['.contact .form', 'left'], ['.contact .info', 'right'], ['.fgrid > div', 'up', 1],
    ['.split > *:first-child', 'left'], ['.split > *:last-child', 'right'],
    ['.feat > div', 'up', 1], ['.tl li', 'left', 1], ['.cta', 'zoom'],
    ['.room', 'up', 1], ['.spot', 'up', 1], ['.rule', 'up', 1], ['.addon', 'up', 1],
    ['.stats > div', 'up', 1], ['.path li', 'up', 1], ['.quote', 'zoom'],
    ['.compare-wrap', 'up'], ['.quiz', 'up'], ['.season', 'up'], ['.map', 'zoom'], ['.pack', 'up']
  ];
  const els = new Set();
  groups.forEach(([sel, fx, stagger]) => {
    $$(sel).forEach(el => {
      if (el.closest('.hero, .ph')) return;
      if (!el.dataset.reveal) el.dataset.reveal = fx;
      if (stagger) el.style.setProperty('--d', ([...el.parentNode.children].indexOf(el) % 8) * 0.09 + 's');
      els.add(el);
    });
  });
  $$('[data-reveal]').forEach(el => els.add(el));
  if (reduce || !('IntersectionObserver' in window)) els.forEach(el => el.classList.add('in'));
  else {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
  }

  // ---------- Count-up numbers ----------
  const countUp = el => {
    const end = +el.dataset.count; if (reduce) return;
    let i = 0; const n = 40; el.textContent = '0';
    const id = setInterval(() => { i++; el.textContent = Math.round(end * (1 - Math.pow(1 - i / n, 3)));
      if (i >= n) { clearInterval(id); el.textContent = end; } }, 35);
  };
  $$('[data-count]').forEach(el => {
    if (el.closest('.hero, .ph')) {
      const wait = () => body.classList.contains('loaded') ? setTimeout(() => countUp(el), 500) : setTimeout(wait, 100);
      wait();
    } else if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { countUp(el); io.disconnect(); } }, { threshold: 0.6 });
      io.observe(el);
    }
  });

  // ---------- Header, progress bar, back to top, in-page active link ----------
  const header = $('header'), bar = $('#progress'), top = $('#totop');
  const links = $$('nav a[href^="#"]:not(.book)');
  const secs = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    header && header.classList.toggle('scrolled', y > 20);
    bar && (bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`);
    top && top.classList.toggle('show', y > innerHeight);
    let cur = null; secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.35) cur = s.id; });
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
    // Gentle parallax on page-hero photos
    if (!reduce) $$('.ph .bg').forEach(b => { b.style.transform = `translateY(${y * 0.25}px) scale(1.05)`; });
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  top && top.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  // ---------- Tabs (Your Week day-by-day, Rooms) ----------
  $$('[data-tabs]').forEach(box => {
    const btns = $$('[role="tab"]', box), panels = $$('[role="tabpanel"]', box);
    const show = i => {
      btns.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; });
      panels.forEach((p, j) => { p.hidden = i !== j; if (i === j) { p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); } });
    };
    btns.forEach((b, i) => {
      b.addEventListener('click', () => show(i));
      b.addEventListener('keydown', e => {
        const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (k) { e.preventDefault(); const n = (i + k + btns.length) % btns.length; btns[n].focus(); show(n); }
      });
    });
    show(0);
  });

  // ---------- Packing checklist (remembers ticks on this device) ----------
  $$('.checklist input[type="checkbox"]').forEach((c, i) => {
    const key = 'cw-pack-' + i;
    c.checked = localStorage.getItem(key) === '1';
    const upd = () => {
      const all = $$('.checklist input'), n = all.filter(x => x.checked).length;
      const out = $('#packcount'); if (out) out.textContent = `${n} / ${all.length} packed`;
      const fill = $('#packbar'); if (fill) fill.style.transform = `scaleX(${n / all.length})`;
    };
    c.addEventListener('change', () => { localStorage.setItem(key, c.checked ? '1' : '0'); upd(); });
    upd();
  });

  // ---------- Package finder quiz ----------
  const quiz = $('#quiz');
  if (quiz) {
    quiz.addEventListener('change', () => {
      const f = new FormData(quiz);
      if (!f.get('level') || !f.get('surf') || !f.get('vibe')) return;
      const score = { 'Surf & Yoga': 0, 'Easy Surf': 0, 'Full Surf': 0 };
      ({ new: ['Surf & Yoga', 'Easy Surf'], some: ['Easy Surf', 'Full Surf'], good: ['Full Surf'] })[f.get('level')].forEach(p => score[p] += 2);
      ({ little: ['Surf & Yoga'], daily: ['Easy Surf'], max: ['Full Surf'] })[f.get('surf')].forEach(p => score[p] += 3);
      ({ chill: ['Surf & Yoga'], explore: ['Easy Surf'], progress: ['Full Surf'] })[f.get('vibe')].forEach(p => score[p] += 2);
      const best = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];
      const why = { 'Surf & Yoga': 'A gentle mix of lessons and yoga, with plenty of time to rest.',
        'Easy Surf': 'Daily lessons with free time and a day trip to explore the coast.',
        'Full Surf': 'Two sessions most days and the most coaching, for the fastest progress.' }[best];
      const out = $('#quizresult');
      out.innerHTML = `<span class="eyebrow">Your match</span><h3>${best}</h3><p>${why}</p><a class="btn" href="index.html#contact">Ask about ${best}</a>`;
      out.classList.remove('pop'); void out.offsetWidth; out.classList.add('pop', 'on');
      $$('.pk > div').forEach(c => c.classList.toggle('match', c.dataset.pkg === best));
    });
  }

  // ---------- Surf spot map: hover/tap a pin to highlight the card ----------
  $$('.map [data-spot]').forEach(pin => {
    const card = document.getElementById(pin.dataset.spot);
    const on = v => { pin.classList.toggle('on', v); card && card.classList.toggle('lit', v); };
    pin.addEventListener('mouseenter', () => on(true));
    pin.addEventListener('mouseleave', () => on(false));
    pin.addEventListener('focus', () => on(true));
    pin.addEventListener('blur', () => on(false));
    pin.addEventListener('click', () => card && card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }));
  });

  // ---------- Booking form → WhatsApp ----------
  const form = $('#enquiry');
  if (form) {
    const pre = new URLSearchParams(location.search).get('package');
    if (pre) { const s = form.querySelector('[name="pkg"]'); [...s.options].forEach(o => o.selected = o.text === pre); }
    form.addEventListener('submit', e => {
      e.preventDefault();
      const f = new FormData(form);
      const text = `Hi Ceylon Wave! Booking enquiry:
Name: ${f.get('name')}
Guests: ${f.get('guests')}
Dates: ${f.get('from')} to ${f.get('to')}
Package: ${f.get('pkg')}
Level: ${f.get('level')}
${f.get('msg') ? 'Message: ' + f.get('msg') : ''}`;
      if (!WHATSAPP_NUMBER) { form.querySelector('button').textContent = 'WhatsApp number not set yet'; return; }
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    });
  }
})();
