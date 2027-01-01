/* Langue, projets, fenêtre de projet, copie de l'email. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const UI = {
    fr: { concept: 'Projet concept, sans client', copied: 'Adresse copiée.', manual: "Copie impossible ici. Sélectionnez l'adresse à la main.", nav: 'Navigation', lang: 'Langue' },
    en: { concept: 'Concept project, no client', copied: 'Address copied.', manual: 'Could not copy here. Please select the address by hand.', nav: 'Navigation', lang: 'Language' }
  };
  const store = { get: () => { try { return localStorage.getItem('lang'); } catch { return null; } }, set: v => { try { localStorage.setItem('lang', v); } catch {} } };
  let lang = store.get() || (/^(fr|ar)/i.test(navigator.language) ? 'fr' : 'en');
  const t = v => v == null ? '' : typeof v === 'string' ? v : v[lang] || v.fr || '';
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

  /* ----- Langue ----- */
  const texts = [...document.querySelectorAll('[data-en]')];
  for (const n of texts) n.dataset.fr = n.textContent.trim().replace(/\s+/g, ' ');
  function setLang(next) {
    lang = next; store.set(next);
    document.documentElement.lang = next;
    for (const n of texts) n.textContent = n.dataset[next];
    for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === next);
    document.querySelector('nav').setAttribute('aria-label', UI[next].nav);
    document.querySelector('.lang').setAttribute('aria-label', UI[next].lang);
    $('copied').textContent = '';
    renderGrid();
    if ($('case').open) fillCase();
  }
  for (const b of document.querySelectorAll('[data-lang]')) b.addEventListener('click', () => setLang(b.dataset.lang));

  /* ----- Grille des projets ----- */
  const isVideo = src => /\.(mp4|webm)$/i.test(src);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clip = (src, alt, poster) => { const v = el('video', { src, muted: true, loop: true, autoplay: !calm, playsInline: true, preload: calm ? 'none' : 'auto' }); if (poster) v.poster = poster; v.setAttribute('aria-label', alt); return v; };
  // Les projets rangés par catégorie. Une catégorie inconnue tombe dans « Autres projets ».
  const known = new Set(CATEGORIES.map(c => c.id));
  const GROUPS = [...CATEGORIES, { id: 'autres', title: { fr: 'Autres projets', en: 'Other work' } }]
    .map(c => ({ ...c, list: PROJECTS.filter(p => (known.has(p.category) ? p.category : 'autres') === c.id) }))
    .filter(c => c.list.length);
  const LIST = GROUPS.flatMap(c => c.list); // l'ordre de la page, aussi pour précédent et suivant
  function cardNode(p) {
    const visual = isVideo(p.cover) ? clip(p.cover, t(p.alt), p.poster) : el('img', { src: p.cover, alt: t(p.alt), loading: 'lazy', decoding: 'async', width: 1600, height: 1200 });
    const link = el('a', { href: '#' + p.id },
      el('div', { className: 'cover' }, visual),
      el('div', { className: 'cap' }, el('h4', { textContent: t(p.title) }), el('span', { textContent: t(p.service) + (p.concept ? ' (concept)' : '') })));
    const card = el('article', { className: 'card' }, link);
    tilt(card);
    return card;
  }
  function renderGrid() {
    $('grid').replaceChildren(...GROUPS.map(g => {
      const title = el('h3', { id: 't-' + g.id, textContent: t(g.title) });
      const group = el('section', { className: 'group', id: 'g-' + g.id }, title, el('div', { className: 'grid' }, ...g.list.map(cardNode)));
      group.setAttribute('aria-labelledby', title.id);
      group.style.setProperty('--n', Math.min(3, g.list.length)); // colonnes occupées, sur trois
      return group;
    }));
    $('jump').replaceChildren(...GROUPS.map(g => el('li', {}, el('a', { href: '#g-' + g.id, textContent: t(g.title) }))));
    $('work-note').hidden = !PROJECTS.some(p => p.concept);
  }
  const fine = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches;
  function tilt(card) {
    if (!fine) return;
    const set = (x, y) => {
      card.style.setProperty('--ry', x * 9 + 'deg'); card.style.setProperty('--rx', -y * 9 + 'deg');
      card.style.setProperty('--mx', -x * 2.4 + '%'); card.style.setProperty('--my', -y * 2.4 + '%');
    };
    card.addEventListener('pointermove', e => { const b = card.getBoundingClientRect(); set((e.clientX - b.left) / b.width - .5, (e.clientY - b.top) / b.height - .5); });
    card.addEventListener('pointerleave', () => set(0, 0));
  }

  /* ----- Page d'un projet ----- */
  let current = 0;
  const dialog = $('case');
  function mediaNode(m) {
    const alt = t(m.alt);
    if (m.video) { const v = el('video', { src: m.video, controls: true, playsInline: true, preload: 'metadata' }); if (m.poster) v.poster = m.poster; v.setAttribute('aria-label', alt); return v; }
    if (m.youtube) return el('iframe', { src: 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(m.youtube), title: alt, allowFullscreen: true, loading: 'lazy', referrerPolicy: 'strict-origin-when-cross-origin' });
    if (m.vimeo) return el('iframe', { src: 'https://player.vimeo.com/video/' + encodeURIComponent(m.vimeo), title: alt, allowFullscreen: true, loading: 'lazy' });
    if (m.page) return el('iframe', { src: m.page + '?lang=' + lang, title: alt, className: 'live' });
    if (m.pair) return el('figure', { className: 'pair' }, el('figcaption', { textContent: t(m.label) }), ...m.pair.map(mediaNode));
    if (m.row) return el('div', { className: 'row' }, ...m.row.map(mediaNode));
    const img = el('img', { src: m.image, alt, loading: 'lazy' });
    if (m.size) { [img.width, img.height] = m.size; img.style.setProperty('--r', m.size[0] / m.size[1]); }
    return img;
  }
  function fillCase() {
    const p = LIST[current], n = LIST.length;
    $('case-type').textContent = t(p.service);
    $('case-title').textContent = t(p.title);
    $('case-intro').textContent = t(p.intro);
    $('case-status').textContent = p.concept ? UI[lang].concept : t(p.credit);
    const media = p.media || [], live = media.length && !media[0].image; // un film, un outil ou une paire d'affiches passe avant la couverture
    const cover = live ? [] : [isVideo(p.cover) ? clip(p.cover, t(p.alt), p.poster) : el('img', { src: p.cover, alt: t(p.alt) })];
    $('case-media').replaceChildren(...cover, ...media.map(mediaNode));
    $('case-notes').replaceChildren(...(p.notes || []).map(x => el('section', {}, el('h3', { textContent: t(x.title) }), el('p', { textContent: t(x.text) }))));
    $('case-prev').textContent = '← ' + t(LIST[(current + n - 1) % n].title);
    $('case-next').textContent = t(LIST[(current + 1) % n].title) + ' →';
  }
  function route() {
    const i = LIST.findIndex(p => '#' + p.id === location.hash);
    if (i < 0) { if (dialog.open) dialog.close(); return; }
    current = i; fillCase();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    $('case-title').focus({ preventScroll: true });
  }
  const go = id => { history.replaceState(null, '', '#' + id); route(); };
  $('grid').addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); history.pushState({ grid: true }, '', a.getAttribute('href')); route();
  });
  $('case-prev').addEventListener('click', () => go(LIST[(current + LIST.length - 1) % LIST.length].id));
  $('case-next').addEventListener('click', () => go(LIST[(current + 1) % LIST.length].id));
  $('case-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    $('case-media').replaceChildren(); // arrête les vidéos
    if (LIST.some(p => '#' + p.id === location.hash)) history.replaceState(null, '', location.pathname + location.search);
    $('grid').querySelectorAll('a')[current]?.focus({ preventScroll: true });
  });
  addEventListener('popstate', route);
  addEventListener('hashchange', route);

  /* ----- Barre du haut ----- */
  const links = [...document.querySelectorAll('nav a')];
  const bar = document.querySelector('.top');
  const onScroll = () => {
    bar.classList.toggle('scrolled', scrollY > innerHeight * .6);
    let here = null;
    for (const a of links) if (document.querySelector(a.hash).getBoundingClientRect().top < innerHeight * .45) here = a;
    for (const a of links) a === here ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  };
  addEventListener('scroll', onScroll, { passive: true });

  /* ----- Email ----- */
  $('copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('mail').textContent); $('copied').textContent = UI[lang].copied; }
    catch { $('copied').textContent = UI[lang].manual; }
  });
  $('year').textContent = new Date().getFullYear();

  setLang(lang);
  onScroll();
  route();
})();
