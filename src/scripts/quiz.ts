// Səviyyə testi: səviyyə seç, 10 sualı həll et, nəticəni gör
import { LEVELS, RECOMMEND, type Question } from '../lib/levels';
import { wa } from '../lib/site';

const box = document.getElementById('quiz')!;
const names = Object.keys(LEVELS);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA = '<svg aria-hidden="true"><use href="#wa"/></svg>';
let level = '';
let answers: string[] = [];

// Düz cavab həmişə eyni yerdə olmasın
const mix = (q: Question, i: number) => {
  const o = q.slice(1);
  const k = (i * 2 + names.indexOf(level) + 1) % 3;
  return [...o.slice(k), ...o.slice(0, k)];
};
const setBar = (from: number, to: number) => {
  const bar = box.querySelector<HTMLElement>('.bar i')!;
  bar.style.width = `${from}%`;
  requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = `${to}%`; }));
};
const show = (html: string, focus: boolean) => {
  box.innerHTML = `<div class="quiz__in">${html}</div>`;
  if (!focus) return;
  box.querySelector<HTMLElement>('[tabindex]')?.focus({ preventScroll: true });
  const y = box.getBoundingClientRect().top;
  if (y < 80 || y > innerHeight * 0.6) scrollBy({ top: y - 96, behavior: reduce ? 'auto' : 'smooth' });
};
const open = (name: string) => { level = name; answers = []; render(true); };

function chooser(focus: boolean) {
  show(`<h3 tabindex="-1">Hansı səviyyəni yoxlayaq?</h3><div class="lvs">${names
    .map((k) => `<button type="button" data-l="${k}"><b>${k}</b><span><strong>${LEVELS[k][0]}</strong>${LEVELS[k][1]}</span></button>`).join('')}</div>`, focus);
  box.querySelectorAll<HTMLButtonElement>('[data-l]').forEach((b) => b.addEventListener('click', () => open(b.dataset.l!)));
}

function question(qs: Question[], i: number, back: boolean) {
  const opts = mix(qs[i], i);
  show(`<div class="bar"><i></i></div><p class="n">${level} testi, sual ${i + 1} / ${qs.length}</p><h3 lang="en" tabindex="-1">${qs[i][0]}</h3>
    <div class="op" lang="en">${opts.map((x) => `<button type="button">${x}</button>`).join('')}</div>
    <p class="bk"><button type="button" id="back">${i ? 'Əvvəlki sual' : 'Başqa səviyyə seç'}</button></p>`, true);
  setBar(((back ? i + 1 : Math.max(0, i - 1)) / qs.length) * 100, (i / qs.length) * 100);
  box.querySelectorAll<HTMLButtonElement>('.op button').forEach((b, n) => b.addEventListener('click', () => { answers.push(opts[n]); render(true); }));
  document.getElementById('back')!.addEventListener('click', () => {
    if (i) { answers.pop(); render(true, true); } else { level = ''; render(true); }
  });
}

function result(qs: Question[]) {
  const n = qs.length;
  const ok = qs.filter((q, i) => q[1] === answers[i]).length;
  const at = names.indexOf(level), up = names[at + 1], down = names[at - 1];
  let text: string, next: string | undefined;
  if (ok >= 8) {
    text = up ? `${level} səndə möhkəmdir. İndi ${up} testini yoxla.` : 'C1 səndə möhkəmdir. Bizə yaz, səninlə daha çətin mövzulara keçək.';
    next = up;
  } else if (ok >= 5) text = `Səviyyən ${level} ətrafındadır, amma bəzi mövzuları təkrar etmək lazımdır.`;
  else {
    text = down ? `${level} hələ bir az çətindir. ${down} testinə bax, orada daha rahat olacaqsan.` : 'Narahat olma, hamı buradan başlayır. Sıfırdan birlikdə başlayarıq.';
    next = down;
  }
  const course = RECOMMEND[ok >= 5 ? level : down || 'A1'];
  const wrong = qs.map((q, i) => [q, answers[i]] as const).filter(([q, a]) => q[1] !== a);
  const msg = `Salam! Saytda ${level} testini həll etdim, ${n} sualdan ${ok} düz cavab verdim. Mənə uyğun kurs haqqında danışmaq istəyirəm.`;
  show(`<div class="bar"><i></i></div><p class="n">${level} testinin nəticəsi</p>
    <p class="lv" tabindex="-1" aria-label="${n} sualdan ${ok} düz cavab"><span id="score">${reduce ? ok : 0}</span> / ${n}</p><h3>${text}</h3><p>Sənə uyğun kurs: <strong>${course}</strong></p>
    ${wrong.length ? `<details class="err"><summary>Səhvlərinə bax (${wrong.length})</summary><ul>${wrong.map(([q, a]) => `<li lang="en">${q[0].replace('___', `<b>${q[1]}</b>`)}<small>Sən seçdin: ${a}</small></li>`).join('')}</ul></details>` : ''}
    <div class="cta"><a class="btn" href="${wa(msg)}" target="_blank" rel="noopener">${WA}Nəticəni bizə göndər</a>${next ? `<button type="button" class="btn line" id="go">${next} testinə keç</button>` : ''}<button type="button" class="btn line" id="again">Səviyyə seç</button></div>`, true);
  setBar(((n - 1) / n) * 100, 100);
  document.getElementById('again')!.addEventListener('click', () => open(''));
  if (next) document.getElementById('go')!.addEventListener('click', () => open(next!));
  // Bal 0-dan nəticəyə qədər artır
  const score = document.getElementById('score')!;
  if (!reduce) {
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 900);
      score.textContent = String(Math.round(ok * (1 - (1 - p) ** 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}

function render(focus = false, back = false) {
  if (!level) return chooser(focus);
  const qs = LEVELS[level][2];
  return answers.length < qs.length ? question(qs, answers.length, back) : result(qs);
}
render();
