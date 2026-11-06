---
{
  "articleId": "hc-lightroom-enable-client-favourites",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom galerisinde müşteri favorilerini açın",
  "summary": "Bir Lightroom galerisinde müşteri favorilerini açıp ziyaretçi denetimlerini doğrulayın. Seçimleri daha sonra almak için gereken katalog ayarlarını hazırlayın.",
  "category": "integrations",
  "articleSlug": "lightroom-enable-client-favourites",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua ve apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom müşteri favorilerini aç",
    "Lightroom galeri ayarları",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "cc7011f50d61fea20bf0e4bcfc61924dd2ac1f41d34748d2d901a7c93be8150b"
}
---
Favoriler, **Let clients pick favourites** adlı galeri ayarıdır. Açmak, müşteri sayfasını değiştirir. Seçimleri Lightroom’a otomatik almaz, Pick işareti veya renk etiketi atamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" alt="Lightroom favorilerinde dört adım: İstenen koleksiyonda Edit Gallery açıp başlığı doğrulayın. Favori ayarını kaydedip güncelleme reddini kontrol edin. Senkronizasyonda isteğe bağlı Pick veya renk işaretlerini seçin. Sync client selections çalıştırıp müşteriye özel koleksiyonu doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “İstenen koleksiyonda Edit Gallery açıp başlığı doğrulayın” ile başlar. “Sync client selections çalıştırıp müşteriye özel koleksiyonu doğrulayın” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Publish Services içinde istenen dosya.dev koleksiyonuna sağ tıklayıp **Edit Gallery** seçeneğini seçin. Başka müşteri galerisini yanlışlıkla değiştirmemek için başlığını kontrol edin.
2. **Let clients pick favourites** ayarını açın. Yayımlanmamış koleksiyonda ilk yayımlamayı bekler. Mevcut galeride kaydetmek hemen güncelleme başlatır.
3. Ayarları kaydedin. Sunucu değişikliği reddederse Lightroom `Gallery settings were not updated: <error>` bildirir. Önceki çevrimiçi davranış korunur.
4. Galeriyi gizli tarayıcıda açıp test müşterisinin bilgilerini girin. En az bir fotoğraf işaretleyin. İki durumu test etmek için seçimleri devam ediyor bırakın veya gönderin.
5. Lightroom’da isterseniz yayımlama hizmetinin **Client selections** ayarlarını düzenleyin. **Set the Pick flag** ve **Set color label**, senkronizasyondaki katalog işaretlerini denetler.
6. Koleksiyonu seçip **Library > Plug-in Extras > Sync client selections from dosya** komutunu çalıştırın. Sonuç kaydını ve yeni müşteriye özel koleksiyonu doğrulayın.

**Mevcut müşteriler.** Ayarı kapatmak seçim arayüzünü kaldırır. Katalog temizliği olarak görülmemelidir. İstenen durumu hâlâ doğrulayabiliyorken başarılı senkronizasyon yapın. Artık istenmiyorsa yerel Pick veya renk işaretlerini elle kaldırın.

**Gönderimin anlamı.** Lightroom, seçimini göndermemiş müşteriye `in progress`, `submitted_at` varsa `submitted` yazar. Her iki durum da müşteriye özel koleksiyona seçilen fotoğrafları katabilir.

## Beklenen sonuç

Müşteri sayfası, bilgisi girilmiş ziyaretçilerin fotoğrafları favorilemesine izin verir. Sonraki Lightroom senkronizasyonu test seçimlerini doğru müşteri ve gönderim durumuyla alır.

## İlgili rehberler

- [Lightroom galerisi yayımlama](/integrations/lightroom-publish-gallery)
- [Paylaşımı parolayla koruma](/sharing/password-link)
