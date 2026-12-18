---
{
  "articleId": "hc-music-missing-songs",
  "locale": "tr",
  "revision": 1,
  "title": "Müzik’te eksik veya yanlış gruplanan şarkıları düzeltin",
  "summary": "Bir şarkının neden Müzik’te olmadığını, neden Bilinmeyen sanatçı olarak göründüğünü veya neden yanlış albüme düştüğünü öğrenin ve bunu Eksik etiketler listesi ile dosya etiketleri üzerinden düzeltin.",
  "category": "files",
  "articleSlug": "music-missing-songs",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts ve apps/api/src/pages/api/upload/[sessionId]/complete.ts kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bir şarkının yerine konan sürümünün etiketlerinin yeniden okunup okunmadığı doğrulanmadı.",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-audio-troubleshoot-missing-metadata",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Müzik’te şarkı eksik",
    "Bilinmeyen sanatçı",
    "Bilinmeyen albüm",
    "eksik etiketler",
    "yanlış albüm",
    "müzik görünmüyor",
    "şarkılar görünmüyor"
  ],
  "sourceRevision": 1,
  "sourceHash": "1ddb7a7eea39e3cd85eb6e7e4e8fc28de0dffe653f6942cca5749b1166c95ea0"
}
---
Müzik, kitaplığını Dosyalar’daki dosyalardan ve içlerindeki etiketlerden oluşturur. Bir şarkı eksikse veya yanlış yerde duruyorsa neden neredeyse her zaman aşağıdaki kontrollerden biridir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" alt="Dört panel: dosya biçimini kontrol etme, Eksik etiketler’i açma, etiketleri düzeltip yeniden yükleme ve ardından Şarkılar’da arama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Eksik veya bölünmüş albümlerin çoğu dosyaların içindeki etiketlerden kaynaklanır. <a class="workflow-map-full" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Şarkı Müzik’te hiç yok

- **Biçim desteklenmiyor.** Müzik; MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF, WMA ve MKA dosyalarını çalar. Diğer ses dosyaları Dosyalar’da kalır.
- **Şarkı Silindi bölümünde.** Geri yükleyin, şarkı çalma listeleri dahil geri gelir. [Silinen dosya ve klasörleri geri yükleyin](/files/restore-deleted) rehberine bakın.
- **Şarkıyı açamıyorsunuz.** Müzik, Dosyalar’daki erişiminizi izler. Kısıtlanmış bir klasör, kilitli bir klasör veya gizli bir dosya şarkıyı kitaplığınızın dışında tutar.
- **Şarkı yeni geldi.** dosya.dev’den yapılan yüklemeler saniyeler içinde görünür. Senkronizasyon, SFTP, WebDAV, S3 veya içe aktarma ile eklenen dosyalar birkaç dakika içinde alınır.
- **Kitaplık çok büyük.** Her çalışma alanı, en yeniden başlayarak en fazla 10.000 şarkı kullanır.

## Adımlar

1. Şarkıyı Dosyalar’da açın ve uzantısını yukarıdaki listeyle karşılaştırın.
2. Müzik’te **Şarkılar** bölümünü açın ve **Şarkılarda ara** alanına başlığının veya dosya adının bir kısmını yazın.
3. Etiketlerini bulamadığımız veya okuyamadığımız şarkıları görmek için **Eksik etiketler** filtresini seçin.
4. Etiketleri bilgisayarınızdaki bir etiket düzenleyiciyle, örneğin müzik uygulamanızdakiyle düzeltin.
5. Müzik’in yeni etiketleri okuması için düzeltilmiş dosyayı yeniden yükleyin.
6. **Şarkılar** içinde yeniden arayın ve başlığın, sanatçının ve albümün doğru olduğunu doğrulayın.

Müzik dosyalarınızdaki etiketleri hiçbir zaman değiştirmez. **Albümü düzenle** de değiştirmez.

## Bilinmeyen sanatçı veya Bilinmeyen albüm

Sanatçı etiketi olmayan bir şarkı **Şarkılar** altında listelenir, ancak **Sanatçılar** altında görünmez. Ad gerektiren kartlar ve sayfalar **Bilinmeyen sanatçı** veya **Bilinmeyen albüm** gösterir. Düzeltmek için eksik etiketi dosyaya ekleyin.

## Bir albüm birkaç albüme bölünmüş

Şarkılar yalnızca albüm adı ve albüm sanatçısı eşleştiğinde aynı albüme girer. Bir parçadaki konuk sanatçı veya biraz farklı bir albüm adı ikinci bir albüm oluşturur. Her parçaya ana grup gibi aynı **albüm sanatçısı** etiketini ve aynı albüm adını verin. Büyük harfler ve fazladan boşluklar fark etmez.

## Kapak veya şarkı sözü yok

Kapaklar ve şarkı sözleri dosyanın içinden gelir. Görseli veya sözleri etiket düzenleyicinizle dosyaya gömün ve dosyayı yeniden yükleyin. [Eksik ses üstverisini düzeltin](/files/audio-troubleshoot-missing-metadata) rehberine bakın.

## Beklenen sonuç

Şarkı **Şarkılar** altında listelenir, doğru albümde ve sanatçıda yer alır ve artık **Eksik etiketler** altında görünmez.

## İlgili rehberler

- [Müziğinizi dosya.dev’de dinleyin](/files/music-listen)
- [Müzik’te albüm oluşturun veya etiketlerinizden gelen albümleri kullanın](/files/music-albums)
