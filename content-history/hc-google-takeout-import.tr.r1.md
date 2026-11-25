---
{
  "articleId": "hc-google-takeout-import",
  "locale": "tr",
  "revision": 1,
  "title": "Google Takeout ile fotoğraf ve dosya içe aktarın",
  "summary": "Google Takeout ZIP dosyalarını içe aktarın. Albümleri, tarihleri ve konumları koruyun, hedefi seçin ve kesilen işlemi sürdürün.",
  "category": "integrations",
  "articleSlug": "google-takeout-import",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Türkçe taslak 08.11.2026 tarihinde İngilizce rehberin 1. sürümüyle karşılaştırılarak hazırlandı. Ürün davranışına ilişkin kaynak incelemesi İngilizce rehberin doğrulama alanında belirtilmiştir. Bu çeviri gerçek hesapta veya fiziksel cihazda sınanmadı; ana dilde insan incelemesi henüz yapılmadı.",
  "related": [
    "hc-storage-usage",
    "hc-media-preview"
  ],
  "keywords": [
    "Google Takeout",
    "Google Photos içe aktarma",
    "ZIP içe aktarma",
    "albümler",
    "fotoğraf tarihleri",
    "içe aktarmayı sürdür"
  ],
  "sourceRevision": 1,
  "sourceHash": "700d90827e27a7658d5fec1c24aaf1d63e7ee0cb9309f8e85d0b95615593842d"
}
---
Google Takeout içe aktarıcısı bilgisayarınızdaki ZIP dosyalarını okur ve içeriklerini dosya.dev'e yükler. Google Photos albümleri klasöre dönüşür. Fotoğraflar Google'ın sağladığı çekim tarihini ve konumu koruyabilir.

## Dışa aktarımı hazırlayın

1. Google Takeout sayfasında Google Photos, Google Drive veya ikisini seçin.
2. Dışa aktarma biçimi olarak **.zip** seçin. dosya.dev içe aktarma sayfası dosya sayısını azaltmak için **50 GB** parçalar önerir.
3. Dışa aktarımın her parçasını bilgisayarınıza indirin. Fotoğrafların yanındaki Google notları dahil ZIP dosyalarını değiştirmeyin.
4. Hedef çalışma alanında yeterli [boş depolama](/uploading/storage-usage) ve yükleme izniniz olduğunu kontrol edin.

Bütün parçaları birlikte seçin. Fotoğraf ve tarih ya da konum notu farklı parçalarda olabilir. Eksik parça uyarısı numaralı parçalar arasındaki boşlukları bulabilir, fakat son parçanın eksikliğini belirleyemez. Seçilenleri indirdiğiniz tüm dışa aktarımla karşılaştırın.

## Adımlar: dosyaları seçip başlatın

1. Hedef çalışma alanını seçin ve **Entegrasyonlar → Google Takeout** sayfasını açın.
2. **Dosya seç** seçin veya tüm ZIP dosyalarını **Takeout dosyalarınızı buraya bırakın** alanına sürükleyin.
3. Arşivlerin okunmasını bekleyin. **İçerik** ve gerekli depolama tahminini inceleyin. Eksik arşiv için **Dosya ekle**, yanlış arşiv için yanındaki **Dosyayı kaldır** seçeneğini kullanın.
4. Google notlarındaki tarih ve mevcut konumları almak için **Her fotoğrafın çekim tarihini kullan** açık kalsın.
5. Albümde de bulunan fotoğrafın yıl klasöründeki eşleşen kopyasını atlamak için **Albüm fotoğrafını bir kez kaydet** açık kalsın. İki kopyayı da istiyorsanız kapatın.
6. Gerekirse üst klasörü seçmek için **Hedef: Google Takeout** seçin. İçe aktarıcı bu hedefin içinde **Google Takeout** klasörü oluşturur.
7. **İçe aktar** seçin ve işlem boyunca sekmeyi açık tutun.

Drive klasörleri ve albüm adları dahil arşiv klasörleri **Google Takeout** altında korunur. Albüm kopyalarını ayıklama, albümlerle **Photos from** yıl klasörlerindeki eşleşen dosyalara uygulanır. Kitaplığınızdaki veya farklı albümlerdeki her yinelenen dosyanın kaldırılacağını garanti etmez.

## Tarihler ve konumlar

Tarih seçeneği Google notlarındaki konumları içe aktarmayı da kontrol eder. Kullanılabilir notu olmayan fotoğraflar yüklenebilir, fakat eksik veya bozuk not yüzünden özgün tarih ya da konum alınamayabilir. Google Photos not dosyaları ayrı dosya olarak yüklenmez.

İçe aktarmadan sonra [medya önizlemesini](/files/media-preview-controls) açın ve tarihini ve konumunu bildiğiniz birkaç fotoğrafı kontrol edin. Başarılı yükleme tek başına bütün üst verilerin işlendiğini göstermez.

## Duraklatın veya sürdürün

Sürmekte olan aktarımlar bittikten sonra durmak için **Beklet** seçin. Yeniden başlatmak için **Sürdür** seçin.

Sekme kapanır veya işlem kesilirse aynı tarayıcıya dönün. Aynı ZIP dosyalarını, çalışma alanını ve üst klasörü seçin. Kesilen çalışmada tamamlandı olarak kaydedilen dosyaları atlamak için içe aktarmayı yeniden başlatın. Tarayıcı verilerini silmek, başka tarayıcı kullanmak veya hedefi değiştirmek bu ilerlemenin yeniden kullanılmasını engelleyebilir.

İçe aktarma bitince sürdürme kaydı silinir. Tamamlanan dışa aktarımı yeniden seçmek yeni bir işlemdir. Tekrarlamadan önce hedefi kontrol edin.

## Sonucu kontrol edin

**İçe aktarma bitti** ekranında dosya sayısını, uygulanan tarihleri ve atlanan yinelenenleri inceleyin. Başarısız dosyalar varsa ad ve nedenleri için **Listeyi gör** seçin. Dosyaları incelemek için **Klasörü aç**, başka dışa aktarım için **Daha fazla aktar** seçin.

Arşiv bozuk veya eksik görünüyorsa o parçayı yeniden indirin. İşlem depolama, izin veya oturum kaybı nedeniyle durursa **Sürdür** seçmeden önce bildirilen sorunu çözün.

## Beklenen sonuç

Google Takeout hedefi seçilen arşivlerin içeriğini barındırır. Bitiş ekranı yüklenen dosyaları, uygulanan tarihleri, atlanan kopyaları ve incelenecek hataları bildirir.

## İlgili rehberler

- [Depolama kullanımı ve kota](/uploading/storage-usage)
- [Görüntü, ses ve video önizleme kontrolleri](/files/media-preview-controls)
