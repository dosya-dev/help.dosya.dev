---
{
  "articleId": "hc-webhook-rotate-secret",
  "locale": "tr",
  "revision": 1,
  "title": "Web kancası imzalama anahtarını yenileyin",
  "summary": "Web kancası imzalama anahtarını yenileyin, bir kez gösterilen yeni değeri hemen kopyalayın. Alıcıyı güncelleyip eski anahtar geçersiz olduktan sonra yeni imzayı doğrulayın.",
  "category": "developers",
  "articleSlug": "webhook-rotate-secret",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/webhooks/[id]/roll-secret.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/pages/api/internal/webhooks/retry.ts kaynaklarıyla yerel olarak incelendi. “Web kancası imzalama anahtarını yenileyin” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "web kancası anahtar yenileme",
    "Web kancası uç noktası yönetimi",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "557f905a376f769b4e9775c78fbc4dfdfaf0742d410f59556ceb4ddd97fec6bf"
}
---
Web kancası anahtar yenilemesi anlık geçiştir. Eski ve yeni anahtar birlikte geçerli olmaz. **Gizli anahtarı yenile** başarılı olunca önceki değer doğrulamada hemen geçersiz olur. Yenisi bir kez gösterilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" alt="Dört panel: anlık geçiş uyarısı, yenileme ve tek seferlik değeri kopyalama, yeni anahtarı dağıtma ve yeni imzalı testi doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: anlık geçiş uyarısını okuyun, yenileyip tek seferlik değeri kopyalayın, yeni anahtarı dağıtıp yeni imzalı testi doğrulayın. <a class="workflow-map-full" href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. dosya.dev üzerinde değiştirmeden alıcının gizli depolamasına ve dağıtım yoluna erişimi hazırlayın. İlgisiz alıcı değişikliklerini durdurup düşük trafik zamanı seçin. Yeni değer önceden bilinemez.
2. **Entegrasyonlar → Web kancaları** bölümünü açın, uç nokta URL’sini eşleştirip **Gizli anahtarı yenile** seçeneğini seçin. Rolde `manage_settings` olmalıdır. API erişim bilgisi **Tam erişim** ister.
3. **İmzalama anahtarını yenile** içinde `The old secret stops working immediately - update your receiver before rolling.` uyarısını okuyun. Yalnızca geçişi şimdi yapabilecek durumdaysanız **Gizli anahtarı yenile** seçeneğini seçin.
4. **İmzalama anahtarı** içinde yeni `whsec_…` değerini kopyalayıp güvenle saklayın. dosya.dev `Store it securely - you won't see it again.` bildirir. Pencere kapanınca geri alma sunmaz.
5. Alıcıyı güncelleyip dağıtın, eski değeri ayarlardan kaldırın. Bekleyen denemeler sonraki istekte uç noktanın güncel anahtarını okur; yeni anahtarla imzalı gelir.
6. **Deneme olayı gönder** seçeneğini seçip **Teslimatlar** bölümünü açın. **Başarılı** durumunu ve alıcıda yeni imzanın geçerli olduğunu doğrulayın. Normal işe dönmeden kısa geçiş aralığında gelen istekleri inceleyin.

Anahtar yenileme kişi başına saatte on istekle sınırlıdır. Denetim izi ve entegrasyon bildirimi uç noktayı ve işlemi yapanı belirtir ama hiçbir anahtarı saklamaz.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Anahtar yenileme için Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Web kancası imzalama anahtarını yenileyin” başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Alıcı tek seferlik yeni değerle imzalanmış teslimatları kabul eder, eski anahtarı reddeder. Yeni test ve sonraki denemeler güncel anahtarı kullanır. Desteklenmeyen çift anahtar süresi varsayılmaz.

**Gizli anahtar yenilenemedi**, doğrulanmış yeni değer dönmediğini belirtir. Mevcut alıcı ayarını koruyup uç noktayı yükleyin. İstek sıklığı sınırını kontrol ettikten sonra deneyin.

**Kopyalamadan pencere kapandı.** Değer geri alınamaz. Yeniden yenileyin, yeni anahtarı kopyalayıp alıcıyı hızla güncelleyin. Aradaki anahtar artık geçersizdir.

## İlgili rehberler

- [Web kancası oluşturun](/developers/webhook-create)
- [Teslimatları inceleyin](/developers/webhook-deliveries)
