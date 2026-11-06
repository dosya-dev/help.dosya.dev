---
{
  "articleId": "hc-preview-refresh-new-version",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyayı değiştirdikten sonra önizlemeyi yenileyin",
  "summary": "Aynı adlı yüklemeden sonra önizlemeyi yenileyin, En yeni satırını seçin. Bilerek seçilen eski sürümü güncellenmemiş içerikle karıştırmayın.",
  "category": "files",
  "articleSlug": "preview-refresh-new-version",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/versions.ts kaynakları yerel olarak incelendi. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "yeni sürüm önizlemesini yenileme",
    "dosya önizleme sorun giderme ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc2917eb1629e4751827672f0c52111e4788e905f323396f1c1d6b872c31c086"
}
---
Aynı adlı başka dosya yüklemek mevcut dosya kaydında yeni sürüm oluşturur. Görüntüleyici sürümleri en yeniler önce yükler, en yeni satırı **En yeni** olarak işaretler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" alt="Yeni sürüm önizleme akışı: Dosyalar listesini yenileyin, asıl satırı açın, En yeni sürümünü seçin. Değişen içeriği ve sürüm numarasını doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yeni sürüm önizleme akışı: Dosyalar listesini yenileyin, asıl satırı açın, En yeni sürümünü seçin. Değişen içeriği ve sürüm numarasını doğrulayın. <a class="workflow-map-full" href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Ham ve PDF önizleme URL’leri seçili sürümü içerir. **Sürümler** sekmesinde bilerek eski sürüm seçtiyseniz liste yenilenince en yeni duruma dönmenin en açık yolu kapatıp açmaktır.

## Adımlar

1. Dosyayı değiştirmeyi bitirip yükleme başarısını bekleyin. Önizlemeyi yalnızca yeni sürüm var olduktan sonra yenileyin.
2. Mevcut sürüm seçimi yenilenen listeyle karışmasın diye açık görüntüleyiciyi kapatın.
3. Boş alanın **Yenile** menüsüyle Dosyalar listesini veya sayfayı yenileyin. Aynı asıl dosya satırını açın.
4. **Sürümler** açıp **En yeni** rozetli ilk satırı seçin.
5. Sürüm numarasını, yükleme saatini, boyutu ve bilinen içerik değişikliğini doğrulayın.
6. Eski içerik kalıyorsa yüklemenin adı çakışma nedeniyle değiştirilmiş ayrı bir dosya yerine bu dosyada sürüm oluşturduğunu kontrol edip bir kez daha yenileyin.

Eski satırda **Geri yükle** seçmek yazma işlemidir. Geçmiş içeriği güncel yapar, zararsız yenileme olarak kullanılamaz. Eski sürümü yalnızca seçmek salt okunurdur. Önbellekteki güncel önizleme dosya ve sürümle anahtarlanır. Sürüm numarası doğru artırıldığında farklı bir kaynak URL’si kullanılır.

## Beklenen sonuç

Yeniden açılan görüntüleyici En yeni satırını ve yeni içeriğini gösterir. Eski sürümler seçilebilir kalır. Yalnızca önizleme yenilemek için geri yükleme veya ek yükleme gerekmez.

## İlgili rehberler

- [Dosya önizleyin](/files/preview-files)
- [Desteklenmeyen önizlemeleri ele alın](/files/preview-unsupported-download)
