---
{
  "articleId": "hc-api-errors-pagination",
  "locale": "tr",
  "revision": 1,
  "title": "REST API hataları ve sayfalamayı yönetin",
  "summary": "Numaralı sayfaları dosya atlamadan işleyin. dosya.dev API hatalarını durum ve gövdeyle sınıflandırın. Yalnız tekrarı güvenli işlemleri yeniden deneyin.",
  "category": "developers",
  "articleSlug": "api-errors-pagination",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/middleware.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/paging.ts ve src/pages/developer/api.astro üzerinden yerel inceleme yapıldı. Üretim durumu: yenilenen hata ve sayfalama akışı canlı yanıtlarla henüz karşılaştırılmadı.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API hataları sayfalama",
    "REST API dosya akışları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "1fb18880cb47b46482b7657bc5d8b4260b6a916e90af7443f899ea4d2edab84b"
}
---
Güvenilir istemci sayfalama durumunu, kimlik doğrulama hatasını, izin reddini, çakışmayı ve geçici sınırları ayrı sonuçlar sayar. dosya.dev dosya listesinde devam belirteci kullanmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" alt="Dört panelde 1. sayfa istenir. total_pages izlenir. Hata üstbilgileriyle sınıflandırılır. Güvenli yeniden denemelerden sonra benzersiz dosya kimlikleri karşılaştırılır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde 1. sayfa istenir. total_pages izlenir. Hata üstbilgileriyle sınıflandırılır. Güvenli yeniden denemelerden sonra benzersiz dosya kimlikleri karşılaştırılır. <a class="workflow-map-full" href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Yanıt modeli

Başarılı JSON normalde `ok:true` içerir. Hatalar genelde `{ "ok":false, "error":"…" }` kullanır. `folder_locked` gibi yapılandırılmış hatalar alan ekleyebilir. HTTP durumu ve tam hata gövdesini hassas bilgileri çıkarılmış günlüklerde saklayın.

`GET /api/files`, `page` ve `per_page` kullanır. Yanıtın `pagination` nesnesi `page`, `per_page`, `total_files` ve `total_pages` verir.

## Adımlar

1. Sabit çalışma alanı, klasör, filtre, sıralama ve `per_page` ile 1. sayfayı isteyin. İş boyunca bu sorgu değerlerini değiştirmeyin.
2. Her dosyayı `id` ile işleyin. Mevcut sayısal sayfayı kaydedip aynı yanıttan `pagination.total_pages` okuyun.
3. İşlenen sayfa `total_pages` olana kadar `page` artırın. İmleç, devam veya `next_page` alanı aramayın.
4. Başarısız yanıtta taşıyıcı anahtarı saklamadan durum, `error`, `Retry-After` ve istek sıklığı üstbilgilerini kaydedin.
5. 429 ve yeniden denenebilir 503 yanıtlarını `Retry-After` sonrasında deneyin. GET, HEAD veya belgelenmiş parça tekrarını yapın. Veri değişikliğini tekrarlamadan durumu inceleyin.
6. Sonunda işlenen dosya kimliklerini karşılaştırın. Çözülemeyen hatalar görünür kalsın. Tüm sayfayı tamamlanmış saymayın.

## Durum ve zamanlama kuralları

401 `Invalid or expired API key`, erişim bilgisi veya geçerlilik süresini araştırmayı gerektirir. Geçici doğrulama araması ise 503 `Service temporarily unavailable` ve `Retry-After: 5` döndürür. 403 kapsam, protokol, çalışma alanı bağı, rol, kilit veya başka erişim kuralından gelebilir. 404 gizli veya sınırlı kaynağı bilerek gizleyebilir. 409 durum çakışmasıdır. 429 gövdesi `Too many requests` der.

Çoğu API yanıtı `X-RateLimit-Limit`, `X-RateLimit-Remaining` ve `X-RateLimit-Reset` sunar. Kimlik doğrulamalı dosya listesi sorgulamaları kişi başına dakikada 600 isteklik dilimdedir. Ayrıca IP başına 60 saniyede 600 istek denetiminden geçer. Genel REST ve yükleme başlatma kişi başına dakikada 300 kullanır. Daha düşük plan veya anahtar sınırı önce devreye girebilir.

Dosya sayfalaması başlangıç konumuna dayalıdır. Tarama sırasındaki ekleme/silme sonraki sayfaları kaydırabilir. Tutarlı dışa aktarma için eşzamanlı değişiklikleri durdurun. Mümkün değilse dosya kimliğiyle yinelenmeleri kaldırın.

## Beklenen sonuç

İş boyunca her sayısal sayfa en fazla bir kez ele alınır. Her dosya kimliği karşılaştırılır. Yeniden denenebilir yanıtlarda sunucunun istediği süre beklenir. Kalıcı retlerin nedeni çözüm için korunur.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="“REST API hataları ve sayfalamayı yönetin” için başvuru: entegrasyona verilen erişimi gösteren dosya.dev API anahtarı izin seçicisi." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>“REST API hataları ve sayfalamayı yönetin” için başvuru: entegrasyona verilen erişimi gösteren dosya.dev API anahtarı izin seçicisi. <a href="/screenshots/api-key-permission-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
- [API anahtarı izin kapsamları](/developers/api-key-scopes)
