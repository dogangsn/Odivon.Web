// Article bodies for the blog, keyed by slug (see lib/blog-posts.ts).
// Paragraph strings may use [link text](/path) and **bold**. A string array is
// a bulleted list. Keep claims factual: no invented statistics, customers or
// prices.

export type BlogBlock = string | string[];
export type BlogSection = { id: string; title: string; blocks: BlogBlock[] };
export type BlogFaq = { q: string; a: string };
export type BlogBody = { intro: string; sections: BlogSection[]; faq: BlogFaq[] };

export const blogContent: Record<string, BlogBody> = {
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
