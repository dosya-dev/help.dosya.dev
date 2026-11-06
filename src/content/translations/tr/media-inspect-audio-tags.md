---
{
  "articleId": "hc-media-inspect-audio-tags",
  "locale": "tr",
  "revision": 1,
  "title": "Ses başlığını ve sanatçı üstverisini inceleyin",
  "summary": "Mobil ses başlığını, sanatçıyı, albümü, süreyi, bit ve örnekleme hızını inceleyin. Ayrıştırıcı biçimlerini, 50 MiB üst sınırını ve yedek bilgileri öğrenin.",
  "category": "files",
  "articleSlug": "media-inspect-audio-tags",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/src/player/metadata/extract.ts, apps/mobile/src/player/metadata/id3.ts, apps/mobile/src/player/metadata/mp4.ts ve apps/mobile/src/player/InfoSheet.tsx üzerinden kaynak kod yerelde incelendi. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "medya ses etiketlerini inceleme",
    "Medya üstverisini inceleme ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "1e7da2ee0b2a0215164bc4814351f1219b18187a9d1f85b2a28b88e9a849f3b3"
}
---
dosya.dev ses etiketlerini cihazda, önbellekteki yerel baytlardan çıkarır. Sonucu incelemeden önce oynatmayı başlatın. Yalnız genel dosya ayrıntılarını açmak ses ayrıştırıcısını çalıştırmaz.

<figure class="help-screenshot"><a href="/screenshots/media-inspect-audio-tags-help-workflow-2026-10-14.webp"><img src="/screenshots/media-inspect-audio-tags-help-workflow-2026-10-14.webp" alt="Ses dosyasını, ses görüntüleyici ayrıntılarını, etiket doğrulamasını ve yenilemeyi gösteren koyu temalı dört adım." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Görseldeki sıra bir ses dosyasını açar, görüntüleyici ayrıntılarını inceler, başlıkla sanatçı değerlerini denetler ve sonucu yeniden açar. <a href="/screenshots/media-inspect-audio-tags-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

**Desteklenen üstveri işleme yolu**

Mobil ayrıştırıcı ID3 etiketli MP3 ve M4A, M4B, MP4, AAC, ALAC gibi MP4 ailesi dosyaları tanır. Uzantı yanlışsa baytları inceleyerek biçimi belirlemeyi dener. Dosyanın tümünü yalnız kayıtlı boyut en fazla 50 MiB olduğunda okur. Daha büyük parçalar, belleğe büyük base64 kopyası yüklenmesin diye gömülü etiket olmadan ayrıştırılmış olarak işaretlenir.

## Adımlar

1. İstediğiniz kilitsiz ses dosyasını dosya.dev mobil oynatıcısında oynatın. Oynatmanın başlamasını bekleyin. Üstveri çıkarma yerel önbellekteki kopyayı kullanır. Etiket içeriğini ayrı sunucu ayrıştırıcısına göndermez.
2. **Parça bilgisi** etiketli düğmeye dokunun. Panel her zaman **Boyut**, **Tür** ve **Değiştirilme tarihi** bilgilerini gösterir.
3. Varsa **Sanatçı**, **Albüm** ve **Süre** değerlerini kaynakla karşılaştırın. MP3 ayrıştırma ayrıca kbps cinsinden **Bit hızı** ve kHz cinsinden **Örnekleme hızı** ekleyebilir.
4. Oynatıcı başlığını karşılaştırın. Gömülü başlık yoksa dosya.dev uzantısız dosya adını kullanır. Gömülü sanatçı yoksa kuyruk kaynak klasör adını kullanır.
5. Parçayı değiştirdikten sonra mevcut sürümü tekrar oynatın. Önbellekteki üstveri yalnız dosya kimliği, bayt boyutu, değiştirilme zamanı ve ayrıştırıcı sürümü hâlâ eşleşiyorsa kabul edilir.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Dosya ayrıntıları paneli açıkken Campaign overview.png dosyasının tarayıcı önizlemesi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Bu görsel yalnız tarayıcı önizleme çerçevesini gösterir. Gömülü ses etiketleri mobil oynatıcıdaki Parça bilgisi kontrolünden incelenir. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

**Eksik veya kısmi etiketler**

Desteklenmeyen kapsayıcı, bozuk etiketler veya 50 MiB üzerindeki dosya nedeniyle panelde yalnız dosya özellikleri kalabilir. Etiket ayrıştırıcısının tanımadığı biçimde bile oynatma sırasında süre bilgisi alınabilir. ID3 MP3 daha fazla teknik değer sunar. MP4 ailesi ayrıştırma bit hızını veya örnekleme hızını garanti etmez.

Tarayıcı ekran görüntüsü, mobil **Parça bilgisi** paneli yerine ortak önizleme ve Ayrıntılar çerçevesini gösterir. Bu tarayıcı panelinde gömülü ses alanları beklemeyin.

## Beklenen sonuç

Mobil Parça bilgisi paneli, önbellekteki ses baytlarında bulunan desteklenen her etiketi gösterir. Saklanan parçayı değiştirmeden dosya adı veya klasör bilgilerini yedek olarak kullanır.

## İlgili kılavuzlar

- [Dosyaları önizleyin](/files/preview-files)
- [Dosya ayrıntılarını görüntüleyin](/files/file-details)