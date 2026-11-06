---
{
  "articleId": "hc-media-verify-video-duration",
  "locale": "tr",
  "revision": 1,
  "title": "Video süresini ve dosya ayrıntılarını doğrulayın",
  "summary": "Mobil oynatıcı yüklenince video süresini zaman çizelgesiyle karşılaştırın. Çözücü üstverisini kayıtlı dosya ayrıntılarından ayırın.",
  "category": "files",
  "articleSlug": "media-verify-video-duration",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/src/viewer/stages/VideoStage.tsx, apps/mobile/src/viewer/stages/VlcVideoStage.tsx, apps/mobile/src/viewer/viewerModel.ts ve apps/mobile/src/files/download.ts üzerinden yerel kaynaklar incelendi. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "medya video süresini doğrulama",
    "Medya üstverisi inceleme ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "746921cfdecbab37258c5914ce9eda6002e15f6aa0068fdee8f82233006c737a"
}
---
dosya.dev mobil görüntüleyicide video süresi medya durumu yüklendikten sonra etkin oynatıcıdan gelir. Genel dosya kaydında saklanan süre alanı değildir.

<figure class="help-screenshot"><a href="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp"><img src="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp" alt="Video dosyası, görüntüleyici kontrolleri, süre karşılaştırması, oynatma onayı ve yenilemeyi gösteren koyu dört adımlı akış." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kartlar videoyu açar, süre, dosya boyutu ve biçimi karşılaştırır, kontrollü bölüm oynatır ve sonucu yeniden açar. <a href="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Değerleri karşılaştırmadan önce**

Tam adı, boyutu ve güncel sürümü doğrulayın. Oluşturulma veya değiştirilme zamanları tarihtir, oynatma süresi değildir. Mobil görüntüleyici imzalı medya URL’si alır. Seçili platform içeriği çözümleyebiliyorsa platformun oynatıcısı veya yedek VLC süreyi bildirir.

## Adımlar

1. dosya.dev mobil uygulamasında **Dosyalar** üzerinden videoyu açın. İlk yükleme durumunu okumak yerine ilk kare ve oynatma kontrollerini bekleyin.
2. Pozitif değer olduğunda görüntüleyici üstveri satırına eklenen süreyi okuyun. Konum çizelgesinin sonuyla karşılaştırın.
3. Sona yakın noktaya gidip kısa bölüm oynatın. Bildirilen süre ve oynatılabilir çizelgenin aynı güncel sürüme ait olduğunu doğrulayın.
4. Dosya ayrıntılarına dönüp adı, kayıtlı bayt boyutunu, türü ve sürümü karşılaştırın. Genel ayrıntı görünümünün çözücüden gelen süreyi tekrarlamasını beklemeyin.
5. Platform dosyayı çözümleyemiyorsa izinli kaydetme işlemiyle yerel kopyayı uyumlu oynatıcıda inceleyin. Kaydetmek ayrı cihaz kopyası oluşturur, bulut dosyasını değiştirmez.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png ve açık Ayrıntılar paneliyle tarayıcı görsel önizlemesi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görsel genel önizleme ve Ayrıntılar arayüzlerini gösterir. Video süresini çözümleme başladıktan sonra mobil oynatıcı sağlar. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Süre hiç görünmüyorsa**

Yavaş bağlantı, süresi dolmuş medya erişimi, desteklenmeyen kodek veya çözücü hatası yüklendi durumunu engelleyebilir. Mobil görüntüleyici **Hâlâ yükleniyor** göstermeden ilk kareyi 15 saniye bekler. Kararlı bağlantıda yeniden deneyip kilidi açık güncel sürüme erişimi doğrulayın.

Dosya uzantısının tanınması cihazın dosyanın kodeğini desteklediğini garanti etmez. Buradaki tarayıcı önizlemesi ortak dosya üstverisini gösterir. Bu işte süre mobil oynatma alanından gelmelidir.

## Beklenen sonuç

Oynatıcı güncel videonun konum çizelgesiyle uyumlu sonlu süre bildirir. Doğrulama bulut dosyasını değiştirmez veya sürüm oluşturmaz.

## İlgili kılavuzlar

- [Dosyaları önizleyin](/files/preview-files)
- [Dosya ayrıntılarını görüntüleyin](/files/file-details)
