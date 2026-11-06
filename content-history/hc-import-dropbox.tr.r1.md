---
{
  "articleId": "hc-import-dropbox",
  "locale": "tr",
  "revision": 1,
  "title": "Dropbox’tan dosya ve klasör içe aktarın",
  "summary": "Dropbox hesabını bağlayın. Dosya veya klasör seçip içe aktarılan kopyaları seçili dosya.dev çalışma alanında kontrol edin.",
  "category": "integrations",
  "articleSlug": "dropbox",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-11 tarihinde üretim ortamında mevcut bir bağlı Dropbox hesabıyla doğrulandı: köke göz atma, tek dosya gönderme, seçili çalışma alanı köküne 9 KB SVG aktarma ve İçe aktarma kaynaklı tamamlanmış Dosyalar satırı. Bağlantı onayı, desteklenmeyen türler, kaynak tarihleri, iptal ve bağlantıyı kesme kaynak koddan incelendi. Sağlayıcının OAuth erişim izni ekranı ve ekip alanı davranışı yeniden denenmedi. Üretim ekran görüntülerindeki hesap bilgileri ve kaynak adları gizlilik için değiştirildi. Görsel ve yinelenen metin, rehberin mevcut görev adımları ve ekran görüntüsünün konusuyla karşılaştırıldı. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görseller değişmedi.",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "Dropbox içe aktarma",
    "içe aktarma",
    "veri taşıma",
    "Paper belgeleri",
    "klasör yapısı",
    "bağlı hesap",
    "çalışma alanı",
    "bağlantıyı kes"
  ],
  "sourceRevision": 2,
  "sourceHash": "5e902fe581aa1bdd3b4bfa48beb55a6da9fdea288ba551d917aa1aed8fdb5d76"
}
---
Web uygulamasında **Entegrasyonlar → Dropbox** sayfasını açın. **Dropbox'ı bağla**, ardından **Dropbox'tan içe aktar** ile dosya veya klasör seçin. Bu kurulum sayfasından içe aktarılanlar, seçili çalışma alanının en üst düzeyine gider. Taşımayı bitmiş saymadan önce **Dosyalar** sayfasında tamamlanan kopyaları kontrol edin.

## Başlamadan önce

- [dosya.dev uygulamasında](https://app.dosya.dev) oturum açıp içe aktarılanları alacak çalışma alanını seçin.
- Kopyalanacak dosyaları içeren Dropbox hesabınız hazır olsun.
- Çalışma alanı rolünüzde yükleme izni gerekir. Boş depolama alanı ve çalışma alanının dosya türü/boyut ilkeleri de içe aktarmaya uygulanır.
- Hedefte adları henüz bulunmayan küçük bir klasör veya birkaç önemsiz dosyayla başlayın.
- Bu akış normal çalışma alanı dosyaları ekler. Vault’a içe aktarmaz ve dosya.dev API anahtarı gerektirmez.

## Adımlar: Dropbox’ı bağlayın

1. **Kurulum sayfasını açın.** Kenar çubuğunda **Entegrasyonlar**, ardından **Dropbox** seçeneğini seçin veya [Dropbox kurulumunu](https://app.dosya.dev/integrations/dropbox) açın.
2. **Çalışma alanını kontrol edin.** İçe aktarmadan önce seçili alanı doğrulayın. Kurulum sayfasında hedef klasör seçicisi yoktur.
3. **Dropbox’ı bağla seçeneğini seçin.** İstenen hesapla Dropbox oturum ve bağlantı ekranlarını tamamlayın. Sağlayıcının isteğini inceleyin. Amacınıza uygunsa bağlantıyı tamamlayın.
4. **Dönüşte Bağlı hesaplar’ı kontrol edin.** Kurulum sayfasında hesabın e-postası ve Bağlanma zamanı görünmelidir. Başarılı bağlantı sizi buraya döndürür; kendiliğinden içe aktarma başlatmaz.
5. **Gerekirse başka hesap bağlayın.** **Dropbox'ı bağla** işlemini tekrarlayın. Her bağlı hesap ayrı görünür.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-setup-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-setup-2026-10-11.webp" alt="dosya.dev’de Dropbox’ı bağla, Bağlı hesaplar ve Dropbox’tan içe aktar denetimlerini gösteren Dropbox kurulum sayfası." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Dropbox’ı bağla</strong> ile hesap bağlayın. Kopyalanacakları <strong>Dropbox’tan içe aktar</strong> ile seçin. Bu görüntü dosya.dev kurulum sayfasıdır. <a href="/screenshots/import-dropbox-setup-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: seçip içe aktarın

1. **Seçiciyi açın.** **Dropbox'tan içe aktar** seçeneğini seçin veya bağlı hesabın yanındaki **İçe aktar** ile o hesabı seçili açın.
2. **Sunuluyorsa kaynak hesabı seçin.** Birden fazla Dropbox hesabı bağlıysa seçici e-posta adreslerini gösterir. Hesabı değiştirmek geçerli seçimi temizler.
3. **Ana klasör’den başlayın.** Klasörü açmak için adını seçin. Üst klasöre dönmek için gezinti yolu düğmelerini, başka öğe sayfası varsa **Devamını yükle** işlemini kullanın.
4. **Onay kutularıyla dosya veya klasör seçin.** Klasörü işaretlemek, kendisi dâhil alt ağacının tamamını seçer. Başka klasörlere göz atarken seçimler korunur. **İçe aktarılamaz** yazan öğelerin kutuları kapalıdır.
5. **Alttaki hedefi kontrol edin.** Seçilen sayısını ve **İçe aktarma hedefi: çalışma alanı kökü** metnini gösterir. Bu, en son baktığınız dosya.dev klasörü değil, seçili çalışma alanının en üst düzeyidir.
6. **İçe aktar seçeneğini seçin.** İş başlayınca seçici kapanır. **İçe aktarma başladı**, kaynak hesabı belirtir. Bu adımdan önce seçicide **İptal** kullanmak, iş oluşturmadan seçimden vazgeçer.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-picker-selected-2026-10-11.webp" alt="Bir SVG dosyası seçili ve hedefi çalışma alanı kökü olan Dropbox içe aktarma seçicisi." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Dosya veya klasör seçip çalışma alanı kökü hedefini doğrulayın. Ardından <strong>İçe aktar</strong> seçin. Bu üretim görüntüsünde kaynak adları değiştirildi. <a href="/screenshots/import-dropbox-picker-selected-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: sonucu doğrulayın

1. **İlerlemeyi kontrol edin.** Kurulum sayfası etkin Dropbox aktarımlarını, **Dosyalar** ise tüm sağlayıcıların etkin bulut aktarımlarını gösterir. Klasör ağacı hazırlanırken hazırlık sayıları artabilir. Aktarım ilerlemesi dosya sayılarını, baytları ve yeterli örnek oluşunca hızı ve tahmini kalan süreyi gösterebilir.
2. **Gerektiğinde dönün.** Başlayan bulut içe aktarma işi arka planda çalışır. Tarayıcı sekmesi kapandıktan sonra sürebilir. Güncel durum için Dropbox kurulum sayfasını veya Dosyalar’ı yeniden açın.
3. **Tamamlanma mesajını kontrol edin.** **İçe aktarma tamamlandı**, başarısız veya atlanan öğe sayılarını içerebilir. Her seçimin tamamlandığını varsaymadan önce bunları inceleyin.
4. **Hedef çalışma alanında Dosyalar’ı açın.** En üst düzeyi, seçilen klasörleri, iç içe yapıyı ve dosya adlarını kontrol edin. Daha büyük taşımaya geçmeden önce birkaç kopyayı açıp sonucu kontrol edin.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-import-result-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-import-result-2026-10-11.webp" alt="Tamamlanan Dropbox SVG test kopyasını, boyutunu ve İçe aktarma kaynağını gösteren dosya.dev Dosyalar sayfası." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Tamamlanan SVG test kopyası, <strong>Dosyalar</strong> sayfasında boyutu ve <strong>İçe aktarma</strong> kaynağıyla görünür. Bu üretim görüntüsünde kaynak adı değiştirildi. <a href="/screenshots/import-dropbox-import-result-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Seçili dosyalar, çalışma alanının en üst düzeyinde görünür. Seçili klasörler de iç içe yapılarıyla orada görünür. Asıllar Dropbox’ta kalır. İçe aktarılan kopyalar, sonraki Dropbox değişikliklerini otomatik izlemez.

İçe aktarma yeni dosyalar oluşturur. Dropbox paylaşım ayarlarını, sürüm geçmişini veya Dropbox iş birliği akışını yeniden oluşturmaz. Sonucu kontrol edene kadar asıl kopyalarınızı tutun.

## Sınırlamalar

Yalnızca indirilebilir Dropbox dosya ve klasörleri desteklenir. İndirilemez olarak bildirilen Paper ve diğer bulutta oluşturulmuş öğeler **İçe aktarılamaz** olarak işaretlenir. Seçilen klasör içindeki bu öğeler, üst klasör seçilebilse bile atlanabilir. Dropbox sunuyorsa uygun dosyayı dışa aktarın veya indirip [dosya.dev’e yükleyin](/uploading/files-and-folders).

Seçici, bağlı hesabın kökünü ve klasörlerini gösterir. Ayrı ekip alanı veya ad alanı seçicisi sunmaz. Gereken ekip klasörünün göründüğünü ve seçilebildiğini doğrulayın. Ekip hesabını bağlamanın Dropbox’taki tüm alanları kapsadığını varsaymayın.

Klasörler, hedefte aynı adlı mevcut klasörü yeniden kullanır. Aynı hedefte aynı adlı iki kaynak klasör, tek klasörde birleşebilir. Hedefte aynı adlı dosya varsa dosya aktarımı başarısız olabilir. İçe aktarıcı üzerine yazma veya otomatik yeniden adlandırma sunmaz. Aynı seçimi tekrar göndermeden önce mevcut kopyaları kontrol edin.

Seçilen klasörlerde bulunan dosyalar, varsa Dropbox’ın bildirdiği asıl değiştirme tarihini; yoksa sunucu değiştirme tarihini alır. Doğrudan seçilen dosyaların kaynak tarihleri seçiciden aktarılmaz. Dropbox bu akışta asıl oluşturma tarihi veya klasör tarihleri sağlamaz. Bu tarihler içe aktarma zamanını gösterebilir. Aynı tarihler, taşımanın başarısını tek başına kanıtlamaz.

Tek gönderimde en fazla **500 dosya veya klasör** seçebilirsiniz. Seçili klasör daha fazla öğe içerebilir. Sınır, her alt dosyayı değil seçilen başlangıç öğelerini sayar. Depolama alanı, çalışma alanı dosya ilkeleri, Dropbox kısıtlamaları ve geçici hız sınırlamaları yine tekil aktarımları engelleyebilir.

## İptal etme, yeniden deneme veya bağlantıyı kesme

İşi durdurmak için etkin içe aktarmanın ilerleme kartında **İptal** seçeneğini kullanın. Tamamlanan dosyalar ve oluşturulan klasörler dosya.dev’de kalır. İptal, bu kopyaları geri almaz.

Geçici hız sınırlamasında sistem bekleyip otomatik dener. Seçici, sınırlanan liste için yeniden deneme bildirimi; normal liste hatasında **Yeniden dene** gösterir. Aktarım öğeleri, normal geçici hataları en fazla üç kez otomatik dener. Bu arayüzde başarısız veya iptal edilmiş işin elle kullanılan **Devam et** ya da **Yeniden dene** düğmesi yoktur. Nedeni giderip tamamlanan dosyaları kontrol edin. Eksikler için yeni seçim başlatın.

Kayıtlı bağlantıyı kaldırmak için kurulum sayfasında hesabın yanındaki veya **Profil → Entegrasyonlar** bölümündeki **Bağlantıyı kes** işlemini kullanın. Önce etkin içe aktarmayı iptal edin. Bağlantıyı kesmek, bağlantıyı ve içe aktarma geçmişini kaldırır. Tamamlanan dosyalar kalır. Dropbox’ın uygulama izinleri ayrı yönetilir. Bu düğmeyi, Dropbox izninin geçersiz kılındığının kanıtı saymayın.

## Sorun giderme

**Seçicide Henüz hesap bağlanmadı. yazıyor.** **Hesap bağla** seçeneğini seçip Dropbox bağlantısını tamamlayın. Tekrar denemeden önce Bağlı hesaplar’ı kontrol edin.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-connect-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-connect-2026-10-11.webp" alt="Henüz hesap bağlanmadı. mesajını ve Hesap bağla düğmesini gösteren Dropbox’tan içe aktar kutusu." width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Henüz hesap bağlanmadı.</strong>, seçim sunulmadan önce Dropbox bağlantısı gerektiğini belirtir. <strong>Hesap bağla</strong> kullanın. Görüntü, Dropbox oturum ekranını veya tamamlanmış aktarımı göstermez. <a href="/screenshots/import-dropbox-connect-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

**Bağlantı hata veriyor.** İstenen Dropbox hesabını kullandığınızı kontrol edin. Oturum açma denemesinin süresi dolduysa **Dropbox'ı bağla** ile yeniden başlayın. Bağlantıyı reddettiyseniz yalnızca tamamlamak istediğinizde tekrar deneyin. Yinelenen sağlayıcı veya kaydetme hatasında mesajı ve saati [özel desteğe](https://app.dosya.dev/support) gönderin.

**Hesap yeniden bağlanmak istiyor.** Seçici sunuyorsa **Yeniden bağlan** seçeneğini kullanın. Bağlantısının süresi dolduğu için zaten başarısız olmuş iş, yeniden bağlanınca otomatik sürmez. Yeni seçimden önce tamamlanan dosyaları kontrol edin.

**İçe aktar kapalı veya başlayamıyor.** En az bir desteklenen öğe ve çalışma alanı seçin. Yükleme iznini ve hesabın hâlâ bağlı olduğunu kontrol edin. Başlatma hatası, seçiciyi açık tutup hata gösterir. Geçerli seçim korunur.

**Paper veya ekip klasörü yok.** Yukarıdaki sınırları kontrol edin. Üst klasörü tekrar tekrar seçmek, indirilemeyen öğeyi içe aktarılabilir yapmaz. Dropbox kaynak hesabını ve seçicide gerçekten görünen klasörleri doğrulayın.

**Sonuç eksik.** Başarısız ve atlanan öğe sayılarını, depolama alanını ve çalışma alanı ilkelerini kontrol edin. İş sırasında taşınan veya silinen kaynak öğe ya da hedefte zaten bulunan dosya adı hataya yol açabilir. Yeni işten önce içe aktarılan dosyaları kontrol edin.

## Sık sorulan sorular

### Bu, sürekli Dropbox senkronizasyonu mu?

Hayır. Seçilen öğelerin kopyalarını oluşturur. Sonraki Dropbox değişiklikleri, bu kopyaları otomatik güncellemez.

### Dropbox Paper içe aktarabilir miyim?

Dropbox’ın indirilemez bildirdiği Paper ve diğer öğeler desteklenmez. Dropbox dışa aktarmayı sunuyorsa öğeyi uygun dosya olarak dışa aktarıp ayrı yükleyin.

### Hedef klasör seçebilir veya sekmeyi kapatabilir miyim?

Bu kurulum sayfası, seçili çalışma alanı köküne içe aktarır. Hedef klasör seçicisi yoktur. **İçe aktarma başladı** sonrasında iş, sekme kapansa da sürebilir. Sonucu kontrol etmek için kurulum sayfasına veya Dosyalar’a dönün.

### Bağlantıyı kesmek kopyalarımı siler mi?

Hayır. Tamamlanan kopyalar dosya.dev’de kalır. Önce etkin içe aktarmayı iptal edin. Sonra Bağlantıyı kes ile kayıtlı hesap bağlantısını ve içe aktarma geçmişini kaldırın.

## İlgili rehberler

- [Dosya ve klasör yükleme](/uploading/files-and-folders): ayrı indirilen veya dışa aktarılan dosyalar için.
- [API anahtarlarını yönetme](/developers/api-key): ayrı protokol veya araç entegrasyonları için. Yerleşik Dropbox içe aktarıcısı anahtar gerektirmez.
