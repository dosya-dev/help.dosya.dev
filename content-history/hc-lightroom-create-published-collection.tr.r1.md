---
{
  "articleId": "hc-lightroom-create-published-collection",
  "locale": "tr",
  "revision": 1,
  "title": "Yayımlanacak Lightroom koleksiyonu oluşturun",
  "summary": "Lightroom dosya.dev koleksiyonunu galeri ayarlarını bilinçli seçerek oluşturun. Uygun fotoğrafları ekleyip ilk yayımlama için kuyruğa alındıklarını doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-create-published-collection",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua ve apps/lightroom/README.md ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom yayımlanan koleksiyon oluştur",
    "Lightroom galeri yayımlama",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "d0e1454dc3c64e106ffee8e0aa1569e2d44dcae9c8341343db1b796fc87bb487"
}
---
dosya.dev yayımlama koleksiyonu ilk yayımlamada bir bulut klasörü, bir müşteri galerisi ve bir paylaşım bağlantısı oluşturur. Lightroom’da koleksiyon oluşturmak yerel hazırlıktır. **Publish** başarıyla çalışmadan çevrimiçi galeri oluşmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" alt="Lightroom koleksiyonu için dört adım: Yeni Gallery oluşturun; varsayılan Client gallery adıyla başlayın. Erişimi yayımlamadan seçin; süreyi 0–365 yapın. New Photos to Publish altında sıralama ve kapağı kontrol edin. Publish öncesi durup klasör yolunu ve müşteri erişimini inceleyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Yeni yayımlama Gallery oluşturun; varsayılan Client gallery adıyla başlayın” ile başlar. “Publish öncesi durup klasör yolunu ve müşteri erişimini inceleyin” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Publish Services altında ayarlanmış **dosya.dev** hizmetinde yeni **Gallery** oluşturun. Lightroom’un varsayılan koleksiyon adı **Client gallery** olur.
2. Koleksiyona anlaşılır bir iç ad verin. Yalnızca müşterinin göreceği başlık farklı olacaksa **Gallery title** değerini belirleyin. Boşsa koleksiyon adı kullanılır.
3. İlk yayımlamadan önce **Let clients pick favourites**, **Downloads** modu, 0–365 gün arası **Link expires after**, üstveri kaldırma ve varsa parolayı seçin.
4. İstenen katalog fotoğraflarını ekleyin. Hizmet yalnızca JPEG oluşturur, sRGB kullanır ve video yayımlayamaz. Uyumsuz öğeler geçerli galeri çıktısına dönüşmez.
5. **New Photos to Publish** bölümünde sıralamayı inceleyin. Özel sıralama desteklenir. Kapak yoksa ilk etkin öğe kapak olur.
6. Klasör yolu veya erişim yanlışsa **Publish** seçeneğini seçmeden durun. Koleksiyon oluşturma yerelde geri alınabilir. Sonraki işlem uzak dosyalar ve paylaşım bağlantısı oluşturur.

**Klasör eşlemesi.** Hedef, varsayılanı `Lightroom` olan **Folder in dosya** ile başlar. Ardından koleksiyon kümesi adları ve koleksiyon adı gelir. Güvenli olmayan yol karakterleri temizlenir. Hedef klasör başka galeriyi destekliyorsa eklenti kimliğe dayalı ad ekleri dener.

**Silme ayrımı.** İlk yayımlamadan önce yeni koleksiyonu silmek yereldir. Yayımlama sonrası Lightroom koleksiyonunu silmek, dosya.dev galerisini, dosyalarını ve bağlantısını bilerek çevrimiçi bırakır.

## Beklenen sonuç

Yeni Gallery, dosya.dev yayımlama hizmetinin altında görünür. Ayarlar kaydedilir. Eklenen uygun fotoğraflar, henüz çevrimiçi bağlantı olmadan **New Photos to Publish** altında bekler.

## İlgili rehberler

- [Lightroom kataloğunu bağlama](/integrations/lightroom-connect-catalog)
- [Paylaşım bağlantısı oluşturma](/sharing/create-link)
