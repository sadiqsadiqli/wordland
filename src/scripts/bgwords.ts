// Fonda ingiliscə ifadələr: bir az maili sətirlər növbə ilə sağa və sola yavaş-yavaş axır.
// "Hərəkəti azalt" seçilibsə, ifadələr yerində dayanır.
import { PHRASES } from '../lib/phrases';

type Row = { words: { text: string; x: number }[]; width: number; size: number; speed: number; shift: number; alpha: number; y: number };

export function startBgWords(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = getComputedStyle(document.documentElement);
  const rgb = css.getPropertyValue('--words').trim() || '214 104 0';
  const family = css.getPropertyValue('--font').trim() || 'sans-serif';
  const texts = PHRASES.map((p) => p[0]);
  const TILT = -0.12;
  let rows: Row[] = [];
  let w = 0, h = 0, raf = 0, last = 0;

  const font = (r: { size: number }) => `700 ${r.size}px ${family}`;

  const build = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth;
    h = innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const small = w < 700;
    const sizes = small ? [18, 26, 20, 23] : [24, 40, 28, 33];
    const alphas = [0.1, 0.07, 0.09, 0.075];
    const span = Math.hypot(w, h);
    rows = [];
    let next = 0;
    for (let i = 0, y = -span / 2; y < span / 2; i++) {
      const size = sizes[i % sizes.length];
      y += size * 2.3;
      const row: Row = { words: [], width: 0, size, alpha: alphas[i % alphas.length], y, shift: i * 137, speed: (i % 2 ? -1 : 1) * (7 + (i % 3) * 3) };
      ctx.font = font(row);
      // Sətir ekrandan uzun olsun ki, təkrarı görünməsin
      while (row.width < span + 300) {
        const text = texts[(next++ * 7) % texts.length];
        row.words.push({ text, x: row.width });
        row.width += ctx.measureText(text).width + size * 2;
      }
      rows.push(row);
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(TILT);
    const half = Math.hypot(w, h) / 2;
    for (const r of rows) {
      ctx.font = font(r);
      ctx.fillStyle = `rgb(${rgb} / ${r.alpha})`;
      const off = ((r.shift % r.width) + r.width) % r.width;
      for (const word of r.words) {
        const x = -half + ((word.x + off) % r.width);
        // Sətrin sonuna çatan ifadə əvvəldən də görünür, boşluq qalmır
        for (const px of [x, x - r.width]) if (px < half) ctx.fillText(word.text, px, r.y);
      }
    }
    ctx.restore();
  };

  const step = (t: number) => {
    const dt = Math.min(0.1, (t - last) / 1000);
    last = t;
    for (const r of rows) r.shift += r.speed * dt;
    draw();
    raf = requestAnimationFrame(step);
  };
  const play = () => { if (!reduce && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
  const pause = () => { cancelAnimationFrame(raf); raf = 0; };

  const start = () => { build(); draw(); play(); };
  // Şrift yüklənəndən sonra ölçülər düzgün hesablanır
  document.fonts.load('700 24px "Onest Variable"').then(start, start);

  let timer = 0;
  addEventListener('resize', () => {
    clearTimeout(timer);
    // Telefonda ünvan sətri gizlənəndə yalnız hündürlük dəyişir, yenidən qurmağa ehtiyac yoxdur
    timer = window.setTimeout(() => { if (innerWidth !== w || innerHeight > h) { build(); draw(); } }, 150);
  });
  document.addEventListener('visibilitychange', () => (document.hidden ? pause() : play()));
}
