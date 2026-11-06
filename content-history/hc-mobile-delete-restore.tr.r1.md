---
{
  "articleId": "hc-mobile-delete-restore",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde bulut dosyasını silip geri yükleyin",
  "summary": "dosya.dev mobil uygulamasında dosyayı çöp kutusuna taşıyıp güvenle geri yükleyin. Kalıcı silmenin ne zaman bulut depolamadan kaldırdığını öğrenin.",
  "category": "files",
  "articleSlug": "mobile-delete-restore",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "Mobil dosya işlemleri, Çöp kutusu ekranı, geri yükleme veri değişikliği, kalıcı silme onayı ve etkin çalışma alanı davranışı için güncel yerel ürün kaynağıyla 2026-10-14 tarihinde doğrulandı.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobil silinen dosyayı geri yükle",
    "bulut depolama çöp kutusu",
    "bulut dosyasını sil",
    "mobil dosya kurtarma",
    "dosya.dev dosyayı geri yükle"
  ],
  "sourceRevision": 2,
  "sourceHash": "c3f5f76243ef0328a47d5b5c3f8dfd7327a510c53c03f7c8ab7a7327fc44a959"
}
---
dosya.dev’de dosyayı silmek önce etkin çalışma alanının **Çöp kutusu** bölümüne taşır. Orada kaldığı sürece mobil uygulamadan geri yükleyebilirsiniz. Ayrı kalıcı silme işlemi buluttan kaldırır ve geri alınamaz.

<figure class="help-screenshot"><a href="/screenshots/mobile-trash-restore-map-2026-10-14.webp"><img src="/screenshots/mobile-trash-restore-map-2026-10-14.webp" alt="Mobil Geri yükle okunu kalıcı silmeden ayıran arayüz haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mobil Çöp kutusunda kurtarmak için Geri yükle okunu, yalnızca kalıcı silme için kırmızı çöp simgesini kullanın. <a href="/screenshots/mobile-trash-restore-map-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Etkin çalışma alanını, tam adı ve silme/geri yükleme izninizi doğrulayın. İlk denemede gözden çıkarılabilir öğe kullanın.

## Adımlar: dosyayı çöp kutusuna taşıma

1. **Dosyalar** sekmesinde alan başlığını doğrulayın.
2. Dosyanın adını, boyutunu ve klasörünü denetleyin.
3. İşlem menüsünden **Sil** seçeneğini seçin.
4. Sorulursa onaylayın. İstek başarılı olunca **Çöp kutusuna taşındı** bildirilir.
5. Listeye dönüp asıl klasöründe artık bulunmadığını doğrulayın.

Live Photo’da eş videoyu tutma veya iki parçayı silme sorulabilir. Sabit görsel/hareket videosu ayrı saklanan dosyalar olabildiğinden seçimi dikkatle okuyun.

## Mobilde dosyayı geri yükleme

1. **Ayarlar** bölümünü, ardından **Çöp kutusu** ekranını açın.
2. Hâlâ silindiği çalışma alanında olduğunuzu doğrulayın. Çöp kutusu etkin alanla sınırlıdır.
3. Ad, boyut ve tarihle öğeyi bulun.
4. Yanındaki vurgu renkli **Geri yükle** okuna dokunun. Yanındaki yıkıcı çöp simgesi kalıcı silmedir.
5. **Geri yüklendi** mesajını bekleyin. **Dosyalar** sekmesine dönüp asıl klasörü yenileyin.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Kalıcı olarak silinene kadar bulut depolamada kalan dosya/klasörleri gösteren dosya.dev Silindi görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Masaüstü boyutundaki Silindi görünümü aynı alanın çöp kutusu durumudur. Öğeler kalıcı olarak silinene kadar bulut depolamayı kullanır. <a href="/screenshots/deleted-items-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Geri yüklenen dosya genelde asıl yerine döner. Üst klasör artık yoksa sunucu içeriği alan köküne döndürebilir. Beklenen yerde yoksa tam adıyla arayın.

## Dosyayı kalıcı olarak silme

Mobil **Çöp kutusu** ekranında dosyanın kırmızı çöp simgesine dokunup **Kalıcı olarak silinsin mi?** penceresini açın. Pencere, dosyanın depolamadan kaldırılacağını ve geri alınamayacağını söyler. Üstteki **Boşalt**, ayrı onaydan sonra o alanın çöp kutusunda şu an listelenen tüm öğeleri kaldırır.

Kalıcı silme çalışma alanında yer açabilir. Geri yükleme ikinci kopya oluşturmaz veya baytları sayaca tekrar eklemez. Saklanan öğenin durumunu yeniden etkin yapar.

## Beklenen sonuç

Dosya asıl klasöründe, o klasör artık yoksa çalışma alanı kökünde etkin öğe olarak yeniden görünür.

## Sorun giderme

**Dosya çöp kutusunda yok.** Etkin alanı ve silme isteğinin başarısını denetleyin. Biri kalıcı olarak sildiyse dosya.dev’den geri yüklenemez.

**Geri yükleme reddedildi.** Rolünüz silme/geri yüklemeye izin vermiyor veya çalışma alanı yedekleme kilidi değişikliği engelliyor olabilir. Alan sahibinden izinleri doğrulamasını isteyin. Kilit kalkınca yeniden deneyin.

**Geri yüklendi ama bulunamıyor.** Tam adla çalışma alanında arayın. Asıl klasörün yanı sıra alan kökünü denetleyin.

## Sınırlar ve önemli ayrıntılar

Çöp kutusu çalışma alanına özeldir. Kalıcı olarak silmek geri alınamaz. Çöp kutusu öğeleri, kalıcı olarak silinene kadar alanın depolamasını kullanır.

## İlgili rehberler

- [Mobilde dosyalara göz atma](/files/mobile-browse-files)
- [Mobil izinleri yönetme](/account/mobile-permissions)
