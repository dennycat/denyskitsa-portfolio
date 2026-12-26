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

// Background: three layers of glossy skyscrapers, painted once per resize and moved a little on scroll.
(() => {
  const root = document.getElementById('city');
  const layers = [...root.querySelectorAll('canvas')];
  const cfg = [
    { w: [38, 84],  h: [0.22, 0.52], rgb: [30, 44, 66],  glass: 0.45, win: 0.5,  lit: 0.03, gap: [0, 2] },
    { w: [52, 112], h: [0.26, 0.62], rgb: [40, 60, 88],  glass: 0.75, win: 0.8,  lit: 0.05, gap: [0, 10] },
    { w: [76, 170], h: [0.16, 0.5],  rgb: [50, 72, 104], glass: 1,    win: 1,    lit: 0.05, gap: [60, 300] },
  ];
  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const rgba = (c, a, k = 1) => `rgba(${Math.min(255, c[0] * k) | 0},${Math.min(255, c[1] * k) | 0},${Math.min(255, c[2] * k) | 0},${a})`;

  function tower(g, R, c, x, y, w, h, L) {
    // Glass body: darker edges, lighter middle, like a curved facade.
    const body = g.createLinearGradient(x, 0, x + w, 0);
    body.addColorStop(0, rgba(c, 1, 0.7)); body.addColorStop(0.35, rgba(c, 1, 1.35)); body.addColorStop(0.7, rgba(c, 1, 0.95)); body.addColorStop(1, rgba(c, 1, 0.6));
    g.fillStyle = body; g.fillRect(x, y, w, h);
    // Sky reflection fading down the facade.
    const sky = g.createLinearGradient(0, y, 0, y + h * 0.7);
    sky.addColorStop(0, `rgba(205,225,250,${0.30 * L.glass})`); sky.addColorStop(1, 'rgba(205,225,250,0)');
    g.fillStyle = sky; g.fillRect(x, y, w, h);
    // Windows: a grid, or long horizontal glass bands.
    if (L.win > 0.45) {
      const band = R() < 0.4;
      const cw = band ? w - 6 : 5 + (R() * 3 | 0), ch = band ? 4 : 7 + (R() * 3 | 0), gx = band ? 0 : 3, gy = band ? 5 : 4;
      const cols = band ? 1 : Math.max(1, Math.floor((w - 6) / (cw + gx)));
      const ox = x + (w - cols * (cw + gx) + gx) / 2;
      for (let yy = y + 8; yy < y + h - 6; yy += ch + gy) for (let i = 0; i < cols; i++) {
        const r = R();
        g.fillStyle = r < L.lit ? 'rgba(235,244,255,0.62)' : r < 0.78 ? rgba([170, 205, 240], 0.07 + R() * 0.1) : 'rgba(0,0,0,0.22)';
        g.fillRect(band ? x + 3 : ox + i * (cw + gx), yy, cw, ch);
      }
    }
    // Bright specular edges.
    g.fillStyle = `rgba(225,238,255,${0.55 * L.glass})`; g.fillRect(x, y, 1.2, h);
    g.fillStyle = `rgba(225,238,255,${0.35 * L.glass})`; g.fillRect(x, y, w, 1.2);
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(x + w - 1, y, 1, h);
  }

  function paint(canvas, L, seed) {
    const dpr = Math.min(devicePixelRatio || 1, 1.5), W = innerWidth, H = Math.round(innerHeight * 1.3);
    canvas.width = W * dpr; canvas.height = H * dpr;
    const g = canvas.getContext('2d'); g.scale(dpr, dpr);
    const R = rng(seed);
    for (let x = -30; x < W + 30;) {
      const w = L.w[0] + R() * (L.w[1] - L.w[0]);
      const h = H * (L.h[0] + R() * (L.h[1] - L.h[0]));
      const c = L.rgb.map(v => v * (0.85 + R() * 0.35));
      tower(g, R, c, x, H - h, w, h, L);
      if (R() < 0.45) { // stepped crown
        const cw = w * (0.5 + R() * 0.25), ch = h * (0.1 + R() * 0.12);
        tower(g, R, c, x + (w - cw) / 2, H - h - ch, cw, ch, L);
        if (R() < 0.6) { g.fillStyle = rgba(c, 1, 1.6); g.fillRect(x + w / 2 - 0.8, H - h - ch - 26 - R() * 40, 1.6, 70); }
      }
      x += w + L.gap[0] + R() * (L.gap[1] - L.gap[0]);
    }
  }

  let docH = 1;
  function build() { layers.forEach((c, i) => paint(c, cfg[i], 7 + i * 101)); docH = Math.max(1, document.documentElement.scrollHeight - innerHeight); move(); }
  function move() {
    const p = Math.min(1, scrollY / docH);
    layers.forEach(c => { c.style.transform = `translateY(${-p * innerHeight * 0.28 * c.dataset.depth}px)`; });
  }
  addEventListener('scroll', move, { passive: true });
  let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(build, 150); });
  build();
  addEventListener('load', build);
})();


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
