---
{
  "articleId": "hc-webhook-redeliver-event",
  "locale": "tr",
  "revision": 1,
  "title": "Başarısız web kancası olayını yeniden teslim edin",
  "summary": "Kayıtlı web kancası olayı için yeni teslimat kuyruğa alın. Yeni teslimat kimliğini korunan olay kimliğinden ayırıp alıcının sonucunu doğrulayın.",
  "category": "developers",
  "articleSlug": "webhook-redeliver-event",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts kaynaklarıyla yerel olarak incelendi. “Başarısız web kancası olayını yeniden teslim edin” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "web kancası olayını yeniden teslim etme",
    "Web kancası uç noktası yönetimi",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "4928fb85a9322b276ba9f50063f1aae54a3022025aa1d1d060ba745c8d3d96f3"
}
---
Elle yeniden teslimat kayıtlı olay için yeni deneme kaydı oluşturur. Tam yük ve olay kimliğini kopyalar, yeni teslimat kimliği atar ve normal yeniden deneme döngüsünü başlatır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" alt="Dört panel: hatalı teslimatı seçme, Yeniden teslim et ile kuyruğa alma, eski olay/yeni teslimat kimliğini ayırt etme ve yeni satırı doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: hatalı teslimatı seçin, Yeniden teslim et ile kuyruğa alın, eski olay/yeni teslimat kimliğini ayırıp yeni satırı doğrulayın. <a class="workflow-map-full" href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Tekrar oynatmadan alıcıyı düzeltin, olay kimliğiyle tekrarı önlemeyi doğrulayın. Alıcı yalnızca teslimat kimliğine göre eliyorsa elle tekrar sonraki etkiyi yineleyebilir.
2. **Entegrasyonlar → Web kancaları** içinde uç noktayı seçip **Teslimatlar** bölümünü açın. Gerekli **Tamamlanamadı** satırını tür, saat, yanıt/hata ve deneme sayısıyla bulun.
3. Onayı başarısız olsa bile olayın sonraki durumu değiştirip değiştirmediğini kontrol edin. Değiştirdiyse durumu koruyup tekrar engelleme kaydının yeni denemeyi karşılamasını sağlayın.
4. O satırda **Yeniden teslim et** seçeneğini seçin. Arayüz her durumda sunsa da ikinci teslimatın güvenli olduğundan emin değilseniz **Başarılı** satırını yinelemeyin.
5. **Yeniden teslimat sıraya alındı — Yeni bir teslimat denemesi planlandı.** bildirimini yalnızca planlama onayı sayın. Yol, sıfır denemeli yeni `whd_…` teslimatı oluştururken asıl `evt_…` kimliğini ve gövdeyi korur.
6. **Son teslimatlar** listesinin 1. sayfasını yenileyin. Yeni satır **Başarılı** veya planlı deneme gösterene kadar inceleyin. Alıcıdaki yeni teslimat kimliğiyle ilişkilendirin. Olay kimliğinin tekrar etki yaratmadığını doğrulayın.

Elle her yeniden teslimat olağan artan beklemeyle altı deneme alabilir. dosya.dev, uç noktanın dışarıya aşırı sayıda istek göndermesini önlemek için bu işlemi kişi başına beş dakikada 20 istekle sınırlar.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Yeniden teslimat için Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Başarısız web kancası olayını yeniden teslim edin” başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yeni teslimat kaydı asıl olayı düzeltilmiş alıcıya taşır. İzleme için teslimat kimliği değişir. Tekrarları önlemek için olay kimliği sabit kalır; sonraki sonuç bir kez oluşur.

**Yeniden teslim edilemedi**, güvenilir yeniden teslimat onayı dönmediğini belirtir. Geciken istek gereksiz tekrar kuyruğa almasın diye yeniden tıklamadan listeyi yükleyin.

**Yeni satır Bekliyor durumunda.** **Sonraki deneme** değerini okuyun. 2xx dışı yanıt veya on saniyelik zaman aşımı anlık başarı değil normal takvimi izler.

## İlgili rehberler

- [Web kancası oluşturun](/developers/webhook-create)
- [Teslimatları inceleyin](/developers/webhook-deliveries)
