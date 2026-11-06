---
{
  "articleId": "hc-desktop-open-from-tray",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev uygulamasını sistem tepsisi veya menü çubuğundan açın",
  "summary": "Senkronizasyon arka planda sürerken dosya.dev penceresini Windows/Linux sistem tepsisinden veya macOS menü çubuğundan açın ya da yeniden oluşturun.",
  "category": "desktop",
  "articleSlug": "desktop-open-from-tray",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/main/tray.ts, apps/desktop/src/main/index.ts, apps/desktop/src/main/window-show.ts, apps/desktop/src/main/window-reclaim.ts ve apps/desktop/src/main/window-reclaim.test.ts içinde yerel olarak incelendi. Üretimde yerel tepsi ortamları kontrol edilmedi.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "masaüstü tepsiden açma",
    "masaüstü gezinme ve bildirimler",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "55e7850db770091be3f89ba10ade9e5772cd91d5d258202b521c5150432502e5"
}
---
dosya.dev penceresini kapatmak normalde uygulamayı sonlandırmaz, gizler. Tepsi veya menü çubuğu simgesi pencereyi yeniden gösterebilir. Arayüz gizliyken de senkronizasyon durumunu yansıtır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" alt="Dört panel: ipucunu okuma, dosya.dev uygulamasını açma, beş dakikalık bellek boşaltmadan sonra pencereyi yeniden oluşturma, yalnızca süreci durdurmak için çıkma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Normal kapatma veya bellek boşaltma sonrası pencereyi tepsiden açın. dosya.dev uygulamasından çıkmayı süreci sonlandırmak için kullanın. <a class="workflow-map-full" href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Başlamadan önce**

- Windows/Linux sistem tepsisinde veya macOS menü çubuğunda **dosya** simgesini bulun.
- Linux masaüstü tepsi simgesini göstermiyorsa dosya.dev uygulamasını yeniden başlatmak, çalışan tek örnekten gizli pencereyi göstermesini veya yeniden oluşturmasını ister.

## Adımlar

1. Simge ipucunu kontrol edin. Durum yokken **dosya**, motor durum bildirdiğinde `dosya - _sync summary_` yazar.
2. Tepsi simgesine bir kez tıklayın veya menüsünden **dosya.dev'i aç** seçeneğini seçin. Windows çift tıklamayı da kabul eder.
3. Ana pencerenin görünüp odak almasını bekleyin. Gizli arayüz varsayılan beş dakikalık gecikmeden sonra bellek boşaltmak için kaldırıldıysa dosya.dev eski arayüzü geri getirmek yerine yeni pencere oluşturur.
4. Yeniden oluşturma sonrası hesabı ve çalışma alanını doğrulayın. Pencere geometrisi saklanır. Kimlik doğrulama ve ana süreçteki senkronizasyon motoru normal gizleme/bellek boşaltmada korunur.
5. Gerektiğinde tepsideki senkronizasyon denetimlerini inceleyin. Çift varsa **Senkronizasyonu sürdür** veya **Senkronizasyonu duraklat**, **Tümünü şimdi senkronize et** ve **Senkronizasyon klasörünü aç** görünür. **Dosya yükle** yükleme sayfasını açar.
6. Yalnızca süreç duracaksa **dosya.dev'den çık** kullanın. Görünür pencereyi kapatmak, tepsiyi destekleyen derlemeleri arka plana döndürür, çıkış akışını çalıştırmaz.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Tepsi veya menü çubuğundan ana pencere yeniden açıldıktan sonra dosya.dev masaüstü genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Yeniden oluşturulan veya gösterilen pencerenin istediğiniz açık oturumlu çalışma alanına döndüğünü doğrulayın. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

dosya.dev görünür olur, gösterme olayından sonra senkronizasyon durum deposunu yeniler. Beş dakikalık gizli pencere temizliği arayüzü yok etse bile arka plan senkronizasyonu sürmüş olabilir.

Pencereyi kapatınca simge yoksa dosya.dev uygulamasını yeniden başlatın. Windows ve Linux’ta tek örnek işleyicisi çalışan süreçten pencereyi göstermesini veya yeniden oluşturmasını ister. macOS normal etkinleştirme yolunu kullanır.

## İlgili rehberler

- [Masaüstü sistem tepsisini kullanın](/desktop/desktop-system-tray)
- [Masaüstü güncellemelerini denetleyin](/desktop/desktop-check-updates)
