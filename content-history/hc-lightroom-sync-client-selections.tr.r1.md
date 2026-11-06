---
{
  "articleId": "hc-lightroom-sync-client-selections",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev müşteri seçimlerini Lightroom’a senkronize edin",
  "summary": "Müşteri favorilerini salt okunur üstveriye ve müşteriye özel koleksiyonlara alın. İsterseniz Pick veya renk etiketi ekleyip senkronizasyon özetini doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-sync-client-selections",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaMetadata.lua, apps/lightroom/tests/selections_test.lua ve apps/api/src/lib/galleries/limits.ts üzerinden yerel kaynak incelemesi yapıldı. dosya.dev müşteri seçimlerini Lightroom’a senkronize etme üretimde denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom müşteri seçimlerini senkronize et",
    "Lightroom müşteri seçimleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "5bb0924ceef3857ef87fe7350cda33c193b303ad9598df780c82ec739b3bb351"
}
---
Senkronizasyon komutu, dosya.dev favorilerini okuyup tek Lightroom katalog yazması yapar. Eklenti üstverisini günceller. Müşteri başına koleksiyonu yeniler. İsteğe bağlı Pick veya seçilen renk etiketini ekleyebilir.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" alt="İşaret ayarlarını seçen, Sync client selections from dosya çalıştıran, sayıları okuyan ve müşteri koleksiyonlarını inceleyen dört adım." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İşaret ayarlarını seçen, Sync client selections from dosya çalıştıran, sayıları okuyan ve müşteri koleksiyonlarını inceleyen dört adım. <a class="workflow-map-full" href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Yayımlama hizmeti ayarlarında sonraki seçim senkronizasyonunda **Set the Pick flag** veya **Set color label** ayarının üstveriyi değiştirip değiştirmeyeceğini belirleyin.
2. Tek galeri için dosya.dev yayımlama koleksiyonunu seçin. Seçili dosya.dev koleksiyonu yoksa komut eklentiye ait tüm yayımlama koleksiyonlarını dolaşır.
3. **Library → Plug-in Extras → Sync client selections from dosya** komutunu seçin.
4. Eklenti her galerinin müşterilerini ve dosya kimliklerini okurken bekleyin. Grubu durduran kimlik doğrulama hatası hiçbir şey yazmaz. İşlemi durdurmayan galeri hataları son özette bildirilir.
5. **Client selections synced** mesajında galeri, müşteri, seçili ve temizlenen sayılarını okuyun. Müşteri notları bir kez eklenir ve 500 UTF-16 birimiyle sınırlanır.
6. **dosya client selections** ve `_gallery_ - _client_` alt koleksiyonlarını inceleyin. Örnek fotoğraflarda **Selected by (dosya)** ve **Selection status (dosya)** alanlarını doğrulayın.

Sunucu galeri başına en fazla 200 adlandırılmış müşteriye izin verir. Eklenti doğrulanmış hesap kimliklerini değil, müşterinin yazdığı adları saklar. **Selection status (dosya)** fotoğraf düzeyinde topludur: seçenlerden biri gönderdiyse `submitted`, hiçbiri göndermediyse `in progress` olur. Kimin seçtiğini her müşteriye özel koleksiyondaki fotoğraflardan belirleyin. Toplu alan gönderimi tek müşteriye atamaz. Seçimi kaldırıp senkronize etmek, eski seçim üstverisini ve koleksiyon üyeliğini kaldırır.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="dosya.dev müşteri seçimlerini Lightroom’a senkronize etme referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya.dev müşteri seçimlerini Lightroom’a senkronize etme referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Her müşteri koleksiyonu tam olarak o kişinin güncel seçimlerini içerir. İlgili fotoğraflarda doğru salt okunur dosya.dev üstverisi görünür. Pick/renk değişiklikleri kayıtlı hizmet ayarlarını izler. Özet, temizlenen seçimleri ve kısmi galeri okuma hatalarını açıklar.

**Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.** için kataloğa yazan diğer işlemleri durdurup yeniden deneyin. 401 sonrası yeniden bağlanma mesajı yeni Lightroom onayı gerektirir. Tekrar senkronize etmek, geçersiz kılınmış anahtarı geri getiremez.

## İlgili rehberler

- [Müşteri favorilerini açma](/integrations/lightroom-enable-client-favourites)
- [Lightroom galerisi yayımlama](/integrations/lightroom-publish-gallery)
