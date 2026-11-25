---
{
  "articleId": "hc-s3-connect",
  "locale": "tr",
  "revision": 3,
  "title": "S3 uyumlu bir istemci bağlayın",
  "summary": "Çalışma alanı kovası ve oluşturulan S3 erişim bilgileriyle yol tabanlı erişim kurun. Aktarımları doğrulayın, desteklenen işlemleri ve sınırları öğrenin.",
  "category": "integrations",
  "articleSlug": "s3-connect",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde yerel kod tabanı uygulaması ve testlerle incelendi. Yerel kanıtlar: apps/web/src/pages/integrations/s3.tsx; apps/web/src/lib/integrations.ts; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/web/src/components/api-keys/api-keys-section.tsx; apps/api/src/pages/api/me/api-keys/s3-credentials.ts; apps/api/src/pages/api/me/api-keys/s3-credentials.unit.test.ts; apps/api/src/lib/api-key-limits.ts; apps/api/src/lib/s3/auth.ts; apps/api/src/lib/s3/router.ts; apps/api/src/pages/s3/[...path].ts; apps/api/src/lib/s3/operations/list-buckets.ts; apps/api/src/lib/s3/operations/list-objects.ts; apps/api/src/lib/s3/operations/put-object.ts; apps/api/src/lib/s3/operations/get-object.ts; apps/api/src/lib/s3/operations/delete-object.ts; apps/api/src/lib/s3/operations/delete-objects.ts; apps/api/src/lib/s3/operations/upload-part.ts; apps/api/src/lib/s3/operations/create-multipart.ts; apps/api/src/lib/s3/operations/complete-multipart.ts; apps/api/src/lib/s3/operations/subresources.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; src/pages/developer/s3.astro. Dış komutlar kaynaktan türetildi ve belirtilen yerlerde geçici yerel test verileriyle kontrol edildi. Üretim erişim bilgisi veya uzaktan yazma kullanılmadı. Mevcut görseller asıl doğrulama kapsamını korur. Görünürlük kanıtları: apps/api/src/lib/hidden/decide.ts; apps/api/src/lib/hidden/visibility.ts. İstek sınırlama yanıtı kanıtları: apps/api/src/lib/rate-limit.ts; apps/api/src/lib/usage/enforce.ts.",
  "related": [
    "hc-api-key-protocols",
    "hc-api-key-folder"
  ],
  "keywords": [
    "S3 istemcisini uyumlu depolama alanına bağlama",
    "S3 uç noktası",
    "yol tabanlı adresleme",
    "çalışma alanı kovası",
    "S3 erişim bilgileri"
  ],
  "sourceRevision": 6,
  "sourceHash": "3d080e171b3ef533380247f39cc349904036e883b0dc8b8dcd3e3363d40c2ac0"
}
---
S3 istemcisini `https://api.dosya.dev/s3` adresine **yol tabanlı adresleme**, `us-east-1` bölgesi ve dosya.dev API anahtarına bağlı S3 çiftiyle bağlayın. Kova, çalışma alanının görünen adı değil kimliğidir. Ağ geçidi normal çalışma alanı dosyalarını sunar. AWS kova yönetimi ve değişmezlik özellikleri destek kapsamı dışındadır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-connect-workflow-map-2026-10-14.webp" alt="S3 uyumlu istemci bağlama akışı: S3 açık, kısıtlı anahtar oluşturun. Örneği indirip karşılaştırın, ardından test anahtarını geçersiz kılın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>S3 uyumlu istemci bağlama akışı: S3 açık, kısıtlı anahtar oluşturun. Örneği indirip karşılaştırın, ardından test anahtarını geçersiz kılın. <a class="workflow-map-full" href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

İlgili çalışma alanını seçip **Entegrasyonlar → S3** açın. **Bağlantı ayarları**, mevcut alanın uç nokta, bölge ve kova değerlerini gösterir. **Rolünüz S3 ağ geçidini kullanmanıza izin vermiyor.** yazıyorsa istemciyi ayarlamadan sahip/yöneticiden S3 erişimi isteyin. Listeleme, yükleme, indirme ve silme rol izinleri ayrıca geçerlidir.

S3, ücretsiz planın depolama alanı ve indirme hakları içinde kullanılabilir. Etkin planı ücretsiz olanlarda üç, genel olarak 20 API anahtarı sınırı vardır. Belirlenen anahtar/rol sınırı dosya boyutunu, günlük indirme baytını, dakikadaki istekleri veya etkin aktarımları daraltabilir. Protokol planın istek sayısı ve eşzamanlılık tavanlarından muaftır. Bu, belirlenen kısıtlamaları veya veri çıkışı sınırlarını kaldırmaz.

## Adımlar: doğru erişim çiftini oluşturun

1. **Profil → API anahtarları → Yeni API anahtarı** açın. **Ne için kullanılacak?** alanına ad yazın. Bu listeleme/yükleme/indirme testi için **Tam erişim** seçin. **Salt okunur** gezinip indirmeye izin verir, yüklemeyi reddeder. **Yalnızca yükleme** nesne listeleyemez veya indiremez.
2. **Kısıtlamalar ve geçerlilik süresi** altında **Protokoller** için **Yalnızca seçtiklerim** seçin. **S3 ağ geçidi** işaretleyip ilgili **Çalışma alanı** seçin. Kısa geçerlilik süresi belirleyin. İstemciye uygun adres, etkin saat ve kullanım kontrollerini inceleyin. **Klasör seç…**, seçilen klasörü istemcinin kökü yapabilir.
3. **Anahtar oluştur** seçin. Gerekliyse tam `dos_…` API anahtarını da saklayın. Yalnızca oluşturulurken gösterilir. S3 istemcisi bu değeri değil ayrı çifti kullanır.
4. Kayıtlı satırı genişletin. **S3 kimlik bilgileri** yanında **Etkinleştir** seçin. **S3 kimlik bilgileri** kutusunda **Tamam** seçmeden **Erişim anahtarı kimliği**, **Gizli erişim anahtarı**, **Uç nokta** ve **Bölge** değerlerini kopyalayın. Erişim kimliği `DOSYA` ile başlar. Oluşan gizli anahtar 40 karakterlidir. İstemcinin güvenli erişim deposunda saklayın.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="S3 uyumlu istemci bağlantı örneği: Protokoller, Çalışma alanı ve geçerlilik kontrolleriyle Yeni API anahtarı kutusu." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>S3 uyumlu istemci bağlantı örneği: Protokoller, Çalışma alanı ve geçerlilik kontrolleriyle Yeni API anahtarı kutusu. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Ekran görüntüsü API anahtarı kısıt formunu gösterir, sonraki S3 gizli anahtarı kutusunu değil. S3 **Etkin · göster**, erişim kimliğini tekrar gösterebilir ama gizli anahtarın yerine **(Gizli anahtar sonradan alınamaz. Yenilemek için anahtarı geçersiz kılıp yeniden oluşturun.)** koyar. Aynı anahtarı iki kez açmak **S3 credentials already exist for this API key. Delete and recreate to regenerate.** ile reddedilir. Kaybolan gizli anahtar için yeni anahtar/çift gerekir. İstemcileri güncelleyip eskiyi geçersiz kılın. Geri alınamaz; hem anahtarı hem S3 çiftini reddeder. Kayıtlı dosyaları silmez.

## Adımlar: bağlantı ayarlarını girin

| İstemci alanı | dosya.dev değeri |
| --- | --- |
| S3 uyumlu uç nokta / hizmet URL’si | `https://api.dosya.dev/s3` |
| Bölge | `us-east-1` |
| İmza / kimlik doğrulama | AWS Signature Version 4 |
| Erişim anahtarı | Oluşturulan `DOSYA…` erişim anahtarı kimliği |
| Gizli anahtar | Eşleşen S3 gizli anahtarı; `dos_…` API anahtarı değil |
| Adresleme | Yol tabanlı (JavaScript AWS SDK’de `forcePathStyle: true`) |
| Kova | Entegrasyonlar → S3’ten tam çalışma alanı kimliği, örneğin `ws_example` |

Kovayı sunucu adına eklemeyin. `checks/sample.txt` anahtarlı nesne `/s3/ws_example/checks/sample.txt` adresindedir. Dosyalar’da `checks` içinde `sample.txt` görünür. S3, WebDAV’in `All` koleksiyonunu eklemez. `All/sample.txt` normal klasör adı olur. Çalışma alanı yeniden adlandırılsa da kimlikleri aynen kopyalayın.

Klasörle kısıtlanan anahtar, çalışma alanı kova kimliğini korur ama tüm nesne anahtarlarını **kök klasörüne göre** çözer. Kök `Projects` ise `checks/sample.txt`, `Projects/checks/sample.txt` konumuna ulaşır. Başına yeniden `Projects` eklemeyin. Üyenin ve anahtarın klasör kısıtları kesişir. Anahtar üyenin erişebildiğinden daha geniş bir ağaca, başka bağlı çalışma alanına veya silinmiş köke ulaşamaz. Rolünde gizli öğeleri görme izni veren **hide_files** yoksa anahtar sahibinin/rolünün göremediği gizli öğeler dışlanır. Anahtar bu görünürlük kurallarını bağımsız aşmaz.

## Adımlar: örnek aktarımı doğrulayın

1. Seçili kovayı tercihen doğrudan kimliğiyle listeleyin. Kova keşfi izinli çalışma alanlarına göre süzülebilir. Başarılı keşif tek başına yükleme izni kanıtlamaz.
2. İzinli geçici önek altında `checks/s3-first-sample.txt` gibi yeni örnek adı seçin. Zararsız baytlar yükleyip istemcinin sonucunu bekleyin. Rolde klasör oluşturma izni varsa yeni iç içe yol eksik klasörleri oluşturabilir.
3. dosya.dev’de **Dosyalar** yenileyin. Gerçek çalışma alanı/kök klasör yolunu, adı ve bayt boyutunu kontrol edin. Aynı anahtarı ayrı yerel dosyaya indirip içeriği veya yerelde hesaplanan SHA-256’yı karşılaştırın.
4. `checks/s3-first-sample.txt` için karar verin. İncelemek için saklayın veya istemciden yalnızca o nesneyi silin. Test bağlantısını kaldırmak için **Profil → API anahtarları** bölümündeki ayrı satırında **Geçersiz kıl** seçin. Yalnızca yerel profili silmek hem bulut örneğini hem anahtarı korur.

PutObject kayıttan sonra HTTP 200 ve ETag döndürür. GET nesne baytlarını veya aralık yanıtını verir. Liste XML’dir, sayfa başına en fazla 1.000 öğedir. İstemci devam belirteçlerini izlemeli. ETag evrensel dosya özeti değildir. Çok parçalı nesnelerin ETag’leri de çok parçalıdır. Bunlar herkese açık URL oluşturmaz. Alıcının erişim bilgilerinizi kullanmadan erişmesi için dosya.dev paylaşımını kullanın.

## Desteklenen işlemler ve sonuçları

Yönlendirici kova/nesne listeleme, HEAD, yükleme/indirme, kopyalama, silme, toplu silme, dizin işaretçileri ve çok parçalı başlatma/parça yükleme/parça kopyalama/listeleme/tamamlama/iptal sunar. Toplu silme en fazla 1.000 anahtardır, her anahtarın hatasını bildirir. Parça numaraları 1–10.000, parça başına sınır 5 GiB’dir. Gerçek nesne/depolama alanı sınırınız daha düşük olabilir. Hatalı aktarım tamamlanmamış yükleme bırakabilir. Yerel iptalin parçaları sildiğini varsaymayın. İstemcinin iptal işlemini kullanın.

Kovalar mevcut çalışma alanlarıdır. Erişilebilir mevcut alana CreateBucket isteği uyumluluk kontrolü olarak 200 dönebilir, çalışma alanı oluşturamaz. Kova silme, AWS IAM/ACL, yaşam döngüsü, ayarlanabilir CORS, çoğaltma, AWS S3 sürümleme ve Object Lock/saklama/hukuki koruma bu ağ geçidinde yoktur. Ayar yazmaları 501 **NotImplemented** döndürür. Bazı okumalar boş ayar veya ilgili ayarın bulunamadığını belirten hata döndürür. S3 değişmezliği veya hukuki koruma garantisi isteyen yazılımda bu uç noktayı seçmeyin.

Aynı dosya yoluna yüklemek AWS sürüm kimliği değil, başka **dosya.dev dosya sürümü** oluşturur. Çalışma alanının varsayılan geçmiş tavanı 10 sürümdür. Pozitif bir sınır ayarlanmışsa bu sınırı aşan sürümler silinir. Ücretsiz sahiplerde eski sürümler yedi günlük saklama işlemine tabidir. Kurtarmak için asılları saklayın. Silinebilen bir nesne için silme isteği, nesne zaten yoksa da 204 döndürür. Mevcut dosyayı çöp kutusuna taşıyıp paylaşımlarını geçersiz kılar. Çöp kalıcı olarak silinene kadar depolama alanı kullanır. Sahibin etkin planına göre ücretsiz planda yedi, diğerlerinde 30 gün saklanır. Kalıcı olarak silinen baytlar ve geçersiz erişim bilgileri istemciyi yeniden bağlayarak kurtarılamaz.

## Sorun giderme

| Sonuç | Kontrol veya düzeltme |
| --- | --- |
| `InvalidAccessKeyId` / `The access key ID does not exist` | S3 erişim kimliğini doğrulayın. Süresi dolmuş, geçersiz kılınmış ve geçersiz anahtarlar reddedilir. |
| `SignatureDoesNotMatch` / `The request signature does not match` | Eşleşen gizli anahtarı ve tam imzalanan adres/yolu kontrol edin. Eski isteği bırakıp istemciye yeniden imzalatın. |
| `AccessDenied` / `This API key is not permitted to use the S3 gateway` | Protokollerinde S3 olan anahtar oluşturun. |
| `This API key is pinned to a different workspace` | Anahtarın bağlı olduğu alanla eşleşen kova kimliğini kullanın. |
| `This role is not permitted to use the S3 gateway` | Çalışma alanı sahibi/yöneticisi rolün S3 erişimini incelemeli. |
| `Upload not allowed`, `Creating folders is not allowed` veya `Object is locked` | İşlemi rol izinleri ve hedef durumuyla eşleştirin. |
| `EntityTooLarge` veya `QuotaExceeded` | Yeniden denemeden dosya boyutu, depolama alanı ve belirlenen anahtar/rol sınırlarını inceleyin. |
| 429 XML `SlowDown` | Anahtar/rol kullanım denetimi isteği veya aktarımı reddetti. Message açıklamasını okuyun. Varsa Retry-After süresine uyun. Eşzamanlılık hatasında paralelliği azaltın. Bayt hakkı için sıfırlanma veya izinli sınır değişimi gerekir. |
| 429 JSON `{"ok":false,"error":"Too many requests"}` | Bağımsız giriş sınırına ulaşıldı: kişi başına dakikada 600, IP başına 1.200 istek. Retry-After sonuna kadar bekleyin. Sıklığı azaltıp aynı kişi/IP’yi kullanan işleri farklı zamanlara yayın. |

Kimlik doğrulama; protokol, anahtar koşulları, kullanım, bağlı çalışma alanı, üye/kök klasör ve rol denetimlerinden önce gelir. Bir hatayı düzeltmek diğerini ortaya çıkarabilir. Farklı işlem hatasını gizlemek için kısıtlı anahtarı genişletmeyin.

## Beklenen sonuç

İstemci kopyalanan çalışma alanı kovasına SigV4 yol tabanlı isteklerle ulaşır. Örneğin hedefi Dosyalar’da görünür. Ayrı indirilen baytları asılla eşleşir. Bunu kontrol etmeden kayıtlı bağlantı adı veya başarılı oturum açma kurulumun tamamlandığını göstermez.

## İlgili kılavuzlar

- [Ayrı profille AWS CLI örneğini çalıştırma](/integrations/s3-aws-cli-connect)
- [İmza ve istek zamanı hatalarını düzeltme](/integrations/s3-fix-signature-time-error)
- [Anahtarın protokol kısıtlarını ayarlama](/developers/api-key-protocols)
