---
{
  "articleId": "hc-api-create-upload-session",
  "locale": "tr",
  "revision": 1,
  "title": "REST API yükleme oturumu oluşturun",
  "summary": "Doğru hedef, boyut, kapsam ve çok parçalı ayarlarla REST API yüklemesi başlatın. Bayt göndermeden önce dönen oturumu inceleyin.",
  "category": "developers",
  "articleSlug": "api-create-upload-session",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/upload-page-gate.unit.test.ts ve src/pages/developer/api.astro üzerinden yerel inceleme yapıldı. Üretim durumu: yeni oturum talimatları canlı ortamda doğrulanmayı bekliyor.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API yükleme oturumu oluşturma",
    "REST API yükleme oturumları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "662e0cbf577067cdc7342d42f72b5aef84fe68a81b7205fd9005e8666a93e3c7"
}
---
Yükleme oturumunu yalnız hedef ve erişim bilgisi sınırları belli olduktan sonra oluşturun. REST temel adresi `https://api.dosya.dev/api` olur. İstekler `Authorization: Bearer dos_…` ile kimlik doğrular.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" alt="Dört panelde çalışma alanı ve klasör seçilir. Yükleme başlatma alanları gönderilir. 201 oturumu kontrol edilir. Tek PUT veya 10 MiB çok parçalı aktarıma geçilir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde çalışma alanı ve klasör seçilir. Yükleme başlatma alanları gönderilir. 201 oturumu kontrol edilir. Tek PUT veya 10 MiB çok parçalı aktarıma geçilir. <a class="workflow-map-full" href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Gereksinimler

**REST API** izni olan **Yalnızca yükleme** veya **Tam erişim** anahtar kullanın. Çalışma alanı bağı REST ile uyumludur. Kök klasör kısıtlaması uyumlu değildir. Klasöre bağlı anahtarlar yükleme yolu çalışmadan reddedilir.

Normal REST yüklemesi mevcut çalışma alanı rolünde hem `upload_files` hem `access_upload` gerektirir. Yalnız SFTP ağ geçidi yükleme sayfası denetimini atlar. Ayrı `access_sftp` izni o protokolü yönetir. REST rol denetimlerinden biri geçmezse dosya.dev `You don't have upload permission in this workspace` veya `You don't have access to the upload page` döndürebilir.

## Adımlar

1. Hedef çalışma alanını seçin. Dosya klasör altında olacaksa o klasörün `fld_…` kimliğini kaydedin.
2. `workspace_id`, `file_name` ve bayt cinsinden `file_size` içeren JSON ile `POST /api/upload/init` gönderin. `folder_id` yalnız kök dışı hedef için eklenir.
3. Biliyorsanız `mime_type` ekleyin. Varsayılanı `application/octet-stream` olur. `file_id` ve `expected_version` bilinçli sürüm değiştirme içindir. `force_multipart` Boolean olmalıdır.
4. 201 yanıtında aynı çalışma alanını, temizlenmiş dosya adını, bildirilen boyutu, MIME türünü, uzantıyı, bölgeyi ve yeni `session_id` değerini kontrol edin.
5. `resumable` okuyun. `null` ise `upload_url` adresine tek PUT gönderin. Nesneyse `part_upload_url`, `complete_url` ve `status_url` değerlerini kullanın.
6. Oturum ayrıntılarını yerel aktarım durumuyla saklayın. Yalnız dönen hedef ve aktarım biçimi beklenen yüklemeyle eşleşince bayt göndermeye başlayın.

## İstek kuralları ve sınırlar

Dosya adı doğrulamadan önce temizlenir. En fazla 255 karakter olabilir. Doğru sayısal `file_size` verin. Eksikse sıfır sayılır. Negatif değer reddedilir. Varsa `expected_version` negatif olmayan tam sayı olmalıdır. `force_multipart:true` sıfır bayttan büyük dosya gerektirir.

50 MiB üzerindeki dosyalar otomatik olarak çok parçalı yüklenir. Daha küçük dosya `force_multipart:true` ile bu yolu seçebilir. Çok parçalı oturumlar 10 MiB parçalar kullanıp `total_parts` bildirir. Daha küçük normal oturumlar `resumable:null` döndürür.

Başlatma; depolama kotası, anahtarın en büyük dosya boyutu, çalışma alanı uzantı ve boyut kuralları, üye depolaması, hedef klasör, kilitler ve eşzamanlılığı da denetler. Bu uç noktada ayrı `Idempotency-Key` üstbilgisi yoktur.

## Beklenen sonuç

API, HTTP 201 ile `ok:true`, benzersiz `session_id`, `upload_url`, normalleştirilmiş dosya bilgileri ve çok parçalı talimat nesnesi veya `resumable:null` döndürür. Yalnız oturumun varlığı dosyanın tamamlandığı anlamına gelmez.

## Sorun giderme

`workspace_id is required`, `file_name is required` ve `file_size must not be negative` bozuk girdiyi belirtir. `force_multipart must be a boolean` ve `force_multipart requires a file_size greater than 0` çok parçalı ayar hatalarını açıklar. Kök klasör belirten 403, anahtarın REST ile uyumsuz bu kısıtlama olmadan yeniden oluşturulmasını gerektirir.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="REST API yükleme oturumu oluşturma başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“REST API yükleme oturumu oluşturun” için başvuru: Get API Key ve View SDKs bağlantılarını gösteren dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [API ile yükleme](/developers/api-upload-file)
- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
