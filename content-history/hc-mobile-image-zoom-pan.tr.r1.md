---
{
  "articleId": "hc-mobile-image-zoom-pan",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde görseli yakınlaştırın ve kaydırın",
  "summary": "Mobilde tüm görseli doğru inceleyin. Parmakla yakınlaştırma/kaydırma olmadığını öğrenin. Ayrıntı için İndir veya Paylaş kullanın.",
  "category": "files",
  "articleSlug": "mobile-image-zoom-pan",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/ViewerChrome.tsx, apps/mobile/src/files/saveToDevice.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi; revizyon yayımlanmayı bekliyor. 2026-10-23 dar alt işlem etiketi kontrolü: apps/mobile/src/viewer/ViewerActions.tsx:61, apps/mobile/src/files/downloadModel.ts:171 içindeki ringLabel kullanır. Boşta görsel işlemi İndir’dir. ImageStage ayrı Kaydet alternatifi sunmaz. Davranış değişmedi.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobil görsel yakınlaştırma kaydırma",
    "mobil medya görüntüleme",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "a0e84f235c37b0f93a85ab03be601eadd15bc8d02b797a8b817e1ee1ec4551d9"
}
---
Güncel mobil görsel sahnesi, `contain` ile görselin tamamını görüntüleyiciye sığdırır. Parmakla yakınlaştırma veya sürükleyerek kaydırma yoktur. Bu hareketler dosya.dev içinde daha çok ayrıntı göstermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" alt="Tümünü sığdıran önizleme, denetimleri gizlemek için dokunma, yakınlaştırma olmaması, İndir/Paylaş ve başka uygulamada incelemeyle mobil görsel akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tümünü sığdıran önizlemeyi açın. Görüntüleme alanını genişletmek için denetimleri gizleyin. Yakınlaştırma sınırını dikkate alın. İzin varsa dışa aktarıp ayrıntıyı başka yerde doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Yerel yükleyici başarılı olunca doğal piksel boyutları bildirilir. Kısıtsız görseller diskte, salt görüntüleme ve tam kilitli görseller yalnızca bellekte önbelleklenebilir.

## Adımlar

1. Görseli açıp ad, tür, boyut ve kilit rozetini doğrulayın.
2. Yükleme simgesi kalkınca üstveri satırındaki ölçülen boyutları okuyun.
3. Üst/alt denetimleri gizlemek ve en geniş sığdırma alanını kullanmak için sahneye bir kez dokunun.
4. Parmak/sürükleme hareketlerine güvenmeyin. Yayımlanan sahnede yakınlaştırma/kaydırma işleyicisi yoktur.
5. İndirme izinliyse **İndir** veya **Diğer işlemler** → **Paylaş…** seçeneğini kullanın. Yerel kopyayı ayrıntılı yakınlaştıran fotoğraf uygulamasında açın.
6. Bulut dosyasında işlemden önce ayrıntıyı asıl ad ve boyutlarla karşılaştırın.

### Görsel çözülemezse

Görüntüleyici aktarım hatasını desteklenmeyen çözücüden ayırır. Bayt alımı hatasında **Yeniden dene** seçeneğini sunar. Telefonun çözemediği türü tekrar tekrar denemek yerine kaydedip uyumlu uygulamada açın. Örneğin dosya.dev görsel olarak tanısa da Android TIFF veya eski HEIC çözücüsünden yoksun olabilir.

**Salt görüntüleme**, İndir ve Paylaş işlemlerini bilerek kapatır. Küçültülmüş önizleme yine görünebilir ve ekran görüntüsü alınabilir. Tam kilitli görselin baytları için önce kilidi açılmalıdır.

### Kaydırmak dosyalar arasında geçiştir

Klasör listesinden açıldıysa yatay kaydırma komşu dosyaya geçer. Geçerli görseli kaydırmaz. İki yandaki görseller önceden alınabilir. Ancak yalnızca etkin sayfa tam sahnesini çözümler. Geçerli dosyayı alt panelden veya addan doğrulayın.

## Beklenen sonuç

dosya.dev görselin tamamını kırpmadan gösterir. Çözülünce boyutlarını bildirir. İnce ayrıntıları yakınlaştırmak, izinli İndir/Paylaş sonrası başka bir görüntüleyici gerektirir. Kısıtlılar dışa aktarma denetimi olmadan görüntülenebilir.

## İlgili rehberler

- [Medya önizlemelerini kullanma](/files/media-preview-controls)
- [Mobilde indirme](/files/mobile-download-file)
