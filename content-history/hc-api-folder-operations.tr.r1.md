---
{
  "articleId": "hc-api-folder-operations",
  "locale": "tr",
  "revision": 1,
  "title": "REST API ile klasör oluşturup taşıyın",
  "summary": "Tam REST uç noktalarıyla klasör oluşturun, adlandırın ve taşıyın. Adları koruyup ağaç çakışmasından kaçınarak son üst klasörü doğrulayın.",
  "category": "developers",
  "articleSlug": "api-folder-operations",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/folders/[id]/rename.ts, apps/api/src/pages/api/folders/[id]/move.ts, apps/api/src/lib/entity-name.ts ve apps/api/src/pages/api/folders/[id]/move.conflict.unit.test.ts üzerinden yerel inceleme yapıldı. Üretim durumu: yenilenen oluşturma, adlandırma ve taşıma sırası canlı ortamda doğrulanmayı bekliyor.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API klasör işlemleri",
    "REST API dosya akışları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "57e7793c2962170f754cfe3e2f1bd12ff301a8f51d988d728a62add1dbbe8b67"
}
---
dosya.dev klasör oluşturma, yeniden adlandırma ve taşıma için ayrı yollar sunar. Taşıma, son adı da aynı bölünmez işlemde uygulayabilir. Böylece arada hedefte ad çakışması oluşmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" alt="Dört panelde kaynak klasör oluşturulur. Yeniden adlandırılır. Tek bölünmez işlemde taşınıp adlandırılır. Aynı kimlik son üst klasörde doğrulanır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde kaynak klasör oluşturulur. Yeniden adlandırılır. Tek bölünmez işlemde taşınıp adlandırılır. Aynı kimlik son üst klasörde doğrulanır. <a class="workflow-map-full" href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İzinler ve adlandırma

REST etkin **Tam erişim** anahtar kullanın. Oluşturma `create_folders`, adlandırma ve taşıma `rename_folders` rol iznini gerektirir. Listeyle doğrulama `access_files` gerektirir. Çalışma alanı bağı desteklenir. API anahtarının kök klasörü REST üzerinde çalışmaz.

Oluşturma yolu birden fazla parçada toplam 500 karakter olabilir. Adlandırma ve taşıma adları tek parçadır. En fazla 100 karakter olabilir.

## Adımlar

1. `POST /api/folders` ile geçici kaynak oluşturun. Dönen son klasör kimliğini ve ilk `parent_id` değerini saklayın.
2. `{ "name":"Quarterly archive" }` ile `PUT /api/folders/:id/rename` üzerinden yeniden adlandırın. `{ "ok":true,"name":"Quarterly archive" }` döndüğünü doğrulayın.
3. Kaynak alt ağacı dışında, son adı henüz içermeyen görünür hedef klasör seçin.
4. `PUT /api/folders/:id/move` ve `{ "parent_id":"fld_destination","name":"Published archive" }` ile taşıyın. Çalışma alanı köküne taşımak için null kullanın.
5. Taşıma yanıtının eski kaynak adı yerine varsa aynı işlemde değişen son `name` değerini bildirdiğini doğrulayın.
6. Hedefin doğrudan alt klasörlerini listeleyin. Kimlik hedefte bir kez bulunmalı, eski üst klasörde artık bulunmamalıdır.

## Ele alınacak retler

Hedef kendisiyse `Cannot move a folder into itself`, kendi alt klasörüyse `Cannot move a folder into its own subfolder` döner. Hedef yoksa veya gizliyse dosya.dev `Destination folder not found` döndürür. Mevcut rolde işlem izni yoksa `You don't have permission to move folders` döndürür.

Değişiklik yapmayan taşıma `Folder is already here` üretir. Hedefte ad çakışması HTTP 409 ve `A folder with this name already exists in the target folder` döndürür. Kilitli yedek ağaçları adlandırma veya taşımayı reddeder. İstek sahibi açıkça kabul etmedikçe bu yanıtları otomatik başka ad seçimine çevirmeyin.

Taşıma ve adlandırmayı kaydetmek paylaşılan ağacı değiştirir. Etkilenen listeleri geçersiz kılar. Başka izinli işlemle geri çevrilebilir. İstemciler yeni yolu hemen görebilir.

## Beklenen sonuç

Aynı klasör kimliği korunur. Taşıma yanıtı son adı belirtir. Hedef listesi yeni üst klasör ilişkisini gösterir. Kaynakta yinelenen kayıt kalmaz.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="“REST API ile klasör oluşturup taşıyın” için başvuru: entegrasyona verilen erişimi gösteren dosya.dev API anahtarı izin seçicisi." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>“REST API ile klasör oluşturup taşıyın” için başvuru: entegrasyona verilen erişimi gösteren dosya.dev API anahtarı izin seçicisi. <a href="/screenshots/api-key-permission-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
- [API anahtarı izin kapsamları](/developers/api-key-scopes)
