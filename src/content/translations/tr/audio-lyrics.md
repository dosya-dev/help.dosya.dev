---
{
  "articleId": "hc-audio-lyrics",
  "locale": "tr",
  "revision": 1,
  "title": "Zamanlı veya gömülü şarkı sözlerini gösterin",
  "summary": "dosya.dev içinde gömülü MP3 şarkı sözlerini görüntüleyin. Zamanlı LRC satırlarını düz metinden ayırın ve ses dosyasını değiştirmeden eksik Şarkı sözleri sekmesini inceleyin.",
  "category": "files",
  "articleSlug": "audio-lyrics",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/use-lyrics.ts, apps/web/src/components/audio/lyrics-panel.tsx ve packages/audio-player/src/tags/id3.ts üzerinden yerel doğrulama yapıldı. Üretim ortamındaki ses etiketleri değiştirilmedi. Üretim ortamında işlem yapılmadı.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "ses şarkı sözleri",
    "medya ve belge önizlemeleri",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "feee6348c42ad140f27efec00dc51234bcacce4e51269d6235d4a66420826579"
}
---
Web oynatıcısı, saklanan ses dosyasının ilk 262.144 baytını tek aralık isteğiyle okur. MP3 dosyalarında ID3 USLT çerçevesini veya şarkı sözü etiketli TXXX çerçevesini çıkarabilir. dosya.dev klasörde ayrı LRC dosyası aramaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" alt="İlk 256 KiB etiket okumasını, koşula bağlı Şarkı sözleri sekmesini, zamanlı vurgulamayı ve düz metin görünümünü gösteren gömülü şarkı sözü akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şarkı sözleri sekmesini yalnız mevcut dosyada görünüyorsa kullanın. Desteklenen şarkı sözü etiketi bulunamadığında dosya.dev bu sekmeyi gizler. <a class="workflow-map-full" href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Gömülü şarkı sözü üstverisi olan MP3 kullanın. Ortak ayrıştırıcı, dosyanın başındaki ID3 bilgisini veya MP3 uzantısını tanır. MP4 ve M4A üstveri ayrıştırıcısı şu anda başlık, sanatçı, albüm, süre ve kapak görseli döndürür. Şarkı sözü döndürmez.
- Şarkı sözü bloğu dosyanın kendi etiket başlığında bulunmalıdır. Web görüntüleyicisi song.lrc gibi yanındaki ayrı dosyayı yüklemez.
- Şarkı sözlerini açmak dosyayı değiştirmez. Şarkı sözü metni yüklenmez, düzenlenmez veya harici arama hizmetine gönderilmez.

## Adımlar

1. MP3 dosyasını **Dosyalar** bölümünde açın. Etiket isteğinin tamamlanmasını bekleyin. Başlık üstverisi yoksa oynatıcı yine dosya adını kullanır.
2. **Sıradakiler** yanında **Şarkı sözleri** sekmesini arayın. Bu sekme yalnız ayrıştırılan etikette en az bir boş olmayan şarkı sözü satırı varsa gösterilir.
3. **Şarkı sözleri** sekmesini seçip oynatmayı başlatın. Zamanlı içerik, satır başındaki **[mm:ss]**, **[mm:ss.xx]** veya **[mm:ss:xxx]** biçimlerini kabul eder. Aynı satırın başında birden fazla zaman damgası olabilir.
4. Oynatma ilgili zamana ulaştığında mevcut satırın kalınlaştığını doğrulayın. Panel bu satırı yumuşak kaydırmayla ortalar. Hareket azaltma açıksa animasyonsuz geçer.
5. Zamansız metinde, boş olmayan her kaynak satırının sırayla göründüğünü doğrulayın. Kullanılabilir oynatma zamanı bulunmadığından bu satırlar sabit kalır.
6. Parçayı değiştirip sekmeyi yeniden denetleyin. Yeni parçada şarkı sözü yoksa önceki dosyadan açık kalan Şarkı sözleri sekmesi otomatik kapanır.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Gömülü şarkı sözlerini okumadan önce etkin ses dosyası adını doğrulamak için kullanılan dosya.dev görüntüleyici örneği." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Her parçanın etiket verisi ayrı alınıp ayrıştırıldığı için şarkı sözlerini etkin dosya adıyla karşılaştırın. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Şarkı sözleri görünmüyorsa

Sekme yoksa ilk 256 KiB içinde desteklenen, boş olmayan şarkı sözü bulunamamış, etiket isteği sonuçlanmamış veya kapsayıcı ayrıştırıcısı şarkı sözlerini sunmamıştır. **[ar:...]** gibi üstveri başlıkları ve yalnız zaman damgası içeren boş satırlar atılır. Normal şarkı sözü metninin sonrasındaki zaman damgaları, oynatma zamanı olarak değil metin olarak değerlendirilir.

Panelde **Bu dosyada şarkı sözleri yok** durumu bulunur. Ancak ayrıştırıcı hiç satır döndürmediğinde oynatıcı normalde Şarkı sözleri sekmesini gizler. Oynatma ve kuyruk şarkı sözleri olmadan devam eder. Üstveriyi doğrulamak veya eklemek için özgün dosyayı indirip ayrı etiket düzenleyicisinde inceleyin. dosya.dev dışında yaptığınız değişikliklerin burada görünmesi için yeni sürüm yüklemeniz gerekir.

## Beklenen sonuç

Desteklenen gömülü etiket, o parça için Şarkı sözleri sekmesini açar. Zamanlı satırlar oynatmayı izler. Düz satırlar okunabilir kalır. Eksik üstveri sesi kesmez veya saklanan dosyayı değiştirmez.

## İlgili kılavuzlar

- [Medya önizleme kontrolleri](/files/media-preview-controls)
- [Dosyaları önizleyin](/files/preview-files)