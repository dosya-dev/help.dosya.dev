---
{
  "articleId": "hc-selection-clear-after-action",
  "locale": "tr",
  "revision": 1,
  "title": "Toplu işlemden sonra seçimi temizleyin",
  "summary": "Web dosya ve klasör seçimlerini temizleyin. Hangi tamamlanmış toplu işlemlerin seçimi temizlediğini öğrenip eski kimliklerin görünüm değişiminde taşınmasını önleyin.",
  "category": "files",
  "articleSlug": "selection-clear-after-action",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx ve apps/web/src/lib/bulk-run.ts kaynakları yerelde incelendi. Canlı işleyiş denenmedi; bu sürüm yayımlanmayı bekliyor.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "işlem sonrası seçimi temizleme",
    "çoklu dosya seçimi işlemleri",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "1844f133d4710147599fe69077290f8e7c8befc278670c54433b7b756d0b6f61"
}
---
Web Dosyalar sayfasında seçili dosyalar ve klasörler ayrı tutulur. Toplu işlem çubuğu birleşik sayıyı gösterir. Başka işlem başlatmadan seçim modundan çıkmak istediğinizde **Temizle** kullanın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" alt="Seçim temizleme akışı: Birleşik sayıyı inceleyin, Temizle seçin, eski seçim bağlamından çıkın. Sonraki zararsız seçimin birden başladığını doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Seçim temizleme akışı: Birleşik sayıyı inceleyin, Temizle seçin, eski seçim bağlamından çıkın. Sonraki zararsız seçimin birden başladığını doğrulayın. <a class="workflow-map-full" href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Taşıma, çöp kutusuna taşıma, kalıcı silme, geri yükleme ve diğer başarılı toplu akışlar sonuçlandığında seçim temizlenir. Klasör veya görünüm, kitaplık türü, arama sorgusu ya da etkin çalışma alanı değişince sayfa da seçimi temizler. Pencereyi iptal etmek, seçimi değiştirebilmeniz için özgün satırları seçili bırakabilir.

## Adımlar

1. İşlemden önce **_N_ öğe seçildi** sayısını okuyup vurgulu her dosya ve klasörü inceleyin.
2. Seçim modu görünürken onay penceresini tamamlayın veya iptal edin. İptal’in seçili kimlikleri değiştirdiğini varsaymayın.
3. Dosya ve klasör seçimlerini birlikte boşaltmak için toplu çubuğun sağındaki **Temizle** seçeneğini seçin.
4. Çubuğun kapandığını, her satır kutusunun veya kart vurgusunun seçili olmayan hâline döndüğünü doğrulayın.
5. Kesinlikle yeni seçim bağlamı istiyorsanız gezinme veya aramayı yalnızca temizledikten sonra yapın.
6. Zararsız tek satır seçin. Sonraki toplu işleme başlamadan önce yeni sayının 1’den başladığını doğrulayın.

Seçim sonradan temizlense bile çalışan toplu işlem iptal edilemeyebilir. Arayüzü temizlemek gönderilmiş istekleri geri almaz. Silme onay gerektirir; son durum görünene kadar öğeler zaten değişmiş olabilir. Geri alınabilir silmede Silindi bölümündeki **Geri yükle** kullanın. Kalıcı silme geri alınamaz.

## Beklenen sonuç

Önceki dosya veya klasörlerin hiçbiri vurgulu kalmaz. Toplu araç çubuğu kapanır. Sonraki seçilen satır, tamamlanan veya iptal edilen işlemden bağımsız yeni sayı başlatır.

## İlgili kılavuzlar

- [Birden fazla dosya seçin](/files/select-multiple-files)
- [Dosya seçimini temizleyin](/files/clear-file-selection)
