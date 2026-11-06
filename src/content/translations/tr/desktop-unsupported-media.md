---
{
  "articleId": "hc-desktop-unsupported-media",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü uygulamasında desteklenmeyen medyayı açın",
  "summary": "Masaüstü önizlemesi medyayı gösteremiyorsa İndir seçeneğini kullanın. Kopyayı uyumlu uygulamada açın. Bulut nesnesinin değişmediğini doğrulayın.",
  "category": "desktop",
  "articleSlug": "desktop-unsupported-media",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/desktop/src/renderer/components/files/FileViewer.tsx, apps/desktop/src/renderer/components/files/OfficePreview.tsx ve apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx üzerinden yerelde kaynak kodu incelendi. Üretimde medya indirmeleri tekrarlanmadı.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "masaüstü desteklenmeyen medya",
    "masaüstü medya oynatma",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "4cb1bc7daa4c61cc3881f8c0c65e5f860f90a0913c6fcf70263980930638be8c"
}
---
Kayıtlı dosya sağlam olsa bile satır içi önizleme çalışmayabilir. Nesneyi dosya.dev üzerinden indirin. Kaydedilen kopyayı kodeğini veya biçimini destekleyen uygulamada açın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" alt="Desteklenmeyen medya: görüntüleyici mesajını okuyun, İndir seçeneğini seçin, dosyayı kaydedin, başka uygulamada açıp doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Desteklenmeyen önizlemeyi gösterim sınırı olarak değerlendirin. Doğrulama için indirilen dosyayı kullanın. <a class="workflow-map-full" href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Seçilen dosyanın adını, uzantısını, boyutunu ve çalışma alanını doğrulayın. Rolünüz `download_files` içermelidir. Bu izin yoksa üstverileri görebilseniz bile kurtarma işlemi kullanılamaz.

Görüntüleyicide **Bu dosya türü önizlenemiyor. Dosyayı indirin.** görünebilir. Office dönüştürme, video ve ses çözümleme için ayrı yedek mesajlar da vardır. 2 MiB üstü metin dosyaları satır içinde önizlenmez. Sözdizimi renklendirmesi 300 × 1024 UTF-16 kod birimiyle sınırlıdır.

## Adımlar

1. Medya dosyasını masaüstü görüntüleyicide açın. Baytların bozuk olduğunu varsaymak yerine tam önizleme veya çözümleme mesajını kaydedin.
2. Desteklenmeyen medyanın uzantısını ve boyutunu kaynakla veya beklenen dosya.dev yükleme kaydıyla karşılaştırın.
3. Masaüstü görüntüleyicide **İndir** seçeneğini seçin. Kaydetme penceresinde güvenilir yerel hedef belirleyin.
4. **İndirildi** bildirimini bekleyin. Görünen yolu not edip gerekirse **Klasörde göster** seçeneğini kullanın.
5. Kaydedilen kopyayı uyumlu yerel uygulamada açın. Medya, belge veya metin içeriğini test edin.
6. dosya.dev uygulamasına dönün. İndirme sonrası özgün bulut yolu ve üstverilerin değişmediğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Masaüstü uygulamasında desteklenmeyen medyayı açma: dosya.dev masaüstü genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Masaüstü uygulamasında desteklenmeyen medyayı açma: dosya.dev masaüstü uygulamasının genel bakış sayfası. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Başarılı indirme yıkıcı değildir. Yerel kopya oluşturur ve bulut nesnesini değiştirmez. Masaüstü uygulaması bu durumda **Birlikte aç** işlemi sunmaz. Harici açma kaydettikten sonra yapılır.

## Beklenen sonuç

Kaydedilen yerel kopya uyumlu uygulamada açılır ve beklenen dosyayla eşleşir. İndirme taşımadığı, yeniden adlandırmadığı veya silmediği için bulut öğesi özgün yolunda kalır.

Bildirim **Dosya indirilemedi.** diyorsa `download_files`, boş disk alanı ve bağlantıyı doğrulayın. Bağımsız uygulamada da çalışmayan dosya için sağlam olduğu bilinen kaynaktan yeniden yükleme gerekebilir.

## İlgili kılavuzlar

- [Medya önizlemelerini kullanın](/files/media-preview-controls)
- [Ses kuyruğunu yönetin](/files/audio-queue)
