---
{
  "articleId": "hc-desktop-audio-lyrics",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü ses oynatıcısında şarkı sözlerini gösterin",
  "summary": "Masaüstü ses önizlemesinde gömülü şarkı sözlerini okuyun, zamanlı satırları oynatırken izleyin ve Şarkı sözleri sekmesinin neden görünmediğini öğrenin.",
  "category": "desktop",
  "articleSlug": "desktop-audio-lyrics",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/LyricsPanel.tsx, apps/desktop/src/renderer/components/files/audio/useLyrics.ts, apps/desktop/src/renderer/components/files/audio/useAudioTags.ts, packages/audio-player/src/lyrics/lrc.ts, packages/audio-player/src/tags/parse.ts ve apps/desktop/tests/e2e/audio-viewer.spec.ts üzerinden yerel kaynak incelemesi yapıldı. Başlangıçtaki 256 KiB okuma, yalnızca ID3’ten şarkı sözü çıkarma, zamanlı ve zamansız gösterim, etkin satıra kaydırma ve sekmenin görünmediği durum doğrulandı. Üretim davranışı yeniden denenmedi.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "masaüstü ses şarkı sözleri",
    "masaüstü medya oynatma",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "db1e6958d75fcfde8bcb6ffba1e0c376d18325fedbb3b492df56e8b53fa2aebe"
}
---
dosya.dev, ses dosyasının başına yakın bir ID3 şarkı sözü çerçevesindeki sözleri gösterir. Yanındaki `.lrc` dosyasını aramaz, dış hizmetten söz almaz ve MP4/M4A üstverisinden şarkı sözü çıkarmaz.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp" alt="Ses oynatıcısının şarkı sözleri sekmesinde, oynatma konumunu izleyen gömülü zamanlı satırlar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Şarkı sözleri sekmesi parçanın kendi söz etiketini okur. Zamanlı satırlar oynatmayla birlikte vurgulanıp kaydırılır. <a href="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Şarkı sözü verisi ilk **256 KiB** içine sığan ID3 etiketli bir parça seçin. Masaüstü oynatıcı, yetkilendirilmiş ham URL üzerinden bu ilk baytları tek aralık isteğiyle okur. Daha büyük etiket bu aralıkta kesilirse üstveri kısmi veya boş olabilir. MP4/M4A ayrıştırıcısı başlık, sanatçı, albüm ve kapak görseli döndürebilir ancak şarkı sözü döndürmez. Ayrıştırılan hiçbir etiket bulut depolamaya geri yazılmaz.

## Adımlar

1. Parçayı **Dosyalar** içinde açıp üstverisinin yüklenmesini bekleyin.
2. **Sıradakiler** yanındaki **Şarkı sözleri** sekmesini seçin. Sekme yalnızca boş olmayan gömülü şarkı sözü bulunursa görünür.
3. Oynatmayı başlatın. Şarkı sözü etiketindeki LRC biçimli zamanlı satırlar, zamanı gelince vurgulanıp panelin ortasına doğru kaydırılır.
4. Zaman damgasız sözlerde düz satırları sırayla okuyun. Zamansız metinde etkin satır takibi yoktur.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Gömülü şarkı sözü üstverisi içeren parçayı seçmek için dosya.dev masaüstü dosya bağlamı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Etiketli kaynak dosyayı burada seçin. Ses paneli ayrı bir şarkı sözü dosyasını okumaz. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Vurgulanan söz, ses öğesinin mevcut zamanını izler. İleri veya geri konum seçince etkin satır yeniden hesaplanır. Azaltılmış hareket ayarlarında otomatik kaydırma yumuşak geçiş yerine anında yapılır.

## Beklenen sonuç

Gömülü sözler kaynak dosya değişmeden görünür. Zamanlı satırlar oynatma konumunu izler. Zaman bilgisi yoksa sabit şarkı sözü metni gösterilir.

## Sorun giderme

**Şarkı sözleri** yoksa ilk 256 KiB okunurken kullanılabilir ID3 şarkı sözü bulunmamıştır. Ayrı etiket düzenleyicisiyle ID3 uyumlu dosyaya söz ekleyin. Düzenlenen dosyayı uygun şekilde yükleyip yeniden açın. MP4/M4A şarkı sözü alanı veya yandaki `.lrc` dosyası bu paneli doldurmaz.

Oynatıcıdaki çözümleme hatası şarkı sözü ayrıştırmasından ayrıdır. dosya.dev **“Bu ses biçimi uygulamada çözümlenemedi. Başka bir uygulamada oynatmak için dosyayı indirin.”** mesajını gösterirse parçayı indirip kodeğini destekleyen yazılımda oynatın.

## İlgili rehberler

- [Medya önizlemelerini kullanın](/files/media-preview-controls)
- [Ses kuyruğunu yönetin](/files/audio-queue)
