import { localized } from './i18n.ts';
import type { BaseLocale, Locale } from './messages';

const baseConsent = {
  tr: {
    title: 'Çerez tercihleri',
    text: 'Siteyi çalıştırmak için zorunlu tercihleri tarayıcında saklıyoruz. İzin verirsen, siteyi nasıl kullandığını anlamak için analitik çerezler de kullanırız.',
    policy: 'Çerez ve gizlilik politikası',
    accept: 'Tümünü kabul et',
    reject: 'Reddet',
    settings: 'Tercihleri yönet',
    save: 'Seçimi kaydet',
    necessary: 'Zorunlu',
    necessaryText: 'Dil, görünüm ve çerez seçimin. Site bunlar olmadan düzgün çalışmaz.',
    alwaysOn: 'Her zaman açık',
    analytics: 'Analitik',
    analyticsText: 'Google Analytics ile anonimleştirilmiş ziyaret istatistikleri.',
    reopen: 'Çerez tercihleri',
  },
  en: {
    title: 'Cookie preferences',
    text: 'We store essential preferences in your browser to run the site. With your permission we also use analytics cookies to understand how the site is used.',
    policy: 'Cookie and privacy policy',
    accept: 'Accept all',
    reject: 'Reject',
    settings: 'Manage preferences',
    save: 'Save choice',
    necessary: 'Essential',
    necessaryText: 'Your language, appearance and cookie choice. The site does not work properly without them.',
    alwaysOn: 'Always on',
    analytics: 'Analytics',
    analyticsText: 'Anonymised visit statistics with Google Analytics.',
    reopen: 'Cookie preferences',
  },
} as const;

const baseShell = {
  tr: { cta: 'Bize ulaşın', privacy: 'Gizlilik Politikası', terms: 'Kullanım Şartları', legalNav: 'Yasal bağlantılar', mailSubject: 'Odivon hakkında bilgi talebi' },
  en: { cta: 'Contact us', privacy: 'Privacy Policy', terms: 'Terms of Use', legalNav: 'Legal links', mailSubject: 'Odivon information request' },
} as const;

export const consentMessages = localized(baseConsent) as unknown as Record<Locale, (typeof baseConsent)[BaseLocale]>;
export const shellMessages = localized(baseShell) as unknown as Record<Locale, (typeof baseShell)[BaseLocale]>;
