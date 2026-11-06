---
{
  "articleId": "hc-api-list-folder-children",
  "locale": "tr",
  "revision": 1,
  "title": "REST API ile doğrudan alt klasörleri listeleyin",
  "summary": "Üst klasörün yalnız doğrudan alt klasörlerini listeleyip satırları yorumlayın. Dosyalar da gerekiyorsa ayrı dosya listeleme uç noktasını kullanın.",
  "category": "developers",
  "articleSlug": "api-list-folder-children",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/pages/api/folders/children.ts, apps/api/src/lib/listing/folder-children-core.ts, apps/api/src/lib/repo/types.ts ve apps/api/src/pages/api/folders/hidden-gate.routes.unit.test.ts üzerinden yerel inceleme yapıldı. Üretim durumu: bu değişiklikten sonra doğrudan alt klasör çıktısı canlı ortamda yeniden kontrol edilmeli.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "API alt klasör listeleme",
    "REST API okuma akışları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "8cd12fb74f2196fc76a17287a4593b159205b7de9ffdbeabde5c9675ea3921cb"
}
---
Alt klasör uç noktası yalnız klasör döndürür. Ağacın bir düzeyini gerektiğinde yüklemek için kullanın. Dosya da gerekiyorsa dosya listeleme uç noktasını kullanın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" alt="Dört panelde üst klasör seçilip doğrudan alt klasörleri istenir. Genişletmede has_children kullanılır. Dosya satırları gerektiğinde GET files çağrısına geçilir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde üst klasör seçilip doğrudan alt klasörleri istenir. Genişletmede has_children kullanılır. Dosya satırları gerektiğinde GET files çağrısına geçilir. <a class="workflow-map-full" href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Uç nokta kuralları

`GET /api/folders/children?workspace_id=wks_…&parent_id=fld_…` çağırın. `parent_id` göndermezseniz kök klasörler istenir. Yanıt `{ok:true,folders:[…]}` biçimindedir. Yalnız doğrudan alt klasörleri içerir. Sayfalama yoktur.

Her satırda `id`, `name`, `parent_id`, `file_count` ve `has_children` bulunur. Dahili gizlilik durumu sütunları serileştirmeden önce kaldırılır.

## Adımlar

1. REST izni olan, klasöre bağlı olmayan **Salt okunur** veya **Tam erişim** anahtar kullanın. Rolde `access_files` bulunmalıdır.
2. Güvenilir klasör yanıtından bilinen üst klasör kimliğini seçin. Çalışma alanı kökü isteniyorsa parametreyi bilerek göndermeyin.
3. `workspace_id` ve isteğe bağlı `parent_id` ile alt klasör isteğini gönderin. HTTP 200 ve `ok:true` doğrulayın.
4. Her satırın istenen `parent_id` içerdiğini doğrulayın. Arayüzde genişletme sunulup sunulmayacağını `has_children` ile belirleyin.
5. `file_count` değerini klasör satırı üstverisi olarak değerlendirin. Bu yanıtta dosya nesneleri veya devam alanı beklemeyin.
6. Dosya gerekiyorsa `GET /api/files?workspace_id=wks_…&folder_id=fld_…` çağırın. Ayrı `folders`, `files` ve sayfalama verilerini karşılaştırın.

## Erişim ve gizlilik davranışı

`workspace_id` eksikse `workspace_id is required` döner. Üyelik yoksa `Not a member` döner. İstek sahibinden gizlenen üst klasör 404 `Folder not found` döndürür. Üyenin izinli alt ağacı dışındaki üst klasör `This folder is outside the folder you're confined to` döndürür.

Bir klasörle sınırlı üyede `parent_id` gönderilmezse listeleme kökü üyenin bağlı olduğu klasör olur. Bu, API anahtarının kök klasöründen farklıdır. Normal klasöre bağlı erişim bilgisi REST üzerinde reddedilir. WebDAV veya S3 kullanmalıdır.

Uç nokta alt öğeleri özyinelemeli olarak döndürmez. Dönen kimliğin `has_children` değeri doğru sayılıyorsa o kimlikle tekrar çağırın.

## Beklenen sonuç

Gövde yalnız seçilen üst klasörün hemen altındaki görünür klasörleri içerir. Dosya alma, dosya sayfalama ve daha derine genişletme ayrı, açık isteklerle yapılır.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Doğrudan alt klasör listeleme başvurusu: API anahtarı alma ve SDK belgelerini açma bağlantılı dosya.dev REST API genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>REST API genel bakışı, doğrudan alt klasör istemeden önce gereken erişim bilgisi ve SDK başlangıç noktalarını sunar. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [API ile dosya listeleme](/developers/api-list-files)
- [API hatalarını yönetme](/developers/api-errors-pagination)
