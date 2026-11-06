---
{
  "articleId": "hc-audio-metadata",
  "locale": "tr",
  "revision": 1,
  "title": "Ses başlığını ve sanatçı üstverisini okuyun",
  "summary": "dosya.dev web, masaüstü ve mobil uygulamalarının hangi ses etiketlerini okuduğunu, neden dosya adına döndüğünü ve eksik üstveriyi güvenle nasıl inceleyeceğinizi öğrenin.",
  "category": "files",
  "articleSlug": "audio-metadata",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/audio/use-audio-tags.ts, packages/audio-player/src/tags/parse.ts, packages/audio-player/src/tags/id3.ts, packages/audio-player/src/tags/mp4.ts, apps/mobile/src/player/metadata/extract.ts ve apps/mobile/src/player/metadata/metadataStore.ts üzerinden yerel doğrulama yapıldı. Bu revizyonda üretim ortamında oynatma denenmedi.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "ses üstverisi",
    "medya ve belge önizlemeleri",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "013d33fbd81c62ae7e7ac336b1ef7c46bff92fee970d590471b1c89d51256d3c"
}
---
dosya.dev, gömülü ses etiketlerini dosyayı açan istemcide okur. Üstveriyi okumak dosyayı değiştirmez, düzeltilmiş etiket yazmaz veya etiket değerlerini dosya kaydına geri göndermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" alt="Açılan parçayı, gömülü etiket alanlarını, yedek dosya adını ve platforma göre okuma sınırlarını gösteren ses üstverisi akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bir parçanın gömülü başlığını, sanatçısını, albümünü ve kapak görselini inceleyin. Etiket okunamadığında dosya.dev tarafından gösterilen yedek bilgilerle karşılaştırın. <a class="workflow-map-full" href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## dosya.dev hangi bilgileri okuyabilir?

Web ve masaüstü uygulaması dosyanın yalnız ilk 262.144 baytını (256 KiB) ister. MP3 ID3v2.2, ID3v2.3 ve ID3v2.4 etiketlerini ve `.m4a`, `.mp4` veya `.m4b` dosyalarındaki MP4 ailesi üstverisini tanır. MP3 ayrıştırıcısı başlık, sanatçı, albüm, kapak görseli, şarkı sözleri, süre, bit hızı ve örnekleme hızı sağlayabilir. MP4 ayrıştırıcısı başlık, sanatçı, albüm, süre ve kapak görseli sağlayabilir. Hem ID3 etiketli MP3 hem MP4 ailesi dosyalarda 2 MiB üzerindeki gömülü kapak görselleri yok sayılır.

Mobil uygulama etiket isteği göndermek yerine yerel önbellekteki kopyayı okur. MP4 ailesine ek olarak `.aac` ve `.alac` biçimlerini kabul eder. Ancak önbellekteki dosya 50 MiB üzerindeyse etiketleri ayrıştırmaz. Mobil uygulama çıkardığı veriyi dosya kimliği, boyutu ve değiştirilme zamanına göre önbelleğe alır. Bu nedenle değiştirilen veya yeniden yüklenen sürüm tekrar okunur.

Gömülü başlık yoksa tüm istemciler uzantısız dosya adını kullanır. Web ve masaüstü eksik sanatçı veya albüm satırını göstermez. Mobil oynatma kuyruğu, yedek sanatçı olarak dosyanın bulunduğu klasörü veya kaynak adını kullanabilir. Mobil dosya önizlemesi, önbellekteki kapak görselini ve etiketleri ancak oynatıcı bunları çıkardıktan sonra gösterir.

## Adımlar

1. **Dosyalar** bölümünü açın. Rolünüzün okuyabildiği bir ses dosyası seçin. Tam dosya kilidi kullanıyorsa önce kilidini açın.
2. Ses önizlemesini veya oynatıcıyı açın. Görünen başlığı, sanatçıyı ve albümü yalnız dosya adıyla değil, kaynak dosyadaki etiketlerle karşılaştırın.
3. Web veya masaüstünde başlığın altındaki küçük etiketleri inceleyin. dosya.dev büyük harfli uzantıyı, dosya boyutunu ve MP3 etiketinden çıkarılan bit hızını veya örnekleme hızını gösterebilir.
4. Mobil önizleme hâlâ yalnız dosya adını veya genel ses görselini gösteriyorsa önbellekteki dosyayı bir kez oynatın. Bilgiler çıkarılınca önizlemeye dönün.
5. Eksik alan varsa yukarıdaki platform sınırını denetleyin. Büyük ID3 bloğu, ilk 256 KiB sonrasındaki MP4 üstverisi, 2 MiB üzerindeki kapak görseli veya 50 MiB üzerindeki mobil dosya nedeniyle dosya adının kullanılması normal olabilir.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Gösterilen ses üstverisini karşılaştırmadan önce dosya görüntüleyicisini ve ayrıntılarını bulmaya yardımcı dosya.dev önizleme örneği." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Burada gösterilen noktadan dosya görüntüleyicisini açın. Ardından ses oynatıcısının etiket alanlarını o parçanın bilinen kaynak üstverisiyle karşılaştırın. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Oynatıcı, mevcut ve okunabilir olan desteklenen gömülü değerleri gösterir. Eksik veya okunamayan etiketler için yedek bilgiler kullanılır. Saklanan ses dosyası değişmez. Ses biçiminin çözülememesi, üstverinin eksik olmasından ayrı bir sorundur. Web uygulaması **Bu tarayıcı bu ses biçimini çözümleyemiyor. Dosyayı indirip başka bir uygulamada oynatın.**, masaüstü uygulaması **Bu ses biçimi uygulamada çözümlenemedi. Başka bir uygulamada oynatmak için dosyayı indirin.** mesajını gösterir.

## Sorun giderme

- **Başlık yerine dosya adı görünüyor.** Kaynakta gerçekten desteklenen bir başlık etiketi bulunduğunu ve platformun okuma sınırı içinde kaldığını doğrulayın.
- **Metin etiketleri görünüyor ama kapak yok.** Gömülü görseli denetleyin. ID3 etiketli MP3 veya MP4 ailesi dosyada boyutunu en fazla 2 MiB tutun.
- **Mobil uygulama hâlâ eski üstveriyi gösteriyor.** Yüklenen dosyanın boyutunun veya değiştirilme zamanının değiştiğini doğrulayın. Bu değerler mobil üstveri önbelleğini geçersiz kılar.
- **Dosya oynatılamıyor.** Yukarıdaki çözümleme mesajı aynen görünüyorsa dosyayı indirip başka uygulamada açın. Etiketleri değiştirmek yeni ses biçimlerini çözme desteği sağlamaz.

## İlgili kılavuzlar

- [Medya önizleme kontrolleri](/files/media-preview-controls)
- [Dosyaları önizleyin](/files/preview-files)