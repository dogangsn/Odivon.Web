'use client';

import Link from '@/components/plain-link';
import { ArrowRight, ArrowUpRight, Check, Clock3, Download, Presentation } from 'lucide-react';
import { usePreferences } from '@/components/site-shell';
import { productIcons } from '@/lib/product-icons';
import { productKeywords } from '@/lib/product-seo';
import { presentationPdf } from '@/lib/product-presentations';
import { products } from '@/lib/products';
import { postsForProduct } from '@/lib/blog-posts';
import { site } from '@/lib/site';
import { ui } from '@/lib/ui-messages';
import { usePartnerRef, withPartnerRef } from '@/lib/partner-ref';

const copy = {
  tr: { why: 'Ne kazandırır?', highlights: 'Öne çıkanlar', demo: 'Demoyu dene', contact: 'Teklif veya bilgi iste', noDemo: 'Bu ürün geliştirme aşamasında. Haber almak için bize yazabilirsin.', live: 'KULLANIMA AÇIK', building: 'GELİŞTİRİLİYOR', pilot: 'PİLOT', related: 'Diğer Odivon ürünleri', blog: 'Rehberler ve yazılar', blogAll: 'Tüm yazılar', all: 'Tüm ürünler', subject: 'hakkında bilgi talebi', deckLabel: 'ÜRÜN SUNUMU', deckTitle: 'Demo ve satış sunumu', deckText: 'Ürünü ekibinize veya müşterinize anlatmak için hazır sunum: ihtiyaçlar, çözüm, öne çıkan özellikler, demo akışı ve iletişim.', deckOpen: 'Sunumu aç', deckPdf: 'PDF indir', deckPdfOther: 'English PDF' },
  en: { why: 'Why it matters', highlights: 'Highlights', demo: 'Try the demo', contact: 'Request a quote or info', noDemo: 'This product is in development. Write to us to hear when it is ready.', live: 'AVAILABLE', building: 'IN DEVELOPMENT', pilot: 'PILOT', related: 'More Odivon products', blog: 'Guides (in Turkish)', blogAll: 'All posts', all: 'All products', subject: 'information request', deckLabel: 'PRODUCT PRESENTATION', deckTitle: 'Demo and sales presentation', deckText: 'A ready-made deck to present the product to your team or customers: challenges, solution, key features, demo flow and contact.', deckOpen: 'Open presentation', deckPdf: 'Download PDF', deckPdfOther: 'Türkçe PDF' },
} as const;

export function ProductDetail({ id }: { id: string }) {
  const { locale } = usePreferences();
  const t = copy[locale];
  const u = ui[locale];
  const product = products.find(p => p.id === id)!;
  const Icon = productIcons[product.symbol];
  const partnerRef = usePartnerRef();
  const keyword = productKeywords[product.id]?.[locale] ?? product.category[locale];
  const status = product.status === 'available' ? t.live : product.status === 'pilot' ? t.pilot : t.building;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`${product.name} ${t.subject}`)}`;
  const related = products.filter(p => p.id !== id && p.status === 'available').slice(0, 3);
  const posts = postsForProduct(id);

  return <main id="main" className="product-page wrap" data-product={product.symbol}>
    <nav className="portfolio-breadcrumb" aria-label="Breadcrumb"><Link href="/">{u.home}</Link><ArrowRight size={14} /><Link href="/urunler">{u.catalogue}</Link><ArrowRight size={14} /><span aria-current="page">{product.name}</span></nav>
    <section className="product-page-hero">
      <div>
        <span className="portfolio-kicker"><span className="status-dot" />{product.category[locale].toLocaleUpperCase(locale)} / {status}</span>
        <h1>{product.name}</h1>
        <p className="product-page-keyword">{keyword}</p>
        <p className="product-page-audience">{product.audience[locale]}</p>
        <p className="product-page-lead">{product.description[locale]}</p>
        <div className="hero-actions">
          {product.demoUrl
            ? <a className="button" href={withPartnerRef(product.demoUrl, partnerRef)} target="_blank" rel="noopener noreferrer">{t.demo}<ArrowUpRight size={18} /></a>
            : <p className="dialog-pending"><Clock3 size={17} />{t.noDemo}</p>}
          <Link className="text-link" href={`/urunler/${product.id}/sunum`}>{t.deckOpen}<Presentation size={18} /></Link>
          <a className="text-link" href={mailto}>{t.contact}<ArrowRight size={18} /></a>
        </div>
      </div>
      <div className="product-page-mark" aria-hidden="true"><span className="visual-ring visual-ring-one" /><span className="visual-ring visual-ring-two" /><Icon size={88} strokeWidth={1.1} /></div>
    </section>
    <section className="product-page-body">
      <div className="dialog-outcome"><span>{t.why.toLocaleUpperCase(locale)}</span><p>{product.outcome[locale]}</p></div>
      <div>
        <h2>{t.highlights}</h2>
        <ul className="dialog-features">{product.features[locale].map(feature => <li key={feature}><Check size={17} />{feature}</li>)}</ul>
      </div>
    </section>
    <section className="product-deck" aria-labelledby="deck-title">
      <div className="product-deck-copy">
        <span className="portfolio-kicker"><Presentation size={15} />{t.deckLabel}</span>
        <h2 id="deck-title">{t.deckTitle}</h2>
        <p>{t.deckText}</p>
      </div>
      <div className="product-deck-actions">
        <Link className="button" href={`/urunler/${product.id}/sunum`}>{t.deckOpen}<ArrowUpRight size={18} /></Link>
        <a className="outline-button" href={presentationPdf(product.id, locale)} download><Download size={17} />{t.deckPdf}</a>
        <a className="outline-button" href={presentationPdf(product.id, locale === 'tr' ? 'en' : 'tr')} download><Download size={17} />{t.deckPdfOther}</a>
      </div>
    </section>
    {posts.length > 0 && <section className="product-blog" aria-labelledby="blog-title">
      <div className="home-products-heading"><h2 id="blog-title">{t.blog}</h2><Link className="text-link" href="/blog">{t.blogAll}<ArrowUpRight size={18} /></Link></div>
      <div className="blog-grid">{posts.map(post => <article key={post.slug} className="blog-card" lang="tr"><div className="blog-card-meta"><span>{post.category}</span><span>{post.readingMinutes} dk</span></div><h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.description}</p></article>)}</div>
    </section>}
    <section className="product-page-related" aria-labelledby="related-title">
      <div className="home-products-heading"><h2 id="related-title">{t.related}</h2><Link className="text-link" href="/urunler">{t.all}<ArrowUpRight size={18} /></Link></div>
      <div className="home-product-grid">{related.map(p => <Link key={p.id} className="home-product" href={`/urunler/${p.id}`} data-product={p.symbol}><span className="home-product-number">{p.category[locale]}</span><h3>{p.name}</h3><p>{p.description[locale]}</p><span className="home-product-link">{u.details}<ArrowUpRight size={18} /></span></Link>)}</div>
    </section>
  </main>;
}
