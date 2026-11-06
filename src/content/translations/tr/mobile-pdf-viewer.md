---
{
  "articleId": "hc-mobile-pdf-viewer",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde PDF okuyun",
  "summary": "Mobilde PDF’yi önizleyip okuyun. Kayıtlı sayfaya dönün, içindekiler ve yer imlerini kullanın. Yerel kopyayı paylaşın, belge açılamazsa sorunu çözün.",
  "category": "files",
  "articleSlug": "mobile-pdf-viewer",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "apps/mobile/src/viewer/stages/PdfStage.tsx, apps/mobile/src/reader/PdfReader.tsx, apps/mobile/src/viewer/useFilePreview.ts ve apps/mobile/src/reader/PdfReader.test.tsx üzerinden yerel olarak doğrulandı. Üretimde mobil teslim denenmedi; üretim işlemi yapılmadı.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobil PDF görüntüleyici",
    "mobil medya görüntüleme",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "59f980449c370b35bbaace152eff5d425563c8d2bce254381d57de447b94c9bf"
}
---
Mobil görüntüleyici önce **Sayfa _n_ / _total_** rozetli yerel PDF sahnesi gösterir. **Oku** ayrı okuyucuyu açar. O dosya kimliğinin sayfa ilerlemesi ve yer imleri cihazda saklanır.

<figure class="help-screenshot"><a href="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp" alt="Sayfa sayısı önizlemesinden Oku, kayıtlı konum, içindekiler ve yer imlerine giden mobil PDF akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Önce sayfa sayacını doğrulayın. Sonra devam, içindekiler ve yer imleri için Oku moduna geçin. <a href="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- PDF’nin bulunduğu hesaba/çalışma alanına erişmek için oturum açın. Tam kilitliyse önizleme baytları çözülmeden parola gerekir.
- Normal PDF ilk ağ açılışından sonra cihazda önbelleklenir. Salt görüntüleme, kimlik doğrulamalı ham yolda kalır; indirme önbelleğine konmaz.
- İlk açma, yerel PDF kitaplığının gereken baytları kadar mobil veri kullanabilir. Büyük belgede Wi-Fi ve yeterli önbellek alanı sağlayın.

## Adımlar

1. PDF’yi açıp yükleme göstergesini bekleyin. **Sayfa 1 / _total_** veya önizlemenin durduğu sayfayı doğrulayın.
2. Parmakla yakınlaştırıp bilinen sonraki sayfaya kaydırın. Tek dokunma görüntüleyici denetimlerini açar/kapatır.
3. **Oku** ile tam okuyucuyu açın. Bu açılışta sayfa değiştirmediyseniz kayıtlı durum çözülünce son sayfaya dönülür.
4. Sayfa çevirip denetimleri gizleyin. Son sayfa değişiminden 2 saniye sonra konum yazılır. Dokunup denetimleri açın, sonra menüye girin.
5. PDF sağlıyorsa **İçindekiler** ile belgenin ana hatlarını açın. Güncel **Sayfa _n_** için yer imini değiştirin. Kayıtlı sayfaya dönme/kaldırma için ayrı **Yer imleri** sekmesini açın. **İçindekiler** yalnızca ana hat kayıtlarını listeler.
6. Yalnızca yerel kopya dışarı çıkabiliyorsa okuyucudan paylaşın. PDF’de arama/tema bilinçli olarak sunulmaz.
7. Okuyucuyu normal biçimde kapatın. Kuyruktaki konum kaydı, ekran kaldırılırken güncel sayfayı yazar.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Yerel PDF okuyucusunu barındıran iPhone/Android istemcilerini temsil eden dosya.dev mobil uygulama görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Yerel okuyucu, desteklenen iPhone/Android’de aynı kayıtlı dosya kimliğini kullanır. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Hatalar, depolama ve kurtarma

Önizleme URL’si veya gövdesi çözülemiyorsa **Yeniden dene** seçeneğini kullanın. Tam okuyucu **Kitap açılamadı.** bildirip **Kapat**, uygunsa **Dosya ayrıntılarını aç** seçeneğini sunar. Yeni kopya indirmeden sürümü doğrulayıp kararlı ağda yeniden deneyin.

PDF önbelleği sonraki açılışı hızlandırır; bulut nesnesini değiştirmez. Paylaşma/kaydetme, telefon ve alıcı uygulamaya bağlı cihaz kopyası oluşturur. Sonradan bulut dosyasını silmek onu geri çekmez. Yer imleri/konum, belgeye gömülü açıklama değil yerel okuma durumudur.

## Beklenen sonuç

Sayfa rozeti belgeye uyar. Oku modu kayıtlı konuma, yer imleri kayıtlı sayfalara döner. Önizleme/okuma bulut PDF’sini değiştirmez.

## İlgili rehberler

- [Medya önizlemelerini kullanma](/files/media-preview-controls)
- [Mobilde indirme](/files/mobile-download-file)
