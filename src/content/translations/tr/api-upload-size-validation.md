---
{
  "articleId": "hc-api-upload-size-validation",
  "locale": "tr",
  "revision": 2,
  "title": "API yüklemesinde dosya boyutunu doğrulayın",
  "summary": "Bildirilen ve ölçülen yükleme boyutu sınırlarını uygulayın. SHA-256 bütünlük kontrolü ekleyin. dosya.dev dosya yanıtındaki son ölçülen bayt boyutunu okuyun.",
  "category": "developers",
  "articleSlug": "api-upload-size-validation",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/pages/api/upload/file.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/measured-body.ts, apps/api/src/lib/upload/extension-policy.ts, apps/api/src/lib/usage/enforce.ts ve apps/api/src/middleware.ts üzerinden yerel inceleme yapıldı. Üretim ortamında yükleme oluşturulmadı.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API yükleme boyutu doğrulama",
    "REST API yükleme oturumları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "251a7cae0491712dd52977208d244bb9ebbd6fb2561d898ccd38b87d815f0c20"
}
---
dosya.dev baytları kabul etmeden önce bildirilen boyutu kontrol eder. Gövdeyi okurken ölçer. Tek istekle yükleme onluk tabanda `Content-Length` gerektirir. 50 MiB üzerindeki dosyalar yükleme oturumu akışını kullanmalıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" alt="Dört panelde kaynak boyutunun ölçülmesi, tek istekle aktarım veya devam edilebilir aktarım seçimi, SHA-256 kontrolü ve yanıtta bildirilen saklanan boyutun doğrulanması gösterilir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema, kaynak boyutunun ölçülmesini, tek istekle aktarım veya devam edilebilir aktarım seçimini, SHA-256 kontrolünü ve yanıtta bildirilen saklanan boyutun doğrulanmasını gösterir. <a class="workflow-map-full" href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- API anahtarının `max_file_size_bytes` değerini, çalışma alanı depolama kotasını ve `max_file_size_gb` ayarını kontrol edin. REST yüklemeleri rol düzeyinde dosya boyutu sınırı uygulamaz.
- Anahtar seçilen çalışma alanına erişebilmelidir. Bu REST yüklemesi için üye rolü `upload_files` ve `access_upload` izni vermelidir.
- Uçtan uca bayt eşitliği önemliyse küçük harfli, 64 karakterlik SHA-256 özeti hesaplayın.
- `Content-Length` değerini boyut kanıtı değil sınır denetimi sayın. Son yanıt gerçekten alınan baytları gösterir.

## Adımlar

1. Aktarımdan önce kaynağın boyutunu ölçün. Boyut 50 MiB veya altındaysa tek istekle yükleyin. Üzerindeyse devam edilebilir yükleme başlatın.
2. Tek istekle yüklemede yalnızca rakamlardan oluşan bir `Content-Length` değeri gönderin. Uzunluk eksik veya hatalıysa 411 döndürülür. Boyut 50 MiB üzerindeyse 413 ile birlikte `Files over 50 MB use /api/upload/init and the resumable upload` mesajı döndürülür.
3. Varsa `X-Dosya-Sha256: digest` ekleyin. Uyuşmazlık durumunda 400 ile birlikte `hash_mismatch`, beklenen değer ve alınan değer döndürülür.
4. Gövdeyi gönderirken durum kodunu ve JSON hata yanıtını saklayın. Ölçülen gövde boyutu izin verilen arabellek sınırını aşarsa 413 ve `upload_declared_size_mismatch` döndürülebilir.
5. İlke nedeniyle reddedilen istekleri tam hata mesajlarına göre ele alın: `This API key does not permit files larger than N bytes (max_file_size_bytes)`, `File exceeds the X GB size limit for this workspace` veya depolama kotası yanıtı.
6. Yükleme başarılıysa yanıttan gerçekten saklanan boyutu ve dosya kimliğini okuyup üstveriyi alın. Yalnızca bildirilenden az bayt geldiği için başarılı yüklemeyi reddetmeyin. Ölçülen sonucu ve içerik özetini esas alın.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="API yüklemesinde boyut doğrulamak için API ve SDK başlangıç noktaları sunan dosya.dev geliştirici genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Geliştirici genel bakışı “API yüklemesinde dosya boyutunu doğrulayın” rehberinin API ve SDK başlangıç noktalarını sunar. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

İzinli gövde, ölçülen boyutu üstveriyle eşleşen dosya yanıtı üretir. İsteğe bağlı SHA-256 baytları doğrular. Fazla büyük, izin verilmeyen veya bozuk girdi güvenilir sonuca dönüşmeden reddedilir.

## Sorun giderme

**Sunucu 411 döndürüyor.** Gerçek bayt uzunluğunu onluk tabanda verin. Tek istekli aktarımda gövdeyi parçalar halinde göndermek bu gereği kaldırmaz.

**Dosya 50 MiB üzerinde.** `/api/upload/init`, 10 MiB parçalar ve tamamlama yolunu kullanın.

**Bildirilen ve saklanan boyut farklı.** Yanıtı esas alın. Özeti karşılaştırın. Devam etmeden veriyi üreten sistemi araştırın.

## İlgili rehberler

- [API ile yükleme](/developers/api-upload-file)
- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
