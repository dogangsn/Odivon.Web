import { localized } from './i18n.ts';

const baseMessages = {
  tr: {
    lang: 'Dil seçimi', nav: 'Ana menü', home: 'Odivon ana sayfa', skip: 'İçeriğe geç',
    products: 'Ürünler', about: 'Hakkımızda', contact: 'İletişim', approach: 'Yaklaşımımız',
    explore: 'Ürünleri keşfet', meet: 'Odivon’u tanı',
    eyebrow: 'BAĞIMSIZ ÜRÜNLER. TEK İMZA.',
    hero: ['Yazılımın', 'tek bir dünyası', 'yok.'],
    intro: 'Finanstan eğitime, çiftlikten kliniğe uzanan kullanıma açık ürünler. Her biri başka bir ihtiyaca odaklanır; hepsi Odivon imzasını taşır.',
    liveProof: 'Kullanıma açık ürün',
    proofNote: 'Her birini kendi uygulamasında keşfet.',
    scroll: 'DAHA FAZLASINI KEŞFET',
    tickerLabel: 'Odivon ürün ailesi',
    strip: ['OdivonFaturaPro', 'OdivonGYM', 'OdivonFARM', 'OdivonSchool', 'OdivonVET'],
    aboutLabel: '01 — ODIVON’U TANI',
    aboutTitle: ['Birbirinden farklı.', 'Aynı derecede odaklı.'],
    aboutText: 'Odivon, farklı alanların kendine özgü problemlerine odaklanan bir yazılım ürünleri ailesi. Her ürünü, kullanıcısının günlük işine gerçekten katkı sunması için geliştiriyoruz.',
    aboutNote: 'Tek bir alana sığmayan, her alanda işini bilen ürünler.',
    productLabel: '02 — ÜRÜN EVRENİ',
    productIntro: 'Finans, tarım, eğitim ve daha fazlası. Her çözüm kendi alanındaki gerçek bir iş için tasarlandı.',
    approachLabel: '03 — NASIL ÇALIŞIYORUZ',
    approachTitle: ['Gerçek ihtiyaç.', 'Doğru deneyim.'],
    principles: [
      ['İhtiyacı anlarız.', 'Önce insanların hangi işi neden yapmak istediğini öğreniriz. Ürünün yönünü bu bilgi belirler.'],
      ['Karmaşayı azaltırız.', 'Güçlü özellikleri günlük kullanımda anlaşılır ve erişilebilir bir deneyime dönüştürürüz.'],
      ['Geliştirmeye devam ederiz.', 'Ürünler canlıya çıktıktan sonra da geri bildirimleri dinler, deneyimi iyileştiririz.'],
    ],
    contactLabel: '04 — İLETİŞİM',
    contactTitle: ['Bir fikrin mi var?', 'Konuşalım.'],
    contactText: 'Ürünlerimiz, iş birlikleri veya aklındaki bir ihtiyaç hakkında bize yazabilirsin. Doğru konuşmalar yeni ürünlerin başlangıcıdır.',
    contactEmailLabel: 'BİZE YAZ',
    contactPhoneLabel: 'TELEFON',
    contactAddressLabel: 'ADRES',
    contactSocialLabel: 'SOSYAL MEDYA',
    contactAction: 'E-posta gönder',
    footer: 'Gerçek ihtiyaçlar için dijital ürünler.',
    top: 'Başa dön',
    title: 'Odivon — Yazılımın tek bir dünyası yok',
    description: 'Odivon; finans, eğitim, işletme yönetimi ve yaşam alanlarında kullanıma açık dijital ürünler geliştirir.',
  },
  en: {
    lang: 'Choose language', nav: 'Main navigation', home: 'Odivon home', skip: 'Skip to content',
    products: 'Products', about: 'About', contact: 'Contact', approach: 'Our approach',
    explore: 'Explore products', meet: 'Meet Odivon',
    eyebrow: 'INDEPENDENT PRODUCTS. ONE SIGNATURE.',
    hero: ['Software', 'has more than', 'one world.'],
    intro: 'Available products span finance, education, farming and clinics. Each focuses on a different need; all carry the Odivon signature.',
    liveProof: 'Products available',
    proofNote: 'Explore each in its own application.',
    scroll: 'EXPLORE MORE',
    tickerLabel: 'The Odivon product family',
    strip: ['OdivonFaturaPro', 'OdivonGYM', 'OdivonFARM', 'OdivonSchool', 'OdivonVET'],
    aboutLabel: '01 — MEET ODIVON',
    aboutTitle: ['Different worlds.', 'The same focus.'],
    aboutText: 'Odivon is a family of software products focused on the specific problems of different fields. We build each product to make a meaningful difference to its users’ daily work.',
    aboutNote: 'Products that reach beyond one field and know their own.',
    productLabel: '02 — PRODUCT UNIVERSE',
    productIntro: 'Finance, agriculture, education and more. Every solution is built around a real task.',
    approachLabel: '03 — HOW WE WORK',
    approachTitle: ['Real needs.', 'Better experiences.'],
    principles: [
      ['Understand the need.', 'We start by learning what people need to do and why. That insight guides the product.'],
      ['Reduce complexity.', 'We make capable software understandable and accessible in everyday use.'],
      ['Keep improving.', 'We listen to feedback and refine the experience after products go live.'],
    ],
    contactLabel: '04 — CONTACT',
    contactTitle: ['Have an idea?', 'Let’s talk.'],
    contactText: 'Write to us about our products, partnerships or a need you think software could solve. The right conversation can start a new product.',
    contactEmailLabel: 'GET IN TOUCH',
    contactPhoneLabel: 'PHONE',
    contactAddressLabel: 'ADDRESS',
    contactSocialLabel: 'SOCIAL MEDIA',
    contactAction: 'Send an email',
    footer: 'Digital products for real needs.',
    top: 'Back to top',
    title: 'Odivon — Software has more than one world',
    description: 'Odivon builds available digital products across finance, education, business operations and everyday life.',
  },
} as const;

/** Languages written in the source files. The others are filled in at runtime from lib/translations/<code>.json. */
export type BaseLocale = keyof typeof baseMessages;
export const locales = ['tr', 'en', 'de', 'ru', 'ar', 'fr', 'es'] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (value: unknown): value is Locale => typeof value === 'string' && (locales as readonly string[]).includes(value);
/** Native name, English name and text direction for the language menu and <html dir>. */
export const localeInfo: Record<Locale, { name: string; english: string; dir: 'ltr' | 'rtl'; intl: string }> = {
  tr: { name: 'Türkçe', english: 'Turkish', dir: 'ltr', intl: 'tr-TR' },
  en: { name: 'English', english: 'English', dir: 'ltr', intl: 'en-GB' },
  de: { name: 'Deutsch', english: 'German', dir: 'ltr', intl: 'de-DE' },
  ru: { name: 'Русский', english: 'Russian', dir: 'ltr', intl: 'ru-RU' },
  ar: { name: 'العربية', english: 'Arabic', dir: 'rtl', intl: 'ar' },
  fr: { name: 'Français', english: 'French', dir: 'ltr', intl: 'fr-FR' },
  es: { name: 'Español', english: 'Spanish', dir: 'ltr', intl: 'es-ES' },
};

export const messages = localized(baseMessages) as unknown as Record<Locale, (typeof baseMessages)[BaseLocale]>;
