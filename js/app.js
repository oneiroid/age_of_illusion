'use strict';

(function () {
  const $ = id => document.getElementById(id);
  const stage = $('stage');
  const controls = $('controls');
  const nav = $('nav');
  const list = window.ILLUSIONS;

  // Collapsible nav groups; the default section starts open and is the only one numbered.
  // The others sit below it in smaller type, and arrow keys stay inside the current section.
  const DEFAULT_SECTION = 'visual';
  const SECTIONS = { visual: ['Visual', 'Зрение'], mind: ['Mind', 'Разум'], ear: ['Hearing', 'Слух'] };
  const LANG_KEY = 'lang';
  const LABELS = {
    en: { howto: 'How to view', expect: 'What happens', why: 'Why it happens' },
    ru: { howto: 'Задание', expect: 'Что произошло', why: 'Почему так' },
  };
  const SECTION_LABELS = {
    mind: { en: { howto: 'Task', expect: 'What happened' } },
    ear: { en: { howto: 'How to listen' }, ru: { howto: 'Как слушать' } },
  };

  let current = -1;
  let cleanup = null;
  let mountId = 0;

  const sectionOf = il => il.section || DEFAULT_SECTION;
  const langOf = il => il.lang || window.LANG;
  const textOf = il => (!il.lang && window.LANG === 'ru' ? { ...il, ...il.ru } : il);
  const groups = {};
  const sectionNames = {};

  function group(key) {
    if (groups[key]) return groups[key];
    const count = list.filter(il => sectionOf(il) === key).length;
    const items = h('div', { className: 'nav-items' });
    sectionNames[key] = h('span');
    const minor = key !== DEFAULT_SECTION;
    nav.append(h('details', { className: minor ? 'nav-group nav-group-minor' : 'nav-group', open: !minor },
      h('summary', { className: 'stamp' }, sectionNames[key], h('span', { className: 'nav-count' }, count)),
      items));
    return groups[key] = items;
  }

  const sectionList = key => list.map((il, i) => i).filter(i => sectionOf(list[i]) === key);
  const mainList = sectionList(DEFAULT_SECTION);

  const buttons = list.map((il, i) => {
    const b = h('button', { type: 'button', className: 'nav-item', onclick: () => show(i) });
    group(sectionOf(il)).append(b);
    return b;
  });

  const langButtons = [...$('lang').querySelectorAll('button')];
  langButtons.forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  function initialLang() {
    let saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    if (saved === 'en' || saved === 'ru') return saved;
    return (navigator.language || '').toLowerCase().startsWith('ru') ? 'ru' : 'en';
  }

  function renderChrome() {
    document.documentElement.lang = window.LANG;
    $('brand').textContent = tr('Illusions', 'Иллюзии');
    $('fullscreen-label').textContent = tr('Fullscreen', 'Во весь экран');
    $('fullscreen').title = tr('Fullscreen (F)', 'Во весь экран (F)');
    $('keys-or').textContent = tr('or', 'или');
    $('keys-switch').textContent = tr('switch', 'выбор');
    nav.setAttribute('aria-label', tr('Illusions', 'Иллюзии'));
    for (const key in sectionNames) sectionNames[key].textContent = tr(...SECTIONS[key]);
    buttons.forEach((b, i) => {
      const n = mainList.indexOf(i);
      b.innerHTML = (n < 0 ? '' : `<span>${n + 1}</span>`) + textOf(list[i]).title;
    });
    langButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === window.LANG)));
    if (current >= 0) setDocumentTitle();
  }

  function setDocumentTitle() {
    document.title = `${textOf(list[current]).title} — ${tr('Illusions', 'Иллюзии')}`;
  }

  // Illusions fixed to one language keep running; the rest restart in the new language.
  function setLang(lang) {
    if (lang === window.LANG) return;
    window.LANG = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    renderChrome();
    if (list[current].lang) return;
    const i = current;
    current = -1;
    show(i);
  }

  function show(i) {
    if (i === current) return;
    if (cleanup) cleanup();
    stage.replaceChildren();
    controls.replaceChildren();
    current = i;

    const il = list[i];
    const text = textOf(il);
    const peers = sectionList(sectionOf(il));
    $('index').textContent = `${peers.indexOf(i) + 1} / ${peers.length}`;
    $('title').textContent = text.title;
    $('credit').textContent = text.credit;
    $('howto').textContent = text.howto;
    $('expect').textContent = text.expect;
    const lang = langOf(il);
    stage.lang = $('panel').lang = lang;
    const labels = { ...LABELS[lang], ...SECTION_LABELS[sectionOf(il)]?.[lang] };
    for (const k in labels) $(k + '-h').textContent = labels[k];
    // Gated illusions keep the outcome hidden until the module calls reveal().
    $('expect-wrap').hidden = $('why').hidden = !!il.gated;
    clamp('howto');
    clamp('expect');
    $('why').open = false;
    $('why-body').replaceChildren(...text.why.map(t => {
      const p = document.createElement('p');
      p.textContent = t;
      return p;
    }));
    buttons.forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
    buttons[i].closest('details').open = true;
    buttons[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    setDocumentTitle();

    const id = ++mountId;
    const reveal = () => {
      if (id !== mountId) return;
      $('expect-wrap').hidden = $('why').hidden = false;
      clamp('expect');
    };
    cleanup = il.mount(stage, controls, { reveal });
    $('controls-wrap').hidden = controls.childElementCount === 0;

    if (location.hash.slice(1) !== il.id) history.replaceState(null, '', '#' + il.id);
  }

  // Long panel text shows its first lines; More opens the rest. Measured only while visible.
  function clamp(key) {
    const p = $(key), more = $(key + '-more');
    p.classList.remove('open');
    more.hidden = !p.offsetParent || p.scrollHeight <= p.clientHeight + 1;
    more.textContent = tr('More', 'Ещё');
  }

  for (const key of ['howto', 'expect']) {
    $(key + '-more').addEventListener('click', () => {
      const open = $(key).classList.toggle('open');
      $(key + '-more').textContent = open ? tr('Less', 'Меньше') : tr('More', 'Ещё');
    });
  }

  window.addEventListener('resize', () => {
    for (const key of ['howto', 'expect']) if (!$(key).classList.contains('open')) clamp(key);
  });

  // Next or previous item within the current section, wrapping round.
  function step(d) {
    const peers = sectionList(sectionOf(list[current]));
    const k = peers.indexOf(current);
    show(peers[(k + d + peers.length) % peers.length]);
  }

  function fromHash() {
    const i = list.findIndex(il => il.id === location.hash.slice(1));
    return i < 0 ? 0 : i;
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else stage.requestFullscreen?.();
  }

  $('fullscreen').addEventListener('click', toggleFullscreen);
  window.addEventListener('hashchange', () => show(fromHash()));

  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target instanceof HTMLInputElement && e.target.type === 'text') return;
    const inInput = e.target instanceof HTMLInputElement;
    if (e.key === 'ArrowRight' && !inInput) step(1);
    else if (e.key === 'ArrowLeft' && !inInput) step(-1);
    else if (/^[1-9]$/.test(e.key) && Number(e.key) <= mainList.length) show(mainList[Number(e.key) - 1]);
    else if (e.code === 'KeyF') toggleFullscreen();
  });

  window.LANG = initialLang();
  renderChrome();
  show(fromHash());
})();
