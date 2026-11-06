---
{
  "articleId": "hc-audio-artwork-metadata",
  "locale": "tr",
  "revision": 1,
  "title": "Ses dosyasının kapak görselini ve üstverisini inceleyin",
  "summary": "Tarayıcıda ses başlığını, sanatçıyı, albümü, kapak görselini, bit ve örnekleme hızını inceleyin. 256 KiB etiket okuma sınırını ve biçime göre yedek bilgileri öğrenin.",
  "category": "files",
  "articleSlug": "audio-artwork-metadata",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/audio-player.tsx, packages/audio-player/src/tags/parse.ts, packages/audio-player/src/tags/id3.ts ve packages/audio-player/src/tags/mp4.ts üzerinden yerel doğrulama yapıldı. Üretim ortamındaki medya denenmedi.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "ses kapak görseli üstveri",
    "Gelişmiş ses oynatma",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "736e287fa587d9c4e7797e096acf69af7af479598d8cca20b4df172de4eb2c7a"
}
---
Web oynatıcısı ses dosyasının başından 256 KiB boyutunda bir bayt aralığı okur. Tanıdığı gömülü etiketleri tarayıcıda yerel olarak ayrıştırır. Bu etiketleri dosya.dev üzerine geri yazmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" alt="Ses üstverisini inceleme akışı: web oynatıcısını açın, başlık, sanatçı, albüm ve kapak görselini karşılaştırın, ilk 256 KiB okuma sınırını ve yedek bilgileri denetleyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ses üstverisini inceleme akışı: web oynatıcısını açın, başlık, sanatçı, albüm ve kapak görselini karşılaştırın, ilk 256 KiB okuma sınırını ve yedek bilgileri denetleyin. <a class="workflow-map-full" href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

### Desteklenen etiket kaynakları

MP3 ayrıştırıcısı ID3v2.2, v2.3 ve v2.4 etiketlerindeki başlığı, sanatçıyı, albümü, gömülü kapak görselini, şarkı sözlerini, bit hızını ve örnekleme hızını tanır. MP4/M4A ayrıştırıcısı başlık, sanatçı, albüm, süre ve kapak görseli sağlayabilir. Ancak bu oynatıcıda şarkı sözü, bit hızı veya örnekleme hızı sağlamaz. Web görüntüleyicisinde etiketin ve kapak görselinin tüm verisi, dosyadan alınan ilk 256 KiB içinde erişilebilir olmalıdır. Ortak ayrıştırıcı, çağıran bileşen daha fazla veri sağlasa bile 2 MiB üzerindeki tek bir JPEG veya PNG kapak görselini reddeder.

## Adımlar

1. Ses dosyasını tarayıcıdaki dosya görüntüleyicisinde açın. Üstveri aralığı isteğinin tamamlanmasını bekleyin.
2. Oynatıcıdaki büyük başlığı dosya.dev dosya adıyla karşılaştırın. Gömülü başlık bulunamazsa oynatıcı uzantıyı çıkarıp kalan dosya adını kullanır.
3. Sanatçı ve albüm satırlarını denetleyin. Eksik değerler gösterilmez. dosya.dev kendiliğinden **Unknown artist** veya **Unknown album** etiketi oluşturmaz.
4. Kapak görseli alanını inceleyin. Geçerli gömülü kapak burada görünür. Yoksa yedek kutucukta bir ses simgesi ve uzantı gösterilir.
5. Kimlik bilgilerinin altındaki küçük etiketleri okuyun. Uzantı ve dosya boyutu her zaman bulunur. Bit hızı ve örnekleme hızı yalnız ayrıştırıcı bunları çıkarabildiyse görünür.


### Doğru üstveri neden eksik görünebilir?

Web görüntüleyicisi yalnız `0–262143` baytlarını ister. Baştaki büyük kapak görseli bu aralığı doldurabilir. Sonrasındaki ID3 çerçevesine veya MP4 `moov` atomuna erişilemez. Ayrıştırıcının ayrı 2 MiB kapak sınırı, web üzerinden okunan 256 KiB aralığını genişletmez. Desteklenmeyen kapsayıcılarda da sessizce yedek bilgiler kullanılır. Oynatma hâlâ çalışabileceğinden oynatıcı üstveri ayrıştırma hatası göstermez.

Kaynak etiketleri düzeltmek için yerel bir kopyayı güvenilir etiket düzenleyicisiyle değiştirin. Düzeltilmiş medyayı amaçlanan dosya veya sürüm olarak yükleyin. Yükleme bulut içeriğini değiştirir ve mevcut sürümü kullanan herkesi etkileyebilir. Yeni baytlar işlendikten sonra başlığı ve kapak görselini yeniden denetleyin.

## Beklenen sonuç

Oynatıcı, incelenen başlangıç aralığında bulunan desteklenen tüm alanları gösterir. Geri kalanı için dosya adı ve yedek kapak görseli kullanılır. Üstveriyi okumak bulutta yeni nesne oluşturmaz ve ses dosyasını hiçbir zaman değiştirmez.

## İlgili kılavuzlar

- [Medya dosyalarını önizleyin](/files/media-preview-controls)
- [Eksik ses üstverisi sorununu giderin](/files/audio-troubleshoot-missing-metadata)