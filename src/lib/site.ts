// Saytın məlumatları: nömrə, ünvan, kurslar, müəllimlər, suallar. Mətnləri buradan dəyişmək olar.
export const TEL = '994504968877';
export const TEL_TEXT = '+994 50 496 88 77';
export const INSTAGRAM = 'https://www.instagram.com/wordland_az/';
export const MAP = 'https://www.google.com/maps/search/?api=1&query=Qaraba%C4%9F%2097A%20Bak%C4%B1';

/** Hazır mesajla WhatsApp linki */
export const wa = (text: string) => `https://wa.me/${TEL}?text=${encodeURIComponent(text)}`;

/** public/ içindəki fayllar üçün ünvan (GitHub Pages alt-qovluğu ilə) */
export const asset = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

export const NAV: [string, string][] = [
  ['kurslar', 'Kurslar'], ['ielts', 'IELTS'], ['proqram', 'Proqram'],
  ['test', 'Test'], ['muellimler', 'Müəllimlər'], ['elaqe', 'Əlaqə'],
];

/** Ana səhifədə növbə ilə yazılan sözlər */
export const TYPED = ['ingiliscə danışaq', 'IELTS-ə hazırlaşaq', 'birlikdə kinoya baxaq', 'müsahibəyə hazırlaşaq'];

export const courseMessage = (name: string, form: string) =>
  `Salam! “${name}” paketi ilə maraqlanıram, dərslərə ${form} qoşulmaq istəyirəm. Qiyməti və saatları yaza bilərsiniz?`;

export const COURSES: { name: string; tone?: 'hot' | 'ink'; text: string }[] = [
  { name: 'IELTS', tone: 'hot', text: 'İmtahan gününü təyin etmisən, ya hələ fikirləşirsən, fərqi yoxdur. Dörd bölmənin hamısını işləyirik, vaxtı çatdırmağı da öyrənirsən.' },
  { name: 'Pre-IELTS', text: 'IELTS istəyirsən, amma ingiliscən hələ zəifdir? Əvvəl burada qrammatikanı və sözləri yığ, sonra IELTS-ə rahat keçərsən.' },
  { name: 'General English', text: 'Sıfırdan başlayırsan, ya da məktəbdə öyrəndiklərinin yarısı yadından çıxıb? Yerin buradır. Oxuyuruq, yazırıq, dinləyirik, danışırıq.' },
  { name: 'Situational English', tone: 'ink', text: 'Kafedə sifariş vermək, hava limanında yol soruşmaq, işdə özünü təqdim etmək. Həyatda nə lazım olursa, dərsdə onu danışırıq.' },
  { name: 'Doktorantura, magistr, abituriyent', text: 'Qəbulda ingilis dili səni narahat edir? Hansı imtahana hazırlaşdığını yaz, hazırlıq planını birlikdə quraq.' },
  { name: 'CV və Interview', text: 'Yaxşı iş tapmısan, CV-n isə hələ ingiliscə deyil? Onu birlikdə yazaq, sonra da müsahibə suallarına cavab verməyi məşq edək.' },
];

export const TEACHERS = [
  { name: 'Ləman', role: 'Situational English proqramının yaradıcısı', bubble: 'url(#ga)', letter: '#17120e' },
  { name: 'Səbinə', role: 'İngilis dilini əylənərək öyrədir', bubble: 'url(#go)', letter: '#fff' },
  { name: 'Bahadur', role: 'Native müəllimdir', bubble: '#17120e', letter: '#fff' },
];

export const PHRASES = [
  { en: 'put up with', az: 'dözmək', ex: 'I can’t put up with this noise.' },
  { en: 'could have', az: 'edə bilərdin, amma etmədin', ex: 'You could have called me.' },
  { en: 'should have', az: 'etməli idin, amma etməmisən', ex: 'You should have told me earlier.' },
  { en: 'must have', az: 'yəqin ki, etmisən', ex: 'You must have forgotten.' },
];

export const REVIEWS = [
  { text: '“Möhtəşəm tədris və gülərüz komanda.”', from: '“Niyə məhz Wordland?” videosuna şərh' },
  { text: '“İlk dəfə belə gözəl izah gördüm.”', from: 'Səbinə müəllimin film dərsinə şərh' },
  { text: '“English learning made fun.”', from: 'Situational English videosuna şərh' },
];

export const FAQ = [
  { q: 'Səviyyəmi bilmirəm, nə edim?', a: 'Heç nə, elə belə də yaz. Səninlə bir az danışıb səviyyəni özümüz müəyyən edəcəyik. İstəsən, əvvəlcə yuxarıdakı testi keç.' },
  { q: 'Hər şeyi başa düşürəm, amma danışa bilmirəm', a: 'Onda Situational English-ə bax. Bu proqramı Ləman müəllim hazırlayıb, dərsdə gündəlik həyatda qarşına çıxan söhbətləri danışırıq.' },
  { q: 'Bakıda deyiləm, online oxuya bilərəm?', a: 'Bəli. Harada yaşamağının fərqi yoxdur, online qoşul.' },
  { q: 'Pre-IELTS götürüm, yoxsa birbaşa IELTS?', a: 'Mətnləri oxuyanda çox çətinlik çəkirsənsə, Pre-IELTS-dən başlamaq daha rahat olar. Əmin deyilsənsə, yaz, səviyyənə baxıb deyək.' },
  { q: 'Dərslər neçəyədir?', a: 'Seçdiyin kursdan asılıdır. WhatsApp-da yaz, qiyməti deyək.' },
];
