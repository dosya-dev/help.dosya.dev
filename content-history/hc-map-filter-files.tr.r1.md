---
{
  "articleId": "hc-map-filter-files",
  "locale": "tr",
  "revision": 1,
  "title": "Haritadaki dosyaları filtreleyin",
  "summary": "Web haritasını klasöre, iki uç gün dâhil UTC tarih aralığına veya yaklaşık konum anahtarına göre filtreleyin. Dosya üstverisi ve Dosyalar listesi değişmez.",
  "category": "files",
  "articleSlug": "map-filter-files",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/map-filter-panel.tsx, apps/web/src/pages/map.tsx, apps/api/src/pages/api/map/pins.ts ve apps/api/src/lib/location/origin.ts üzerinden yerel kaynaklar incelendi. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "haritada dosya filtreleme",
    "Fotoğraf haritası akışları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "983869d7744a6da7e03d75bffc408b90b290186cbe95b6d35a8f77461bbffbc3"
}
---
Tarayıcı haritası işaretçileri klasör ve tarihle daraltabilir. Yaklaşık konumları ayrıca dâhil edebilir veya gizleyebilir. Filtreler yalnızca harita yanıtını etkiler. Dosyaları veya **Dosyalar** sayfasını düzenlemez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" alt="Harita, desteklenen tarih filtresi, eşleşen işaretçilerin doğrulanması ve yenilemeyi gösteren açık temalı dört adımlı şema." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Akış Harita’yı açmayı, desteklenen tarih filtresini seçmeyi, işaretçi değişikliklerini doğrulamayı ve görünümü yeniden açmayı gösterir. <a class="workflow-map-full" href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Filtre davranışı**

Dosya sayfasına erişim gerekir. Yoksa API **You don't have access to the files page** döndürür. Atanmış klasörle sınırlı üye yalnızca erişebildiği alt ağaçta filtreleyebilir. Klasör seçimi altlarını da içerir. **Başlangıç** ve **Bitiş**, iki uç günü de kapsayan UTC takvim günü sınırlarıdır. Yerel gece yarısından farklı olabilir.

## Adımlar

1. Webde **Harita** bölümünü açıp güncel sayaçları not edin: **Konumu belirlenen**, **yaklaşık konum** ve varsa **Taranıyor…**.
2. **Tüm klasörler** ile **Haritayı klasöre göre filtrele** penceresini açın. İzinli klasörü seçip **Klasörü uygula** kullanın. Alt klasörler de filtreye dâhildir.
3. Gerekirse **Başlangıç** veya **Bitiş** ayarlayın. Sınırlı dönem için ikisini kullanın. Sunucu iki uç tarihi de UTC’ye göre değerlendirir.
4. Yalnızca gömülü GPS koordinatları için **Yaklaşık konumları göster** seçeneğini kapatın. Yükleme konumları yaklaşıktır. Çekim noktası yerine VPN veya ağ geçidini gösterebilir.
5. Yenilenmiş no-store harita yanıtını bekleyip işaretçi sayısını amaçlanan klasör ve tarih aralığıyla karşılaştırın.


**Temizleyip sorunu belirleyin**

**Temizle**, klasör, **Başlangıç** ve **Bitiş** alanlarını sıfırlar. **Yaklaşık konumları göster** sıfırlanmaz. O anahtarı ayrıca kontrol edin. Konumu olan tüm öğeler yaklaşık ve anahtar kapalıysa harita **Gösterilecek işaretçi yok** ve **Belirlenen konumların tümü yaklaşık. Görmek için yukarıdaki anahtarı açın.** der.

Silinmiş, gizli ve kilitli dosya işaretçileri dışlanır. Klasör işaretçileri ayrı görünürlük kurallarına uyar. Her alt dosyanın okunabildiğinin kanıtı değildir. Bekleyen taramada geçici olarak **Henüz konumu olan dosya veya klasör yok** ve **Dosyalarınızda konum bilgisi taranıyor…** görünebilir. Filtreler geri alınabilir. Koordinatları, çekim tarihlerini, klasör üyeliğini veya kayıtlı baytları değiştirmez.

## Beklenen sonuç

Web haritası yalnızca seçili erişilebilir alt ağaçta ve iki uç günü kapsayan UTC aralığında işaretçi gösterir. Yaklaşık işaretçiler ayrı anahtarlarına göre dâhil edilir veya dışlanır.

## İlgili kılavuzlar

- [Dosyaları haritada keşfedin](/files/file-map)
- [Dosyaları önizleyin](/files/preview-files)
