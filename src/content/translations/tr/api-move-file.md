---
{
  "articleId": "hc-api-move-file",
  "locale": "tr",
  "revision": 1,
  "title": "REST API ile dosyayı güvenle taşıyın",
  "summary": "REST API ile dosyayı tek işlemde taşıyın. Kapsam, kilit ve ad çakışmasını çözün. Yola özel okumayla sabit kimliği ve üst klasörü doğrulayın.",
  "category": "developers",
  "articleSlug": "api-move-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/files/index.ts, apps/api/src/lib/repo/resolve.ts, apps/api/src/lib/db.ts ve apps/api/src/middleware.ts üzerinden yerel inceleme yapıldı. Üretim ortamı değiştirilmedi veya denenmedi.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API dosya taşıma",
    "REST API veri değişikliği güvenliği",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "1d8ce1789748e20f356d4711bd1da0c897ba89f2bf61225ae28b8aabdc882882"
}
---
`PUT /api/files/:id/move`, kimliği veya sürümleri değiştirmeden dosyanın üst klasörünü değiştirir. `folder_id` için hedef klasör kimliğini, çalışma alanı kökü için `null` gönderin. Yalnız aynı bölünmez istekte ad da değişecekse `name` ekleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-move-file-help-workflow-2026-10-14.webp" alt="Dört panelde dosya ve hedef kimlikleri kaydedilir. Taşıma gövdesi hazırlanır. 200 veya ret yorumlanır. Dönen üst klasör doğrulanır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema dosya ve hedef kimliklerini kaydetmeyi, taşıma gövdesi hazırlamayı, 200 veya reddi yorumlamayı ve aynı dosya kimliğini dönen üst klasörde doğrulamayı gösterir. <a class="workflow-map-full" href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Tam erişimli REST API anahtarı kullanın. Salt okunur ve yalnızca yükleme anahtarları dosya taşıyamaz.
- Çalışma alanı rolünde `upload_files` olmalıdır. `name` de içeren istek `rename_files` gerektirir.
- Dosya kimliğini, mevcut klasörü ve hedef klasörü kaydedin. Otomasyonu geçici dosyayla sınayın.
- Hedef aynı çalışma alanında olmalı, istek sahibine görünmelidir.

## Adımlar

1. Önce dosyayı ve hedefi okuyun. Değişiklikten önce dosya kimliğini, mevcut üst klasörü ve tam hedef kimliğini kaydedin.
2. Hedef JSON gövdesini hazırlayın: `{"folder_id":"folder_destination"}`. Kök için `{"folder_id":null}` kullanın. Birlikte taşıma ve ad değiştirme için `"name":"renamed.pdf"` ekleyin.
3. `Authorization: Bearer $DOSYA_API_KEY` ve `Content-Type: application/json` ile `PUT /api/files/file_id/move` gönderin. Yanıt kaybolursa körlemesine tekrarlamayın.
4. HTTP 200 doğrulayıp `{ "ok": true, "name": "…" }` okuyun. 400 dosyanın zaten o klasörde olduğunu belirtebilir. 403 izin veya kilit reddidir. 404 erişilemeyen kaynağı gizler. 409 aynı klasörde ad çakışmasıdır.
5. `GET /api/files/file_id` gönderin. Aynı kimliğin hedef `folder_id` ve varsa yeni adı bildirdiğini doğrulayın. Döndüyse `X-D1-Bookmark` iletin. Yalnız D1 okumalarını sıralar. Dosya içerik üstverisi çalışma alanı deposundan gelebilir.
6. Sonraki iş klasör üyeliğine bağlıysa eski ve hedef üst klasörü listeleyin. Yalnız kimlik eskisinde yoksa ve hedefte varsa devam edin.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="REST API ile dosyayı güvenle taşımak için API ve SDK başlangıç noktalarını sunan dosya.dev geliştirici genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Geliştirici genel bakışı “REST API ile dosyayı güvenle taşıyın” rehberinin API ve SDK başlangıç noktalarını sunar. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

API, 200 ve `ok: true` döndürür. Yola özel üstveri okuması ilk dosya kimliğini seçilen üst klasörde gösterir. Birlikte ad değiştiyse verilen ad doğrulanmış sonuçta görünür.

## Sorun giderme

**İstek 409 döndürüyor.** Farklı `name` seçin veya tekrar denemeden hedefteki mevcut öğeyle çakışmayı çözün.

**İstek 403 döndürüyor.** `upload_files` kontrol edin. Ad da değişiyorsa `rename_files` ekleyin. Kilit durumunu inceleyin. API anahtarı kapsamını değiştirmek çalışma alanı rolünü veya kilidi atlatmaz.

**Yanıt kayboldu.** Yeni değişiklik göndermeden dosyayı okuyun. Taşıma yolunda tekrarlı istek anahtarı yoktur. Doğrulanmış hedef ilk isteğin kaydedildiğini gösterir.

## İlgili rehberler

- [Klasör işlemlerini kullanma](/developers/api-folder-operations)
- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
