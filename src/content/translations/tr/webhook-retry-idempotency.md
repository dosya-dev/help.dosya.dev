---
{
  "articleId": "hc-webhook-retry-idempotency",
  "locale": "tr",
  "revision": 1,
  "title": "Web kancası teslimatlarını güvenle yeniden deneyin",
  "summary": "dosya.dev altı denemelik takviminde tekrarlanan istekler durumu yalnızca bir kez değiştirsin diye olay kimliğiyle işlem içinde tekrar engeli kurun.",
  "category": "developers",
  "articleSlug": "webhook-retry-idempotency",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/health.ts kaynaklarıyla yerel olarak incelendi. “Web kancası teslimatlarını güvenle yeniden deneyin” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "web kancası yeniden deneme tekrar engeli",
    "Geliştirici işlemleri",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "3858bd66015c64ab553cf58ef56cde34bd9bd2e41c841e013b099279e8a3e588"
}
---
Yeniden deneme normal teslimat davranışıdır. Alıcı aynı olayı birden çok kez işlemeyi güvenli kılmalıdır. Sabit iş tanımlayıcısı olay kimliğidir. Teslimat kimliği bir deneme kaydını tanımlar ve elle tekrarda değişebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" alt="Dört panel: işlem içinde olay kimliğini ayırma, tek iş etkisi uygulama, kayıt tamamlanınca onaylama ve altı denemelik takvimi güvenle karşılama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: olay kimliğini işlem içinde ayırın, tek etki uygulayın, kayıt tamamlanınca onaylayıp altı denemelik takvimi güvenle karşılayın. <a class="workflow-map-full" href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. İş veritabanı işlemine girmeden ham gövdede `X-Dosya-Signature` doğrulayın. `X-Dosya-Event-Id` ve gövdedeki `id` eşleşmelidir.
2. Olay kimliğini sonraki veri değişikliğini uygulayan aynı işlemde, benzersizlik kısıtı olan tekrar önleme tablosuna ekleyin. İşleme durumunu ve kurtarma için güvenli sonuç referansını saklayın.
3. Benzersiz anahtar çakışırsa tamamlanmış sonucu okuyup değişikliği yinelemeden 2xx dönün. Tek anahtar olarak `X-Dosya-Delivery-Id` kullanmayın; **Yeniden teslim et** yenisini atar.
4. Kalıcı işi tamamlayıp sonra onaylayın. Önce çökme güvenli yeniden denemeye yol açar. Etkiyle işaretini ayrı kaydetmek, sonraki denemenin durumu tekrar oluşturabileceği aralık yaratır.
5. Hata yolunu bir kez deneyin. dosya.dev ilk denemeyi gönderir. Hata sürdükçe 30 saniye, 2 dakika, 10 dakika, 1 saat ve 6 saat sonra beş deneme daha planlar. Tarama bu zamanlardan sonra çalışabilir.
6. Yeniden denemenin başarılı olmasını sağlayıp **Teslimatlar** bölümünü inceleyin. Tek iş sonucunu, ortak olay kimliğini, deneme sayısını ve sonraki denemesi olmayan **Başarılı** durumunu doğrulayın.

Her 2xx yeniden denemeyi bitirir. 2xx dışı yanıt, ağ hatası, yasak yönlendirme veya on saniyelik zaman aşımı ardışık hata sayacını artırır. Bu tür 15 deneme uç noktayı otomatik kapatır.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Güvenli yeniden deneme için Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Web kancası teslimatlarını güvenle yeniden deneyin” başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Aynı olayın tekrarlı istekleri ya istenen tek sonucu oluşturur ya tamamlanmış sonucu döndürür. Teslimat denemeleri işi yeniden başlatmadan gözlenebilir kalır.

**Etki iki kez oluştu.** Tekrar önleme kaydıyla veri değişikliğini aynı atomik sınıra taşıyın. Olayı yinelemeden mevcut tekrarları düzeltin.

**Sürekli hata üreten olay tekrar tekrar deneniyor.** Doğrulanmış yükünü kalıcı depolamadaki karantina alanına alıp bilinçli onay ilkesi seçin. Hata döndürmek altı denemeyi tüketir ve otomatik kapatmaya katkıda bulunur.

## İlgili rehberler

- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
- [Web kancası teslimatlarını inceleyin](/developers/webhook-deliveries)
