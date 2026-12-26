'use client';

import { useState } from 'react';
import Link from '@/components/plain-link';
import { ArrowRight, ArrowUpRight, Check, Clock3, Download, Presentation } from 'lucide-react';
import { usePreferences } from '@/components/site-shell';
import { productIcons } from '@/lib/product-icons';
import { productKeywords } from '@/lib/product-seo';
import { presentationPdf, presentations } from '@/lib/product-presentations';
import { productMedia, type ProductShot } from '@/lib/product-media';
import { products } from '@/lib/products';
import { postsForProduct } from '@/lib/blog-posts';
import { site } from '@/lib/site';
import { ui, productDetailCopy } from '@/lib/ui-messages';
import { usePartnerRef, withPartnerRef } from '@/lib/partner-ref';

function ScreenGallery({ shots, labels }: { shots: ProductShot[]; labels: { showScreen: string } }) {
  const { locale } = usePreferences();
  const [active, setActive] = useState(0);
  const shot = shots[active];
  return <div className="product-gallery">
    <figure className={shot.mobile ? 'product-gallery-main is-mobile' : 'product-gallery-main'}>
      <div className="product-gallery-frame"><img src={shot.src} alt={shot.alt[locale]} width={shot.width} height={shot.height} decoding="async" /></div>
      <figcaption><span>{String(active + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')}</span>{shot.alt[locale]}</figcaption>
    </figure>
    <div className="product-gallery-thumbs">
      {shots.map((item, index) => <button key={item.src} type="button" className={index === active ? 'active' : ''} aria-pressed={index === active} aria-label={`${labels.showScreen}: ${item.alt[locale]}`} onClick={() => setActive(index)}>
        <img src={item.src} alt="" width={item.width} height={item.height} loading="lazy" decoding="async" />
      </button>)}
    </div>
  </div>;
}

export function ProductDetail({ id }: { id: string }) {
  const { locale } = usePreferences();
  const t = productDetailCopy[locale];
  const u = ui[locale];
  const product = products.find(p => p.id === id)!;
  const Icon = productIcons[product.symbol];
  const partnerRef = usePartnerRef();
  const keyword = productKeywords[product.id]?.[locale] ?? product.category[locale];
  const status = product.status === 'available' ? t.live : product.status === 'pilot' ? t.pilot : t.building;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`${product.name} ${t.subject}`)}`;
  const related = products.filter(p => p.id !== id && p.status === 'available').sort((a, b) => Number(Boolean(productMedia[b.id])) - Number(Boolean(productMedia[a.id]))).slice(0, 3);
  const posts = postsForProduct(id);
  const media = productMedia[product.id];
  const deck = presentations[product.id];

  return <main id="main" className="product-page wrap" data-product={product.symbol}>
    <nav className="portfolio-breadcrumb" aria-label="Breadcrumb"><Link href="/">{u.home}</Link><ArrowRight size={14} /><Link href="/urunler">{u.catalogue}</Link><ArrowRight size={14} /><span aria-current="page">{product.name}</span></nav>
    <section className="product-page-hero">
      <div>
        <span className="portfolio-kicker"><span className="status-dot" />{product.category[locale].toLocaleUpperCase(locale)}{product.status === 'available' ? '' : ` / ${status}`}</span>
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
      {media
        ? <div className="product-page-shot"><div className="product-page-shot-bar" aria-hidden="true"><span /><span /><span /></div><img src={media.shots[0].src} alt={media.shots[0].alt[locale]} width={media.shots[0].width} height={media.shots[0].height} fetchPriority="high" /></div>
        : <div className="product-page-mark" aria-hidden="true"><span className="visual-ring visual-ring-one" /><span className="visual-ring visual-ring-two" /><Icon size={88} strokeWidth={1.1} /></div>}
    </section>
    {media && media.shots.length > 1 && <section className="product-screens" aria-labelledby="screens-title">
      <div className="product-section-head">
        <span className="section-label">{t.screensLabel}</span>
        <h2 id="screens-title">{t.screensTitle}</h2>
        <p>{t.screensText}</p>
      </div>
      <ScreenGallery shots={media.shots} labels={t} />
    </section>}
    {deck && <section className="product-problems" aria-labelledby="problems-title">
      <div className="product-section-head">
        <span className="section-label">{t.problemsLabel}</span>
        <h2 id="problems-title">{t.problemsTitle}</h2>
      </div>
      <ol className="product-problem-list">{deck.pains[locale].map((pain, index) => <li key={pain}><span>{String(index + 1).padStart(2, '0')}</span><p>{pain}</p></li>)}</ol>
    </section>}
    {deck && <section className="product-steps" aria-labelledby="steps-title">
      <div className="product-section-head">
        <span className="section-label">{t.stepsLabel}</span>
        <h2 id="steps-title">{t.stepsTitle}</h2>
        <p>{t.stepsText}</p>
      </div>
      <ol className="product-step-list">{deck.demo[locale].map((step, index) => <li key={step}><span>{index + 1}</span><p>{step}</p></li>)}</ol>
    </section>}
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
        {locale === 'tr' || locale === 'en' ? <>
          <a className="outline-button" href={presentationPdf(product.id, locale)} download><Download size={17} />{t.deckPdf}</a>
          <a className="outline-button" href={presentationPdf(product.id, locale === 'tr' ? 'en' : 'tr')} download><Download size={17} />{t.deckPdfOther}</a>
        </> : <>
          {/* PDFs exist in Turkish and English only. */}
          <a className="outline-button" href={presentationPdf(product.id, 'en')} download><Download size={17} />{productDetailCopy.tr.deckPdfOther}</a>
          <a className="outline-button" href={presentationPdf(product.id, 'tr')} download><Download size={17} />{productDetailCopy.en.deckPdfOther}</a>
        </>}
      </div>
    </section>
    {posts.length > 0 && <section className="product-blog" aria-labelledby="blog-title">
      <div className="home-products-heading"><h2 id="blog-title">{t.blog}</h2><Link className="text-link" href="/blog">{t.blogAll}<ArrowUpRight size={18} /></Link></div>
      <div className="blog-grid">{posts.map(post => <article key={post.slug} className="blog-card" lang="tr"><div className="blog-card-meta"><span>{post.category}</span><span>{post.readingMinutes} dk</span></div><h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.description}</p></article>)}</div>
    </section>}
    <section className="product-page-related" aria-labelledby="related-title">
      <div className="home-products-heading"><h2 id="related-title">{t.related}</h2><Link className="text-link" href="/urunler">{t.all}<ArrowUpRight size={18} /></Link></div>
      <div className="home-product-grid">{related.map(p => <Link key={p.id} className="home-product" href={`/urunler/${p.id}`} data-product={p.symbol}>{productMedia[p.id] && <img className="home-product-shot" src={productMedia[p.id].card} alt="" width={800} height={500} loading="lazy" decoding="async" />}<span className="home-product-number">{p.category[locale]}</span><h3>{p.name}</h3><p>{p.description[locale]}</p><span className="home-product-link">{u.details}<ArrowUpRight size={18} /></span></Link>)}</div>
    </section>
  </main>;
}
