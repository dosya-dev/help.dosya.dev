---
{
  "articleId": "hc-api-rate-limit-handling",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev API istek sıklığı sınırlarını yönetin",
  "summary": "İstek sıklığı üstbilgilerini okuyun. Retry-After değerine uyun. Sınırlı rastgele bekleme ekleyin. Geçici 429 yanıtında sık istek döngüsü oluşturmadan deneyin.",
  "category": "developers",
  "articleSlug": "api-rate-limit-handling",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/middleware.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/usage/enforce.ts ve apps/cli/src/client.ts üzerinden yerel inceleme yapıldı. Üretim ortamına yük testi yapılmadı.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "API istek sıklığı sınırı yönetimi",
    "geliştirici işlemleri",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "fe4cb1bca8462b684624914506b35e7d00ba6208b9437aff247f3da7f0daf2d3"
}
---
dosya.dev birden fazla sınır uygular. Genel kimlik doğrulamalı trafik ve yükleme kişi başına dakikada 300, listeleme dakikada 600 istekle sınırlıdır. Masaüstü senkronizasyonu istisnası dışında kimlik doğrulamalı IP trafiği dakikada 600 istektir. API anahtarının ayrıca dakikalık istek hakkı olabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" alt="Dört panelde istek sıklığı üstbilgileri incelenir. Retry-After okunur. Yalnız güvenli işlem yeniden denenir. Üç bekleme 60 saniyeyle sınırlanır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema istek sıklığı üstbilgilerini incelemeyi, Retry-After okumayı, yalnız güvenli işlemi yeniden denemeyi ve üç beklemeyi 60 saniyeyle sınırlamayı gösterir. <a class="workflow-map-full" href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Çağrıyı yapan istemci durum kodunu ve üstbilgileri saklamalıdır. Yalnız JSON ayrıştırmak yeniden deneme işaretini kaybettirir.
- İsteği tekrarlamanın güvenli olup olmadığını belirleyin. Okuma genelde güvenlidir. Veri değişikliği yola özel yanıt veya tekrar güvenliği kuralı gerektirir.
- Tekrarı akış kontrolü saymak yerine eşzamanlılığı belgelenmiş sınırın altında tutun.

## Adımlar

1. Her yanıtta `X-RateLimit-Limit`, `X-RateLimit-Remaining` ve `X-RateLimit-Reset` kontrol edin. Genel sınırlayıcı başarılı isteklerde de bunları içerir.
2. Durum 429 ise gövdeyi ayrıştırmadan `Retry-After` okuyun. Anahtara özel ret `This API key has exceeded its requests-per-minute limit` diyebilir. Yalnız `Retry-After` içermesi garantidir.
3. Sunucunun istediği süre kadar bekleyin. Paralel işler birlikte uyanmasın diye küçük rastgele ek bekleme uygulayın. Bozuk veya aşırı süreyi işin tamamlanması gereken zamana göre sınırlayın.
4. Bekledikten sonra okumayı veya tekrarı güvenli yüklemeyi yeniden deneyin. Belirsiz taşıma, ad değiştirme, çöpe taşıma veya başka değişiklikte otomatik tekrar yerine uzak durumu doğrulayın.
5. Deneme sayısını sınırlayın. dosya.dev CLI en fazla üç kez yeniden dener. Varsayılan sıra 1, 3 ve 8 saniyedir. Geçerli `Retry-After` en fazla 60 saniye olur.
6. Erişim bilgisi kaydetmeden yolu, durumu, deneme sayısını ve bekleme süresini kaydedin. Tam sıfırlanma aralığından sonra 429 yineleniyorsa eşzamanlılığı azaltın.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="dosya.dev API istek sınırları için API ve SDK girişleri sunan geliştirici genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Geliştirici genel bakışı “dosya.dev API istek sıklığı sınırlarını yönetin” rehberinin API ve SDK başlangıç noktalarını sunar. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

İstemci döngüye girmek yerine bekler. Kapasite dönünce başarılı olur. Sınırlı tekrar hakkı dolunca durur. Otomasyon aynı üstbilgileri varsaymadan anahtar hakkını daha geniş kişi/IP sınırından ayırır.

## Sorun giderme

**`Retry-After` yok.** Rastgele ek beklemeyle temkinli üstel gecikme kullanın. CLI varsayılanı 1, 3, sonra 8 saniyedir.

**Durum gelmeden değişiklik zaman aşımına uğradı.** Kaynağı veya işlem yanıtı uç noktasını okuyun. Yalnız işlemin tekrar güvenliği belgelenmişse tekrarlayın.

**Sıfırlanmadan sonra 429 sürüyor.** Eşzamanlılığı azaltın. API anahtarının dakikalık istek hakkını inceleyin. Yeni anahtar kişi veya IP düzeyindeki korumayı kaldırmaz.

## İlgili rehberler

- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
- [Web kancası teslimatlarını inceleme](/developers/webhook-deliveries)
