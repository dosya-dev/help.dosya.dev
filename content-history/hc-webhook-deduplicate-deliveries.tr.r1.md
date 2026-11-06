---
{
  "articleId": "hc-webhook-deduplicate-deliveries",
  "locale": "tr",
  "revision": 1,
  "title": "Yinelenen web kancası teslimatlarını eleyin",
  "summary": "Otomatik ve elle yeniden teslimat sonraki etkileri tekrarlamasın diye dosya.dev olay kimliğini veritabanı işlemi içinde tekrarlı istek anahtarı olarak kullanın.",
  "category": "developers",
  "articleSlug": "webhook-deduplicate-deliveries",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/webhooks/deliver.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/emit.ts, apps/web/src/pages/integrations/webhooks.tsx kaynaklarıyla yerel olarak incelendi. “Yinelenen web kancası teslimatlarını eleyin” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "yinelenen web kancası teslimatlarını eleme",
    "Web kancası alıcı güvenilirliği",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "e07eb19ec2efe5a15b4d9219b916e9bce21bd3d9961b8c042ccda8b485a9d1fe"
}
---
İş mantığının tekrarlanmaması için olay kimliğini kullanın. Otomatik denemeler iki kimliği de kullanır. Elle yeniden teslimat ise aynı olay kimliğini ve tam yükü koruyarak bilinçli olarak yeni teslimat kimliği oluşturur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" alt="Dört panel: olay/teslimat kimliklerini okuma, işlem içinde olay kimliğini ayırma, yinelenen olayı atlama ve her teslimat denemesini ayrı izleme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: olay/teslimat kimliklerini okuyun, işlem içinde olay kimliğini ayırın, yinelenen olayı atlayıp her teslimat denemesini ayrı izleyin. <a class="workflow-map-full" href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Ham gövdede `X-Dosya-Signature` doğrulayın. `X-Dosya-Event-Id` değerini okuyup gövdenin üst düzey `id` alanıyla eşleştiğini doğrulayın. Eksik/çelişkili değeri bozuk girdi sayın.
2. Veritabanı işlemi başlatıp olay kimliğini benzersizlik kısıtı olan tabloya ekleyin. Yükü normal günlüğe açmadan olay türü, ilk teslimat kimliği, alınma saati ve işleme durumunu kaydedin.
3. Ekleme çakışırsa mevcut kaydın tamamlandığını doğrulayıp 2xx döndürün. Sırf `X-Dosya-Delivery-Id` farklı diye sonraki değişikliği yinelemeyin.
4. Ekleme başarılıysa durum değişikliğini ve tekrarı önleme kaydını aynı veritabanı işleminde veya atomik akışta tamamlayın. Etkiyle işareti arasındaki çökme, bu tasarımın kapattığı tekrar aralığıdır.
5. Her teslimat kimliğini tanılama için deneme günlüğünde tutun. Otomatik deneme asıl kimliği korur. **Yeniden teslim et**, yeni `whd_…` oluşturur ama asıl `evt_…` olay kimliğini kopyalar.
6. Alıcıda bir hata oluşturup yeniden denemeye izin verin. Sonra o satırda **Yeniden teslim et** seçeneğini kullanın. Tüm istekler izlenirken iş tablosunun ortak olay kimliği için tam bir kez değiştiğini doğrulayın.

dosya.dev, yayımlanan her olay için olay kimliğini bir kez üretir. Bir olay birden çok abone uç noktaya gönderilebilir. Olay kimliğiyle tekrarları ayıklamak, aynı alıcı yanlışlıkla birden fazla kez kaydedilse bile işlemin yinelenmesini önler.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Yinelenen web kancası teslimatları için Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Yinelenen web kancası teslimatlarını eleyin” başvurusu: Get API Key ve View SDKs bağlantılarıyla dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

İlk doğrulanmış olay sonraki bir etkiyi tamamlar. Otomatik denemeler ve elle kuyruğa alınan yeniden teslimat o etkiyi yinelemeden 2xx onayı alır. Teslimat kimlikleri operasyonel izleme için kalır.

**Yinelenen etkiler hâlâ var.** Benzersiz olay kimliği kaydıyla iş verisi değişikliğinin aynı işlemde olduğunu kontrol edin. Ayrı “sonra işlendi” yazımı, veri değiştikten sonra başarısız olabilir.

**Elle tekrar beklenmedik biçimde atlandı.** Tamamlanmış bir olay için bu beklenen davranıştır. Operatör gerçekten ikinci etki istiyorsa yeni iş komutu oluşturun.

## İlgili rehberler

- [Web kancası imzalarını doğrulayın](/developers/webhook-signatures)
- [Teslimatları inceleyin](/developers/webhook-deliveries)
