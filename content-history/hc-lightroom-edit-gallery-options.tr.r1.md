---
{
  "articleId": "hc-lightroom-edit-gallery-options",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom müşteri galerisinin ayarlarını düzenleyin",
  "summary": "Mevcut Lightroom galerisinde başlık, favoriler, indirme, süre, üstveri veya parolayı değiştirin. Kaydettikten hemen sonra güncel bağlantıyı doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-edit-gallery-options",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua ve apps/api/src/lib/share/update.ts ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom galeri ayarlarını düzenle",
    "Lightroom galeri ayarları",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "bac00c1d022e38f5b69e87c5da23e24df477094af037a327332a2e30aff5ff90"
}
---
**Edit Gallery**, fotoğrafları yeniden yayımlamadan galeri ayarlarını güncelleyebilir. Mevcut koleksiyonu kaydetmek, galeri güncellemesini hemen çağırır. Yayımlanmamış koleksiyonun ayarları ilk yayımlamada uygulanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" alt="Lightroom galeri ayarlarında dört adım: Hedef koleksiyonda Edit Gallery açıp güncel bağlantıyı doğrulayın. Tam indirme veya salt görüntülemeyi, üstveri kaldırmayı seçin. Parolayı belirleyin veya kaldırın; kırpıldıktan sonra en az sekiz karakter olmalı. Kaydedip müşteri bağlantısını test edin; güncelleme hatasını okuyun." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Hedef koleksiyonda Edit Gallery açıp güncel bağlantısını doğrulayın” ile başlar. “Kaydedip müşteri bağlantısını test edin; ayar güncelleme hatasını okuyun” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Publish Services içinde hedef dosya.dev koleksiyonuna sağ tıklayıp **Edit Gallery** seçeneğini seçin. Koleksiyonun, değiştireceğiniz müşteri bağlantısını zaten içerdiğini doğrulayın.
2. **Gallery title** veya **Let clients pick favourites** ayarını değiştirin. Başlık boşsa Lightroom koleksiyonunun adı kullanılır. Favorileri açmak müşteri seçimi akışını sunar.
3. **Clients can download full size** veya **View only, no downloads** seçeneğini seçin. **Remove photo metadata from downloads** ayarının açık olup olmayacağını belirleyin.
4. **Link expires after** için 0–365 arası tam sayı girin. 0, süresiz bağlantı ister. Çalışma alanı veya planın süre sınırı bu isteği kısaltabilir.
5. En az sekiz karakterli, baş/son boşlukları çıkarılmış parola için **Set password...** veya **Remove password** seçeneğini kullanın. Kaydetmeden önce iki parola alanını doğrulayın.
6. Ayarları kaydedip müşteri bağlantısını gizli pencerede açın. Lightroom `Gallery settings were not updated: ...` bildirirse fotoğraf yayımlama sürebilir. Ancak bu ayar değişikliklerinin tamamı dosya.dev’e ulaşmamıştır.

**Bağlantının sürmesi.** Normal ayar düzenlemesi yeni URL oluşturmak yerine mevcut paylaşım kaydını günceller. Kayıt geçersiz kılınmış veya süresi dolmuşsa sonraki yayımlama galeriyi yeniden bağlayıp yeni URL’yi bildirir.

**Çalışma alanı kuralları önceliklidir.** Alan, parolayı zorunlu tutabilir veya süreyi sınırlayabilir. dosya.dev daha erken tarih koyarsa Lightroom bildirir. Ayar değişikliğinin reddedilmesi uyarıdır. Eski erişim ilkesinin değiştiğini varsaymayın.

## Beklenen sonuç

Normal güncellemede galeri, güncel URL’sini korur. Çalışma alanı ilkesinin izin verdiği kayıtlı başlık, seçim, indirme, üstveri, süre ve parola davranışını gösterir.

## İlgili rehberler

- [Lightroom galerisi yayımlama](/integrations/lightroom-publish-gallery)
- [Paylaşımı parolayla koruma](/sharing/password-link)
