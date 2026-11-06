---
{
  "articleId": "hc-api-create-folder-verify-parent",
  "locale": "tr",
  "revision": 1,
  "title": "API ile klasör oluşturup üst klasörünü doğrulayın",
  "summary": "REST API ile klasör oluşturun. Yeniden kullanılan yol parçalarını doğru yorumlayın. Dönen alt klasörün hedef üst klasörde olduğunu doğrulayın.",
  "category": "developers",
  "articleSlug": "api-create-folder-verify-parent",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/folders/children.ts, apps/api/src/lib/listing/folder-children-core.ts ve apps/api/src/pages/api/folders/index.create-gated.unit.test.ts üzerinden yerel inceleme yapıldı. Üretim durumu: yenilenen üst klasör doğrulama akışı canlı ortamda henüz kontrol edilmedi.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API klasör oluşturma üst klasör doğrulama",
    "REST API veri değişikliği güvenliği",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebf9363cdb9bcaa1678d0fef6fcaee6f529478530841433f04c82f9c2b890b32"
}
---
Klasör oluşturma tek ad veya iç içe yol kabul eder. Yanıt, artık mevcut olan en son klasörü bu isteğin gerçekten eklediği yol parçalarından ayırır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" alt="Dört panelde üst klasör kimliği seçilir. Benzersiz klasör adı gönderilir. 201 yanıtındaki son klasör ve created_count okunur. Kimlik doğrudan alt klasör yanıtıyla eşleştirilir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde üst klasör kimliği seçilir. Benzersiz klasör adı gönderilir. 201 yanıtındaki son klasör ve created_count okunur. Kimlik doğrudan alt klasör yanıtıyla eşleştirilir. <a class="workflow-map-full" href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Erişim gereksinimleri

Aynı anahtarla oluşturup ardından okumak için **REST API** izinli **Tam erişim** anahtar kullanın. **Yalnızca yükleme** oluşturma yolunu çağırabilir. Doğrulama GET isteğini yapamaz. Anahtar hedef çalışma alanıyla sınırlanabilir. Kök klasör eklemek REST kullanımını engeller.

Üye rolü değişiklik için `create_folders`, alt klasör listeleme için `access_files` gerektirir.

## Adımlar

1. Görünür üst klasör seçip `fld_…` kimliğini kopyalayın. Çalışma alanı kökünde oluşturacaksanız `parent_id` göndermemeyi planlayın.
2. En fazla 100 karakterlik, benzersiz ve tek parçalı deneme adı seçin. Böylece beklenen `created_count` açık olur.
3. `{ "workspace_id":"wks_…", "parent_id":"fld_…", "name":"API verification" }` gövdesiyle `POST /api/folders` gönderin.
4. HTTP 201 doğrulayın. Yanıttaki `folder.id`, `folder.parent_id`, `created_count` ve `created_folders` dizisini kaydedin.
5. `GET /api/folders/children?workspace_id=wks_…&parent_id=fld_…` çağırın. Yalnız seçilen üst klasör çalışma alanı köküyse `parent_id` göndermeyin.
6. Kimliği `folder.id` ile eşleşen yalnız bir klasör bulun. Deneme klasörünü tutmadan veya çöpe taşımadan önce adını ve üst klasörünü karşılaştırın.

## Yol davranışı

Oluşturma yolu hem `/` hem `\` ile bölünür. Böylece `Reports/2026/October` tek istekte birkaç düzey oluşturabilir. Tam yol en fazla 500, her parça 100 karakterdir. Mevcut parçalar yeniden kullanılır. Başarılı tekrar `created_count:0` döndürebilir. Karışık yolda oluşturulan klasör sayısı parça sayısından az olabilir.

201 gövdesi en son klasörü `folder:{id,name,parent_id,workspace_id}` olarak içerir. `created_folders` yalnız o isteğin eklediği satırları içerir. Oluşturma çalışma alanı ağacını hemen değiştirir. Denemeyi sonra kaldırmak ayrı veri değişikliğidir.

## Beklenen sonuç

Oluşturma yanıtındaki son klasör kimliği, istenen üst klasörün doğrudan altında görünür. Benzersiz tek parçalı deneme `created_count:1` ve `created_folders` içinde bir kayıt döndürür.

## Sorun giderme

`workspace_id is required` veya `Folder name is required`, gövdenin eksik olduğunu belirtir. Üyelik ve rol hataları `Not a member of this workspace` veya `You don't have permission to create folders` döndürür. Eksik veya kilitli hedef `Parent folder not found` ya da yapılandırılmış `folder_locked` döndürür. Yarış durumu 409 `A folder named "<part>" already exists here` üretebilir. Yeniden denemeye karar vermeden üst klasörü listeleyin.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="API klasör oluşturma ve üst klasör doğrulama başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“API ile klasör oluşturup üst klasörünü doğrulayın” için başvuru: Get API Key ve View SDKs bağlantılarını gösteren dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [Klasör işlemlerini kullanma](/developers/api-folder-operations)
- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
