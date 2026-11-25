---
{
  "articleId": "hc-link-expiry",
  "locale": "tr",
  "revision": 3,
  "title": "Bağlantı süresini ayarlayıp gerçek son tarihi kontrol edin",
  "summary": "Hazır veya özel süre seçin. Çalışma alanı ve plan sınırlarını inceleyip oluşturulan paylaşım bağlantısının ne zaman kapanacağını doğrulayın.",
  "category": "sharing",
  "articleSlug": "link-expiry",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel İngilizce Paylaş kutusu, herkese açık süresi dolan bağlantı sayfası, Paylaşıldı ve analiz görünümleri, web/API kaynakları ve odaklı süre testleri 2026-10-12 tarihinde doğrulandı. Ekran görüntüleri yalıtılmış yerel güncel API örnekleri ve kurmaca dosya kullanır. Hazır, özel ve Hiçbir zaman girdileri; bir dakikalık alt sınır; on yıllık doğrulama üst sınırı; çalışma alanı varsayılan/üst süre davranışı; ücretsiz planda yedi güne kısaltma; alıcıya 410 süre dolma yanıtı ve asıl çalışma alanı dosyasının korunması doğrulandı. İncelemede üretim bağlantısının süresinin dolması beklenmedi.",
  "related": [
    "hc-create-link",
    "hc-named-recipients",
    "hc-link-activity",
    "hc-revoke-link"
  ],
  "keywords": [
    "paylaşım bağlantısı geçerlilik süresi",
    "özel geçerlilik süresi",
    "bağlantının süresi doldu",
    "gerçek sona erme tarihi",
    "ücretsiz plan paylaşım sınırı",
    "çalışma alanı süre sınırı",
    "süresiz bağlantı"
  ],
  "sourceRevision": 1,
  "sourceHash": "dafc7f986fb155c857e7bb725bc2a674d3172dc0f02ec7d25a88ff941f053712"
}
---
Paylaşım bağlantısını oluştururken **Bağlantı süresi** değerini seçin. Oluşan bağlantıyı **Paylaşıldı** sayfasında doğrulayın. Seçilen değer, istediğiniz süredir. Çalışma alanı üst sınırı veya ücretsiz planın yedi günlük sınırı bu süreyi kısaltabilir. Oluşturma sonrası gösterilen tarihe güvenin.

Süre dolması o URL’den yeni erişimi durdurur. Çalışma alanındaki asıl dosyayı silmez. Daha önce indirilmiş kopyayı kaldıramaz.

## Başlamadan önce

- Dosyanın yüklenmesini tamamlayıp paylaşım bağlantısı oluşturma izninizi doğrulayın.
- Alıcıların yeni erişiminin ne zaman sona ereceğini belirleyin. Saat dilimleri ve çalışma saatleri için yeterli süre bırakın.
- Testte yeni alıcı tarayıcısı kullanın. İndirilen içeriği gösteren tarayıcı, sonraki isteğin çalışacağını kanıtlamaz.
- Bağlantılar beklenenden erken sona eriyorsa çalışma alanı ilkesini sahibiyle inceleyin.

## Adımlar: süre seçin

1. **Dosyalar** sayfasında öğeyi bulup **Paylaş** seçeneğini seçin.
2. Normal URL için **Bağlantıyla**, belirtilen alıcılara gönderim için **E-postayla** seçeneğini seçin. İkisi de aynı **Bağlantı süresi** denetimini kullanır.
3. **1 saat**, **24 saat**, **7 gün**, **30 gün**, **90 gün**, **Özel tarih…** veya **Hiçbir zaman** seçeneklerinden birini seçin.
4. **Özel tarih…** için en az bir dakika ilerideki yerel tarih ve saati girin. Uygulama bunu bağlantıya kaydedilen kesin zaman damgasına çevirir.
5. Parola, salt görüntüleme veya indirme sınırını ayrıca inceleyin. Sonra bağlantıyı oluşturun veya gönderin.

<figure class="help-screenshot">
  <a href="/screenshots/share-custom-expiry-2026-10-12.webp"><img src="/screenshots/share-custom-expiry-2026-10-12.webp" alt="Kurmaca Launch review PDF için dosya.dev Paylaş kutusu: Bağlantıyla, Bağlantı süresi altında Özel tarih seçili ve tarih-saat alanı görünür." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Hazır süre uygun değilse Özel tarih seçin. Değer, tarayıcınızın yerel tarih ve saatini kullanır. Alıcı erişimi, kayıtlı kesin zamana göre denetlenir. <a href="/screenshots/share-custom-expiry-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Gerçek son tarihi kontrol edin

1. Bağlantı oluşturulunca **Paylaşıldı** sayfasını açın.
2. Öğeyi bulup **Geçerlilik süresi** ve **Durum** değerlerini okuyun. Yaklaşan son tarih **Süresi dolmak üzere** olarak görünür.
3. Ayrıntılarını açmak için bağlantıyı seçin. **Bağlantı denetimleri**, kalan süreyi veya **Hiçbir zaman** değerini gösterir.
4. Tarih istediğinizden erkense gösterilen sonucu esas alın. Alıcılara daha uzun süre vaat etmeyin.
5. Son URL’yi ancak bu değeri inceledikten sonra kopyalayıp test edin.

Uygulama, özel süreleri oluşturma anından itibaren en fazla on yıl olarak doğrular. Çalışma alanı daha kısa üst sınır koyabilir. Ücretsiz planda yeni bağlantı, **30 gün**, **90 gün** veya **Hiçbir zaman** seçseniz bile en fazla yedi gün geçerlidir. Daha dar sınır uygulanır.

## Süre sınırları ve sınır anındaki davranış

API kayıtlı son zaman damgasını güncel saatle karşılaştırır. Bu zaman geçince o paylaşım URL’sine gelen istekler süre dolma yanıtı alır. Herkese açık sayfada **Link expired** görünür. Dosyayı zaten kaydetmemiş alıcı, o bağlantıyla yeni görüntüleme veya indirme başlatamaz.

<figure class="help-screenshot">
  <a href="/screenshots/share-link-expired-2026-10-12.webp"><img src="/screenshots/share-link-expired-2026-10-12.webp" alt="Link expired yazan ve bağlantının artık kullanılamadığını açıklayan dosya.dev herkese açık paylaşım sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Süresi dolan URL paylaşılan öğeyi sunmayı durdurur. Çalışma alanındaki asıl dosya değişmez. <a href="/screenshots/share-link-expired-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

Değer kesin zaman damgası olduğundan farklı saat dilimlerindeki iki kişi aynı anı farklı saatlerle görebilir. Son tarihi alıcının konumunu düşünerek seçin.

## Beklenen sonuç

Bağlantı diğer tüm erişim ayarlarına bağlı olarak kayıtlı son ana kadar çalışır. Sonrasında alıcı **Link expired** görür. Sahip, **Paylaşıldı** içinde süresi dolmuş bağlantıyı görür. Dosya, sürümleri, yorumları ve diğer paylaşım bağlantıları çalışma alanında kalır.

## Sorun giderme

**Son tarih seçtiğimden erken.** Oluşan bağlantıyı Paylaşıldı sayfasında kontrol edin. Çalışma alanı veya ücretsiz planın yedi günlük sınırı, **Hiçbir zaman** dâhil daha uzun süre isteğini sessizce kısaltabilir.

**Özel tarih reddediliyor.** En az bir dakika ileride geçerli yerel tarih seçin. Güncel API, oluşturma anından 3.650 günden daha ilerideki tarihleri reddeder.

**Alıcı, bağlantının erken sona erdiğini söylüyor.** Kayıtlı gerçek son tarihi, alıcının saat dilimini ve kullandığı tam URL’yi karşılaştırın. Aynı dosyanın eski bağlantısını açmadığını doğrulayın.

**Sayfa süresi doldu yerine geçersiz kılındı diyor.** Yetkili biri bağlantıyı elle sonlandırmıştır. Geçersiz kılma ayrı bir son durumdur. Planlanan süreden önce olabilir.

**Alıcıda hâlâ kopya var.** Süre dolması, dosya.dev’in dosyaya bundan sonra erişim sağlayıp sağlamayacağını belirler. İndirilen baytları veya bağlantı etkinken alınmış ekran görüntüsünü geri çekemez.

## Sık sorulan sorular

### Son tarih neden seçtiğimden erken?

Çalışma alanı üst sınırı veya ücretsiz planın yedi günlük üst sınırı isteği kısaltmıştır. Gerçek sonucu **Paylaşıldı** sayfasında kontrol edin.

### Süresi dolan bağlantı asıl dosyayı siler mi?

Hayır. Yalnızca o URL kapanır. Çalışma alanı dosyası ve diğer bağlantılar, ayrıca değiştirilene veya silinene kadar kalır.

### Hiçbir zaman ne demek?

Planlanmış son tarih olmamasını ister. Çalışma alanı veya ücretsiz plan ilkesi yine bir son tarih belirleyebilir. Sahip, bağlantıyı istediği zaman geçersiz kılabilir.

## İlgili rehberler

- [Paylaşım bağlantısı oluşturma](/sharing/create-link)
- [Belirtilen e-posta alıcılarıyla paylaşma](/sharing/named-recipients)
- [Bağlantı erişim ve indirme etkinliğini okuma](/sharing/link-activity)
- [Paylaşım bağlantısını geçersiz kılın](/sharing/revoke-link)
