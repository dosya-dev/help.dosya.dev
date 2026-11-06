---
{
  "articleId": "hc-webhook-send-test",
  "locale": "tr",
  "revision": 1,
  "title": "Deneme web kancası gönderin",
  "summary": "dosya.dev imzalı file.uploaded örneğini gönderip alıcıyı ve Son teslimatlar bölümünü inceleyin. Kuyruğa alınan test ile başarılı yanıtı ayırt edin.",
  "category": "developers",
  "articleSlug": "webhook-send-test",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/pages/api/webhooks/[id]/test.ts, apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts kaynaklarıyla yerel olarak incelendi. “Deneme web kancası gönderin” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "web kancası deneme gönderme",
    "Web kancası uç noktası yönetimi",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "ea8aed8dfafd656fc1a0a3ba1fb93926526334c35cf85ab6453acbf829c3a695"
}
---
Test gerçek imzalı web kancası teslimatıdır. Ancak hemen görünen bildirim alıcı başarısını değil oluşturmayı doğrular. Sonuç satırını ve alıcı günlüğünü teslimat kanıtı olarak kullanın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" alt="Dört panel: Deneme olayı gönder ile sabit imzalı örnek oluşturma, planlama onayını ayırt etme, Son teslimatlar bölümünü açma ve alıcı sonucunu doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: Deneme olayı gönder ile sabit imzalı örneği oluşturun, planlama onayını ayırt edin, Son teslimatlar bölümünü açıp alıcı sonucunu doğrulayın. <a class="workflow-map-full" href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Entegrasyonlar → Web kancaları** bölümünü açın, alanı seçip tam URL’den uç noktayı bulun. `manage_settings` izinli rol gerekir. Uç nokta kapalıyken de test yolu kullanılabilir.
2. Alıcıyı güvenli kimlikleri kaydedip güncel imzalama anahtarını doğrulamaya hazırlayın. Testte tam gövdeyi veya imzayı günlüğe yazmayın.
3. **Deneme olayı gönder** seçeneğini seçin. dosya.dev `file.uploaded` olayını `file_id: "test_file"`, `name: "test.txt"`, `size: 12`, `folder_id: null`, `version: 1`, `is_new_version: false`, `test: true` ile oluşturur.
4. **Deneme olayı gönderildi — Sonucu aşağıdaki teslimat günlüğünden kontrol edin.** bildirimini okuyun. Bu, `whd_…` satırı oluşup ilk denemenin planlandığını belirtir. Uç noktanın 2xx döndüğünü iddia etmez.
5. **Son teslimatlar** bölümünü açıp yeni `file.uploaded` satırını inceleyin. Alıcıda `X-Dosya-Event-Id` ve `X-Dosya-Delivery-Id` değerlerini eşleştirin. **Başarılı**, 2xx yanıtı ve beklenen deneme sayısını arayın.
6. Satır **Bekliyor** ise tekrar tekrar test göndermek yerine **Sonraki deneme** değerini izleyin. **Tamamlanamadı** ise kayıtlı yanıt/iletim hatasını düzeltin. Sonra tek kontrollü test üretip uçtan uca doğrulayın.

Her test normal altı denemelik takvimi izleyebilir ve uç nokta sağlık hatalarına sayılır. dosya.dev test oluşturmayı kişi başına beş dakikada 20 istekle sınırlar.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Deneme web kancası için Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Deneme web kancası gönderin” başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Tek imzalı örnek alıcıda görünür ve **Başarılı** durumuna **Son teslimatlar** içinde ulaşır. Sabit `test_file` yükü gerçek yüklemeden açıkça ayrılır. Günlüklere gizli değer girmez.

**Deneme yapılamadı**, dosya.dev uygulamasının test isteğini oluşturamadığını belirtir. Dönen hatayı okuyup izin/istek sınırını doğrulayın. Satır yokluğunu alıcı hatası saymayın.

**Satır Hata gösteriyor.** Alıcıda DNS, TLS, açık HTTPS doğrulaması, yönlendirme veya zaman aşımını inceleyin. İletim hatasında HTTP durumu yoktur.

## İlgili rehberler

- [Web kancası oluşturun](/developers/webhook-create)
- [Teslimatları inceleyin](/developers/webhook-deliveries)
