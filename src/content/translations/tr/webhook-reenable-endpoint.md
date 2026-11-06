---
{
  "articleId": "hc-webhook-reenable-endpoint",
  "locale": "tr",
  "revision": 1,
  "title": "Art arda hatalardan sonra web kancasını yeniden açın",
  "summary": "Otomatik kapatılan web kancası alıcısını yeniden açmadan düzeltip deneyin. Sonra yalnızca sonraki sistemin ihtiyaç duyduğu hatalı olayları tekrar teslim edin.",
  "category": "developers",
  "articleSlug": "webhook-reenable-endpoint",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/api/src/pages/api/webhooks/[id]/test.ts, apps/web/src/pages/integrations/webhooks.tsx kaynaklarıyla yerel olarak incelendi. “Art arda hatalardan sonra web kancasını yeniden açın” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "web kancası uç noktasını yeniden etkinleştirme",
    "Web kancası uç noktası yönetimi",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c11bccfb1a0fa506879587a4c04f329b4c7d84c6844d366e145ad267337c621"
}
---
dosya.dev, art arda 15 başarısız teslimat denemesinden sonra web kancasını otomatik kapatır. Önce alıcıyı doğrulayın. Test yolu normal olay trafiğini açmadan kapalı uç noktayı çağırabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" alt="Dört panel: kapalı alıcıyı düzeltme, kapalıyken test gönderme, Başarılı durumunu doğrulama ve yeni olaylar için Yeniden etkinleştir seçme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: kapalı alıcıyı düzeltin, kapalıyken test gönderin, Başarılı durumunu doğrulayıp yeni olaylar için Yeniden etkinleştir seçin. <a class="workflow-map-full" href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Etkilenen alanda **Entegrasyonlar → Web kancaları** bölümünü açın. **Devre dışı** durumundaki, **Art arda oluşan hatalar nedeniyle otomatik kapatıldı** yazan kartı bulun. Hata sayısını ve kapatma saatini not edin.
2. DNS, TLS, yönlendirme, imza doğrulama, kalıcı kuyruk ve yanıt yolunu düzeltin. URL açık HTTPS kalmalı; alıcı on saniyede 2xx dönmelidir.
3. Hâlâ kapalıyken **Deneme olayı gönder** seçeneğini seçin. dosya.dev imzalı `file.uploaded` örneği oluşturup **Deneme olayı gönderildi — Sonucu aşağıdaki teslimat günlüğünden kontrol edin.** bildirir.
4. **Teslimatlar** bölümünü açıp yeni satırın **Başarılı** olmasını bekleyin. Bildirim yalnızca oluşturmayı kanıtlar. **Bekliyor**, **Tamamlanamadı**, `Error` veya 2xx dışı yanıt alıcının hazır olmadığını belirtir.
5. **Yeniden etkinleştir** seçeneğini seçin. Sunucu uç noktayı etkin yapar, `consecutive_failures` alanını temizler, `disabled_at` alanını kaldırır ve **Web kancası yeniden etkinleştirildi** bildirir.
6. Abone olunan kontrollü bir olay tetikleyip yeni teslimatın **Başarılı** olduğunu doğrulayın. Etkinleştirmek eski **Tamamlanamadı** satırlarını canlandırmaz veya tekrar oynatmaz; ayrı inceleyin.

Hata eşiği uç nokta genelindeki denemeleri sayar. Birden çok bozuk olay, tek olay altı denemesini tüketmeden 15’e ulaşabilir. Başarılı test etkin hata kaydını temizler ama kapalı uç noktayı kendiliğinden açmaz.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Yeniden etkinleştirme için Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Art arda hatalardan sonra web kancasını yeniden açın” başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yeni trafik başlamadan alıcı başarılı imzalı istekle doğrulanır. Uç nokta temiz hata durumuyla **Etkin** olur. Yalnızca açıkça yeniden teslim edilen geçmiş olaylar tekrar çalışır.

**Yeniden etkinleştirilemedi**, uç noktayı kapalı bırakır. Kartı yükleyin, rolde `manage_settings` hâlâ bulunduğunu doğrulayıp tekrar tekrar test göndermeden yeniden deneyin.

**Uç nokta yeniden kapanıyor.** En son yanıt durumunu veya iletim hatasını inceleyin. Temel alıcı hatası düzelene kadar yeniden açmayı durdurun.

## İlgili rehberler

- [Web kancası oluşturun](/developers/webhook-create)
- [Teslimatları inceleyin](/developers/webhook-deliveries)
