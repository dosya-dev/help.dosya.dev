---
{
  "articleId": "hc-desktop-map-clusters",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstünde fotoğraf kümesini açın",
  "summary": "Yoğun masaüstü harita kümelerini açın. 16. yakınlaştırma düzeyindeki kümeleme sınırını, sayı rozetlerini ve aynı koordinatlı dosyaları öğrenin.",
  "category": "desktop",
  "articleSlug": "desktop-map-clusters",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-cluster.ts, apps/desktop/src/renderer/lib/map/map-pins.ts ve apps/desktop/tests/e2e/map.spec.ts üzerinden yerel kaynak incelemesi yapıldı. 60 piksellik yarıçap, en yüksek küme yakınlaştırması 16, açılma davranışı, aynı noktalarda alternatif dosya açma, altı temsili örnek, kısa sayılar ve yalnızca görünüm alanındaki işaretçiler doğrulandı. Üretim davranışı yeniden denenmedi.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "masaüstü harita kümeleri",
    "masaüstü harita yinelenen dosyalar ve medya",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "0c2661b46c2555955bba403bacd92d5ba237361fe1d69994e05b6f431aedbf1c"
}
---
Masaüstü haritası yoğun alanlarda yakın işaretçileri kümeler. Kümeleme **60 piksellik yarıçapla** **16** yakınlaştırma düzeyine kadar uygulanır. Haritayı kaydırıp yakınlaştırdıkça görünür alana göre yeniden hesaplanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" alt="Aynı koordinatlarda alternatif dosya açmayla tekil işaretçilere doğru açılan masaüstü harita kümesi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Küme seçimi, işaretçiler ayrılana veya aynı koordinatlarda alternatif olarak dosya açılana kadar yakınlaştırmayı artırır. <a class="workflow-map-full" href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

**Harita** bölümünde konumu olan, birbirine yakın en az iki öğe görünür olsun. **Yaklaşık konumları göster** açıksa kümelerde kesin EXIF konumları ve yükleme IP’sinden gelen yaklaşık konumlar bulunabilir.

## Adımlar

1. Sayı gösteren bir küme bulun. 999’a kadar sayılar tam gösterilir. Büyük rozetler binlik kısaltılır. 1.000, **1k** olarak görünür.
2. Kümeyi seçin. Üyeler ayrılabiliyorsa harita Supercluster’ın küme açma yakınlaştırmasına yumuşak geçiş yapar.
3. Tekil işaretçiler görünene kadar yineleyin. Dosyayı görüntüleyicide açmak için dosya işaretçisini, klasöre gitmek için klasör işaretçisini seçin.
4. Haritayı kaydırıp yalnızca mevcut sınırların işaretçilerinin çizildiğini gözleyin. Küme, görünüm alanı veya yakınlaştırma değiştikçe değişebilir.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Kümelenmiş işaretçileri incelemek için haritayı çevreleyen dosya.dev masaüstü çalışma alanı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Tekil işaretçiyi seçmek Harita’dan ilgili dosya görüntüleyicisine veya klasör listesine geçirir. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Küme içeride en fazla altı temsili öğe kullanabilir. Varsa raster fotoğrafı kapak olarak tercih eder. Bu örnekler rozetteki sayıyı sınırlamaz.

## Beklenen sonuç

Normal küme, koordinatları veya dosya üstverisini değiştirmeden ayrı işaretçilere açılır. Haritada gezinme salt okunurdur.

## Sorun giderme

Aynı koordinatlı öğeler kümeleme sınırında bile mekânsal olarak ayrılamaz. Böyle bir kümede dosya varsa en yüksek açılma düzeyinde seçmek alternatif olarak ilk dosya örneğini açar.

Yakınlaştırınca veya kaydırınca küme kaybolursa önceki sınırlarına dönün veya etkin klasör/tarih filtrelerini temizleyin. Yaklaşık konumları kapatmak yükleme IP’si kümesinin tüm üyelerini de kaldırabilir.

## İlgili rehberler

- [Haritayı keşfedin](/files/file-map)
- [Yinelenen dosyaları inceleyin](/files/review-duplicates)
