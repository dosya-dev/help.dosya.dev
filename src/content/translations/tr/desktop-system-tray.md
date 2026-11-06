---
{
  "articleId": "hc-desktop-system-tray",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev sistem tepsisini kullanın",
  "summary": "Tepsiden tüm çiftlerin durumunu okuyun. Duraklatma, sürdürme, senkronizasyon, klasör, yükleme ve pencere işlemlerini kullanıp sonucu uygulamada doğrulayın.",
  "category": "desktop",
  "articleSlug": "desktop-system-tray",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/desktop/src/main/tray.ts, apps/desktop/src/main/sync-status-summary.ts ve testleri üzerinden yerelde kaynak kodu incelendi. Üretim derlemelerinde tepsi işlemleri yeniden kontrol edilmedi.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "masaüstü sistem tepsisi",
    "masaüstü uygulama yaşam döngüsü",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "87524cc9f0a510a2cd0330c764ae97f591cb83a1a290fe5bad7e01393fea5921"
}
---
dosya.dev tepsi veya menü çubuğu simgesi ayarlanmış her senkronizasyon çiftini özetler. Tüm motor ve tekil klasörler için hızlı kontroller sunar. Etkin çalışma alanı veya masaüstü oturumu seçmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" alt="dosya.dev tepsisi: genel özeti okuyun, çift etiketi ve durumunu eşleştirin, kontrolü çalıştırın, uygulamada doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Amaçlanan senkronizasyon kontrolünü çalıştırmak için tepsi özetini ve çift etiketlerini kullanın. Aynı durumu Senkronizasyon sayfasında doğrulayın. <a class="workflow-map-full" href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Windows bildirim alanında, macOS menü çubuğunda veya Linux masaüstü ortamının tepsisinde dosya.dev simgesini bulun. Bir tıklama ana pencereyi açar. Windows çift tıklamayı da destekler.

## Adımlar

1. Tepsi menüsünü açın. İşlemden önce devre dışı **Senkronizasyon: {summary}** satırını okuyun.
2. İlgili çifti bulmak için her **workspaceName/remoteFolderName - {status}** kaydını inceleyin.
3. Motor için **Senkronizasyonu duraklat** veya **Senkronizasyonu sürdür** seçeneğini seçin. Bir tur istemek için **Tümünü şimdi senkronize et** seçeneğini seçin.
4. Eşleştirilen yolu açmak için **Senkronizasyon klasörünü aç** seçeneğini kullanın. Ya da uygulamanın **Yükle** yolunu açıp oradan dosya seçmek için **Dosya yükle** seçeneğini seçin.
5. Ana pencereyi öne getirmek için **dosya.dev'i aç** seçeneğini seçin veya tepsi simgesine tıklayın.
6. Uygulamada **Senkronizasyon** bölümünü açın. Aynı çift durumunu, başarısız dosya sayısını veya sürdürülen etkinliği doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Sistem tepsisini kullanma: etkin çalışma alanını ve masaüstü gezintisini gösteren dosya.dev masaüstü uygulaması." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Sistem tepsisini kullanma: etkin çalışma alanını ve masaüstü gezintisini gösteren dosya.dev masaüstü uygulaması. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Çift etiketleri **Senkronize edildi**, **Senkronize ediliyor…**, **Duraklatıldı**, **Hata**, **Bekliyor**, **Çevrimdışı**, **İşlem gerekiyor** ve **İzin gerekiyor** durumlarını içerir. Özetler bakım duraklatması, hatalar, çevrimdışı çiftler, işlem gereken klasörler, senkronize edilen/edilmeyen dosyalar, duraklatılmış çiftler veya **Tümü senkronize edildi** durumunu bildirebilir. İpucu `dosya - {summary}` biçimindedir.

Menü en fazla saniyede bir yeniden oluşturulur. Hızla değişen sayı kısa süre Senkronizasyon sayfasının gerisinde kalabilir. **dosya.dev'den çık** istemciyi durdurur. Pencereyi kapatmak veya gizlemek farklı işlemdir.

## Beklenen sonuç

İstenen tepsi işlemi amaçlanan çifti veya genel motoru etkiler. Ana Senkronizasyon sayfası yenilendikten sonra aynı temel durumu doğrular.

Tepsi sayısı Senkronizasyon bölümünden kısa süre farklıysa en az bir saniye bekleyip menüyü yeniden açın. Durum değişikliklerinde saniyede bir oluşturma sınırı vardır. Planlanan yeniden oluşturma en yeni durumu kullanır.

## İlgili kılavuzlar

- [Masaüstü uygulamasını kurun](/desktop/install-and-sign-in)
- [Masaüstü senkronizasyonunu tanılayın](/desktop/sync-issues)
