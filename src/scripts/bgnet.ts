// Fonda zərif "şəbəkə": yavaş üzən nöqtələr və yaxın nöqtələri birləşdirən nazik xətlər.
// Hərəkəti azaltmaq seçilibsə, şəkil bir dəfə çəkilir və dayanır.
export function startBgNet(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LINK = 140;
  type P = { x: number; y: number; vx: number; vy: number; r: number };
  let pts: P[] = [];
  let w = 0, h = 0, raf = 0;
  let rgb = '255 140 10';

  const readColor = () => {
    rgb = getComputedStyle(document.documentElement).getPropertyValue('--net').trim() || rgb;
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(70, Math.max(22, Math.round((w * h) / 22000)));
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.4 + 0.8,
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d = Math.hypot(dx, dy);
        if (d < LINK) {
          ctx.strokeStyle = `rgb(${rgb} / ${(1 - d / LINK) * 0.3})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    ctx.fillStyle = `rgb(${rgb} / 0.55)`;
    for (const p of pts) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const step = () => {
    for (const p of pts) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
      if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
    }
    draw();
    raf = requestAnimationFrame(step);
  };

  const play = () => { if (!reduce && !raf) raf = requestAnimationFrame(step); };
  const pause = () => { cancelAnimationFrame(raf); raf = 0; };

  readColor();
  resize();
  draw();
  play();

  let t = 0;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = window.setTimeout(() => { resize(); draw(); }, 150);
  });
  document.addEventListener('visibilitychange', () => (document.hidden ? pause() : play()));
  // Tema dəyişəndə rəngi yenilə
  new MutationObserver(() => { readColor(); draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}
