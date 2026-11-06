---
{
  "articleId": "hc-lightroom-delete-published-collection",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom yayımlama koleksiyonunu silmenin etkileri",
  "summary": "Lightroom koleksiyonunu silerken çevrimiçi kalanları kaydedin. Gerektiğinde dosya.dev kaynaklarını ayrıca geçersiz kılın veya kaldırın.",
  "category": "integrations",
  "articleSlug": "lightroom-delete-published-collection",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/README.md, apps/web/src/pages/shared.tsx ve apps/api/src/pages/api/shares/[id]/revoke.ts ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom yayımlanan koleksiyonu sil",
    "Lightroom galeri yaşam döngüsü",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "96485e37cac7e9f6b8f6ad472e2c313c089afa9207d70a14e39e7231f3458bc4"
}
---
Yayımlanan koleksiyonu silmek, yalnızca Lightroom’un yerel yayımlama ilişkisini kaldırır. Katalog hatası müşteri teslimatını yok etmesin diye eklenti dosya.dev galerisini, klasörünü, dosyalarını ve paylaşım bağlantısını bilerek çevrimiçi tutar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" alt="Lightroom koleksiyonunu silmenin dört adımı: Galeri bağlantısını kaydedin. Galerinin çevrimiçi kalacağını doğrulayın. Kayıtlı bağlantıyı Paylaşıldı → Paylaştıklarım’dan geçersiz kılın. Gerekirse kalan dosyaları ayrıca kaldırın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita; Lightroom koleksiyonunu silmeyi, kayıtlı bağlantıyı <strong>Paylaşıldı → Paylaştıklarım</strong> altında geçersiz kılmaktan ve kalan bulut dosyalarını silmekten ayırır. <a class="workflow-map-full" href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Silmeden önce koleksiyonu seçip **Library > Plug-in Extras > Copy gallery link** komutunu kullanın. Kalan kaynakları tanımak için URL’yi, koleksiyon adını ve dosya.dev klasörünü kaydedin.
2. Yalnızca Lightroom koleksiyonunu mu kaldıracağınızı doğrulayın. Bu işlem alıcı erişimini geçersiz kılmaz, buluttaki depolamayı boşaltmaz.
3. Lightroom’da yayımlanan koleksiyonu silin. Galerinin, fotoğrafların ve bağlantının değişmediğini bildiren **The dosya gallery stays online** mesajını okuyun.
4. Kaydettiğiniz URL’yi gizli tarayıcıda açın. Mevcut parola, süre veya alıcı kontrolüne bağlı olarak kullanılabilir kalması beklenir.
5. Erişimi bitirmek gerekiyorsa dosya.dev’de **Paylaşıldı > Paylaştıklarım** bölümünü açın. Kayıtlı galeri URL’sini veya adını eşleştirin. **Geçersiz kıl** seçeneğini seçip geri alınamaz bağlantı iptalini onaylayın. Lightroom entegrasyon sayfası yalnızca galeri durumunu bildirir; geçersiz kılma denetimi sunmaz.
6. Yer de boşaltılacaksa dosya.dev’de kalan dosyaları ayrıca inceleyip silin veya çöp kutusuna taşıyın. Yalnızca bağlantıyı geçersiz kılmak, klasör baytlarını bulut depolamada bırakır.

**Geri alınamaz sınır.** Lightroom’daki silme, katalogda saklanan uzak koleksiyon ilişkisini koparır. Benzer adlı koleksiyon oluşturmak yeni bir yerel nesne oluşturur. Eski galeriyi devraldığını varsaymayın.

**Fotoğraf kaldırma farklıdır.** Etkin yayımlanan koleksiyondan fotoğraf kaldırmak, onu galeriden gizler. Bulut dosyasının kalmasını veya geri yüklenebilir dosya.dev çöp kutusuna taşınmasını hizmet ayarı belirler. Eklenti kalıcı olarak silmez.

## Beklenen sonuç

Lightroom koleksiyonu silinir. Kayıtlı dosya.dev URL’si ve dosyalar, bağlantıyı açıkça geçersiz kılana veya bulut içeriğini ayrıca kaldırana kadar kullanılabilir kalır.

## İlgili rehberler

- [Galeri yayımlama](/integrations/lightroom-publish-gallery)
- [Galeri ayarlarını düzenleme](/integrations/lightroom-edit-gallery-options)
