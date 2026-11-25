---
{
  "articleId": "hc-desktop-sync-local-disk-space",
  "locale": "tr",
  "revision": 3,
  "title": "Yerel disk alanı azaldığında masaüstü senkronizasyonunu kurtarın",
  "summary": "Yetersiz disk alanı nedeniyle duran indirmeyi kurtarın. Dosya baytlarına ek 256 MiB dosya.dev payı ayırın, yeniden deneyin ve son yerel dosyayı doğrulayın.",
  "category": "desktop",
  "articleSlug": "desktop-sync-local-disk-space",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/remote-client.ts ve apps/desktop/src/renderer/pages/SyncPage.tsx üzerinden yerelde kaynak kodu incelendi. Az alan sonrası kurtarma üretimde tekrarlanmadı.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "masaüstü senkronizasyonu yerel disk alanı",
    "masaüstü senkronizasyon hata ayrıntıları",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "9bc1c8383f32bd0a156f5e470c9a16706a07f423cfe93f73e3704df6b0caab28"
}
---
dosya.dev indirmeden önce boş alanı kontrol eder. Hedef birimde indirme ve 256 MiB güvenlik payı için yer olmalıdır. Toplu işlem başlamadan önce tüm indirme işlemlerinin toplamı için alan gerekir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" alt="Az alan için dört adım: gereksinimi kaydedin, çifti duraklatın, veriyi silin veya başka birime taşıyın, indirilen dosyayı doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gösterilen gereksinim dosya.dev için 256 MiB payı zaten içerir. İndirmeyi doğrulamadan önce hedef birimden veri silin veya başka birime taşıyın. <a class="workflow-map-full" href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Etkilenen çifti veya dosyayı **Senkronizasyon** bölümünde bulun. Ön kontroldeki tam mesaj: **Diskte yeterli boş alan yok. Boş: {freeMB} MB, gereken: yaklaşık {needMB} MB. Senkronizasyona devam etmek için alan açın.** Bu kontrol indirmelere uygulanır. Yalnızca yükleme yapan işlem yerel hedef kopyası gerektirmez.

İndirme sırasında, işleme kaldığı yerden devam edebilmek için veri aynı klasörde bulunan ve adı `.dosya-sync-tmp` ile biten geçici bir dosyaya yazılır. Yanında bir `.meta` yardımcı dosyası da tutulur. İndirme tamamlanınca geçici dosya yeniden adlandırılarak son konumuna taşınır. Senkronizasyon çifti çalışmaya başladığında dosya.dev sahipsiz geçici öğeleri temizler. Yine de hem son dosya hem de geçici işlemler için aynı hedef birimde alan gerekir.

## Adımlar

1. Masaüstü hatasından senkronizasyon yolunu, indirme boyutunu, bildirilen boş megabaytı ve yaklaşık gereken megabaytı kaydedin.
2. Alan açılırken ek bulut değişiklikleri yeni indirmeler yaratmasın diye etkilenen çifti duraklatın.
3. Hedef birimde gözden çıkarılabilir veriyi silin veya başka birime taşıyın. Bildirilen gereksinim kadar alan bırakın. Bu tutar dosya.dev için 256 MiB payı içerir.
4. Birim genişletilemiyorsa çift için **Kaldır** seçeneğini seçin. Daha küçük bulut klasörü veya daha kapsamlı dışlamalarla ekleyin. Kaldır yerel veya bulut dosyalarını silmez.
5. Çifti sürdürün. Listedeki tüm hataları yeniden denemek için tek **Yeniden dene** kontrolünü seçin. Kayıtlı başarısız dosya listesi yoksa **Şimdi senkronize et** kullanın.
6. Son yerel dosyanın açıldığını ve boyutunun bulut dosyasının boyutuyla eşleştiğini doğrulayın. Yalnızca geçici veri olarak kalmadığını kontrol edin.

Bazı ağ dosya sistemlerinde işletim sistemi boş baytları bildiremez. dosya.dev erken alan kontrolünü atlar. Yazma daha sonra alttaki dosya sisteminin mesajıyla yine başarısız olabilir.

## Beklenen sonuç

Hedefte yeterli disk alanı olunca indirme tamamlanır. Görünür dosya geçici indirme durumunun yerini alır, normal şekilde açılır ve disk alanı sorunu giderilir.

Toplu işlem sırasında alan yine azalırsa çifti duraklatıp minimumdan fazla alan açın. Kapasite ayırmadan hatayı tekrar tekrar temizlemek kalan indirmeleri engellenmiş bırakabilir.

## İlgili kılavuzlar

- [Senkronizasyon sorunlarını tanılayın](/desktop/sync-issues)
- [Çakışmaları çözün](/desktop/sync-conflicts)
