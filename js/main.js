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

// Mobile menu.
const menu = document.getElementById('menu');
document.getElementById('burger').addEventListener('click', () => menu.classList.toggle('open'));
menu.addEventListener('click', e => { if (e.target.closest('a')) menu.classList.remove('open'); });

// Random lightning over the hero.
const flash = document.getElementById('flash');
function strike() {
  if (!document.hidden && scrollY < innerHeight) {
    flash.style.setProperty('--fx', 15 + Math.random() * 70 + '%');
    flash.classList.remove('on');
    void flash.offsetWidth;
    flash.classList.add('on');
  }
  setTimeout(strike, 2500 + Math.random() * 6000);
}
if (!calm) setTimeout(strike, 1500);

// Starfield behind the page.
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];
function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  stars = Array.from({ length: Math.min(260, innerWidth * innerHeight / 6500) }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.3 + 0.3,
    v: Math.random() * 0.12 + 0.02,
    p: Math.random() * Math.PI * 2
  }));
  if (calm) draw(0);
}
function draw(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#bcd6ff';
  for (const s of stars) {
    s.y = (s.y + s.v) % canvas.height;
    ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t / 900 + s.p);
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  if (!calm) requestAnimationFrame(draw);
}
addEventListener('resize', resize);
resize();
if (!calm) requestAnimationFrame(draw);


// Motion player. Videos never chain on their own: when one ends, the next is loaded and waits behind the big Play button.
(() => {
  const video = document.getElementById('mdVideo');
  const stage = document.getElementById('mdStage');
  const list = document.getElementById('mdList');
  if (!video || !list) return;
  const clips = [...list.querySelectorAll('.clip')];
  const notes = [...document.querySelectorAll('#mdHow .how')];
  document.getElementById('mdPlayer').classList.toggle('single', clips.length < 2);
  let index = 0;
  function show(i, play) {
    index = (i + clips.length) % clips.length;
    stage.classList.remove('next');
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
  document.getElementById('mdBigPlay').addEventListener('click', () => video.play().catch(() => {}));
  document.getElementById('mdNextLabel').addEventListener('click', () => video.play().catch(() => {}));
  const sync = () => stage.classList.toggle('paused', video.paused);
  ['play', 'playing', 'pause', 'emptied', 'loadstart'].forEach(e => video.addEventListener(e, sync));
  video.addEventListener('ended', () => {
    if (clips.length < 2) { video.currentTime = 0; return; }
    show(index + 1, false); stage.classList.add('next');
  });
  video.addEventListener('play', () => stage.classList.remove('next'));
  sync();
})();
