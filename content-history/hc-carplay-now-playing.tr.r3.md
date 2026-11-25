---
{
  "articleId": "hc-carplay-now-playing",
  "locale": "tr",
  "revision": 3,
  "title": "Araçta Now Playing kontrollerini kullanın",
  "summary": "CarPlay'de dosya.dev sesini yönetin; kuyruk ve üstveri davranışını öğrenin, akış veya oturum erişimi sorunlarını güvenle giderin.",
  "category": "files",
  "articleSlug": "carplay-now-playing",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/src/incar/nowPlayingScreen.ts, apps/mobile/src/player/controller.ts, apps/mobile/src/player/service.ts ve apps/mobile/src/player/metadata/triggers.ts temelinde 2026-10-14 tarihinde yerel olarak doğrulandı; üretim aracı denetimleri denenmedi.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay Now Playing",
    "araç içi ses",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "4b55be5eeedddc8ce883c4872fbb54ce583b415c08b594ae050f34cffd077c47"
}
---
dosya.dev'de etkin bir ses oturumu varken CarPlay, Apple'ın ortak Now Playing ekranını kullanır. dosya.dev kuyruk ve üstveri bilgilerini sağlar; düzeni araç belirler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" alt="Canlı ses URL'leri, çalma komutları, üstveriler ve parçayı atlamadan önce bir yeniden denemeyle CarPlay Now Playing ekranı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Buluttaki bir parçayı yerel kuyruğa alın, ardından dosya.dev URL'leri ve üstverileri çözerken araç denetimlerini kullanın. <a class="workflow-map-full" href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp">Tam boyutlu ekran görüntüsünü açın</a>.</figcaption></figure>

## Çalma davranışı

Bu özellik yalnızca iOS'ta çalışır ve Apple'ın CarPlay ses iznini gerektirir. Şablon Playing veya Buffering durumunda açılır. dosya.dev, Up Next ve albüm sanatçısı düğmelerini devre dışı bırakır.

Hizmet; oynat, duraklat, sonraki, önceki ve konum seçme komutlarını sunar. Next, dolu kuyruğun sonunda başa döner. Geçerli ve sonraki parçaların URL'leri canlıdır; diğerleri gerektiğinde çözülür. Klasör kuyruğunda yalnızca kilidi açık ses dosyaları bulunur; sınır 500 öğedir.

Başlık, sanatçı, görsel, ilerleme ve durum yerel medya merkezini kullanır. Dosya adı (son uzantısı olmadan) ve klasör/kaynak adı yedek değerlerdir. Önbelleğe alınmış ID3 veya MP4 etiketleri başlığın, sanatçının ve görselin yerini alabilir.

## Adımlar

1. Park edin, iPhone'u bağlayın; **dosya** uygulamasını açın.
2. Kilidi açık sesi seçip arabelleğe alınmasını bekleyin.
3. Now Playing'i açıp başlığı doğrulayın.
4. Varsa Duraklat, Oynat ve konum seçme denetimlerini test edin.
5. Birden çok parçalı kuyruk varsa Sonraki'yi kullanın; sesi ve üstveriyi doğrulayın.
6. Sürüş öncesi telefonu kaldırın.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="CarPlay beklenmedik ses üstverileri gösterdiğinde kaynağı incelemek için telefondaki dosya önizlemesi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>CarPlay yedek bilgi olarak dosya adını gösteriyorsa veya beklenen parçaya geçemiyorsa telefondan kaynağı kontrol edin. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Tam boyutlu ekran görüntüsünü açın</a>.</figcaption></figure>

## Beklenen sonuç

Araç ve telefon aynı yerel oturumu denetler; böylece oynatma komutları bulut dosyalarını değiştirmeden aynı kuyruğu etkiler.

Hata olduğunda dosya.dev yeni URL'yi çözümler ve önceki konumda bir kez daha dener. Bu da başarısız olursa telefonda **“Couldn't play ‘title’ - skipping.”** iletisi görünür ve mümkünse sonraki parçaya geçilir. Önbellekteki ses bağlantı yokken çalabilir; diğer öğelere erişim gerekir.

## Sorun giderme

- **Now Playing açılmıyor.** Önce sesi başlatın.
- **Up Next yok.** dosya.dev bu özelliği devre dışı bırakır.
- **Yalnızca dosya adı var.** Önbelleğe alma ve etiket çıkarma işlemlerinin bitmesini bekleyin.
- **Araçta dosya.dev görünmüyor.** iOS derlemesinde gereken izni ve CarPlay desteğini doğrulayın; burada Android Auto desteği sunulmaz.

## İlgili kılavuzlar

- [Medya önizleme denetimleri](/files/media-preview-controls)
- [Dosyalara mobilde göz atın](/files/mobile-browse-files)
