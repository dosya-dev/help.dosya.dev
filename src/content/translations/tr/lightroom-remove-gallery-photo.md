---
{
  "articleId": "hc-lightroom-remove-gallery-photo",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom galerisinden fotoğraf kaldırın",
  "summary": "Yayımlanan fotoğrafı kaldırın. Dosyası kalsın mı, geri yüklenebilir çöp kutusuna mı gitsin, seçin. Müşterilerin galeri öğesini artık görmediğini doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-remove-gallery-photo",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/tests/delete_sort_test.lua ve apps/api/src/pages/api/galleries/[id]/items/remove.ts üzerinden yerel kaynak incelemesi yapıldı. Lightroom veya üretim galerisi değiştirilmedi. 2026-10-23 tarihli dar kaynak kontrolünde apps/web/src/components/files-sidebar.tsx dosyasının geri yüklenebilir bulut dosyaları için common.label.deleted filtresini kullandığı doğrulandı. Yalnızca sahibin alıntılanan denetimi Trash yerine Deleted olarak düzeltildi. Genel çöp kutusu davranışı ve İngilizce Lightroom eklenti denetimleri değişmedi. Üretimde veri değişikliği yapılmadı.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom galeri fotoğrafı kaldır",
    "Lightroom galeri yaşam döngüsü",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "5e8e8691c62324c69e90d43e9ea089c006d7941282d7e58b22ce54c8c707c2af"
}
---
Yayımlama koleksiyonundan fotoğraf kaldırmak önce müşteri galerisindeki kaydını kaldırır. **When a photo is removed:** ayarı, dosya.dev dosyasının klasörde kalmasını veya geri yüklenebilir çöp kutusuna gitmesini belirler. İki seçenek de kalıcı olarak silmez.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" alt="Yayımlama koleksiyonunu açan, fotoğrafı kaldıran, oturum açık olmayan galeriyi test eden ve kalan/çöpe taşınan dosyayı bulan dört adım." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yayımlama koleksiyonunu açan, fotoğrafı kaldıran, oturum açık olmayan galeriyi test eden ve kalan/çöpe taşınan dosyayı bulan dört adım. <a class="workflow-map-full" href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Lightroom Classic’te **Library** modülünü açın. **Publish Services → dosya.dev** altında yayımlama koleksiyonunu seçin.
2. Koleksiyonu değiştirmeden önce hizmet ayarlarında **When a photo is removed:** ayarını okuyun. Varsayılan **Hide it from the gallery (keep the file)** olur. **Hide it and move the file to dosya trash**, çöp kutusuna taşıma isteği ekler.
3. İstenen yayımlanmış fotoğrafı bu koleksiyondan kaldırın. Lightroom, kaldırmayı bekleyen yayımlama durumuna alır.
4. Koleksiyonda **Publish** seçeneğini seçin. Galeri öğesi kaldırma, bulunamadı dışında hatayla başarısızsa eklenti başarı iddia etmez, kaldırmayı bekletir.
5. Galeriyi oturum açık olmayan tarayıcıda açıp fotoğrafın yokluğunu doğrulayın. Sunucu öğe kaydını kaldırınca ona ait mevcut seçimler de kaldırılır.
6. Kayıtlı ayara göre dosya.dev’de **Dosyalar** veya **Silindi** bölümünü kontrol edin. Çöp kutusuna taşıma başarısız olsa da fotoğraf müşteriden gizlenmiş olabilir. Dosyanın galeri klasöründe kaldığına dair uyarı verilir.

Galeri kaldırma isteği bir defada en fazla 1.000 dosya kimliği kabul eder. Eklenti, isteğe bağlı çöp kutusu taşımasından önce her başarılı Lightroom kaldırmasını onaylar. Böylece başarısız taşıma isteği, fotoğrafı sonraki yayımlamada yeniden kaydetmez.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Lightroom galerisinden fotoğraf kaldırma referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Lightroom galerisinden fotoğraf kaldırma referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Seçilen fotoğraf herkese açık galeriden kaybolur. Varsayılan ayarda dosya.dev dosyası galeri klasöründe etkin kalır. Çöp seçeneğinde, eklenti taşıma hatası bildirmedikçe geri yüklenebilir çöp kutusuna gider. Bu akışta kalıcı silme yapılmaz.

Eklenti **photos were removed from the gallery but their files could not be moved to the dosya trash** mesajını bildirirse tekrar tekrar yayımlamayın. Müşteriye görünen kaldırmayı doğrulayın. Dosyayı ayrıca taşımadan önce belirtilen izin, kilit, depolama veya bağlantı hatasını giderin.

## İlgili rehberler

- [Galeri yayımlama](/integrations/lightroom-publish-gallery)
- [Galeri ayarlarını düzenleme](/integrations/lightroom-edit-gallery-options)
