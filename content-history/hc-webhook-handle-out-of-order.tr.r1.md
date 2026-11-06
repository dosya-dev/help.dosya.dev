---
{
  "articleId": "hc-webhook-handle-out-of-order",
  "locale": "tr",
  "revision": 1,
  "title": "Sırası değişen web kancası olaylarını işleyin",
  "summary": "Eski web kancası işini reddetmek için olay oluşma alanlarını ve dosya sürümlerini kullanın. Sıralama alanı yoksa mevcut durumu yeniden doğrulayın.",
  "category": "developers",
  "articleSlug": "webhook-handle-out-of-order",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/webhooks/emit.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/share/[token].ts kaynaklarıyla yerel olarak incelendi. “Sırası değişen web kancası olaylarını işleyin” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "sırası değişen web kancası olaylarını işleme",
    "Web kancası alıcı güvenilirliği",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "93399af806d441a81603b03a57e2f9c0ff58f63f6fdf4d15c7539ee16f64effa"
}
---
Web kancalarının geliş sırası, durum değişikliklerinin sırasını garanti etmez. Yeniden deneme gecikmesi ve elle teslimat eski yükü yeni olaydan sonra getirebilir. Teslimat satırının oluşma saati asıl iş değişikliğini değil denemeyi kaydeder.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" alt="Dört panel: olay oluşma verilerini karşılaştırma, eski dosya sürümünü reddetme, sürümsüz silmeyi doğrulama ve en yeni kabul edilmiş durumu kaydetme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: oluşma verilerini karşılaştırın, eski sürümü reddedin, sürümsüz silmeyi doğrulayın ve en yeni kabul edilmiş durumu kaydedin. <a class="workflow-map-full" href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-handle-out-of-order-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. İmzayı doğrulayın, üst düzey olay `id` değeriyle tekrarları eleyin. `type`, `created`, `workspace_id`, `data` alanlarını ayrıştırın. Olay kimliklerinin dışarıdan anlamı çıkarılamaz; bunları sıralamayın.
2. Üst düzey `created` değerini tam sıra dizisi değil, olayın Unix saniyesiyle oluşma saati olarak saklayın. Ayrı olaylar aynı saniyeyi paylaşabilir. Yeniden teslimat yeni satır alsa da eski yükü korur.
3. `file.uploaded` için durumu `data.file_id` ile anahtarlayıp tam sayı `data.version` değerini karşılaştırın. Yüksek sürümü uygulayın, aynı olay kimliğini tekrar sayın. Yeni sürümden sonra gelen düşük sürümü yok sayın.
4. `share.accessed` için erişim zamanı olarak `data.accessed_at` kullanıp her farklı olay kimliğini tutun. Aynı bağlantının iki görüntülenmesi birbirine yakın zamanlarda olsa bile ayrı olaydır.
5. `file.deleted` yükleri `file_id`, `name`, `permanent` sağlar ama kaynak sürümü sağlamaz. Geri alınamayan sonraki silmeyi tetiklemeden mevcut dosya.dev durumunu bağımsız yetkili API okumasıyla doğrulayın.
6. Eski yükleme olayını geciktirin, yüksek sürümü önce işleyip eski isteği sonra bırakın. Kayıtlı sürümün gerilemediğini ve iki denemeye de bilinçli onay döndüğünü doğrulayın.

Gönderen olaylar veya uç noktalar arasında sıralama sözleşmesi sunmaz. Güvenilir alan varsa kaynak başına gerilemeyen durum tutun. Yoksa mevcut durumla karşılaştırarak doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Olay sırası için Get API Key ve View SDKs bağlantılarıyla dosya.dev REST API genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Sırası değişen web kancası olaylarını işleyin” başvurusu: Get API Key ve View SDKs bağlantılarıyla dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Alıcı bilinen en yeni dosya sürümüne ulaşır, farklı paylaşım erişimlerini tutar. Rastgele kimlik veya teslimat saatinden silme sırası çıkarmayı reddeder. Geç denemeler sonraki durumu geriye alamaz.

**İki olayın `created` değeri aynı.** Kaynağa özel alanı kullanın veya mevcut durumu doğrulayın. Zarf zamanı bir saniye hassasiyetindedir.

**Silme mevcut durumla doğrulanamıyor.** Olayı operatör incelemesi için karantinaya alın. Geri alınamaz geçişi tahmin etmek yerine alıcının yeniden deneme ilkesine göre yanıt verin.

## İlgili rehberler

- [Web kancası imzalarını doğrulayın](/developers/webhook-signatures)
- [Teslimatları inceleyin](/developers/webhook-deliveries)
