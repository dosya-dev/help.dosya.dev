---
{
  "articleId": "hc-lightroom-set-gallery-cover",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom galeri kapağını belirleyin",
  "summary": "Yayımlanmış bir fotoğraf seçip Set as gallery cover çalıştırın. Başarı mesajını ve herkese açık galerinin o kapakla açıldığını doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-set-gallery-cover",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/Info.lua, apps/api/src/pages/api/galleries/[id].ts ve apps/api/src/lib/galleries/store.ts üzerinden yerel kaynak incelemesi yapıldı. Lightroom galeri kapağı belirleme üretimde denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom galeri kapağı belirle",
    "Lightroom galeri yaşam döngüsü",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "aa99c762c3b3bba43ca17177af073e68e450f46ae8e35cb96f5c99a5787c4480"
}
---
Kapak komutu, Lightroom’un geçerli hedef fotoğrafını yalnızca seçili dosya.dev koleksiyonunda zaten yayımlanmışsa kabul eder. Yayımlanmamış veya başka galeriye yayımlanmış fotoğrafı kullanamaz.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" alt="Yayımlama koleksiyonunu ve fotoğrafı seçen, Set as gallery cover kullanan, başarıyı yayımlanmamış fotoğraf hatasından ayıran dört adım." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yayımlama koleksiyonunu ve fotoğrafı seçen, Set as gallery cover kullanan, başarıyı yayımlanmamış fotoğraf hatasından ayıran dört adım. <a class="workflow-map-full" href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Library** modülünde **Publish Services** panelinden doğru dosya.dev yayımlama koleksiyonunu seçin.
2. Koleksiyonu en az bir kez yayımlayın. Uzak galeri kimliği yoksa eklenti **Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.** der.
3. Zaten yayımlanmış bir fotoğrafı hedef fotoğraf yapın. Yayımlanmamış yerel görseli yalnızca vurgulamak yeterli değildir.
4. **Library → Plug-in Extras → Set as gallery cover** komutunu seçin.
5. **Gallery cover updated** mesajını bekleyin. **This photo is not published in this gallery yet. Publish first.**, o koleksiyonda yayımlanmış fotoğraf kaydının bulunmadığını belirtir.
6. Galeri bağlantısını oturum açık olmayan tarayıcıda açın. Öğe sırası değişmeden doğru görselin kapak olduğunu doğrulayın.

API, `cover_file_id` değerini yalnızca dosya aynı galeriye kayıtlıysa kabul eder. Kapak değiştirme galeri üstverisini günceller. Fotoğrafı kopyalamaz, yeniden oluşturmaz, sürüm eklemez veya silmez.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Lightroom galeri kapağı belirleme referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Lightroom galeri kapağı belirleme referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Başarı mesajı görünür. Herkese açık galeri, seçili yayımlanmış fotoğrafı kapak yapar. Dosya aynı dosya.dev klasöründe kalır. Ek galeri öğesi oluşmaz.

Bağlantı uyarısı, eklentide kullanılabilir hesap erişim bilgisi olmadığını belirtir. API reddi; galerinin anahtarın çalışma alanı dışında, `view_all_shares` olmadan başka üyeye ait veya artık fotoğrafı içermiyor olmasını da belirtebilir.

## İlgili rehberler

- [Galeri yayımlama](/integrations/lightroom-publish-gallery)
- [Galeri ayarlarını düzenleme](/integrations/lightroom-edit-gallery-options)
