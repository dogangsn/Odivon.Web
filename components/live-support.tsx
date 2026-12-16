'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import type { Locale } from '@/lib/messages';

/**
 * Odivon Canlı Destek: tüm ürünlerin ortak sohbet widget'ı (MainAPI /widget/odivon-chat.js).
 * Mesajlar Odivon yönetim panelindeki "Canlı Destek" ekranına düşer ve ürüne göre gruplanır.
 * Ürün sayfasında (/urunler/odivon-gym) görüşme o ürünle, diğer sayfalarda "odivon" ile başlar;
 * data-site sayesinde ziyaretçi sayfalar arasında gezse de tek görüşmesi kalır.
 */
const WIDGET_SRC = 'https://mainapi.odivon.com/widget/odivon-chat.js';

/** /urunler slug'ı → MainAPI ürün kodu (çoğunda "odivon-" öneki atılır). */
const PRODUCT_CODES: Record<string, string> = {
  'odivon-pro-beauty': 'beauty',
  'odivon-pro-hair': 'hair',
  'odivon-rent-a-car': 'rentacar',
  'odivon-driving-school': 'drivingschool',
};

export function productCodeFor(pathname: string): string {
  const slug = /^\/urunler\/([^/]+)/.exec(pathname)?.[1];
  if (!slug) return 'odivon';
  return PRODUCT_CODES[slug] ?? (slug.replace(/^odivon-/, '') || 'odivon');
}

type OdivonChatApi = { setProduct(code: string): void; setLang(lang: string): void };
const chatApi = () => (window as unknown as { OdivonChat?: OdivonChatApi }).OdivonChat;

export function LiveSupport({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const product = productCodeFor(pathname);
  const latest = useRef({ product, locale });
  latest.current = { product, locale };

  useEffect(() => {
    if (document.querySelector('script[data-odivon-chat-loader]')) return;
    const script = document.createElement('script');
    script.src = WIDGET_SRC;
    script.async = true;
    script.dataset.odivonChatLoader = '1';
    script.dataset.product = product;
    script.dataset.site = 'odivon-web';
    script.dataset.lang = locale;
    script.dataset.color = '#7c3aed';
    // Betik yüklenirken sayfa ya da dil değişmiş olabilir: en güncel değerleri ilet.
    script.onload = () => {
      chatApi()?.setProduct(latest.current.product);
      chatApi()?.setLang(latest.current.locale);
    };
    document.body.appendChild(script);
    // Yalnızca ilk yüklemede: sonraki sayfa / dil değişimleri aşağıdaki efektlerle iletilir.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    chatApi()?.setProduct(product);
  }, [product]);

  useEffect(() => {
    chatApi()?.setLang(locale);
  }, [locale]);

  return null;
}
