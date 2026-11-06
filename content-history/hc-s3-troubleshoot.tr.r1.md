---
{
  "articleId": "hc-s3-troubleshoot",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev S3 kimlik doğrulama ve erişim sorunlarını giderin",
  "summary": "S3 hata koduna göre erişim bilgilerini, SigV4 ayarlarını, çalışma alanı bağını, izinleri, dosya sınırlarını, kotayı veya istek sıklığı sınırını düzeltin.",
  "category": "troubleshooting",
  "articleSlug": "s3",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/s3.tsx; apps/api/src/lib/s3/auth.ts; apps/api/src/lib/s3/router.ts; apps/api/src/lib/s3/operations/list-buckets.ts; apps/api/src/lib/s3/operations/list-objects.ts; apps/api/src/lib/s3/operations/put-object.ts; apps/api/src/lib/s3/operations/complete-multipart.ts; apps/api/src/lib/s3/operations/delete-object.ts; apps/api/src/lib/api-key-limits.ts; apps/api/src/lib/usage/enforce.ts üzerinden kaynak kod incelendi. Üretime S3 isteği gönderilmedi.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "dosya.dev S3 SignatureDoesNotMatch",
    "S3 InvalidAccessKeyId hatası",
    "S3 AccessDenied hatası",
    "S3 SlowDown hatası"
  ],
  "sourceRevision": 6,
  "sourceHash": "0396cd322a6ffa030de43a2d47cf0c2d9fbef02d3799d853001d16fb515119b4"
}
---
İstemci profilini değiştirmeden önce S3 hata kodunun ve mesajının tamamını, HTTP durumunu ve istek zamanını kaydedin. Kimlik doğrulama; protokol izni, çalışma alanı bağı, üyelik, kök klasör, rol ve yükleme ilkesinden önce değerlendirilir. Bu yüzden bir katmanı düzeltince sıradaki ret ortaya çıkabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-workflow-map-2026-10-14.webp" alt="S3 tanılama sırası: DOSYA erişim çiftini ve SigV4 yol tabanlı profilini doğrulayın, bağlı çalışma alanını listeleyin, izin verilen tek nesne işlemini deneyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce kovayı veya öneki salt okunur olarak listeleyin. Kimliği, çalışma alanını ve görünürlüğü doğruladıktan sonra yükleme veya silme deneyin. <a class="workflow-map-full" href="/screenshots/s3-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

Güncel değerleri **Entegrasyonlar → S3** ve eşleşen API anahtarı satırından kopyalayın:

| İstemci alanı | Gerekli değer |
| --- | --- |
| Uç nokta | `https://api.dosya.dev/s3` |
| Bölge | `us-east-1` |
| İmzalama | AWS Signature Version 4 |
| Adresleme | Yol tabanlı; JavaScript AWS SDK içinde `forcePathStyle: true` |
| Erişim anahtarı | `DOSYA` ile başlayan oluşturulmuş kimlik; `dos_…` API anahtarı değil |
| Gizli anahtar | Bu erişim kimliğiyle eşleşen 40 karakterli S3 sırrı |
| Kova | Çalışma alanı adı değil, `ws_example` gibi tam çalışma alanı kimliği |

Kovayı sunucu adına eklemeyin. Klasörle kısıtlı anahtarda kova yine çalışma alanı kimliğidir; nesne anahtarları kök klasöre görelidir. Kök `Projects` ise `checks/a.txt` nesne anahtarı `Projects/checks/a.txt` yoluna ulaşır. `Projects/` bölümünü yeniden eklemek yanlış iç içe yolda arama yapar.

S3 sırrı sonradan alınamaz. Satırda **(Gizli anahtar sonradan alınamaz. Yenilemek için anahtarı geçersiz kılıp yeniden oluşturun.)** yazıyorsa ve istemcide saklanan sır kaybolduysa yeni anahtar ve erişim çifti gerekir. Bağlı istemcileri güncelleyin, yeni çifti doğrulayıp eski anahtarı geçersiz kılın. Geçersiz kılma kalıcıdır ancak dosyaları silmez.

## Tam yanıtla eşleştirin

| S3 sonucu | Kontrol edilecek neden | Çözüm |
| --- | --- | --- |
| `InvalidAccessKeyId` / **The access key ID does not exist** | Yanlış erişim kimliği, geçersiz kılınmış veya süresi dolmuş anahtar ya da yapıştırılmış `dos_…` anahtarı | Doğru satırdan `DOSYA…` erişim kimliğini kopyalayın. Satır artık etkin değilse yeni çift oluşturun. |
| `SignatureDoesNotMatch` / **The request signature does not match** | Sır erişim kimliğiyle eşleşmiyor veya istemci farklı uç nokta/yol/sorgu imzalamış | Eşleşen sırrı, uç noktayı, bölgeyi ve yol tabanlı adresleme ayarını yeniden girin. Hatalı isteği bırakıp SDK ile yeni istek imzalayın. |
| `AccessDenied` / **This API key is not permitted to use the S3 gateway** | Anahtarın protokol kısıtı S3’ü kapsamıyor | Protokoller altında **S3 ağ geçidi** seçili anahtar oluşturun veya anahtarı yenisiyle değiştirin. |
| **This API key is pinned to a different workspace** | Kova ile anahtarın çalışma alanı bağı uyuşmuyor | Bağlı çalışma alanı için gösterilen kova kimliğini kullanın veya dar kapsamlı başka anahtar oluşturun. |
| **This role is not permitted to use the S3 gateway** | Üye rolünde S3 erişimi yok | Çalışma alanı sahibinden veya yöneticisinden role S3 izni vermesini isteyin. Daha geniş anahtar rolü geçersiz kılamaz. |
| `NoSuchBucket`, eksik nesne veya beklenmedik boş liste | Yanlış çalışma alanı kimliği, klasöre göreli yol, üyelik kapsam sınırı, gizli/kilitli durum veya Çöp kutusu | İzin verilen kovayı/kökü listeleyip yolu dönen adlardan kurun. Anahtar sahibinin hesabında dosya.dev Dosyalar bölümüyle karşılaştırın. |
| **Upload not allowed**, **Creating folders is not allowed** veya **Object is locked** | İzin kapsamı/rol işlemi engelliyor veya hedef kilitli | İzin verilen işlem/hedef seçin. Kullanıcının rolünü doğrulamadan anahtar kapsamını genişletmeyin. |
| `EntityTooLarge` | Nesne, dosya boyutu ilkesini veya etkin anahtar/rol sınırını aşıyor | Dönen mesajı okuyun; kabul edilen dosya kullanın veya izinli yöneticiden gerçek sınırı değiştirmesini isteyin. |
| `QuotaExceeded` | Çalışma alanında yeterli boş depolama yok | Başka çok parçalı yükleme başlatmadan önce alan boşaltın veya depolama hakkını artırın. |
| 429 XML `SlowDown` | Açık istek/aktarım/bayt kuralı işlemi reddetti | Varsa `Retry-After` süresine uyun. Eşzamanlılık sınırında paralel aktarımları azaltın. Bayt hakları için sıfırlanma veya izinli sınır değişikliği gerekir. |
| 429 JSON **Too many requests** | Girişteki sıklık sınırı kişi başına dakikada 600 veya IP başına dakikada 1.200 isteğe ulaştı | `Retry-After` süresince durun, sorgulama/listeleme sıklığını azaltın ve aynı kimlik veya adresi kullanan istemcileri farklı zamanlarda çalıştırın. |

Önceden imzalanmış istekte `X-Amz-Expires`, 1 ile 604.800 saniye arasında tam sayı olmalıdır. **Request has expired**, imzalı geçerlilik süresinin dolduğunu belirtir. Sorguyu değiştirmek yerine yeni URL oluşturun; imzalanmış parametreyi değiştirmek imzayı geçersiz kılar.

## Beklenen sonuç

1. Tam çalışma alanı kovasını veya izinli önekini listeleyin. Başarılı kova keşfi görünürlüğü kanıtlar; yükleme veya silme iznini kanıtlamaz.
2. Zararsız olduğunu bildiğiniz tek nesneyi yeni yerel yola indirin; boyutunu veya SHA-256 değerini kaynakla karşılaştırın.
3. Anahtar ve rol yüklemeye izin veriyorsa benzersiz adlı test verisini izinli, geçici öneke gönderin. HTTP 200 yanıtını bekleyin, ardından **Dosyalar** bölümünü yenileyip karşılaştırmak için nesneyi indirin.
4. Başarısız çok parçalı yüklemeyi istemciden iptal edin. Yerel iptal, tamamlanmamış parçaları bırakabilir.

Liste, sayfa başına en fazla 1.000 kayıt döndürür; istemci devam belirteçlerini izlemelidir. Çok parçalı yüklemede parça numaraları 1–10.000 arasındadır, protokolde her parça en fazla 5 GiB olabilir. Ancak etkin nesne, depolama alanı, erişim bilgisi ve rol sınırlarınız çok daha düşük olabilir.

## Başarılı ama beklenmedik değişiklikleri anlayın

Mevcut dosya.dev yoluna yüklemek yeni dosya sürümü oluşturur. Bu, AWS sürüm kimliği değildir; sürüm geçmişi ve saklama kuralları geçerlidir. Uygun nesneyi silmek onu Çöp kutusuna taşır, paylaşım bağlantılarını geçersiz kılar ve nesne zaten yokken bile 204 döndürebilir. Çöp kutusu kalıcı silmeye kadar depolama alanı kullanır. Kalıcı silme geri alınamaz.

Ağ geçidinde AWS IAM/ACL yönetimi, yaşam döngüsü kuralları, çoğaltma, S3 sürümleme veya Object Lock/legal hold yoktur. Desteklenmeyen özelliklerin ayar yazmaları `NotImplemented` döndürür. Araç bu garantileri gerektiriyorsa erişim bilgilerini değiştirmek iş yükünü uyumlu yapmaz.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="S3 protokolü, çalışma alanı bağı, klasör erişimi, geçerlilik süresi ve kullanım koşullarının seçildiği dosya.dev Yeni API anahtarı kısıtlama formu." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>S3 çiftinin bağlı olduğu anahtardaki protokol ve çalışma alanı kısıtlarını kontrol edin. Her kısıt imza doğrulamasından sonra da geçerlidir. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Erişim bilgilerini açığa çıkarmadan destek isteyin

En küçük listeleme de sonuç vermiyorsa istemciyi/sürümü, uç noktayı, bölgeyi, adresleme modunu, kova kimliğini, yöntemi, nesne önekini, HTTP durumunu, S3 kodunu/mesajını, yaklaşık zamanı ve saat dilimini, anahtarın çalışma alanı/klasör kısıtını bildirin. İlkeniz gerektiriyorsa erişim kimliğini sansürleyin. Gizli anahtarı, `Authorization` başlığını, önceden imzalanmış sorguyu veya özel nesne yolunun tamamını asla göndermeyin.

## İlgili kılavuzlar

- [S3 bağlantısı kurun](/integrations/s3-connect)
- [S3 izinlerini kısıtlayın](/developers/s3-permissions)
