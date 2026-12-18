---
{
  "articleId": "hc-music-player",
  "locale": "tr",
  "revision": 1,
  "title": "Müzik oynatıcısını ve Şimdi çalıyor ekranını kullanın",
  "summary": "Çalmayı Müzik oynatıcı çubuğundan yönetin, sıra ve şarkı sözleri için Şimdi çalıyor ekranını açın, klavye kısayollarını kullanın ve masaüstü ile telefonun nasıl ayrıldığını öğrenin.",
  "category": "files",
  "articleSlug": "music-player",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts ve apps/api/src/pages/api/upload/[sessionId]/complete.ts kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Kilit ekranı ve sistem medya denetimleri yalnızca kodda kontrol edildi. Telefon oynatıcısı şarkı sözleri açısından kontrol edilmedi.",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-audio-lyrics",
    "hc-audio-keyboard-controls"
  ],
  "keywords": [
    "Şimdi çalıyor",
    "müzik oynatıcı",
    "Sıradaki",
    "müzik sırası",
    "şarkı sözleri",
    "birini tekrarla",
    "karıştır",
    "müzik klavye kısayolları",
    "mini oynatıcı"
  ],
  "sourceRevision": 1,
  "sourceHash": "1d445b4fe74e384c06acf7838b94915ba6a3a0c0023d77545be7ecb859337dce"
}
---
Müzik’te bir şarkı çalarken her Müzik sayfasının altında bir oynatıcı çubuğu durur. dosya.dev’in başka bölümlerine geçtiğinizde de ses çalmaya devam eder. Geri dönüş yolunu bulabilmeniz için kenar çubuğundaki Müzik satırında bir ekolayzer görünür.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-player-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-player-help-workflow-2026-12-18.webp" alt="Dört panel: oynatıcı çubuğu, Şimdi çalıyor ekranını açma, Sıradaki ve Şarkı sözleri sekmelerine geçme ve tekrarlamayı kullanma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Oynatıcı çubuğu her Müzik sayfasının altında kalır. Şimdi çalıyor ekranı sırayı ve şarkı sözlerini ekler. <a class="workflow-map-full" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Oynatıcı çubuğu

Çubukta **Karıştır**, **Önceki parça**, **Oynat** veya **Duraklat**, **Sonraki parça** ve **Tekrarla** düğmeleri, bir oynatma konumu çubuğu, Favoriler için bir kalp, **Şarkı sözleri**, **Sıra** ve ses düzeyi bulunur. Tekrarla sırasıyla tümünü tekrarla, birini tekrarla ve kapalı arasında geçiş yapar. Üç saniyeden fazla çalındıysa Önceki parça şarkıyı baştan başlatır.

**Şimdi çalıyor** ekranını açmak için kapağı seçin.

## Adımlar

1. Müzik’te bir şarkı, albüm veya çalma listesi başlatın.
2. **Şimdi çalıyor** ekranını açmak için oynatıcı çubuğundaki kapağı seçin.
3. Sırayı görmek için **Sıradaki** sekmesini açın.
4. Sözleri takip etmek için **Şarkı sözleri** sekmesini açın.
5. Atlamak için 15 saniye geri ve ileri düğmelerini veya dalga biçimini kullanın.
6. **Geri** seçin ve şarkının oynatıcı çubuğunda çalmaya devam ettiğini doğrulayın.

## Şarkı sözleri

Şarkı sözleri, şarkı dosyasının kendi etiketlerinden gelir. Zamanlı sözler şarkıyla birlikte kayar. Düz sözler metin olarak görünür. Şarkının yanındaki ayrı bir .lrc dosyası kullanılmaz. **Bu dosyada şarkı sözleri yok** görüyorsanız dosya söz içermiyordur. [Zamanlı veya gömülü şarkı sözlerini gösterin](/files/audio-lyrics) rehberine bakın.

## Klavye kısayolları

Bunlar, açık bir pencere yokken Müzik sayfalarında çalışır.

| Tuş | İşlem |
|---|---|
| Boşluk veya K | Oynat veya duraklat |
| Sol veya Sağ ok | 5 saniye geri veya ileri |
| J veya L | 15 saniye geri veya ileri |
| Shift + Sol veya Sağ ok | Önceki veya sonraki şarkı |
| M | Sesi kapat |

## Uygulamalarda

- **Masaüstü uygulaması:** oynatıcı çubuğu yalnızca Müzik’te değil her sayfadadır. **Mini oynatıcıyı aç** küçük ve ayrı bir pencere açar. Şimdi çalıyor sayfası veya şarkı sözü görünümü yoktur. Karıştırma liste sayfalarında bulunur.
- **Telefon uygulaması:** tam ekran oynatıcıda karıştırma ve tekrarlama vardır. Müzik, CarPlay ile arabada da çalar.

Tarayıcının çalamadığı bir şarkı atlanır. Müzik tek bir çalışma alanına ait olduğu için çalışma alanı değiştirmek çalmayı durdurur ve sırayı temizler.

## Beklenen sonuç

Siz gezinirken çalma sürer, **Sıradaki** içindeki sıra sizin başlattığınızla eşleşir ve kısayollar Müzik sayfalarında yanıt verir.

## İlgili rehberler

- [Müziğinizi dosya.dev’de dinleyin](/files/music-listen)
- [Ses oynatmak için klavye kontrollerini kullanın](/files/audio-keyboard-controls)
