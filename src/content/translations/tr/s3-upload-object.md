---
{
  "articleId": "hc-s3-upload-object",
  "locale": "tr",
  "revision": 1,
  "title": "S3 istemcisiyle nesne yükleyin",
  "summary": "dosya.dev S3 uç noktasından küçük nesne yükleyin. Dönen ETag değerini yorumlayıp anahtarı, bayt boyutunu ve üzerine yazma davranışını güvenle doğrulayın.",
  "category": "integrations",
  "articleSlug": "s3-upload-object",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“S3 istemcisiyle nesne yükleyin” rehberi 2026-10-14 tarihinde yayımlanmış uygulamaya göre yerel olarak incelendi: `apps/api/src/lib/s3/operations/put-object.ts`, `apps/api/src/lib/s3/router.ts`, `apps/api/src/pages/s3/[...path].ts`, `apps/web/src/lib/integrations.ts`. Üretimdeki akışı `apps/web/src/router.tsx` ve ilgili API işleyicileri yönlendirir. Yayımlanmamış davranış anlatılmaz.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 nesnesi yükleme",
    "S3 uyumlu istemci işlemleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "78eb80c48891645d791a7c01de72b9efd82ce3e2ba7fa469a68fa014e2f51ab8"
}
---
dosya.dev S3 `PutObject` işlemi, `{workspace-id}` kovasında ayarlanan anahtara yazar. Üye rolü klasör oluşturmaya izin veriyorsa eksik önek bölümleri klasöre dönüşebilir. Mevcut dosya anahtarına yüklemek yeni dosya.dev sürümü oluşturur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" alt="S3 istemcisiyle nesne yüklemenin dört adımlı akış haritası: dosya boyutunu ve nesne anahtarını kaydedin, üzerine yazmayacak hedef seçin. Sırları kabuk geçmişine almadan bir kez yükleyin, kova için çalışma alanı kimliğini kullanın. PutObject HTTP 200 yanıtını ve sonuç kaydı olarak ETag değerini saklayın. Aynı anahtara HEAD gönderip saklanan boyutla ETag değerini karşılaştırın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>S3 istemcisiyle nesne yükleme haritası şu adımları izler: “Test dosyasının boyutunu ve nesne anahtarını kaydedin, üzerine yazma açısından güvenli hedef seçin.” Ardından “Sırları kabuk geçmişine almadan bir kez yükleyin, kova için çalışma alanı kimliğini kullanın.” ve “PutObject için HTTP 200 yanıtı arayın, dönen ETag değerini sonuç kaydı olarak saklayın.” Son adım: “Aynı anahtara HEAD gönderip saklanan boyutla ETag değerini karşılaştırın.” <a class="workflow-map-full" href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

`https://api.dosya.dev/s3` uç noktasını, `us-east-1` bölgesini, yol tabanlı adreslemeyi ve yükleme veya tam izin kapsamlı S3 erişim bilgilerini kullanın. Üye rolü S3 ve yüklemeye izin vermelidir.

50 MB altında, silinebilecek test nesnesiyle başlayın. Düz isteklerde geçerli `Content-Length` gerekir. İstemciler bunun yerine desteklenen AWS parçalı aktarım çerçevelemesini kullanabilir. Çalışma alanı uzantı ilkesi, dosya başına sınırlar, erişim bilgisi veya rol sınırları, kota, gizli yollar ve klasör kilitleri geçerlidir.

## Adımlar

1. Küçük yerel test dosyası oluşturun. Tam bayt boyutunu ve büyük/küçük harflerle her önek bölümünü içeren hedef anahtarını kaydedin.
2. Kovanın çalışma alanı kimliği olduğunu, anahtarın erişim bilgisine atanmış kök klasörün içinde kaldığını doğrulayın.
3. Erişim bilgilerini komut geçmişine almadan istemcinin `put`, `cp` veya `PutObject` komutuyla bir kez yükleyin.
4. HTTP `200` yanıtı alın ve dönen `ETag` değerini kaydedin. Sağlama toplamı başlığı ancak dosya.dev doğruladıktan sonra yanıta eklenir.
5. Aynı anahtara `HEAD` gönderin veya izinli listeleme yapın. Bildirilen boyutu ve saklanan ETag değerini yükleme sonucuyla karşılaştırın.
6. dosya.dev içinde hedefi açıp tek dosya olduğunu doğrulayın. Aynı anahtara bilerek yeniden yüklerseniz sürüm numarasının ilerlediğini kontrol edin.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="“S3 istemcisiyle nesne yükleyin” için başvuru: dosya.dev S3 uyumlu erişim genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“S3 istemcisiyle nesne yükleyin” için başvuru: dosya.dev S3 uyumlu erişim genel bakış sayfası. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Nesne, istenen anahtarda beklenen baytlarla bir kez saklanır. Yeni iç içe önekler yalnızca izin varsa klasör oluşturur. Üzerine yazma, aynı adlı ikinci satır oluşturmak yerine geçmişi yeni dosya sürümü olarak korur.

Tam ret mesajları engelin hangi kontrolde olduğunu gösterir: **API key scope 'read' cannot upload files**, **Upload not allowed**, **Creating folders is not allowed**, **Destination folder is locked**, **Object is locked**, **QuotaExceeded** veya **EntityTooLarge**. Yeniden denemeden önce ilgili sorunu düzeltin.

## İlgili kılavuzlar

- [S3 istemcisi bağlayın](/integrations/s3-connect)
- [S3 izinlerini kısıtlayın](/developers/s3-permissions)
