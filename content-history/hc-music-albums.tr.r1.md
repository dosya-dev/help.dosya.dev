---
{
  "articleId": "hc-music-albums",
  "locale": "tr",
  "revision": 1,
  "title": "Müzik’te albüm oluşturun veya etiketlerinizden gelen albümleri kullanın",
  "summary": "Müzik’teki iki tür albümü tanıyın, kapağı ve ayrıntılarıyla kendi albümünüzü oluşturun ve albümü düzenlemenin şarkı dosyalarınızı hiçbir zaman değiştirmediğini bilin.",
  "category": "files",
  "articleSlug": "music-albums",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts ve apps/api/src/pages/api/upload/[sessionId]/complete.ts kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Albüm silme seçenekleri masaüstü ve mobil kaynak kodundan okundu. Masaüstü ve telefon pencereleri açılmadı.",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-music-missing-songs",
    "hc-audio-metadata"
  ],
  "keywords": [
    "müzik albümü",
    "etiketlerden albüm",
    "albüm oluşturma",
    "albüm düzenleme",
    "albüm kapağı",
    "EP",
    "single",
    "Albümleriniz"
  ],
  "sourceRevision": 1,
  "sourceHash": "3348e9251e55f7e6996cdbc8ff037a600f075390de121dafdb5ff659d7ff0d44"
}
---
Müzik’teki **Albümler** sekmesinde iki bölüm vardır. Birbirlerine benzerler ama farklı çalışırlar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-albums-help-workflow-2026-12-18.webp" alt="Dört panel: Albümler sekmesi, albüm oluşturma, şarkı ekleme ve albüm ayrıntılarını kontrol etme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Etiketlerinizden gelen albümler sizin için oluşturulur. Albümleriniz ise sizin oluşturup düzenlediğiniz albümlerdir. <a class="workflow-map-full" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

- **Şarkı etiketlerinizden** bölümündeki albümler, dosyalarınızdaki albüm ve albüm sanatçısı etiketlerinden sizin için oluşturulur. Bunları düzenleyemez, paylaşamaz veya yeniden sıralayamazsınız. Birini değiştirmek için dosyaların kendi etiketlerini değiştirin.
- **Albümleriniz**, sizin veya bir ekip arkadaşınızın **Yeni albüm** ile oluşturduğu albümlerdir. Kapağı, ayrıntıları, şarkıları ve albümü kimlerin görebileceğini siz seçersiniz.

## Etiket albümleri nasıl gruplanır

Şarkılar, aynı albüm adını ve albüm sanatçısını (albüm sanatçısı yoksa sanatçıyı) paylaştıklarında aynı albüme girer. Büyük harfler ve fazladan boşluklar dikkate alınmaz. Parçalar disk ve parça sırasına göre listelenir. Albüm etiketi olmayan şarkılar hiçbir etiket albümünde yer almaz, ancak **Şarkılar** altında görünmeye devam eder. [Müzik’te eksik veya yanlış gruplanan şarkıları düzeltin](/files/music-missing-songs) rehberine bakın.

## Adımlar

1. Müzik’te **Şimdi dinle** veya **Albümler** bölümünü açıp **Yeni albüm** seçin. Seçenek soluksa rolünüz klasör oluşturamadığı için albüm de oluşturamaz.
2. Bir kapak, başlık ve sanatçı ekleyin.
3. Bir tür seçin: Albüm, EP, Single, Canlı, Mixtape veya Derleme. İsterseniz yayın tarihi, müzik türü ve açıklama da ekleyin.
4. Şarkıları ekleyin, ardından albümü kimlerin görebileceğini seçin: yalnızca siz, seçilen kişiler veya çalışma alanındaki herkes.
5. Kaydedin, ardından albümü **Albümleriniz** bölümünden açın.
6. Parça sırasını kontrol edin ve ilk şarkıyı doğrulamak için **Oynat** seçin.

## Düzenleme neyi değiştirir

**Albümü düzenle** yalnızca dosya.dev’deki albümü değiştirir. Şarkı dosyalarınızın içindeki etiketler aynı kalır. Bu yüzden şarkılar asıl etiket albümlerinde de gruplanmaya devam eder. Bir albümü yeniden adlandırmak klasörünü de yeniden adlandırır.

Oluşturduğunuz her albüm, Dosyalar’da **Music** altında albümün adını taşıyan kendi klasörünü alır.

## Albümü silin

- **Web uygulaması:** albümü silmek, klasörünü ve içindeki şarkıları korur.
- **Masaüstü ve telefon uygulamaları:** **Albümü sil, klasörü koru** veya **Albümü ve klasörünü sil** seçeneklerinden birini seçersiniz. İkinci seçenek klasörü ve şarkılarını Silindi bölümüne taşır. Onları oradan geri yükleyebilirsiniz.

## Beklenen sonuç

Albümünüz kapağınız ve sıranızla **Albümleriniz** altında görünür. Etiket albümleri dosyalardaki etiketlerle eşleşmeye devam eder.

## İlgili rehberler

- [Müziğinizi dosya.dev’de dinleyin](/files/music-listen)
- [Çalma listesi oluşturun, paylaşın ve sıralayın](/files/music-playlists)
- [Ses başlığını ve sanatçı üstverisini okuyun](/files/audio-metadata)
