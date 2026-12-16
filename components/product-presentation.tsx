'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import Link from '@/components/plain-link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Download, Globe2, Headset, Mail, Maximize2, Minimize2, Phone, RefreshCw, Sparkles, TriangleAlert } from 'lucide-react';
import { usePreferences } from '@/components/site-shell';
import type { Locale } from '@/lib/messages';
import { productIcons } from '@/lib/product-icons';
import { presentationCopy, presentationPdf, presentations } from '@/lib/product-presentations';
import { productKeywords } from '@/lib/product-seo';
import { products, type Product } from '@/lib/products';
import { site } from '@/lib/site';
import { usePartnerRef, withPartnerRef } from '@/lib/partner-ref';

const reasonIcons = [Globe2, Sparkles, RefreshCw, Headset];
// ?lang=en fixes the language, e.g. for the PDF export script.
const langFromUrl = (): Locale | null => { const lang = new URLSearchParams(window.location.search).get('lang'); return lang === 'tr' || lang === 'en' ? lang : null; };
const noSubscribe = () => () => {};
// Shrinks a product name so it stays on one line in a column `width` cqw wide.
const fit = (name: string, max: number, width: number) => ({ fontSize: `${Math.min(max, width / (name.length * 0.6)).toFixed(2)}cqw` });
const host = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

type SlideProps = { product: Product; locale: Locale; index: number; total: number; dark?: boolean; children: ReactNode; className?: string };

function Slide({ product, locale, index, total, dark, children, className }: SlideProps) {
  return <section className={`deck-slide${dark ? ' deck-dark' : ''}${className ? ` ${className}` : ''}`} aria-label={`${presentationCopy[locale].slide} ${index + 1} / ${total}`} data-product={product.symbol}>
    <div className="deck-inner">{children}</div>
    <div className="deck-foot"><span className="deck-brand"><span className="deck-brand-symbol" aria-hidden="true" />odivon<b>.</b></span><span>{product.name} · {index + 1} / {total}</span></div>
  </section>;
}

function slidesFor(product: Product, locale: Locale, demoHref?: string) {
  const t = presentationCopy[locale];
  const deck = presentations[product.id];
  const Icon = productIcons[product.symbol];
  const keyword = productKeywords[product.id]?.[locale] ?? product.category[locale];
  const status = product.status === 'available' ? t.available : product.status === 'pilot' ? t.pilot : t.development;
  const features = product.features[locale];

  const slides: { dark?: boolean; className: string; body: ReactNode }[] = [
    { dark: true, className: 'deck-cover', body: <>
      <div className="deck-cover-copy">
        <span className="deck-kicker">{t.deck.toLocaleUpperCase(locale)} · {product.category[locale].toLocaleUpperCase(locale)}</span>
        <h1 style={fit(product.name, 7.4, 56)}>{product.name}</h1>
        <p className="deck-keyword">{keyword}</p>
        <p className="deck-audience">{product.audience[locale]}</p>
        <span className={`deck-status deck-status-${product.status}`}><span className="deck-dot" />{status}</span>
      </div>
      <div className="deck-orb" aria-hidden="true"><span /><span /><Icon strokeWidth={1.1} /></div>
    </> },
  ];

  if (deck) slides.push({ className: 'deck-pains', body: <>
    <header className="deck-head"><span className="deck-kicker">01</span><h2>{t.pains}</h2><p>{t.painsLead}</p></header>
    <ol className="deck-pain-grid">{deck.pains[locale].map((pain, i) => <li key={pain}><span className="deck-icon deck-icon-warn"><TriangleAlert /></span><b>{String(i + 1).padStart(2, '0')}</b><p>{pain}</p></li>)}</ol>
  </> });

  slides.push({ className: 'deck-solution', body: <>
    <div className="deck-solution-copy">
      <span className="deck-kicker">02 · {t.solution.toLocaleUpperCase(locale)}</span>
      <h2 style={fit(product.name, 4.6, 45)}>{product.name}</h2>
      <p className="deck-lead">{product.description[locale]}</p>
    </div>
    <aside className="deck-outcome"><span className="deck-icon deck-icon-lg"><Icon /></span><span className="deck-kicker">{t.why.toLocaleUpperCase(locale)}</span><p>{product.outcome[locale]}</p></aside>
  </> });

  slides.push({ className: 'deck-features', body: <>
    <header className="deck-head"><span className="deck-kicker">03</span><h2>{t.features}</h2></header>
    <ul className={`deck-feature-grid deck-feature-grid-${features.length > 3 ? 'six' : 'three'}`}>{features.map(feature => <li key={feature}><span className="deck-icon"><Check /></span><p>{feature}</p></li>)}</ul>
  </> });

  if (deck) slides.push({ dark: true, className: 'deck-demo', body: <>
    <header className="deck-head"><span className="deck-kicker">04</span><h2>{t.demo}</h2><p>{t.demoLead}</p></header>
    <ol className="deck-steps">{deck.demo[locale].map((step, i) => <li key={step}><span className="deck-step-number">{i + 1}</span><p>{step}</p></li>)}</ol>
  </> });

  slides.push({ className: 'deck-why', body: <>
    <header className="deck-head"><span className="deck-kicker">05</span><h2>{t.odivon}</h2></header>
    <ul className="deck-reason-grid">{t.reasons.map(([title, text], i) => { const ReasonIcon = reasonIcons[i]; return <li key={title}><span className="deck-icon"><ReasonIcon /></span><div><h3>{title}</h3><p>{text}</p></div></li>; })}</ul>
  </> });

  slides.push({ dark: true, className: 'deck-cta', body: <>
    <div className="deck-cta-copy">
      <span className="deck-kicker">{t.next.toLocaleUpperCase(locale)}</span>
      <h2 style={fit(product.name, 5.4, 39)}>{product.name}</h2>
      <p className="deck-lead">{product.status === 'available' ? t.nextLead : t.nextDev}</p>
    </div>
    <ul className="deck-contact">
      {product.demoUrl && demoHref && <li><span className="deck-icon"><ArrowUpRight /></span><div><small>{t.tryDemo}</small><a href={demoHref} target="_blank" rel="noopener noreferrer">{host(product.demoUrl)}</a></div></li>}
      <li><span className="deck-icon"><Mail /></span><div><small>{t.contact}</small><a href={`mailto:${site.email}`}>{site.email}</a></div></li>
      <li><span className="deck-icon"><Phone /></span><div><small>{locale === 'tr' ? 'Telefon' : 'Phone'}</small><a href={site.phoneHref}>{site.phone}</a></div></li>
      <li><span className="deck-icon"><Globe2 /></span><div><small>Web</small><a href={`${site.url}/urunler/${product.id}`}>{host(site.url)}/urunler/{product.id}</a></div></li>
    </ul>
  </> });

  return slides;
}

export function ProductPresentation({ id }: { id: string }) {
  const preferences = usePreferences();
  const override = useSyncExternalStore(noSubscribe, langFromUrl, () => null);
  const locale = override ?? preferences.locale;
  const t = presentationCopy[locale];
  const product = products.find(p => p.id === id)!;
  const partnerRef = usePartnerRef();
  const slides = slidesFor(product, locale, product.demoUrl ? withPartnerRef(product.demoUrl, partnerRef) : undefined);
  const [current, setCurrent] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const total = slides.length;

  const go = useCallback((to: number) => setCurrent(Math.max(0, Math.min(total - 1, to))), [total]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable]')) return;
      if (['ArrowRight', 'PageDown', ' '].includes(event.key)) { event.preventDefault(); setCurrent(c => Math.min(total - 1, c + 1)); }
      else if (['ArrowLeft', 'PageUp'].includes(event.key)) { event.preventDefault(); setCurrent(c => Math.max(0, c - 1)); }
      else if (event.key === 'Home') setCurrent(0);
      else if (event.key === 'End') setCurrent(total - 1);
    }
    function onFullscreen() { setFullscreen(document.fullscreenElement === viewport.current); }
    window.addEventListener('keydown', onKey);
    document.addEventListener('fullscreenchange', onFullscreen);
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('fullscreenchange', onFullscreen); };
  }, [total]);

  function toggleFullscreen() {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void viewport.current?.requestFullscreen?.();
  }

  // Swipe on touch screens.
  const touchStart = useRef<number | null>(null);

  return <main id="main" className="deck-page" lang={locale}>
    <div className="deck-toolbar">
      <Link className="deck-tool deck-back" href={`/urunler/${product.id}`}><ArrowLeft size={17} /><span>{t.back}</span></Link>
      <strong className="deck-title">{product.name} <span>· {t.deck}</span></strong>
      <div className="deck-tools">
        <a className="deck-tool" href={presentationPdf(product.id, locale)} download><Download size={17} /><span>{t.download}</span></a>
        <button type="button" className="deck-tool" onClick={toggleFullscreen} aria-label={t.fullscreen}>{fullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}<span>{t.fullscreen}</span></button>
      </div>
    </div>
    <div className="deck-viewport" ref={viewport}
      onTouchStart={event => { touchStart.current = event.touches[0]?.clientX ?? null; }}
      onTouchEnd={event => { const start = touchStart.current; const end = event.changedTouches[0]?.clientX; touchStart.current = null; if (start == null || end == null || Math.abs(end - start) < 50) return; go(current + (end < start ? 1 : -1)); }}>
      <div className="deck-stage">
        {slides.map((slide, i) => <div key={i} className="deck-frame" data-active={i === current || undefined} aria-hidden={i !== current || undefined}>
          <Slide product={product} locale={locale} index={i} total={total} dark={slide.dark} className={slide.className}>{slide.body}</Slide>
        </div>)}
      </div>
      <nav className="deck-nav" aria-label={t.deck}>
        <button type="button" onClick={() => go(current - 1)} disabled={current === 0} aria-label={t.prev}><ArrowLeft size={18} /></button>
        <span aria-live="polite">{current + 1} / {total}</span>
        <button type="button" onClick={() => go(current + 1)} disabled={current === total - 1} aria-label={t.nextSlide}><ArrowRight size={18} /></button>
        <small>{t.hint}</small>
      </nav>
    </div>
  </main>;
}
