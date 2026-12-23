// Toxunma ekranlarında hover yoxdur. Əvəzinə səhifə sürüşdükcə ekranın ortasına gələn kart
// "is-mid" sinfi alır və kompüterdəki hover animasiyası işə düşür.
const CARDS = '.card, .sk article, .road li, .ph div, .te article';

export function startTouchHover() {
  if (!matchMedia('(hover: none)').matches) return;
  const cards = document.querySelectorAll<HTMLElement>(CARDS);
  const middle = new Set<Element>();

  // Ekranın ortasından keçən xətt. Növbəti kart ora çatana qədər əvvəlki açıq qalır, titrəmə olmur.
  const line = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? middle.add(e.target) : middle.delete(e.target)));
    if (middle.size) cards.forEach((c) => c.classList.toggle('is-mid', middle.has(c)));
  }, { rootMargin: '-52% 0px -47% 0px' });

  // Ekrandan tam çıxan kart bağlanır ki, qayıdanda animasiya yenidən oynasın
  const view = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) e.target.classList.remove('is-mid');
  }));

  cards.forEach((c) => { line.observe(c); view.observe(c); });
}
