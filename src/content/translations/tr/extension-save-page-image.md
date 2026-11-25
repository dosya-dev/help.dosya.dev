---
{
  "articleId": "hc-extension-save-page-image",
  "locale": "tr",
  "revision": 3,
  "title": "Web sayfasından seçtiğiniz görseli dosya.dev'e kaydedin",
  "summary": "Önce hedefi seçin. Sayfada Save image to dosya seçeneğini kullanın. Yalnızca istenirse kaynak iznini çözün. Tamamlanan görseli doğrulayın.",
  "category": "extension",
  "articleSlug": "extension-save-page-image",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/extension/src/lib/background/menus.ts, apps/extension/src/lib/capture/capture.ts, apps/extension/src/entrypoints/page.content.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx üzerinden 2026-10-14 tarihinde yerelde kaynak kodu incelendi. “Belirli web sayfası görselini dosya.dev üzerine kaydedin” için üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "uzantı sayfa görseli kaydetme",
    "tarayıcı uzantısı yakalama ayrıntıları",
    "dosya.dev yardım",
    "tarayıcı dosya yükleme"
  ],
  "sourceRevision": 5,
  "sourceHash": "058be25f21659fed0234c32be4ea70a47baafd291fb0bd0bdf0483bbc22ef655"
}
---
Web görseli, pencerede önceden kaydedilmiş hedefe sağ tık menüsünden kaydedilir. Bu menü işlemi sırasında uzantı görsel önizlemesi veya hedef seçici göstermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" alt="Dört panel: Saving to ayarlama, Save image to dosya seçme, izin bildirimindeki tüm sunucuları inceleme ve tamamlanan görseli karşılaştırma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sağ tık menüsünden önce hedefi seçin. Birlikte gösterilen her engellenen sunucuyu inceleyin. Oluşan görseli doğrulayın. <a class="workflow-map-full" href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Save to dosya** penceresini açın. Sayfaya dönmeden önce **Saving to** değerini ayarlayın.
2. Kaydetmek istediğiniz görsele sağ tıklayıp **Save image to dosya** seçeneğini seçin. Tarayıcı hemen arka plan sürecinden kaynağı alıp kuyruğa koymasını ister.
3. Doğrudan alma engellenirse pencereyi yeniden açın. **A site blocked saving an image** bildirimindeki virgülle ayrılmış her sunucuyu inceleyin. **Allow** gösterilen tüm HTTP(S) kaynaklarını birlikte ister. Beklenmeyen sunucu varsa **Not now** ile kapatın.
4. Mevcut satırın yüklenmesini bekleyin. 50 MiB kuyruk sınırı üstündeki görsel **Larger than 50 MB** ile durur. **Not now** engellenen satırı başarısız bırakır.
5. Üretilen adı okuyun. dosya.dev görsel URL adresinin kullanılabilir son bölümünü tercih eder. Yoksa sayfa başlığını içerik türünden çıkarılan uzantıyla birleştirir.
6. Tamamlanan **Recent saves** satırını açın. Boyutları ve görünür içeriği seçtiğiniz kaynakla karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Sayfa görselini sağ tık menüsünden kaydetmeden önce seçilen hedefi gösteren Save to dosya penceresi." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Pencere kayıtlı hedefi, web sayfasının sağ tık menüsü görsel kaynağını sağlar. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Tek görsel dosyası önceden seçilen hedefte tamamlanan satırdan açılır. İsteğe bağlı izin kurulumda tüm siteleri değil, bildirimde incelenen sunucu listesini kapsar.

Kaydedilen öğe sayfadaki görselden farklıysa site ekran boyutuna göre değişen veya kilitli bir kaynak sunuyor olabilir. Silmeden veya yeniden yakalamadan önce tamamlanan gerçek dosyayı karşılaştırın.

## İlgili kılavuzlar

- [Tarayıcıdan kaydedin](/extension/save-from-browser)
- [Kaydetme klasörü seçin](/extension/extension-save-folder)
