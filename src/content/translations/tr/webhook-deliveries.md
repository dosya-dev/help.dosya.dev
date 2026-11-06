---
{
  "articleId": "hc-webhook-deliveries",
  "locale": "tr",
  "revision": 1,
  "title": "Web kancası teslimatlarını inceleyip yeniden teslim edin",
  "summary": "Web kancası durumunu, yanıt ayrıntılarını, yeniden deneme zamanını ve kimliklerini okuyun. Alıcı hizmetini düzelttikten sonra güvenle yeniden teslim edin.",
  "category": "developers",
  "articleSlug": "webhook-deliveries",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 kaynak incelemesi. Teslimat alanları, arayüz etiketleri, sayfalama, deneme aralıkları, zaman aşımı, yanıt kaydı, yeniden teslimat, istek sınırları ve otomatik kapatma apps/web/src/pages/integrations/webhooks.tsx; apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts; apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/deliver.unit.test.ts; apps/api/src/lib/webhooks/retry.ts; apps/api/src/lib/webhooks/retry.unit.test.ts; apps/api/src/pages/api/internal/webhooks/retry.ts ile doğrulandı. Yalnızca yerel kaynak kanıtı kullanıldı; üretim isteği yapılmadı.",
  "related": [
    "hc-webhook-events",
    "hc-webhook-signature",
    "hc-webhook-troubleshoot"
  ],
  "keywords": [
    "web kancası teslimat günlüğü",
    "web kancası yeniden deneme",
    "web kancası yeniden teslimat",
    "web kancası başarısız durumu",
    "web kancası zaman aşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "df1f66ae3c7a76f1be503c95aac1d1917e0893d73dfb02ec094720be7809770a"
}
---
Teslimat günlüğü dosya.dev uygulamasının ne denediğini, sonraki deneme zamanını ve alıcı yanıtını gösterir. Olay üretimi sorununu ağ, imza veya uygulama hatasından ayırın. Elle yeniden teslim etmeden alıcıyı düzeltin.

## Adımlar

[Entegrasyonlar → Web kancaları](https://app.dosya.dev/integrations/webhooks) açın. Doğru alanı etkinleştirip uç noktada **Teslimatlar** seçeneğini seçin. **Son teslimatlar**, sayfa başına on satırı şu sütunlarla gösterir:

- **Olay**, abone olunan `event_type` değeridir; örneğin `file.uploaded`.
- **Oluşturulma tarihi**, teslimat kaydının eklenme zamanıdır.
- **Durum**: **Bekliyor**, **Başarılı** veya **Tamamlanamadı**.
- **Yanıt**, HTTP durumunu; kayıtlı iletim hatasında `Error`, henüz sonuç yoksa `-` gösterir.
- **Deneme sayısı**, ilk dâhil tamamlanan istekleri sayar.
- **Sonraki deneme**, yalnızca başarısız teslimat beklerken doludur.

Kayıtlı hata veya yanıt parçasını okumak için **Yanıt** hücresine gelin. dosya.dev en fazla ilk 500 yanıt karakterini tutar. `ok` gibi küçük, tarafsız gövde döndürün. Onayda belirteç, kişisel veri, yığın izi veya istek yükünü yansıtmayın.

Her giden istek `X-Dosya-Event-Id` ve `X-Dosya-Delivery-Id` taşır. Tutulan teslimatın otomatik denemeleri aynı kimlikleri kullanır. Elle **Yeniden teslim et**, asıl olay kimliğini ve JSON yükünü koruyup yeni teslimat kimliği oluşturur. İki yol da güvenli olsun diye iş etkilerinin tekrarını olay kimliğiyle önleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" alt="dosya.dev web kancası satırından alıcı düzeltme, yeniden teslimat ve tekrarları önleyen doğrulamaya uzanan sorun giderme haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce olay ve teslimat kimliklerini alın. Kayıtlı hatayı giderin; aynı olayın işi ikinci kez başlatmadığını doğrulayın. <a class="workflow-map-full" href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Otomatik yeniden denemeler

200–299 arasındaki her HTTP durumu başarıdır. 2xx dışı yanıt, ağ hatası, reddedilen uç nokta URL’si veya **10 saniyede** bitirmeyen alıcı başarısız deneme sayılır. dosya.dev izinli tek HTTPS yönlendirmesini izleyebilir. Diğer yönlendirme 2xx dışı hata kalır.

**Toplam altı deneme** vardır. İlk anlık deneme başarısız olunca sonrakiler **30 saniye, 2 dakika, 10 dakika, 1 saat ve 6 saat** sonra planlanır. Kuyruk ve ağ süreyi uzatabilir. Altıncı hata sonrası teslimat **Tamamlanamadı** olur; sonraki denemesi yoktur.

Uç nokta, olayları arasında art arda 15 başarısız denemeden sonra **Devre dışı** olur. Tek başarı hata serisini sıfırlar. Kartta **Art arda oluşan hatalar nedeniyle otomatik kapatıldı** varsa önce alıcıyı düzeltip **Yeniden etkinleştir** seçeneğini seçin. Bu sayacı temizler ama kaçırılan ürün olaylarını geriye dönük teslim etmez.

## Başarısız denemenin nedenini bulun

1. Olay/teslimat kimliğini, olay türünü, HTTP yanıtını ve kayıt saatini sorun kaydına kopyalayın. İmzayı ve imzalama anahtarını dışarıda bırakın.
2. Teslimat kimliğini alıcı erişim günlüğüyle eşleştirin. İstek yoksa genelde DNS, TLS, açık adres doğrulaması, güvenlik duvarı veya zaman aşımı sorununa işaret eder.
3. 4xx için imza ayrıştırmayı ve alıcı yolu/kimlik doğrulama ara katmanını inceleyin. 5xx için uygulama hatasını düzeltip yeniden deneyin.
4. İşleyicinin dokunulmamış gövdeyi okuyup JSON ayrıştırmadan `X-Dosya-Signature` doğruladığından emin olun.
5. Yükü yalnızca kontrollü testte tekrar oynatın. Olumsuz testte bilerek geçersiz imza kullanın. Satır yeşil olsun diye üretimde doğrulamayı asla atlamayın.
6. Alıcının 2xx öncesi tekrar engelleme kaydını ve kuyruktaki işi kalıcı saklamasını sağlayın.

**Teslimatlar** açılamıyorsa yönetim o alanda üyelik ve `manage_settings` izni ister. REST API ayrıca tam erişim bilgisi ister; yoksa `API key scope 'full' required` döndürür.

## Düzeltmeden sonra yeniden teslim edin

Etkilenen satırda **Yeniden teslim et** seçeneğini seçin. **Yeniden teslimat sıraya alındı** bildirimi yeni teslimat kaydı oluştuğunu belirtir. Henüz alıcının kabulünü kanıtlamaz. 1. sayfaya dönüp **Son teslimatlar** listesini yenileyin ve yeni satırı arayın. Başarıda 2xx yanıtı ve tek deneme olmalıdır.

REST sırası:

```bash
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries?page=1&per_page=25" \
  -H "Authorization: Bearer $DOSYA_API_KEY"

curl --fail-with-body --silent --show-error --request POST \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries/$DOSYA_DELIVERY_ID/redeliver" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

Liste uç noktası `page` kabul eder. `per_page` değerini **10–100** aralığına sınırlar; varsayılan 25’tir. Eksik uç nokta `Webhook not found`, ona ait olmayan teslimat `Delivery not found` döndürür. Elle yeniden teslimat **kişi başına 300 saniyede 20 çağrı** kabul eder. Aşılırsa `Retry-After` ile 429 dönebilir.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Özel web kancalarının teslimat geçmişini içermeyen dosya.dev Zapier kurulum ekranı." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Özel web kancası teslimat durumu ayrı Zapier sayfasında değil, **Entegrasyonlar → Web kancaları** altındadır. <a href="/screenshots/zapier-setup-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yeni teslimat **Başarılı** olur. Alıcı günlüğü olay/teslimat kimliğiyle eşleşir; sonraki durum bir kez değişir. İlk hatalı satırı kanıt olarak tutun. Web kancasını silmek uç noktayı ve tüm teslimat geçmişini kalıcı olarak kaldırır.

## İlgili rehberler

- [Abone olay türlerini seçin](/developers/webhook-events)
- [İşlemeden önce imzayı doğrulayın](/developers/webhook-signatures)
- [Web kancası teslimat hatalarında sorun giderin](/troubleshooting/webhooks)
