---
{
  "articleId": "hc-mobile-video-playback",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil görüntüleyicide video oynatın",
  "summary": "Mobil videoyu yerel kontrollerle oynatıp konum seçin. Bir saatlik akış URL’sini, 15 saniyelik takılma durumunu ve desteklenmeyen kodeklerde çözümü anlayın.",
  "category": "files",
  "articleSlug": "mobile-video-playback",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/src/viewer/stages/VideoStage.tsx, apps/mobile/src/viewer/stages/VlcVideoStage.tsx, apps/mobile/src/viewer/videoSupport.ts, apps/mobile/src/viewer/useFilePreview.ts kaynaklarıyla yerel olarak incelendi. Üretim davranışı denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobil video oynatma",
    "Mobil medya görüntüleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "91b9c7fddcb1e96efdc7127a4528551dd3c49bc344a632a413e4ac9a5bab59d2"
}
---
Kapsayıcı destekleniyorsa mobil video telefonun yerel kontrollerini kullanır. iOS ile uyumsuz olduğu bilinen kapsayıcılarda modül varsa yerleşik libVLC sahnesi kullanılır. Uzun oynatmanın eski beş dakikalık sınırı aşabilmesi için akış URL’leri bir saatlik istenir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" alt="Mobil videoyu açıp ilk kareyi bekleyin. Varsa libVLC ile konum seçin. Çözülemeyen biçimi izin varsa kaydedin. Hem görüntüyü hem sesi doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobil videoyu açıp ilk kareyi bekleyin. Varsa libVLC ile konum seçin. Çözülemeyen biçimi izin varsa kaydedin. Hem görüntüyü hem sesi doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Yerel sahne tam ekranı ve resim içinde resmi destekler. iOS üzerinde MKV, WebM, AVI, WMV, FLV, OGV, MPG, MPEG, RMVB ve TS, AVPlayer dışına yönlendirilir. Android önce kendi oynatıcısını dener. Kimlik doğrulama üstbilgisi ekleyemediği için salt görüntüleme kaynağı libVLC’ye aktarılamaz.

## Adımlar

1. **Dosyalar** bölümünden videoyu açın. İlk siyah yüzeye bakarak karar vermek yerine bir kare bekleyin.
2. Göründüğünde yerel oynatma, duraklatma, konum, tam ekran veya resim içinde resim kontrollerini kullanın.
3. libVLC sahnesinde oynat düğmesini kullanın. Süre algılandıktan sonra konum çubuğuna dokunun.
4. İlk kare olmadan 15 saniye sonra **Hâlâ yükleniyor** görünürse kararlı bağlantıda **Tekrar** seçeneğini seçin.
5. Telefon biçimi çözemiyorsa **Telefona kaydet** seçeneğini seçip uyumlu oynatıcıda açın. Salt görüntüleme dosyaları Kaydet sunmayabilir.
6. Dosyayı bu cihazda kullanılabilir saymadan seçili konumdan sonrasının oynatıldığını ve sesi doğrulayın.

15 saniyelik ileti dosyanın bozuk olduğunu kanıtlamaz. Hem zayıf bağlantıyı hem hiç kare üretemeyen çözücüyü kapsar. libVLC hataları **Bu video oynatılamadı.** der; izin varsa Tekrar veya Kaydet sunar. Kaydetme cihaz kopyası oluşturur; buluttaki aslı değiştirmez.

## Beklenen sonuç

Desteklenen dosya görüntü ve sesle oynar, seçili konuma geçer ve yerel gösterim kiplerine girebilir. Desteklenmeyen veya takılan oynatma sonsuz siyah ekran yerine Tekrar ya da Kaydet seçeneğiyle sonuçlanır.

## İlgili rehberler

- [Medya önizlemelerini kullanın](/files/media-preview-controls)
- [Mobilde indirin](/files/mobile-download-file)
