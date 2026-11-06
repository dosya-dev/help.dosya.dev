---
{
  "articleId": "hc-lightroom-client-selection-collections",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom’da müşteriye özel seçim koleksiyonunu inceleyin",
  "summary": "dosya.dev senkronizasyonunun oluşturduğu müşteriye özel koleksiyonun fotoğraflarını ve üstverisini kontrol edin. Sonraki senkronizasyonun eski seçimleri nasıl kaldırdığını öğrenin.",
  "category": "integrations",
  "articleSlug": "lightroom-client-selection-collections",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua ve apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom müşteriye özel seçim koleksiyonları",
    "Lightroom müşteri seçimleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "d3287a52e3232aa8f5571fc1d63da1175d1aa1bbef1eaa7bb4fbecabd881e248"
}
---
Seçim senkronizasyonu **dosya client selections** adlı koleksiyon kümesi oluşturur. Eklenti, her galeri/müşteri çifti için içinde normal Lightroom koleksiyonu tutar. Adı, galeri başlığı ve müşteri adından gelir. Her koleksiyon tam anlık görüntüdür. Sonraki senkronizasyon, yeni favorileri ekleyip müşterinin seçimini kaldırdığı fotoğrafları çıkarır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" alt="Müşteriye özel Lightroom koleksiyonunda dört adım: Tek dosya.dev galerisi seçin. Senkronizasyon sayılarını karşılaştırın. Müşteri koleksiyonunu kontrol edin. Fotoğrafın toplu üstverisini yorumlayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, senkronizasyonu tek yayımlanmış dosya.dev koleksiyonuyla sınırlayarak başlar. Toplu üstveriyi, müşteriye özel koleksiyondan ayrı okuyarak biter. <a class="workflow-map-full" href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Publish Services panelinde müşterilerini inceleyeceğiniz yayımlanmış dosya.dev koleksiyonunu seçin. Böylece senkronizasyon o galeriyle sınırlanır. Etkin dosya.dev koleksiyonu yoksa komut, katalogdaki tüm dosya.dev yayımlama koleksiyonlarını tarar.
2. **Library > Plug-in Extras > Sync client selections from dosya** komutunu seçin. Lightroom `Connect your dosya account in File > Plug-in Manager.` diyorsa tekrar denemeden önce yeniden bağlanın.
3. **Client selections synced** mesajını bekleyin. Galeri, müşteri, işaretlenen ve işareti temizlenen fotoğraf sayılarını okuyun. Galeri okuma hataları ve müşteri notları da listelenir.
4. Collections içinde **dosya client selections** kümesini açıp `<gallery title> - <client name>` koleksiyonuna girin. Tek çalıştırmada aynı adlar oluşursa `(2)`, `(3)` ve sonraki ekler verilir.
5. Fotoğrafları, müşterinin güncel galeri seçimleriyle karşılaştırın. Eklenti önce yayımlanan uzak dosya kimliklerini eşler. Varsa asıl Lightroom fotoğraf UUID’sini yedek olarak kullanır.
6. **Selected by (dosya)**, **Selection status (dosya)** ve **dosya gallery** alanlarını kontrol edin. Fotoğraf başına topludur: fotoğrafı seçen müşterilerden biri gönderdiyse `submitted`, hiçbiri göndermediyse `in progress` olur. Farklı müşterileri ayrı yorumlamak için müşteriye özel koleksiyonu kullanın.

**Katalog davranışı.** Eklenti, üstveri ve koleksiyon güncellemesini 10 saniyelik zaman aşımı olan tek katalog yazmasında yapar. `Lightroom's catalog is busy, so the client selections were not written. Try again in a moment.` bildirirse kataloğa yazan başka görevi kapatıp komutu yeniden çalıştırın. Kısmi koleksiyon güncellemesine güvenmeyin.

**İsteğe bağlı işaretler.** **Set the Pick flag** ve **Set color label**, yayımlama hizmeti ayarlarıdır. Senkronizasyonda Pick ve Red, Yellow, Green, Blue veya Purple ekleyebilir. Sonradan kapatmak, yazılmış işaretleri geri almaz.

## Beklenen sonuç

Müşteriye özel koleksiyon, o galeri/müşteri çifti için dönen güncel fotoğrafları tam olarak içerir. Eski favoriler yoktur. Seçilen her fotoğraf, kendisini seçen müşterileri ve galerileri toplu gönderim durumuyla listeler.

## İlgili rehberler

- [Müşteri favorilerini açma](/integrations/lightroom-enable-client-favourites)
- [Lightroom galerisi yayımlama](/integrations/lightroom-publish-gallery)
