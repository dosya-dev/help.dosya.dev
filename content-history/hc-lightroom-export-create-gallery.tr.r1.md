---
{
  "articleId": "hc-lightroom-export-create-gallery",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom’dan dışa aktarırken müşteri galerisi oluşturun",
  "summary": "Lightroom dışa aktarmasında müşteri galerisi oluşturun. Tarihli klasör ve ad çakışması kurallarını inceleyip yükleme bitince gösterilen bağlantıyı doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-export-create-gallery",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua ve apps/lightroom/README.md ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom dışa aktarmada galeri oluştur",
    "Lightroom dışa aktarma ve arşivleme",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "672776fbe7ff20b4d83b33838baf3746dfd2789bfd0cc1391a287c6f8055aa95"
}
---
Normal **dosya.dev** dışa aktarma hizmeti, yayımlama koleksiyonu olmadan tek seferlik müşteri galerisi oluşturabilir. Varsayılan hedefte `Lightroom Exports/<date>/<title>` yoluna yükler. Sonunda herkese açık bağlantıyı verir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" alt="Lightroom dışa aktarma galerisinde dört adım: dosya.dev hizmetini seçip hedef alanı doğrulayın. Create a client gallery açıp ayırt edici başlık girin. Fotoğraf çıktılarını aktarın; klasör çakışmasında ad eklerine izin verin. Your dosya link açıp başlığı ve tam fotoğraf sayısını doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “dosya.dev dışa aktarma hizmetini seçip hedef alanı doğrulayın” ile başlar. “Your dosya link açıp başlığı ve tam fotoğraf sayısını doğrulayın” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Lightroom Export penceresinde **dosya.dev** hizmetini seçin. Hesap bölümünde doğru çalışma alanının göründüğünü doğrulayın.
2. **Upload to folder** için `Lightroom Exports/<date>` bırakın veya başka yol girin. `<date>` yerine güncel `YYYY-MM-DD` tarihi konur.
3. **Create a client gallery from this export, titled:** ayarını açıp müşteriye görünen başlığı girin. Boşsa `Gallery YYYY-MM-DD` olur.
4. JPEG oluşturma ayarlarını inceleyip **Uploads at once** için 1–4 seçin. Galeri oluşturma, müşteri seçimlerini ve tam boyutlu indirmeyi varsayılan olarak açar.
5. **Export** seçeneğini seçin. Görüntü oluşturma ve yükleme boyunca Lightroom çalışsın. Varsayılan başlık klasörü başka galeriye aitse dosya.dev `(2)` ile `(5)` arası ekleri dener.
6. **Your dosya link** sonucunu okuyun. Gizli pencerede açıp başlığı, fotoğraf sayısını, sırayı ve indirme davranışını müşteriye göndermeden doğrulayın.

**Çakışma sınırı.** Galeri dışa aktarma en fazla beş aday klasör dener. Sonrasında `folder_in_use` çakışması sürerse galeri oluşturma durur. Daha ayırt edici başlık veya hedef seçip yeniden dışa aktarın.

**Sonuç sayımı.** Sorunlu çalıştırma `Uploaded N, failed N, not attempted N.` bildirir. Art arda üç ağ hatası kalan işi durdurur. Tüm seçimin ulaştığını varsaymadan önce gösterilen bağlantıyı ve bulut klasörünü kontrol edin.

## Beklenen sonuç

dosya.dev, çözümlenen dışa aktarma klasöründe galeri oluşturur. Lightroom, fotoğraf çıktılarını yükler. Tamamlanma penceresi galeriyi açan müşteri bağlantısını verir.

## İlgili rehberler

- [Lightroom yayımlamayı ayarlama](/integrations/lightroom-configure-publish-service)
- [Kesilen yüklemeye devam etme](/uploading/progress-and-states)
