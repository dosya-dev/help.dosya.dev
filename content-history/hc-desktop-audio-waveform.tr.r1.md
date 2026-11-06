---
{
  "articleId": "hc-desktop-audio-waveform",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü ses dalga biçimiyle konum seçin",
  "summary": "Masaüstü ses önizlemesinde hassas konum seçin, klavye atlamalarını kullanın. Büyük veya desteklenmeyen parçalarda sade konum denetiminin ne zaman kullanıldığını öğrenin.",
  "category": "desktop",
  "articleSlug": "desktop-audio-waveform",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/Waveform.tsx, apps/desktop/src/renderer/components/files/audio/usePeaks.ts, apps/desktop/src/renderer/components/files/audio/useAudioKeys.ts, packages/audio-player/src/peaks/extract.ts ve apps/desktop/tests/e2e/audio-viewer.spec.ts üzerinden yerel kaynak incelemesi yapıldı. 80 MiB analiz sınırı, beş ve on beş saniyelik klavye atlamaları, önbellekteki tepe değerleri, alternatif konum denetimi ve çözümleme hatası doğrulandı. Üretim davranışı yeniden denenmedi.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "masaüstü ses dalga biçimi",
    "masaüstü medya oynatma",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "1206ac3e97dcc1062c6026f8a1f99c3739998b1ad3013b84c6d2c4f668c45a4b"
}
---
Masaüstü ses önizlemesi analiz edebildiği parçalarda konum seçilebilen dalga biçimi çizer. Bu, oynatma yardımcısıdır. Konum seçme yalnızca oynatıcı konumunu değiştirir, ses dosyasını veya buluttaki üstverisini düzenlemez.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp" alt="Konum seçilebilen dalga biçimi, geçen süre ve alternatif konum kaydırıcısının koşullarıyla ses önizlemesi." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Hassas konum seçmek için çizilen çubukları kullanın. 80 MiB üzerindeki dosyalarda veya analiz hatasında erişilebilir konum kaydırıcısı kullanılır. <a href="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Etkin çalışma alanında görüntüleyebildiğiniz bir ses dosyası açın. dosya.dev MP3, WAV, OGG/OGA, Opus, FLAC, AAC, M4A, MKA ve WMA uzantılarını bu oynatıcıya yönlendirir. Ancak oynatma Chromium’un gereken kodeğe sahip olmasına bağlıdır. Dalga biçimi analiz sınırı **80 MiB** değerindedir.

## Adımlar

1. **Dosyalar** bölümünde ses dosyası açıp süresinin görünmesini bekleyin.
2. İmleci dalga biçimi üzerinde gezdirip zamanını okuyun. İstediğiniz noktaya tıklayın veya sürükleyin. Dolu bölüm oynatılan sesi, dikey oynatma çizgisi mevcut konumu gösterir.
3. Dalga biçimine odaklanıp **Left Arrow** veya **Right Arrow** ile beş saniye ilerleyin ya da geri gidin. Normal oynatmada **J** ve **L** 15 saniye atlar. **Space** veya **K** oynatmayı/duraklatmayı değiştirir. Odak form alanındayken kısayollar yok sayılır.
4. Soldaki geçen süreyi sağdaki toplam süreyle karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Konum seçmeyi denemeden önce doğru ses dosyasını açmak için dosya.dev masaüstü dosya görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Oynatma çizgisini zaman etiketleriyle karşılaştırmadan önce istediğiniz bulut parçasını bu masaüstü dosya bağlamından açın. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Oynatıcı hesaplanan tepe değerlerini dosya kimliği ve sürümüyle önbelleğe alır. Parça 80 MiB üzerindeyse, analiz indirmesi başarısızsa veya analiz veri akışı çözümlenemiyorsa **Oynatma konumu** adlı normal aralık denetimi kullanılır. Bu geçiş tek başına ses oynatmayı durdurmaz.

## Beklenen sonuç

Oynatma çizgisi seçilen zamana geçer ve oynatma oradan sürer. Konum seçme yerel oynatıcı durumu olduğundan yeni dosya, sürüm veya etkinlik olayı oluşmaz.

## Sorun giderme

Oynatıcı **“Bu ses biçimi uygulamada çözümlenemedi. Başka bir uygulamada oynatmak için dosyayı indirin.”** derse dosyayı indirip uyumlu oynatıcıda açın. WMA veya uzantısı desteklenmeyen kodeği gizleyen dosyalar yaygın örneklerdir.

Düz konum kaydırıcısı kalırsa dosyanın en fazla 80 MiB olduğunu doğrulayıp kararlı bağlantıda yeniden deneyin. Tepe değerleri üretilemese bile kaydırıcıyla konum seçilebilir.

## İlgili rehberler

- [Medya önizlemelerini kullanın](/files/media-preview-controls)
- [Ses kuyruğunu yönetin](/files/audio-queue)
