---
{
  "articleId": "hc-desktop-map-filters",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü fotoğraf haritasını filtreleyin",
  "summary": "Masaüstü haritasını klasör alt ağacı veya iki günü de içeren yerel tarih aralığıyla filtreleyin. Anlık işaretçi değişimini görün, Temizle ile ölçütleri sıfırlayın.",
  "category": "desktop",
  "articleSlug": "desktop-map-filters",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/desktop/src/renderer/components/map/MapFilterPanel.tsx, apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-pins.ts ve apps/desktop/tests/e2e/map.spec.ts üzerinden yerel kaynak incelemesi yapıldı. Tüm klasörler/klasör denetimleri, alt klasör kapsamı, yerel günlerin dahil sınırları, çekim tarihi yoksa kullanılan tarih, anlık sorgular, Temizle davranışı ve yaklaşık konum bağımsızlığı doğrulandı. Üretim davranışı yeniden denenmedi.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "masaüstü harita filtreleri",
    "masaüstü harita yinelenen dosyalar ve medya",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "4258fc5e2ec132db0ce48be460a97e5ecd66f37eaa8f63e78ed43d4a052834da"
}
---
Masaüstü haritası klasör ve **Başlangıç**/**Bitiş** tarih aralığıyla filtrelenir. Dosya türü filtresi veya Uygula düğmesi yoktur. Denetim değişince eşleşen işaretçiler hemen istenir ve görünüm onlara ayarlanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" alt="Tüm klasörler veya izinli klasör alt ağacı ile başlangıç ve bitiş günleri dâhil masaüstü harita filtreleri." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Temizle seçilen klasörü ve tarihleri kaldırır. Klasörle kısıtlı rol yine atanan alt ağaçta kalır. <a class="workflow-map-full" href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

İstediğiniz çalışma alanında **Harita** bölümünü açın. Klasör seçicisi erişilebilir alanınızdan dönen klasörleri listeler. **Tüm klasörler** isteğe bağlı dar klasör seçimini kaldırır. Tek klasörle kısıtlı üyede API yine isteği atanan klasöre ve altına sabitler. Filtreler yalnızca mevcut harita sorgusunu değiştirir.

## Adımlar

1. Klasör seçicisinden klasör seçin. Alt klasörler de dâhil edilir, iç içe konumlu öğeler uygun kalır.
2. Yerel takvim gününün 00:00:00 anından itibaren kayıtları dâhil etmek için **Başlangıç** tarihini belirleyin.
3. Seçilen yerel günün 23:59:59 anına kadar kayıtları dâhil etmek için **Bitiş** tarihini belirleyin. Varsa fotoğrafın çekim zamanı, yoksa yükleme zamanı kullanılır.
4. Her denetim değişiminde işaretçilerin yenilendiğini görün. Yükleme IP’si işaretçilerini dâhil etmek için ayrıca **Yaklaşık konumları göster** kullanın.
5. Seçilen klasörü ve iki tarihi kaldırmak için **Temizle** seçeneğini seçin. Düğme bu üç denetimden en az biri etkinken görünür. Klasörle kısıtlı üye tüm çalışma alanını görmez, atanan alt ağaca döner.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Haritanın sorgulayacağı klasör alt ağacını seçerken dosya.dev masaüstü çalışma alanı bağlamı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Etkin çalışma alanı hem klasör seçeneklerini hem filtrelenen konum sonuçlarını belirler. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Filtreleme kayıtlı üstveriyi yeniden yazmaz. Yerel gün sınırları nedeniyle aynı tarih seçimi farklı sistem saat dilimlerinde farklı Unix zaman damgalarına karşılık gelebilir.

## Beklenen sonuç

Yalnızca seçilen klasör alt ağacında ve sınır günlerini de içeren tarih aralığında kalan işaretçiler görünür. Temizleme, yaklaşık konum anahtarını değiştirmeden rolünüzün izin verdiği en geniş sorguya döner. Klasör kısıtlaması korunur.

## Sorun giderme

Fotoğraf beklenen tarihin dışında görünüyorsa çekim zaman damgası olup olmadığını kontrol edin. Yoksa yükleme zamanı kullanılır. Gün sınırlarını karşılaştırmadan önce bilgisayarın saat dilimini de doğrulayın.

Üst klasör seçimi iç içe öğeyi göstermiyorsa tarihleri temizleyip öğenin kullanılabilir GPS veya yaklaşık konumu olduğunu doğrulayın. **Gösterilecek işaretçi yok**, kalan tüm işaretçilerin yaklaşık olup anahtarlarının kapalı olduğunu da belirtebilir.

## İlgili rehberler

- [Haritayı keşfedin](/files/file-map)
- [Yinelenen dosyaları inceleyin](/files/review-duplicates)
