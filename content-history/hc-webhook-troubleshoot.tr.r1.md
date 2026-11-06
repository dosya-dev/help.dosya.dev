---
{
  "articleId": "hc-webhook-troubleshoot",
  "locale": "tr",
  "revision": 1,
  "title": "Başarısız dosya.dev web kancası teslimatlarında sorun giderin",
  "summary": "Web kancası erişimini, imzayı, zaman aşımını, HTTP yanıtını, denemeleri, otomatik kapanmayı, tekrarları, yeniden teslimatı ve anahtar yenilemeyi inceleyin.",
  "category": "troubleshooting",
  "articleSlug": "webhooks",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/webhooks.tsx; apps/api/src/pages/api/webhooks/[id]/test.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts; apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/retry.ts; apps/api/src/lib/webhooks/sign.ts; apps/api/src/lib/ssrf-guard.ts kaynakları incelendi. Dış alıcıya erişilmedi. Yalnızca yerel kaynak kanıtı; üretim isteği yapılmadı.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "dosya.dev web kancası hatası",
    "X-Dosya-Signature uyuşmazlığı",
    "web kancası zaman aşımı yeniden deneme",
    "web kancası otomatik kapatıldı"
  ],
  "sourceRevision": 6,
  "sourceHash": "fad08d86c73b7e17f1a37397fd342cc8263f782fba0f9fedc5f79b9224d17d3f"
}
---
Aynı teslimat için uç noktanın **Teslimatlar** tablosunu ve alıcı günlüğünü kullanın. Tablo olay, oluşturma saati, durum, yanıt, deneme ve sonraki zamanı belirtir. Alıcı gizli olmayan olay/teslimat kimliklerini kaydetmelidir. Üretimde imza hatasını doğrulamayı kapatarak asla araştırmayın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhooks-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhooks-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhooks-workflow-map-2026-10-14.webp" alt="Web kancası tanısı: satırı inceleyin, teslimat kimliğiyle alıcı günlüğünü eşleştirin, ham gövde HMAC doğrulaması yapın. Yanıtı düzeltip bir kez teslim edin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Alıcıyı düzeltirken tek hatalı teslimatı koruyun. Yalnızca doğrulayıp kalıcı kabul edebildiğinde yeniden teslim edin. <a class="workflow-map-full" href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhooks-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Uç noktanın ait olduğu alanda **Entegrasyonlar → Web kancaları** bölümünü açın.
2. Kartın **Etkin** ve beklenen `file.uploaded`, `file.deleted` veya `share.accessed` olayını içerdiğini doğrulayın.
3. **Teslimatlar** bölümünü açın. Hatalı satırda olay türü, teslimat/olay kimlikleri, yanıt durumu, deneme, sonraki deneme, hata ve arındırılmış yanıt parçasını kaydedin.
4. Saati alıcı ve uç/proxy günlükleriyle karşılaştırın. Gelen istek yoksa URL/DNS/SSRF doğrulaması, bağlantı veya üst proxy’ye işaret eder. İstek gelip reddedildiyse alıcının doğrulama/işlemesine işaret eder.

Web kancası yönetimi alan üyeliği ve **manage_settings** ister. Yerleşik sahip ve yönetici uygundur. Eksik Web kancaları kontrolü veya 403 **You don't have permission to manage webhooks**, alan rolü üzerinden düzeltilmelidir. Anahtar yenilemek üyenin iznini genişletmez.

## Hatayı alıcının ilgili aşamasıyla eşleştirin

| Belirti | Çözüm |
| --- | --- |
| URL oluşturma/düzenleme **Endpoint URL not allowed: …** döndürüyor | Açık HTTPS alıcısı kullanın. Localhost, özel ağ ve yasak DNS/adresler kayıt ve teslimatta reddedilir. |
| Alıcı POST almıyor | URL, açık DNS/TLS, proxy yolu, güvenlik duvarı ve Etkin durumunu doğrulayın. Kayıtlı URL doğrulama hatasını kontrol edin. |
| Alıcı 3xx döndürüyor | Son kararlı HTTPS URL’sini ayarlayın. En fazla tek izinli yönlendirme izlenir; ikincisi hatadır. |
| Teslimat süresi doluyor | Doğrulama ve kalıcı kuyruktan sonra onaylayın. Alıcının 10 saniyesi vardır; uzun işi eşzamansız yapın. |
| Yanıt 4xx/5xx | Günlükte `X-Dosya-Delivery-Id` değerini inceleyin. Yolu düzeltip yalnızca kabulden sonra 2xx dönün. Her 2xx dışı yanıt hatadır. |
| İmza uyuşmuyor | Dokunulmamış baytları uç noktanın güncel `whsec_…` anahtarıyla doğrulayın. HMAC öncesi JSON ayrıştırıp biçimlemeyin. |
| Uç noktada **Art arda oluşan hatalar nedeniyle otomatik kapatıldı** var | Alıcıyı düzeltip deneyin ve **Yeniden etkinleştir** seçeneğini seçin. Yeniden açmak ardışık hata sayacını temizler; eski başarısız işi onarmaz. |
| Olay iki kez işlendi | Zarftaki olayın `id` değeri üzerinden tekrarları önleyin. Denemeler olay kimliğini korur; elle teslimat aynı olay/yük için yeni satır oluşturur. |

dosya.dev `timestamp + "." + raw_body` değerini HMAC-SHA256 ile imzalar. Üstbilgi `X-Dosya-Signature: t=TIMESTAMP,v1=LOWERCASE_HEX_HMAC` olur. Özeti sabit zamanda karşılaştırın. Alıcı saatinden 300 saniyeden fazla uzak damgayı reddedin. `X-Dosya-Event-Id`, `X-Dosya-Event-Type`, `X-Dosya-Delivery-Id` değerlerini de kaydedin. Bu üstbilgilerden hiçbiri imza doğrulamasının yerine geçmez.

**Gizli anahtarı yenile** kullanıldıysa eski anahtar hemen geçersiz olmuştur. Alıcıyı yeni gösterilen değerle güncelleyin; birlikte kullanım süresi yoktur. Değer kaybolduysa yeniden yenileyin. İmza ve anahtarı istek günlüklerine almayın.

## Yeniden deneme zamanlaması

Toplam altı deneme vardır. İlki hemen çalışır. Hata sonrası 30 saniye, 2 dakika, 10 dakika, 1 saat ve 6 saat beklenir. Planlama/ağ ek gecikme yaratabilir. Altıncı hata sonrası teslimat hatalı kalır.

Olaylar arasında art arda on beş başarısız deneme uç noktayı kapatır. Her başarı seriyi sıfırlar. Yalnızca kontrollü test başarılı olabiliyorsa yeniden açın; yoksa hatalar yeniden başlar.

dosya.dev en fazla 500 yanıt karakterini tutar. Kısa tarafsız onay dönün. Erişim bilgileri, yığın izi ve özel içerik yanıta kopyalanmamalıdır.

## Kontrollü test gönderin

**Deneme olayı gönder** seçeneğini seçin. Yapay `file.uploaded` oluşturur. Verisi `test: true`, `test_file` dosya kimliği, `test.txt` adı ve 12 boyutunu içerir. Yalnızca başka olaya abone olsa da gönderilir. Alıcı test işaretini tanımalı, üretim içeriği saymamalıdır.

**Deneme olayı gönderildi** bildirimi yalnızca testin sıraya alındığını doğrular. **Teslimatlar** listesini yenileyip **Başarılı** durumunu bekleyin. Sonra alıcının tam bir doğrulanmış olay kaydettiğini kontrol edin. Test/elle teslimat yolları ayrı ayrı kişi başına 300 saniyede 20 çağrı kabul eder. 429, uyulması gereken `Retry-After` sağlar.

Yapay testten sonra gerçekten abone olunan hassas olmayan olay tetikleyin. Alanı ve yük üstverilerini doğrulayın. Sonraki işin bir kez gerçekleştiğini kontrol edin.

## Güvenle yeniden teslim edin

**Yeniden teslim et** kullanmadan asıl isteğin durumu zaten değiştirip değiştirmediğini kontrol edin. Süre aşımı veya yanıt kaybında alıcı başarılı olsa da dosya.dev hata kaydedebilir. Önce olay kimliğiyle arayın. İşleyicide tekrarı önleyip tek teslimat kuyruğa alın. **Yeniden teslimat sıraya alındı — Yeni bir teslimat denemesi planlandı.** son sonuç değildir. Yeni satırı inceleyin.

Uç nokta silmek teslimat geçmişini kalıcı olarak kaldırır; alınmış yükü geri alamaz. Önce gizli olmayan kanıtı koruyun. Anahtar yenileme de eskisi için anlık ve geri alınamazdır.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Zapier otomasyonunu özel uç nokta ve Teslimatlar günlüğünden ayırmak için gösterilen dosya.dev Zapier kurulum sayfası." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Özel HTTPS alıcısında Entegrasyonlar → Web kancaları ve teslimat kayıtlarını kullanın. Görünen Zapier davet sayfasında ayrı bağlantı/geçmiş akışı vardır. <a href="/screenshots/zapier-setup-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yeni test doğru HTTPS uç noktasına ulaşır, ham gövde imzasından bir kez geçer ve zaman aşımından önce başarılı yanıt döndürür. Yinelenen yan etki oluşturmaz.

## İlişkilendirilmiş kanıtla destek isteyin

Uç nokta, olay ve teslimat kimliklerini, türü, UTC/yerel deneme saatini, yanıt durumunu, deneme sayısını, arındırılmış hata/parçayı, alıcı çatısını ve isteğin uç noktanıza/uygulamanıza ulaşıp ulaşmadığını verin. İmzalama anahtarı, tam imza, yetkilendirme üstbilgileri, özel yük alanları veya erişim bilgileri eklemeyin.

## İlgili rehberler

- [Web kancası oluşturun](/developers/webhook-create)
- [İmzaları doğrulayın](/developers/webhook-signatures)
- [Teslimatları inceleyin](/developers/webhook-deliveries)
