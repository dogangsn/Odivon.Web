'use client';

import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import Link from '@/components/plain-link';
import { MessageCircle, X, Send, CheckCircle2 } from 'lucide-react';
import type { Locale } from '@/lib/messages';
import { site } from '@/lib/site';

const copy = {
  tr: {
    launcher: 'Canlı Destek',
    open: 'Canlı destek penceresini aç',
    close: 'Kapat',
    title: 'Canlı Destek',
    status: 'Odivon ekibi',
    greeting: 'Merhaba! Size nasıl yardımcı olabiliriz? Mesajınızı bırakın, en kısa sürede e-posta ile dönüş yapalım.',
    name: 'Ad Soyad',
    email: 'E-posta',
    message: 'Mesajınız',
    namePlaceholder: 'Adınız ve soyadınız',
    emailPlaceholder: 'ornek@firma.com',
    messagePlaceholder: 'Hangi ürünle ilgileniyorsunuz, nasıl yardımcı olabiliriz?',
    privacy: 'Gönder butonuna bastığınızda bilgileriniz yalnızca talebinize yanıt vermek için kullanılır.',
    privacyLink: 'Gizlilik Politikası',
    send: 'Gönder',
    sending: 'Gönderiliyor…',
    successTitle: 'Mesajınız bize ulaştı',
    successText: 'Teşekkürler! Ekibimiz en kısa sürede e-posta adresinize dönüş yapacak.',
    another: 'Yeni mesaj yaz',
    invalid: 'Lütfen adınızı, geçerli bir e-posta adresini ve mesajınızı yazın.',
    failed: 'Mesaj şu anda gönderilemedi. Lütfen tekrar deneyin ya da bize doğrudan yazın:',
  },
  en: {
    launcher: 'Live Support',
    open: 'Open live support',
    close: 'Close',
    title: 'Live Support',
    status: 'Odivon team',
    greeting: 'Hi! How can we help? Leave us a message and we will get back to you by email shortly.',
    name: 'Full name',
    email: 'Email',
    message: 'Your message',
    namePlaceholder: 'Your full name',
    emailPlaceholder: 'name@company.com',
    messagePlaceholder: 'Which product are you interested in, and how can we help?',
    privacy: 'By sending, your details are used only to reply to your request.',
    privacyLink: 'Privacy Policy',
    send: 'Send',
    sending: 'Sending…',
    successTitle: 'Your message has reached us',
    successText: 'Thank you! Our team will reply to your email address shortly.',
    another: 'Write a new message',
    invalid: 'Please enter your name, a valid email address and your message.',
    failed: 'Your message could not be sent right now. Please try again or email us directly:',
  },
} satisfies Record<Locale, Record<string, string>>;

type Status = 'idle' | 'sending' | 'sent' | 'invalid' | 'failed';
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

export function LiveSupport({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });
  const openedAt = useRef(0);
  const firstField = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    openedAt.current = Date.now();
    const id = window.setTimeout(() => firstField.current?.focus(), 60);
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => { window.clearTimeout(id); window.removeEventListener('keydown', onKey); };
  }, [open]);

  function update(field: keyof typeof form, value: string) {
    setForm(current => ({ ...current, [field]: value }));
    if (status === 'invalid' || status === 'failed') setStatus('idle');
  }

  async function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    if (form.name.trim().length < 2 || !EMAIL_RE.test(form.email.trim()) || form.message.trim().length < 5) {
      setStatus('invalid');
      return;
    }
    setStatus('sending');
    try {
      const response = await fetch('/api/canli-destek', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, page: window.location.pathname, elapsed: Date.now() - openedAt.current }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus('sent');
      setForm({ name: '', email: '', message: '', website: '' });
    } catch {
      setStatus('failed');
    }
  }

  return <div className="live-support" data-open={open || undefined}>
    {open && <section className="live-support-panel" aria-labelledby="live-support-title">
      <header className="live-support-head">
        <span className="live-support-avatar" aria-hidden="true"><span className="brand-symbol" /></span>
        <div>
          <h2 id="live-support-title">{t.title}</h2>
          <p><span className="live-support-dot" aria-hidden="true" />{t.status}</p>
        </div>
        <button type="button" className="live-support-close" onClick={close} aria-label={t.close}><X size={18} /></button>
      </header>
      {status === 'sent'
        ? <div className="live-support-success" aria-live="polite">
            <CheckCircle2 size={40} aria-hidden="true" />
            <h3>{t.successTitle}</h3>
            <p>{t.successText}</p>
            <button type="button" className="live-support-secondary" onClick={() => setStatus('idle')}>{t.another}</button>
          </div>
        : <form className="live-support-body" onSubmit={submit} noValidate>
            <p className="live-support-bubble">{t.greeting}</p>
            <label>{t.name}<input ref={firstField} name="name" autoComplete="name" maxLength={100} required value={form.name} placeholder={t.namePlaceholder} onChange={e => update('name', e.target.value)} /></label>
            <label>{t.email}<input name="email" type="email" inputMode="email" autoComplete="email" maxLength={200} required value={form.email} placeholder={t.emailPlaceholder} onChange={e => update('email', e.target.value)} /></label>
            <label>{t.message}<textarea name="message" rows={4} maxLength={3000} required value={form.message} placeholder={t.messagePlaceholder} onChange={e => update('message', e.target.value)} /></label>
            <input className="live-support-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={e => update('website', e.target.value)} />
            {status === 'invalid' && <p className="live-support-error" role="alert">{t.invalid}</p>}
            {status === 'failed' && <p className="live-support-error" role="alert">{t.failed} <a href={`mailto:${site.email}`}>{site.email}</a></p>}
            <p className="live-support-note">{t.privacy} <Link href="/gizlilik-politikasi">{t.privacyLink}</Link></p>
            <button type="submit" className="live-support-send" disabled={status === 'sending'}>{status === 'sending' ? t.sending : t.send}<Send size={16} aria-hidden="true" /></button>
          </form>}
    </section>}
    <button ref={launcher} type="button" className="live-support-launcher" aria-expanded={open} aria-label={open ? t.close : t.open} onClick={() => (open ? close() : setOpen(true))}>
      {open ? <X size={22} aria-hidden="true" /> : <MessageCircle size={22} aria-hidden="true" />}
      {!open && <span className="live-support-label">{t.launcher}</span>}
    </button>
  </div>;
}
