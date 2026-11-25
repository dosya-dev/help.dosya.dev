---
{
  "articleId": "hc-carplay-recents",
  "locale": "tr",
  "revision": 3,
  "title": "dosya.dev'de son çalınan ses dosyalarını açın",
  "summary": "iPhone'da CarPlay'in ana listesindeki geçmişi kullanın; devam eden ve baştan başlayan sesleri ayırt edin, erişilemeyen bulut parçalarını doğrulayın.",
  "category": "files",
  "articleSlug": "carplay-recents",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/recents.ts, apps/mobile/src/incar/historyHooks.ts ve apps/mobile/src/incar/browseScreen.test.ts temelinde yerel olarak doğrulandı (2026-10-14); üretim CarPlay donanımı bağlanmadı.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay son çalınanlar",
    "araç içi ses",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "0bfb68d082dacc89681340c55c2e42ab9cfbf88ecbc6dfd41ce4db08af505448"
}
---
dosya.dev, çalma geçmişini CarPlay ana listesinin en üstünde gösterir. Ayrı bir **Son Çalınanlar** ekranı veya düğmesi yoktur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" alt="Kayıtlı konumdan devam etme seçeneği ve sıfırdan başlayan son parçalarla CarPlay dinleme geçmişi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tek bir öğeyi kaldığı yerden sürdüren satır ile çalışma alanına göre filtrelenen son parçalar arasında seçim yapın; normal bir son çalınan öğenin baştan başladığını unutmayın. <a class="workflow-map-full" href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp">Tam boyutlu ekran görüntüsünü açın</a>.</figcaption></figure>

## Geçmiş nasıl çalışır?

CarPlay yalnızca iPhone'da çalışır; Apple ses yetkisi, geri yüklenebilir bir oturum ve etkin çalışma alanı gerekir.

Ses etkinleştiğinde dosya.dev, ses dosyasının kimliğini ve kaynağını yerel olarak kaydeder. Konum kontrol noktaları 2 saniyede bir güncellenir. Cihaz, tüm çalışma alanlarındaki son dosyalardan en fazla 20 tanesinin kimliğini tutar, ardından yalnızca etkin çalışma alanına ait öğeleri gösterir.

**Dinlemeye devam et**, devam ettirilebilen tek geçerli öğeyi kaydedilmiş ve sıfırdan büyük konumundan sürdürür. Geçmişteki diğer satırlar 0:00'dan başlar. Her iki seçenek de yalnızca seçilen dosyayı getirip tek başına çalar; önceki klasör kuyruğunu yeniden oluşturmaz.

## Adımlar

1. Araç park halindeyken iPhone'u bağlayın ve CarPlay'de **dosya** uygulamasını açın.
2. Telefonda etkin olan çalışma alanını doğrulayın. Oturum yoksa **iPhone’unuzda dosya.dev’i açıp oturum açın** görünür.
3. Kayıtlı kontrol noktasını kullanmak için **Dinlemeye devam et** seçeneğini belirleyin.
4. Parçayı baştan başlatmak için geçmişteki sonraki bir satırı seçin.
5. Aracı sürmeden önce Now Playing ekranındaki başlığı doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Kaydedilmiş CarPlay satırı çalmadığında buluttaki ses dosyasını telefonda doğrulama önizlemesi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>CarPlay geçmiş satırını seçtiğinizde hiçbir şey olmuyorsa kayıtlı dosyaya telefondan hâlâ erişilebildiğini doğrulayın. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Tam boyutlu ekran görüntüsünü açın</a>.</figcaption></figure>

## Beklenen sonuç

Dosya açılınca Continue Listening kayıtlı konuma gider; normal bir geçmiş satırı sıfırdan başlar. Bulut verileri değişmez. Çıkış yapmak, diğer hesabın görmesini önlemek için iki geçmiş tablosunu da temizler.

Silinmiş, erişilemeyen veya çevrimdışı kayıtlı parçalar CarPlay'de iletişim kutusu açmaz; satıra dokunmak sonuç vermez. Yeni dinlemeler 20 öğe sınırını aşana veya hesap verileri temizlenene kadar eski bir satır kalabilir.

## Sorun giderme

- **Geçmiş görünmüyor.** Telefonda kilidi açık bir ses dosyası çalın, çalışma alanını doğrulayın ve yeniden bağlanın.
- **Devam ettirme biraz geriden geliyor.** Çalma konumu 2 saniyede bir kaydedilir.
- **Satır hiçbir şey yapmıyor.** Telefon bağlantısını ve dosyaya erişimi kontrol edin.
- **Oturum açma satırı görünüyor.** iPhone'daki oturumu geri yükleyin.

## İlgili kılavuzlar

- [Medya önizleme denetimleri](/files/media-preview-controls)
- [Dosyalara mobilde göz atın](/files/mobile-browse-files)
