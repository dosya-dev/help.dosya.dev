---
{
  "articleId": "hc-zapier-connect",
  "locale": "tr",
  "revision": 3,
  "title": "Zapier bağlantısı ve ilk dosya otomasyonu",
  "summary": "Uyumlu API anahtarı oluşturup dosya.dev entegrasyonunu Zapier içinde ekleyin. Yüklenen örnek için paylaşım bağlantısı oluşturan New File otomasyonunu kurun.",
  "category": "integrations",
  "articleSlug": "zapier",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel dosya.dev Zapier kurulum sayfası, kimlik doğrulama gereksinimleri, New File tetikleyicisi ve Create Share Link kaynağı 2026-10-10 tarihinde incelendi. Yerel kurulum ve API anahtarı formu geçici hesapla görüntülendi. Gerçek SDK bağlantısı, New File örnek araması ve Create Share Link yalıtılmış yerel API ile doğrulandı. Yeni sürüm olayları dışlandı. Zapier düzenleyici talimatları güncel resmî yardımla karşılaştırıldı. Canlı Zapier düzenleyicisi, sağlayıcı dönüş teslimatı ve yayımlanmış Zap çalışması doğrulanmadı. Kılavuz, kullanıcının yapacağı tamamlama kontrollerini açıklar. Görseller ve yinelenen metin mevcut görev talimatları ve ekran görüntüsü konusuyla karşılaştırıldı. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görsel dosyaları değiştirilmedi.",
  "related": [
    "hc-api-key",
    "hc-upload-files",
    "hc-create-link",
    "hc-revoke-link"
  ],
  "keywords": [
    "Zapier entegrasyonu",
    "Zap otomasyonu",
    "otomasyon",
    "API anahtarı",
    "Tam erişim",
    "New File tetikleyicisi",
    "Create Share Link işlemi",
    "tetikleyici",
    "çalışma alanı",
    "davet etme"
  ],
  "sourceRevision": 2,
  "sourceHash": "a44222f24ceb4310283d9d58bf7fe4cb13f377aa0f7c5b1950a92d80369803df"
}
---
**REST API** kullanımına izin veren **Tam erişim** API anahtarı oluşturun. **Entegrasyonlar → Zapier** sayfasındaki davetle dosya.dev entegrasyonunu ekleyip Zapier içinde anahtarla bağlanın. İlk otomasyonda tetikleyici olarak **New File**, işlem olarak **Create Share Link** kullanın. Zap’i yayımlamadan önce geçici bir dosyayla deneyin.

## Başlamadan önce

- dosya.dev hesabınız, Zapier hesabınız ve otomasyona izinli olduğunuz normal bir çalışma alanınız olmalıdır.
- Yeni dosya adıyla geçici örnek seçin. Bu örnek için herkese açık paylaşım bağlantısı oluşturulur. Paylaşmak istediğiniz içeriği kullanıp geçerlilik süresini inceleyin.
- Seçili iş akışı için Zapier planınızı ve hesap ilkelerini kontrol edin. Ek adımlar, başka uygulamalar ve kuruluş kontrollerinin ayrı koşulları olabilir.
- Zapier için özel API anahtarını saklayacağınız özel alanı hazırlayın. Tam değerini ekran görüntülerine veya destek mesajlarına koymayın.

## Adımlar: uyumlu API anahtarı oluşturun

1. **Profil → API anahtarları bölümünü açın.** **Yeni API anahtarı** seçeneğini seçip Zapier dosya otomasyonu gibi amacını belirten bir ad verin.
2. **Tam erişim seçin.** Tetikleyicinin kullandığı olay aboneliğini oluşturmak için bu izin gerekir. Salt okunur veya Yalnızca yükleme anahtarı bu bağlantıda reddedilir.
3. **Kısıtlamalar ve geçerlilik süresi bölümünü inceleyin.** Protokoller altında **REST API** izni verin. Bu entegrasyona özel anahtar için **Yalnızca seçtiklerim** seçeneğini seçip REST API belirtebilirsiniz.
4. **Uygunsa çalışma alanını sınırlayın.** Otomasyonun kullanacağı alanı seçin. Klasör kısıtlaması koymayın. Klasörle sınırlı anahtarlar WebDAV veya S3 ile çalışır, burada kullanılan REST API ile çalışmaz.
5. **Geçerlilik ve erişim koşullarını bilinçli seçin.** Süresi dolan veya yanlış adres ya da takvimle sınırlı anahtar otomasyonu keser. Süre dolmadan anahtarı değiştirmeyi planlayın.
6. **Anahtarı oluşturup saklayın.** Özeti inceleyip **Anahtar oluştur** seçeneğini seçin. Tam anahtarı bir kez kopyalayıp sonucu kapatmadan önce özel olarak saklayın. Listedeki kısmi kimlik Zapier kimlik doğrulamasında kullanılamaz.

<figure class="help-screenshot">
  <a href="/screenshots/zapier-key-permission-2026-10-10.webp">
    <img src="/screenshots/zapier-key-permission-2026-10-10.webp" alt="Örnek Zapier otomasyonu için Hangi işlemleri yapabilir? altında Tam erişim seçili Yeni API anahtarı formu." width="512" height="626" loading="lazy" decoding="async" />
  </a>
  <figcaption>Zapier olay aboneliği için <strong>Tam erişim</strong> seçin. Ekran görüntüsü oluşturma öncesi formu gösterir. Gizli API anahtarı içermez. <a href="/screenshots/zapier-key-permission-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/zapier-key-restrictions-2026-10-10.webp">
    <img src="/screenshots/zapier-key-restrictions-2026-10-10.webp" alt="REST API seçili ve erişim alanı Help guide samples çalışma alanı olan Zapier API anahtarı kısıtlamaları." width="512" height="678" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>REST API</strong> izni verip hedef <strong>çalışma alanını</strong> seçin. Bu entegrasyonda klasör kısıtlaması koymayın. <a href="/screenshots/zapier-key-restrictions-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: dosya.dev entegrasyonunu ekleyip Zapier bağlantısını kurun

1. **dosya.dev kurulum sayfasını açın.** Web uygulamasında **Entegrasyonlar → Zapier** seçeneğini seçin veya oturum açtıktan sonra [Zapier kurulumunu](https://app.dosya.dev/integrations/zapier) açın.
2. **Zapier davetini aç seçeneğini kullanın.** Daveti izleyerek entegrasyonu Zapier hesabınıza ekleyin. Eski kopyalanmış davet yerine bu sayfadaki bağlantıyı kullanın. Güncel kurulum davetle yapılır. Zapier kuruluşunuz özel uygulamalar için yönetici onayı isteyebilir.
3. **Zap oluşturun.** Zapier iş akışı oluşturma eyleminde tetikleyici uygulaması olarak Dosya seçin. Dosya yoksa daveti aynı Zapier hesabıyla kabul ettiğinizi doğrulayın.
4. **New File seçin.** Bu tetikleyici alana yeni eklenen dosyayı izler.
5. **dosya.dev hesabını bağlayın.** Zapier **dosya API key** istediğinde tam anahtarı özel olarak yapıştırın. Tetikleyiciyi ayarlamadan önce bağlantının başarılı olduğunu doğrulayın.

<figure class="help-screenshot">
  <a href="/screenshots/zapier-setup-2026-10-10.webp">
    <img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosya.dev Entegrasyonlar Zapier sayfasında API anahtarı açıklaması ve Zapier davetini aç düğmesi." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>API anahtarı açıklaması</strong> Profil sayfasına bağlanır. Entegrasyonu eklemek için turuncu <strong>Zapier davetini aç</strong> düğmesini kullanın. Ardından Zapier içinde anahtarla bağlanın. <a href="/screenshots/zapier-setup-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: New File tetikleyicisini deneyip paylaşım bağlantısı oluşturun

1. **Tetikleyicide Workspace seçin.** Yeni dosyanın geleceği alanı seçin. Tek alana sabitlenmiş anahtar aynı alanı kullanmalıdır.
2. **Örnek yükleyin.** dosya.dev içinde geçici dosyayı o alana yükleyin. Mevcut dosyayı değiştirmek yerine zapier-first-test.txt gibi yeni bir ad kullanın.
3. **Tetikleyiciyi deneyin.** Zapier **Test** sekmesinde **Test trigger** seçeneğini seçin. Dönen dosya kaydını inceleyip seçili kayıtla devam edin. Dosya adını, File ID değerini ve klasörü kontrol edin. Güncel düzenleyici kontrolleri için [tetikleyici kurulumuna](https://help.zapier.com/hc/en-us/articles/8496288188429-Set-up-your-Zap-trigger) bakın.
4. **İşlemi ekleyin.** Dosya uygulamasını ve **Create Share Link** işlemini seçin. Aynı hedef hesap veya anahtarla bağlanıp aynı alanı seçin.
5. **Yüklenen dosyayı eşleyin.** **Share a** değerini **File** yapın. **File** alanında dosya adı veya sabit örnek yerine tetikleyicinin **File ID** değerini kullanın. Dinamik eşleme sonraki çalışmalarda her yeni dosyayı hedefler.
6. **Bağlantı kontrollerini ayarlayın.** **Expires in days** için bu testte 7 gibi uygun değer girin. **Access code** isteğe bağlı alıcı korumasıdır, dosya.dev hesap parolanız değildir. Denemeden önce paylaşımın etkilerini kontrol edin.
7. **İşlemi deneyin.** Zapier işlem testi gerçek paylaşım bağlantısı oluşturur. Dönen **Share URL** değerini inceleyip alıcı olarak açın, doğru örneğe ait olduğunu kontrol edin. İstenmeyen deneme bağlantısını dosya.dev Paylaşıldı bölümünden kaldırın.
8. **Testler amacınıza uyuyorsa yayımlayın.** Önce alanı, eşlenen File ID değerini ve geçerlilik süresini inceleyin. Yayımladıktan sonra farklı adla ikinci dosya yükleyin. İşlem çıktısı dahil çalışmasını Zapier geçmişinde kontrol edin.

Tetikleyici testi örnek veri sağlar. İşlem testi gerçek sonucu oluşturabilir. Zapier bu ayrımı [Test Zap steps](https://help.zapier.com/hc/en-us/articles/18811411817741-Test-Zap-steps) sayfasında açıklar. Başarılı düzenleyici testi, yayımlama sonrası çalışmayı doğrulamaktan ayrıdır.

## Beklenen sonuç

Bağlantı testi özel anahtarı kabul eder. Tetikleyici testi doğru dosyanın üstverisini döndürür. İşlem testi o dosyanın bağlantısını verir. Yayımlamadan sonra yeni yükleme, doğru eşlenmiş dosya ve Share URL ile başarılı çalışma üretir.

Sonradan başka uygulama eklerseniz alanlarını doğru önceki adımdan eşleyin. Örneğin paylaşım URL’si isteyen adım, dosya adı yerine Create Share Link çıktısını kullanmalıdır. Harici hedefi kendi örnek verilerinizle ve alıcılarınızla deneyin.

## Sınırlar

New File, mevcut dosyanın yerine yeni sürüm yüklenmesini dışlar. Zap yayımlanınca eski dosyalar yeni olaya dönüşmez. Canlı çalışmayı kontrol etmek için yeni, geçici dosya yükleyin.

Tetikleyici bir klasör alanına değil, çalışma alanına özeldir. Tek klasör gerekiyorsa Zapier akışınızın desteklediği yerde **Folder ID** ile koşul ekleyin. Ek adımların plan koşullarını kontrol edin.

Olay abonelikleri için Tam erişim gerekir. Uygunsa erişimi belirli bir çalışma alanıyla sınırlayın ve yalnızca REST kullanımına izin veren bir anahtar kullanın. Vault ayrı bir akıştır. Bu örnek normal dosyalar ve paylaşım kullanır. Ekran görüntüleri canlı Zapier düzenleyicisini değil, dosya.dev kurulum kontrollerini gösterir. Bu kılavuzda yayımlanmış otomasyonun Zapier üzerinde çalışması denenmedi.

## Sorun giderme

**Zapier içinde Dosya bulunamıyor.** Entegrasyonlar → Zapier sayfasından güncel daveti yeniden açıp hedef hesapla kabul edin. Kuruluşun uygulama onay ilkesini kontrol edin.

**Anahtar reddediliyor.** Tam kopyalanmış değeri, Tam erişim iznini, REST API protokolünü, geçerliliği ve alan erişimini kontrol edin. Klasörle sınırlı anahtarı veya listedeki kısmi kimliği kullanmayın.

**Test trigger yararlı örnek döndürmüyor.** Seçili alana yeni dosya yükleyin. Bitmesini bekleyip testi yineleyin. Alan izinlerini kontrol edip örneğinize uyan dönen kaydı seçin.

**Tekrar yükleme Zap tetiklemedi.** New File, mevcut dosyanın yeni sürümlerini dışlar. Testte yeni dosya oluşturmak için farklı ad kullanın.

**Her çalışma aynı örneği paylaşıyor.** Sabit File değerini tetikleyicinin File ID değeriyle değiştirin. Geçmişte işlem girdisini kontrol edip başka yeni dosyayla deneyin.

**İşlem testi çalıştı ama yayımlama çalışmadı.** Zap açık mı, anahtar çalışıyor mu, yayımlamadan sonra gerçekten yeni dosya yüklendi mi kontrol edin. Eksik tetikleyiciyi başarısız işlemden ayırmak için çalışma geçmişini inceleyin. Anahtarlar ve özel paylaşım bağlantıları hariç ilgili hatayı [desteğe](https://dosya.dev/contact/) iletin.

## Sık sorulan sorular

### New File için salt okunur anahtar kullanabilir miyim?

Hayır. Olay aboneliğini oluşturmak için bağlantıda Tam erişim gerekir.

### Yayımlama, alandaki tüm mevcut dosyaları işler mi?

Hayır. Tetikleyici testleri mevcut dosyalardan örnek döndürebilir, ama canlı New File akışı yeni eklenen dosyalarla başlar.

### Otomasyonu nasıl durdururum?

Zap’i kapatın. Entegrasyonun erişim bilgisini kaldırmak istediğinizde özel API anahtarını geçersiz kılın. Artık çalışmaması gereken paylaşım bağlantılarını da geçersiz kılın.

## İlgili kılavuzlar

- [API anahtarı yönetimi](/developers/api-key)
- [Dosya ve klasör yükleme](/uploading/files-and-folders)
- [Paylaşım bağlantısı oluşturma](/sharing/create-link)
- [Paylaşım bağlantısını geçersiz kılın](/sharing/revoke-link)
