---
{
  "articleId": "hc-extension-capture-visible-page",
  "locale": "tr",
  "revision": 3,
  "title": "Uzantıyla görünür sayfayı yakalayın",
  "summary": "Tarayıcıda sayfanın görünen bölümünün ekran görüntüsünü alın. 50 MiB üzerindeki dosyalar için gereken devam edilebilir yüklemenin neden reddedildiğini öğrenin. Tamamlanan PNG dosyasını Recent saves bölümünden doğrulayın.",
  "category": "extension",
  "articleSlug": "extension-capture-visible-page",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/extension/src/entrypoints/popup/components/Actions.tsx, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/capture/screenshot.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/entrypoints/background.ts, apps/api/src/pages/api/upload/file.ts üzerinden 2026-10-14 tarihinde yerelde kaynak kodu incelendi. “Uzantıyla görünür sayfayı yakalayın” için üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "uzantı görünür sayfa yakalama",
    "tarayıcı uzantısı yakalama ayrıntıları",
    "dosya.dev yardım",
    "tarayıcı dosya yükleme"
  ],
  "sourceRevision": 5,
  "sourceHash": "2dfa8bd9f4f17e039104da1de783b5621a53f1e6c4ed1f13785ff39552dcd2c6"
}
---
Görünür sayfa yakalama **Save visible screenshot** seçeneğini seçtiğiniz andaki tarayıcı görünüm alanını aynen kaydeder. Uzantı PNG dosyasını hemen kuyruğa alır. Kaydetmeden önce sayfayı düzenleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" alt="Dört panel: görünür alanı hazırlama, Saving to doğrulama, Save visible screenshot seçimi ve 50 MiB üstü kaldığı yerden sürdürülebilen yükleme reddi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Görünür alanı ve hedefi hazırlayın. Bir kez yakalayın. Boyut sınırını aştığı için reddedilen tek istekle yüklemeyi tamamlanmış PNG dosyasından ayırın. <a class="workflow-map-full" href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Görselde bulunmaması gereken menüleri, çerez bildirimlerini, hesap ayrıntılarını veya özel katmanları kapatın. Sayfayı saklamak istediğiniz tam görünüme kaydırın.
2. **Save to dosya** penceresini açın. Hesap e-postasını ve **Saving to** çalışma alanı/klasörünü okuyun. Hedef yanlışsa yakalamadan önce **Choose a folder** ile değiştirin.
3. **Save visible screenshot** seçeneğini seçin. Pencerede macOS için **Cmd Shift S**, diğerlerinde **Ctrl Shift S** görünür. Ancak kısayol önce seçili metni kaydeder. Sayfada seçim etkinse düğmeyi kullanın.
4. Aynı alanı yeniden yakalamak yerine kuyruk satırının bitmesini bekleyin. Tek istekli yükleme yolu 50 MiB üstü PNG için **Files over 50 MB use /api/upload/init and the resumable upload** reddi verir. Kısıtlı tarayıcı sayfasında **This page cannot be captured** bildirilir.
5. Üretilen PNG dosyasını **Recent saves** altında bulun. Adı `<page title> YYYY-MM-DD HH.MM.png` biçimindedir. Güvensiz dosya adı karakterleri kısa çizgi olur. Kullanılamaz başlık `untitled` olur.
6. Tamamlanmış satırı açıp PNG dosyasını hazırladığınız görünümle karşılaştırın. Tarayıcı bildirimi **Saved to dosya** de diyebilir. Safari doğrulaması pencerede yapılır.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Saving to hedefini ve görünür ekran görüntüsü işlemini gösteren Save to dosya penceresi." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Pencere görünür alanı doğrudan kuyruğa alır. Ayrı ekran görüntüsü önizlemesi göstermez. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Tamamlanan PNG yakalamadan önce seçilmiş hedefte **Recent saves** üzerinden açılır. Yalnızca görünür alanı içerir. Üretilen zaman damgalı adı ve tek kuyruk sonuç kaydı vardır.

Satırda **Waiting for network** yazıyorsa yakalamayı kuyrukta bırakın. İşlemi sonlandıran hata sonrası yeni yakalama oluşturmak yerine satırdaki **Retry now** seçeneğini kullanın.

## İlgili kılavuzlar

- [Tarayıcıdan kaydedin](/extension/save-from-browser)
- [Kaydetme klasörü seçin](/extension/extension-save-folder)
