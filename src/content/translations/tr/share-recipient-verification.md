---
{
  "articleId": "hc-share-recipient-verification",
  "locale": "tr",
  "revision": 1,
  "title": "Alıcı doğrulama kodunu kullanın",
  "summary": "Özel paylaşımın altı haneli e-posta kodunu kullanın. E-postada 10 dakika yazdığını, sunucunun ise kodu 15 dakika kabul ettiğini dikkate alın.",
  "category": "sharing",
  "articleSlug": "share-recipient-verification",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/app/s/[token].tsx, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/email.ts, apps/api/src/lib/auth.ts, apps/api/src/pages/api/share/[token]/request-code.ts ve apps/api/src/pages/api/share/[token]/verify-code.ts üzerinden yerel kaynak doğrulaması yapıldı. Üretim durumu: kod istenmedi.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "paylaşım alıcısı doğrulama",
    "dosya paylaşımı erişim kodu",
    "özel paylaşım kodu",
    "güvenli dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "3713bf8eacac70188d6c0619652d3379e485f96ea9a26dc0f8bfca0149916204"
}
---
Özel dosya.dev paylaşımı, ziyaretçi bağlantıya davet edilmiş bir adresin gelen kutusuna erişebildiğini kanıtladıktan sonra açılır. Sunucu altı haneli kodu 15 dakika geçerli tutar. Başarılı doğrulama bu tarayıcıya veya uygulamaya 30 dakikalık erişim verir. dosya.dev hesabı gerekmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" alt="Davet edilen e-posta adresinin girilmesinden altı haneli koda ve açılan paylaşılan dosyaya uzanan özel bağlantı alıcısı akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Davet edilen adresi ve en yeni kodu gecikmeden kullanın. E-postada 10 dakika yazsa da sunucu şu an 15 dakika kabul eder. <a class="workflow-map-full" href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Kodu girmeden önce

Bu kontrol yalnızca **Yalnızca bu kişiler açabilir** ile oluşturulmuş bağlantıda görünür. Davet edilen adresi aynen girin. dosya.dev normalleştirilmiş küçük harfli değeri karşılaştırır. Adres listede olsa da olmasa da istek yanıtı **If that address was invited, a code is on its way.** olur. Göndericinin alıcı listesi açığa çıkmaz.

Yeni kod istemek, önceki geçerli kodun yerini alır. Her kod beş yanlış denemeye izin verir. Kod isteği bağlantı ve ziyaretçi IP’si başına 15 dakikada beşle, doğrulama gönderimleri aynı aralıkta onla sınırlıdır. Bu uç nokta sınırları beş yanlış kod sınırından ayrıdır.

## Adımlar

1. Özel paylaşım URL’sini açın. Mobil ekranda **Bu bağlantı yalnızca size özel** yazar.
2. Göndericinin paylaşımı yolladığı adresi girip **Bana kod gönder** seçin.
3. **Your dosya.dev access code** başlıklı e-postayı bulun. Varsa gönderici veya paylaşılan öğe bilgileri bu iletide yer alır. İletide kodun 10 dakikada sona ereceği yazar. Sunucu ise kodu 15 dakika saklar ve kabul eder.
4. Aynı paylaşım sayfasına dönüp güncel altı haneli değeri kod alanına yazın.
5. **Doğrula** seçeneğini seçin. dosya.dev bu URL’ye özel alıcı erişimini tanımlayıp paylaşımı yeniler.
6. Bağlantı ayrıca parolalıysa ayrı **Parola gerekli** adımını tamamlayın.
7. İzin verildiği şekilde dosyayı açın veya indirin. Yalnızca görüntülenebilen paylaşımlarda kimlik doğrulaması başarılı olsa bile indirme yoktur.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="E-posta kodu sonrası davetli alıcıların Doğrulandı veya Açılmadı durumlarını gösteren sınırlı bağlantı etkinliği." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Kod doğrulanınca bağlantı sahibi davet edilen adresi doğrulandı olarak görür. Tek tek erişim günlüğü kayıtları anonim kalır. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Doğrulama sorunlarını giderin

- **That code is not correct** beş denemeden birini harcar. En yeni iletiyi doğrulayıp altı haneyi yeniden yazın.
- **That code has expired. Request a new one.** 15 dakikadan fazla geçtiğini belirtir. Adres adımına dönüp yeni kod gönderin.
- **Too many incorrect codes. Request a new one.** beşinci yanlış denemeden sonra görünür ve yeni kod gerektirir.
- **Request a new code to continue** alıcı için etkin kod saklanmadığını belirtir.
- **Could not send the code. Try again shortly.** e-posta tesliminin gerçekleşmediğini belirtir. Yeniden istemeden önce bekleyin.
- Deneme sıklığı sınırı yanıtında belirtilen süreyi bekleyin. Tekrar tıklamak eski kodun süresini uzatmaz.

Başarılı doğrulama adresi doğrulandı olarak kaydeder. Paylaşımı oluşturana, davet edilen hangi e-postanın doğrulandığını bildiren uygulama içi etkinlik gönderilir. Erişim 30 dakika sonra sona erer. Sahibinin davet listesinde hâlâ **Doğrulandı** görünse bile sonraki ziyarette yeniden kod gerekebilir.

E-postadaki 10 dakikalık süreyle sunucunun 15 dakikalık süresi şu an uyuşmuyor. 11–15. dakikalar arasında deneme hakkı kalmışsa ve bağlantı kullanılabiliyorsa en yeni kod hâlâ çalışabilir. Yeni kod istemek eskisini hemen değiştirir. Sunucunun 15 dakikalık süresinden sonra süresi dolmuş kod hatası geçerlidir.

## Beklenen sonuç

Paylaşılan öğe yalnızca davet edilen gelen kutusunun güncel kodu doğrulanınca yüklenir. Davet edilmeyen adres erişemez. Denemesi bitmiş veya süresi dolmuş kod çalışmaz. İletilmiş URL tek başına yeterli değildir.

## İlgili kılavuzlar

- [Bağlantı oluşturun](/sharing/create-link)
- [Bağlantı etkinliğini okuyun](/sharing/link-activity)
