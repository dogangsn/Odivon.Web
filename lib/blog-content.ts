// Article bodies for the blog, keyed by slug (see lib/blog-posts.ts).
// Paragraph strings may use [link text](/path) and **bold**. A string array is
// a bulleted list. Keep claims factual: no invented statistics, customers or
// prices.

export type BlogBlock = string | string[];
export type BlogSection = { id: string; title: string; blocks: BlogBlock[] };
export type BlogFaq = { q: string; a: string };
export type BlogBody = { intro: string; sections: BlogSection[]; faq: BlogFaq[] };

export const blogContent: Record<string, BlogBody> = {
  'sinava-hazirlik-eksik-konu-analizi': {
    intro: 'LGS, YKS ya da KPSS; hangi sınava hazırlanırsanız hazırlanın, en sık yapılan hata çözülen test sayısını başarı ölçüsü sanmaktır. Yüzlerce soru çözüp aynı konuda tekrar tekrar yanlış yapmak, zamanı tüketir ama neti yükseltmez. Fark yaratan şey, yanlışların arkasındaki eksik konuyu bulmak ve onu kapatmaktır. Bu rehberde eksik konu analizini adım adım anlattık.',
    sections: [
      {
        id: 'neden-analiz',
        title: 'Neden “çok test” yetmez?',
        blocks: [
          'Bir yanlış cevabın birkaç farklı sebebi olabilir ve her birinin çözümü farklıdır:',
          ['**Konu eksiği:** Konu hiç öğrenilmemiş ya da unutulmuş', '**Kavram yanılgısı:** Konu biliniyor ama bir kural yanlış hatırlanıyor', '**Dikkat hatası:** Soru kökü yanlış okunmuş, işlem hatası yapılmış', '**Süre baskısı:** Soru çözülebilir ama zaman yetmemiş'],
          'Konu eksiğini test çözerek kapatamazsınız; önce konuya dönmeniz gerekir. Dikkat hatası ise daha çok deneme ve süre yönetimiyle azalır. Analiz, hangi sorunun hangi gruba girdiğini gösterir.',
        ],
      },
      {
        id: 'adimlar',
        title: 'Eksik konu analizi 4 adımda nasıl yapılır?',
        blocks: [
          '**1. Yanlış ve boşları konu bazında kaydedin.** Her denemeden sonra yalnızca net sayısını değil, yanlışların hangi konudan geldiğini not edin.',
          '**2. Tekrar eden konuları bulun.** Üç farklı denemede aynı konudan yanlış geliyorsa, o konu sizin önceliğinizdir.',
          '**3. Çözümü okuyun, sonra benzer soru çözün.** Yanlış yapılan sorunun adım adım çözümünü anlamadan geçmeyin. Ardından aynı konudan birkaç soruyla öğrendiğinizi pekiştirin.',
          '**4. Gelişimi takip edin.** Haftalık olarak konu bazında başarı oranınıza bakın. Kapanan konular listeden çıkar, yeni öncelikler belirginleşir.',
        ],
      },
      {
        id: 'plan',
        title: 'Haftalık çalışma planına nasıl yansıtılır?',
        blocks: [
          'Analiz sonucu, çalışma programınızın iskeletini oluşturmalı. Basit bir denge şöyle kurulabilir:',
          ['Haftanın büyük bölümünü öncelikli eksik konulara ayırın', 'Güçlü olduğunuz konuları kısa tekrar testleriyle sıcak tutun', 'Haftada en az bir kez süre tutarak deneme çözün', 'Deneme sonrası analize mutlaka zaman ayırın'],
          'Veliler ve öğretmenler için de aynı veri yol gösterir: Öğrencinin “çok çalışıyorum ama netim artmıyor” dediği durumların çoğunda cevap, konu bazlı tabloda görünür.',
        ],
      },
      {
        id: 'dijital',
        title: 'Online test platformu bu süreci nasıl kolaylaştırır?',
        blocks: [
          'Kâğıt üzerinde konu bazlı analiz tutmak zahmetlidir ve çoğu öğrenci birkaç hafta sonra bırakır. Online bir test platformu her cevabı otomatik olarak konuya bağlar, başarı ve eksik konu raporunu kendiliğinden çıkarır.',
          '[OdivonSchool](/urunler/odivon-school) ilkokul, LGS, YKS ve KPSS için sınava ve seviyeye göre testler, adım adım çözüm açıklamaları ve başarı ile eksik konu analizi sunar. Ürün sayfasından platformu inceleyebilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'Günde kaç test çözmeliyim?', a: 'Sabit bir sayı yerine, çözdüğünüz her testin analizine zaman ayırabileceğiniz kadar çözün. Analiz edilmeyen test, netinizi beklenen kadar artırmaz.' },
      { q: 'Eksik konuyu nasıl anlarım?', a: 'Birden fazla denemede aynı konudan yanlış ya da boş geliyorsa ve çözümü okuduğunuzda konuyu tam hatırlamıyorsanız, o konu eksiktir. Konu bazlı raporlar bunu otomatik gösterir.' },
      { q: 'Deneme sınavından sonra ne yapmalıyım?', a: 'Net hesabından sonra her yanlış ve boşu konu ve sebep (konu eksiği, dikkat, süre) bazında sınıflandırın, sonra haftalık planınızı bu listeye göre güncelleyin.' },
    ],
  },

  'spa-masaj-salonu-yonetimi': {
    intro: 'Bir SPA ya da masaj salonunda müşteri deneyimi, resepsiyondaki ilk karşılamadan seans sonrası ödemeye kadar kesintisiz olmalıdır. Arka planda ise terapistlerin planı, odaların doluluğu, satılan paketlerin kalan seansları ve günlük kasa birbirine bağlı yürür. Bu rehberde SPA operasyonunu düzenli tutmanın yollarını ve bir SPA programında aranacak özellikleri topladık.',
    sections: [
      {
        id: 'zorluklar',
        title: 'SPA işletmelerinde en sık yaşanan karışıklıklar',
        blocks: [
          ['Aynı odaya ya da terapiste çakışan randevu verilmesi', 'Paket satan müşterinin kalan seans sayısının bilinmemesi', 'Telefon, Instagram ve WhatsApp’tan gelen randevuların ayrı yerlerde kalması', 'Gün sonunda kasa ile yapılan hizmetlerin tutmaması', 'Hangi hizmetin ve hangi terapistin daha çok gelir getirdiğinin görülememesi'],
        ],
      },
      {
        id: 'randevu',
        title: 'Terapist ve oda bazlı randevu planı',
        blocks: [
          'SPA randevusu yalnızca bir saat değildir; doğru terapisti, uygun odayı ve hizmetin süresini birlikte rezerve eder. Çift masajı gibi hizmetlerde iki terapist ve tek oda gerekir. Takvim bu kaynakları birlikte gördüğünde çakışma plan aşamasında engellenir.',
          'Seanslar arasına temizlik ve hazırlık süresi eklemek, günün sonuna doğru biriken gecikmeleri önler.',
        ],
      },
      {
        id: 'paket',
        title: 'Seans paketleri ve müşteri kaydı',
        blocks: [
          'Paket satışı SPA’lar için düzenli gelirin en önemli kaynağıdır. Her pakette kaç seans kaldığı, son kullanma tarihi ve hangi hizmetlerde geçerli olduğu müşteri kartında görünmelidir. Müşterinin tercih ettiği masaj basıncı, alerjileri ve notları da aynı kartta durursa her ziyaret kişisel hissettirir.',
        ],
      },
      {
        id: 'program',
        title: 'SPA programında aranacak özellikler',
        blocks: [
          ['Terapist, oda ve hizmet süresine göre randevu planlama', 'Müşteri kartı, notlar ve seans geçmişi', 'Paket ve kalan seans takibi', 'Gelir ve gider hareketlerini gösteren finans görünümü', 'Telefondan ve resepsiyondan erişilebilen bulut altyapı'],
          '[OdivonSPA](/urunler/odivon-spa) randevuları, müşterileri, seansları ve finansal hareketleri ortak bir çalışma alanında yönetir. Güzellik merkezi ağırlıklı işletmeler için cihaz ve oda planlaması da yapan [OdivonProBeauty](/urunler/odivon-pro-beauty) seçeneği vardır. İki ürünün de canlı demosunu ürün sayfasından açabilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'Masaj salonu için ayrı bir program gerekir mi?', a: 'Genel randevu uygulamaları çoğu zaman oda, terapist ve paket takibini birlikte yapamaz. SPA ve masaj salonları için bu üçünü birleştiren bir program daha az hata ve daha düzenli kasa sağlar.' },
      { q: 'Seans paketleri nasıl takip edilir?', a: 'Satılan her paket müşteri kartına eklenir; her seansta kalan hak otomatik düşer ve hem resepsiyon hem müşteri kalan seansı görebilir.' },
      { q: 'Otel SPA’ları da kullanabilir mi?', a: 'Evet. Otel misafirleri ve dışarıdan gelen müşteriler aynı takvimde planlanabilir; hizmetler oda ve terapist bazında yönetilir.' },
    ],
  },

  'kucukbas-suru-takibi-rfid': {
    intro: 'Koyun ve keçi yetiştiriciliğinde kârlılık, her hayvanı tanımaya bağlıdır: hangi koyun ikiz doğuruyor, hangi kuzu yeterince kilo almıyor, hangi hayvana hangi aşı yapıldı? Yüzlerce baş hayvanı defterle takip etmek ise hem zor hem de hataya açıktır. Bu rehberde küçükbaş sürü takibini RFID küpe ve dijital kayıtla nasıl düzenleyebileceğinizi anlattık.',
    sections: [
      {
        id: 'neden-kayit',
        title: 'Sürü kaydı neden bu kadar önemli?',
        blocks: [
          'Düzenli kayıt tutan bir işletme şu sorulara veriyle cevap verebilir:',
          ['Hangi anaçlar daha verimli, hangileri sürüden çıkarılmalı?', 'Kuzuların günlük ağırlık artışı beklenen seviyede mi?', 'Hangi hayvanın aşı, ilaç ve tedavi geçmişi nedir?', 'Bir kilo canlı ağırlığın yem maliyeti ne kadar?'],
          'Bu kayıtlar, resmi kayıt sistemlerine yapılması gereken bildirimlerden ayrı olarak işletmenin kendi kararlarını desteklemek için tutulur.',
        ],
      },
      {
        id: 'rfid',
        title: 'RFID küpe ile sayım ve kimlik',
        blocks: [
          'Elektronik (RFID) küpe, her hayvanın numarasının bir okuyucuyla temassız okunmasını sağlar. Ağıl çıkışında ya da tartı başında okutma yapıldığında numara elle yazılmaz, karışıklık ve yazım hatası ortadan kalkar.',
          '**Canlı sayım:** Okuyucudan geçen hayvanlar listeyle karşılaştırılır; eksik ya da fazla hayvan anında görülür. Meradan dönüşte sayım dakikalar içinde biter.',
        ],
      },
      {
        id: 'kayitlar',
        title: 'Hangi kayıtlar tutulmalı?',
        blocks: [
          ['**Ağırlık:** Doğum, sütten kesim ve satış öncesi tartımlar', '**Döl verimi:** Aşım, kuzulama tarihi, ikiz/tekiz ve kuzu sağ kalımı', '**Sağlık:** Aşı, parazit uygulaması, tedavi ve ilaç arınma süreleri', '**Rasyon ve maliyet:** Grup bazında yem tüketimi ve maliyeti'],
          'Bu kayıtlar her hayvanın kartında birikir; böylece damızlık seçimi tahmine değil, geçmiş verilere dayanır.',
        ],
      },
      {
        id: 'dijital',
        title: 'Sahadan karara: dijital sürü yönetimi',
        blocks: [
          'Kaydın sahada, hayvanın başında girilmesi doğruluğu artırır. Telefon ya da tabletle çalışan bir sürü programı, tartı ve okuyucu verisini doğrudan hayvanın kartına işler; raporlar ofiste kendiliğinden hazır olur.',
          '[OdivonFARM](/urunler/odivon-farm) koyun ve keçi işletmeleri için RFID küpe ve canlı sayım, ağırlık, döl verimi ve sağlık takibi ile rasyon ve maliyet görünümünü tek ekranda toplar. Canlı demoyu ürün sayfasından açabilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'RFID küpe okuyucu olmadan program kullanılabilir mi?', a: 'Evet. Küpe numaraları elle de girilebilir. Okuyucu, sayım ve tartı işlemlerini hızlandırır ve yazım hatalarını önler.' },
      { q: 'Kuzu ağırlığı ne sıklıkla tartılmalı?', a: 'En azından doğumda, sütten kesimde ve satış öncesinde tartım önerilir. Daha sık tartım, büyüme sorunlarını erken fark etmeyi sağlar.' },
      { q: 'Küçük işletmeler için sürü programı gerekli mi?', a: 'Birkaç yüz başın altındaki sürülerde bile damızlık seçimi ve sağlık geçmişi için düzenli kayıt fark yaratır. Dijital kayıt, defterin kaybolma ve okunamama riskini de ortadan kaldırır.' },
    ],
  },

  'samo-entegrasyonu-search-api-xml-gate': {
    intro: 'SAMO kullanan tur operatörleri ve acenteler için asıl soru, rezervasyon sistemindeki otel, fiyat ve müsaitlik verisini müşteriye ulaştığı kanallara, yani web sitesine, mobil uygulamaya ya da B2B acente paneline nasıl taşıyacaklarıdır. Bu rehberde SAMO entegrasyonunda kullanılan yolları ve bir entegrasyon projesini planlarken dikkat edilmesi gerekenleri anlattık.',
    sections: [
      {
        id: 'neden',
        title: 'SAMO entegrasyonu neden gerekir?',
        blocks: [
          'Rezervasyon verisi tek bir sistemde dururken satış birçok kanalda yapılır. Entegrasyon olmadan şu sorunlar ortaya çıkar:',
          ['Web sitesindeki fiyatların elle güncellenmesi ve gecikmesi', 'Acentelerin müsaitliği telefonla ya da e-postayla sorması', 'Aynı rezervasyonun iki sisteme ayrı ayrı girilmesi', 'Kampanya ve kontenjan değişikliklerinin kanallara geç yansıması'],
        ],
      },
      {
        id: 'yollar',
        title: 'Search API ve XML-Gate: iki farklı yol',
        blocks: [
          '**Search API**, arama ve fiyat sorgusu odaklı bir yoldur. Müşteri ya da acente tarih, bölge ve kişi sayısı girdiğinde uygun oteller ve fiyatlar anlık olarak sorgulanır. Kendi arayüzünüzü kurduğunuz web siteleri ve uygulamalar için uygundur.',
          '**XML-Gate**, sistemler arası veri alışverişi için kullanılan XML tabanlı bir yoldur. Rezervasyon akışlarının ve referans verilerinin (otel, oda tipi, bölge gibi) başka bir sisteme aktarılması gereken B2B senaryolarda tercih edilir.',
          'Hangi yolun uygun olduğu; kanalınıza, beklenen sorgu hacmine ve rezervasyonun hangi sistemde tamamlanacağına bağlıdır. Erişim ve kapsam bilgisi için SAMO tarafındaki hesap ve lisans koşullarınızı da kontrol edin.',
        ],
      },
      {
        id: 'planlama',
        title: 'Entegrasyon projesini planlarken',
        blocks: [
          ['Hangi kanalın (web, mobil, B2B) hangi veriye ihtiyaç duyduğunu listeleyin', 'Referans verilerin ne sıklıkla güncelleneceğine karar verin', 'Fiyat ve müsaitlik sorgularında önbellek stratejisini belirleyin', 'Rezervasyonun onay, iptal ve hata durumlarını baştan tasarlayın', 'Test ortamında gerçek senaryolarla deneyin'],
        ],
      },
      {
        id: 'odivon',
        title: 'OdivonSamoInt ile entegrasyon',
        blocks: [
          '[OdivonSamoInt](/urunler/odivon-samo-int) SAMO verilerini müşteri uygulamalarınıza veya B2B rezervasyon akışlarınıza bağlar. Search API ve XML-Gate seçenekleri, otel arama, fiyat ve rezervasyon akışları ile B2B referans verisi entegrasyonunu kapsar. Ayrıntılar için ürün sayfasını inceleyebilir ya da bizimle iletişime geçebilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'Search API mi XML-Gate mi seçmeliyim?', a: 'Kendi arama arayüzünüzü kuruyor ve anlık fiyat gösteriyorsanız Search API; sistemler arası rezervasyon ve referans veri aktarımı yapıyorsanız XML-Gate genellikle daha uygundur. Birçok projede ikisi birlikte kullanılır.' },
      { q: 'SAMO entegrasyonu ne kadar sürer?', a: 'Süre; kanal sayısına, kullanılacak akışlara ve test sürecine göre değişir. Kapsamı netleştirdikten sonra gerçekçi bir plan çıkarmak en doğrusudur.' },
      { q: 'Acenteler kendi panellerinden rezervasyon yapabilir mi?', a: 'Evet. B2B entegrasyonla acenteler müsaitlik ve fiyatı kendi panellerinden görüp rezervasyon akışını başlatabilir.' },
    ],
  },

  'hazir-veri-api-nedir': {
    intro: 'Bir uygulamaya “en yakın eczane”, “bölgedeki hastaneler” ya da “yakındaki banka şubeleri” gibi bir özellik eklemek kulağa basit gelir. Ama verinin toplanması, temizlenmesi ve güncel tutulması başlı başına bir projedir. Hazır veri API’leri bu yükü üstlenir. Bu rehberde veri API’sinin ne olduğunu ve kendi veritabanınızı kurmakla karşılaştırıldığında ne zaman mantıklı olduğunu anlattık.',
    sections: [
      {
        id: 'nedir',
        title: 'Veri API’si nedir?',
        blocks: [
          'API (uygulama programlama arayüzü), bir yazılımın başka bir yazılımdan veri istemesini sağlayan kurallar bütünüdür. Veri API’si ise belirli bir veri setini, örneğin hastane, eczane veya istasyon listesini, standart bir istekle sunar. Uygulamanız isteği gönderir, cevabı genellikle JSON formatında alır ve ekranda gösterir.',
        ],
      },
      {
        id: 'karsilastirma',
        title: 'Kendi veritabanınız mı, hazır API mi?',
        blocks: [
          '**Kendi veritabanını kurmak** tam kontrol sağlar ama verinin kaynağını bulmak, düzenli güncellemek, adres ve konum bilgisini doğrulamak ekibinizin sürekli zamanını alır.',
          '**Hazır API kullanmak** ise geliştirme süresini kısaltır; ekibiniz veriyle değil, ürünün kendisiyle uğraşır. Dikkat edilmesi gerekenler şunlardır:',
          ['Verinin kapsamı ve hangi bölgeleri içerdiği', 'Güncelleme sıklığı', 'Erişim yöntemi, kimlik doğrulama ve kullanım sınırları', 'Dokümantasyonun açıklığı ve örnek istekler', 'Servis kesintisine karşı uygulamanızda önbellek ve yedek senaryosu'],
        ],
      },
      {
        id: 'kullanim',
        title: 'Hangi projelerde kullanılır?',
        blocks: [
          ['Sağlık uygulamalarında hastane ve eczane arama', 'Finans ve kampanya uygulamalarında banka ve şube bilgisi', 'Mobilite ve araç uygulamalarında istasyon bulucu', 'Kurumsal uygulamalarda konum bazlı raporlama ve filtreleme'],
          'Birden fazla kategoriye aynı katalogdan, benzer istek yapısıyla ulaşmak entegrasyonu daha da kolaylaştırır.',
        ],
      },
      {
        id: 'odivon',
        title: 'OdivonAPI kataloğu',
        blocks: [
          '[OdivonAPI](/urunler/odivon-api) sağlık, ekonomi ve konum verilerine yönelik API’leri tek katalogda toplar. Hastane, eczane, banka ve istasyon verileri kategorilere ayrılmıştır; her servis için kapsam ve erişim bilgisi bulunur. Kataloğu ürün sayfasından inceleyebilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'REST API ile veri nasıl alınır?', a: 'Uygulamanız belirli bir adrese HTTP isteği gönderir; servis cevabı genellikle JSON formatında döner. Çoğu serviste istek, bir API anahtarı ile kimlik doğrulaması gerektirir.' },
      { q: 'Hazır API kullanırken veriyi kendi sistemimde saklayabilir miyim?', a: 'Bu, servisin kullanım koşullarına bağlıdır. Performans için kısa süreli önbellek yaygındır; kalıcı saklama öncesinde koşulları kontrol edin.' },
      { q: 'Mobil uygulamada API anahtarı nasıl korunur?', a: 'Anahtarı doğrudan uygulamanın içine gömmek yerine istekleri kendi sunucunuz üzerinden geçirmek daha güvenlidir.' },
    ],
  },

  'tek-oturum-acma-sso-kurumsal-portal': {
    intro: 'Bir şirket büyüdükçe kullandığı yazılım sayısı da artar: muhasebe, randevu, stok, CRM, insan kaynakları. Her birinin ayrı adresi, ayrı şifresi ve ayrı kullanıcı listesi olur. Çalışanlar şifre unutur, işten ayrılan birinin erişimi bir uygulamada açık kalır, yöneticiler kimin neye eriştiğini göremez. Tek oturum açma (SSO) ve kurumsal uygulama portalı bu dağınıklığa çözüm getirir.',
    sections: [
      {
        id: 'sso-nedir',
        title: 'Tek oturum açma (SSO) nedir?',
        blocks: [
          'SSO (single sign-on), kullanıcının bir kez giriş yaparak yetkili olduğu tüm uygulamalara tekrar şifre girmeden geçebilmesidir. Kimlik doğrulama tek bir noktada yapılır; diğer uygulamalar bu oturuma güvenir.',
          'Kullanıcı için sonuç basittir: tek giriş, tek şifre. Yönetici için ise erişimin tek yerden açılıp kapatılması anlamına gelir.',
        ],
      },
      {
        id: 'faydalar',
        title: 'SSO ve kurumsal portalın faydaları',
        blocks: [
          ['**Daha az şifre, daha az risk:** Çalışanlar tek ve güçlü bir şifreye odaklanır', '**Hızlı işe başlatma ve çıkış:** Yeni çalışanın erişimi tek yerden açılır, ayrılanınki tek yerden kapanır', '**Lisans görünürlüğü:** Şirketin hangi ürünlere sahip olduğu ve kimlerin kullandığı tek panoda görünür', '**Zaman kazancı:** Uygulamalar arası geçiş için tekrar tekrar giriş yapılmaz', '**Çoklu şirket yönetimi:** Birden fazla şirketi olan gruplarda kullanıcı doğru şirket bağlamıyla çalışır'],
        ],
      },
      {
        id: 'gecis',
        title: 'Geçişte dikkat edilecekler',
        blocks: [
          ['Hangi uygulamaların portala bağlanacağını ve sahiplerini listeleyin', 'Rol ve yetki yapısını uygulamalar arasında tutarlı hale getirin', 'Ortak hesapları kişisel hesaplara dönüştürün', 'İşten çıkış sürecine erişim kapatma adımını ekleyin', 'Mümkünse iki adımlı doğrulamayı etkinleştirin'],
        ],
      },
      {
        id: 'odivon',
        title: 'OdivonERP portalı',
        blocks: [
          'Birden fazla Odivon ürünü kullanan şirketler için [OdivonERP](/urunler/odivon-erp), lisanslı uygulamalara tek oturumdan ulaşılan kurumsal bir ürün portalıdır. Lisanslı modüller tek panoda görünür, ürünler arasında tek oturumla geçilir ve şirket seçimiyle doğru hesaba girilir. Portalı ürün sayfasından inceleyebilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'SSO güvenli mi?', a: 'Doğru kurulduğunda SSO güvenliği artırır: şifre sayısı azalır, erişim tek yerden yönetilir. Ana hesabın iki adımlı doğrulama ile korunması önerilir.' },
      { q: 'SSO ile ERP aynı şey mi?', a: 'Hayır. ERP, işletme kaynaklarını yöneten yazılımların genel adıdır; SSO ise bu yazılımlara tek girişle erişmeyi sağlayan kimlik doğrulama yöntemidir.' },
      { q: 'Küçük şirketler için SSO gerekli mi?', a: 'Kullanılan uygulama ve çalışan sayısı arttıkça fayda büyür. Birkaç uygulamayı birden kullanan küçük ekipler bile şifre karmaşasından ve unutulan erişimlerden kurtulur.' },
    ],
  },

  'surucu-kursu-ders-planlama': {
    intro: 'Bir sürücü kursunun günü direksiyon dersleriyle döner. Her ders üç şeyi aynı saatte bir araya getirmek zorundadır: kursiyer, o sınıf için yetkili eğitmen ve uygun bir eğitim aracı. Biri eksik kaldığında ders yanar, kursiyer bekler, araç boşa park halinde durur. Bu rehberde direksiyon derslerini çakışmasız planlamanın yollarını ve bir sürücü kursu programında aranacak özellikleri topladık.',
    sections: [
      {
        id: 'neden-zor',
        title: 'Ders planlaması neden bu kadar zor?',
        blocks: [
          'Küçük bir kursta plan, duvardaki çizelge ya da ortak bir tabloyla yürüyebilir. Kursiyer ve araç sayısı arttıkça aynı sorunlar tekrar eder:',
          ['Aynı eğitmene ya da aynı araca aynı saatte iki ders yazılması', 'Kursiyerin eksik belgesi fark edilmeden ders planlanması', 'Muayenesi ya da sigortası dolmuş aracın derse çıkarılması', 'Eğitmenin yetkili olmadığı sınıf için ders verilmesi', 'Hangi kursiyerin kaç saat ders aldığının elle sayılması'],
          'Bunların hepsi aslında bir eşleştirme problemidir. Doğru kurgulanmış bir program, çakışmayı plan aşamasında engeller.',
        ],
      },
      {
        id: 'uc-kaynak',
        title: 'Kursiyer, eğitmen ve araç: üç kaynağı birlikte düşünün',
        blocks: [
          '**Kursiyer.** Kayıt bilgileri, ehliyet sınıfı, teslim edilen belgeler ve tamamlanan ders saatleri tek kartta olmalı. Belgesi eksik kursiyer için program sizi uyarmalı.',
          '**Eğitmen.** Her eğitmenin sertifikası ve hangi sınıflar için ders verebileceği kayıtlı olmalı. B sınıfı kursiyere yalnızca B yetkisi olan eğitmen atanabilmeli.',
          '**Araç.** Eğitim filosundaki her aracın sınıfı, muayene ve sigorta bitiş tarihleri izlenmeli. Tarihi geçmiş araç plana hiç girmemeli.',
          'Bu üç kaynak aynı zaman çizelgesinde görüldüğünde, ders eklemek bir boş hücre bulmaktan ibaret olur.',
        ],
      },
      {
        id: 'program-ozellikleri',
        title: 'Sürücü kursu programında aranacak özellikler',
        blocks: [
          ['Kursiyer, eğitmen ve araç için çakışma kontrollü ders takvimi', 'Belge durumunu gösteren kursiyer kartı', 'Eğitmen sertifikası ve sınıf yetkinliği kaydı', 'Araç muayene ve sigorta tarihleri için hatırlatma', 'Günün ve haftanın yaklaşan derslerini gösteren pano', 'Ofisten ve sahadan, telefondan erişilebilen bulut altyapı'],
          'Deneme yaparken gerçek bir haftanızı programa girin. Bir dersi taşımak, eğitmeni değiştirmek ya da arızalanan aracı plandan çıkarmak kaç adım sürüyor, bunu görün.',
        ],
      },
      {
        id: 'odivon',
        title: 'OdivonDrivingSchool ile tek operasyon merkezi',
        blocks: [
          '[OdivonDrivingSchool](/urunler/odivon-driving-school) kursiyer kayıtlarını, eğitmen sertifikalarını, eğitim filosunu ve direksiyon derslerini tek panelde toplar. Ders planı kursiyer, eğitmen ve araç için çakışma kontrolüyle oluşturulur; belge durumu ve araç uygunluğu plana bağlıdır. Canlı demoyu ürün sayfasından açıp kendi haftanızı deneyebilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'Sürücü kursu programı küçük kurslar için gerekli mi?', a: 'Birkaç araç ve eğitmenle bile çakışan dersler ve kaçan muayene tarihleri sorun yaratır. Program, plan büyümeden düzeni kurmanızı sağlar.' },
      { q: 'Eğitmenler kendi ders planlarını görebilir mi?', a: 'Bulut tabanlı bir programda eğitmenler kendi derslerini telefondan izleyebilir; değişiklikler herkes için anında güncellenir.' },
      { q: 'Araç muayene ve sigorta tarihleri nasıl takip edilir?', a: 'Her aracın bitiş tarihleri programa girilir; yaklaşan tarihler panoda listelenir ve tarihi geçmiş araç ders planına eklenmez.' },
    ],
  },

  'f-gaz-sizinti-kontrolu-periyodu': {
    intro: 'Soğuk oda, market soğutması, VRF klima ya da ısı pompası; florlu sera gazı (F-gaz) içeren ekipmanların sızıntı kontrolleri belirli aralıklarla yapılmak ve kayıt altına alınmak zorundadır. Kontrolü yapan servis için asıl zorluk, onlarca müşterideki yüzlerce ekipmanın hangisinin ne zaman kontrole gireceğini kaçırmamaktır. Bu rehberde periyodun nasıl belirlendiğini ve kayıtların nasıl düzenli tutulacağını anlattık.',
    sections: [
      {
        id: 'co2-esdegeri',
        title: 'Periyot kilogramla değil, ton CO2 eşdeğeriyle belirlenir',
        blocks: [
          'Sızıntı kontrolü sıklığı, ekipmandaki gazın kilogramına değil, ton CO2 eşdeğerine göre belirlenir. Hesap basittir:',
          '**Ton CO2 eşdeğeri = gaz miktarı (kg) × gazın küresel ısınma potansiyeli (GWP) / 1000**',
          'Örneğin GWP değeri yaklaşık 2088 olan R410A gazından 3 kg içeren bir sistem yaklaşık 6,3 ton CO2 eşdeğeri eder. GWP değeri yüksek gazlarda küçük dolum miktarları bile eşiği aşabilir. Bu yüzden her ekipman için gaz tipi ve şarj miktarı doğru kayıt altına alınmalıdır.',
        ],
      },
      {
        id: 'periyotlar',
        title: 'Sızıntı kontrolü periyotları',
        blocks: [
          'Türkiye’de Florlu Sera Gazlarına İlişkin Yönetmelik kapsamında Çevre, Şehircilik ve İklim Değişikliği Bakanlığı’nın paylaştığı bilgilere göre genel periyotlar şöyledir:',
          ['**5 – 50 ton CO2 eşdeğeri:** 12 ayda bir; sızıntı tespit sistemi varsa 24 ayda bir', '**50 – 500 ton CO2 eşdeğeri:** 6 ayda bir; sızıntı tespit sistemi varsa 12 ayda bir', '**500 ton CO2 eşdeğeri ve üzeri:** 6 ayda bir; ayrıca sızıntı tespit sistemi kurulması zorunludur'],
          'Hermetik olarak kapalı küçük sistemler için muafiyetler bulunur. Mevzuat güncellenebildiği için, ekipmanınıza özgü yükümlülüğü güncel yönetmelikten ve Bakanlık duyurularından teyit etmenizi öneririz.',
        ],
      },
      {
        id: 'kim-yapar',
        title: 'Kontrolü kim yapar, nereye kaydedilir?',
        blocks: [
          'Kurulum, bakım, onarım ve sızıntı kontrolü; yetkilendirilmiş teknik servisler ve F-gaz belgesine sahip teknik personel tarafından yapılmalıdır. Ekipman kaydı ve sızıntı kontrolü gibi faaliyetler Bakanlığın elektronik sistemi (EKOMVET) üzerinden takip edilir.',
          'Servis tarafında ise her kontrolün tarihi, bulunan sızıntı, eklenen ya da geri kazanılan gaz miktarı, teknisyen bilgisi ve sahadan fotoğraf gibi kanıtlar düzenli saklanmalıdır. Denetimde ya da müşteri talebinde bu geçmişi dakikalar içinde sunabilmek, servisin güvenilirliğini gösterir.',
        ],
      },
      {
        id: 'servis-duzeni',
        title: 'Servis firmaları için düzenli bir takip akışı',
        blocks: [
          ['Her ekipmanı müşteri, konum, gaz tipi ve şarj miktarıyla kaydedin', 'Ton CO2 eşdeğerini ve buna bağlı kontrol periyodunu otomatik hesaplatın', 'Yaklaşan kontrolleri haftalık listede görün ve ekiplere atayın', 'Sahada gaz hareketini, ölçümü ve fotoğrafı aynı kayda ekleyin', 'Müşteriye ve denetçiye sunulabilir servis geçmişini tek tıkla alın'],
          '[OdivonF-Gas](/urunler/odivon-fgas) ekipman ve gaz envanterini, sızıntı kontrol planını ve denetime hazır servis kayıtlarını tek akışta yönetir. Canlı demoyu ürün sayfasından inceleyebilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'Ton CO2 eşdeğeri nasıl hesaplanır?', a: 'Ekipmandaki gaz miktarı (kg), gazın küresel ısınma potansiyeli (GWP) ile çarpılır ve 1000’e bölünür. Sonuç, kontrol periyodunu belirleyen değerdir.' },
      { q: 'Sızıntı tespit sistemi periyodu nasıl etkiler?', a: 'Sızıntı tespit sistemi bulunan ekipmanlarda kontrol aralığı genellikle iki katına çıkar; örneğin 12 aylık periyot 24 aya uzar.' },
      { q: 'Ev tipi klimalar kontrole tabi mi?', a: 'Gaz miktarı ve türüne göre ton CO2 eşdeğeri 5 tonun altında kalan ya da hermetik muafiyet kapsamındaki küçük cihazlar periyodik kontrol yükümlülüğü dışında kalabilir. Cihazınızın durumunu hesaplayarak kontrol edin.' },
    ],
  },

  'gida-etiketi-alerjen-beyani': {
    intro: 'Gıda etiketindeki bir alerjen hatası, ürünün toplatılmasına ve daha önemlisi bir tüketicinin sağlığının riske girmesine yol açabilir. Hataların çoğu bilgisizlikten değil, süreçten kaynaklanır: reçete değişir, tedarikçi değişir ama etiket eski kalır. Bu rehberde alerjen beyanının temel kurallarını ve etiket sürecini güvenli hale getirmenin yollarını topladık.',
    sections: [
      {
        id: 'mevzuat',
        title: 'Alerjen beyanı hangi kurala dayanır?',
        blocks: [
          'Türkiye’de gıda etiketleri, Türk Gıda Kodeksi Gıda Etiketleme ve Tüketicileri Bilgilendirme Yönetmeliği’ne göre hazırlanır. Yönetmelik, alerjiye veya intoleransa neden olan ve ekinde listelenen bileşenlerin etikette belirtilmesini zorunlu tutar. Bu liste Avrupa Birliği’ndeki düzenlemeyle uyumlu 14 grubu kapsar:',
          ['Gluten içeren tahıllar', 'Kabuklular', 'Yumurta', 'Balık', 'Yer fıstığı', 'Soya', 'Süt (laktoz dahil)', 'Sert kabuklu meyveler (badem, fındık, ceviz vb.)', 'Kereviz', 'Hardal', 'Susam', 'Belirli miktarın üzerindeki kükürt dioksit ve sülfitler', 'Acı bakla (lupin)', 'Yumuşakçalar'],
          'Mevzuat değişebileceği için güncel metni ve rehberleri Tarım ve Orman Bakanlığı kaynaklarından takip edin.',
        ],
      },
      {
        id: 'vurgulama',
        title: 'Alerjen bileşen listesinde nasıl gösterilir?',
        blocks: [
          'Alerjen, bileşen listesinin içinde ve diğer bileşenlerden açıkça ayırt edilecek şekilde vurgulanır. Bunun için yazı tipi, yazı stili (örneğin kalın) veya arka plan rengi kullanılır. Bileşen listesi olmayan ürünlerde ise “içerir” ifadesiyle belirtilir.',
          '**Örnek:** Bileşenler: buğday unu, şeker, bitkisel yağ, **yumurta**, **süt** tozu, **fındık**, kabartıcı.',
          '“Eser miktarda içerebilir” gibi çapraz bulaşma uyarıları zorunlu beyanın yerini tutmaz. Gerçek bir risk değerlendirmesine dayanmalı, her ürüne alışkanlıkla eklenmemelidir.',
        ],
      },
      {
        id: 'hatalar',
        title: 'Etikette sık yapılan alerjen hataları',
        blocks: [
          ['Reçete güncellenip etiketin eski sürümle basılması', 'Tedarikçi değişikliğiyle gelen yeni alerjenin fark edilmemesi (örneğin farklı bir aromanın süt içermesi)', 'Alt bileşenlerdeki alerjenin (karışım içindeki un gibi) listeye yansıtılmaması', 'Çok dilli etiketlerde bir dilde vurgunun unutulması', 'Onay sürecinin e-posta zincirinde kaybolması ve kimin neyi onayladığının bilinmemesi'],
        ],
      },
      {
        id: 'surec',
        title: 'Etiket sürecini güvenli hale getirmek',
        blocks: [
          'Alerjen hatalarını azaltmanın en etkili yolu, etiketi reçeteden otomatik türetmektir. Her bileşen alerjen bilgisiyle bir kez tanımlanır; reçete değiştiğinde etiketteki alerjen beyanı ve besin değeri tablosu da güncellenir. Baskıdan önce kontrol ve onay adımı kayda geçer.',
          '[OdivonFoodLabel](/urunler/odivon-food-label) reçete ve bileşen yönetimi, alerjen kontrol motoru ve çok dilli etiket sürümleriyle bu süreci tek ürün kaydında toplar. Canlı demoyu ürün sayfasından açabilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'Etikette kaç alerjen belirtilmek zorunda?', a: 'Yönetmeliğin ekinde listelenen 14 alerjen grubundan ürünün içinde bulunanların tamamı bileşen listesinde vurgulanarak belirtilmelidir.' },
      { q: 'Alerjen sadece kalın yazılarak mı vurgulanır?', a: 'Hayır. Kalın yazı en yaygın yöntemdir; ancak farklı yazı tipi, stil veya arka plan rengiyle de diğer bileşenlerden ayırt edilebilir.' },
      { q: '“İçerebilir” uyarısı yazmak yeterli mi?', a: 'Hayır. Üründe bilerek kullanılan alerjen bileşen listesinde vurgulanmalıdır. “İçerebilir” uyarısı yalnızca çapraz bulaşma riski için kullanılan gönüllü bir bilgidir.' },
    ],
  },

  'otopark-yonetim-programi': {
    intro: 'Bir otoparkın geliri, giriş ve çıkış kapısında başlar ve vardiya sonundaki kasa kapanışında biter. Arada kaybolan her bilet, yanlış hesaplanan her ücret ve kayda geçmeyen her tahsilat doğrudan kayıptır. Bu rehberde otopark işletmelerinin doluluk, ücretlendirme ve kasa süreçlerini düzenli tutmak için nelere dikkat etmesi gerektiğini anlattık.',
    sections: [
      {
        id: 'sorunlar',
        title: 'Otoparklarda en sık yaşanan sorunlar',
        blocks: [
          ['Kâğıt biletin kaybolması ve giriş saatinin tartışmalı hale gelmesi', 'Araç tipine ve süreye göre ücretin elle, hataya açık hesaplanması', 'İçerideki araç sayısının ve boş kapasitenin anlık bilinmemesi', 'Vardiya sonunda kasa ile kayıtların tutmaması', 'Birden fazla tesisin durumunun merkezden izlenememesi'],
        ],
      },
      {
        id: 'giris-cikis',
        title: 'Plaka veya QR biletle giriş ve çıkış',
        blocks: [
          'Park oturumu aracın plakasıyla ya da QR kodlu biletle başlatıldığında giriş saati tartışma konusu olmaz. Çıkışta aynı plaka veya bilet okutulur, süre ve ücret otomatik hesaplanır. Bilet kaybolsa bile plaka üzerinden oturum bulunabilir.',
          'Kapı veya kamera gibi saha cihazlarının internet kesintisinde de çalışmaya devam etmesi önemlidir. Çevrimdışı olaylar kuyruğa alınıp bağlantı geldiğinde merkeze aktarılmalıdır.',
        ],
      },
      {
        id: 'tarife',
        title: 'Esnek tarife ve doğru ücret hesabı',
        blocks: [
          'Otomobil, motosiklet ve ticari araç için farklı ücretler; ilk saat, ek saat ve günlük üst sınır gibi kurallar tarifeye bir kez tanımlanmalıdır. Kasiyerin hesap yapmasına gerek kalmamalı, program süreyi ve araç kategorisini görüp ücreti kendisi çıkarmalıdır.',
        ],
      },
      {
        id: 'kasa',
        title: 'Vardiya kasası ve çoklu tesis görünümü',
        blocks: [
          'Her kasiyerin vardiyası açılış bakiyesiyle başlamalı; nakit ve POS tahsilatları ayrı ayrı izlenmeli, vardiya kapanışında beklenen ve sayılan tutar karşılaştırılmalıdır. Birden fazla tesis işleten firmalar ise doluluğu ve ciroyu tek panelden görmelidir.',
          '[OdivonPark](/urunler/odivon-park) canlı doluluk, plaka veya QR biletle park oturumu, araç kategorisine göre tarife, kasa vardiyası ve çevrimdışı olay kuyruğunu tek kontrol noktasında toplar. Canlı demoyu ürün sayfasından deneyebilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'Otopark programı için kamera şart mı?', a: 'Hayır. Park oturumu QR kodlu biletle de başlatılabilir. Plaka tanıma kamerası varsa giriş ve çıkış daha da hızlanır.' },
      { q: 'İnternet kesilirse giriş ve çıkış durur mu?', a: 'Çevrimdışı olay kuyruğu olan sistemlerde saha cihazları çalışmaya devam eder; kayıtlar bağlantı geri geldiğinde merkeze aktarılır.' },
      { q: 'Birden fazla otoparkı tek yerden yönetebilir miyim?', a: 'Evet. Tesis, alan ve şerit tanımlarıyla her otoparkın doluluğu, girişleri ve kasası tek panelden izlenebilir.' },
    ],
  },

  'kres-yonetim-programi': {
    intro: 'Kreş ve anaokullarında günün büyük kısmı çocuklara ayrılmalı; ama yoklama defteri, veli mesajları, izin formları ve aidat listeleri öğretmenlerin ve yöneticilerin zamanını sessizce tüketir. Veliler ise çocuklarının gününü merak eder ve bunu hızlıca öğrenmek ister. Bu rehberde bir kreş yönetim programında nelere bakmanız gerektiğini topladık.',
    sections: [
      {
        id: 'gunluk-yuk',
        title: 'Kreşlerde idari yük nereden gelir?',
        blocks: [
          ['Sabah ve akşam yoklamasının kâğıda yazılıp sonra ayrıca bildirilmesi', 'Çocuğu kimin teslim alabileceği bilgisinin dağınık durması', 'Yemek, uyku ve etkinlik bilgisinin velilere tek tek mesajla iletilmesi', 'Duyuruların WhatsApp gruplarında kaybolması', 'Aidat ve ek ücretlerin kimde açık kaldığının takip edilememesi'],
        ],
      },
      {
        id: 'teslim',
        title: 'Yoklama ve güvenli teslim',
        blocks: [
          'Yoklamanın sınıf bazında tabletten ya da telefondan alınması, hem öğretmene zaman kazandırır hem de yönetimin o gün kaç çocuğun okulda olduğunu anlık görmesini sağlar.',
          '**Teslim yetkisi** kreşler için kritik bir güvenlik konusudur. Çocuğu kimlerin alabileceği velinin onayıyla kaydedilmeli; listede olmayan biri geldiğinde öğretmen bunu anında görebilmelidir.',
        ],
      },
      {
        id: 'veli-iletisimi',
        title: 'Veli iletişimi: daha az mesaj, daha çok güven',
        blocks: [
          'Velilerin en çok sorduğu sorular aynıdır: Yemeğini yedi mi, uyudu mu, bugün ne yaptılar? Günlük akış kaydı bu soruları mesajlaşmadan cevaplar. Duyurular, etkinlik izinleri ve gezi onayları da aynı yerden gönderilip toplandığında kimin onay verdiği net olur.',
          'Çocuklara ait veriler hassastır. Program seçerken verilerin nerede saklandığını, kimin hangi bilgiye erişebildiğini ve KVKK kapsamındaki aydınlatma süreçlerini mutlaka sorun.',
        ],
      },
      {
        id: 'secim',
        title: 'Kreş programı seçerken kontrol listesi',
        blocks: [
          ['Öğrenci, veli ve teslim yetkisi kaydı', 'Sınıf bazında yoklama ve günlük akış', 'Duyuru, izin ve onay toplama', 'Aidat ve ek ücret takibi', 'Öğretmenler için kolay mobil kullanım', 'Rol bazlı erişim ve veri güvenliği'],
          '[OdivonKids](/urunler/odivon-kids) yoklama, günlük akış, veli iletişimi, izin ve ücret kayıtlarını güvenli tek merkezde toplar. Canlı demoyu ürün sayfasından açabilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'Kreş programı velilerle WhatsApp gruplarının yerini tutar mı?', a: 'Duyuru, izin ve günlük akış gibi resmi bilgileri tek yerde toplayarak grup mesajlarında kaybolmalarını önler. Velilerle iletişim daha düzenli ve kayıtlı hale gelir.' },
      { q: 'Teslim yetkisi nasıl takip edilir?', a: 'Velinin onayladığı teslim alabilecek kişiler çocuğun kaydına eklenir; öğretmen teslim sırasında listeyi görerek kontrol eder.' },
      { q: 'Aidat takibi programdan yapılabilir mi?', a: 'Evet. Aylık aidatlar ve ek ücretler veli bazında izlenir; ödenmemiş tutarlar listelenir.' },
    ],
  },

  'diyetisyen-danisan-takibi': {
    intro: 'Bir diyetisyenin başarısı, tek bir iyi plandan çok, danışanı haftalar boyunca düzenli takip edebilmesine bağlıdır. Ölçümler Excel’de, planlar Word’de, kontrol randevuları telefonda, danışan mesajları WhatsApp’ta olduğunda bu süreklilik kopar. Bu rehberde danışan takibini düzenli kurmanın yollarını ve bir diyetisyen programında aranacak özellikleri anlattık.',
    sections: [
      {
        id: 'danisan-dosyasi',
        title: 'İyi bir danışan dosyasında neler olmalı?',
        blocks: [
          ['Kimlik ve iletişim bilgileri', 'Sağlık geçmişi, alerji ve intoleranslar, kullanılan ilaçlar', 'Beslenme alışkanlıkları ve hedefler', 'Danışanın onamı ve KVKK aydınlatma kaydı', 'Görüşme notları ve geçmiş planlar'],
          'Sağlık verileri özel nitelikli kişisel veridir. Bu bilgilerin güvenli bir ortamda, yalnızca yetkili kişilerin erişebileceği şekilde saklanması gerekir.',
        ],
      },
      {
        id: 'olcum',
        title: 'Ölçüm ve ilerleme takibi',
        blocks: [
          'Kilo, bel ve kalça çevresi, vücut kompozisyonu gibi ölçümler her kontrolde aynı formatta kaydedildiğinde ilerleme grafiğe dönüşür. Grafik hem diyetisyenin planı ayarlamasına yardım eder hem de danışanın motivasyonunu artırır. Danışan yalnızca teraziye değil, çevre ölçülerindeki değişime de bakabilir.',
        ],
      },
      {
        id: 'plan',
        title: 'Beslenme planını hızlı ve kişisel hazırlamak',
        blocks: [
          'Her danışan için sıfırdan plan yazmak saatler alır. Şablon öğünler ve sık kullanılan menülerle başlayıp danışanın alerjilerine, tercihlerine ve hedefine göre düzenlemek, kişiselliği kaybetmeden zaman kazandırır. Plan danışana düzenli bir çıktı ya da bağlantı olarak iletilmelidir.',
        ],
      },
      {
        id: 'kontrol',
        title: 'Kontrol randevusu ve paket düzeni',
        blocks: [
          'Kontrol görüşmesi kaçtığında takip kopar. Paket satan diyetisyenler için kalan seans sayısının ve sıradaki kontrol tarihinin hem sizin hem danışanın önünde olması süreklilik sağlar.',
          '[OdivonDiet](/urunler/odivon-diet) danışan dosyası ve onam, ölçüm ve ilerleme grafikleri, beslenme planı, randevu ve paket süreçlerini tek çalışma alanında birleştirir. Canlı demoyu ürün sayfasından deneyebilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'Diyetisyen programı tek başına çalışan diyetisyenler için de uygun mu?', a: 'Evet. Danışan sayısı arttıkça ölçüm, plan ve randevu takibini tek yerde tutmak, klinik olsun ya da olmasın zaman kazandırır.' },
      { q: 'Danışan verileri nasıl korunmalı?', a: 'Sağlık verileri özel nitelikli kişisel veridir. Danışandan açık onam alınmalı, veriler erişim yetkisi sınırlandırılmış güvenli bir sistemde saklanmalıdır.' },
      { q: 'Online danışanlar da takip edilebilir mi?', a: 'Bulut tabanlı bir programda ölçümler, planlar ve görüşme notları online danışanlar için de aynı dosyada tutulabilir.' },
    ],
  },

  'kuafor-programi-nasil-secilir': {
    intro: 'Defter, telefon ajandası ve WhatsApp mesajlarıyla yürüyen bir salon bir noktada tıkanır: randevular çakışır, hangi müşterinin hangi boyayı aldığı unutulur, ay sonunda prim hesabı tartışmaya döner. Kuaför programı bu dağınıklığı tek ekranda toplar. Ama her program salonunuza uymaz. Bu rehberde bir kuaför yazılımı seçerken bakmanız gereken dokuz özelliği ve deneme sürecinde sormanız gereken soruları topladık.',
    sections: [
      {
        id: 'neden-program',
        title: 'Kuaför programına neden ihtiyaç duyulur?',
        blocks: [
          'Küçük bir salonda her şey sahibinin aklında olabilir. Personel sayısı ikiyi, günlük randevu sayısı yirmiyi geçtiğinde ise bilgi kafalardan taşar. En sık görülen sorunlar şunlardır:',
          ['Aynı saate iki randevu yazılması ya da boş kalan koltuklar', 'Müşterinin geçen seferki boya formülünün bulunamaması', 'Kasa ile günlük hizmet listesinin tutmaması', 'Personel primlerinin elle, hataya açık şekilde hesaplanması', 'Hangi hizmetin ve hangi personelin kâr getirdiğinin görülememesi'],
          'İyi bir salon yönetim programı bu işleri otomatikleştirir; siz de zamanınızı müşteriye ayırırsınız.',
        ],
      },
      {
        id: 'ozellikler',
        title: 'Kuaför yazılımında aranacak 9 özellik',
        blocks: [
          '**1. Personel bazlı randevu takvimi.** Her çalışanın kendi sütunu, hizmet süreleri ve molaları olmalı. Program çakışan randevuya izin vermemeli.',
          '**2. Online randevu linki.** Müşteri salon kapalıyken bile Instagram profilinizdeki ya da WhatsApp mesajınızdaki linkten boş saati seçebilmeli.',
          '**3. Hızlı kasa (POS).** Randevudaki hizmetler kasaya tek tıkla aktarılmalı; nakit ve kart gibi bölünmüş ödemeler alınabilmeli.',
          '**4. Müşteri kartı ve geçmiş.** Telefon, doğum günü, notlar ve geçmiş ziyaretler tek kartta durmalı.',
          '**5. Boya formülü arşivi.** Kullanılan renk, oran ve oksidan bilgisi müşteri kartına kaydedilmeli. Bir sonraki seferde rengi ilk günkü gibi tutturmanın en kolay yolu budur.',
          '**6. Otomatik prim hesabı.** Hizmet ya da ürün satışına göre kural tanımlayın, ay sonunda prim listesi kendiliğinden çıksın.',
          '**7. Paket ve seans takibi.** Bakım paketlerinde kalan seans sayısı hem sizin hem müşterinin gözü önünde olmalı.',
          '**8. Stok takibi.** Boya, şampuan ve bakım ürünlerinin azaldığını tükenmeden görmelisiniz.',
          '**9. Şube ve ciro raporları.** Birden fazla şubeniz varsa her şubenin cirosunu ve personel performansını tek panelden izleyebilmelisiniz.',
        ],
      },
      {
        id: 'bulut-mu',
        title: 'Bulut tabanlı mı, bilgisayara kurulan mı?',
        blocks: [
          'Bilgisayara kurulan programlar tek cihaza bağlıdır; bilgisayar bozulduğunda veri de risk altına girer. Bulut tabanlı (SaaS) bir kuaför programı ise tarayıcıdan çalışır: telefondan, tabletten ya da salondaki bilgisayardan aynı verilere ulaşırsınız. Yedekleme ve güncellemeler sağlayıcı tarafından yapılır. Şubeli işletmeler için bulut neredeyse tek mantıklı seçenektir.',
        ],
      },
      {
        id: 'deneme',
        title: 'Deneme sürecinde sorulacak sorular',
        blocks: [
          'Bir programa karar vermeden önce demo hesabında gerçek bir gününüzü canlandırın. Şu soruların cevabını arayın:',
          ['Bir randevuyu oluşturmak ve kasaya aktarmak kaç tıklama sürüyor?', 'Personeliniz telefonundan kendi takvimini görebiliyor mu?', 'Verilerinizi (müşteri listesi gibi) dışa aktarabiliyor musunuz?', 'Destek Türkçe ve hızlı mı?', 'Fiyatlandırma personel sayısına mı, şubeye mi göre?'],
          'Odivon’un salonlar için geliştirdiği [OdivonPro Hair](/urunler/odivon-pro-hair) yukarıdaki dokuz özelliğin tamamını tek panelde sunar; güzellik merkezleri için ise oda ve cihaz planlaması da yapan [OdivonProBeauty](/urunler/odivon-pro-beauty) vardır. İkisinin de canlı demosunu ürün sayfasından açıp kendi akışınızı deneyebilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'Kuaför programı küçük salonlar için de gerekli mi?', a: 'Tek kişilik salonlarda bile online randevu linki ve müşteri geçmişi zaman kazandırır. Personel sayısı arttıkça prim, kasa ve takvim yönetimi için program neredeyse zorunlu hale gelir.' },
      { q: 'Online randevu linkini nerede paylaşabilirim?', a: 'Instagram profil linkine, WhatsApp Business otomatik mesajına, Google İşletme Profilinize ve web sitenize ekleyebilirsiniz.' },
      { q: 'Bulut kuaför programında verilerim güvende mi?', a: 'Bulut programlarda veriler sağlayıcının sunucularında yedeklenerek saklanır. Sağlayıcının KVKK aydınlatma metnini ve verilerinizi dışa aktarabilme imkânını mutlaka kontrol edin.' },
    ],
  },

  'online-randevu-sistemi-gelmeyen-musteri': {
    intro: 'Randevu alıp haber vermeden gelmeyen müşteri (no-show), randevuyla çalışan her işletmenin sessiz kaybıdır. O saat başka bir müşteriye verilemez, personel boş bekler, ciro kaçar. İyi haber şu: gelmeme oranının büyük bölümü unutkanlık ve iptal etmenin zahmetli olmasından kaynaklanır, ve ikisi de bir online randevu sistemiyle büyük ölçüde çözülebilir.',
    sections: [
      {
        id: 'neden-gelmiyorlar',
        title: 'Müşteriler randevuya neden gelmez?',
        blocks: [
          'Gelmeyen müşterilerin çoğu kötü niyetli değildir. En sık sebepler şunlardır:',
          ['Randevuyu unutmak, özellikle birkaç hafta önceden alınmışsa', 'İptal etmek için aramak zorunda kalmak ve bunu ertelemek', 'Randevunun saatini ya da gününü yanlış hatırlamak', 'Randevuya bağlılık hissettirecek bir taahhüt (ön ödeme, onay) olmaması'],
        ],
      },
      {
        id: 'yontemler',
        title: 'Gelmeyen müşteriyi azaltmanın 7 yolu',
        blocks: [
          '**1. Online randevu linki kullanın.** Müşteri saati kendisi seçtiğinde randevuyu daha doğru hatırlar; yanlış yazılmış saat sorunu ortadan kalkar.',
          '**2. Hatırlatma mesajı gönderin.** Randevudan bir gün ve birkaç saat önce gönderilen kısa hatırlatma, unutma kaynaklı gelmemeleri belirgin şekilde azaltır.',
          '**3. İptali kolaylaştırın.** Paradoks gibi görünse de iptal ve erteleme ne kadar kolaysa, boş kalan saat o kadar erken açılır ve başkasına verilebilir.',
          '**4. Onay isteyin.** Hatırlatmada “Geliyorum” onayı isteyin; onay vermeyenleri önceden arayabilirsiniz.',
          '**5. Uzun ve pahalı hizmetlerde ön ödeme ya da kapora alın.** Taahhüt hissi gelmeme oranını düşürür.',
          '**6. Bekleme listesi tutun.** İptal edilen saati bekleme listesindeki müşteriye teklif edin.',
          '**7. Geçmişi kaydedin.** Sık gelmeyen müşterileri müşteri kartında işaretleyin; onlardan ön ödeme isteyebilirsiniz.',
        ],
      },
      {
        id: 'kural',
        title: 'Açık bir iptal kuralı yazın',
        blocks: [
          'Örneğin “Randevunuzu en geç 12 saat önce iptal edebilirsiniz.” gibi kısa ve net bir kural, randevu sayfanızda ve onay mesajınızda görünmelidir. Kuralı nazik bir dille yazın; amaç cezalandırmak değil, saati başka bir müşteriye açabilmektir.',
        ],
      },
      {
        id: 'hangi-sistem',
        title: 'Hangi randevu sistemini seçmeli?',
        blocks: [
          'Genel amaçlı bir randevu takvimi arıyorsanız [OdivonAPM](/urunler/odivon-apm) randevuları ve günlük akışı tek ekranda toplar. Kuaför salonları için online randevu linki, kasa ve prim hesabını birleştiren [OdivonPro Hair](/urunler/odivon-pro-hair), SPA ve masaj salonları için oda ve terapist planlaması yapan [OdivonSPA](/urunler/odivon-spa) daha uygun olacaktır. Seçim yaparken detaylı karşılaştırma için [kuaför programı seçim rehberimize](/blog/kuafor-programi-nasil-secilir) de göz atabilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'No-show ne demek?', a: 'No-show, randevu alıp haber vermeden gelmeyen müşteriyi ifade eder. Randevuyla çalışan salon, klinik ve danışmanlık işletmelerinde en önemli kayıp kalemlerinden biridir.' },
      { q: 'Hatırlatma mesajı ne zaman gönderilmeli?', a: 'Genellikle randevudan 24 saat önce bir hatırlatma ve aynı gün birkaç saat önce ikinci bir kısa hatırlatma iyi sonuç verir.' },
      { q: 'Kapora almak müşteri kaçırır mı?', a: 'Kısa ve ucuz hizmetlerde kapora caydırıcı olabilir. Uzun süren ya da pahalı hizmetlerde ve daha önce gelmeyen müşterilerde ise adil ve yaygın bir uygulamadır.' },
    ],
  },

  'spor-salonu-uye-takibi': {
    intro: 'Spor salonlarının çoğu üye takibine bir Excel dosyasıyla başlar. Üye sayısı arttıkça dosya çoğalır, süresi biten üyelikler gözden kaçar, hangi üyenin hangi seansa katıldığı belirsizleşir. Bu rehberde bir spor salonunda hangi verilerin takip edilmesi gerektiğini ve yazılıma geçişin nasıl planlanacağını anlatıyoruz.',
    sections: [
      {
        id: 'hangi-veriler',
        title: 'Spor salonunda hangi veriler takip edilmeli?',
        blocks: [
          ['Üye bilgileri: iletişim, acil durum kişisi, sağlık notları', 'Üyelik türü, başlangıç ve bitiş tarihi, dondurma kayıtları', 'Ödemeler ve taksitler', 'Seans ve ders katılımı (bireysel ve grup)', 'Antrenman programı ve performans ölçümleri (kilo, ölçüler, hedefler)', 'Eğitmen ve ders programı'],
          'Bu verilerin her biri ayrı bir yerde durduğunda, “Bu üyenin üyeliği ne zaman bitiyor ve son ay kaç kez geldi?” gibi basit bir sorunun cevabı dakikalar sürer.',
        ],
      },
      {
        id: 'excel-sinirlari',
        title: 'Excel ile üye takibinin sınırları',
        blocks: [
          'Excel başlangıç için iyidir ama birkaç yüz üyeden sonra şu sorunlar belirir:',
          ['Aynı dosyayı birden fazla kişi aynı anda güncelleyemez', 'Süresi bitecek üyeler için otomatik uyarı yoktur', 'Antrenman geçmişi ve ölçümler tablolara sığmaz', 'Yanlışlıkla silinen bir satır fark edilmeden kaybolur', 'Telefondan hızlı kontrol zordur'],
        ],
      },
      {
        id: 'gecis-plani',
        title: 'Yazılıma geçiş için 5 adımlık plan',
        blocks: [
          '**1. Verileri temizleyin.** Mevcut listedeki mükerrer ve eski kayıtları ayıklayın.',
          '**2. Üyelik türlerini sadeleştirin.** Aylık, 3 aylık, seanslık gibi paketleri net tanımlayın.',
          '**3. Önce aktif üyeleri aktarın.** Geçmiş kayıtları sonra, ihtiyaç oldukça ekleyin.',
          '**4. Eğitmenleri dahil edin.** Antrenman ve seans kayıtlarını eğitmenler girerse veri canlı kalır.',
          '**5. İlk ayı deneme ayı sayın.** Excel’i bir ay paralel tutun, sonra tamamen bırakın.',
        ],
      },
      {
        id: 'performans',
        title: 'Üye kaybını azaltmak için performans takibi',
        blocks: [
          'Üyeler ilerleme gördükleri sürece salonda kalır. Ölçümleri ve antrenman gelişimini düzenli kaydetmek, hem üyeye motivasyon verir hem de uzun süredir gelmeyen üyeleri erkenden fark etmenizi sağlar.',
          '[OdivonGYM](/urunler/odivon-gym) sporcu ve kulüp yönetimini, antrenman ve performans takibini, bireysel ve grup seanslarını aynı çalışma alanında birleştirir. Canlı demoyu ürün sayfasından açabilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'Spor salonu programı ne işe yarar?', a: 'Üyelik, ödeme, seans katılımı, antrenman programı ve performans ölçümlerini tek yerde tutar; süresi biten üyelikleri ve uzun süredir gelmeyen üyeleri görmenizi kolaylaştırır.' },
      { q: 'Küçük bir stüdyo için de yazılım gerekli mi?', a: 'Pilates veya PT stüdyosu gibi küçük işletmelerde seans takibi ve paket bakiyesi çok önemlidir. Üye sayısı az olsa bile seans bazlı çalışıyorsanız yazılım ciddi zaman kazandırır.' },
      { q: 'Excel’deki üye listesini yazılıma aktarabilir miyim?', a: 'Çoğu yazılım temel üye bilgilerinin toplu aktarılmasına izin verir. Aktarmadan önce listeyi temizlemek ve sütunları sadeleştirmek işi hızlandırır.' },
    ],
  },

  'veteriner-klinik-programi-secimi': {
    intro: 'Bir veteriner kliniğinde günlük akış yoğundur: muayeneler, aşılar, laboratuvar sonuçları, ilaç stoğu ve hasta sahibiyle iletişim. Bu bilgiler kâğıt kartlarda ya da birbirinden kopuk dosyalarda tutulduğunda, aşı tarihleri kaçar ve hastanın geçmişine ulaşmak zorlaşır. Veteriner klinik programı bu dağınıklığı tek hasta kartında toplar.',
    sections: [
      {
        id: 'hasta-karti',
        title: 'Dijital hasta kartında neler olmalı?',
        blocks: [
          ['Hasta bilgileri: tür, ırk, yaş, kilo, çip numarası', 'Hasta sahibi iletişim bilgileri', 'Muayene notları ve teşhisler', 'Aşı geçmişi ve bir sonraki aşı tarihi', 'Laboratuvar ve görüntüleme sonuçları', 'Reçete edilen ilaçlar ve tedaviler'],
          'Bu bilgilerin tek kartta durması, nöbetteki hekimin hastanın geçmişini saniyeler içinde görmesini sağlar.',
        ],
      },
      {
        id: 'asi-takvimi',
        title: 'Aşı takibi neden kritik?',
        blocks: [
          'Aşı takvimine uyum hem hayvan sağlığı hem de klinik için düzenli gelir anlamına gelir. Program, yaklaşan aşıları listeleyerek hasta sahibine zamanında haber vermenizi sağlar. Kâğıt sistemde bu liste ancak kartları tek tek karıştırarak çıkarılabilir.',
        ],
      },
      {
        id: 'stok-finans',
        title: 'Stok ve finans görünümü',
        blocks: [
          'Aşı ve ilaçlar hem pahalı hem de son kullanma tarihlidir. Muayene ve tedavilerin stoktan otomatik düşmesi, kritik ürünlerin tükenmeden fark edilmesini sağlar. Aynı şekilde muayene ve satışların finans kaydına bağlanması, gün sonu kasasını kolaylaştırır.',
        ],
      },
      {
        id: 'secim-sorulari',
        title: 'Veteriner programı seçerken sorulacak sorular',
        blocks: [
          ['Hasta kartı açmak ve muayene girmek ne kadar hızlı?', 'Yaklaşan aşılar listesi var mı?', 'Laboratuvar sonuçları hasta kartına eklenebiliyor mu?', 'Randevu takvimi ve hekim bazlı planlama var mı?', 'Program tarayıcıdan, farklı cihazlardan çalışıyor mu?', 'Verilerinizi dışa aktarabiliyor musunuz?'],
          '[OdivonVET](/urunler/odivon-vet) hasta ve aşı kayıtlarını, muayene ve laboratuvar takibini, randevu, finans ve stok görünümünü klinik ekibi için tek yerde toplar. Demoyu ürün sayfasından deneyebilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'Veteriner programı bulut tabanlı olmalı mı?', a: 'Bulut tabanlı programlar tarayıcıdan çalışır, yedekleme ve güncellemeleri sağlayıcı yapar. Birden fazla muayene odası ya da şube varsa aynı verilere her yerden erişmek büyük kolaylıktır.' },
      { q: 'Kâğıt hasta kartlarını programa aktarmak gerekli mi?', a: 'Hepsini bir anda aktarmak gerekmez. Aktif hastalardan başlayıp, eski hastalar kliniğe geldikçe kartlarını dijitale taşımak pratik bir yöntemdir.' },
      { q: 'Aşı hatırlatması nasıl yapılır?', a: 'Program yaklaşan aşı tarihlerini listeler; bu listeye göre hasta sahiplerine telefon, SMS veya mesajla hatırlatma yapılabilir.' },
    ],
  },

  'rent-a-car-filo-yonetimi': {
    intro: 'Araç kiralama işinde kâr, aracın ne kadar süre kirada kaldığına bağlıdır. Çift rezervasyon, bakımı geciken araçlar ya da teslim saatinde hazır olmayan bir araç hem müşteri kaybettirir hem de filonun verimini düşürür. Bu rehberde bir rent a car firmasında filo yönetiminin temel taşlarını ve programın bu süreçlere katkısını anlatıyoruz.',
    sections: [
      {
        id: 'musaitlik',
        title: 'Araç müsaitliğini tek takvimde görün',
        blocks: [
          'Filo yönetiminin ilk kuralı: hangi aracın müsait, kirada ya da bakımda olduğu tek bir takvimde görülmeli. Araç bazlı, günlere bölünmüş bir takvim çift rezervasyonu önler ve boşta kalan araçları hemen gösterir.',
        ],
      },
      {
        id: 'rezervasyon',
        title: 'Rezervasyondan kiralamaya, teslimden iadeye',
        blocks: [
          'Bir kiralamanın yaşam döngüsü genellikle şu adımlardan oluşur:',
          ['Rezervasyon: şube, tarih ve araç sınıfı seçimi', 'Kiralamaya dönüştürme: sözleşme, müşteri bilgileri, depozito', 'Teslim: kilometre, yakıt ve hasar kontrolü', 'İade: kilometre farkı, ek ücretler, depozito iadesi'],
          'Her adımın kaydı aynı yerde tutulduğunda, “Bu araç ne zaman dönecek?” ya da “Depozito iade edildi mi?” sorularına anında cevap verilir.',
        ],
      },
      {
        id: 'bakim',
        title: 'Bakım ve araç hazırlığını kaçırmayın',
        blocks: [
          'Periyodik bakım, muayene ve sigorta tarihleri kaçtığında araç beklenmedik şekilde servise girer ve rezervasyonlar karışır. Ayrıca her iade sonrası yıkama ve hazırlık işlerinin bir görev listesiyle takip edilmesi, bir sonraki teslimin zamanında yapılmasını sağlar.',
        ],
      },
      {
        id: 'finans',
        title: 'Tahsilat ve depozito takibi',
        blocks: [
          'Kiralama bedeli, ek hizmetler, depozito ve iadeler ayrı ayrı izlenmelidir. Finans hareketlerinin kiralama kaydına bağlı olması gün sonu mutabakatını kolaylaştırır.',
        ],
      },
      {
        id: 'program',
        title: 'Rent a car programında aranacak özellikler',
        blocks: [
          ['Araç bazlı müsaitlik ve bakım takvimi', 'Şube ve tarihe göre online rezervasyon', 'Rezervasyonu tek tıkla kiralamaya dönüştürme', 'Teslim ve iade takibi', 'Müşteri kayıtları ve CRM görevleri', 'Tahsilat, depozito ve iade hareketleri'],
          '[OdivonRentACar](/urunler/odivon-rent-a-car) 14 günlük araç takvimi, online rezervasyon, teslim/iade takibi, müşteri CRM görevleri, depozito hareketleri ve oto yıkama hazırlık görevlerini tek çalışma alanında sunar.',
        ],
      },
    ],
    faq: [
      { q: 'Küçük bir filo için rent a car programı gerekli mi?', a: '10-15 araçlık filolarda bile çift rezervasyon ve kaçan bakım tarihleri ciddi kayıplara yol açabilir. Takvim ve hatırlatma özellikleri küçük filolarda da hızla karşılığını verir.' },
      { q: 'Online rezervasyon web sitesine eklenebilir mi?', a: 'Online rezervasyon destekleyen programlar müşterinin şube ve tarih seçerek talep oluşturmasını sağlar; bu sayfa web sitenize veya sosyal medya hesaplarınıza bağlanabilir.' },
      { q: 'Araç bakım tarihleri nasıl takip edilir?', a: 'Her aracın bakım, muayene ve sigorta tarihleri araç kartına girilir; program yaklaşan tarihleri takvimde ve listelerde gösterir.' },
    ],
  },

  'proforma-fatura-nedir': {
    intro: 'Proforma fatura, satış gerçekleşmeden önce alıcıya gönderilen ve satışın koşullarını gösteren bir ön belgedir. Adında “fatura” geçse de resmi bir fatura değildir. Bu yazıda proforma faturanın ne işe yaradığını, normal faturadan farkını ve içinde hangi bilgilerin bulunması gerektiğini sade bir dille anlatıyoruz.',
    sections: [
      {
        id: 'tanim',
        title: 'Proforma fatura nedir?',
        blocks: [
          'Proforma fatura; satılacak mal veya hizmetin cinsini, miktarını, fiyatını, ödeme ve teslim koşullarını önceden gösteren bir teklif belgesidir. Alıcı bu belgeye bakarak siparişi onaylar, ön ödeme yapar ya da kendi iç onay süreçlerini işletir.',
        ],
      },
      {
        id: 'fark',
        title: 'Proforma fatura ile fatura arasındaki fark',
        blocks: [
          ['**Hukuki niteliği:** Fatura, Vergi Usul Kanunu’na göre satışı belgeleyen resmi bir belgedir. Proforma ise bir teklif ve bilgilendirme belgesidir.', '**Muhasebe kaydı:** Proforma faturalar muhasebe kayıtlarına gelir olarak işlenmez ve KDV doğurmaz.', '**Zamanlama:** Proforma satıştan önce, fatura satış ya da teslimle birlikte düzenlenir.', '**Bağlayıcılık:** Proforma tarafların anlaştığı koşulları gösterir, ancak satış gerçekleştiğinde mutlaka resmi fatura (e-fatura veya e-arşiv fatura) düzenlenmelidir.'],
        ],
      },
      {
        id: 'kullanim',
        title: 'Proforma fatura ne zaman kullanılır?',
        blocks: [
          ['Müşteriye resmi bir fiyat teklifi sunarken', 'Ön ödeme ya da kapora talep ederken', 'İhracatta alıcının ithalat izni, akreditif veya banka işlemleri için', 'Kurumsal müşterilerin satın alma onay süreçlerinde', 'Gümrükte numune veya ücretsiz gönderilerde değer beyanı için'],
        ],
      },
      {
        id: 'icerik',
        title: 'Proforma faturada bulunması gereken bilgiler',
        blocks: [
          ['Belgenin üzerinde açıkça “Proforma Fatura” ibaresi', 'Satıcı ve alıcının unvanı, adresi ve vergi bilgileri', 'Belge numarası ve düzenleme tarihi', 'Mal veya hizmetin açıklaması, miktarı ve birim fiyatı', 'Para birimi, vergiler ve toplam tutar', 'Ödeme şekli, teslim şekli ve süresi', 'Teklifin geçerlilik süresi'],
          'İhracat işlemlerinde teslim şeklini (Incoterms) ve banka bilgilerini eklemek, alıcının işlemlerini hızlandırır.',
        ],
      },
      {
        id: 'hazirlama',
        title: 'Proforma fatura nasıl hazırlanır?',
        blocks: [
          'Word veya Excel şablonları iş görür ama numaralandırma, müşteri bilgileri ve toplamlar elle girildiği için hata riski yüksektir. Online bir fatura programı müşteri ve ürün bilgilerini hatırlar, toplamları otomatik hesaplar ve belgeyi PDF olarak hazırlar.',
          '[OdivonFaturaPro](/urunler/odivon-fatura-pro) ile ülkenizi seçip fatura ve proformaları hazırlayabilir, PDF olarak indirebilir; müşteri, gider ve raporlarınızı aynı çalışma alanında takip edebilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'Proforma fatura yerine geçer mi?', a: 'Hayır. Proforma fatura bir teklif ve ön bilgilendirme belgesidir; satış gerçekleştiğinde mevzuata uygun resmi fatura düzenlenmesi gerekir.' },
      { q: 'Proforma faturada KDV gösterilir mi?', a: 'Alıcının ödeyeceği toplam tutarı doğru görmesi için vergiler proformada bilgi amaçlı gösterilebilir; ancak proforma KDV doğurmaz ve beyan edilmez.' },
      { q: 'Proforma fatura e-fatura olarak gönderilir mi?', a: 'Hayır. Proforma, e-fatura sistemi üzerinden düzenlenen resmi bir belge değildir; genellikle PDF olarak e-posta ile gönderilir.' },
    ],
  },

  'yangin-sondurucu-bakim-takibi': {
    intro: 'Yangın söndürücüler, ihtiyaç duyulduğu ana kadar unutulan ekipmanlardır. Bakımı aksamış bir tüp kritik anda çalışmayabilir. Bu yüzden hem işletmeler hem de bakım hizmeti veren servis firmaları için periyodik bakımın düzenli ve kanıtlanabilir şekilde takip edilmesi önemlidir.',
    sections: [
      {
        id: 'periyot',
        title: 'Yangın söndürücü bakımı ne sıklıkla yapılır?',
        blocks: [
          'Türkiye’de taşınabilir yangın söndürücülerin bakımı ve kontrolü TS ISO 11602-2 standardı esas alınarak yapılır. Genel uygulama şöyledir:',
          ['**Düzenli gözle kontrol:** Tüpün yerinde, erişilebilir ve basınç göstergesinin yeşil bölgede olduğunun kullanıcı tarafından kontrol edilmesi', '**Periyodik bakım:** En az yılda bir kez, yetkili servis tarafından yapılan bakım', '**Dolum ve basınç testi:** Söndürücünün türüne ve kullanım durumuna göre standartta belirtilen aralıklarla'],
          'Mevzuat ve standartlar güncellenebildiği için, tesisinize özgü yükümlülükleri yetkili servisinizle ve güncel yönetmelikle teyit etmenizi öneririz.',
        ],
      },
      {
        id: 'etiket',
        title: 'Bakım etiketi neden önemli?',
        blocks: [
          'Her söndürücünün üzerindeki bakım etiketi; son bakım tarihini, bir sonraki bakım tarihini ve bakımı yapan firmayı gösterir. Denetimlerde ilk bakılan yer bu etikettir. Ancak kâğıt etiket yıpranabilir, kaybolabilir ve geçmiş bakımların kaydını tutmaz.',
        ],
      },
      {
        id: 'servis-firmalari',
        title: 'Servis firmaları yüzlerce tüpü nasıl takip eder?',
        blocks: [
          'Birden çok müşteri tesisine bakım veren bir firma için asıl zorluk, hangi tüpün hangi müşteride, hangi tarihte bakıma gireceğini kaçırmamaktır. Excel listeleri ve kâğıt formlar şu sorunlara yol açar:',
          ['Bakım tarihi yaklaşan tüplerin gözden kaçması', 'Sahada yapılan işin fotoğraf ve imza kanıtının dağınık kalması', 'Müşteriye sunulacak raporun elle hazırlanması', 'Ekiplerin günlük rotasının verimsiz planlanması'],
        ],
      },
      {
        id: 'qr',
        title: 'QR kodlu dijital bakım takibi',
        blocks: [
          'Her söndürücüye, dolaba ve alarm ekipmanına QR kod verildiğinde, saha teknisyeni kodu okuttuğu anda ekipmanın geçmişini görür, yeni bakımı fotoğraf, ölçüm ve imzayla kaydeder. Müşteri raporu ve sertifika otomatik oluşur.',
          '[OdivonFireSafe](/urunler/odivon-fire-safe) QR kimlikli varlık envanteri, bakım ve ekip planlama, müşteri raporu ve sertifika üretimini tek akışta toplar. Servis firmaları için canlı demoyu ürün sayfasından açabilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'Yangın tüpü bakımını kim yapabilir?', a: 'Periyodik bakım, ilgili standarda göre hizmet veren yetkili servis firmaları tarafından yapılmalıdır. Kullanıcı ise düzenli gözle kontrolden sorumludur.' },
      { q: 'Bakım tarihi geçmiş tüp kullanılabilir mi?', a: 'Bakım tarihi geçmiş bir tüpün kritik anda düzgün çalışacağı garanti edilemez. En kısa sürede yetkili servise bakım yaptırılmalıdır.' },
      { q: 'QR kodlu takip ne avantaj sağlar?', a: 'Her ekipmanın bakım geçmişi, fotoğraf ve imza kanıtıyla birlikte dijital olarak saklanır; bakım tarihi yaklaşan ekipmanlar otomatik listelenir ve müşteri raporu anında hazırlanır.' },
    ],
  },
};
