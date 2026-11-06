---
{
  "articleId": "hc-api-list-files-pagination",
  "locale": "tr",
  "revision": 1,
  "title": "REST API dosya sonuçlarını sayfalayın",
  "summary": "1. sayfadan total_pages değerine kadar sayısal REST dosya sayfalarını izleyin. 10–500 sayfa boyutu sınırına uyun. Değişikliklerde çift işlemeyi önleyin.",
  "category": "developers",
  "articleSlug": "api-list-files-pagination",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/pages/api/files/index.ts, apps/api/src/lib/paging.ts, apps/api/src/lib/listing/folder-listing-core.ts ve src/pages/developer/api.astro üzerinden yerel inceleme yapıldı. Üretim durumu: bu yeniden yazımdan sonra sayısal sayfalama canlı ortamda henüz örneklenmedi.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "API dosya listeleme sayfalama",
    "REST API okuma akışları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "722da09bba46cefd9876ca24d82b2c08bd50888cf0bf0f086459b594e6eaffbc"
}
---
Dosya listeleri sayısal konum sayfaları kullanır. `GET /api/files` yanıtında saklanacak devam belirteci, sayfalama imleci veya sonraki sayfa değeri yoktur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" alt="Dört panelde tek listeleme sorgusu sabitlenir. Sayısal sayfalama üstverisi okunur. total_pages değerine kadar sayfalar gezilir. İşlem sonunda benzersiz dosya kimlikleri karşılaştırılır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde tek listeleme sorgusu sabitlenir. Sayısal sayfalama üstverisi okunur. total_pages değerine kadar sayfalar gezilir. İşlem sonunda benzersiz dosya kimlikleri karşılaştırılır. <a class="workflow-map-full" href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İstek ve yanıt

`GET /api/files?workspace_id=wks_…&folder_id=fld_…&page=1&per_page=100` çağırın. Çalışma alanı kökü için `folder_id` göndermeyin. `page` varsayılanı 1 olur. `per_page` varsayılanı 100 olur, 10 ile 500 aralığına çekilir. Sayfa numarası en fazla 10.000.000 olur. Kesirler aşağı yuvarlanır. Bozuk değerler güvenli varsayılana döner.

Yanıt `folders`, sayfalı `files`, `breadcrumbs`, çözümlenen `workspace_id` ve `folder_id`, `can_lock`, `can_hide`, `folder_view_only` ve `pagination` içerir.

## Adımlar

1. Tarama boyunca çalışma alanı, klasör, filtre, arama ve sıralamayı sabit tutun. 10 ile 500 arasında `per_page` seçin.
2. `page=1` isteyin. `ok:true` döndüğünü doğrulayın. `pagination.page`, `per_page`, `total_files` ve `total_pages` kaydedin.
3. `files` içindeki her öğeyi sabit `id` ile işleyin. `folders` dizisini dosya sayfa sayımının parçası değil klasör bağlamı olarak değerlendirin.
4. Sayısal sayfayı artırıp dönen sayfa `pagination.total_pages` olana kadar aynı sorguyu tekrarlayın.
5. Yinelenen kimlikleri kaldırın. Tek, tutarlı dışa aktarma gerekiyorsa eşzamanlı yükleme, taşıma ve silmeden kaçının.
6. İşlenen benzersiz kimlik sayısını görünür sonuçlarla karşılaştırın. Kurtarma için 403, 404, 429 veya 503 sayfa hatalarını saklayın.

## Sayfalama ayrıntıları

`pagination.total_files` klasörleri değil dosyaları sayar. Eşleşen dosya olmasa da `total_pages` en az 1 olur. Bu sınır/başlangıç konumu sayfalamasında işlem sırasındaki değişiklikler satırları sayfalar arasında kaydırabilir. Kimliğe göre yinelenmeleri kaldırmak çift işlemeyi önler. Geçmişin anlık görüntüsünü yeniden oluşturamaz.

Uç nokta yanıt ETag değerlerini destekler. Serileştirilmiş liste değişmemişse koşullu istek HTTP 304 döndürebilir.

REST etkin **Salt okunur** veya **Tam erişim** anahtar ve `access_files` içeren rol kullanın. Yalnızca yükleme `This credential's scope is 'upload' and cannot perform GET /api/files` ile reddedilir. Klasöre bağlı anahtarlar bu REST yolunu kullanamaz.

## Beklenen sonuç

İstemci 1 ile `total_pages` arasındaki sayfaları gezer. Seçilen sorgudaki her görünür dosya kimliğini bir kez işler. API yanıtında bulunmayan devam alanını asla beklemez.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="REST API dosya sayfalama başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“REST API dosya sonuçlarını sayfalayın” için başvuru: Get API Key ve View SDKs bağlantılarını gösteren dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [API ile dosya listeleme](/developers/api-list-files)
- [API hatalarını yönetme](/developers/api-errors-pagination)
