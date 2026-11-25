---
{
  "articleId": "hc-extension-save-screenshot",
  "locale": "tr",
  "revision": 3,
  "title": "Sayfanın görünen bölümünün ekran görüntüsünü dosya.dev'e kaydedin",
  "summary": "Etkin sekmenin görünür alanını zaman damgalı PNG olarak yakalayın. Yüklemeyi Recent saves üzerinden izleyin. Tamamlanan bulut dosyasını doğrulayın.",
  "category": "extension",
  "articleSlug": "extension-save-screenshot",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/extension/src/lib/capture/capture.ts, capture/filename.ts, lib/background/handlers.ts, lib/queue/runner.ts ve popup/components/RecentSaves.tsx üzerinden görünür sekme PNG yakalama, ad, 50 MiB sınırı, iki yüklemeli kuyruk ve tamamlanma durumları doğrulandı. Yalnızca yerel kaynak kodu kanıtı kullanıldı. Üretim isteği yapılmadı.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder",
    "hc-extension-save-confirmation-missing"
  ],
  "keywords": [
    "tarayıcı ekran görüntüsü kaydetme",
    "görünür sayfa ekran görüntüsü",
    "bulut depolamaya ekran görüntüsü yükleme",
    "Save visible screenshot işlemi",
    "tarayıcı ekran görüntüsü PNG"
  ],
  "sourceRevision": 6,
  "sourceHash": "e033607ece55aa4b0ccf0853473490eced89672cfe02840e89ef5139278379e1"
}
---
**Save visible screenshot**, etkin tarayıcı sekmesinin o anda görünen alanını yakalayıp PNG olarak yükler. İşlem hemen başlar. Uzantıda kırpma veya önizleme adımı yoktur. Seçmeden önce sayfayı hazırlayın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" alt="Görünür tarayıcı alanını hazırlamadan Recent saves yükleme satırına ve dosya.dev üzerindeki tamamlanmış PNG dosyasına ekran görüntüsü akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce görünür alanı hazırlayın. <strong>Save visible screenshot</strong> seçeneğini kullanın. Kuyruk satırını ve açılan dosya.dev dosyasını iki doğrulama noktası olarak kullanın. <a class="workflow-map-full" href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Sayfayı hazırlayın

1. Gerekli alanı içeren normal web sekmesini açın. Dahili tarayıcı sayfaları, eklenti mağazaları ve bazı kilitli belgeler yakalamayı reddedebilir.
2. Gereken bölüm ekranda görünene kadar kaydırın. Uzun sayfada görünmeyen bölümler için ayrı yakalamalar gerekir.
3. Kaydedilmesini istemediğiniz menüleri, çerez istemlerini, hesap pencerelerini veya bildirimleri kapatın. PNG o anda görünen özel bilgiyi içerir.
4. **Save to dosya** penceresini açıp **Saving to** yanındaki çalışma alanı/klasörü inceleyin. Seçtiğiniz hedef değişikliği bu yeni yakalamaya uygulanır.

## Adımlar: görünür alanı yakalayıp yükleyin

1. **Save visible screenshot** seçeneğini seçin. macOS üzerinde **Command + Shift + S**, diğer sistemlerde **Ctrl + Shift + S** de kullanabilirsiniz.
2. Sayfada metin seçiliyse kısayol seçimi metin dosyası olarak kaydeder. Çıktı görsel olacaksa seçimi temizleyin veya ekran görüntüsü düğmesini kullanın.
3. Pencerede **Recent saves** bölümünü açın. Baytlar ve kuyruk kaydı bulut aktarımından önce tarayıcıda saklanır. Pencereyi kapatmak yüklemeyi iptal etmez.
4. Yeşil işareti bekleyin. Uzantı aynı anda iki yükleme çalıştırabilir. Zamanı gelen kuyruk işini dakikada bir kontrol eder. Geçici ağ hatalarında otomatik beklemeyi iki saniyeden beş dakikaya kadar artırır.
5. Tamamlanan satırla dosyayı dosya.dev üzerinde açıp paylaşmadan önce görseli inceleyin.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Seçilen hedef gezinti yolunun altında koyu renk Save visible screenshot düğmesiyle Save to dosya penceresi." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Hemen üstündeki hedefi kontrol ettikten sonra koyu renk <strong>Save visible screenshot</strong> kontrolünü seçin. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Oluşan dosyayı tanıyın

Dosya adı sayfa başlığı ve yerel yakalama tarih-saatini kullanır. Örnek: `Studio 2026-10-07 09.05.png`. Dosya sistemlerinin reddettiği karakterler değiştirilir. Başlığın uzantısız kısmı 200 karakterle sınırlıdır. Kullanılabilir harf veya rakam yoksa `untitled` olur.

Tamamlanan Recent saves satırı adı, hedefi ve yeşil işareti gösterir. Ad bağlantısı o dosya seçili olarak `app.dosya.dev` açar. Liste üstündeki **Open dosya** ise genel dosya alanını açar.

Her yakalama en fazla 50 MiB (52.428.800 bayt) olabilir. Arayüz sınırı 50 MB diye belirtir. Çalışma alanı daha düşük dosya boyutu, dosya türü ilkesi, depolama veya üye kotası sınırı koyabilir. Kayıtlı `.png` adına o çalışma alanı izin vermelidir.

## Beklenen sonuç

Recent saves, seçilen klasör adı ve yeşil tamamlanma işaretiyle tek zaman damgalı PNG içerir. Satır açılınca yakalama başladığında ekrandaki aynı görünür alan gösterilir.

## Başarısız ekran görüntüsünü düzeltin

**This page cannot be captured.** Normal web sayfasına geçip işlemi yeniden tetikleyin. Tarayıcı kilitli sekmeleri uzantılara açmaz.

**Ekranın altındaki içerik eksik.** Komut belgeyi kaydırmaz. Tek görünür alanı kaydeder. Eksik bölüme geçip başka PNG oluşturun.

**Satırda Waiting for network veya Upload interrupted yazıyor.** Otomatik denemeler için tarayıcıyı açık tutun veya bağlantı gelince **Retry now** seçeneğini seçin. Tarayıcı yeniden başlatıldığında kurtarma işlemi, ikinci bir yakalama oluşturmadan kesilen yüklemeyi kuyruğa döndürür.

**Öğede Rate limited yazıyor.** Mevcut satırı yerinde bırakın. Sunucu yeniden deneme süresini kullanır. Süre verilmezse varsayılan 30 saniyedir.

**Recent saves altında Signed out var.** Uzantıyı yeniden bağlayın. E-posta ve hedefi doğrulayıp korunan yakalamada **Retry now** seçeneğini kullanın.

**Sunucu dosyayı reddediyor.** Tam satır mesajını okuyun. Depolama kotası, çalışma alanı yükleme izni, hedef erişimi, `.png` ilkesi ve çalışma alanı boyut sınırı ayrı ayrı denetlenir. Yeniden denemeden önce belirtilen kuralı düzeltin.

**Görüntü özel veri içeriyor.** Dosyayı dosya.dev üzerinde silin. Hassas katmanı kaldırıp yeniden çekin. PNG üretildikten sonra uzantı içeriği karartamaz.

## İlgili kılavuzlar

- [Tarayıcıdan görsel, metin ve ekran görüntüsü kaydetme](/extension/save-from-browser)
- [Tarayıcı uzantısı hedefini seçme](/extension/extension-save-folder)
- [Onay yokken kaydı doğrulama](/extension/extension-save-confirmation-missing)
