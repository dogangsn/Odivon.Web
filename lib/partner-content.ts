import { localized } from './i18n.ts';
import type { Locale } from './messages';

// /partnerlik copy. Program rules mirror MainAPI modules/partners (rate, hold, payout threshold,
// claim window) and the sales partner contract; change them together.
export const PARTNER_RATE = 0.25;
export const PARTNER_VAT = 0.2;

/** Products a partner can refer: wave 1 sells online today, wave 2 joins at launch. */
export const PARTNER_WAVE_ONE = [
  'odivon-gym', 'odivon-vet', 'odivon-farm', 'odivon-spa', 'odivon-pro-beauty', 'odivon-pro-hair',
  'odivon-rent-a-car', 'odivon-driving-school', 'odivon-park', 'odivon-apm', 'odivon-diet', 'odivon-fgas',
  'odivon-fire-safe', 'odivon-food-label', 'odivon-kids', 'odivon-fatura-pro', 'odivon-erp',
] as const;
export const PARTNER_WAVE_TWO = ['odivon-machine-ce', 'odivon-product-safe', 'odivon-pay-fair', 'odivon-cargo-docs', 'odivon-cyber-ready'] as const;

/** odivon.com product id → MainAPI pricing module (`public/saas-pricing?product=`); null = default prices. */
export const PRICING_MODULE: Record<string, string | null> = {
  'odivon-gym': 'gym', 'odivon-vet': 'vet', 'odivon-farm': 'farm', 'odivon-spa': 'spa', 'odivon-pro-beauty': 'beauty',
  'odivon-pro-hair': 'hair', 'odivon-rent-a-car': 'rentacar', 'odivon-driving-school': 'drivingschool', 'odivon-park': 'parking',
  'odivon-apm': 'apm', 'odivon-diet': 'diet', 'odivon-fgas': 'fgas', 'odivon-fire-safe': 'fire-safe', 'odivon-food-label': 'food-label',
  'odivon-kids': 'kids', 'odivon-fatura-pro': null, 'odivon-erp': null,
};

type Pair = readonly [string, string];

export type PartnerCopy = {
  crumb: string; kicker: string; title: string; lead: string; apply: string; calculate: string;
  stats: readonly Pair[];
  howLabel: string; howTitle: string; steps: readonly Pair[];
  whoLabel: string; whoTitle: string; whoText: string; profiles: readonly (readonly [string, string, string])[];
  productsLabel: string; productsTitle: string; productsText: string; waveOne: string; waveTwo: string; waveTwoNote: string;
  calcLabel: string; calcTitle: string; calcText: string; product: string; plan: string; cycle: string; monthly: string; yearly: string;
  customers: string; perCustomer: string; perMonth: string; perYear: string; netNote: string; livePrices: string; fallbackPrices: string; loading: string;
  rulesLabel: string; rulesTitle: string; rules: readonly Pair[];
  faqLabel: string; faqTitle: string; faq: readonly Pair[];
  formLabel: string; formTitle: string; formText: string;
  type: string; individual: string; company: string; name: string; companyName: string; taxNumber: string; email: string; phone: string; city: string; website: string;
  productsField: string; productsHint: string; channel: string; channelHint: string; note: string; kvkk: string; kvkkLink: string;
  submit: string; sending: string; sentTitle: string; sentText: string; error: string; rateLimited: string; invalid: string; required: string; optional: string;
};

export const partnerCopy = localized<Record<Locale, PartnerCopy>>({
  tr: {
    crumb: 'Satış ortaklığı', kicker: 'ODIVON SATIŞ ORTAKLIĞI PROGRAMI',
    title: 'Odivon’u önerin, her abonelik ödemesinden %25 kazanın.',
    lead: 'Sektörünüzü tanıyorsunuz, işletmelerle her gün konuşuyorsunuz. Odivon ürünlerini doğru işletmeyle buluşturun; müşteri abone kaldığı sürece her net ödemenin %25’i sizin.',
    apply: 'Satış ortağı olmak için başvur', calculate: 'Kazancını hesapla',
    stats: [['%25', 'net tahsilattan pay'], ['Süresiz', 'müşteri abone kaldıkça'], ['Aylık', 'hakediş ve ödeme'], ['0 TL', 'katılım ücreti']],
    howLabel: '01 / NASIL ÇALIŞIR', howTitle: 'Dört adımda satış ortağı olun.',
    steps: [
      ['Başvurun', 'Bireysel ya da kurumsal olarak formu doldurun; hangi ürünleri, hangi kanaldan önereceğinizi yazın.'],
      ['Onay ve sözleşme', 'Satış ortaklığı ekibi başvurunuzu birkaç iş günü içinde değerlendirir. Onaydan sonra satış ortağı panelinize girip sözleşmeyi onaylarsınız.'],
      ['Bağlantınızı paylaşın', 'Panelde size özel satış ortağı bağlantısı ve kodu bulunur. İşletme bağlantınızla gelir ya da kayıt sonrası kodunuzu girer.'],
      ['Kazancınızı izleyin', 'İşletmenin her abonelik ödemesi panelinize komisyon olarak düşer; 30 günlük bekleme sonrası aylık hakedişe eklenir.'],
    ],
    whoLabel: '02 / KİMLER İÇİN', whoTitle: 'İşletmelerle zaten çalışanlar için.',
    whoText: 'Program bireysel ve kurumsal satış ortaklarına açık. En iyi sonuç, ürünün hitap ettiği işletmelerle doğal bir ilişkisi olanlardan gelir.',
    profiles: [
      ['Mali müşavirler', 'FaturaPro, ERP', 'Müvekkillerinize fatura, gider ve raporlama için hazır bir araç önerin.'],
      ['Spor ekipmanı tedarikçileri', 'GYM', 'Salon kurulumlarında üyelik ve antrenman takibini paketin parçası yapın.'],
      ['Veteriner ilaç depoları', 'VET, FARM', 'Klinik ve çiftlik müşterilerinize hasta, sürü ve stok takibini getirin.'],
      ['Kozmetik ve cihaz bayileri', 'ProBeauty, Pro Hair, SPA', 'Salonlara randevu, müşteri ve kasa yönetimini birlikte sunun.'],
      ['Yangın ve soğutma firmaları', 'FireSafe, F-Gas', 'Bakım ve uyumluluk kayıtlarını müşterileriniz için düzenli hale getirin.'],
      ['Filo, otopark ve danışmanlık', 'RentACar, Park, FoodLabel', 'Operasyon ve mevzuat süreçlerinde çalıştığınız işletmelere çözüm önerin.'],
      ['Sektör çalışanları ve eğitmenler', 'Tüm ürünler', 'Eğitimlerinizde, içeriklerinizde ve topluluklarınızda deneyiminizi paylaşın.'],
    ],
    productsLabel: '03 / ÜRÜNLER', productsTitle: 'Hangi ürünleri önerebilirsiniz?',
    productsText: 'Online abonelikle satılan ürünlerin tamamı programa dahil. Geliştirme aşamasındaki ürünler canlıya çıktığında listeye eklenir.',
    waveOne: 'Şimdi önerebileceğiniz ürünler', waveTwo: 'Canlıya çıkınca eklenecekler',
    waveTwoNote: 'OdivonAPI, OdivonSamoInt, OdivonSchool ve Odivon ikimiz proje veya bireysel satış modeliyle çalıştığı için bu programın dışındadır.',
    calcLabel: '04 / HESAPLAYICI', calcTitle: 'Ne kadar kazanabilirsiniz?',
    calcText: 'Ürünü, paketi ve getireceğiniz işletme sayısını seçin. Hesap, güncel liste fiyatlarının KDV hariç tutarı üzerinden yapılır.',
    product: 'Ürün', plan: 'Paket', cycle: 'Ödeme dönemi', monthly: 'Aylık', yearly: 'Yıllık',
    customers: 'Getirdiğiniz işletme sayısı', perCustomer: 'İşletme başına aylık', perMonth: 'Aylık tahmini kazanç', perYear: 'Yıllık tahmini kazanç',
    netNote: 'Fiyatların KDV dahil olduğu varsayılır; komisyon KDV hariç net tutarın %25’idir. İade ve iptaller düşülür. Bu hesap bir taahhüt değildir.',
    livePrices: 'Güncel liste fiyatları', fallbackPrices: 'Fiyatlar yüklenemedi; varsayılan liste fiyatları gösteriliyor.', loading: 'Fiyatlar yükleniyor…',
    rulesLabel: '05 / KURALLAR', rulesTitle: 'Açık ve ölçülebilir kurallar.',
    rules: [
      ['Kim getirdiyse onun', 'İşletme satış ortağı bağlantısıyla gelirse bağlantı 60 gün geçerlidir; ya da kayıttan sonraki 14 gün içinde satış ortağı kodu girilir. İlk geçerli kod kazanır ve sonradan değişmez.'],
      ['Yalnızca yeni müşteriler', 'Zaten Odivon kullanan, Odivon satış ekibinin son 30 günde görüştüğü ya da satış ortağının kendi işletmesi olan hesaplar için komisyon oluşmaz.'],
      ['Net tahsilat üzerinden', 'Komisyon, gerçekleşen her abonelik ödemesinin KDV hariç tutarından hesaplanır. Test ödemeleri, iadeler ve ters ibrazlar hesaba girmez.'],
      ['30 gün bekleme, aylık ödeme', 'Komisyon, iade süresi dolunca hakedişe geçer. Hakedişler her ay hazırlanır; 500 TL altındaki tutar bir sonraki aya devreder.'],
      ['Fiyat taahhüdü yok', 'Satış ortakları Odivon adına indirim, fiyat ya da özel koşul taahhüt edemez; Odivon markasıyla ücretli reklam veremez ve istenmeyen ileti gönderemez.'],
      ['Ayrılsanız da devam', 'Sözleşme ihlal dışında bir nedenle sona ererse, getirdiğiniz müşterilerden 6 ay daha komisyon almaya devam edersiniz.'],
    ],
    faqLabel: '06 / SIKÇA SORULANLAR', faqTitle: 'Merak edilenler.',
    faq: [
      ['Satış ortağı olmak ücretli mi?', 'Hayır. Başvuru, panel ve pazarlama materyalleri ücretsizdir; satış hedefi ya da asgari adet şartı yoktur.'],
      ['Komisyonu ne kadar süre alırım?', 'Getirdiğiniz işletmenin aboneliği devam ettiği ve ödemesini yaptığı sürece. Aylık ödeyen işletmede her ay, yıllık ödeyende her yıl ödeme anında komisyon oluşur. Oran, işletmenin size bağlandığı gündeki orandır ve o işletme için değişmez.'],
      ['Ödemeyi nasıl alırım?', 'Kurumsal satış ortakları hakediş tutarı için fatura keser. Bireysel satış ortaklarına ödeme, mevzuata uygun belge (gider pusulası ve stopaj) ile yapılır. Ödeme banka havalesiyle yapılır.'],
      ['Müşteri paket değiştirirse ne olur?', 'Komisyon her zaman gerçekleşen ödeme üzerinden hesaplanır. Üst pakete geçen işletmeden daha fazla, alt pakete geçenden daha az komisyon alırsınız.'],
      ['Müşterimi kimin getirdiğini nasıl görürüm?', 'Satış ortağı panelinde getirdiğiniz işletmeleri, ürününü, abonelik durumunu ve her ödemeden doğan komisyonu ayrı ayrı görürsünüz.'],
      ['Başvurum ne kadar sürede sonuçlanır?', 'Başvurular genellikle 3–5 iş günü içinde değerlendirilir. Sonuç, başvuruda yazdığınız e-posta adresine gönderilir.'],
    ],
    formLabel: '07 / BAŞVURU', formTitle: 'Satış ortaklığı başvurusu',
    formText: 'Başvurunuz Odivon satış ortaklığı ekibine iletilir. Onaylanırsa satış ortağı paneline giriş bağlantısı e-posta ile gönderilir.',
    type: 'Başvuru türü', individual: 'Bireysel', company: 'Kurumsal', name: 'Ad soyad', companyName: 'Şirket unvanı', taxNumber: 'Vergi / T.C. kimlik no',
    email: 'E-posta', phone: 'Telefon', city: 'Şehir', website: 'Web sitesi veya sosyal medya',
    productsField: 'Önermek istediğiniz ürünler', productsHint: 'En az bir ürün seçin.',
    channel: 'Müşterilere nasıl ulaşıyorsunuz?', channelHint: 'Ör. 120 salon müşterimize düzenli ziyaret yapıyoruz.', note: 'Eklemek istedikleriniz',
    kvkk: 'Başvurumun değerlendirilmesi için kişisel verilerimin işlenmesine ilişkin', kvkkLink: 'KVKK aydınlatma metnini okudum.',
    submit: 'Başvuruyu gönder', sending: 'Gönderiliyor…', sentTitle: 'Başvurunuz alındı.',
    sentText: 'Teşekkürler. Başvurunuzu değerlendirip birkaç iş günü içinde e-posta ile dönüş yapacağız.',
    error: 'Başvuru gönderilemedi. Lütfen biraz sonra tekrar deneyin ya da info@odivon.com adresine yazın.',
    rateLimited: 'Kısa sürede çok fazla deneme yapıldı. Lütfen 10 dakika sonra tekrar deneyin.',
    invalid: 'Lütfen işaretli alanları kontrol edin.', required: 'zorunlu', optional: 'isteğe bağlı',
  },
  en: {
    crumb: 'Sales partners', kicker: 'ODIVON SALES PARTNER PROGRAM',
    title: 'Recommend Odivon. Earn 25% of every subscription payment.',
    lead: 'You know your sector and talk to businesses every day. Match them with the right Odivon product and earn 25% of every net payment for as long as they stay subscribed.',
    apply: 'Apply to become a sales partner', calculate: 'Estimate your earnings',
    stats: [['25%', 'of net revenue'], ['Recurring', 'while the customer stays'], ['Monthly', 'statements and payouts'], ['Free', 'to join']],
    howLabel: '01 / HOW IT WORKS', howTitle: 'Become a sales partner in four steps.',
    steps: [
      ['Apply', 'Fill in the form as an individual or a company and tell us which products you will recommend and how.'],
      ['Approval and contract', 'Our sales partner team reviews your application within a few business days. Once approved you sign in to your satış ortağı panel and accept the contract.'],
      ['Share your link', 'Your panel holds your personal sales partner link and code. A business arrives through your link or enters your code after signing up.'],
      ['Track your earnings', 'Every subscription payment of that business becomes a commission in your panel and joins the monthly statement after a 30-day hold.'],
    ],
    whoLabel: '02 / WHO IT IS FOR', whoTitle: 'For people who already work with businesses.',
    whoText: 'The program is open to individuals and companies. The best results come from sales partners with a natural relationship with the businesses a product serves.',
    profiles: [
      ['Accountants', 'FaturaPro, ERP', 'Give your clients a ready tool for invoices, expenses and reports.'],
      ['Fitness equipment suppliers', 'GYM', 'Make membership and training tracking part of every gym you equip.'],
      ['Veterinary distributors', 'VET, FARM', 'Bring patient, herd and stock tracking to your clinic and farm customers.'],
      ['Cosmetics and device dealers', 'ProBeauty, Pro Hair, SPA', 'Offer salons appointments, client records and till management together.'],
      ['Fire safety and refrigeration firms', 'FireSafe, F-Gas', 'Keep maintenance and compliance records in order for your customers.'],
      ['Fleet, parking and consultancy', 'RentACar, Park, FoodLabel', 'Recommend a solution to the businesses you already support.'],
      ['Sector professionals and trainers', 'All products', 'Share your experience in your courses, content and communities.'],
    ],
    productsLabel: '03 / PRODUCTS', productsTitle: 'Which products can you recommend?',
    productsText: 'Every product sold by online subscription is included. Products in development join the list when they go live.',
    waveOne: 'Products you can recommend now', waveTwo: 'Joining when they go live',
    waveTwoNote: 'OdivonAPI, OdivonSamoInt, OdivonSchool and Odivon ikimiz are sold as projects or to individuals and are not part of this program.',
    calcLabel: '04 / CALCULATOR', calcTitle: 'How much could you earn?',
    calcText: 'Choose a product, a plan and how many businesses you expect to bring. The estimate uses current list prices excluding VAT.',
    product: 'Product', plan: 'Plan', cycle: 'Billing', monthly: 'Monthly', yearly: 'Yearly',
    customers: 'Businesses you bring', perCustomer: 'Per business per month', perMonth: 'Estimated monthly earnings', perYear: 'Estimated yearly earnings',
    netNote: 'Prices are assumed to include VAT; the commission is 25% of the net amount excluding VAT. Refunds and cancellations are deducted. This is an estimate, not a promise.',
    livePrices: 'Current list prices', fallbackPrices: 'Prices could not be loaded; default list prices are shown.', loading: 'Loading prices…',
    rulesLabel: '05 / RULES', rulesTitle: 'Clear, measurable rules.',
    rules: [
      ['Whoever brought them', 'A sales partner link stays valid for 60 days, or the sales partner code can be entered within 14 days of sign-up. The first valid code wins and never changes.'],
      ['New customers only', 'No commission for businesses already using Odivon, contacted by the Odivon sales team in the last 30 days, or owned by the sales partner.'],
      ['On net revenue', 'The commission is calculated on each subscription payment excluding VAT. Test payments, refunds and chargebacks are excluded.'],
      ['30-day hold, monthly payout', 'Commissions become payable once the refund period ends. Statements are prepared monthly; amounts under 500 TL carry over.'],
      ['No price promises', 'Sales partners may not promise discounts or special terms on Odivon’s behalf, run paid ads on the Odivon brand or send unsolicited messages.'],
      ['It continues after you leave', 'If the contract ends for a reason other than a breach, you keep earning from the customers you brought for another 6 months.'],
    ],
    faqLabel: '06 / FAQ', faqTitle: 'Common questions.',
    faq: [
      ['Does it cost anything?', 'No. The application, panel and marketing materials are free, with no sales targets or minimum volume.'],
      ['How long do I earn?', 'For as long as the business you brought stays subscribed and keeps paying: every month for monthly plans and every year for yearly plans, when the payment is made. The rate is the one in effect when the business was linked to you and does not change for that business.'],
      ['How am I paid?', 'Companies invoice the statement amount. Individual sales partners are paid with the documents the law requires (expense voucher and withholding tax). Payouts are by bank transfer.'],
      ['What if the customer changes plan?', 'The commission always follows the actual payment: more for an upgrade, less for a downgrade.'],
      ['How do I see who I brought?', 'Your satış ortağı panel lists each business, its product, subscription status and the commission from every payment.'],
      ['How long does approval take?', 'Applications are usually reviewed within 3–5 business days. We send the result to the email address you applied with.'],
    ],
    formLabel: '07 / APPLY', formTitle: 'Sales partner application',
    formText: 'Your application goes to the Odivon sales partner team. If approved, you receive a sign-in link to the satış ortağı panel by email.',
    type: 'Applying as', individual: 'Individual', company: 'Company', name: 'Full name', companyName: 'Company name', taxNumber: 'Tax or national ID number',
    email: 'Email', phone: 'Phone', city: 'City', website: 'Website or social profile',
    productsField: 'Products you want to recommend', productsHint: 'Choose at least one product.',
    channel: 'How do you reach customers?', channelHint: 'E.g. we visit 120 salon customers regularly.', note: 'Anything else',
    kvkk: 'I have read the privacy notice on how my personal data is processed to review my application:', kvkkLink: 'Privacy Policy.',
    submit: 'Send application', sending: 'Sending…', sentTitle: 'Application received.',
    sentText: 'Thank you. We will review your application and reply by email within a few business days.',
    error: 'The application could not be sent. Please try again shortly or write to info@odivon.com.',
    rateLimited: 'Too many attempts in a short time. Please try again in 10 minutes.',
    invalid: 'Please check the highlighted fields.', required: 'required', optional: 'optional',
  },
});
