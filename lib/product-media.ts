import { localized } from './i18n.ts';
import type { Locale } from './messages';

// Real screenshots taken from each product's own website (images live in
// public/gorseller/urunler/<id>/). A product without an entry keeps the icon
// visual on its card and page. `card` is a smaller crop of the first screen.
export type ProductShot = { src: string; width: number; height: number; mobile?: boolean; alt: Record<Locale, string> };
export type ProductMedia = { card: string; shots: ProductShot[] };

export const productMedia = localized<Record<string, ProductMedia>>({
  'odivon-pro-hair': {
    card: '/gorseller/urunler/odivon-pro-hair/kart.webp',
    shots: [
      { src: '/gorseller/urunler/odivon-pro-hair/panel.webp', width: 1600, height: 1000, alt: { tr: 'Yönetim paneli: günlük randevu, ciro, onay bekleyen randevular ve personel performansı', en: 'Dashboard: daily appointments, revenue, pending approvals and staff performance' } },
      { src: '/gorseller/urunler/odivon-pro-hair/takvim.webp', width: 1600, height: 1000, alt: { tr: 'Günlük randevu takvimi: her uzmanın randevuları ayrı sütunda, saat saat', en: 'Daily appointment calendar: each specialist in their own column, hour by hour' } },
      { src: '/gorseller/urunler/odivon-pro-hair/kasa.webp', width: 1600, height: 1000, alt: { tr: 'Kasa (POS) ekranı: hizmet listesi, sepet ve ödeme bölümü', en: 'Checkout (POS) screen: service list, cart and payment' } },
      { src: '/gorseller/urunler/odivon-pro-hair/musteriler.webp', width: 1600, height: 1000, alt: { tr: 'Müşteri listesi: telefon, son ziyaret, toplam harcama ve ziyaret sayısı', en: 'Customer list: phone, last visit, total spend and visit count' } },
      { src: '/gorseller/urunler/odivon-pro-hair/ciro.webp', width: 1600, height: 1000, alt: { tr: 'Ciro raporu: toplam ciro, günlük ortalama ve kategori dağılımı', en: 'Revenue report: total revenue, daily average and category breakdown' } },
      { src: '/gorseller/urunler/odivon-pro-hair/online-randevu.webp', width: 333, height: 720, mobile: true, alt: { tr: 'Müşterinin telefondan gördüğü online randevu sayfası', en: 'The online booking page customers see on their phone' } },
    ],
  },
  'odivon-gym': {
    card: '/gorseller/urunler/odivon-gym/kart.webp',
    shots: [
      { src: '/gorseller/urunler/odivon-gym/panel.webp', width: 1440, height: 900, alt: { tr: 'Yönetim paneli: üye sayısı, aktif üyelikler, yenileme bekleyenler ve canlı turnike akışı', en: 'Dashboard: member count, active memberships, pending renewals and live turnstile feed' } },
      { src: '/gorseller/urunler/odivon-gym/turnike.webp', width: 1440, height: 900, alt: { tr: 'Turnike ekranı: kapı durumu ve canlı geçiş akışı', en: 'Turnstile screen: gate status and live entry feed' } },
      { src: '/gorseller/urunler/odivon-gym/odemeler.webp', width: 1440, height: 900, alt: { tr: 'Taksit ve borç takibi: parçalı ödemeler ve alacak listesi', en: 'Instalments and debts: split payments and receivables' } },
      { src: '/gorseller/urunler/odivon-gym/yenileme.webp', width: 1440, height: 900, alt: { tr: 'Abonelik yenileme: süresi biten ve bitmek üzere olan üyeler', en: 'Membership renewals: expired and expiring members' } },
    ],
  },
  'odivon-vet': {
    card: '/gorseller/urunler/odivon-vet/kart.webp',
    shots: [
      { src: '/gorseller/urunler/odivon-vet/panel.webp', width: 1600, height: 1000, alt: { tr: 'Klinik özeti ekranı', en: 'Clinic overview screen' } },
      { src: '/gorseller/urunler/odivon-vet/takvim.webp', width: 1600, height: 1000, alt: { tr: 'Randevu takvimi', en: 'Appointment calendar' } },
      { src: '/gorseller/urunler/odivon-vet/hastalar.webp', width: 1600, height: 1000, alt: { tr: 'Hasta listesi ve hasta kartları', en: 'Patient list and patient cards' } },
      { src: '/gorseller/urunler/odivon-vet/muayene.webp', width: 1600, height: 1000, alt: { tr: 'Muayene kayıtları', en: 'Examination records' } },
      { src: '/gorseller/urunler/odivon-vet/asilar.webp', width: 1600, height: 1000, alt: { tr: 'Aşı kayıtları ve yaklaşan aşılar', en: 'Vaccination records and upcoming doses' } },
      { src: '/gorseller/urunler/odivon-vet/raporlar.webp', width: 1600, height: 1000, alt: { tr: 'Klinik raporları', en: 'Clinic reports' } },
    ],
  },
  'odivon-farm': {
    card: '/gorseller/urunler/odivon-farm/kart.webp',
    shots: [
      { src: '/gorseller/urunler/odivon-farm/panel.webp', width: 1600, height: 1000, alt: { tr: 'Ana sayfa: sürü, gebelik, süt verimi ve görev özetleri', en: 'Home: herd, pregnancy, milk yield and task summaries' } },
      { src: '/gorseller/urunler/odivon-farm/hayvanlar.webp', width: 1600, height: 1000, alt: { tr: 'Her hayvanın dijital kimlik kartı', en: 'A digital ID card for every animal' } },
      { src: '/gorseller/urunler/odivon-farm/mobil.webp', width: 333, height: 720, mobile: true, alt: { tr: 'OdivonFARM telefonda', en: 'OdivonFARM on a phone' } },
      { src: '/gorseller/urunler/odivon-farm/mobil-hayvanlar.webp', width: 333, height: 720, mobile: true, alt: { tr: 'Hayvan listesi telefonda', en: 'Animal list on a phone' } },
    ],
  },
  'odivon-pro-beauty': {
    card: '/gorseller/urunler/odivon-pro-beauty/kart.webp',
    shots: [
      { src: '/gorseller/urunler/odivon-pro-beauty/panel.webp', width: 1600, height: 1000, alt: { tr: 'Genel bakış: günün randevuları, ciro eğilimi ve canlı doluluk', en: 'Overview: today’s appointments, revenue trend and live occupancy' } },
      { src: '/gorseller/urunler/odivon-pro-beauty/takvim.webp', width: 1600, height: 1000, alt: { tr: 'Haftalık randevu takvimi: uzman ve hizmet bazlı randevular', en: 'Weekly appointment calendar by specialist and service' } },
      { src: '/gorseller/urunler/odivon-pro-beauty/online-randevu.webp', width: 1600, height: 1000, alt: { tr: 'Müşterinin hizmet, uzman, gün ve saat seçtiği online randevu sayfası', en: 'Online booking page where customers pick a service, specialist, day and time' } },
      { src: '/gorseller/urunler/odivon-pro-beauty/ai-asistan.webp', width: 1600, height: 1000, alt: { tr: 'AI randevu asistanı: deneme sohbeti ve oluşturulan randevu', en: 'AI booking assistant: a sample chat and the appointment it created' } },
      { src: '/gorseller/urunler/odivon-pro-beauty/musteriler.webp', width: 1600, height: 1000, alt: { tr: 'Müşteri CRM listesi: segment, iletişim ve durum bilgileri', en: 'Customer CRM list: segment, contact and status' } },
      { src: '/gorseller/urunler/odivon-pro-beauty/raporlar.webp', width: 1600, height: 1000, alt: { tr: 'Rapor merkezi: ciro, seans doluluğu ve ödeme yöntemi dağılımı', en: 'Report centre: revenue, session occupancy and payment methods' } },
    ],
  },
  'odivon-rent-a-car': {
    card: '/gorseller/urunler/odivon-rent-a-car/kart.webp',
    shots: [
      { src: '/gorseller/urunler/odivon-rent-a-car/panel.webp', width: 1440, height: 900, alt: { tr: 'Genel bakış: müsait ve kiradaki araçlar, günlük tahsilat, geciken iadeler', en: 'Overview: available and rented cars, daily collections, late returns' } },
      { src: '/gorseller/urunler/odivon-rent-a-car/takvim.webp', width: 1440, height: 900, alt: { tr: 'Araç takvimi: araçlar satır, günler sütun olarak kiralama blokları', en: 'Vehicle calendar: cars as rows, days as columns, rentals as blocks' } },
      { src: '/gorseller/urunler/odivon-rent-a-car/kiralama.webp', width: 1440, height: 900, alt: { tr: 'Kiralama detayı: sözleşme tutarı, tahsilat, bakiye ve depozito', en: 'Rental details: contract amount, collected, balance and deposit' } },
      { src: '/gorseller/urunler/odivon-rent-a-car/araclar.webp', width: 1440, height: 900, alt: { tr: 'Araç listesi: plaka, segment, şube, kilometre ve belge durumu', en: 'Vehicle list: plate, segment, branch, mileage and document status' } },
      { src: '/gorseller/urunler/odivon-rent-a-car/finans.webp', width: 1440, height: 900, alt: { tr: 'Kasa ve finans: tahsilat, iade, gider ve net nakit akışı', en: 'Cash and finance: collections, refunds, expenses and net cash flow' } },
      { src: '/gorseller/urunler/odivon-rent-a-car/online-rezervasyon.webp', width: 1440, height: 900, alt: { tr: 'Müşterinin gördüğü online rezervasyon sayfası', en: 'The online reservation page customers see' } },
    ],
  },
});
