---
{
  "articleId": "hc-webhook-recover-after-downtime",
  "locale": "tr",
  "revision": 1,
  "title": "Alıcı kesintisinden sonra web kancası teslimatını kurtarın",
  "summary": "Web kancası alıcısını düzeltip kontrollü testle doğrulayın. Uç noktayı yeniden açın; gerekli eski hatalı olayları tekrar etki oluşturmadan elle teslim edin.",
  "category": "developers",
  "articleSlug": "webhook-recover-after-downtime",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/webhooks/retry.ts, apps/api/src/lib/webhooks/health.ts, apps/api/src/pages/api/internal/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/test.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/web/src/pages/integrations/webhooks.tsx kaynaklarıyla yerel olarak incelendi. “Alıcı kesintisinden sonra web kancası teslimatını kurtarın” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "kesinti sonrası web kancası kurtarma",
    "Web kancası alıcı güvenilirliği",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "46dec69ff106807160ddd4d28a7cfb83bd981d2bcf01c6f8b79138aaa8b2b7ca"
}
---
Alıcı kurtarmada iki ayrı iş vardır: sonraki teslimatı açmak ve hangi geçmiş hatalı olayın hâlâ tekrarlanması gerektiğine karar vermek. Uç noktayı açmak son hatalı durumdaki birikimi işlemez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" alt="Dört panel: alıcıyı düzeltme, kapalı uç noktada testle doğrulama, teslimatı yeniden açma ve yalnızca gerekli hatalı olayları elle teslim etme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: alıcıyı düzeltin, kapalı uç noktada testle doğrulayın, teslimatı açıp yalnızca gerekli hatalı olayları elle teslim edin. <a class="workflow-map-full" href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Herkese açık HTTPS alıcısını düzeltin. Güncel imzalama anahtarını doğruladığını, olayı kalıcı kaydettiğini ve dosya.dev için geçerli on saniyelik sürede 2xx döndüğünü kontrol edin.
2. **Entegrasyonlar → Web kancaları** içinde uç noktayı bulun. Uzun kesintide **Art arda oluşan hatalar nedeniyle otomatik kapatıldı**, hata sayısı, kapatma saati ve **Yeniden etkinleştir** görünür.
3. Hâlâ kapalıyken **Deneme olayı gönder** seçeneğini seçin. `active` false olsa da test gerçek imzalı istek gönderir. **Teslimatlar** bölümünü açıp kuyruk bildirimine güvenmek yerine yeni satırın **Başarılı** olmasını bekleyin.
4. Yalnızca bu kanıttan sonra **Yeniden etkinleştir** seçeneğini seçin. Güncelleme `consecutive_failures` ve `disabled_at` alanlarını temizler ama **Tamamlanamadı** olmuş teslimatları değiştirmez.
5. Eski satırları en yeniden başlayarak inceleyin. **Yeniden teslim et** seçeneğini yalnızca alıcının hâlâ ihtiyaç duyduğu iş olaylarında seçin. Her tekrar yeni teslimat kimliği taşır; asıl olay kimliği ve yük korunur. Olay kimliğiyle tekrar engeli etkin olmalıdır.
6. Abone olunan kontrollü bir olay üretip normal teslimatın **Başarılı** olduğunu doğrulayın. Kurtarılan iş durumunu bir kez kontrol edin. Bilerek yeniden teslim edilmeyen olayları belgeleyin.

Teslimat en fazla altı deneme alır: ilk, ardından 30 saniye, 2 dakika, 10 dakika, 1 saat ve 6 saat sonra sırası gelenler. Art arda on beş hata uç noktayı kapatır. Sonraki on dakikalık sağlık taraması, kalan bekleyen satırları `endpoint auto-disabled after sustained delivery failure` ile hatalı işaretler. Her tarama en fazla 50 sağlıksız uç noktayı inceler. Büyük kesintide tüm kapalı uç nokta kuyruklarının son duruma geçmesi birkaç tarama isteyebilir.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Kesinti sonrası kurtarma için Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Alıcı kesintisinden sonra web kancası teslimatını kurtarın” başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Düzeltilmiş alıcı, uç nokta yeni trafiğe dönmeden kontrollü testten geçer. Yeniden açmak hata sayaçlarını temizler. Elle seçilmiş geçmiş olaylar sonraki değişikliği tekrar etmeden kurtarılır.

**Yeniden açınca hatalı satır hatalı kaldı.** Bu beklenen davranıştır. İş etkisini kontrol ettikten sonra o olay için **Yeniden teslim et** seçeneğini kullanın.

**Test başarılı ama yeni olay yok.** Kartın **Etkin**, doğru olay rozetlerinin seçili olduğunu ve üretici işlemin aynı alanda yapıldığını doğrulayın.

## İlgili rehberler

- [Web kancası imzalarını doğrulayın](/developers/webhook-signatures)
- [Teslimatları inceleyin](/developers/webhook-deliveries)
