---
{
  "articleId": "hc-lightroom-publish-gallery",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom koleksiyonunu dosya.dev galerisi olarak yayımlayın",
  "summary": "Lightroom koleksiyonunu dosya.dev klasörü ve müşteri galerisi olarak yayımlayın. Güncel ilerlemeyi izleyip sonuç kaydını yeniden deneme kuyruklarıyla karşılaştırın.",
  "category": "integrations",
  "articleSlug": "lightroom-publish-gallery",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua ve apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom galeri yayımla",
    "Lightroom galeri yayımlama",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "02bca18885d48a4ae9b753943861ae4ad24a83447e99847677596b10bdce4cb7"
}
---
Yayımlama JPEG oluşturur, galeri klasörü ve paylaşım bağlantısı hazırlar, yeni bayt yükler veya mevcut dosyaya sürüm ekler ve galeri öğelerini kaydeder. Kayıtlı uzak dosya galeri klasöründe hâlâ varsa başarılı düzenleme, yinelenen dosya değil yeni dosya.dev sürümü olur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" alt="Lightroom yayımlamada dört adım: İki yayımlama kuyruğunu inceleyip çalışma alanını doğrulayın. Publish seçip aynı anda 1–4 yüklemeyi izleyin. Başarı ve yeniden deneme sayılarını karşılaştırın; başarısız fotoğrafları kuyrukta tutun. Gizli pencerede sıra, kapak ve erişimi kontrol edin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “İki Lightroom yayımlama kuyruğunu inceleyip çalışma alanını doğrulayın” ile başlar. “Galeriyi gizli pencerede açıp sıra, kapak ve erişimi karşılaştırın” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. dosya.dev yayımlama koleksiyonunda **New Photos to Publish** ve **Modified Photos to Re-Publish** bölümlerini inceleyin. Etkin hizmetin doğru çalışma alanına gittiğini doğrulayın.
2. **Edit Gallery** içinde başlık, favoriler, indirmeler, süre, üstveri kaldırma ve parolayı doğrulayın. İlk yayımlama bağlantı oluştururken bunları uygular.
3. **Publish** seçeneğini seçin. Lightroom, aynı anda ayarlanan 1–4 yükleme sınırını aşmadan **Publishing N photos to dosya** mesajını gösterip `Uploading X of N (Y in flight)` durumunu günceller.
4. Görüntü oluşturma, yükleme ve galeri kaydı bitene kadar Lightroom’u ve kataloğu açık tutun. İptal, yüklenen dosyaları çevrimiçi bırakabilir. Sonraki çıktılar denenmemiş kalabilir.
5. `Published N, failed N, not attempted N.` özetini ve gruplandırılmış nedenlerini okuyun. Başarısız veya denenmeyen fotoğraflar, sonraki **Publish** için yayımlama kuyruklarında kalır.
6. Galeriyi gizli tarayıcıda açıp başlık, sıra, kapak, fotoğraf sayısı, erişim ve indirme davranışını karşılaştırın. Kapak seçilmemişse ilk etkin öğe kapak olur.

**Kısmi kayıt.** Yüklenen dosyalar henüz galeri öğesi olarak eklenemediyse Lightroom, yüklendiklerini ve sonraki yayımlamada ekleneceklerini bildirir. Katalog yazması başarılıysa bu fotoğraflar **Modified Photos to Re-Publish** olarak işaretlenir.

**Silme sonrası kurtarma.** Hatırlanan bulut dosyası silinmiş veya galeri klasöründen taşınmışsa yayımlama, eksik/taşınmış kayda sürüm eklemek yerine doğru klasöre yeni dosya yükler.

## Beklenen sonuç

Başarılı fotoğraflar yayımlandı görünür. dosya.dev klasörü ve galerisi istenen etkin öğeleri içerir. Başarısız veya denenmeyen her fotoğraf yeniden denemek için kuyrukta görünür kalır.

## İlgili rehberler

- [Lightroom kataloğunu bağlama](/integrations/lightroom-connect-catalog)
- [Paylaşım bağlantısı oluşturma](/sharing/create-link)
