---
{
  "articleId": "hc-carplay-browse-library",
  "locale": "tr",
  "revision": 1,
  "title": "Aracınızda dosya.dev ses kitaplığına göz atın",
  "summary": "Apple CarPlay'de dosya.dev seslerini etkin çalışma alanının klasörlerinde tarayın: son 20 öğe, klasör başına 100 öğelik sayfalar, gezinme sınırları ve telefondan kurtarma.",
  "category": "files",
  "articleSlug": "carplay-browse-library",
  "status": "draft",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/browse.ts, apps/mobile/src/incar/recents.ts, apps/mobile/src/incar/nowPlayingScreen.ts, apps/mobile/src/incar/carplayNative.ts ve apps/mobile/app.config.ts temelinde yerel olarak doğrulandı. Üretim CarPlay yol testi yapılmadı.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay kitaplıkta gezinme",
    "araç içi ses",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "b30ee58c31296301e7a416b0969469853fe80808622d9697f7f80e26d1ce4323"
}
---
CarPlay ses kod yolu iOS 15.1 veya üzerini ve `DOSYA_CARPLAY=1` ile üretilmiş bir dosya.dev iOS derlemesini gerektirir. Apple'ın kısıtlı CarPlay Audio izni mevcut değilken varsayılan üretim sürümleri tümleştirmeyi içermez; izin etkin bir derlemeniz yoksa dosya.dev araç ekranında görünmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" alt="CarPlay izni etkin akış: dosya.dev'in CarPlay'de görünmesini doğrulama, etkin çalışma alanı kitaplığını açma, kilidi açık bir ses satırı seçme ve yerel Now Playing ekranını doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yetki etkin CarPlay akışında Dosya'nın CarPlay'de göründüğünü doğrulayın, etkin çalışma alanı kitaplığını açın, kilidi açık bir ses satırı seçin ve yerel Now Playing ekranını doğrulayın. <a class="workflow-map-full" href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp">Tam boyutlu ekran görüntüsünü açın</a>.</figcaption></figure>

### Başlamadan önce

- Önce yüklü dosya.dev sürümünün uygulamayı CarPlay'de gösterdiğini doğrulayın. Görünüyorsa iPhone'da oturum açın, istediğiniz çalışma alanını seçin ve araç park halindeyken bağlanın.
- Araç içi kitaplık salt okunurdur. Dosya yüklemez, taşımaz, yeniden adlandırmaz, paylaşmaz veya silmez.
- Yalnızca `lock_mode` değeri `none` olarak ayarlanmış ses dosyaları çalınabilir satır olur; içinde uygun ses olmasa da klasörler görünebilir.

## Adımlar

1. CarPlay ekranında dosya.dev görünüyorsa açın. Oturum kapalıyken ana listede **iPhone’unuzda dosya.dev’i açıp oturum açın** yazar.
2. Göründüğünde **Dinlemeye devam et** seçeneğini belirleyerek bu çalışma alanındaki geçerli dosyayı kayıtlı konumundan sürdürün.
3. Etkin çalışma alanında cihazda kayıtlı en fazla 20 öğeye göz atmak için **Son** seçeneğini açın. Devam ettirilebilen geçerli öğe dışında, son çalınan bir öğeyi seçmek parçayı `0:00` konumundan başlatır.
4. Doğrudan alt öğeleri yüklemek için bir klasöre göz atın. İstek en fazla 100 öğelik tek bir sayfa getirir; bir ses satırı seçildiğinde dönen düzeydeki aynı klasördeki uygun ses dosyaları kuyruğa eklenir ve seçilen parça başlatılır.
5. Çalma denetimleri için yerel **Şimdi çalıyor** ekranını kullanın. Seçim çalarken veya arabelleğe alınırken dosya.dev bu ekranı açar.
6. Desteklenen gezinme derinliğinde durun. Ana liste ve iç içe açılmış üç klasör düzeyinden sonra sonraki görünümde **Klasör yapısı çok derin. iPhone’unuzda göz atın.** mesajı yer alır.


### Kurtarma

401 yanıtında **iPhone’unuzdan bağlanıp gezinmeye devam edin.** yazar. Diğer listeleme hatalarında **Dosyalar yüklenemedi. Bağlantınızı kontrol edin.** görünür. Araç park halindeyken yeniden kimlik doğrulaması yapın veya telefon bağlantısını geri yükleyin; ardından CarPlay şablonunu yeniden açın.

Silinmiş veya erişilemeyen kayıtlı bir son öğe açılmayabilir; uygulama yalnızca bunu günlüğe kaydeder. Telefonda **Dosyalar** bölümünden doğrulayın ve başka bir öğe seçin. Çıkış yapmak yerel geçmişi temizler.

## Beklenen sonuç

CarPlay izni etkin bir sürümde seçilen, kilidi açık ses dosyası yerel Now Playing ekranında açılır ve yüklenmiş klasör düzeyindeki diğer uygun parçalar da kuyruğa eklenir. Göz atma ve çalma bulut kitaplığını değiştirmez.

## İlgili kılavuzlar

- [Mobil cihazlarda yedeklenmiş dosyalara göz atın](/files/mobile-browse-files)
- [Medya dosyalarını önizleyin](/files/media-preview-controls)
