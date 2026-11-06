---
{
  "articleId": "hc-webhook-acknowledge-promptly",
  "locale": "tr",
  "revision": 1,
  "title": "Web kancası teslimatını hızla onaylayın",
  "summary": "Ham gövde üzerinden dosya.dev web kancası imzasını doğrulayın. Olayı kalıcı saklayıp on saniyelik teslimat süresi dolmadan 2xx yanıtı verin.",
  "category": "developers",
  "articleSlug": "webhook-acknowledge-promptly",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/webhooks/sign.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/deliver.unit.test.ts, apps/api/src/lib/webhooks/retry.ts, apps/cron/src/index.ts, apps/help/src/content/articles/webhook-signature.md, apps/help/src/content/articles/webhook-create.md, apps/web/src/pages/integrations/webhooks.tsx kaynakları yerel olarak incelendi. “Web kancası teslimatını hızla onaylayın” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "web kancası hızlı teslimat onayı",
    "Web kancası alıcı güvenilirliği",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "01184590b80c5b7b8174fa2243e09f34225ce42089dab600d3a5378beeff2d16"
}
---
dosya.dev her HTTP 2xx yanıtını başarılı sayar. Alıcının doğrulama ve onay için on saniyesi vardır. Bu nedenle kalıcı kabul istek işlenirken, yavaş iş mantığı ise ardından yürütülmelidir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" alt="Dört panel: 300 saniyelik saat/imza kontrolü, işi kalıcı kaydetme, on saniyede 2xx döndürme ve Başarılı durumunu doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: 300 saniyelik zaman damgası ve ham gövde imzasını kontrol edin, işi kalıcı kaydedin, on saniyede 2xx döndürüp Başarılı durumunu doğrulayın. <a class="workflow-map-full" href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. JSON ayrıştırmadan önce dokunulmamış istek baytlarını ve `X-Dosya-Signature` üstbilgisini okuyun. `t=<unix-seconds>,v1=<hex>` değerlerini ayırıp uç noktanın imzalama anahtarıyla `${t}.${rawBody}` üzerinden HMAC-SHA256 hesaplayın.
2. `t` değerini güvenli tam sayı olarak ayrıştırın. Alıcının saatinden 300 saniyeden fazla uzaktaysa reddedin. Sonra hesaplanan özeti sabit zamanlı işlemle `v1` ile karşılaştırın. İmza eski, bozuk veya uyuşmuyorsa yükü kuyruğa almayın.
3. `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id` ve `X-Dosya-Event-Type` değerlerini alın. Doğrulanmış ham olayı ve olay kimliğine göre tekrarı önleme kaydını kalıcı depolamada birlikte tamamlayın.
4. İşlem tamamlanır tamamlanmaz boş veya gizli bilgilerden arındırılmış 2xx döndürün. Sonraki API çağrısı, medya işi, bildirim ve diğer yavaş etkileri onaydan sonra işçide bitirin.
5. Tüm isteği on saniyenin altında tutun. Zaman aşımı, ağ hatası, dosya.dev tek yönlendirmesinden sonra kalan 3xx veya 2xx dışı durum başarısız deneme sayılır.
6. **Entegrasyonlar → Web kancaları** altında **Teslimatlar** bölümünü açıp **Başarılı**, yanıt durumu ve tek denemeyi doğrulayın. dosya.dev en fazla 500 yanıt karakteri saklar. Onay gövdesinde gizli değer veya özel yükü asla geri yansıtmayın.

İlk başarısız denemeden 30 saniye sonra yeniden deneme zamanı gelir. Ardından 2 dakika, 10 dakika, 1 saat ve 6 saat beklenir. Yeniden deneme taraması on dakikada bir çalışır. Bu yüzden deneme en erken zamanından sonra gerçekleşebilir.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Hızlı web kancası onayı için Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Web kancası teslimatını hızla onaylayın” başvurusu: Get API Key ve View SDKs bağlantılarıyla dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Geçerli teslimat kalıcı olarak bir kez kabul edilir ve on saniyelik süreden önce 2xx alır. **Son teslimatlar** içinde **Başarılı** görünür. Yavaş işleme yeniden deneme tetiklemeden bağımsız sürer.

**Geçerli istekler zaman aşımına uğrar.** İşi kalıcı kuyruğa aldıktan sonra arka plana taşıyın; proxy/platform zaman aşımlarını inceleyin. Alıcıdaki işi artırmak dosya.dev'in on saniyelik sınırını değiştirmez.

**İmza farklı.** Yeniden serileştirilmiş JSON yerine boşluklar dâhil alınan baytların tam özetini hesaplayın. Güncel uç nokta anahtarıyla doğrulayın.

## İlgili rehberler

- [Web kancası imzalarını doğrulayın](/developers/webhook-signatures)
- [Teslimatları inceleyin](/developers/webhook-deliveries)
