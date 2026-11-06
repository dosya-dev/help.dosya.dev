---
{
  "articleId": "hc-extension-page-permission-denied",
  "locale": "tr",
  "revision": 1,
  "title": "Reddedilen sayfa iznini çözün",
  "summary": "Desteklenmeyen sayfayı engellenen görsel sunucularından ayırın. İzin bildirimindeki her kaynağı inceleyin. Eşleşen başarısız satırları güvenle yeniden deneyin.",
  "category": "extension",
  "articleSlug": "extension-page-permission-denied",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/extension/src/lib/permissions.ts, apps/extension/src/lib/capture/capture.ts, apps/extension/src/entrypoints/page.content.ts, apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx, apps/extension/src/entrypoints/background.ts, apps/extension/wxt.config.ts üzerinden 2026-10-14 tarihinde yerelde kaynak kodu incelendi. “Reddedilen sayfa iznini çözün” için üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "uzantı sayfa izni reddedildi",
    "tarayıcı uzantısı sorun giderme ayrıntıları",
    "dosya.dev yardım",
    "tarayıcı dosya yükleme"
  ],
  "sourceRevision": 5,
  "sourceHash": "04326dc9061845992692949a72280339dd169a5510dbbe2bad4d57259afeb918"
}
---
Sayfa yakalama hatası ve engellenen görsel erişimi farklı durumlardır. Yalnızca engellenen HTTP veya HTTPS görsel akışı kaynak izni isteği sunar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" alt="Dört panel: hatayı okuma, bildirimdeki tüm engellenen sunucuları inceleme, tam listeye izin verme ve yeniden denenen görselleri doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Desteklenmeyen sayfaları engellenen görsellerden ayırın. Pencere tüm HTTP kaynaklarını birlikte istemeden önce tam sunucu listesini inceleyin. <a class="workflow-map-full" href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Başarısız satırı veya bildirimi okuyun. **This page cannot be captured**, güncel tarayıcı veya dahili sayfanın uzantıya içerik veremediğini belirtir.
2. Bu kısıtlı sayfa mesajında uygunsa normal HTTP veya HTTPS sayfasına geçin. Genel site erişimini değiştirmek tarayıcıya ait sayfaları yakalanabilir yapmaz.
3. Sağ tıkla görsel kaydetme engellenince pencereyi yeniden açıp **A site blocked saving an image. Allow dosya to read images from `<hosts>`?** bildirimini bulun. Virgülle ayrılmış birkaç kayıtlı sunucu adı olabilir.
4. Görünen her sunucunun kaydetmek istediğiniz görsele ait olduğunu doğrulayın. **Allow**, bildirimdeki tüm kaynakları tek tarayıcı izin işlemiyle ister. **Not now**, kayıtlı listenin tamamını kapatır ve satırları başarısız bırakır.
5. İzin sonrası onaylı listedeki görsel kaynaklarıyla eşleşen engellenmiş satırların yeniden denenmesini bekleyin. Tarayıcı kurtarma için açıkça gerektirmiyorsa sayfayı yeniden yüklemeyin veya elle tüm site erişimi vermeyin.
6. Tamamlanan satırı açıp beklenen görseli doğrulayın. `data:`, `blob:` veya uzantı URL adresi bu HTTP kaynak izni istemini alamaz.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Kaydetme yeteneklerini ve dışlanan hesap işlemlerini listeleyen dosya.dev uzantı yetkilendirme ekranı." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Hesap yetkilendirmesi, engellenen görsel isteği sonrası istenen isteğe bağlı site kaynağı izninden ayrıdır. <a href="/screenshots/extension-consent-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Gösterilen HTTP(S) kaynak listesi yalnızca **Allow** seçilince istenir. Eşleşen satırlar yeniden denenebilir. Desteklenmeyen tarayıcı sayfası **This page cannot be captured** ile tanımlı kalır.

Kurulu uzantı zaten `activeTab`, scripting ve dosya.dev API/uygulama sunucusu erişimine sahiptir. Kurulumda isteğe bağlı tüm site erişimi istenmez.

## İlgili kılavuzlar

- [Tarayıcı uzantısını yeniden bağlayın](/extension/extension-reconnect)
- [Uzantı izinlerini inceleyin](/extension/extension-permissions)
