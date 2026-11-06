---
{
  "articleId": "hc-lightroom-configure-publish-service",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev Lightroom yayımlama hizmetini ayarlayın",
  "summary": "Galeri yayımlamadan önce dosya.dev hizmetinin görüntü oluşturma, hedef, kaldırma, seçim ve eşzamanlılık denetimlerini ayarlayın.",
  "category": "integrations",
  "articleSlug": "lightroom-configure-publish-service",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua ve apps/lightroom/README.md ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom yayımlama hizmetini ayarla",
    "Lightroom galeri yayımlama",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "6e55173f9fc61a5aca3dc6a95acbe1c849176548c2cf79b18f21442506b086be"
}
---
Lightroom Classic’te **dosya.dev** hizmeti hem oluşturulan JPEG’leri hem de koleksiyonların dosya.dev’deki karşılığını denetler. Varsayılanlar web galerileri içindir. Kaldırma ve müşteri seçimi kararlarının kalıcı etkileri olduğundan ilk yayımlamadan önce inceleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" alt="dosya.dev Lightroom hizmetinde dört adım: Hizmeti açıp hesabı ve çalışma alanını doğrulayın. Dosyayı tutan veya çöp kutusuna taşıyan kaldırma ilkesini seçin. Uploads at once için 1–4 seçin; varsayılan 3’tür. JPEG ayarlarını kaydedin; kalite 85, uzun kenar 2560 olmalı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “dosya.dev yayımlama hizmetini açıp hesabı ve çalışma alanını doğrulayın” ile başlar. “JPEG çıktı ayarlarını kaydedin; kalite 85, uzun kenar 2560 olmalı” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Lightroom Classic Publishing Manager’ı açın. **dosya.dev** yayımlama hizmetini ekleyin veya düzenleyin. Hesap satırındaki hesabı ve çalışma alanını doğrulayın.
2. **dosya options** altında **Folder in dosya** ayarını belirleyin. Varsayılan kök `Lightroom` olur. Her yayımlanan koleksiyon alt klasör olur. Koleksiyon kümeleri üst yol parçaları ekler.
3. **When a photo is removed** için **Hide it from the gallery (keep the file)** veya **Hide it and move the file to dosya trash** seçeneğini seçin. İkisi de dosyayı kalıcı olarak silmez.
4. Senkronizasyonun **Set the Pick flag** veya **Set color label** kullanacağını belirleyin. Renk değerleri Red, Yellow, Green, Blue ve Purple olur.
5. **Uploads at once** için 1–4 seçin. Varsayılan 3’tür. Yavaş veya kararsız bağlantıda aktarım hatasını incelemek için görsel kalitesini değiştirmek yerine bu sayıyı azaltın.
6. Lightroom çıktı ayarlarını inceleyip kaydedin. İlk kullanım varsayılanları: JPEG kalite 85, sRGB, uzun kenar 2560 piksel, piksel boyutunu artırma yok, yalnızca telif hakkı üstverisi, konum kaldırılır.

**Desteklenen çıktı.** Bu hizmet sRGB JPEG kabul eder; video yayımlamaz. Lightroom Classic 10 veya yenisi gerekir. Bulut Lightroom uygulaması bu eklentiyi yükleyemez.

**Erişim bilgisinin kapsamı.** Bağlantı, seçilen çalışma alanına sabit tam API anahtarı oluşturur. Onaylayan üye kısıtlanmamış olmalı; dosya yükleme, klasör oluşturma ve paylaşım bağlantısı oluşturma izinlerine sahip olmalıdır.

## Beklenen sonuç

Hizmet Publish Services altında kalır. Seçilen dosya.dev kökü, kaldırma ilkesi, seçim işaretleri, eşzamanlılık ve görüntü oluşturma ayarları yeni veya değişmiş fotoğraflara hazırdır.

## İlgili rehberler

- [Lightroom kataloğunu bağlama](/integrations/lightroom-connect-catalog)
- [Paylaşım bağlantısı oluşturma](/sharing/create-link)
