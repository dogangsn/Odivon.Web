// Site-wide settings used by metadata, robots.txt, sitemap.xml, llms.txt,
// analytics and the legal pages. Values marked TODO must be confirmed by the
// site owner before launch.

export const site = {
  name: 'Odivon',
  // Canonical origin without a trailing slash. TODO: confirm apex vs www.
  url: 'https://odivon.com',
  email: 'info@odivon.com',
  // Odivon MainAPI (partner applications, live subscription prices).
  mainApi: 'https://mainapi.odivon.com/api/v1',
  // Shown on the contact section, footer, legal pages and structured data.
  phone: '+90 532 486 17 98',
  phoneHref: 'tel:+905324861798',
  address: {
    street: 'Mehmet Akif Ersoy Mah. 6719 Sk. Ünal Apt. No:32 İç Kapı No:7',
    district: 'Kepez',
    city: 'Antalya',
    country: 'TR',
    full: 'Mehmet Akif Ersoy Mah. 6719 Sk. Ünal Apt. No:32 İç Kapı No:7 Kepez/Antalya',
  },
  // Google Analytics 4 measurement ID (G-XXXXXXXXXX). Empty disables analytics.
  // Data stream "Odivon" (https://odivon.com) in Google Analytics > Admin > Data streams.
  gaMeasurementId: 'G-HE21XSKFCT',
  // Sectors the products serve; used in structured data and llms.txt.
  sectors: ['Kuaför ve güzellik salonu yazılımı', 'SPA yönetim yazılımı', 'Spor salonu yazılımı', 'Veteriner klinik yazılımı', 'Rent a car yazılımı', 'Sürücü kursu yazılımı', 'Otopark yönetim yazılımı', 'Ön muhasebe ve fatura yazılımı', 'ERP', 'Çiftlik ve hayvancılık yönetimi', 'Randevu yönetimi', 'Eğitim ve sınav hazırlık platformu', 'F-Gaz uyumluluk yazılımı', 'Gıda etiket yönetimi', 'Yangın güvenliği bakım takibi'],
  // Official social media profiles, shown in the footer and contact section.
  social: [
    { id: 'instagram', name: 'Instagram', handle: '@odivonsoftware', url: 'https://www.instagram.com/odivonsoftware/' },
    { id: 'facebook', name: 'Facebook', handle: 'Odivon', url: 'https://www.facebook.com/profile.php?id=61597091486117' },
    { id: 'youtube', name: 'YouTube', handle: '@odivonsoft', url: 'https://www.youtube.com/@odivonsoft' },
  ],
  // Official profiles for structured data (Organization.sameAs).
  sameAs: [
    'https://www.instagram.com/odivonsoftware/',
    'https://www.facebook.com/profile.php?id=61597091486117',
    'https://www.youtube.com/@odivonsoft',
  ] as string[],
  // <lastmod> in sitemap.xml. Update it when page content changes.
  contentUpdated: '2026-12-17',
  // Date shown on the legal pages. Update it whenever the texts change.
  legalUpdated: '2026-12-16',
  // TODO: replace with the registered company details (KVKK data controller).
  company: {
    legalName: '[Şirket unvanı]',
    address: 'Mehmet Akif Ersoy Mah. 6719 Sk. Ünal Apt. No:32 İç Kapı No:7 Kepez/Antalya',
    mersis: '[MERSİS no]',
    taxOffice: '[Vergi dairesi / no]',
    kvkkEmail: 'info@odivon.com',
  },
} as const;

// Pages listed in sitemap.xml. Keep this in sync with app/ routes.
export const sitePages: readonly { path: string; priority: number; changefreq: string }[] = [
  { path: '/', priority: 1.0, changefreq: 'weekly' },
  { path: '/urunler', priority: 0.9, changefreq: 'weekly' },
  { path: '/blog', priority: 0.8, changefreq: 'weekly' },
  { path: '/partnerlik', priority: 0.7, changefreq: 'monthly' },
  { path: '/gizlilik-politikasi', priority: 0.3, changefreq: 'yearly' },
  { path: '/kullanim-sartlari', priority: 0.3, changefreq: 'yearly' },
];
export const SITE_URL = site.url;
