---
{
  "articleId": "hc-lightroom-gallery-password",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom galerisini parolayla koruyun",
  "summary": "Lightroom galerisine baş/son boşlukları çıkarılmış en az sekiz karakterli parola koyun. Hemen uygulandığını ve çalışma alanı kurallarını doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-password",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua ve apps/api/src/lib/share/update.ts ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom galeri parolası",
    "Lightroom galeri ayarları",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "61a5e5e8148d314dfcf8054131be8161da2e5d6619c227e79c2a11df22e0d832"
}
---
Galeri parolası mevcut müşteri bağlantısını korur. Lightroom, iki değeri karşılaştırıp asgari uzunluğu kontrol etmeden önce baş/son boşluklarını çıkarır. Kaydedilen parola, bu işlemden sonra en az sekiz karakter olmalıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" alt="Lightroom galeri parolasında dört adım: Edit Gallery içinde parola denetimlerini bulun. Kısa veya eşleşmeyen değerleri düzeltin; kırpılınca sekiz karakter kalsın. Önbellekli oturum yerine gizli tarayıcıda test edin. Parolayı ayrı gönderin; kaldırmayı yeni oturumda doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Koleksiyonda Edit Gallery açıp parola denetimlerini bulun” ile başlar. “Gizli değeri ayrı gönderin; kaldırılmasını yeni oturumda doğrulayın” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Hedef dosya.dev yayımlama koleksiyonuna sağ tıklayıp **Edit Gallery** seçeneğini seçin. **dosya gallery** içinde **Password** satırını bulun.
2. **Set password...** seçeneğini seçin. **Password:** ve **Confirm:** alanlarına aynı değeri girin. Baş/son boşlukları hariç en az sekiz karakter kullanın.
3. Koleksiyon penceresine dönmeden önce `The password needs at least 8 characters.` veya `The two passwords do not match.` hatasını düzeltin.
4. Durumun `Password set. Applied right away when you save (or on the first publish).` olduğunu doğrulayın. **Edit Gallery** penceresindeki ayarları kaydedin.
5. Galeriyi gizli tarayıcıda açıp boşlukları çıkarılmış parolayı girin. Mevcut doğrulanmış oturum istemi gizleyebilir. Yeni oturum belirleyici testtir.
6. Parolayı ayrı kanaldan paylaşın. Daha sonra kaldırmak için **Remove password** seçeneğini seçip kaydedin. Durumu ve yeni gizli oturumu kontrol edin.

**Gizli değerin tutulması.** Bekleyen açık metin Lightroom’un parola deposunda, gizli olmayan referans ve sıra numarası koleksiyon ayarlarında tutulur. dosya.dev değişikliği kabul edince eklenti o sıra numarasını uygulanmış sayıp bekleyen parola değerini temizler.

**Çalışma alanı ilkesi.** Paylaşım parolalarını zorunlu tutan alan, parola kaldırmayı `This workspace requires a password on all share links` ile reddeder. Başarısız güncellemede `Gallery settings were not updated: ...` görünür. Önceki koruma geçerli kalır.

## Beklenen sonuç

Yeni gizli oturum, kabul edilen parola olmadan galeriyi açamaz. Başarılı girişten sonra aynı bağlantı açılır. Uygulandıktan sonra Lightroom’da bekleyen değer kalmaz.

## İlgili rehberler

- [Lightroom galerisi yayımlama](/integrations/lightroom-publish-gallery)
- [Paylaşımı parolayla koruma](/sharing/password-link)
