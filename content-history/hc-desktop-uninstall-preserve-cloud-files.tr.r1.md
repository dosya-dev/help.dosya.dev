---
{
  "articleId": "hc-desktop-uninstall-preserve-cloud-files",
  "locale": "tr",
  "revision": 1,
  "title": "Bulut dosyalarını koruyarak masaüstü uygulamasını kaldırın",
  "summary": "Bulut ve yalnızca yerel dosyaları doğrulayın. Her çifti kaldırın. Ardından Windows, macOS veya Linux veri tutma davranışını bilerek uygulamayı kaldırın.",
  "category": "desktop",
  "articleSlug": "desktop-uninstall-preserve-cloud-files",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/desktop/electron-builder.yml, apps/desktop/src/main/sync/index.ts ve apps/desktop/src/renderer/pages/SyncPage.tsx üzerinden yerelde kaynak kodu incelendi. Üretimde hiçbir kurulum kaldırılmadı.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "masaüstü uygulamasını kaldırma bulut dosyalarını koruma",
    "masaüstü uygulama yaşam döngüsü ayrıntıları",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "b0c294fa3c3715d2f76de93027f0f9475a0c76f0e550e00878d98fce760b5945"
}
---
dosya.dev uygulamasını kaldırmak bulut silme isteği göndermez veya senkronize klasörleri silmez. Önce yalnızca yereldeki çalışmayı koruyun. Etkin senkronizasyon çiftlerini kaldırın. Sonra işletim sisteminin uygulama kaldırma adımlarını izleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" alt="Güvenli kaldırma: çiftleri ve hataları listeleyin, bulutu webde doğrulayın, dosyaları silmeden çiftleri kaldırın, bulut yollarını tekrar kontrol edin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Her çifti kaydedin. Bulutu bağımsız doğrulayın. Dosyaları silmeden eşleştirmeleri kaldırın. Uygulamayı kaldırdıktan sonra webden tekrar kontrol edin. <a class="workflow-map-full" href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Her çift için **Sorunlar** bölümünü inceleyin. Önemli yüklemelerin bitmesini bekleyin. Yerine koyamayacağınız bulut kopyalarını web uygulamasından yol, boyut ve okunabilir içerikle doğrulayın. Başarısız veya yalnızca yereldeki her öğeyi senkronizasyon kökünün dışına kopyalayın.

Senkronizasyon sayfasında şu belirtilir: **Senkronizasyon çiftini kaldırdığınızda senkronizasyon durur, ancak iki taraftaki dosyalar silinmez.** Yeniden kurulumda kalan ayarların sürmesini engellemek için tercih edilen yol budur.

## Adımlar

1. Her senkronizasyon çiftini, yerel kökünü, bulut hedefini, modunu ve **N dosya senkronize edilmedi** altında gösterilen dosyaları listeleyin.
2. Web uygulamasını açın. Önemli bulut nesnelerini masaüstü istemcisinden bağımsız doğrulayın.
3. Yalnızca yereldeki veya başarısız öğeleri dosya.dev tarafından yönetilmeyen klasöre yedekleyin.
4. Her çiftin menüsünden **Kaldır** seçeneğini seçin. Yerel ve bulut dosyalarının kendi konumlarında kaldığını doğrulayın.
5. dosya.dev uygulamasını işletim sisteminin normal uygulama kaldırma akışıyla kaldırın.
6. Web uygulamasında yeniden oturum açıp aynı bulut yollarını doğrulayın. Kalan yerel klasörleri yeniden kurulum sonrası kullanıp kullanmayacağınıza karar verin.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Bulut dosyalarını koruyarak masaüstü uygulamasını kaldırma: dosya.dev masaüstü genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Bulut dosyalarını koruyarak masaüstü uygulamasını kaldırma: dosya.dev masaüstü uygulamasının genel bakış sayfası. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Windows NSIS kaldırıcı, oturum bilgileri, çift ayarları ve yerel senkronizasyon indeksi dâhil `%APPDATA%/dosya` klasörünü siler. Senkronizasyon klasörlerine dokunmaz. macOS ve Linux paketleri eşdeğer otomatik hesap verisi silme istemez. Ayarlar diskte kalabilir.

## Beklenen sonuç

Çifti ve uygulamayı kaldırmak bulut dosyalarını silmediğinden erişilebilir kalırlar. Yerel senkronizasyon klasörleri de kalır. Windows dosya.dev uygulama verilerini temizler. macOS veya Linux tutabilir.

Kaldırmadan önce bulut dosyası eksikse durun. Yerel kopyadan veya başarısız öğe kayıtlarından kurtarın. İstemciyi kaldırmak hizmete hiç ulaşmamış yüklemeyi tamamlayamaz.

## İlgili kılavuzlar

- [Masaüstü uygulamasını kurup oturum açın](/desktop/install-and-sign-in)
- [Masaüstü güncellemelerini denetleyin](/desktop/desktop-check-updates)
