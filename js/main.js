const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Sections fade in when they scroll into view.
if ('IntersectionObserver' in window && !calm) {
  document.documentElement.classList.add('js');
  const seen = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in');
      seen.unobserve(e.target);
    }
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => seen.observe(el));
}

// Header background + hero parallax.
const nav = document.getElementById('nav');
const onScroll = () => {
  nav.classList.toggle('solid', scrollY > 40);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Skills dropdown: caret toggles it (touch screens and the burger menu); hover also opens it on desktop.
const dd = document.getElementById('ddSkills');
if (dd) {
  const t = dd.querySelector('.dd-toggle');
  t.addEventListener('click', e => { e.stopPropagation(); const o = dd.classList.toggle('open'); t.setAttribute('aria-expanded', o); });
  document.addEventListener('click', e => { if (!dd.contains(e.target)) { dd.classList.remove('open'); t.setAttribute('aria-expanded', 'false'); } });
}

// Mobile menu.
const menu = document.getElementById('menu');
document.getElementById('burger').addEventListener('click', () => menu.classList.toggle('open'));
menu.addEventListener('click', e => { if (e.target.closest('a')) menu.classList.remove('open'); });

// Video players (one per Skills category). Videos never chain on their own: when one ends, the next one is loaded and waits behind the big Play button.
document.querySelectorAll('.player').forEach(player => {
  const video = player.querySelector('.stage video');
  const list = player.querySelector('.playlist');
  if (!video || !list) return;
  const stage = player.querySelector('.stage');
  const clips = [...list.querySelectorAll('.clip')];
  const notes = [...player.querySelectorAll('.hows .how')];
  player.classList.toggle('single', clips.length < 2);
  let index = 0;
  function show(i, play) {
    index = (i + clips.length) % clips.length;
    clips.forEach((c, n) => c.classList.toggle('active', n === index));
    notes.forEach((d, n) => { d.hidden = n !== index; });
    const c = clips[index];
    video.poster = c.dataset.poster;
    video.src = c.dataset.src;
    video.load();
    if (play) video.play().catch(() => {});
  }
  clips.forEach((c, n) => c.addEventListener('click', () => {
    if (n === index) { video.paused ? video.play().catch(() => {}) : video.pause(); }
    else show(n, true);
  }));
  player.querySelector('.bigplay').addEventListener('click', () => video.play().catch(() => {}));
  const sync = () => stage.classList.toggle('paused', video.paused);
  ['play', 'playing', 'pause', 'emptied', 'loadstart'].forEach(e => video.addEventListener(e, sync));
  sync();
  video.addEventListener('ended', () => {
    if (clips.length < 2) { video.currentTime = 0; return; }
    show(index + 1, false);
  });
});

// Skills accordion: one category open at a time; the menu links (#skill-...) open and scroll to their category.
(() => {
  const items = [...document.querySelectorAll('.acc-item')];
  if (!items.length) return;
  function setOpen(item, open) {
    item.classList.toggle('open', open);
    item.querySelector('.acc-head').setAttribute('aria-expanded', open);
    if (!open) item.querySelectorAll('video').forEach(v => v.pause());
  }
  function openItem(item, scroll) {
    setOpen(item, true);
    if (scroll) {
      item.scrollIntoView({ block: 'start' });
      setTimeout(() => item.scrollIntoView({ block: 'start', behavior: 'smooth' }), 380);
    }
  }
  items.forEach(item => item.querySelector('.acc-head').addEventListener('click', () => {
    item.classList.contains('open') ? setOpen(item, false) : openItem(item, false);
  }));
  function fromHash() {
    const id = location.hash === '#motion' ? '#skill-motion' : location.hash;
    const item = id.startsWith('#skill-') && document.querySelector(id);
    if (item && item.classList.contains('acc-item')) openItem(item, true);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#skill-"]');
    if (!a) return;
    e.preventDefault();
    history.replaceState(null, '', a.getAttribute('href'));
    fromHash();
  });
  addEventListener('hashchange', fromHash);
  fromHash();
})();

/* hero: stretch the text panel towards the photo, leaving a small gap */
(function () {
  var t = document.querySelector('.hero-text'), p = document.querySelector('.hero-text ~ .portrait, .portrait');
  if (!t || !p) return;
  function fit() {
    t.style.removeProperty('--ext');
    if (window.innerWidth <= 900) return;
    var gap = p.getBoundingClientRect().left - t.getBoundingClientRect().right;
    if (gap > 18) t.style.setProperty('--ext', (-(gap - 18)) + 'px');
  }
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
})();

/* with several tabs open, only one video plays at a time */
document.addEventListener('play', e => {
  if (e.target.tagName !== 'VIDEO') return;
  document.querySelectorAll('.acc-item video').forEach(v => { if (v !== e.target) v.pause(); });
}, true);

/* about: right edge flush with the photo frame in the hero */
(function () {
  var photo = document.querySelector('.photo'), grid = document.querySelector('.hero-grid'), solo = document.querySelector('.about-solo');
  if (!photo || !grid || !solo) return;
  function fit() {
    solo.style.removeProperty('--aext');
    if (window.innerWidth <= 900) return;
    var d = grid.getBoundingClientRect().right - photo.getBoundingClientRect().right;
    if (d > 0) solo.style.setProperty('--aext', d + 'px');
  }
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
})();

/* Show the "Download CV" button only when the PDF is actually on the site. */
(function () {
  const b = document.getElementById('cv-btn');
  if (!b) return;
  fetch(b.getAttribute('href'), { method: 'HEAD' })
    .then(r => { if (r.ok) b.hidden = false; })
    .catch(() => {});
})();
