---
{
  "articleId": "hc-api-rename-file",
  "locale": "tr",
  "revision": 1,
  "title": "REST API ile dosyayı yeniden adlandırın",
  "summary": "Dosyayı kimliğiyle yeniden adlandırıp adı tam olarak doğrulayın. Üst klasörü ve kimliği koruyun. Kilit, izin ve aynı klasörde ad çakışmasını güvenle çözün.",
  "category": "developers",
  "articleSlug": "api-rename-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/pages/api/files/[id]/rename.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/repo/resolve.ts, apps/api/src/lib/db.ts, apps/api/src/middleware.ts ve apps/api/src/lib/validation-policy.generated.ts üzerinden yerel inceleme yapıldı. Üretim ortamı değiştirilmedi.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API dosya yeniden adlandırma",
    "REST API veri değişikliği güvenliği",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "a609c8410611a80923f184e347d030da5f943f3887ebc056eb87b335639dc2da"
}
---
`PUT /api/files/:id/rename`, dosya kimliği, üst klasör ve sürüm geçmişini koruyarak saklanan adı değiştirir. Uzantı `name` değerinin parçasıdır. Değişmesi istemcilerin dosyayı sınıflandırma veya önizleme biçimini değiştirebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" alt="Dört panelde mevcut dosya okunur. Doğrulanmış ad gövdesi hazırlanır. Yeniden adlandırma yanıtı yorumlanır. Aynı kimlik ve üst klasör yeniden okunur." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema mevcut dosyayı okumayı, doğrulanmış ad gövdesi hazırlamayı, yeniden adlandırma yanıtını yorumlamayı, aynı kimlik ve üst klasörü yeniden okumayı gösterir. <a class="workflow-map-full" href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Tam erişimli API anahtarı ve `rename_files` içeren çalışma alanı rolü kullanın.
- Kimliğini, üst klasörünü, kilit durumunu ve adını öğrenmek için mevcut dosyayı okuyun.
- Baştaki ve sondaki boşluklar çıkarılınca 1–255 karakter kalan ad seçin. `/`, `\` veya C0 denetim karakteri içeremez. Yalnız `.` veya `..` olamaz.

## Adımlar

1. `GET /api/files/file_id` alın. Üst klasör kimliğini saklayın. Uzantı önemliyse yeni ada istediğiniz uzantıyı açıkça ekleyin.
2. Tam JSON gövdesini hazırlayın. Örnek: `{"name":"Q4 forecast.pdf"}`. Tırnak ve açılı ayraç kabul edilir. İstemci yine JSON kaçışlarını doğru yapmalıdır.
3. Taşıyıcı yetkilendirmesi ve `Content-Type: application/json` ile `PUT /api/files/file_id/rename` gönderin. Çağrıyı ilgisiz toplu işlerden ayrı tutun.
4. HTTP 200 ve `{ "ok": true, "name": "Q4 forecast.pdf" }` doğrulayın. 400 geçersiz girdidir. 403 kapsam, rol veya kilit reddidir. 404 erişilemezlik, 409 kardeş öğeyle ad çakışmasıdır.
5. Aynı dosya kimliğini yeniden okuyun. `name` değişirken üst klasör kimliğinin değişmediğini doğrulayın. Dönen `X-D1-Bookmark` değerini D1 kontrollerinde iletin. Çalışma alanı nesnesi içeriği için sıralama garantisi saymayın.
6. Uzantı değiştiyse dosyayı açın veya indirin. Bu kontrol, baytlar bozulmasa da uzantıyı yanlışlıkla değiştiren otomasyonu yakalar.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="REST API ile dosya yeniden adlandırma için API ve SDK girişlerini sunan dosya.dev geliştirici genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Geliştirici genel bakışı “REST API ile dosyayı yeniden adlandırın” rehberinin API ve SDK başlangıç noktalarını sunar. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Başarı yanıtı normalleştirilmiş adı döndürür. Yeni üstveri okumasında aynı dosya kimliği ve üst klasör yeni adla görünür. Sürümler o kimliğe bağlı kalır.

## Sorun giderme

**Sunucu 400 döndürüyor.** Baş ve son boşlukları çıkarın. Uzunluk, eğik/ters eğik çizgi, denetim karakteri, `.` ve `..` kurallarına bakın.

**Sunucu 409 döndürüyor.** Kardeş öğe bu adı kullanıyor. Yeni istekten önce başka ad seçin veya kardeş öğeyle çakışmayı çözün.

**Sunucu 403 döndürüyor.** Anahtarın tam kapsamını, `rename_files` iznini ve dosyanın istek sahibine karşı kilitli olmadığını doğrulayın.

## İlgili rehberler

- [Klasör işlemlerini kullanma](/developers/api-folder-operations)
- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
