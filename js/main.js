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

// Motion player. Videos never chain on their own: when one ends, the next one is loaded and waits behind the big Play button.
(() => {
  const video = document.getElementById('mdVideo');
  const list = document.getElementById('mdList');
  if (!video || !list) return;
  const clips = [...list.querySelectorAll('.clip')];
  const notes = [...document.querySelectorAll('#mdHow .how')];
  document.getElementById('mdPlayer').classList.toggle('single', clips.length < 2);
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
  const stage = document.getElementById('mdStage');
  document.getElementById('mdBigPlay').addEventListener('click', () => video.play().catch(() => {}));
  const sync = () => stage.classList.toggle('paused', video.paused);
  ['play', 'playing', 'pause', 'emptied', 'loadstart'].forEach(e => video.addEventListener(e, sync));
  sync();
  video.addEventListener('ended', () => {
    if (clips.length < 2) { video.currentTime = 0; return; }
    show(index + 1, false);
  });
})();
