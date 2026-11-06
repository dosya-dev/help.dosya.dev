---
{
  "articleId": "hc-mobile-live-photo-view",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde Live Photo görüntüleyin",
  "summary": "Eşlenmiş Live Photo’yu mobilde dokunarak veya 400 ms basılı tutarak oynatın. Sessiz tek oynatmayı ve eksik eşleme bağlamını öğrenin.",
  "category": "files",
  "articleSlug": "mobile-live-photo-view",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/stages/LivePhotoStage.tsx, apps/mobile/src/files/livePhotos.ts, apps/mobile/src/files/FileRow.tsx üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobil Live Photo görüntüleme",
    "mobil medya görüntüleme",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "70fc52239f115fc537bf6e5455c3a3f8a3cbd139c94507e78d1714d5829335c5"
}
---
dosya.dev, yalnızca liste satırı sabit görselin eş videosunu belirtiyorsa Live Photo gösterir. Sabit görsel hemen görünür. Hareket katmanı yalnızca oynarken bağlanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" alt="Dosyalarda Canlı rozeti, sabit görsel, 400 ms basılı tutma/CANLI dokunması, sessiz hareket ve çift denetimiyle Live Photo akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sabit görseli listeden açıp **Canlı** rozetini doğrulayın. 400 ms basılı tutun veya **CANLI** düğmesine dokunun. Sessiz hareketi izleyip çifti doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Görsel ızgarası, eş videoyu sabit görselin altında gizler. Liste, görseli **Canlı** rozetiyle gösterir. Hemen altına girintili **Live Photo videosu** satırı koyar.

## Adımlar

1. Doğru alanda **Dosyalar** sekmesini açıp **Canlı** işaretli görseli bulun.
2. Eş video kimliği görüntüleyiciye gitsin diye sabit görseli listeden açın.
3. Yüklenince görsele 400 milisaniye basılı tutun.
4. Sessiz hareketi izlemek için tutmayı sürdürün. Bırakmak hemen duraklatır.
5. Ya da **CANLI** düğmesine dokunup baştan bir kez oynatın.
6. Listeye dönüp sabit görselin **Live Photo videosu** satırıyla doğru çifti oluşturduğunu doğrulayın.

### Oynatma davranışı

Hareket sessizdir, döngüye girmez. Her oynatmada sıfırdan başlar. Yerel oynatıcı bitişi dinleyip otomatik sabit görsele döner. Video `contain` kullanır. Görsel veya hareket sahneyi doldurmak için kırpılmaz.

Derin bağlantı, bildirim veya aramadan açmak klasörün eşleme bağlamını vermeyebilir. Ayrıntı uç noktası `live_video_id` taşımadığından sunucuda başka yerde eş olsa bile normal görsel sahnesi gösterilir.

### Eksik veya yanlış hareket

**Canlı** rozeti ve eş video satırı yoksa ikisinin de çalışma alanında olduğunu doğrulayın. Görseli klasör listesinden açın. Ayrı kısa video yüklemek yetmez. API dosya kimliklerini eşlemiş olmalıdır.

Görseli görüntüleyiciden çöp kutusuna taşımak **Fotoğrafı sil?** ve **Live Photo videosu da silinsin mi?** sorularını gösterir. **Videoyu sakla** veya **İkisini de sil** seçeneğini bilinçli olarak seçin. Silme oynatmadan ayrıdır.

## Beklenen sonuç

Sabit görsel hemen açılır. 400 ms basılı tutmak veya **CANLI** düğmesine dokunmak hareketi bir kez sessiz oynatır. Bırakmak veya oynatmanın tamamlanması sabit görsele döndürür. Eşlenmemiş veya bağlamsız açılış normal görsel önizlemesi olarak kalır.

## İlgili rehberler

- [Medya önizlemelerini kullanma](/files/media-preview-controls)
- [Mobilde indirme](/files/mobile-download-file)
