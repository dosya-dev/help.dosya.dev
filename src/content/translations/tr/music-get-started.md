---
{
  "articleId": "hc-music-get-started",
  "locale": "tr",
  "revision": 1,
  "title": "Müziğinizi dosya.dev’de dinleyin",
  "summary": "Dosyalar’da tuttuğunuz şarkıları çalmak için Müzik’i açın. Albümler ve sanatçılar etiketlerden oluşur. Hangi biçimlerin ve klasörlerin sayıldığını öğrenin.",
  "category": "files",
  "articleSlug": "music-listen",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts ve apps/api/src/pages/api/upload/[sessionId]/complete.ts kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Müzik ilk kez açıldıktan sonra büyük ve mevcut bir kitaplığın görünmesinin ne kadar sürdüğü canlı ortamda ölçülmedi.",
  "related": [
    "hc-music-playlists",
    "hc-music-albums",
    "hc-music-player",
    "hc-music-missing-songs",
    "hc-carplay-browse-library"
  ],
  "keywords": [
    "Müzik",
    "müzik kitaplığı",
    "müziğimi çalma",
    "dosya.dev’de müzik dinleme",
    "müzik çalar",
    "Şimdi dinle",
    "desteklenen ses biçimleri"
  ],
  "sourceRevision": 1,
  "sourceHash": "ae090654d5ebcf165d87b3b1ee2c9f5ba3886860c8de5d1f837b6dba7e044b1a"
}
---
Müzik, dosyalarınızdan oluşan bir müzik çalardır. dosya.dev’de tuttuğunuz şarkıları bulur, albümleri ve sanatçıları etiketlerinden oluştururuz. Böylece elle düzenlemeniz gereken bir şey kalmaz. Şarkılar Dosyalar’da bulundukları yerde kalır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-listen-help-workflow-2026-12-18.webp" alt="Dört panel: Dosyalar kenar çubuğundan Müzik’i açma, tanıtım ekranını okuma, Şimdi dinle’ye göz atma ve bir şarkı çalma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Müzik, Dosyalar’da zaten tuttuğunuz şarkıları bulur ve etiketlerine göre gruplar. <a class="workflow-map-full" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Müzik, uçtan uca şifreli olmayan her çalışma alanında bulunur. **Müzik bu çalışma alanında kullanılamıyor.** mesajını görüyorsanız orada kapalıdır. Destek ekibine yazın, sizin için kontrol edelim.
- Rolünüzde **Müziğe eriş** izni olmalıdır. Yerleşik Sahip, Yönetici, Üye ve Görüntüleyen rollerinde bu izin vardır.
- Müzik web uygulamasında, masaüstü uygulamasında ve telefon uygulamasında çalışır. Çalma listeleriniz aralarında sizinle gelir, CarPlay ile arabaya da.

## Hangi şarkılar görünür

- **Biçimler:** MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF, WMA ve MKA.
- **Klasörler:** Silindi bölümü dışında, çalışma alanının herhangi bir klasöründeki her ses dosyası. Yalnızca Dosyalar’da açabildiğiniz şarkıları görürsünüz.
- **Etiketler:** başlık, sanatçı, albüm, albüm sanatçısı, parça ve disk numarası, yıl, tür ve gömülü kapak bilgilerini okuruz. Başlık etiketi olmayan bir şarkı dosya adıyla görünür.
- **Kitaplık boyutu:** çalışma alanı başına en fazla 10.000 şarkı. Bunun üstünde en yeni yüklemeler kullanılır.

## Adımlar

1. Dosyalar kenar çubuğunda **Müzik** seçin. Albüm’ün hemen altında yer alır.
2. **Tüm müziğiniz tek yerde** tanıtım ekranında **Şimdi dinle** seçin. Henüz müziğiniz yoksa önce **Şarkı ekle** seçin.
3. Sekmeleri kullanın: **Şimdi dinle**, **Çalma listeleri**, **Albümler**, **Sanatçılar** ve **Şarkılar**.
4. Çalmaya başlamak için bir şarkı, albüm veya çalma listesi seçin.
5. Alttaki oynatıcı çubuğunu izleyin. Bir şey çalarken kenar çubuğundaki Müzik satırında küçük bir ekolayzer görünür.
6. Şimdi dinle’deki **Devam et** bölümünü kontrol edin. Çaldığınız şarkı ilk sırada olmalıdır.

**Şarkı ekle** yalnızca ses dosyalarını yükler ve klasör oluşturma izniniz varsa onları en üst düzeydeki **Music** klasörüne koyar. Diğer dosyalar **Şarkı olmayan dosyaları dışarıda bıraktık.** mesajıyla atlanır. Yeni yüklemeler saniyeler içinde okunur. Senkronizasyon veya SFTP gibi başka bir yolla gelen şarkılar birkaç dakika içinde görünür.

## Şimdi dinle

- **Devam et:** son çaldığınız altı şey.
- **Sizin için:** **Favoriler**, **Son eklenenler** (son 30 gün), **En çok çalınanlar** (sizin son 30 gününüz) ve **Eksik etiketler**.
- Her birinde **Tümünü gör** bulunan **Çalma listeleri**, **Albümleriniz** ve **Şarkı etiketlerinizden** bölümleri.

Bir çalma, 30 saniye dinledikten sonra veya daha kısa bir şarkının sonunda sayılır.

## Beklenen sonuç

Şarkılarınız **Şarkılar** altında görünür, etiketlerine göre albümler ve sanatçılar hâlinde gruplanır ve herhangi bir Müzik sayfasından çalınır.

## İlgili rehberler

- [Çalma listesi oluşturun, paylaşın ve sıralayın](/files/music-playlists)
- [Müzik oynatıcısını ve Şimdi çalıyor ekranını kullanın](/files/music-player)
- [Müzik’te eksik veya yanlış gruplanan şarkıları düzeltin](/files/music-missing-songs)
- [Aracınızda dosya.dev ses kitaplığına göz atın](/files/carplay-browse-library)
