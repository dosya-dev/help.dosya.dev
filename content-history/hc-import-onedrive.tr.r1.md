---
{
  "articleId": "hc-import-onedrive",
  "locale": "tr",
  "revision": 1,
  "title": "OneDrive’dan dosya ve klasör içe aktarın",
  "summary": "Microsoft hesabını bağlayın. OneDrive dosya veya klasörlerini seçip kopyaları seçili dosya.dev çalışma alanında kontrol edin.",
  "category": "integrations",
  "articleSlug": "onedrive",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-11 tarihinde üretim ortamında mevcut bağlı kişisel Microsoft hesabıyla doğrulandı: köke göz atma, geçici liste hatasından sonra başarılı Yeniden dene, desteklenmeyen Personal Vault işlemi, tek dosya gönderme, seçili çalışma alanı köküne 29 KB PPTX aktarma ve İçe aktarma kaynaklı tamamlanmış Dosyalar satırı. Bağlantı onayı, iptal ve bağlantıyı kesme kaynak koddan incelendi. Sağlayıcının OAuth erişim izni ekranı ve iş/okul hesabı yeniden denenmedi. Üretim ekran görüntülerindeki hesap bilgileri ve kaynak adları gizlilik için değiştirildi. Görsel ve yinelenen metin, rehberin mevcut görev adımları ve ekran görüntüsünün konusuyla karşılaştırıldı. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görseller değişmedi.",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "OneDrive içe aktarma",
    "Microsoft hesabı",
    "içe aktarma",
    "veri taşıma",
    "Office belgeleri",
    "OneNote not defteri",
    "kişisel hesap",
    "iş hesabı",
    "okul hesabı",
    "çalışma alanı"
  ],
  "sourceRevision": 2,
  "sourceHash": "98385ace667d61eed11c7c0d3d64683ab22fe2d4fb61a4b82c8b6c603a353593"
}
---
Web uygulamasında **Entegrasyonlar → OneDrive** sayfasını açın. **OneDrive'ı bağla**, ardından **OneDrive'dan içe aktar** ile dosya veya klasör seçin. Bu kurulum sayfasından içe aktarılanlar, seçili çalışma alanının en üst düzeyine gider. Taşımayı bitmiş saymadan önce **Dosyalar** sayfasında tamamlanan kopyaları kontrol edin.

## Başlamadan önce

- [dosya.dev uygulamasında](https://app.dosya.dev) oturum açıp içe aktarılanları alacak çalışma alanını seçin.
- OneDrive öğelerini içeren Microsoft hesabınız hazır olsun. Bağlantı, kişisel ve iş/okul hesapları için tasarlanmıştır. Kuruluşun oturum veya uygulama ilkeleri tamamlanmasını etkileyebilir.
- Çalışma alanı rolünüzde yükleme izni gerekir. Boş depolama alanı ve çalışma alanının dosya türü/boyut ilkeleri de içe aktarmaya uygulanır.
- Hedefte adları henüz bulunmayan küçük bir klasör veya birkaç önemsiz dosyayla başlayın.
- Bu akış normal çalışma alanı dosyaları ekler. Vault’a içe aktarmaz ve dosya.dev API anahtarı gerektirmez.

## Adımlar: OneDrive’ı bağlayın

1. **Kurulum sayfasını açın.** Kenar çubuğunda **Entegrasyonlar**, ardından **OneDrive** seçeneğini seçin veya [OneDrive kurulumunu](https://app.dosya.dev/integrations/onedrive) açın.
2. **Çalışma alanını kontrol edin.** İçe aktarmadan önce seçili alanı doğrulayın. Kurulum sayfasında hedef klasör seçicisi yoktur.
3. **OneDrive’ı bağla seçeneğini seçin.** İstenen kişisel veya iş/okul hesabıyla Microsoft oturum ve bağlantı ekranlarını tamamlayın. Sağlayıcının isteğini inceleyin. Amacınıza uygunsa bağlantıyı tamamlayın.
4. **Dönüşte Bağlı hesaplar’ı kontrol edin.** Kurulum sayfasında hesabın e-postası ve Bağlanma zamanı görünmelidir. Başarılı bağlantı sizi buraya döndürür; kendiliğinden içe aktarma başlatmaz.
5. **Gerekirse başka hesap bağlayın.** **OneDrive'ı bağla** işlemini tekrarlayın. Her bağlı Microsoft hesabı ayrı listelenir.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-setup-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-setup-2026-10-11.webp" alt="dosya.dev’de OneDrive’ı bağla, Bağlı hesaplar ve OneDrive’dan içe aktar denetimlerini gösteren kurulum sayfası." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>OneDrive’ı bağla</strong> ile Microsoft hesabını bağlayın. Kopyalanacakları <strong>OneDrive’dan içe aktar</strong> ile seçin. Bu görüntü dosya.dev kurulum sayfasıdır. <a href="/screenshots/import-onedrive-setup-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: seçip içe aktarın

1. **Seçiciyi açın.** **OneDrive'dan içe aktar** seçeneğini seçin veya bağlı hesabın yanındaki **İçe aktar** ile o hesabı seçili açın.
2. **Sunuluyorsa kaynak hesabı seçin.** Birden fazla OneDrive hesabı bağlıysa seçici e-posta adreslerini gösterir. Hesabı değiştirmek geçerli seçimi temizler.
3. **Ana klasör’den başlayın.** Klasörü açmak için adını seçin. Üst klasöre dönmek için gezinti yolu düğmelerini, başka öğe sayfası varsa **Devamını yükle** işlemini kullanın.
4. **Onay kutularıyla dosya veya klasör seçin.** Klasörü işaretlemek, kendisi dâhil alt ağacının tamamını seçer. Başka klasörlere göz atarken seçimler korunur. **İçe aktarılamaz** yazan öğelerin kutuları kapalıdır.
5. **Alttaki hedefi kontrol edin.** Seçilen sayısını ve **İçe aktarma hedefi: çalışma alanı kökü** metnini gösterir. Bu, en son baktığınız dosya.dev klasörü değil, seçili çalışma alanının en üst düzeyidir.
6. **İçe aktar seçeneğini seçin.** İş başlayınca seçici kapanır. **İçe aktarma başladı**, kaynak hesabı belirtir. Bu adımdan önce seçicide **İptal** kullanmak, iş oluşturmadan seçimden vazgeçer.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-picker-selected-2026-10-11.webp" alt="Bir PowerPoint dosyası seçili ve hedefi çalışma alanı kökü olan OneDrive içe aktarma seçicisi." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Kopyalanacak öğeleri seçip çalışma alanı kökü hedefini kontrol edin. Ardından <strong>İçe aktar</strong> seçin. Kapalı satır, desteklenmeyen OneDrive öğesini gösterir. Üretim görüntüsünde kaynak adları değiştirildi. <a href="/screenshots/import-onedrive-picker-selected-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: sonucu doğrulayın

1. **İlerlemeyi kontrol edin.** Kurulum sayfası etkin OneDrive aktarımlarını, **Dosyalar** ise tüm sağlayıcıların etkin bulut aktarımlarını gösterir. Klasör ağacı hazırlanırken hazırlık sayıları artabilir. Aktarım ilerlemesi dosya sayılarını, baytları ve yeterli örnek oluşunca hızı ve tahmini kalan süreyi gösterebilir.
2. **Gerektiğinde dönün.** Başlayan bulut içe aktarma işi arka planda çalışır. Tarayıcı sekmesi kapandıktan sonra sürebilir. Güncel durum için OneDrive kurulum sayfasını veya Dosyalar’ı yeniden açın.
3. **Tamamlanma mesajını kontrol edin.** **İçe aktarma tamamlandı**, başarısız veya atlanan öğe sayılarını içerebilir. Her seçimin tamamlandığını varsaymadan önce bunları inceleyin.
4. **Hedef çalışma alanında Dosyalar’ı açın.** En üst düzeyi, seçilen klasörleri ve iç içe yapıyı kontrol edin. Birkaç kopyayı açıp sonucu kontrol edin. Seçtiyseniz Office dosyasını da açın.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-import-result-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-import-result-2026-10-11.webp" alt="Tamamlanan OneDrive PowerPoint test kopyasını, boyutunu ve İçe aktarma kaynağını gösteren dosya.dev Dosyalar sayfası." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Tamamlanan PowerPoint test kopyası, <strong>Dosyalar</strong> sayfasında boyutu ve <strong>İçe aktarma</strong> kaynağıyla görünür. Bu üretim görüntüsünde kaynak adı değiştirildi. <a href="/screenshots/import-onedrive-import-result-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Seçili dosyalar, çalışma alanının en üst düzeyinde görünür. Seçili klasörler de iç içe yapılarıyla orada görünür. Asıllar OneDrive’da kalır. İçe aktarılan kopyalar, sonraki OneDrive değişikliklerini otomatik izlemez.

Normal Word, Excel ve PowerPoint dosyaları mevcut biçimlerini korur. İçe aktarma, Microsoft paylaşım ayarlarını, sürüm geçmişini veya Microsoft iş birliği akışını yeniden oluşturmaz. Sonucu kontrol edene kadar asıl kopyalarınızı tutun.

## Sınırlamalar

Seçici, bağlı hesabın kendi OneDrive’ına göz atar. SharePoint sitesi, Teams kitaplığı veya ortak sürücü seçicisi sunmaz. Microsoft 365’in başka yerlerinde gösterilen her öğenin burada bulunacağını varsaymayın.

OneNote not defterleri ve diğer paket öğeleri desteklenmez. Tanınan indirilebilir dosya veya klasör türü olmayan öğeler de **İçe aktarılamaz** olarak işaretlenir. Seçilen klasörde desteklenmeyen öğe, klasör seçilebilse bile atlanabilir. Seçicinin aktaramadığı içerik için Microsoft sunuyorsa uygun dosyayı dışa aktarın veya indirip [dosya.dev’e yükleyin](/uploading/files-and-folders).

Klasörler, hedefte aynı adlı mevcut klasörü yeniden kullanır. Aynı hedefte aynı adlı iki kaynak klasör, tek klasörde birleşebilir. Hedefte aynı adlı dosya varsa dosya aktarımı başarısız olabilir. İçe aktarıcı üzerine yazma veya otomatik yeniden adlandırma sunmaz. Aynı seçimi tekrar göndermeden önce mevcut kopyaları kontrol edin.

Tek gönderimde en fazla **500 dosya veya klasör** seçebilirsiniz. Seçili klasör daha fazla öğe içerebilir. Sınır, her alt dosyayı değil seçilen başlangıç öğelerini sayar. Depolama alanı, çalışma alanı dosya ilkeleri, Microsoft kısıtlamaları ve geçici hız sınırlamaları yine tekil aktarımları engelleyebilir.

## İptal etme, yeniden deneme veya bağlantıyı kesme

İşi durdurmak için etkin içe aktarmanın ilerleme kartında **İptal** seçeneğini kullanın. Tamamlanan dosyalar ve oluşturulan klasörler dosya.dev’de kalır. İptal, bu kopyaları geri almaz.

Geçici hız sınırlamasında sistem bekleyip otomatik dener. Seçici, sınırlanan liste için yeniden deneme bildirimi; normal liste hatasında **Yeniden dene** gösterir. Aktarım öğeleri, normal geçici hataları en fazla üç kez otomatik dener. Bu arayüzde başarısız veya iptal edilmiş işin elle kullanılan **Devam et** ya da **Yeniden dene** düğmesi yoktur. Nedeni giderip tamamlanan dosyaları kontrol edin. Eksikler için yeni seçim başlatın.

Kayıtlı bağlantıyı kaldırmak için kurulum sayfasında hesabın yanındaki veya **Profil → Entegrasyonlar** bölümündeki **Bağlantıyı kes** işlemini kullanın. Önce etkin içe aktarmayı iptal edin. Bağlantıyı kesmek, bağlantıyı ve içe aktarma geçmişini kaldırır. Tamamlanan dosyalar kalır. Microsoft’un uygulama izinleri ayrı yönetilir. Bu düğmeyi, Microsoft izninin geçersiz kılındığının kanıtı saymayın.

## Sorun giderme

**Seçicide Henüz hesap bağlanmadı. yazıyor.** **Hesap bağla** seçeneğini seçip OneDrive bağlantısını tamamlayın. Tekrar denemeden önce Bağlı hesaplar’ı kontrol edin.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-connect-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-connect-2026-10-11.webp" alt="Henüz hesap bağlanmadı. mesajını ve Hesap bağla düğmesini gösteren OneDrive’dan içe aktar kutusu." width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Henüz hesap bağlanmadı.</strong>, seçim sunulmadan önce OneDrive bağlantısı gerektiğini belirtir. <strong>Hesap bağla</strong> kullanın. Görüntü, OneDrive oturum ekranını veya tamamlanmış aktarımı göstermez. <a href="/screenshots/import-onedrive-connect-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

**Microsoft oturumu veya bağlantısı reddediliyor.** İstenen hesabı seçtiğinizi kontrol edin. İş/okul kuruluşunun kendi uygulama ilkesi olabilir. Gösterilen Microsoft hatasını yöneticisine sorun. Süresi dolmuş oturum denemesinde **OneDrive'ı bağla** ile yeniden başlayın. Kalıcı ayar hatalarını, saat ve mesajla birlikte [özel desteğe](https://app.dosya.dev/support) iletin.

**Hesap yeniden bağlanmak istiyor.** Seçici sunuyorsa **Yeniden bağlan** seçeneğini kullanın. Bağlantısının süresi dolduğu için zaten başarısız olmuş iş, yeniden bağlanınca otomatik sürmez. Yeni seçimden önce tamamlanan dosyaları kontrol edin.

**İçe aktar kapalı veya başlayamıyor.** En az bir desteklenen öğe ve çalışma alanı seçin. Yükleme iznini ve hesabın hâlâ bağlı olduğunu kontrol edin. Başlatma hatası, seçiciyi açık tutup hata gösterir. Geçerli seçim korunur.

**OneNote not defteri veya ortak kitaplık yok.** Yukarıdaki sınırları kontrol edin. Üst klasörü tekrar tekrar seçmek, desteklenmeyen öğeyi aktarılabilir yapmaz. Normal dosya eksikse hesabı, kaynak klasörü ve Microsoft indirme kısıtlamalarını doğrulayın.

**Sonuç eksik.** Başarısız ve atlanan öğe sayılarını, depolama alanını ve çalışma alanı ilkelerini kontrol edin. Hedefte bulunan dosya adları ve erişilemeyen kaynak öğeler aktarımı engelleyebilir. Yeni işten önce mevcut dosyaları kontrol edin.

## Sık sorulan sorular

### Kişisel Microsoft hesabı kullanabilir miyim?

Bağlantı, kişisel ve iş/okul hesapları için tasarlanmıştır. OneDrive dosyalarını içeren hesapla bağlantıyı tamamlayın. Bağlı hesaplar altında e-postasını kontrol edin.

### Office dosyalarının dönüştürülmesi gerekir mi?

Normal Word, Excel ve PowerPoint dosyaları mevcut biçimleriyle içe aktarılır. OneNote not defterleri, ayrı ve desteklenmeyen paket türüdür.

### Sekmeyi kapatabilir veya iptal edilen işe devam edebilir miyim?

Başlayan içe aktarma, sekme kapandıktan sonra sürebilir. İptal farklıdır: işi durdurur. Devam et denetimi yoktur. Tamamlanan kopyaları kontrol edin. Uygunsa eksik öğeler için yeni seçim başlatın.

### Hedef klasör seçebilir veya Microsoft paylaşımını koruyabilir miyim?

Bu kurulum sayfası, seçili çalışma alanı köküne içe aktarır. Hedef klasör seçicisi sunmaz. Microsoft paylaşım ayarlarını yeniden oluşturmadan dosya kopyaları oluşturur. Tamamlanan kopyaları dosya.dev’de ayrıca düzenleyin veya paylaşın.

## İlgili rehberler

- [Dosya ve klasör yükleme](/uploading/files-and-folders): ayrı indirilen veya dışa aktarılan dosyalar için.
- [API anahtarlarını yönetme](/developers/api-key): ayrı protokol veya araç entegrasyonları için. Yerleşik OneDrive içe aktarıcısı anahtar gerektirmez.
