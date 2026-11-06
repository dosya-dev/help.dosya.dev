---
{
  "articleId": "hc-extension-save-selection",
  "locale": "tr",
  "revision": 1,
  "title": "Web sayfasından seçili metni kaydedin",
  "summary": "Seçili web metnini başlık ve kaynak bağlamıyla metin dosyasına kaydedin. Bir milyon karakterle sınırlı sonucu dosya.dev üzerinde doğrulayın.",
  "category": "extension",
  "articleSlug": "extension-save-selection",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/extension/src/entrypoints/popup/components/Actions.tsx, apps/extension/src/lib/background/menus.ts, apps/extension/src/lib/capture/selection.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/lib/background/handlers.ts üzerinden 2026-10-14 tarihinde yerelde kaynak kodu incelendi. “Web sayfasından seçili metni kaydedin” için üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save"
  ],
  "keywords": [
    "uzantı seçim kaydetme",
    "tarayıcı uzantısı iş akışları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "a9ce9898daba4a2468f515579d5af46c88f6bb67dfbdf2122f99ebf1ecb3da54"
}
---
Seçim yakalama düz metni sayfa başlığı ve kaynak URL adresiyle saklar. HTML, görsel, renk veya sayfanın görsel biçimlendirmesini korumaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" alt="Dört panel: web metnini seçme, Save selection seçimi, metin dosyasını bekleme ve Title, Source ile içeriği doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sayfa bağlamıyla sınırlı düz metin seçimi kaydedin. Üretilen metin dosyasını dosya.dev üzerinde inceleyin. <a class="workflow-map-full" href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Saklanacak hassas olmayan tam metni seçin. Yalnızca boşluk içeren seçim kaydedilemez.
2. **Save to dosya** penceresini açıp **Saving to** hedefini doğrulayın. **Save selection** seçeneğini seçin. Yardım metni **Select text on the page first** der.
3. Ya da seçili metne sağ tıklayıp **Save selection to dosya** seçeneğini seçin. Genel kısayol da boş olmayan seçimi kaydeder.
4. **Select some text first** yanıtında desteklenen sayfada görünür metni yeniden seçip bir kez deneyin.
5. Üretilen `<page title>.txt` satırının bitmesini bekleyin. İçerik 1.000.000 karakterde kesilir.
6. Dosyayı açıp tam biçimi doğrulayın: `Title: <document title>`, `Source: <page URL>`, bir boş satır, ardından yakalanan metin.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Save selection ve seçilen hedefi gösteren Save to dosya penceresi." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Save selection ayrı biçimlendirme veya önizleme adımı olmadan bağlamlı metin dosyası oluşturur. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Seçilen hedefte sayfa başlığı, URL adresi ve seçili metni içeren tek `.txt` dosyası bulunur. İçerik düz metin kalır ve bir milyon karakter sınırına uyar.

Genel kısayol seçim bulamazsa görünür ekran görüntüsü yakalar. Çıktının belirsiz olmaması gerekiyorsa adı belirtilen **Save selection** işlemini kullanın.

## İlgili kılavuzlar

- [Uzantıyı bağlayın](/extension/install-and-connect)
- [Tarayıcıdan kaydedin](/extension/save-from-browser)
