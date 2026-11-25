---
{
  "articleId": "hc-s3-permissions",
  "locale": "tr",
  "revision": 3,
  "title": "S3 erişim bilgilerini kısıtlayın ve erişimi doğrulayın",
  "summary": "S3 erişim bilgisini izin, protokol, çalışma alanı, klasör, adres, saat ve kullanımla sınırlayın. İzinli ve reddedilen nesne işlemlerini doğrulayın.",
  "category": "developers",
  "articleSlug": "s3-permissions",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde kaynak kodu incelendi. API anahtarı kontrolleri, S3 erişim bilgisi oluşturma, rol denetimleri, kök klasörler, izin kapsamı hataları, uç nokta ayarları ve istek sınırları apps/web/src/components/api-keys/create-key-dialog.tsx; apps/web/src/components/api-keys/api-keys-section.tsx; apps/web/src/lib/api-keys.ts; apps/web/src/pages/integrations/s3.tsx; apps/web/src/lib/integrations.ts; apps/api/src/pages/api/me/api-keys/s3-credentials.ts; apps/api/src/pages/s3/[...path].ts; apps/api/src/lib/s3/auth.ts; apps/api/src/lib/s3/operations/list-objects.ts; apps/api/src/lib/s3/operations/get-object.ts; apps/api/src/lib/s3/operations/put-object.ts; apps/api/src/lib/s3/operations/delete-object.ts ve apps/api/src/lib/s3/operations/scope.upload-cannot-read.unit.test.ts içinde doğrulandı. Yalnızca yerel kod tabanı kanıtı kullanıldı. Üretime istek gönderilmedi. Kaynak düzeltmesi, 2026-10-22 tarihinde apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/usage/enforce.ts ve apps/api/src/pages/s3/[...path].byte-metering.unit.test.ts üzerinden dar kapsamda kontrol edildi: XML kullanım retleri ayrı JSON istek sınırlamasından ayrıldı, ağ geçidi kontrol sırası düzeltildi ve yeniden deneme yönlendirmesi ret nedenine bağlandı. Tam makale inceleme tarihi ve mevcut görseller asıl kapsamını korur. Uzak istek çalıştırılmadı.",
  "related": [
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-api-key-folder"
  ],
  "keywords": [
    "S3 izinleri",
    "S3 AccessDenied hatası",
    "klasörle sınırlı S3 anahtarı",
    "S3 salt okunur anahtarı",
    "en az izinli S3 erişim bilgileri"
  ],
  "sourceRevision": 7,
  "sourceHash": "aad2335dd6f30fedb2647875305c7ecf21f90ebc78760b5369779e0d3e0db641"
}
---
S3 isteği, erişim bilgisi ve çalışma alanına bağlı tüm sınırlardan geçmelidir. API anahtarı izni işlemi sınırlar. **Protokoller** S3 ağ geçidine izin vermeli. Çalışma alanı ve klasör ayarları konumu kısıtlar. İstekte bulunanın güncel çalışma alanı rolü erişimi daha da daraltabilir. Bilgilerin oluşturulması, sonraki rol veya üyelik değişimini geçersiz kılmaz.

## Adımlar

dosya.dev S3 için üç API anahtarı izni sunar:

| İzin | Amaçlanan S3 kullanımı | Bilerek reddedilen işlemler |
| --- | --- | --- |
| **Salt okunur** | Kova ve nesne listeleme, üstveri inceleme, nesne indirme. | Yükleme `API key scope 'read' cannot upload files` döndürür. Silme ve kopyalama da Tam erişim ister. |
| **Yalnızca yükleme** | Kayıtlı içeriği göstermeden yeni nesne ekleme. | Listeleme `API key scope 'upload' cannot list files`, okuma `API key scope 'upload' cannot download files` döndürür. |
| **Tam erişim** | Okuma, yükleme, kopyalama, desteklenen istemci işlemleriyle taşıma ve rol de izin veriyorsa silme. | Rol izinleri, kilitler, kök klasörler, kullanım sınırları ve çalışma alanı ilkesi geçerlidir. |

S3 nesnesini silmek dosya.dev dosyasını çöp kutusuna taşır ve 204 döndürür. Depolama alanını hemen boşaltmaz. Anahtarda **Tam erişim**, rolde nesne için `delete_own_files` veya `delete_any_file` olmalı. Çöpten kurtarma mümkün kalsa da `aws s3 rm` işlemini veri silen işlem olarak değerlendirin.

## Dar izinli anahtar oluşturun

1. [Profil → API anahtarları](https://app.dosya.dev/profile/api) sayfasında oturum açıp **Yeni API anahtarı** seçin.
2. **Ne için kullanılacak?** altında istemciye özel ad girin. **Hangi işlemleri yapabilir?** altında **Salt okunur**, **Yalnızca yükleme** veya **Tam erişim** seçin.
3. **Kısıtlamalar ve geçerlilik süresi** bölümünü genişletip **Nelere erişebilsin?** bölümünü açın.
4. **Protokoller** altında **Yalnızca seçtiklerim** seçip **S3 ağ geçidi** seçeneğini işaretleyin. S3 seçilmezse etkinleştirme **İzin verilmiyor**, ağ geçidi `This API key is not permitted to use the S3 gateway` gösterir.
5. Tam **Çalışma alanı** seçin. İstemci yalnızca klasör ve altını görecekse **Klasör** seçin. Seçili klasör anahtarın S3 kökü olur.
6. İstemcinin ihtiyaçları sabitse **İzin verilen IP aralıkları**, **Yalnızca haftalık zaman aralığında** veya **Ne kadar kullanabilsin?** altında sınırlar ekleyin. Kullanım alanının boş olması, anahtara özel bir sınır belirlenmediği anlamına gelir. Plan ve rol tavanları yine geçerli olabilir.
7. Geçerlilik süresi seçin. Anahtarı açıklayan cümleyi okuyup **Anahtar oluştur** seçin. Bir kez gösterilen `dos_` değerini saklayın.
8. Yeni anahtarı genişletin. **S3 kimlik bilgileri** yanında **Etkinleştir** seçin. Açılan görünümden `access_key_id` ve `secret_access_key` değerlerini saklayın. Gizli anahtar sonradan alınamaz.

S3 erişim bilgileri anahtarın izin kapsamını, erişimini, kaynak koşullarını, geçerlilik süresini ve kullanım sınırlarını devralır. Zaten varsa etkinleştirme `S3 credentials already exist for this API key. Delete and recreate to regenerate.` döndürür. API anahtarı oluşturulduktan sonra düzenlenemez. **Ayarları çoğalt** ile düzeltilmiş yeni anahtar oluşturup test edin, ardından eskiyi geçersiz kılın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" alt="API anahtarı izni ve klasör erişiminden izinli nesne testiyle reddedilen sınır testine giden en az izinli S3 akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Üretim verisini taşımadan önce gereken bir S3 işlemini ve anahtarın tanımlı sınırı dışındaki zararsız bir isteği doğrulayın. <a class="workflow-map-full" href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="dosya.dev Yeni API anahtarı: protokoller, çalışma alanı, klasör erişimi ve geçerlilik süresi kontrolleri." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>S3 ağ geçidini açıkça seçin. Sonra erişimi istemcinin ihtiyaç duyduğu en dar çalışma alanına veya klasöre bağlayın. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İstemciyi ayarlayın

`https://api.dosya.dev/s3` uç noktası, `us-east-1` bölgesi ve kova adı olarak çalışma alanı kimliğini kullanın. Görünen ad, kova kimliği değildir.

```bash
export AWS_ACCESS_KEY_ID='REPLACE_WITH_DOSYA_ACCESS_KEY_ID'
read -r -s -p 'S3 secret: ' AWS_SECRET_ACCESS_KEY
printf '\n'
export AWS_SECRET_ACCESS_KEY

DOSYA_WORKSPACE_ID='REPLACE_WITH_WORKSPACE_ID'
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 ls "s3://$DOSYA_WORKSPACE_ID/"
```

Kök klasöre bağlı anahtarda yollar seçilen klasörden başlar. Web uygulamasındaki tam klasör yolunu başa eklemeyin. Bu, kökün altında aynı adlı alt klasörü arar.

## Sınırın iki tarafını da deneyin

Gizli olmayan dosya ve seçili izin kapsamına uygun komutlar kullanın:

```bash
printf 'S3 permission check\n' > s3-permission-check.txt

# Upload test: suitable for Upload only or Full access.
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 cp s3-permission-check.txt "s3://$DOSYA_WORKSPACE_ID/tests/s3-permission-check.txt"

# Read test: suitable for Read only or Full access.
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 cp "s3://$DOSYA_WORKSPACE_ID/tests/s3-permission-check.txt" ./received.txt
```

Ardından reddedilmesi gereken zararsız istek gönderin. Yalnızca yükleme anahtarıyla listeleyin, salt okunurla yükleyin, bağlı anahtarda başka çalışma alanı kimliği kullanın veya kök klasörün dışındaki aynı düzeyde bir yolu isteyin. HTTP 403 ve `AccessDenied` içeren S3 XML hatası bekleyin. Başka alan denemesi `This API key is pinned to a different workspace` döndürür.

Çalışma alanı rolü **S3 ağ geçidini kullan** iznini içermeli. Nesne listeleme dosya sayfası erişimi, indirme `download_files`, yükleme `upload_files`, eksik yol klasörlerini otomatik oluşturma `create_folders` ister. İlgili retler `This role is not permitted to use the S3 gateway`, `This role cannot list files`, `Download not allowed`, `Upload not allowed` ve `Creating folders is not allowed` içerir.

Ayrı istek sınırları, kişi başına dakikada 600, IP başına 1.200 isteğe izin verir. Ağ geçidi bunlardan önce anahtar ve rol için belirlenen istek kullanım sınırlarını kontrol eder. Anahtar veya rol kullanım reddi, XML `SlowDown` ve `Retry-After` ile HTTP `429` döndürür. Ayrı istek sınırları, JSON `{"ok":false,"error":"Too many requests"}` ve `Retry-After` ile HTTP `429` döndürür. Yanıt nedenini okuyup `Retry-After` süresine uyun; eşzamanlılık reddinde eşzamanlı aktarımları azaltın. Beklemek veya geçerli erişim bilgisini değiştirmek tükenmiş bayt hakkını yenilemez.

## Geçerlilik süresi, kök klasör ve geçersiz kılma

Süresi dolan API anahtarı kimlik doğrulayamaz veya S3 erişim bilgisi oluşturamaz. Seçili kök çöpe taşınır veya kaldırılırsa istek `This API key's anchor folder is no longer available` ile reddedilir. Sonradan başka klasöre kısıtlanan üye, izinli alt ağacı dışında anahtar kökü kullanamaz.

API anahtarını geçersiz kılmak taşıyıcı belirteci ve bağlı S3 anahtarının kimlik doğrulamasını durdurur. Geri alınamaz. Yedekleme veya otomasyonun kullandığı bilgiyi kaldırmadan S3 istemcisini denenmiş yeni bilgiyle güncelleyin. Yüklenmiş dosyalar dosya.dev’de kalır. Geçersiz kılma bunları silmez veya geri çekmez.

## Beklenen sonuç

Gereken işlem seçili kova ve klasörde çalışır. Planlanan kapsam dışı veya yanlış kapsamlı istek `AccessDenied` döndürür. Satırda izin, S3 protokolü, erişim, geçerlilik süresi ve son kullanım görünür. Böylece anahtar bağımsız incelenip geçersiz kılınabilir.

## İlgili kılavuzlar

- [S3 uyumlu bir istemci bağlayın](/integrations/s3-connect)
- [Okuma, yükleme veya tam izin seçme](/developers/api-key-scopes)
- [Anahtarı tek klasöre bağlama](/developers/api-key-folder-access)