---
{
  "articleId": "hc-search-distinguish-same-name",
  "locale": "tr",
  "revision": 1,
  "title": "Aynı adlı dosyaları ayırt edin",
  "summary": "Dosyayı değiştirmeden önce aynı adlı sonuçları çalışma alanı, hedef klasör, boyut, yükleyen, tarih ve sürüm ayrıntılarıyla ayırt edin.",
  "category": "files",
  "articleSlug": "search-distinguish-same-name",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/search.tsx, apps/web/src/components/layout/global-search.tsx, apps/web/src/components/file-viewer.tsx, apps/api/src/lib/listing/file-search-core.ts üzerinden yerel kaynak kod incelendi. Üretim davranışı denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "aynı adlı arama sonuçlarını ayırt etme",
    "gelişmiş dosya arama ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "938d65b99bcd8075d529f6fa759e9fc5095f7ed37002ebd1e172acd6dfd21c57"
}
---
dosya.dev, farklı klasörlerde aynı dosya adına izin verir. Sonuçlarda tam yol gösterilmez. Bu yüzden iki aşamada doğrulayın: sonuç üstverisini karşılaştırın, sonra hedef klasörü veya görüntüleyici ayrıntılarını açın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" alt="Aynı adla arama akışı: doğru çalışma alanında tam adı arayın. Her adayın klasörünü inceleyip klasör ve sürüm bilgilerini eşleştirin. Dosya işlemini yalnızca doğrulanan kayıtta kullanın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Aynı adla arama akışı: doğru çalışma alanında tam adı arayın. Her adayın klasörünü inceleyip klasör ve sürüm bilgilerini eşleştirin. Dosya işlemini yalnızca doğrulanan kayıtta kullanın. <a class="workflow-map-full" href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Tam sonuç sayfası dosya boyutunu, yükleyeni ve oluşturulma zamanını gösterir. Dosya sonucunu seçmek bulunduğu klasöre götürür. Üst çubuktaki kısa arama boyutu ve yükleyeni gösterir; menüsünde en fazla beş dosya satırı döndürür. Adaylar bu önizlemeyi aşıyorsa tam sonuç sayfasını kullanın.

## Adımlar

1. Aynı adla aramadan önce etkin çalışma alanını doğrulayın. Uzantı dâhil tam dosya adını girin.
2. Sonuç sayfasında aynı adlı her satırın boyutunu, yükleyenini ve oluşturulma zamanını karşılaştırın.
3. Bulunduğu klasöre gitmek için adayı açın, ardından klasörün **gezinti yolu** bilgisini okuyun.
4. Dosya görüntüleyicisini açın. Varsa güncel sürümünü, boyutunu, depolandığı bölgeyi, yükleyenini ve zaman damgalarını inceleyin.
5. Klasör ve sürüm bilgileri istediğiniz dosyayla eşleşene kadar kalan adaylarda tekrarlayın.
6. Yalnızca görüntüleyici ve gezinti yolu doğru kaydı belirledikten sonra **Yeniden adlandır**, **Taşı**, **Paylaş**, **Geri yükle** veya **Sil** kullanın.

Arama, adın içinde geçen metni eşleştirir; bu yüzden tam eşleşiyor görünen satırlar benzer sonuçlar içerebilir. Arama satırında her arayüzde sabit sahip veya tam yol etiketi yoktur. Dosya kimlikleri normalde listede yazmaz. Belirleyici bağlam olarak hedef klasörü ve görüntüleyici ayrıntılarını kullanın.

## Beklenen sonuç

Seçilen dosya yalnızca yinelenen adıyla değil; çalışma alanı, bulunduğu klasör, üstveri ve sürümle belirlenir. Diğer aynı adlı kayıtlar değişmez.

## İlgili kılavuzlar

- [Dosya arayın](/files/search-files)
- [Aramayı dosya türüne göre filtreleyin](/files/search-file-type)
