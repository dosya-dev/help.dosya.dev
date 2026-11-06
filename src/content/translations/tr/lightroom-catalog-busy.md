---
{
  "articleId": "hc-lightroom-catalog-busy",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom kataloğu meşgulse yeniden deneyin",
  "summary": "Başarılı yüklemeleri tekrarlamadan veya ertelenen yerel katalog güncellemelerini kaybetmeden Lightroom katalog yazma çakışmasını giderin.",
  "category": "integrations",
  "articleSlug": "lightroom-catalog-busy",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua ve apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua üzerinden yerel kaynak incelemesi yapıldı. Lightroom kataloğu meşgulken yeniden deneme davranışı üretimde denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom katalog meşgul",
    "Lightroom bağlantı ve yayımlama sorun giderme",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "e81253f8bc85dde325561b6272e54ae8e21c4b7007ee938a58dd54491d61020c"
}
---
“Catalog busy”, Lightroom Classic’in belirlenen sürede katalog yazma erişimi veremediğini belirtir. Müşteri seçimlerini senkronize etmeyi veya yüklenmiş fotoğrafları yeniden yayımlanacak olarak işaretlemeyi etkileyebilir. Ağ yüklemesinin başarısız olduğu anlamına gelmeyebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" alt="Meşgul Lightroom kataloğunda dört adım: Tam mesajı okuyup ertelenen işlemi bulun. Katalog yazma erişimini tutan görevi bitirin. Seçim senkronizasyonunu yeniden deneyip güncel galeri seçimlerini alın. İşaretleri veya galeri kaydını doğrulayın; kuyruğun temizlendiğini kontrol edin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Tam katalog meşgul mesajını okuyup ertelenen işlemi bulun” ile başlar. “İşaretleri veya galeri kaydını doğrulayın; kuyruğun temizlendiğini kontrol edin” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Lightroom’un tam katalog meşgul mesajını okuyun. Müşteri seçimleri mi yazılmadı, yüklenen fotoğraflar mı yeniden yayımlanacak olarak işaretlenmedi, belirleyin.
2. Üstveri kaydetme, içe aktarma, yayımlama veya başka eklenti görevi gibi katalog yazma erişimini tutabilecek Lightroom işlemini bitirin.
3. Kataloğu kapatmadan biraz bekleyin. Başarısız işlemde kullanılan aynı dosya.dev koleksiyonunu veya komut bağlamını seçin.
4. Seçim senkronizasyonunda **Sync client selections from dosya** işlemini yeniden çalıştırın. Eklenti, tek yeni katalog yazmasından önce galeri seçimlerini yeniden alır.
5. Yayımlama uyarısında **Modified Photos to Re-Publish** ve **New Photos to Publish** bölümlerini inceleyin. Mesajın yönlendirdiği gibi yeniden **Publish** seçeneğini seçin.
6. Ertelenen katalog güncellemesini doğrulayın: müşteri işaretleri görünür veya yüklenen fotoğraflar galeriye kaydolup yeniden yayımlama kuyruğundan çıkar.

Seçim senkronizasyonunun tam hatası **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.** olur. Yayımlama ise yüklenen dosyaların yeniden yayımlanacak olarak işaretlenmediğini bildirebilir. Bu baytlar dosya.dev’de zaten bulunabilir. Silmek veya elle yeniden yüklemek karışıklık yaratabilir. Adı verilen Lightroom komutunu yeniden deneyin.

## Beklenen sonuç

Çakışma bitince ertelenen katalog yazması tamamlanır. Senkronize müşteri seçim alanları ve koleksiyonları sunucuyu yansıtır. Ya da sonraki yayımlama, zaten yüklenmiş fotoğrafları kaydedip yeniden yayımlama durumunu temizler.

## İlgili rehberler

- [Lightroom’u bağlama](/integrations/lightroom-connect-catalog)
- [Lightroom galerisi yayımlama](/integrations/lightroom-publish-gallery)
