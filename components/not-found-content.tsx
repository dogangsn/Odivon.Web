'use client';

import Link from '@/components/plain-link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { usePreferences } from '@/components/site-shell';
import { site } from '@/lib/site';
import { notFoundCopy } from '@/lib/ui-messages';


export function NotFoundContent() {
  const { locale } = usePreferences();
  const t = notFoundCopy[locale];
  return <main id="main" className="not-found wrap">
    <span className="not-found-code" aria-hidden="true">404</span>
    <span className="section-label">{t.label}</span>
    <h1>{t.title}</h1>
    <p>{t.text}</p>
    <div className="hero-actions">
      <Link className="button" href="/">{t.home}<ArrowRight size={18} /></Link>
      <Link className="text-link" href="/urunler">{t.products}<ArrowUpRight size={18} /></Link>
    </div>
    <a className="not-found-report" href={`mailto:${site.email}?subject=${encodeURIComponent('Kırık bağlantı / Broken link')}`}>{t.report}</a>
  </main>;
}
