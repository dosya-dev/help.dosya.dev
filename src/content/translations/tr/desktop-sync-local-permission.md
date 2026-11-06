---
{
  "articleId": "hc-desktop-sync-local-permission",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü senkronizasyonunda yerel izin hatasını giderin",
  "summary": "Kaybolan macOS klasör iznini okunamayan dosyadan ayırın. Gerekli erişimi geri sağlayın. Düzeltilen masaüstü yolunun yeniden senkronize olduğunu doğrulayın.",
  "category": "desktop",
  "articleSlug": "desktop-sync-local-permission",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/desktop/src/main/sync/bookmarks.ts, apps/desktop/src/main/sync/index.ts ve apps/desktop/src/renderer/pages/SyncPage.tsx üzerinden yerelde kaynak kodu incelendi. macOS izin kurtarma üretimde yeniden denenmedi.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "masaüstü senkronizasyonu yerel izin",
    "masaüstü senkronizasyon hata ayrıntıları",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "e2f5c538ac8bd670a9bf1017e560d3b55c4ec4304c25602e116cc3260c6e2bc8"
}
---
macOS klasör izni sorununun kurtarma yolu, kilitli veya okunamayan dosyadan farklıdır. İşletim sistemi izinlerini değiştirmeden önce çiftin durumunu ve başarısız öğe mesajını okuyun.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" alt="Yerel erişim için dört adım: çift iznini dosya hatasından ayırın, kayıp izni yeniden seçin, düzeltip Yeniden dene kullanın ve doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tam durumu izleyin. Listedeki her nedeni düzeltin. Çiftin Yeniden dene kontrolünü kullanıp hedef dosyayı doğrulayın. <a class="workflow-map-full" href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Yalıtılmış macOS kurulumunda **İzin gerekiyor** ve **macOS bu klasöre erişim için yeniden izin istiyor.** görünebilir. İşlem **Klasörü yeniden seç** olur. Normal erişim hataları **N dosya senkronize edilmedi** altında görünür. Satır yerel yolu, hatayı ve yeniden deneme durumunu içerir.

Öğeyi açık tutabilecek düzenleyicileri, medya uygulamalarını, yedekleme araçlarını veya güvenlik tarayıcılarını kapatın. Belirli yol ve işletim sistemi reddi saptanana kadar geniş disk erişimi vermeyin.

## Adımlar

1. **Senkronizasyon** bölümünü açın. Çiftte **İzin gerekiyor** mu yazıyor, yoksa başarısız dosya listesinde tek dosya mı var belirleyin.
2. **İzin gerekiyor** için **Klasörü yeniden seç** seçeneğini seçin. Özgün klasöre veya taşındıysa/yeniden adlandırıldıysa yeni konumuna izin verin.
3. Okunamayan öğede onu açık tutan süreci kapatın. İşletim sisteminde oturum açan hesap için masaüstü uygulamasının okuma veya yazma erişimini geri sağlayın.
4. Çifti yeniden açın. Aktarımlar sürmeden önce görünen yerel kökün amaçlanan yol olduğunu doğrulayın.
5. Her satırın **yeniden denenecek** veya **yeniden denenmeyecek** durumunu okuyun. Listedeki her nedeni düzeltin. Ardından tüm hataları sıfırlayıp yeniden denemek için çiftin tek **Yeniden dene** kontrolünü seçin.
6. Çiftin **İzin gerekiyor** durumundan çıktığını veya başarısız satırın temizlendiğini kontrol edin. Hedefteki dosyayı doğrulayın.

macOS klasör yer imi akışı dışında, erişilemeyen kök **Sync folder not found: <path>** olarak görünebilir. Çifti yeniden oluşturmadan önce sürücünün bağlı, klasörün mevcut olduğunu doğrulayın.

## Beklenen sonuç

Masaüstü süreci seçilen yolu yeniden okuyabilir veya yazabilir. Çift özgün eşleştirmesiyle sürer. Önceden engellenen öğe amaçlanan hedefe ulaşır.

Aktarım yolları erişim hatalarını aynı şekilde sınıflandırmaz. Büyük dosya ve canlı izleyici dalları `permission` veya `EPERM` içeren mesajları kalıcı olarak işaretleyebilir. Diğer yollar daha dar yükleme hatası sınıflandırıcısı kullanır. Satırın **yeniden denenecek** veya **yeniden denenmeyecek** etiketi esas alınır. Düzeltmeden sonra çiftin **Yeniden dene** işlemi listedeki kalıcı satırları bile sıfırlar.

## İlgili kılavuzlar

- [Senkronizasyon sorunlarını tanılayın](/desktop/sync-issues)
- [Çakışmaları çözün](/desktop/sync-conflicts)
