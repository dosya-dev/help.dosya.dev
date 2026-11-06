---
{
  "articleId": "hc-lightroom-archive-xmp-sidecars",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom asıllarıyla XMP yardımcı dosyalarını arşivleyin",
  "summary": "Asıl fotoğraf baytlarını güncel XMP yardımcı dosyalarıyla arşivleyin. Atlama kontrollerini inceleyip eşlenen Lightroom klasör ağacını dosya.dev’de doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-archive-xmp-sidecars",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua, apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua ve apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua üzerinden yerel kaynak incelemesi yapıldı. Lightroom asıllarıyla XMP yardımcı dosyalarını arşivleme işlemi üretimde denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom XMP yardımcı dosyası arşivle",
    "Lightroom dışa aktarma ve arşivleme",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "151bd87f51595f634878b3c85d7a13679282d1545f2363f074e0b7bb06881e5d"
}
---
**dosya Archive (originals)** dışa aktarma hizmeti, görüntü oluşturmayı atlayıp her ana fotoğrafın kaynak yolunu okur. **Include XMP sidecar files** açıksa gerçekten mevcut olan bitişik `.xmp` dosyasını da yükler. Sanal kopyalar aynı ana aslı paylaştığından atlanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" alt="Lightroom asıllarıyla XMP arşivlemenin dört adımı: dosya Archive originals ve doğru çalışma alanını seçin. Folder in dosya ayarını yapıp Include XMP sidecar files seçili bırakın. Mevcut XMP için aynı içerik gerektiren atlama kuralını seçin. Eşlenen dosya.dev klasöründe her aslı ve güncel XMP’yi doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “dosya Archive originals ve doğru çalışma alanını seçin” ile başlar. “Eşlenen dosya.dev klasöründe her aslı ve güncel XMP’yi doğrulayın” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Lightroom Classic Export kutusunda **dosya Archive (originals)** seçeneğini seçin. Bağlantının doğru çalışma alanına gittiğini doğrulayın.
2. **Folder in dosya** ayarını belirleyin. Varsayılanı **Lightroom Originals** olur. **Include XMP sidecar files** seçili kalsın.
3. Mevcut dosyayı atlama ayarını seçin. Asıllar ad ve boyut; XMP yardımcı dosyaları aynı içerik özeti gerektirir.
4. Mevcut `.xmp` yenileniyorsa önce karşılaştırın. dosya.dev’deki eski yardımcı dosyayı yeniden adlandırın veya kaldırın. Arşiv asıl adı korur, üzerine yazamaz.
5. Son **dosya archive** özetinde arşivlenen, zaten mevcut, başarısız, sanal kopya ve denenmemiş sayılarını, gruplandırılmış hataları okuyun.
6. Eşlenen dosya.dev klasöründe ilgili her aslı ve güncel `.xmp` dosyasını doğrulayın. Eski adını önce boşalttığınız yenilenmiş yardımcı dosyayı da kontrol edin.

Yerel dosyalar hiçbir zaman taşınmaz veya silinmez. Yardımcı dosya yoksa ikinci yükleme eklenmez. Asıl dosya adları korunur. Adı dolu olan değişmiş yardımcı dosya, aynı içerik olarak atlanmaz. Yeniden adlandırılmış kopya oluşturulmadığını açıklayan mesajla başarısız olur. Art arda üç ağ hatasından sonra kalan fotoğraflar denenmedi olarak bildirilir. Yeniden dışa aktarılabilir.

## Beklenen sonuç

Başarılı her sanal olmayan ana fotoğrafın aslı, aynı baytlarla eşlenen yoldadır. Bulutta henüz bulunmayan, içeriği aynı olan veya hedefte adı boşaltılmış her yardımcı dosyanın sonucu açıklanır. Özet **Your local files were not changed.** ile biter.

## İlgili rehberler

- [Lightroom yayımlamayı ayarlama](/integrations/lightroom-configure-publish-service)
- [Kesilen yüklemeye devam etme](/uploading/progress-and-states)
