---
{
  "articleId": "hc-zapier-reconnect-dosya-account",
  "locale": "tr",
  "revision": 1,
  "title": "Zapier içinde dosya.dev bağlantısını yenileyin",
  "summary": "Zapier ile güncel, tam kapsamlı, klasöre bağlı olmayan API anahtarıyla yeniden bağlanın. Başarısız çalışmaları tekrarlamadan önce alan erişimini doğrulayın.",
  "category": "integrations",
  "articleSlug": "zapier-reconnect-dosya-account",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/zapier/src/authentication.js, apps/zapier/src/middleware.js, apps/zapier/src/dropdowns/workspace.js ve apps/zapier/test/authentication.test.js üzerinde yerel kaynak incelemesi yapıldı. “Zapier içinde dosya.dev bağlantısını yenileme” üretimde denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "zapier dosya.dev hesabını yeniden bağlama",
    "Zapier iş akışı güvenilirlik ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "c14317b71252be8844c030ff980b2ae2f9ab8aafb5f6de39d939a960f7912426"
}
---
dosya.dev, API `401` yanıtını Zapier içinde yeniden bağlantı gerektiğini belirten hataya dönüştürür. Yeni API anahtarı gerekir. Okuma, yükleme veya klasöre bağlı anahtarla yeniden bağlantı eksik kalır ya da Zap abone olurken veya REST çağırırken hata verir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" alt="Etkilenen Zap listesi, klasöre bağlı olmayan tam kapsamlı anahtar, bağlantı testi ve iptalden önce her Zap için test." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: etkilenen Zap akışları, tam kapsamlı ve klasöre bağlı olmayan anahtar, bağlantı testi ve iptalden önce her Zap için yeniden test. <a class="workflow-map-full" href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Etkilenen Zapier bağlantısını açıp hangi Zap akışlarının kullandığını not edin. dosya.dev içinde hedef hesapta `https://app.dosya.dev/profile/api` adresini açın.
2. **full** kapsamlı yeni anahtar oluşturun. Kök klasör kısıtlaması seçmeyin. Klasöre bağlı erişim bilgileri yalnızca WebDAV veya S3 ile çalışır. Zapier entegrasyonu REST API kullanır.
3. Erişim sınırlanacaksa anahtarı Zap akışlarının gerektirdiği tek alana sabitleyin. Sırrı oluştururken kopyalayıp Zapier **dosya API key** alanına koyun. Zap girdisine yerleştirmeyin.
4. Bağlantı testini çalıştırın. Tam kapsamlı olmayan anahtarda **This key has “<scope>” scope… Create a full-scope key and reconnect.** bildirilir. Klasöre bağlı anahtar için klasöre bağlı olmayan, tam kapsamlı anahtar oluşturmanız istenir.
5. Yazmaları açmadan önce her tetikleyicinin alan listesini ve salt okunur bir aramayı yeniden deneyin. Sabitlenmiş anahtar doğru alanı göstermeli, ilgisiz alanları reddetmelidir.
6. Bağımlı tüm Zap akışları yeni bağlantıyı kullanınca eski anahtarı dosya.dev içinde geçersiz kılın. Ardından ilk canlı olayı veya deneme işlemini izleyip başarı dışındaki durumları kaydedin.

Entegrasyon, bağlantı etiketinde `/api/me` yanıtındaki dosya.dev hesap e-postasını kullanır. Bu etiketi hesap kontrolü sayın. Gerçek alan kapsamını alan listesi veya sabitlenmiş anahtarın reddiyle doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Zapier içinde dosya.dev bağlantısını yenileme: dosya.dev Zapier entegrasyonu genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Zapier içinde dosya.dev bağlantısını yenileme: dosya.dev Zapier entegrasyonu genel bakış sayfası. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Zapier, tam kapsamlı anahtarla doğru dosya.dev hesabında kimlik doğrular ve seçili alana erişir. Eski anahtar iptal edilmeden mevcut Zap akışları yeniden denenir. Böylece erişim bilgisi değişimi, web kancası veya yazma adımını sessizce bağlantısız bırakmaz.

## İlgili kılavuzlar

- [dosya.dev ile Zapier bağlantısı](/integrations/zapier)
- [Zapier sorunlarını giderme](/troubleshooting/zapier)
