---
{
  "articleId": "hc-media-troubleshoot-missing-artwork",
  "locale": "tr",
  "revision": 1,
  "title": "Eksik albüm kapağı sorununu giderin",
  "summary": "Oynatmayla başlayan ayrıştırmayı, desteklenen etiket kapsayıcılarını, 50 MiB dosya sınırını ve 2 MiB görsel sınırını denetleyerek mobilde eksik albüm kapağını geri getirin.",
  "category": "files",
  "articleSlug": "media-troubleshoot-missing-artwork",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/src/player/metadata/extract.ts, apps/mobile/src/player/metadata/id3.ts, apps/mobile/src/player/metadata/mp4.ts ve apps/mobile/src/player/InfoSheet.tsx üzerinden kaynak kod yerelde incelendi. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "medya eksik kapak görseli sorun giderme",
    "Medya üstverisini inceleme ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "975d1b153b783dde83c3b2daeec5ce66dbf747ca6da5ab487c7c3e292184c979"
}
---
Albüm kapağı yalnız mobil oynatıcı desteklenen gömülü görseli çıkarıp yerel üstveri önbelleğine yazdığında görünür. Sunucu tarafında kapak görselini yenileme komutu yoktur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-light-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" alt="Mevcut parçayı oynatmayı, Parça bilgisi incelemesini, gömülü kapak doğrulamasını ve düzeltilmiş sürüm denetimini gösteren açık temalı akış." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kapak görseli akışı mevcut parçayı denetler, Parça bilgisi bölümünü okur, gömülü kapağı doğrular ve düzeltilmiş sürümü kesilmemiş talimatlarla denetler. <a class="workflow-map-full" href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-light-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

**Kapak görseli gereksinimleri**

Uygulamanın sesi önbelleğe alıp ayrıştırmayı başlatması için oynatmayı başlatın. Desteklenen kaynaklar MP3 içindeki ID3 görseli ve MP4 ailesi kapsayıcılardaki kapak görselidir. Etiket ayrıştırma için ses dosyasının tümü en fazla 50 MiB olmalıdır. Her iki ayrıştırıcı ailesi de 2 MiB üzerindeki gömülü kapak görselini yok sayar.

## Adımlar

1. İstediğiniz parçayı dosya.dev mobil uygulamasında oynatın. Dosya adı, boyutu ve değiştirilme zamanının beklediğiniz sürüme ait olduğunu doğrulayın.
2. **Parça bilgisi** panelini açın. Başlık, sanatçı veya albüm görünürken kapak yoksa görsel eksik, fazla büyük, bozuk olabilir ya da yerel önbelleğe yazılamamış olabilir.
3. Kaynak sesi güvenilir etiket düzenleyicisinde inceleyin. Desteklenen kapsayıcıya bir JPEG veya PNG kapak gömün. Görseli en fazla 2 MiB tutun.
4. Düzeltilmiş sesi, amaçlanan yeni sürüm veya mevcut dosyanın yerine yükleyin. Eski sürümü tekrar oynatmak, kullanılabilir kapak görseli hiç içermemiş baytları düzeltemez.
5. Mevcut sürümü oynatıp **Parça bilgisi** panelini yeniden açın. Önbellek anahtarında dosya kimliği, bayt boyutu, değiştirilme zamanı ve ayrıştırıcı sürümü bulunur. Bu yüzden değişen dosya tekrar ayrıştırılır.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Dosya ayrıntıları açıkken tarayıcı önizlemesinde gösterilen Campaign overview.png." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görseldeki tarayıcı paneli dosyayı ve sürümü doğrulamaya yardımcı olur. Albüm kapağını ise oynatma sonrasında mobil ses ayrıştırıcısı oluşturur. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

**Yedek müzik notası görünmeye devam ediyorsa**

50 MiB üzerindeki dosyalarda tam etiket okuması bilerek atlanır. Desteklenmeyen kapsayıcılar oynatılabilse de gömülü kapak sağlamayabilir. Kapak yerel olarak yazılamazsa metin etiketleri korunur. Bu nedenle başlık ve sanatçı yedek simgenin yanında görünebilir. Uygulamayı kaldırıp yeniden kurmak yerel önbellek verisini temizleyebilir. Ancak kaynakta olmayan kapak görselini oluşturamaz.

Tarayıcı önizleme ekran görüntüsünde albüm kapağı işlemcisi yoktur. Bunu yalnız mobil oynatıcıya dönmeden önce mevcut dosyayı ve sürümü belirlemek için kullanın.

## Beklenen sonuç

En fazla 50 MiB boyutundaki desteklenen parça, oynatma başarılı yerel ayrıştırmayı başlattıktan sonra en fazla 2 MiB boyutundaki gömülü JPEG veya PNG kapağı gösterir.

## İlgili kılavuzlar

- [Dosyaları önizleyin](/files/preview-files)
- [Dosya ayrıntılarını görüntüleyin](/files/file-details)