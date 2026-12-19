'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from '@/components/plain-link';
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock3, Plus } from 'lucide-react';
import { usePreferences } from '@/components/site-shell';
import { products } from '@/lib/products';
import { site } from '@/lib/site';
import { ui } from '@/lib/ui-messages';
import { useScrollReveal } from '@/lib/use-scroll-reveal';
import { PARTNER_RATE, PARTNER_VAT, PARTNER_WAVE_ONE, PARTNER_WAVE_TWO, PRICING_MODULE, partnerCopy } from '@/lib/partner-content';
import { localeInfo, type Locale } from '@/lib/messages';

type Plan = { id: string; name: string; monthly: number | null; yearly: number | null };
type Pricing = { productId: string; plans: Plan[]; live: boolean };

// Shown when MainAPI cannot be reached (saas-prices.ts code defaults).
const FALLBACK_PLANS: Plan[] = [
  { id: 'starter', name: 'Başlangıç', monthly: 1490, yearly: 14900 },
  { id: 'pro', name: 'Profesyonel', monthly: 2990, yearly: 29900 },
  { id: 'enterprise', name: 'Kurumsal', monthly: 5990, yearly: 59900 },
];

const byId = (id: string) => products.find(p => p.id === id);
const productName = (id: string) => byId(id)?.name ?? id;

function money(value: number, locale: Locale) {
  return new Intl.NumberFormat(localeInfo[locale].intl, { style: 'currency', currency: 'TRY', maximumFractionDigits: value < 100 ? 2 : 0 }).format(value);
}

/** Commission on one payment: 25% of the amount excluding VAT. */
function commissionOn(gross: number) {
  return (gross / (1 + PARTNER_VAT)) * PARTNER_RATE;
}

function Calculator({ locale }: { locale: Locale }) {
  const c = partnerCopy[locale];
  const [productId, setProductId] = useState<string>('odivon-gym');
  const [loaded, setLoaded] = useState<Pricing | null>(null);
  const [planId, setPlanId] = useState('pro');
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [customers, setCustomers] = useState(10);

  useEffect(() => {
    let active = true;
    const pricingModule = PRICING_MODULE[productId];
    const query = pricingModule ? `?product=${encodeURIComponent(pricingModule)}` : '';
    fetch(`${site.mainApi}/public/saas-pricing${query}`)
      .then(r => (r.ok ? (r.json() as Promise<{ data?: { plans?: Plan[] }; plans?: Plan[] }>) : Promise.reject(new Error(String(r.status)))))
      .then(body => {
        const plans = (body.data ?? body).plans?.filter(p => p.monthly || p.yearly) ?? [];
        if (!plans.length) throw new Error('empty');
        if (active) setLoaded({ productId, plans, live: true });
      })
      .catch(() => {
        if (active) setLoaded({ productId, plans: FALLBACK_PLANS, live: false });
      });
    return () => {
      active = false;
    };
  }, [productId]);

  // Until the chosen product's prices arrive, show nothing rather than another product's plans.
  const pricing = loaded?.productId === productId ? loaded : null;
  const plans = pricing?.plans ?? [];
  const plan = plans.find(p => p.id === planId) ?? plans.find(p => p.id === 'pro') ?? plans[0];
  const hasYearly = !!plan?.yearly;
  const activeCycle = cycle === 'yearly' && hasYearly ? 'yearly' : 'monthly';
  const gross = plan ? (activeCycle === 'yearly' ? plan.yearly ?? 0 : plan.monthly ?? 0) : 0;
  const perPayment = commissionOn(gross);
  const perCustomerMonth = activeCycle === 'yearly' ? perPayment / 12 : perPayment;
  const perMonth = perCustomerMonth * customers;

  return <div className="partner-calc" data-reveal>
    <div className="partner-calc-inputs">
      <label className="partner-field"><span>{c.product}</span>
        <select value={productId} onChange={e => setProductId(e.target.value)}>
          {PARTNER_WAVE_ONE.map(id => <option key={id} value={id}>{productName(id)}</option>)}
        </select>
      </label>
      <label className="partner-field"><span>{c.plan}</span>
        <select value={plan?.id ?? ''} onChange={e => setPlanId(e.target.value)} disabled={!pricing}>
          {!pricing && <option value="">{c.loading}</option>}
          {plans.map(p => <option key={p.id} value={p.id}>{p.name} — {money((activeCycle === 'yearly' && p.yearly ? p.yearly : p.monthly ?? p.yearly ?? 0), locale)}</option>)}
        </select>
      </label>
      <fieldset className="partner-segment">
        <legend>{c.cycle}</legend>
        {(['monthly', 'yearly'] as const).map(value => <label key={value} className={activeCycle === value ? 'active' : ''}>
          <input type="radio" name="cycle" value={value} checked={activeCycle === value} disabled={value === 'yearly' && !hasYearly} onChange={() => setCycle(value)} />{value === 'monthly' ? c.monthly : c.yearly}
        </label>)}
      </fieldset>
      <label className="partner-field partner-range"><span>{c.customers}<output>{customers}</output></span>
        <input type="range" min={1} max={100} value={customers} onChange={e => setCustomers(Number(e.target.value))} />
      </label>
      <p className="partner-calc-source" aria-live="polite">{!pricing ? c.loading : pricing.live ? c.livePrices : c.fallbackPrices}</p>
    </div>
    <div className="partner-calc-result" aria-live="polite">
      <div><span>{c.perCustomer}</span><strong>{money(perCustomerMonth, locale)}</strong></div>
      <div className="is-main"><span>{c.perMonth}</span><strong>{money(perMonth, locale)}</strong></div>
      <div><span>{c.perYear}</span><strong>{money(perMonth * 12, locale)}</strong></div>
      <p>{c.netNote}</p>
    </div>
  </div>;
}

type FormState = 'idle' | 'sending' | 'sent' | 'error';

function ApplicationForm({ locale }: { locale: Locale }) {
  const c = partnerCopy[locale];
  const [type, setType] = useState<'individual' | 'company'>('individual');
  const [chosen, setChosen] = useState<string[]>([]);
  const [state, setState] = useState<FormState>('idle');
  const [message, setMessage] = useState('');
  const [productsInvalid, setProductsInvalid] = useState(false);

  function toggle(id: string) {
    setChosen(list => (list.includes(id) ? list.filter(x => x !== id) : [...list, id]));
    setProductsInvalid(false);
  }

  async function submit(event: { preventDefault(): void; currentTarget: HTMLFormElement }) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!chosen.length) {
      setProductsInvalid(true);
      setState('error');
      setMessage(c.productsHint);
      form.querySelector<HTMLInputElement>('input[name="products"]')?.focus();
      return;
    }
    const data = new FormData(form);
    const text = (key: string) => {
      const value = data.get(key);
      return typeof value === 'string' ? value.trim() || undefined : undefined;
    };
    const body = {
      type,
      name: text('name'),
      companyName: type === 'company' ? text('companyName') : undefined,
      taxNumber: text('taxNumber'),
      email: text('email'),
      phone: text('phone'),
      city: text('city'),
      website: text('website'),
      products: chosen,
      channel: text('channel'),
      note: text('note'),
      kvkkAccepted: data.get('kvkk') === 'on',
    };
    setState('sending');
    setMessage('');
    try {
      const response = await fetch(`${site.mainApi}/public/partners/applications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (response.ok) {
        setState('sent');
        return;
      }
      setState('error');
      setMessage(response.status === 429 ? c.rateLimited : response.status === 400 ? c.invalid : c.error);
    } catch {
      setState('error');
      setMessage(c.error);
    }
  }

  if (state === 'sent') {
    return <div className="partner-sent" aria-live="polite"><CheckCircle2 size={34} /><h3>{c.sentTitle}</h3><p>{c.sentText}</p></div>;
  }

  const optional = <small>({c.optional})</small>;
  return <form className="partner-form" onSubmit={submit}>
    <fieldset className="partner-segment">
      <legend>{c.type}</legend>
      {(['individual', 'company'] as const).map(value => <label key={value} className={type === value ? 'active' : ''}>
        <input type="radio" name="type" value={value} checked={type === value} onChange={() => setType(value)} />{value === 'individual' ? c.individual : c.company}
      </label>)}
    </fieldset>
    <div className="partner-form-grid">
      <label className="partner-field"><span>{c.name}</span><input name="name" required minLength={2} maxLength={120} autoComplete="name" /></label>
      {type === 'company' && <label className="partner-field"><span>{c.companyName}</span><input name="companyName" required maxLength={160} autoComplete="organization" /></label>}
      <label className="partner-field"><span>{c.email}</span><input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
      <label className="partner-field"><span>{c.phone}</span><input name="phone" type="tel" required minLength={7} maxLength={40} autoComplete="tel" /></label>
      <label className="partner-field"><span>{c.taxNumber} {optional}</span><input name="taxNumber" inputMode="numeric" pattern="[0-9]{10,11}" maxLength={11} /></label>
      <label className="partner-field"><span>{c.city} {optional}</span><input name="city" maxLength={80} autoComplete="address-level2" /></label>
      <label className="partner-field partner-wide"><span>{c.website} {optional}</span><input name="website" maxLength={300} autoComplete="url" /></label>
    </div>
    <fieldset className="partner-products" aria-describedby="partner-products-hint" aria-invalid={productsInvalid || undefined}>
      <legend>{c.productsField}</legend>
      <p id="partner-products-hint">{c.productsHint}</p>
      <div>{PARTNER_WAVE_ONE.map(id => <label key={id} className={chosen.includes(id) ? 'active' : ''}>
        <input type="checkbox" name="products" value={id} checked={chosen.includes(id)} onChange={() => toggle(id)} />{productName(id)}
      </label>)}</div>
    </fieldset>
    <label className="partner-field"><span>{c.channel} {optional}</span><textarea name="channel" rows={3} maxLength={500} placeholder={c.channelHint} /></label>
    <label className="partner-field"><span>{c.note} {optional}</span><textarea name="note" rows={3} maxLength={1000} /></label>
    <label className="partner-consent">
      <input type="checkbox" name="kvkk" required />
      <span>{c.kvkk} <Link href="/gizlilik-politikasi#partner-basvurulari">{c.kvkkLink}</Link></span>
    </label>
    {message && <p className="partner-form-message" role="alert">{message}</p>}
    <button className="button" type="submit" disabled={state === 'sending'}>{state === 'sending' ? c.sending : c.submit}<ArrowRight size={18} /></button>
  </form>;
}

export default function PartnerPage() {
  const { locale } = usePreferences();
  const c = partnerCopy[locale];
  const u = ui[locale];
  useScrollReveal(locale);
  const waveOne = useMemo(() => PARTNER_WAVE_ONE.map(byId).filter(p => p !== undefined), []);
  const waveTwo = useMemo(() => PARTNER_WAVE_TWO.map(byId).filter(p => p !== undefined), []);

  return <main id="main" className="partner-page">
    <section className="portfolio-hero wrap">
      <div className="portfolio-breadcrumb"><Link href="/">{u.home}</Link><ArrowRight size={14} /><span>{c.crumb}</span></div>
      <div className="partner-hero" data-reveal>
        <span className="portfolio-kicker"><span className="status-dot" />{c.kicker}</span>
        <h1>{c.title}</h1>
        <p>{c.lead}</p>
        <div className="partner-hero-actions"><a className="button" href="#basvuru">{c.apply}<ArrowRight size={18} /></a><a className="text-link" href="#hesapla">{c.calculate}<ArrowUpRight size={18} /></a></div>
      </div>
      <dl className="partner-stats" data-reveal>{c.stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </section>

    <section className="partner-section wrap" aria-labelledby="partner-how">
      <div className="partner-heading" data-reveal><span className="section-label">{c.howLabel}</span><h2 id="partner-how">{c.howTitle}</h2></div>
      <ol className="partner-steps">{c.steps.map(([title, body], i) => <li key={title} data-reveal><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></li>)}</ol>
    </section>

    <section className="partner-section wrap" aria-labelledby="partner-who">
      <div className="partner-heading" data-reveal><span className="section-label">{c.whoLabel}</span><h2 id="partner-who">{c.whoTitle}</h2><p>{c.whoText}</p></div>
      <ul className="partner-profiles">{c.profiles.map(([title, fit, body]) => <li key={title} data-reveal><span>{fit}</span><h3>{title}</h3><p>{body}</p></li>)}</ul>
    </section>

    <section className="partner-section wrap" aria-labelledby="partner-products">
      <div className="partner-heading" data-reveal><span className="section-label">{c.productsLabel}</span><h2 id="partner-products">{c.productsTitle}</h2><p>{c.productsText}</p></div>
      <h3 className="partner-subtitle">{c.waveOne}</h3>
      <ul className="partner-product-list">{waveOne.map(p => <li key={p.id}><Link href={`/urunler/${p.id}`}><strong>{p.name}</strong><span>{p.category[locale]}</span></Link></li>)}</ul>
      <h3 className="partner-subtitle"><Clock3 size={16} />{c.waveTwo}</h3>
      <ul className="partner-product-list is-muted">{waveTwo.map(p => <li key={p.id}><Link href={`/urunler/${p.id}`}><strong>{p.name}</strong><span>{p.category[locale]}</span></Link></li>)}</ul>
      <p className="partner-footnote">{c.waveTwoNote}</p>
    </section>

    <section id="hesapla" className="partner-section wrap" aria-labelledby="partner-calc">
      <div className="partner-heading" data-reveal><span className="section-label">{c.calcLabel}</span><h2 id="partner-calc">{c.calcTitle}</h2><p>{c.calcText}</p></div>
      <Calculator locale={locale} />
    </section>

    <section className="partner-section wrap" aria-labelledby="partner-rules">
      <div className="partner-heading" data-reveal><span className="section-label">{c.rulesLabel}</span><h2 id="partner-rules">{c.rulesTitle}</h2></div>
      <ul className="partner-rules">{c.rules.map(([title, body]) => <li key={title} data-reveal><CheckCircle2 size={20} /><div><h3>{title}</h3><p>{body}</p></div></li>)}</ul>
    </section>

    <section className="partner-section wrap" aria-labelledby="partner-faq">
      <div className="partner-heading" data-reveal><span className="section-label">{c.faqLabel}</span><h2 id="partner-faq">{c.faqTitle}</h2></div>
      <div className="partner-faq">{c.faq.map(([q, a]) => <details key={q}><summary>{q}<Plus size={18} /></summary><p>{a}</p></details>)}</div>
    </section>

    <section id="basvuru" className="partner-section partner-apply wrap" aria-labelledby="partner-form">
      <div className="partner-heading" data-reveal><span className="section-label">{c.formLabel}</span><h2 id="partner-form">{c.formTitle}</h2><p>{c.formText}</p></div>
      <ApplicationForm locale={locale} />
    </section>
  </main>;
}
