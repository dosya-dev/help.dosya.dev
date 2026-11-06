---
{
  "articleId": "hc-lightroom-gallery-collection-sets",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom galerilerini koleksiyon kümeleriyle düzenleyin",
  "summary": "Lightroom koleksiyon kümelerini öngörülebilir dosya.dev klasör yapısına eşleyin. Dört düzey sınırını aşmadan yayımlanan galeri yolunu doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-collection-sets",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua ve apps/lightroom/dosya.lrdevplugin/DosyaUtil.lua ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom galeri koleksiyon kümeleri",
    "Lightroom galeri yayımlama",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "8fbcbfb67660b1657e5ad91575e57f079cc11eb697a149c2dd354ad755417e04"
}
---
Koleksiyon kümeleri, yayımlama hizmetinin **Folder in dosya** kökü altında üst klasörlere dönüşür. Son yayımlama koleksiyonu galeri klasörü olur. Lightroom, bu eklentide iç içe kümelere en fazla dört düzey izin verir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" alt="Lightroom koleksiyon kümelerinde dört adım: Folder in dosya ayarını doğrulayın; varsayılan kök Lightroom’dur. İç içe kümeleri en fazla dört düzeyde tutun. Alt Gallery yayımlayın; güvenli olmayan yol parçaları temizlenir. Tüm klasör yapısını ve çakışma ekini doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Folder in dosya ayarını doğrulayın; varsayılan kök Lightroom’dur” ile başlar. “Tüm klasör yapısını doğrulayıp çakışma ekini not edin” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. dosya.dev yayımlama hizmetini düzenleyip varsayılanı `Lightroom` olan **Folder in dosya** ayarını doğrulayın. Her koleksiyon yolunun ilk parçası olur.
2. **Gallery folder** koleksiyon kümesi oluşturup kalıcı proje veya müşteri adı verin. İç içe kümeleri yalnızca her düzey alıcılara veya işlemi yapanlara içeriği bulmada yardımcı oluyorsa ekleyin.
3. İç içe yapıyı en fazla dört koleksiyon kümesi düzeyinde tutun. Sağlayıcı `maxCollectionSetDepth = 4` belirttiğinden daha derin yapı desteklenmez.
4. Alt **Gallery** oluşturun. Koleksiyon adını ve isteğe bağlı müşteriye görünen **Gallery title** değerini belirleyin. Başlık, klasör yolu parçalarının yerini almaz.
5. Uygun fotoğrafları ekleyip **Publish** seçeneğini seçin. dosya.dev, klasör yapısını oluşturmadan önce istemcilerde güvenli olmayan yol karakterlerini temizler.
6. dosya.dev’de `<root>/<set>/<nested set>/<collection>` yolunu ve galeri bağlantısını doğrulayın. Klasör başka galeriye aitse devralma değil, kimlik eki bekleyin.

**Yeniden adlandırma.** Özel başlık yoksa yayımlanan koleksiyonu yeniden adlandırmak galeri başlığını güncelleyebilir. Ancak mevcut dosya.dev klasörünü taşımaz. Bulut yolu önemliyse ilk yayımlamadan önce yapıyı planlayın.

**Kimlik koruması.** Katalog/hizmet/koleksiyon başına kaynak referansı, başka kataloğun yalnızca klasör ve adlar eşleşti diye galeriyi sessizce devralmasını engeller.

## Beklenen sonuç

Alt koleksiyon, seçili kök altında güvenli hale getirilmiş klasör yoluna yayımlanır. Koleksiyon kümesi düzeyleri sırayla görünür. Müşteri galerisi bağımsız açılır.

## İlgili rehberler

- [Lightroom kataloğunu bağlama](/integrations/lightroom-connect-catalog)
- [Paylaşım bağlantısı oluşturma](/sharing/create-link)
