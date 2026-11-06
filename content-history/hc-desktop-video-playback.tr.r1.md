---
{
  "articleId": "hc-desktop-video-playback",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü uygulamasında video oynatın",
  "summary": "Bulut videosunu masaüstü görüntüleyicide izleyin. Yerel oynatma kontrollerini kullanın. Chromium video veya ses kodeğini çözümleyemediğinde kurtarın.",
  "category": "desktop",
  "articleSlug": "desktop-video-playback",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/desktop/src/renderer/components/files/FileViewer.tsx ve apps/desktop/src/renderer/lib/file-type.ts üzerinden yerelde kaynak kodu incelendi. Yönlendirilen uzantılar, ham URL akışı, yerel kontroller, otomatik oynatma isteği, kodek hata metni ve indirme yolu doğrulandı. Özel video oynatma testi bulunamadı. Üretim davranışı yeniden test edilmedi.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "masaüstü video oynatma",
    "masaüstü medya oynatma",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "97052c2e92cc57ccbd322b5e50f98c19872296d28c0eff2abd2ecd3722c91b8b"
}
---
Masaüstü görüntüleyici seçili bulut dosyasını Chromium yerel video oynatıcısına akışla aktarır. Videoyu açmak veya konum değiştirmek salt okunur işlemdir. Yeni sürüm oluşturmaz. İndirmek ayrı yerel kopya yazar.

<figure class="help-screenshot"><a href="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp" alt="Yerel video oynatma, zaman çizelgesi, ses, tam ekran ve indirme yoluyla kurtarma sunan masaüstü dosya görüntüleyici." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Desteklenen kapsayıcılar Chromium kontrolleriyle oynatılır. Desteklenmeyen kodek ise indirme seçeneğine yönlendirir. <a href="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

dosya.dev MP4, MOV, AVI, MKV, WebM, WMV ve FLV adlarını video yüzeyine yönlendirir. Görüntüleyiciyi uzantı belirler. Başarılı oynatma ise kurulu masaüstü çalıştırma ortamının kodeklerine bağlıdır. Etkin çalışma alanında dosyayı görüntüleme izniniz olmalıdır.

## Adımlar

1. Videoyu **Dosyalar** bölümünden açın. Görüntüleyici otomatik oynatma ister. İşletim sistemi veya çalıştırma ortamı ilkesi **Oynat** seçeneğini seçmenizi gerektirebilir.
2. Konum seçmek için yerel zaman çizelgesini, ses düzeyi için hoparlör kontrolünü kullanın.
3. Yerel tam ekran kontrolünü seçin. Aynı kontrol veya **Esc** ile tam ekrandan çıkın.
4. Konum seçme ve duraklatma sonrası güncel konumun doğru kaldığını kontrol edin.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Kaynak videoyu seçip oynatma sonrası dönmek için dosya.dev masaüstü Dosyalar görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>İzledikten sonra Dosyalar bölümüne dönmek, oynatma kontrollerinin kayıtlı videoyu değiştirmediğini veya yeni sürüm yaratmadığını doğrular. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Oynatma dosyanın erişim izni verilmiş ham URL adresinden gelir. dosya.dev önce tüm videoyu görünür yerel dosya olarak kaydetmez. Konum, ses ve tam ekran durumu geçici görüntüleyici durumudur.

## Beklenen sonuç

Desteklenen veri akışı Chromium oynatma, duraklatma, zaman çizelgesi, ses ve tam ekran kontrollerine yanıt verir. Görüntüleyiciyi kapatmak kayıtlı bulut nesnesini değiştirmez.

## Sorun giderme

Yüzeyde **“Bu video uygulamada çözümlenemiyor. Dosyayı indirin ve tüm biçimleri destekleyen VLC gibi bir oynatıcıda açın.”** yazıyorsa **İndir** seçeneğini seçin. Kopyayı uygun oynatıcıda açın. AVI ve WMV içerikleri veya DTS ses ya da 10 bit video içeren MKV dosyaları doğru yönlense bile kodek çözümlemesi çalışmayabilir.

Çözümleme mesajı olmadan oynatma takılırsa ağ erişimini doğrulayıp dosyayı yeniden açın. Tek başına uzantı, içindeki her veri akışının desteklendiğini garanti etmez.

## İlgili kılavuzlar

- [Medya önizlemelerini kullanın](/files/media-preview-controls)
- [Ses kuyruğunu yönetin](/files/audio-queue)
