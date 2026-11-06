---
{
  "articleId": "hc-api-get-file-metadata",
  "locale": "tr",
  "revision": 1,
  "title": "API kimliğiyle dosya üstverisini alın",
  "summary": "Kimlikle tek dosya kaydını alın. Dönen her üstveri alanını ve null değerini yorumlayın. Eksik, gizli, kilitli ve reddedilen yanıtları ayırt edin.",
  "category": "developers",
  "articleSlug": "api-get-file-metadata",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/repo/types.ts, apps/api/src/pages/api/files/[id]/index.content-hash.unit.test.ts ve apps/api/src/pages/api/files/[id]/index.folder-lock.unit.test.ts üzerinden yerel inceleme yapıldı. Üretim durumu: güncellenen alan listesi canlı yanıta karşı henüz yeniden doğrulanmadı.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "API dosya üstverisi alma",
    "REST API okuma akışları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "32b5ec8a47882ca7033034815847aeef766bf5b6a097d87faa2dd905894358ae"
}
---
Tek dosya uç noktası kimlik, depolama, konum, sürüm, görünürlük ve ortak çalışma sayılarını tek kayıtta döndürür. Null alanlar geçerli veridir. Mutlaka arama hatası demek değildir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" alt="Dört panelde güvenilir dosya kimliği alınır. Üstveri uç noktası çağrılır. Kimlik ve bayt alanları eşleştirilir. Null, kilitli, gizli veya reddedilen sonuçlar ele alınır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde güvenilir dosya kimliği alınır. Üstveri uç noktası çağrılır. Kimlik ve bayt alanları eşleştirilir. Null, kilitli, gizli veya reddedilen sonuçlar ele alınır. <a class="workflow-map-full" href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Erişim gereksinimleri

**REST API** izni olan **Salt okunur** veya **Tam erişim** anahtarla `GET https://api.dosya.dev/api/files/:id` çağırın. Anahtar çalışma alanıyla sınırlanabilir. Kök klasör seçmek REST erişimini engeller. Mevcut üye rolünde `access_files` bulunmalıdır.

## Adımlar

1. Güvenilir liste, yükleme yanıtı veya web kancasından bilinen `file_…` kimliğini alın. Beklenen çalışma alanını yanında tutun.
2. Taşıyıcı üstbilgisiyle `GET /api/files/:id` gönderin. Arayüze göre biçimlenmiş değeri izlemek yerine JSON yanıtı doğrulayın.
3. `file.id`, `workspace_id`, `folder_id` ve `name` alanlarını entegrasyonun seçtiği kayıtla eşleştirin.
4. `size_bytes`, `mime_type`, `extension`, `region`, `current_version`, `etag` ve `content_hash` değerlerini doğrulanan işlemle karşılaştırın.
5. `created_at` ve `updated_at` değerlerini Unix saniyesi olarak yorumlayın. `uploader_name` veya `content_hash` gibi alanlarda null değerine izin verin.
6. Uygulamaya gereken üstveriyi kaydedin. Görünürlük veya kimlik ayrıntılarını herkese açık günlüklere koymayın. 403/404 yanıtlarını tam gövdesine göre ele alın.

## Dönen dosya alanları

Başarılı gövde `{ok:true,file:{…}}` biçimindedir. Dosya nesnesi `id`, `name`, `size_bytes`, `mime_type`, `extension`, `region`, `uploaded_by`, `uploader_name`, `created_at`, `updated_at`, `deleted_at`, `lock_mode`, `is_hidden`, `hidden_mode`, `current_version`, `workspace_id`, `folder_id`, `content_hash`, `etag`, `share_count` ve `comment_count` içerir.

Doğrulanmış veya gerektiğinde hesaplanan özeti henüz bulunmayan dosyada `content_hash:null` beklenir. Yükleyen kişi kaydı yoksa `uploader_name` null olabilir. `uploaded_by` yine mevcut kalır.

## Beklenen sonuç

HTTP 200, beklenen aynı dosya kimliğini ve çalışma alanını döndürür. Bayt boyutu ve sürüm üstverisi bütünlük veya senkronizasyon kararı vermeye uygundur.

## Sorun giderme

`Missing file ID`, 400 yol girdisi hatasıdır. `File not found` yokluğu veya gizliliği koruyan gizleme/sınırlama kararını belirtebilir. 403 üyelik, dosya sayfası izni, üye klasör sınırı, tam klasör kilidi, anahtar kapsamı, protokol veya çalışma alanı bağını belirtebilir. Ayrı koşulları genel yeniden deneme döngüsüne çevirmeyin.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="API kimliğiyle dosya üstverisi alma başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“API kimliğiyle dosya üstverisini alın” için başvuru: Get API Key ve View SDKs bağlantılarını gösteren dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [API ile dosya listeleme](/developers/api-list-files)
- [API hatalarını yönetme](/developers/api-errors-pagination)
