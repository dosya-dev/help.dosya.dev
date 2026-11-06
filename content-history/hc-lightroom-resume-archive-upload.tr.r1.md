---
{
  "articleId": "hc-lightroom-resume-archive-upload",
  "locale": "tr",
  "revision": 1,
  "title": "Kesilen Lightroom arşiv yüklemesine devam edin",
  "summary": "Kesilen Lightroom asıl arşivini 23 saatlik oturum süresinde sürdürün. Tamamlanan parçaları güvenle atlayıp saklanan boyutu ve sonuç sayılarını doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-resume-archive-upload",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua, apps/lightroom/tests/archive_test.lua ve apps/lightroom/tests/upload_test.lua üzerinden yerel kaynak incelemesi yapıldı. Kesilen Lightroom arşiv yüklemesine devam etme üretimde denenmedi. Bu revizyon yayımlanmayı bekliyor. 2026-10-23 tarihli dar kaynak kontrolünde apps/lightroom/dosya.lrdevplugin/Info.lua dosyasındaki hizmet adının dosya Archive (originals), apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua dosyasındaki kök alan etiketinin Folder in dosya olduğu doğrulandı. Yalnızca bu alıntılanan denetimler düzeltildi. Oturum davranışı değişmedi. Üretimde yükleme yapılmadı.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom arşiv yüklemesine devam et",
    "Lightroom dışa aktarma ve arşivleme",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe86fac8e362a6705bcc11c6f2d4ec93dcc05ddbcca4ee1f4acf88ee4a696135"
}
---
**dosya Archive (originals)** dışa aktarma hizmeti, görüntü oluşturmak yerine asıl dosyaları doğrudan okur. Tek istek sınırından büyük asıllar; kaynak yolu, bayt boyutu ve değiştirme zamanı ile tanımlanan çok parçalı oturum kullanır. Sonraki aynı dışa aktarma eksik parçalarla devam edebilir.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" alt="Kesilen kaynağı koruyan, 23 saat içinde yeniden başlatan, arşiv özetini okuyan ve dosya adıyla boyutunu doğrulayan dört adım." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kesilen kaynağı koruyan, 23 saat içinde yeniden başlatan, arşiv özetini okuyan ve dosya adıyla boyutunu doğrulayan dört adım. <a class="workflow-map-full" href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Kesilen aslı aynı yolda, aynı boyut ve değiştirme zamanıyla koruyun. Bu değerleri değiştirmek bilerek farklı yükleme kimliği başlatır.
2. Lightroom Classic’te **Export** penceresini açıp **dosya Archive (originals)** hizmetini seçin. Aynı **Folder in dosya** ve XMP yardımcı dosyası seçimini koruyun.
3. Kayıtlı oturum 23 saat boşta kalmadan dışa aktarmayı yeniden başlatın. Eklenti dosya.dev’den oturum durumunu sorup kabul edilmiş parçaları atlar.
4. Her asıl başarı veya adı belirtilen hata bildirene kadar Lightroom’u çalıştırın. Eksik yerel baytlar, boş yükleme yerine **Could not read the local file (…)** hatasına yol açar.
5. **dosya archive** özetini okuyun: **Archived _ files, skipped _ already in dosya, failed _.** Sanal kopyaları ve denenmeyen fotoğrafları ayrıca bildirir.
6. dosya.dev’de aslın tam adını ve saklanan bayt boyutunu doğrulayın. Sunucu ve yerel boyut farklıysa tamamlanma yolu **Size check failed** ile sonucu reddeder.

50 MiB ve altı normalde tek istekle yüklenir. Belleğe alınmış gövde kullanan Lightroom oturumu bu sınırı 8 MiB’ye indirebilir. Daha büyükler çok parçalı yüklenir. Aynı ad ve boyutla mevcut asıl atlanır. XMP yardımcı dosyası ise düzenlemeler boyutu koruyabildiğinden yalnızca kayıtlı SHA-256 da eşleşiyorsa atlanır.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Kesilen Lightroom arşiv yüklemesine devam etme referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Kesilen Lightroom arşiv yüklemesine devam etme referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Uyumlu, kesintiye uğramış çok parçalı yükleme, kabul edilen parçaları göndermeden devam eder. Tamamlanınca kayıtlı oturumu temizler. Değişmemiş tamamlanmış asıllar atlanır. Yerel kaynaklar değişmez. Özet, seçilen her fotoğrafın sonucunu açıklar.

Süresi dolmuş, başarısız, eksik veya eşleşmeyen oturum yeni yükleme başlatır. Tekrar çalıştırmak kota, kimlik doğrulama ve grubu durduran hataları aşmaz. Yeni dışa aktarmadan önce bildirilen nedeni giderin.

## İlgili rehberler

- [Lightroom yayımlamayı ayarlama](/integrations/lightroom-configure-publish-service)
- [Kesilen yüklemeye devam etme](/uploading/progress-and-states)
