---
{
  "articleId": "hc-sdk-errors-retries",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev SDK’larında hataları ve yeniden denemeleri yönetin",
  "summary": "JavaScript ve Java SDK’larının hangi istekleri sizin için yeniden denediğini, hangi hata türlerini fırlattığını ve yarıda kalan bir yüklemeyi nasıl sürdüreceğinizi öğrenin.",
  "category": "developers",
  "articleSlug": "sdk-errors-retries",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde dosya-js deposu (README.md, src/http.ts, src/errors.ts, src/types/common.ts, src/resources/{upload,remote-downloads}.ts) ile apps/sdk-java/{README.md,CHANGELOG.md}, apps/sdk-java/src/main/java/dev/dosya/sdk/DosyaClientOptions.java ve exception/*.java kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. İki örnek de dosyadev 0.2.0 ve dosya-java 0.3.0’a karşı tür denetiminden geçirildi veya derlendi. Canlı ortamdan gelen gerçek 429 ve 5xx yanıtlarına karşı yeniden deneme zamanlaması sınanmadı.",
  "related": [
    "hc-sdk-javascript-get-started",
    "hc-sdk-java-get-started",
    "hc-api-rate-limit-handling",
    "hc-api-errors-pagination",
    "hc-api-upload-idempotency"
  ],
  "keywords": [
    "sdk yeniden deneme",
    "DosyaApiError",
    "DosyaApiException",
    "sdk istek sınırı 429",
    "sdk ile yüklemeyi sürdürme",
    "sdk zaman aşımı",
    "dosya.dev sdk hata yönetimi"
  ],
  "sourceRevision": 1,
  "sourceHash": "5a4c1ae90d7d65d22b1bc7b9c1cf4ae6b59cfbec4761a9e368d596a6df41c391"
}
---
İki resmi SDK, yani JavaScript için `dosyadev` ve `dosya-java`, hatalarda aynı kuralları izler. Bir isteği yalnızca tekrarlamak sonucu değiştiremeyecekse yeniden denerler. Geri kalan her durumda size türlendirilmiş bir hata verirler. Bu kuralları bilmek, kendi kodunuzun hâlâ hangi hataları ele alması gerektiğini gösterir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" alt="Dört panel: yeniden denemeleri ayarlama, bir API hatasını yakalama, durmuş bir yüklemeyi sürdürme ve sonucu günlüğe yazma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Başarısız bir POST hiçbir zaman kendiliğinden tekrarlanmaz. Bu yüzden bir yeniden deneme ikinci bir paylaşım bağlantısı veya webhook oluşturamaz. <a class="workflow-map-full" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## SDK’ların sizin için yeniden denedikleri

- **GET, HEAD, PUT ve DELETE** istekleri bir sunucu hatasından (5xx), zaman aşımından veya kopan bir bağlantıdan sonra yeniden denenir. Bekleme süresi 500 ms’den başlayarak her seferinde biraz rastgele sapmayla iki katına çıkar ve hiçbir zaman 30 saniyeyi aşmaz. Varsayılan olarak üç yeniden deneme yapılır, yani toplamda en fazla dört girişim.
- **POST ve PATCH** istekleri yalnızca `Retry-After` taşıyan bir 429 yanıtından sonra tekrarlanır. API bu yanıtı herhangi bir iş yapmadan önce gönderir, bu yüzden tekrarlamak güvenlidir.
- **`Retry-After` içermeyen bir 429**, günlük üst sınır gibi bir iş sınırıdır ve hemen fırlatılır.
- **En uzun gecikmeden daha uzun bir bekleme** beklenmez. Hata, yeniden deneme gecikmesi doldurulmuş olarak fırlatılır. Böylece iş zamanlayıcınız karar verebilir.
- **Bazı çağrılar hiçbir zaman yeniden denenmez.** Çöp kutusuna taşıma, kalıcı silme, geri yükleme ve taşıma bunlara örnektir, çünkü ikinci bir girişim farklı bir anlama gelebilir.
- **Yüklemeler**, yeniden denemeden önce sunucuya onaylanmamış bir girişimin nasıl sonuçlandığını sorar. Böylece bir dosya iki kez saklanmaz.

## Hata türleri

| JavaScript | Java | Anlamı |
|---|---|---|
| `DosyaApiError` | `DosyaApiException` | API bir hata durumuyla yanıt verdi. |
| `DosyaTimeoutError` | `DosyaTimeoutException` | Bir girişimin süresi doldu ve yeniden deneme hakkı kalmadı. |
| `DosyaNetworkError` | `DosyaNetworkException` | Hiç yanıt gelmedi. |
| `DosyaUploadError` | `DosyaUploadException` | Bir yükleme durdu. Hata oturum kimliğini taşır. |

Sürdürme, parçalar hâlinde gönderilen 50 MiB’tan büyük dosyalarda çalışır. Sunucuda zaten bulunan parçaları atlar ve boyutu asıl dosyadan farklı olan bir dosyayı reddeder. Daha küçük bir dosya tek bir istekle yüklenir. Bu yüzden bir hatadan sonra yeni bir yükleme başlatırsınız. Böyle bir dosyayı sürdürmeye çalışmak yeni bir yükleme hatası fırlatır.

Zaman aşımı türü ağ türünün bir alt sınıfıdır, bu yüzden önce onu yakalayın. Java’da bunların hepsi denetlenmeyen (unchecked) istisnalardır ve `DosyaException` sınıfını genişletir. Bir API hatası HTTP durumunu, API’nin mesajını, varsa bir makine kodunu (örneğin `version_conflict`, `folder_locked` veya `quota`) ve saniye cinsinden yeniden deneme gecikmesini sunar.

```javascript
try {
  await client.upload.file({ workspaceId, fileName: "report.pdf", body });
} catch (err) {
  if (err instanceof DosyaUploadError) {
    // Only a multipart upload (over 50 MiB) can be resumed.
    await client.upload.resume(err.sessionId, body);
  } else if (err instanceof DosyaApiError) {
    console.error(err.status, err.code, err.errorMessage, err.retryAfter);
  } else if (err instanceof DosyaTimeoutError) {
    console.error("timed out after", err.timeoutMs, "ms");
  } else if (err instanceof DosyaNetworkError) {
    console.error("no response", err.cause);
  } else {
    throw err;
  }
}
```

```java
try {
    client.upload().file(UploadParams.fromPath(workspaceId, path));
} catch (DosyaUploadException e) {
    // Only a multipart upload (over 50 MiB) can be resumed.
    client.upload().resume(e.getSessionId(), UploadSource.ofPath(path));
} catch (DosyaApiException e) {
    System.err.println(e.getStatus() + " " + e.getCode() + " " + e.getRequestId());
} catch (DosyaTimeoutException e) {
    System.err.println("timed out after " + e.getTimeoutMs() + " ms");
} catch (DosyaNetworkException e) {
    System.err.println("no response: " + e.getCause());
}
```

## Adımlar

1. İstemcide maxRetries, baseDelay ve maxDelay değerlerini yalnızca varsayılan yeniden deneme zamanlaması işinize uymuyorsa ayarlayın.
2. Sınır sıfırlanmadan önce kaç istek kaldığını günlüğe yazmak için bir onRateLimit geri çağrısı ekleyin.
3. Önce yükleme hatasını yakalayın ve 50 MiB’tan büyük bir dosya için oturum kimliğini aynı dosyayla resume çağrısına verin.
4. İsteği düzeltmek ile beklemek arasında karar vermek için bir API hatasındaki durumu ve kodu okuyun.
5. Bir taşıma, çöp kutusuna taşıma veya başka bir değişiklikteki zaman aşımı ya da ağ hatasını belirsiz kabul edin ve tekrarlamadan önce öğeyi kontrol edin.
6. Hata durumunu, kodu ve Java’da istek kimliğini günlüğe yazın. API anahtarını hiçbir zaman yazmayın.

## Beklenen sonuç

Kısa kesintiler ve istek sınırları kodunuz fark etmeden geçer. Yarıda kalan büyük bir yükleme, tamamlanmış parçaları yeniden göndermeden devam eder. Kalan her hata, işlem yapmaya yetecek ayrıntıyla dört hata türünden biri olarak işleyicinize ulaşır.

## İlgili rehberler

- [JavaScript SDK ile başlayın](/developers/sdk-javascript-get-started)
- [Java SDK ile başlayın](/developers/sdk-java-get-started)
- [dosya.dev API istek sıklığı sınırlarını yönetin](/developers/api-rate-limit-handling)
- [REST API hataları ve sayfalamayı yönetin](/developers/api-errors-pagination)
