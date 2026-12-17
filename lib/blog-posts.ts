// Blog index: light metadata only (titles, dates, related products), so the
// client bundle (site shell, product pages) can link posts without shipping
// the article bodies. Bodies live in lib/blog-content.ts.
//
// To add a post: add an entry here (newest first), add its body under the same
// slug in lib/blog-content.ts, then run `npm run seo:generate` so sitemap.xml,
// rss.xml and llms.txt pick it up.

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  category: string;
  // ISO dates (YYYY-MM-DD).
  published: string;
  updated: string;
  readingMinutes: number;
  // Odivon product ids (lib/products.ts) the post is about; linked both ways.
  products: string[];
  keywords: string[];
};

export const blogPosts: BlogPostMeta[] = [
  {
    slug: 'kuafor-programi-nasil-secilir',
    title: 'Kuaför programı nasıl seçilir? Salon yazılımında aranacak 9 özellik',
    description: 'Kuaför ve güzellik salonu için program seçerken randevu takvimi, online randevu, kasa, prim ve boya formülü arşivi gibi hangi özelliklere bakmalısınız? Adım adım rehber.',
    category: 'Kuaför ve güzellik',
    published: '2026-12-17',
    updated: '2026-12-17',
    readingMinutes: 7,
    products: ['odivon-pro-hair', 'odivon-pro-beauty'],
    keywords: ['kuaför programı', 'kuaför yazılımı', 'salon yönetim programı', 'kuaför randevu programı'],
  },
  {
    slug: 'online-randevu-sistemi-gelmeyen-musteri',
    title: 'Online randevu sistemi ile gelmeyen müşteriyi azaltmanın 7 yolu',
    description: 'Randevuya gelmeyen müşteri boş koltuk ve kayıp ciro demek. Online randevu, hatırlatma, ön ödeme ve iptal kuralı ile no-show oranını düşürmenin pratik yolları.',
    category: 'Randevu yönetimi',
    published: '2026-12-17',
    updated: '2026-12-17',
    readingMinutes: 6,
    products: ['odivon-apm', 'odivon-pro-hair', 'odivon-spa'],
    keywords: ['online randevu sistemi', 'randevu programı', 'gelmeyen müşteri', 'no-show'],
  },
  {
    slug: 'spor-salonu-uye-takibi',
    title: 'Spor salonu üye takibi nasıl yapılır? Excel’den yazılıma geçiş rehberi',
    description: 'Spor salonu ve kulüplerde üyelik, seans, antrenman ve ödeme takibini düzene sokmak için adım adım rehber: hangi verileri tutmalı, ne zaman yazılıma geçmeli?',
    category: 'Spor salonu',
    published: '2026-12-17',
    updated: '2026-12-17',
    readingMinutes: 6,
    products: ['odivon-gym'],
    keywords: ['spor salonu programı', 'spor salonu üye takip', 'fitness salonu yazılımı', 'üyelik takip programı'],
  },
  {
    slug: 'veteriner-klinik-programi-secimi',
    title: 'Veteriner klinik programı: hasta, aşı ve randevu takibini dijitale taşımak',
    description: 'Veteriner kliniklerinde hasta kartı, aşı takvimi, muayene, laboratuvar ve stok takibini tek programda toplamanın faydaları ve program seçerken sorulacak sorular.',
    category: 'Veteriner',
    published: '2026-12-17',
    updated: '2026-12-17',
    readingMinutes: 6,
    products: ['odivon-vet'],
    keywords: ['veteriner programı', 'veteriner klinik yazılımı', 'aşı takip programı', 'pet klinik programı'],
  },
  {
    slug: 'rent-a-car-filo-yonetimi',
    title: 'Rent a car filo yönetimi: müsaitlik, bakım ve teslim takibi rehberi',
    description: 'Araç kiralama firmalarında çift rezervasyonu, kaçan bakımları ve karışan teslim/iade süreçlerini önlemek için filo yönetimi nasıl kurulmalı? Rent a car programı rehberi.',
    category: 'Rent a car',
    published: '2026-12-17',
    updated: '2026-12-17',
    readingMinutes: 7,
    products: ['odivon-rent-a-car'],
    keywords: ['rent a car programı', 'araç kiralama yazılımı', 'filo yönetim programı', 'oto kiralama programı'],
  },
  {
    slug: 'proforma-fatura-nedir',
    title: 'Proforma fatura nedir? Faturadan farkı ve nasıl hazırlanır?',
    description: 'Proforma fatura nedir, ne işe yarar, normal faturadan farkı nedir ve içinde hangi bilgiler olmalı? Teklif, ön ödeme ve ihracatta proforma kullanımına dair sade rehber.',
    category: 'Fatura ve finans',
    published: '2026-12-17',
    updated: '2026-12-17',
    readingMinutes: 6,
    products: ['odivon-fatura-pro'],
    keywords: ['proforma fatura nedir', 'proforma fatura örneği', 'proforma fatura hazırlama', 'online fatura programı'],
  },
  {
    slug: 'yangin-sondurucu-bakim-takibi',
    title: 'Yangın söndürücü bakım takibi: periyotlar, etiket ve dijital kayıt',
    description: 'Yangın tüpü bakımı ne sıklıkla yapılır, bakım etiketi neden önemli, servis firmaları yüzlerce tüpü nasıl takip eder? QR kodlu dijital bakım takibine geçiş rehberi.',
    category: 'İş güvenliği',
    published: '2026-12-17',
    updated: '2026-12-17',
    readingMinutes: 6,
    products: ['odivon-fire-safe'],
    keywords: ['yangın söndürücü bakım takibi', 'yangın tüpü bakım programı', 'yangın tüpü dolum süresi', 'yangın güvenliği yazılımı'],
  },
];

export const blogPost = (slug: string) => blogPosts.find(post => post.slug === slug);
export const postsForProduct = (productId: string) => blogPosts.filter(post => post.products.includes(productId));

