import { localized } from './i18n.ts';
import type { Locale } from './messages';

type PageMeta = { title: string; description: string };

// Titles and descriptions per route and language. Turkish is rendered into the
// static HTML; the site shell swaps to English when the visitor picks it.
export const pageMeta = localized<Record<string, Record<Locale, PageMeta>>>({
  '/': {
    tr: {
      title: 'Odivon — İşletmeler için bulut yazılım ürünleri',
      description: 'Odivon; kuaför, spor salonu, veteriner, rent a car, sürücü kursu, otopark, e-fatura ve ERP gibi alanlarda işletmelerin kullanıma hazır bulut yazılımlarını geliştirir.',
    },
    en: {
      title: 'Odivon — Cloud software products for businesses',
      description: 'Odivon builds ready-to-use cloud software for hair salons, gyms, veterinary clinics, car rental, driving schools, parking, invoicing and ERP.',
    },
  },
  '/urunler': {
    tr: {
      title: 'Ürünler — Odivon bulut yazılımları',
      description: 'Kuaför, güzellik ve SPA salonu, spor salonu, veteriner kliniği, rent a car, sürücü kursu, otopark, e-fatura ve ERP için Odivon yazılımlarını inceleyin ve demolarını deneyin.',
    },
    en: {
      title: 'Products — Odivon cloud software',
      description: 'OdivonERP, OdivonGYM, OdivonFaturaPro, OdivonVET and more. Explore the Odivon product family and try the live applications.',
    },
  },
  '/partnerlik': {
    tr: {
      title: 'Satış Ortaklığı Programı — Odivon’u önerin, %25 kazanın',
      description: 'Odivon satış ortaklığı programı: getirdiğiniz işletmenin her abonelik ödemesinden, abone kaldığı sürece %25 pay. Bireysel ve kurumsal başvuru, komisyon hesaplayıcı ve program kuralları.',
    },
    en: {
      title: 'Sales Partner Program — Recommend Odivon, earn 25%',
      description: 'The Odivon sales partner program: earn 25% of every subscription payment from the businesses you bring, for as long as they stay. Apply as an individual or a company.',
    },
  },
  '/blog': {
    tr: {
      title: 'Blog — İşletme yazılımı rehberleri | Odivon',
      description: 'Kuaför, güzellik merkezi, spor salonu, veteriner, rent a car, fatura ve iş güvenliği için yazılım seçimi, dijitalleşme ve verimlilik rehberleri.',
    },
    en: {
      title: 'Blog — Business software guides | Odivon',
      description: 'Guides (in Turkish) on choosing software and going digital for salons, gyms, veterinary clinics, car rental, invoicing and fire safety.',
    },
  },
  '/gizlilik-politikasi': {
    tr: {
      title: 'Gizlilik Politikası ve KVKK Aydınlatma Metni — Odivon',
      description: 'Odivon web sitesinde hangi kişisel verilerin, hangi amaçla işlendiğini, çerezleri ve KVKK kapsamındaki haklarınızı öğrenin.',
    },
    en: {
      title: 'Privacy Policy — Odivon',
      description: 'Learn which personal data the Odivon website processes, why, how cookies are used and what your rights are.',
    },
  },
  '/kullanim-sartlari': {
    tr: {
      title: 'Kullanım Şartları — Odivon',
      description: 'Odivon web sitesini ve ürün demolarını kullanırken geçerli olan koşullar.',
    },
    en: {
      title: 'Terms of Use — Odivon',
      description: 'The terms that apply when you use the Odivon website and product demos.',
    },
  },
});

export const notFoundMeta = localized<Record<Locale, PageMeta>>({
  tr: { title: 'Sayfa bulunamadı — Odivon', description: 'Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.' },
  en: { title: 'Page not found — Odivon', description: 'The page you are looking for may have moved or never existed.' },
});

const deckWord = localized<Record<Locale, string>>({ tr: 'ürün sunumu', en: 'product presentation' });

// Title and description for any route, including product pages.
// Blog posts are Turkish only, so their meta is the same in both languages.
export function metaFor(path: string, locale: Locale, catalogue: { id: string; name: string; description: Record<Locale, string>; category: Record<Locale, string> }[], keywords: Record<string, Record<Locale, string>>, posts: { slug: string; title: string; description: string }[] = []): PageMeta {
  if (pageMeta[path]) return pageMeta[path][locale];
  if (path.startsWith('/blog/')) {
    const post = posts.find(p => p.slug === path.slice('/blog/'.length));
    return post ? { title: `${post.title} | Odivon Blog`, description: post.description } : notFoundMeta[locale];
  }
  const deck = path.startsWith('/urunler/') && path.endsWith('/sunum');
  const slug = path.slice('/urunler/'.length, deck ? -'/sunum'.length : undefined);
  const product = path.startsWith('/urunler/') ? catalogue.find(p => p.id === slug) : undefined;
  if (!product) return notFoundMeta[locale];
  if (deck) return { title: `${product.name} ${deckWord[locale]} | Odivon`, description: product.description[locale] };
  return { title: `${product.name}: ${keywords[product.id]?.[locale] ?? product.category[locale]} | Odivon`, description: product.description[locale] };
}
