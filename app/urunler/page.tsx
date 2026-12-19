'use client';

import { useState } from 'react';
import Link from '@/components/plain-link';
import { ArrowRight, ArrowUpRight, Check, Clock3, X } from 'lucide-react';
import { productIcons as icons } from '@/lib/product-icons';
import { usePreferences } from '@/components/site-shell';
import { products, type Product } from '@/lib/products';
import { ui } from '@/lib/ui-messages';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { useScrollReveal } from '@/lib/use-scroll-reveal';
import { usePartnerRef, withPartnerRef } from '@/lib/partner-ref';

type Filter = 'all' | 'available' | 'upcoming';

function ProductCard({ product, index, partnerRef }: { product: Product; index: number; partnerRef: string | null }) {
  const { locale } = usePreferences();
  const u = ui[locale];
  const Icon = icons[product.symbol];
  const available = product.status === 'available';
  const statusText = available ? u.live : product.status === 'pilot' ? u.pilot : u.preview;
  const demoText = available ? u.demo : u.openDemo;
  const demoUrl = product.demoUrl ? withPartnerRef(product.demoUrl, partnerRef) : undefined;
  return <article id={product.id} className="product-showcase" data-product={product.symbol} data-reveal>
    <div className="showcase-top">
      <span className="showcase-index">{String(index + 1).padStart(2, '0')} / ODIVON</span>
      <span className={available ? 'showcase-status is-live' : 'showcase-status is-building'}><span />{statusText}</span>
    </div>
    <div className="showcase-visual" aria-hidden="true">
      <span className="visual-ring visual-ring-one" /><span className="visual-ring visual-ring-two" />
      <Icon size={58} strokeWidth={1.15} />
      <span className="visual-code">{product.symbol.toUpperCase()}</span>
    </div>
    <div className="showcase-copy">
      <span className="showcase-category">{product.category[locale]}</span>
      <h2><Link href={`/urunler/${product.id}`}>{product.name}</Link></h2>
      <strong>{product.audience[locale]}</strong>
      <p>{product.description[locale]}</p>
      <div className="showcase-features">{product.features[locale].slice(0, 2).map(feature => <span key={feature}>{feature}</span>)}</div>
      <div className="showcase-actions">
        <Dialog>
          <DialogTrigger className="showcase-detail">{u.details}<ArrowRight size={17} /></DialogTrigger>
          <DialogContent className="product-dialog" showCloseButton={false}>
            <DialogClose className="dialog-close" aria-label={u.close}><X size={20} /></DialogClose>
            <div className="dialog-mark"><Icon size={32} strokeWidth={1.4} /></div>
            <span className="showcase-category">{product.category[locale]} <span className="dialog-separator">/</span> {statusText}</span>
            <DialogTitle className="product-dialog-title">{product.name}</DialogTitle>
            <p className="dialog-audience">{product.audience[locale]}</p>
            <p className="dialog-description">{product.description[locale]}</p>
            <div className="dialog-outcome"><span>{u.whyItMatters}</span><p>{product.outcome[locale]}</p></div>
            <div className="dialog-feature-title">{u.highlights}</div>
            <ul className="dialog-features">{product.features[locale].map(feature => <li key={feature}><Check size={17} />{feature}</li>)}</ul>
            <Link className="dialog-page-link" href={`/urunler/${product.id}`}>{u.openProductPage}<ArrowRight size={16} /></Link>
            {demoUrl ? <a className="button dialog-cta" href={demoUrl} target="_blank" rel="noopener noreferrer">{demoText}<ArrowUpRight size={18} /></a> : <p className="dialog-pending"><Clock3 size={17} />{product.status === 'pilot' ? u.pilotNoDemo : u.devNoDemo}</p>}
          </DialogContent>
        </Dialog>
        {demoUrl && <a className="showcase-demo" href={demoUrl} target="_blank" rel="noopener noreferrer">{demoText}<ArrowUpRight size={17} /></a>}
      </div>
    </div>
  </article>;
}

export default function ProductsPage() {
  const { locale } = usePreferences();
  const u = ui[locale];
  const [filter, setFilter] = useState<Filter>('all');
  const partnerRef = usePartnerRef();
  useScrollReveal(filter);
  const liveCount = products.filter(product => product.status === 'available').length;
  const visible = products.filter(product => filter === 'all' || (filter === 'upcoming' ? product.status !== 'available' : product.status === 'available'));
  const labels = u.portfolio;
  return <main id="main" className="portfolio-page">
    <section className="portfolio-hero wrap">
      <div className="portfolio-breadcrumb"><Link href="/">{u.home}</Link><ArrowRight size={14}/><span>{u.catalogue}</span></div>
      <div className="portfolio-hero-grid" data-reveal>
        <div><span className="portfolio-kicker"><span className="status-dot"/>{labels.eyebrow}</span><h1>{labels.intro}</h1></div>
        <div className="portfolio-hero-aside"><p>{labels.lead}</p><div className="portfolio-count"><strong>{String(liveCount).padStart(2,'0')}</strong><span>{labels.live}<br/><small>{labels.note}</small></span></div></div>
      </div>
      <div className="portfolio-hero-lines" aria-hidden="true"><span/><span/><span/></div>
    </section>
    <section id="catalogue-list" className="portfolio-content wrap" aria-label={u.catalogue}>
      <div className="portfolio-heading" data-reveal><div><span className="section-label">01 / {u.catalogue.toLocaleUpperCase(locale)}</span><h2>{labels.section}</h2><p>{labels.sectionText}</p></div><fieldset className="portfolio-filters" aria-label={u.filterLabel}>{(['all','available','upcoming'] as const).map(key => <button key={key} type="button" className={filter === key ? 'active' : ''} aria-pressed={filter === key} onClick={() => setFilter(key)}>{labels[key]}<span>{key === 'all' ? products.length : key === 'available' ? liveCount : products.length - liveCount}</span></button>)}</fieldset></div>
      <div className="portfolio-grid">{visible.map(product => <ProductCard key={product.id} product={product} index={products.indexOf(product)} partnerRef={partnerRef} />)}</div>
    </section>
    <section className="portfolio-end"><div className="wrap portfolio-end-inner" data-reveal><span className="section-label">ODIVON / {u.realProducts}</span><h2>{labels.ctaTitle}</h2><p>{labels.ctaText}</p><div className="portfolio-end-actions"><a className="button" href={`mailto:info@odivon.com?subject=${encodeURIComponent(u.demoRequestSubject)}`}>{u.requestDemo}<ArrowUpRight size={18}/></a><a href="#catalogue-list">{u.backToProducts}<ArrowUpRight size={18}/></a></div></div></section>
  </main>;
}
