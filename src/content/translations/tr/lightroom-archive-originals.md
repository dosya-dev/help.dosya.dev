---
{
  "articleId": "hc-lightroom-archive-originals",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom asıllarını dosya.dev’de arşivleyin",
  "summary": "Lightroom asıllarını aynı baytlarla, XMP yardımcı dosyalarıyla ve eşlenen klasörlerle dosya.dev’de arşivleyin. Yinelenenleri doğrulayın, büyük yüklemelere devam edin.",
  "category": "integrations",
  "articleSlug": "lightroom-archive-originals",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde kaynak incelemesi yapıldı. Üretime asıl dosya yüklenmedi. İddialar apps/lightroom/README.md, apps/lightroom/dosya.lrdevplugin/Info.lua, apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua, apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua, apps/lightroom/tests/archive_test.lua, apps/lightroom/tests/upload_test.lua ve apps/lightroom/tests/final_fix_test.lua ile kontrol edildi. Şekiller, müşteri dosyalarını göstermeden doğrulanmış akışı açıklar.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom asıllarını arşivle",
    "Lightroom dışa aktarma ve arşivleme",
    "asıl dosya arşivi",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "409022d93aafc411fea773447bd02830fb570048c899663cc819fc1095c4e10a"
}
---
**dosya Archive (originals)** dışa aktarma hizmeti, her kaynak dosyayı doğrudan diskten okur. Aynı baytları dosya.dev’de saklar. Lightroom’un görüntü oluşturma işlemi, katalog düzenlemeleri, adlandırma önayarları, keskinleştirme, filigran ve üstveri dışa aktarma ayarları bu kopyayı yeniden yazmaz.

<figure class="help-screenshot"><a href="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp"><img src="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp" alt="Lightroom Export ayarlarından eşlenen dosya.dev klasörlerine, yinelenen dosya kontrollerine ve son sayılara asıl dosya arşivleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Asıl dosya hizmetini seçin. Hedefi ve atlama kurallarını doğrulayın. Seçilen her kaynak dosyayı son tamamlanma sayılarıyla doğrulayın. <a href="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Lightroom Classic 10 veya yenisi gerekir. Eklenti ücretsizdir. Bağlı dosya.dev planındaki depolama alanını kullanır.
- **File → Plug-in Manager → dosya.dev** üzerinden bağlanın. Onay için klasörle kısıtlanmamış ve `upload_files`, `create_folders`, `create_share_links` izinlerine sahip üye gerekir. Lightroom, o çalışma alanına sabitlenmiş tam erişimli anahtar alır.
- Arşivlenen dosyaları inceleyene kadar bağımsız yedek tutun. İşlem yerel asılları taşımaz veya silmez. Ancak geri yükleme testi değil, yükleme akışıdır.

Otomatik Lua testleri ve gerçek API ile uçtan uca testler arşiv motorunu doğrular. Proje, eklentinin henüz Lightroom içinde denenmediğini belirtir. Küçük, önemsiz bir seçimle başlayıp saklanan baytları inceleyin.

## Adımlar

1. Arşivlenecek fotoğrafları seçip Lightroom’un **Export** kutusunu açın.
2. **Export To** için **dosya Archive (originals)** seçeneğini seçin. Hizmet asıl biçimi ve videoyu kabul eder. Görüntü oluşturma ve dosya dönüştürme bölümleri gizlidir.
3. **dosya archive** altında **Folder in dosya** ayarını belirleyin. Boşsa `Lightroom Originals` kullanılır.
4. Katalog düzenlemeleri yardımcı dosyalara yazılıyorsa **Include XMP sidecar files** ayarını açık bırakın. Asıl dosya aynı baytlarla saklandığından yalnızca katalogdaki düzenlemeleri içermez.
5. Tekrar dışa aktarırken **Skip files already in dosya (same name and size)** ayarını açık tutun. Asıllar ad ve bayt boyutu eşleşince atlanır. XMP yardımcı dosyaları yalnızca boyut ve SHA-256 içeriği eşleşince atlanır.
6. **Export** işlemini başlatıp Lightroom’u çalışır tutun. Hedef, seçili kökün altında katalogdaki en üst klasörden başlayarak kaynak yapısını eşler. Örneğin: `Lightroom Originals/Photos/2026/Wedding`.
7. Son **dosya archive** kutusunu okuyun: `Archived X files, skipped Y already in dosya, failed Z.` Atlanan sanal kopyaları, denenmeyen fotoğrafları, gruplandırılmış hataları ve **Your local files were not changed.** mesajını ayrıca bildirir.
8. dosya.dev’de hedefi açıp adları ve bayt boyutlarını yerel asıllarla karşılaştırın. Sanal kopya, ana fotoğrafla aynı kaynak dosyayı kullandığından atlanır.

Normal tek istekli yükleme sınırı 50 MiB’dir. 1 MiB üzerindeki dosyalar, isteği diskten 1 MiB parçalarla akıtır. 1 MiB ve altı belleğe alınmış gövde kullanır. Sunucu akışlı gövdeyi HTTP `411` ile reddederse Lightroom, geçerli oturumda 8 MiB’ye kadar belleğe alınmış tek istekli yüklemeye geçer. Daha büyükleri devam edilebilir çok parçalı yüklemeyle gönderir. Etkin sınır üzerindeki çok parçalı dosyaların oturumu, en fazla 23 saat boşta kalana kadar korunur. Yeniden denemede gelen parçalar sorulur, yalnızca eksikler gönderilir ve tamamlanan bayt sayısı kontrol edilir.

<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Asıl dosya arşivleme hizmetini galeri yayımlamadan ayıran Lightroom entegrasyonu görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Arşiv için aynı baytları saklayan özel asıl dosya dışa aktarıcısını kullanın. `dosya.dev` yayımlama hizmeti, ayrı çıktı ayarlarıyla galeri kopyaları oluşturur. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Başarılı her kaynak, eşlenen dosya.dev yolunda asıl adı ve tam bayt boyutuyla görünür. İsteğe bağlı yardımcı dosyalar asıllarının yanında durur. Tekrar dışa aktarmada doğrulanmış yinelenenler atlanır. Lightroom yerel dosyaları yerinde bırakır.

## Kesinti veya hatadan kurtarma

- **Connect your dosya account in File > Plug-in Manager.** Yeniden bağlanıp aynı çalışma alanını seçin. Dışa aktarmayı tekrarlayın.
- **Could not read the local file (_name_). Check that it exists and that its drive is connected.** Kaynak sürücüyü yeniden bağlayın veya dosya erişimini düzeltin. Eklenti boş veya kısmi yedek dosya göndermez.
- Dolu çalışma alanı grubu durdurur. Yer açın veya depolama hakkını artırın. Seçimi yeniden dışa aktarın. Bitmiş dosyalar ad ve boyutla atlanabilir.
- Ağ hatası veren her yükleme beş kez denendikten sonra art arda üç etkilenen fotoğraf **dosya could not be reached for 3 photos in a row, so the rest were not attempted. Check your connection, then export again.** mesajını üretir. Sonraki dışa aktarma, uygun büyük dosya oturumuna devam edebilir.
- Aynı adlı gizli dosya çakışması `_name_ was not archived: a file with this name that your account cannot see already exists in _folder_. Original filenames are kept, so no renamed copy was made.` bildirir. Çalışma alanı yöneticisinden dosyayı çözmesini isteyin. Arşiv bir ad eki uydurmaz.
- Lightroom’u kapatmak süren yüklemeleri durdurur. Kataloğu açıp **Export** işlemini tekrarlayın. Yerel asıllar değişmez. Tamamlanan yinelenenler atlanabilir, eksik çok parçalı parçalara devam edilebilir.

## İlgili rehberler

- [Lightroom yayımlamayı ayarlama](/integrations/lightroom-configure-publish-service)
- [Kesilen yüklemeye devam etme](/uploading/progress-and-states)
