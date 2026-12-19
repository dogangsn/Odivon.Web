import { localized } from './i18n.ts';
import type { BaseLocale, Locale } from './messages';

// Sales and demo presentation content per product. Product name, category,
// audience, description, outcome and features come from lib/products.ts; this
// file adds the customer pains the product answers and the order in which a
// sales demo walks through it. Keep every statement checkable in the product:
// no invented figures, customers or certifications.
export type PresentationCopy = {
  pains: Record<Locale, readonly [string, string, string]>;
  demo: Record<Locale, readonly [string, string, string, string]>;
};

export const presentations = localized<Record<string, PresentationCopy>>({
  'odivon-erp': {
    pains: {
      tr: ['Her ürün için ayrı giriş, ayrı şifre ve ayrı adres', 'Hangi modülün lisanslı olduğu ekipçe bilinmiyor', 'Birden fazla şirkette çalışan kullanıcılar sürekli hesap değiştiriyor'],
      en: ['A separate sign-in, password and address for every product', 'The team cannot see which modules are licensed', 'Users who work for several companies keep switching accounts'],
    },
    demo: {
      tr: ['Tek oturumla portala giriş', 'Şirket seçimi ve hesap akışı', 'Lisanslı modüllerin tek panoda görünümü', 'Panodan bir ürüne tek tıkla geçiş'],
      en: ['Sign in to the portal once', 'Company selection and account flow', 'Licensed modules on one dashboard', 'Open a product from the dashboard in one click'],
    },
  },
  'odivon-gym': {
    pains: {
      tr: ['Üye ve sporcu bilgileri defterlere ve tablolara dağılmış', 'Antrenman ilerlemesi ölçülmüyor, sporcu gelişimini göremiyor', 'Bireysel ve grup seanslarının planı karışıyor'],
      en: ['Member and athlete details are scattered across notebooks and sheets', 'Training progress is not measured, so athletes cannot see it', 'Individual and group session plans get mixed up'],
    },
    demo: {
      tr: ['Kulüp ve sporcu kaydı oluşturma', 'Antrenman programı ve performans girişi', 'Bireysel ve grup seansı planlama', 'Sporcu ilerlemesini izleme'],
      en: ['Create club and athlete records', 'Enter training plans and performance', 'Plan individual and group sessions', 'Follow athlete progress'],
    },
  },
  'odivon-fatura-pro': {
    pains: {
      tr: ['Fatura ve proformalar Word veya Excel şablonlarıyla elle hazırlanıyor', 'Müşteri, gider ve belge kayıtları farklı yerlerde tutuluyor', 'Ay sonunda tablo görmek için veriler tek tek toplanıyor'],
      en: ['Invoices and pro formas are made by hand in Word or Excel templates', 'Customers, expenses and documents live in different places', 'Data is gathered piece by piece to see the month-end picture'],
    },
    demo: {
      tr: ['Ülke seçimi ve şirket bilgileri', 'Müşteri kaydı ve fatura / proforma oluşturma', 'Belgeyi PDF olarak indirme', 'Gider kaydı ve raporlar'],
      en: ['Choose a country and enter company details', 'Add a customer and create an invoice or pro forma', 'Download the document as a PDF', 'Record expenses and view reports'],
    },
  },
  'odivon-vet': {
    pains: {
      tr: ['Hasta geçmişi kâğıt dosyalarda, muayenede aranıyor', 'Aşı tarihleri kaçıyor, hatırlatmalar elle yapılıyor', 'Randevu, finans ve stok ayrı araçlarla takip ediliyor'],
      en: ['Patient history sits in paper files and is searched during visits', 'Vaccination dates are missed and reminders are manual', 'Appointments, finance and stock are tracked in separate tools'],
    },
    demo: {
      tr: ['Hasta sahibi ve hasta kaydı', 'Muayene ve laboratuvar kaydı girme', 'Aşı kayıtları ve yaklaşan aşılar', 'Randevu takvimi, finans ve stok görünümü'],
      en: ['Create owner and patient records', 'Record an examination and lab results', 'Vaccination records and upcoming doses', 'Appointment calendar, finance and stock view'],
    },
  },
  'odivon-farm': {
    pains: {
      tr: ['Sürü kayıtları defterde, sayım saatler sürüyor', 'Ağırlık, döl verimi ve sağlık verisi karar anında elde yok', 'Yem ve maliyetin hayvan başına etkisi görülmüyor'],
      en: ['Herd records are in notebooks and counts take hours', 'Weight, breeding and health data is not at hand when deciding', 'The per-animal effect of feed and cost is invisible'],
    },
    demo: {
      tr: ['RFID küpe ile hayvan kaydı', 'Canlı sayım ekranı', 'Ağırlık, döl verimi ve sağlık girişi', 'Rasyon ve maliyet görünümü'],
      en: ['Register an animal with an RFID tag', 'Live count screen', 'Enter weight, breeding and health data', 'Feed ration and cost overview'],
    },
  },
  'odivon-spa': {
    pains: {
      tr: ['Randevular telefon ve mesajla alınıyor, çakışmalar yaşanıyor', 'Müşteri ve seans geçmişi kişilerin hafızasında', 'Günün kasası ve finansal hareketleri dağınık'],
      en: ['Bookings come by phone and message, and they clash', 'Client and session history lives in people’s memory', 'Daily takings and financial activity are scattered'],
    },
    demo: {
      tr: ['Randevu takviminde yeni randevu', 'Müşteri kartı ve seans geçmişi', 'Seansı tamamlama ve ödeme alma', 'Finansal hareket görünümü'],
      en: ['Add a booking on the calendar', 'Client card and session history', 'Complete a session and take payment', 'Financial activity overview'],
    },
  },
  'odivon-pro-beauty': {
    pains: {
      tr: ['Uzman, oda ve cihaz aynı saate çift rezerve ediliyor', 'Paket ve kalan seans sayıları elle takip ediliyor', 'Şubelerin ciro ve performansı tek bakışta görülmüyor'],
      en: ['Specialists, rooms and devices get double-booked', 'Packages and remaining sessions are tracked by hand', 'Branch revenue and performance cannot be seen at a glance'],
    },
    demo: {
      tr: ['Uzman, oda ve cihaza göre randevu oluşturma', 'Müşteri profili ve bakım geçmişi', 'Paket satışı ve kalan seans takibi', 'Kasa, stok ve şube performans raporları'],
      en: ['Book by specialist, room and device', 'Customer profile and treatment history', 'Sell a package and track remaining sessions', 'Payments, inventory and branch performance reports'],
    },
  },
  'odivon-rent-a-car': {
    pains: {
      tr: ['Hangi aracın müsait, kirada veya bakımda olduğu anlık bilinmiyor', 'Rezervasyonlar ve teslim tarihleri farklı tablolarda', 'Depozito, tahsilat ve iadeler gözden kaçıyor'],
      en: ['No real-time view of which cars are available, rented or in service', 'Bookings and handover dates sit in different sheets', 'Deposits, payments and refunds get overlooked'],
    },
    demo: {
      tr: ['14 günlük araç takvimi ve bakım durumu', 'Şube ve tarihle online rezervasyon', 'Rezervasyonu kiralamaya dönüştürüp teslim / iade', 'Tahsilat, depozito ve yıkama / hazırlık görevleri'],
      en: ['14-day vehicle calendar and maintenance status', 'Online booking by branch and date', 'Turn a booking into a rental, handover and return', 'Payments, deposits and wash / preparation tasks'],
    },
  },
  'odivon-driving-school': {
    pains: {
      tr: ['Kursiyer, eğitmen ve araç aynı saate çakışıyor', 'Eksik belge ve sertifika tarihleri son anda fark ediliyor', 'Araç muayene ve sigorta tarihleri takip edilemiyor'],
      en: ['Students, instructors and cars clash in the same slot', 'Missing documents and certificate dates are noticed too late', 'Vehicle inspection and insurance dates go untracked'],
    },
    demo: {
      tr: ['Kursiyer kaydı ve belge kontrolü', 'Eğitmen sertifikaları ve sınıf yetkinlikleri', 'Eğitim filosu, muayene ve sigorta tarihleri', 'Çakışma kontrollü direksiyon dersi planlama'],
      en: ['Student record and document check', 'Instructor certificates and licence classes', 'Training fleet, inspection and insurance dates', 'Plan a driving lesson with conflict checks'],
    },
  },
  'odivon-park': {
    pains: {
      tr: ['Doluluk ve içerideki araçlar anlık görülemiyor', 'Ücret hesaplama ve kasa kapanışı elle yapılıyor', 'Birden fazla tesisin durumu merkezden izlenemiyor'],
      en: ['Occupancy and parked vehicles cannot be seen in real time', 'Fees and cash close are calculated by hand', 'Several facilities cannot be followed from one place'],
    },
    demo: {
      tr: ['Canlı doluluk ve giriş / çıkış ekranı', 'Plaka veya QR biletle park oturumu', 'Araç kategorisine göre tarife hesaplama', 'Tahsilat, kasa vardiyası ve tesis yönetimi'],
      en: ['Live occupancy and entry / exit screen', 'Start a session by plate or QR ticket', 'Calculate the tariff by vehicle category', 'Payment, cashier shift and facility management'],
    },
  },
  'odivon-pro-hair': {
    pains: {
      tr: ['Randevular defterde, salon kapalıyken müşteri kaçıyor', 'Boya formülleri unutuluyor, renk tutturulamıyor', 'Ay sonu prim hesabı tartışmaya dönüşüyor'],
      en: ['Bookings live in a notebook and clients are lost after hours', 'Colour formulas are forgotten and shades do not match', 'Monthly commission calculations turn into disputes'],
    },
    demo: {
      tr: ['Personel bazlı takvim ve online randevu linki', 'Müşteri kartında boya formülü arşivi', 'Randevudan kasaya geçiş ve bölünmüş ödeme', 'Otomatik prim hesabı ve şube ciro raporu'],
      en: ['Staff calendar and online booking link', 'Colour formula archive on the client card', 'From booking to checkout with split payment', 'Automatic commissions and branch revenue report'],
    },
  },
  'odivon-apm': {
    pains: {
      tr: ['Randevular farklı kanallardan geliyor, tek listede değil', 'Günün planı net görünmüyor, boşluklar ve çakışmalar oluşuyor', 'Ekip kimin ne zaman müsait olduğunu bilmiyor'],
      en: ['Appointments arrive through different channels, not one list', 'The day’s plan is unclear, leaving gaps and clashes', 'The team does not know who is free and when'],
    },
    demo: {
      tr: ['Yeni randevu oluşturma', 'Günlük takvim görünümü', 'Randevuyu güncelleme ve taşıma', 'Günün akışını takip etme'],
      en: ['Create a new appointment', 'Daily calendar view', 'Update and move an appointment', 'Follow the flow of the day'],
    },
  },
  'odivon-school': {
    pains: {
      tr: ['Öğrenci çok soru çözüyor ama eksik konusunu bilmiyor', 'Yanlış cevabın nedeni açıklanmadan geçiliyor', 'Sınava özel, seviyeye uygun soru bulmak zaman alıyor'],
      en: ['Students solve many questions but do not know their gaps', 'Wrong answers are skipped without an explanation', 'Finding exam-specific questions at the right level takes time'],
    },
    demo: {
      tr: ['Sınav ve seviye seçimi', 'Test çözme deneyimi', 'Adım adım çözüm açıklaması', 'Başarı ve eksik konu analizi'],
      en: ['Choose an exam and level', 'Take a test', 'Step-by-step explanation', 'Performance and gap analysis'],
    },
  },
  'odivon-api': {
    pains: {
      tr: ['Hastane, eczane, banka ve istasyon verisi farklı kaynaklarda', 'Her veri için ayrı entegrasyon ve bakım gerekiyor', 'Hangi servisin neyi kapsadığı belgelenmemiş'],
      en: ['Hospital, pharmacy, bank and station data sit in different sources', 'Each data set needs its own integration and upkeep', 'What each service covers is not documented'],
    },
    demo: {
      tr: ['Kategorilere ayrılmış API kataloğu', 'Bir servisin kapsam ve erişim bilgisi', 'Örnek istek ve yanıt', 'Servisi kendi ürününe bağlama adımları'],
      en: ['Categorised API catalogue', 'Scope and access details of one service', 'Sample request and response', 'Steps to connect the service to your product'],
    },
  },
  'odivon-samo-int': {
    pains: {
      tr: ['SAMO verisi müşteri uygulamalarına doğrudan bağlanamıyor', 'Arama, fiyat ve rezervasyon için doğru entegrasyon yolu belirsiz', 'B2B referans verileri elle güncelleniyor'],
      en: ['SAMO data cannot reach customer-facing apps directly', 'The right integration path for search, pricing and booking is unclear', 'B2B reference data is updated by hand'],
    },
    demo: {
      tr: ['Search API ve XML-Gate seçeneklerinin karşılaştırması', 'Otel arama ve fiyat akışı', 'Rezervasyon oluşturma akışı', 'B2B referans verisi entegrasyonu'],
      en: ['Search API versus XML-Gate', 'Hotel search and pricing flow', 'Booking creation flow', 'B2B reference-data integration'],
    },
  },
  // Odivon ikimiz ürünlerden geçici olarak gizlendi (2026-12-19). Geri açmak için yorumları kaldırın.
  // 'odivon-ikimiz': {
  //   pains: {
  //     tr: ['Günlük rutin içinde birlikte yeni şey denemek zorlaşıyor', 'Ne yapacağımıza karar vermek tartışmaya dönüşüyor', 'İstekler ve fikirler bir yerde toplanmıyor'],
  //     en: ['Trying new things together gets harder in the daily routine', 'Deciding what to do turns into a debate', 'Wishes and ideas are not kept in one place'],
  //   },
  //   demo: {
  //     tr: ['Çift hesabını eşleştirme', 'Secret Match ile ortak seçimler', 'Günlük görev ve çift testi', 'Buluşma fikirleri ve ortak istek listesi'],
  //     en: ['Pair the couple’s accounts', 'Shared choices with Secret Match', 'Daily prompt and couple quiz', 'Date ideas and shared wish list'],
  //   },
  // },
  'odivon-fgas': {
    pains: {
      tr: ['Sızıntı kontrol tarihleri ekipman bazında takip edilemiyor', 'Gaz alım, dolum ve geri kazanım hareketleri kâğıtta', 'Denetimde teknisyen kanıtı ve servis geçmişi aranıyor'],
      en: ['Leak-check dates cannot be followed per piece of equipment', 'Refrigerant purchases, charges and recovery are on paper', 'Technician evidence and service history are hunted down at audit time'],
    },
    demo: {
      tr: ['Müşteri ve ekipman envanteri', 'Gaz hareketi kaydı', 'Sızıntı kontrol planı ve yaklaşan kontroller', 'Denetime hazır servis kaydı ve kanıt'],
      en: ['Customer and equipment inventory', 'Record a refrigerant movement', 'Leak-check plan and upcoming checks', 'Audit-ready service record and evidence'],
    },
  },
  'odivon-machine-ce': {
    pains: {
      tr: ['CE teknik dosyası dağınık belgelerden derleniyor', 'Risk değerlendirmesi ürün varyantlarıyla güncel tutulamıyor', 'Standart ve kanıt eksikleri beyan aşamasında fark ediliyor'],
      en: ['The CE technical file is assembled from scattered documents', 'Risk assessments fall out of step with product variants', 'Missing standards and evidence surface at declaration time'],
    },
    demo: {
      tr: ['Makine ve varyant sicili', 'Risk değerlendirme matrisi', 'Standart ve kanıt bağlama', 'Uygunluk beyanı dosyası'],
      en: ['Machine and variant register', 'Risk assessment matrix', 'Link standards and evidence', 'Declaration of conformity file'],
    },
  },
  'odivon-food-label': {
    pains: {
      tr: ['Reçete değişince etiket ve alerjen bilgisi elle güncelleniyor', 'Alerjen hatası baskıdan sonra fark ediliyor', 'Etiket onaylarının kimde ve hangi sürümde olduğu belirsiz'],
      en: ['Labels and allergens are updated by hand when a recipe changes', 'Allergen errors are found after printing', 'It is unclear who approved which label version'],
    },
    demo: {
      tr: ['Reçete ve bileşen girişi', 'Alerjen kontrol motorunun uyarıları', 'Besin değeri ve zorunlu beyanlar', 'Çok dilli etiket sürümü ve onay geçmişi'],
      en: ['Enter a recipe and ingredients', 'Allergen control engine warnings', 'Nutrition values and mandatory statements', 'Multilingual label version and approval history'],
    },
  },
  'odivon-product-safe': {
    pains: {
      tr: ['Ürün güvenlik bilgileri satış kanallarından kopuk', 'Risk kanıtı ve ekonomik operatör bilgisi farklı dosyalarda', 'Bir olay olduğunda hangi ürünün nerede satıldığı hızla bulunamıyor'],
      en: ['Product safety information is cut off from sales channels', 'Risk evidence and economic operator details are in different files', 'After an incident, it is slow to find which product was sold where'],
    },
    demo: {
      tr: ['Ürün kimliği ve ekonomik operatör kaydı', 'Risk ve kanıt yönetimi', 'Satış kanalı ilişkilendirme', 'Olay ve geri çağırma akışı'],
      en: ['Product identity and economic operator record', 'Risk and evidence management', 'Link sales channels', 'Incident and recall workflow'],
    },
  },
  'odivon-fire-safe': {
    pains: {
      tr: ['Söndürücü ve dolap bakım tarihleri kaçıyor', 'Saha ekibinin fotoğraf, ölçüm ve imzası kâğıtta kalıyor', 'Müşteriye rapor ve sertifika hazırlamak günler sürüyor'],
      en: ['Extinguisher and cabinet maintenance dates are missed', 'Field photos, measurements and signatures stay on paper', 'Customer reports and certificates take days to prepare'],
    },
    demo: {
      tr: ['QR kimlikli varlık envanteri', 'Bakım planı ve ekip ataması', 'Sahada QR ile bakım kaydı ve kanıt', 'Müşteri raporu ve sertifika'],
      en: ['QR-tagged asset inventory', 'Maintenance plan and crew assignment', 'Field maintenance by QR with evidence', 'Customer report and certificate'],
    },
  },
  'odivon-pay-fair': {
    pains: {
      tr: ['Eşdeğer işler ve ücret farkları tablolarda gizli kalıyor', 'Ücret kararlarının gerekçesi yönetime açıklanamıyor', 'Düzeltme aksiyonları ölçülmüyor ve takip edilmiyor'],
      en: ['Equivalent work and pay gaps stay hidden in spreadsheets', 'Pay decisions cannot be explained to leadership', 'Remediation actions are neither measured nor followed'],
    },
    demo: {
      tr: ['Güvenli veri içe aktarma', 'Eşdeğer iş gruplarını oluşturma', 'Ücret farkı analizi', 'Düzeltme aksiyonu ve yönetim raporu'],
      en: ['Secure data import', 'Build equivalent-work groups', 'Pay gap analysis', 'Remediation action and leadership report'],
    },
  },
  'odivon-cargo-docs': {
    pains: {
      tr: ['Taşıma belgeleri e-posta ve mesajlarda dağılıyor', 'Eksik belge çıkıştan sonra fark ediliyor', 'Taraflarla belge paylaşımı kontrolsüz yapılıyor'],
      en: ['Freight documents are scattered across email and messages', 'Missing documents are noticed after departure', 'Documents are shared with parties without control'],
    },
    demo: {
      tr: ['Sevkiyat ve taraf kaydı', 'Sürümlü belge merkezi', 'Çıkış öncesi eksik belge kontrolü', 'İstisna yönetimi ve paylaşım portalı'],
      en: ['Shipment and party records', 'Versioned document center', 'Pre-departure missing-document check', 'Exception handling and sharing portal'],
    },
  },
  'odivon-kids': {
    pains: {
      tr: ['Yoklama ve günlük akış kâğıtta, veliye ulaşmıyor', 'Teslim yetkisi ve izinler güvenle kontrol edilemiyor', 'Duyuru ve ücret takibi farklı kanallarda'],
      en: ['Attendance and daily notes stay on paper and never reach parents', 'Pickup permissions and consents cannot be checked reliably', 'Announcements and fees are handled in different channels'],
    },
    demo: {
      tr: ['Öğrenci, veli ve teslim yetkisi kaydı', 'Yoklama alma', 'Günlük akış paylaşımı', 'Duyuru, izin ve ücret takibi'],
      en: ['Student, parent and pickup permission records', 'Take attendance', 'Share the daily timeline', 'Announcements, permissions and fees'],
    },
  },
  'odivon-cyber-ready': {
    pains: {
      tr: ['SBOM ve zafiyet bilgisi ürün sürümlerine bağlı değil', 'Bir açığın hangi ürünleri etkilediği hızla bulunamıyor', 'Düzeltmenin sorumlusu ve kanıtı belirsiz kalıyor'],
      en: ['SBOMs and vulnerabilities are not linked to product versions', 'It is slow to find which products a vulnerability affects', 'Remediation owners and evidence remain unclear'],
    },
    demo: {
      tr: ['Ürün ve sürüm sicili', 'SBOM yükleme ve zafiyet eşleştirme', 'Risk değerlendirme ve düzeltme ataması', 'Uyum kanıtı dosyası'],
      en: ['Product and version register', 'Upload an SBOM and match vulnerabilities', 'Risk assessment and remediation assignment', 'Compliance evidence file'],
    },
  },
  'odivon-diet': {
    pains: {
      tr: ['Beslenme planı her danışan için baştan hazırlanıyor', 'Ölçümler ve ilerleme danışana görünür değil', 'Takip randevuları ve paketler elle izleniyor'],
      en: ['Meal plans are rebuilt from scratch for every client', 'Measurements and progress are not visible to the client', 'Follow-up appointments and packages are tracked by hand'],
    },
    demo: {
      tr: ['Danışan dosyası ve onam', 'Ölçüm girişi ve ilerleme grafikleri', 'Beslenme planı hazırlama', 'Randevu ve paket takibi'],
      en: ['Client record and consent', 'Enter measurements and view progress charts', 'Prepare a meal plan', 'Appointments and package tracking'],
    },
  },
});

// Shared slides, the same for every product.
const basePresentationCopy = {
  tr: {
    deck: 'Ürün sunumu',
    pains: 'Bugün yaşanan zorluklar',
    painsLead: 'Bu sorunlar size tanıdık geliyorsa doğru yerdesiniz.',
    solution: 'Çözüm',
    why: 'Ne kazandırır?',
    features: 'Öne çıkan özellikler',
    demo: 'Demoda neler göreceksiniz?',
    demoLead: 'Canlı demo bu akışla ilerler; her adımı kendi verinizle de deneyebilirsiniz.',
    odivon: 'Neden Odivon?',
    reasons: [
      ['Kuruluma gerek yok', 'Web tabanlı uygulama; tarayıcıdan, her cihazdan erişilir.'],
      ['Anlaşılır deneyim', 'Güçlü özellikler günlük kullanımda sade ve erişilebilir.'],
      ['Sürekli gelişim', 'Ürün, kullanıcı geri bildirimleriyle düzenli olarak iyileştirilir.'],
      ['Yakın destek', 'Türkçe iletişim ve canlı destek ile sorularınız yanıtsız kalmaz.'],
    ],
    next: 'Bir sonraki adım',
    nextLead: 'Size özel bir demo görüşmesi planlayalım ve ihtiyaçlarınıza uygun teklifi hazırlayalım.',
    nextDev: 'Ürün geliştirme aşamasında. Erken erişim ve pilot kullanım için bizimle iletişime geçin.',
    tryDemo: 'Demoyu deneyin',
    contact: 'İletişim',
    phone: 'Telefon',
    available: 'KULLANIMA AÇIK',
    development: 'GELİŞTİRİLİYOR',
    pilot: 'PİLOT',
    prev: 'Önceki slayt',
    nextSlide: 'Sonraki slayt',
    fullscreen: 'Tam ekran',
    download: 'PDF indir',
    back: 'Ürün sayfasına dön',
    slide: 'Slayt',
    hint: 'Ok tuşlarıyla gezinin',
  },
  en: {
    deck: 'Product presentation',
    pains: 'The challenges today',
    painsLead: 'If these sound familiar, you are in the right place.',
    solution: 'The solution',
    why: 'Why it matters',
    features: 'Key features',
    demo: 'What you will see in the demo',
    demoLead: 'The live demo follows this flow; you can try every step with your own data.',
    odivon: 'Why Odivon?',
    reasons: [
      ['Nothing to install', 'A web application, available from any browser on any device.'],
      ['Clear experience', 'Powerful features stay simple and accessible in daily use.'],
      ['Continuous improvement', 'The product is improved regularly based on user feedback.'],
      ['Close support', 'Live support and direct contact so your questions get answers.'],
    ],
    next: 'Next step',
    nextLead: 'Let us schedule a demo for your team and prepare an offer that fits your needs.',
    nextDev: 'This product is in development. Contact us for early access and pilot use.',
    tryDemo: 'Try the demo',
    contact: 'Contact',
    phone: 'Phone',
    available: 'AVAILABLE',
    development: 'IN DEVELOPMENT',
    pilot: 'PILOT',
    prev: 'Previous slide',
    nextSlide: 'Next slide',
    fullscreen: 'Full screen',
    download: 'Download PDF',
    back: 'Back to product page',
    slide: 'Slide',
    hint: 'Use the arrow keys',
  },
} as const;
export const presentationCopy = localized(basePresentationCopy) as unknown as Record<Locale, (typeof basePresentationCopy)[BaseLocale]>;

/** PDFs are exported in Turkish and English; other languages get the English file. */
export const presentationPdf = (id: string, locale: Locale) => `/sunumlar/${id}-${locale === 'tr' ? 'tr' : 'en'}.pdf`;
