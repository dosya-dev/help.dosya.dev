---
{
  "articleId": "hc-api-upload-idempotency",
  "locale": "tr",
  "revision": 1,
  "title": "API yüklemelerinde tekrarlı istek anahtarı kullanın",
  "summary": "Tek istekle yüklemeyi UUID-v4 tekrarlı istek anahtarıyla koruyun. Tekrarı süren işten ayırın. Farklı baytlarla yanlışlıkla yeniden kullanımı reddedin.",
  "category": "developers",
  "articleSlug": "api-upload-idempotency",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/pages/api/upload/file.ts, apps/api/src/lib/upload/idempotency.ts ve apps/api/src/lib/upload/idempotency.unit.test.ts üzerinden yerel inceleme yapıldı. Üretim ortamında yükleme oluşturulmadı.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API yükleme tekrar güvenliği",
    "REST API yükleme oturumları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "dae4684e1ca9732a7e7890fdcd4af5d04df88fb91eeb2a021c10693462530d53"
}
---
dosya.dev tekrar güvenliği tek istekli `PUT /api/upload/file` yolunda uygulanır. `X-Dosya-Idempotency-Key` içinde UUID-v4 gönderin. Çok parçalı oturum yollarının parça numarasıyla sürdürme kuralları ayrıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" alt="Dört panelde UUID-v4 anahtar bağlanır. İlk 201 yanıtı saklanır. Aynı isteğin tekrarı tanınır. Anahtar başka istekte kullanıldıysa durulur." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema UUID-v4 anahtar bağlamayı, ilk 201 yanıtını saklamayı, aynı isteğin tekrarını tanımayı ve anahtar başka istekte kullanıldıysa durmayı gösterir. <a class="workflow-map-full" href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Tek mantıksal yükleme için yeni UUID v4 oluşturun. Sonuç doğrulanana kadar o işle birlikte saklayın.
- Tekrarlarda çalışma alanı, klasör, ham dosya adı ve `Content-Length` değişmesin. Bunlar istek parmak izini oluşturur.
- Otomatik yeniden deneme açılmadan istek gövdesi tekrar gönderilebilir olmalıdır.

## Adımlar

1. `3fa85f64-5717-4562-b3fc-2c963f66afa6` gibi UUID v4 oluşturun. Yerel kaynak yoluyla ve hedefle ilişkilendirin.
2. Tam `Content-Length`, taşıyıcı anahtar, gövde ve `X-Dosya-Idempotency-Key` ile `PUT /api/upload/file?file_name=report.pdf&folder_id=folder_id` gönderin.
3. HTTP 201 döndüğünde dosya yanıtını kaydedin. Sunucu tamamlanmış tekrar kaydını 86.400 saniye saklar. Eşleşen yeniden deneme yanıtı geri alabilir.
4. Belirsiz aktarım hatasında aynı isteği aynı anahtarla tekrarlayın. HTTP 200 ve `X-Dosya-Idempotent-Replay: true`, dosya.dev hizmetinin ikinci dosya oluşturmadan önceki sonucu döndürdüğünü belirtir.
5. HTTP 409 ve `Retry-After: 5` varsa eşleşen başka istek sürüyordur. Bekleyip yeniden deneyin. Terk edilmiş, sürmekte olan işlemin sahipliği 600 saniye sonra devralınabilir.
6. 409 ve `idempotency_key_reused` kodunda durun. Anahtar farklı çalışma alanı, klasör, ham dosya adı veya bildirilen uzunlukla eşleşmiştir. Yalnız gerçekten yeni yükleme için yeni anahtar oluşturun.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="API yüklemelerinde tekrarlı istek anahtarı için API ve SDK girişleri sunan dosya.dev geliştirici genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Geliştirici genel bakışı “API yüklemelerinde tekrarlı istek anahtarı kullanın” rehberinin API ve SDK başlangıç noktalarını sunar. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

İlk kabul edilen yükleme 201 döndürür. Aynı tekrar, 200 durumu ve tekrar üstbilgisiyle aynı mantıksal sonucu döndürür. Eşleşmeyen parmak izi belirsiz veri oluşturmak yerine reddedilir.

## Sorun giderme

**Gövde tekrar gönderilemiyor.** İlk istekten önce geçici dosyaya yazın veya otomatik yeniden denemeyi kapatın.

**Yanıt yeniden kullanım kodu olmadan 409.** `Retry-After: 5` değerine uyun. İlk işlem hâlâ tamamlanabilecekken yeni anahtar oluşturmayın.

**Dosya baytları değişti ama uzunluk aynı.** Bütünlük kontrolü için `X-Dosya-Sha256` ve yeni mantıksal yükleme için yeni tekrarlı istek anahtarı kullanın.

## İlgili rehberler

- [API ile yükleme](/developers/api-upload-file)
- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
