---
{
  "articleId": "hc-api-trash-file",
  "locale": "tr",
  "revision": 1,
  "title": "API ile dosyayı çöp kutusuna taşıyın",
  "summary": "trash_only ile tekrarlandığında da dosyayı yalnız çöpe taşıyın. Silinmişler listesinde doğrulayın. Tüm sürümleri kalıcı silen ikinci yalın DELETE isteğinden kaçının.",
  "category": "developers",
  "articleSlug": "api-trash-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/files/delete-mode.ts, apps/api/src/pages/api/files/index.ts ve apps/api/src/lib/access/rest-scope.ts üzerinden yerel inceleme yapıldı. Üretim verisi silinmedi.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API dosya çöpe taşıma",
    "REST API veri değişikliği güvenliği",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "1ba14ae01cd0765e32799d982d1bdb1708684da9ba013e1bed867c77eafb6ecb"
}
---
Otomasyon geri alınabilir silme istiyorsa `DELETE /api/files/:id?trash_only=1` kullanın. Bu koruma tekrar gönderimi zararsız yapar. Yalın DELETE duruma bağlıdır: mevcut dosyayı çöpe taşır. Zaten çöpteki dosyayı kalıcı olarak siler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" alt="Dört panelde mevcut hedef okunur. Geri alınabilir silme gönderilir. Güvenli yanıt kabul edilir. Aynı kimlik silinmiş öğeler arasında bulunur." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema mevcut hedefi okumayı, geri alınabilir silme göndermeyi, güvenli yanıtı kabul etmeyi ve aynı kimliği silinmiş öğeler arasında bulmayı gösterir. <a class="workflow-map-full" href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Tam erişimli API anahtarı kullanın. Çalışma alanı rolü kendi dosyalarınız için `delete_own_files`, başkalarının dosyaları için `delete_any_file` gerektirir.
- Silmeden önce dosya kimliğini, adını, sürüm sayısını ve mevcut üst klasörü kaydedin.
- Silinmiş öğeler kalıcı silinene kadar depolama alanı kullanır. Kalıcı silme geri alınamaz.

## Adımlar

1. Hedef üstverisini okuyun. Kimliğin hedef çalışma alanına ait olduğunu doğrulayın. İş bunu açıkça ele almıyorsa zaten silinmiş dosyada durun.
2. Taşıyıcı anahtarla `DELETE /api/files/file_id?trash_only=1` gönderin. İsteğe `permanent=1` eklemeyin. İki bayrak birleştirilmemelidir.
3. İlk çöpe taşıma için `{ "ok": true, "permanent": false }` kabul edin. Tekrarlanan güvenli istek `{ "ok": true, "already_trashed": true }` döndürebilir.
4. `GET /api/files?deleted=1` sorgulayıp aynı kimliği bulun. Filtre ve sayfalama da öğeyi gizleyebilir. Yalnız normal listede olmaması yeterli kanıt değildir.
5. Çöpe taşıma yanıtını iş kaydıyla saklayın. Genel tekrar denemesi olarak ikinci yalın DELETE göndermeyin. Sunucu çöpte olmasını kalıcı silme izni sayar.
6. Kalıcı kaldırma açıkça onaylandıysa `DELETE /api/files/file_id?permanent=1` gönderin. Silinmişler listesinden kaybolduğunu doğrulayın. İşlemi ve tüm sürümleri geri alınamaz kabul edin.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="API ile dosyayı çöp kutusuna taşımak için API ve SDK başlangıç noktalarını sunan dosya.dev geliştirici genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Geliştirici genel bakışı “API ile dosyayı çöp kutusuna taşıyın” rehberinin API ve SDK başlangıç noktalarını sunar. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Güvenli istek mevcut dosyayı silinmiş öğeler arasına taşır. Tekrarlanırsa kalıcı silmek yerine `already_trashed` bildirir. Depolama kullanımı yalnız ayrıca istenen kalıcı silmeden sonra düşer.

## Sorun giderme

**Dosya silinmişler listesinde yok.** Tekrar denemeden sayfalamayı, çalışma alanını ve yanıt durumunu kontrol edin.

**İstek 403 döndürüyor.** Anahtarın tam kapsamını, dosya sahipliği iznini ve kilit kurallarını doğrulayın.

**Yalın DELETE yanıtı kayboldu.** Yeni çağrıdan önce normal ve silinmişler listelerini inceleyin. Zaten çöpte olabilecek öğede yalın isteği asla tekrarlamayın.

## İlgili rehberler

- [Klasör işlemlerini kullanma](/developers/api-folder-operations)
- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
