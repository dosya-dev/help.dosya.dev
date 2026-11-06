---
{
  "articleId": "hc-api-complete-upload-session",
  "locale": "tr",
  "revision": 1,
  "title": "API yüklemesini tamamlayıp doğrulayın",
  "summary": "Tüm parçaları yükleyip oturumu bir kez tamamlayın. Kayıp yanıtı durumdan alın. Dönen dosya kaydını güvenle doğrulayın.",
  "category": "developers",
  "articleSlug": "api-complete-upload-session",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts, apps/api/src/lib/upload/stale-multiparts.ts ve apps/api/src/pages/api/billing/cron.ts üzerinden yerel inceleme yapıldı. Üretim durumu: yenilenen tamamlama akışı canlı ortamda henüz yeniden kontrol edilmedi.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API yükleme oturumu tamamlama",
    "REST API yükleme oturumları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "5d2c18d1e0ec1d6cd4a7b2f4bfd9d54f4696d0c8cab27bc4484864716ccc500e"
}
---
Çok parçalı tamamlama yüklenen parçaları dosya kaydına dönüştürür. Yalnız oturum oluşturma null olmayan `resumable` nesnesi döndürdüyse uygulanır. Küçük tek PUT yüklemesi kendi yükleme URL adresinde tamamlanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" alt="Dört panelde yüklenen parça numaraları kontrol edilir. Çok parçalı tamamlama gönderilir. Kayıp yanıt durumdan alınır. Dönen dosya kimliği ve bayt sayısı doğrulanır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde yüklenen parça numaraları kontrol edilir. Çok parçalı tamamlama gönderilir. Kayıp yanıt durumdan alınır. Dönen dosya kimliği ve bayt sayısı doğrulanır. <a class="workflow-map-full" href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Tamamlamadan önce

Parçaları `PUT /api/upload/:sessionId/part/:partNumber` adresine yükleyin. Numaralar 1 ile başlar, `total_parts` değerini aşamaz. Sonuncu dışındaki her gövde, dönen `part_size` ile tam aynı boyutta olsun. Son gövde boş olamaz, daha kısa olabilir. Güncel parça boyutu 10 MiB olur. Hiçbir gövde bunu aşamaz. Kabul edilmiş parça numarası tekrarlanırsa baytlar yeniden gönderilmez. Saklanan ETag ile `already_uploaded:true` döner.

`GET /api/upload/:sessionId/status`; `status`, `size_bytes`, `part_size`, `total_parts`, `bytes_uploaded`, sayısal `uploaded_parts` dizisi ve `has_multipart` bildirir. `file_id`, tamamlama başarılı olana kadar null kalır.

## Adımlar

1. Oturum durumunu alıp `uploaded_parts` dizisini 1 ile `total_parts` arasındaki tüm sayılarla karşılaştırın.
2. Yalnız eksik parçaları yeniden gönderin. Sonuncu dışındaki `part_size` boyutunu tam koruyun. `already_uploaded:true` değerini önceki denemenin başarısı sayın.
3. Gereken tüm parçalar mevcutsa JSON gövdesi olmadan `POST /api/upload/:sessionId/complete` çağırın.
4. HTTP 201 yanıtındaki `file.id`, gerçek `size_bytes`, `version`, `etag`, ad, uzantı, MIME türü, bölge ve oluşturma zamanını kaydedin.
5. Tamamlama yanıtı kaybolursa tekrar denemeden durum uç noktasını isteyin. `status:"complete"` ve null olmayan `file_id` sonucu geri verir.
6. Okuma izinli anahtarla `GET /api/files/:fileId` alın veya sonucu dosya.dev üzerinde doğrulayın. Hedefi, dosya adını ve gerçek bayt sayısını karşılaştırın.

## Tamamlama yanıtları

Başarılı çok parçalı tamamlama `content_hash:null` ve `hash_verified:false` döndürür. Bu Boolean, birleştirilen parçaların istemci özetiyle karşılaştırılmadığı anlamına gelir. Sağlama toplamı uyuşmazlığı olduğunu göstermez.

dosya.dev bilinmeyen oturumu `Upload session not found` ile reddeder. Depolamada çok parçalı yükleme yoksa `No multipart upload in progress - upload at least one part first`, küme eksikse `Only X of Y parts uploaded. Upload remaining parts before completing.` döndürür. Tekrarlı tamamlama 409 `Upload session is already complete` döndürür. Güncelliğini yitirmiş tamamlama talebi `Upload session is no longer active - start the upload again` yanıtını alabilir.

Bekleyen, yüklenmekte olan veya başarısız çok parçalı oturum 24 saat etkinlik olmazsa eski oturum temizliğine uygun olur. Bu kesin tarama saati değildir. Sonraki yükleme başlatma temizliği planlayabilir. Saatlik faturalandırma işi D1 tabanlı çalışma alanlarında sınırlı tarama yapar. Durable Object tabanlı oturumlar sonraki üye etkinliğine bağlıdır. Son güvence olarak depolama yaşam döngüsü başlangıçtan yedi gün sonra bitmemiş çok parçalı durumu iptal eder.

D1 tabanlı çalışma alanlarında faturalandırma işi tamamlanan ve başarısız oturum satırlarını yedi gün sonra kaldırır. Kayıp tamamlama yanıtını durumdan alma bu saklama süresiyle sınırlıdır. Belirtilen temizleme yolu Durable Object tabanlı oturumlarda aynı saklama süresini kanıtlamaz. Durum yolu çözümleniyorken kayıp yanıtı hızla alın. Temizlik yollarında bekleyen satırlar için ayrı 600 saniyelik eskime sınırı vardır. Yenilenmeyen anahtar aktarım kontenjanı 15 dakika sonra kendiliğinden serbest kalır. Tamamlama kontenjanı bırakır. Son depolama ve veritabanı yazma işlemi yükleme oturumundan geri alınamaz. Sonraki kaldırma normal dosyayı çöpe taşıma ve kalıcı silme akışını kullanır.

Aynı adlı mevcut dosyaya yeni sürüm eklenebilir. Ayrı dosya gerekiyorsa benzersiz hedef adı kullanın.

## Beklenen sonuç

Bir HTTP 201 yanıtı tamamlanan dosyayı tanımlar. Yüklenen parçalardan sayılan baytları bildirir. Sonraki durum isteği `status:"complete"` ve aynı dosya kimliğini döndürür.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="API yüklemesi tamamlama başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“API yüklemesini tamamlayıp doğrulayın” için başvuru: Get API Key ve View SDKs bağlantılarını gösteren dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [API ile yükleme](/developers/api-upload-file)
- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
