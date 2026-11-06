---
{
  "articleId": "hc-s3-fix-signature-time-error",
  "locale": "tr",
  "revision": 1,
  "title": "S3 imza zamanı hatasını düzeltin",
  "summary": "S3 imza uyuşmazlığıyla önceden imzalanmış URL süresini ayırt edin. İmzalayan makinenin saatini kontrol edip yeni imzalı salt okunur istek deneyin.",
  "category": "integrations",
  "articleSlug": "s3-fix-signature-time-error",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde yerel kod tabanı uygulaması ve testlerle incelendi. Yerel kanıtlar: apps/api/src/lib/s3/auth.ts; apps/api/src/lib/s3/auth.presign-expiry.unit.test.ts; apps/api/src/lib/api-key-auth.ts; apps/api/src/pages/s3/[...path].ts; apps/api/src/lib/s3/xml.ts; apps/api/src/lib/s3/operations/list-objects.ts; apps/web/src/pages/integrations/s3.tsx; apps/web/src/components/api-keys/api-keys-section.tsx; apps/api/src/pages/api/me/api-keys/s3-credentials.ts. Kod incelemesi, RequestTimeTooSkewed kodu veya normal üstbilgi/gelecek tarihli ön imza saat sapması toleransı uygulanmadığını doğrular. Resmî kaynaklar: https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-troubleshooting.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html; https://docs.aws.amazon.com/cli/latest/topic/s3-config.html; https://support.apple.com/guide/mac-help/set-the-date-and-time-mchlp2996/mac; https://learn.microsoft.com/windows-server/networking/windows-time-service/windows-time-service-tools-and-settings; https://www.freedesktop.org/software/systemd/man/latest/timedatectl.html. Dış komutlar kaynaktan türetildi. Belirtilen yerlerde geçici yerel test verileriyle kontrol edildi. Üretim erişim bilgisi veya uzaktan yazma kullanılmadı. Mevcut görseller asıl doğrulama kapsamını korur. Ek resmî kaynak kontrolleri: https://github.com/systemd/systemd/blob/main/man/timedatectl.xml; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-envvars.html. İnceleme düzeltmesi: Önceki çizim, güncel kılavuzu izleyen kaynaktan türetilmiş akış şemasıyla değiştirildi. İki 1200x675 tema, metin kırpılması ve dar sayfa/tam boyut davranışı açısından incelendi. Şemalar komut aşamalarını gösterir, uydurma uygulama arayüzü değildir. Kaynak düzeltmesi, 2026-10-22 tarihinde apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/kv-cache.ts ve apps/help/src/content/articles/revoke-api-key.md üzerinden dar kapsamda kontrol edildi: kayıp sır ile sızıntı şüphesi ayrıldı, sızıntıda geçersiz kılmaya öncelik verildi ve belgelenmiş önbelleğe yayılma sınırlaması korundu. Tam makale inceleme tarihi ve mevcut görseller asıl kapsamını korur. Erişim bilgisi değiştirilmedi; uzak istek çalıştırılmadı.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3 RequestTimeTooSkewed hatasını düzeltme",
    "SignatureDoesNotMatch hatası",
    "önceden imzalanmış URL süresi doldu",
    "S3 saat ve imzalama"
  ],
  "sourceRevision": 6,
  "sourceHash": "b79a5f8a8d71fac20fa3c7435580aecf2ef753a4f4595b94def06bfca46f575a"
}
---
Saat veya erişim bilgilerini değiştirmeden S3 yanıtının tam **Code** ve **Message** alanlarını okuyun. `RequestTimeTooSkewed`, `SignatureDoesNotMatch` ve süresi dolmuş önceden imzalanmış URL farklı hatalardır. Güncel dosya.dev ağ geçidi aşağıdaki son iki durumu üretir. `RequestTimeTooSkewed` yanıtını veya belgelenmiş normal istek saat sapması toleransını **uygulamaz**.

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" alt="Akış şeması: imza uyuşmazlığını URL süresinden ayırma, gerçek imzalayanı kontrol etme, yeni istek oluşturma ve salt okunur kova listesi deneme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Akış şeması: imza uyuşmazlığını önceden imzalanmış URL süresinden ayırın. Gerçek imzalayanı kontrol edip yeni istek oluşturun. Salt okunur kova listelemesini deneyin. <a class="process-diagram-full" href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce: gerçek hatayı belirleyin

Hatalı tek işlemin durumunu, gizli bilgileri çıkarılmış XML Code/Message değerlerini, istemci sürümünü ve gerçek uç nokta sunucusu/yolunu kaydedin. dosya.dev kimlik doğrulama XML’i **RequestId** içerir (şu anda `0`). Tanılama sunucu saati veya en fazla sapma alanı garanti edilmez. Paylaşacağınız her şeyden Authorization, S3 sırları ve önceden imzalanmış URL’nin tüm sorgusunu kaldırın.

| Yanıt | Güncel dosya.dev uygulamasındaki anlamı |
| --- | --- |
| 403 `SignatureDoesNotMatch` / `The request signature does not match` | Yeniden hesaplanan SigV4 imzası farklı. Sır eşleşmesini veya imzalı verinin değişmesini inceleyin. Bu mesaj tek başına yanlış saati kanıtlamaz. |
| 403 `AccessDenied` / `Request has expired` | Önceden imzalanmış istekte imzalı zaman damgası ve belirtilen geçerlilik süresi aşılmış. |
| 400 `InvalidRequest` / `X-Amz-Expires is required for presigned requests` | Sorguyla doğrulanan istekte zorunlu geçerlilik süresi eksik. |
| 400 `InvalidRequest` / `X-Amz-Expires must be an integer between 1 and 604800 seconds` | Belirtilen süre geçersiz. Düzenlemek yerine yeniden oluşturun. |
| 400 `InvalidRequest` / `Invalid X-Amz-Date` | Önceden imzalanmış tarih, ayrıştırıcının `YYYYMMDDTHHMMSSZ` biçiminde değil. |
| 403 `AccessDenied` / `Missing X-Amz-Date` | İmzalı üstbilgi isteğinde zaman damgası yok. |
| 403 `InvalidAccessKeyId` | Erişim kimliği geçersiz, geçersiz kılınmış, süresi dolmuş veya kullanılamıyor. Saati düzeltmek anahtarı geri getirmez. |

Doğrulanan ön imza süresi **1–604.800 saniye (yedi gün)** aralığındadır. Sunucu geçerlilik süresinin tam dolduğu anı kabul eder, sonrasındaki her anı reddeder. Güncel üstbilgi doğrulamasında genel “±5/15 dakika” denetimi yoktur. Ön imza kodu da gelecek tarihli saat sapması aralığı sunmaz. Eski üstbilgi imzasının kullanılabilir kalacağına güvenmeyin. AWS toleransını burada varsaymayın. Her yeniden denemede yeni istek oluşturun.

İstemci **RequestTimeTooSkewed** bildiriyorsa isteğin AWS’ye, başka hizmete veya vekile değil gerçekten `api.dosya.dev/s3` adresine gittiğini kontrol edin. İstemcinin açıklaması farklı alt yanıtı özetliyor olabilir. [AWS sorun giderme kılavuzu](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-troubleshooting.html) AWS imzalama saat hatalarını açıklar. dosya.dev’in zaman ilkesini tanımlamaz.

## Adımlar: imzalayan makinenin saatine bakın

1. Aynı imzalı veriyi tekrar göndermesin diye hatalı otomatik işi duraklatın. İmzanın bilgisayarınızda, konteynerde, derleme çalıştırıcısında veya uygulama sunucusunda mı oluşturulduğunu belirleyin. Tarayıcı saatini düzeltmek başka yerde oluşturulan imzayı düzeltemez.
2. O sistemin UTC saatini inceleyin. Şu komutlar yalnızca saati/durumu gösterir, makineyi değiştirmez:

```sh
# macOS or Linux
 date -u '+%Y-%m-%dT%H:%M:%SZ'
# Linux systems that use systemd (not every container has it)
 timedatectl status
```

```powershell
# Windows PowerShell
(Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ')
w32tm /query /status
```

3. Kuruluşunuzun kullandığı güvenilir saat kaynağıyla karşılaştırın. UTC her saat diliminde aynı anı temsil eder. Yalnızca gösterim bölgesini değiştirmek saati senkronize etmez. Sunucunun HTTP Date üstbilgisi büyük farkları gösterebilir ama yetkili saat senkronizasyon hizmeti değildir. Vekil/önbellek nedeniyle yanıltabilir.
4. Saat yanlışsa işletim sisteminin desteklenen otomatik saat ayarını veya yöneticinizin saat hizmetini kullanın. macOS Tarih ve Saat otomatik tarih/saat ayarını, Windows Tarih ve saat senkronizasyon kontrollerini sunar. systemd Linux’ta NTP durumunu kontrol edin. Yönetilen cihaz, sanal makine ve konteynerler için ana makine yöneticisi gerekebilir. Değişiklikten sonra UTC çıktısını tekrar doğrulayın.

Komutlar platformunuzda hizmet veya izin gerektirebilir. Hatalı `timedatectl` veya `w32tm` komutu, dosya.dev erişim bilgilerinin geçersizliğini kanıtlamaz. HTTPS doğrulamasını kapatmadan veya anahtar izinlerini genişletmeden imzalayanın saatini senkronize tutun.

## Adımlar: yeni imzalı salt okunur test yapın

Doğru ayarlanmış AWS CLI v2 profili kullanın. Burada adı `dosya-help-check`. **S3** erişim kimliği/sır çiftini içermeli. `us-east-1` ve `s3.addressing_style` değeri `path` olmalı. **Profil → API anahtarları** bölümünü açıp S3 etkin anahtarı genişletin. **S3 kimlik bilgileri → Etkinleştir** seçin. Sır yalnızca oluşturma kutusunda bulunur. Tanılama için çalışma alanına bağlı, S3 ağ geçidine izin veren **Salt okunur** anahtar kullanın. Çalışma alanı rolünüz de S3 ve listelemeye izin vermeli.

Sırrı komut argümanı yapmayın. Profili `aws configure --profile dosya-help-check` ile etkileşimli ayarlayın. İlgisiz mevcut profilin üzerine asla yazmayın. Yol tabanlı adreslemeyi `aws configure set s3.addressing_style path --profile dosya-help-check` ile ayarlayın. Aşağıdaki `ws_example` yerine **Entegrasyonlar → S3** bölümündeki **Bucket** değerini koyun:

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api list-objects-v2 --bucket ws_example --max-keys 1 --no-paginate
```

Bu komutu çalıştırmak yeni bir isteğin imzalanmasını sağlar. Kayıtlı önceden imzalanmış URL’ye yeniden dene demek bunu yapmaz. Tek sayfalık liste ve sıfır CLI çıkış kodu bekleyin. Boş konumda Contents olmayabilir. Salt okunur liste dosya yazmaz veya silmez. Sonuç protokol, rol, IP, etkin saat veya kullanım reddine dönerse saat/imza belirtisi çözülmüştür ama erişim ayarı ayrıca düzeltilmeli. Anahtar rolünüzü aşamaz. Yalnızca imza düzeltmek için plan yükseltmek gerekmez. Anahtar sayısı sınırları ve normal plan kullanım kuralları geçerlidir.

## Önceden imzalanmış bağlantılar, vekiller ve imza uyuşmazlığı

**URL’nin süresi doldu.** URL’yi oluşturan güvenilir uygulamadan, imzalayanın saati düzeldikten sonra yenisini isteyin. `X-Amz-Expires` uzatmayın, `X-Amz-Date` yeniden yazmayın veya parametreleri elle çıkarmayın. Bu değerler imzaya dâhildir. Önceden imzalanmış URL, erişim bilgisi taşıyan bağlantıdır. Yalnızca amaçlanan alıcıyla paylaşın, herkese açık tanılamaya asla yapıştırmayın. Yenileme kalıcı dosya.dev paylaşımı değil, yeni URL verir. Bağlı erişim bilgisini geçersiz kılmak erişimi de kaldırır.

**Saat doğru ama SignatureDoesNotMatch sürüyor.** `DOSYA…` kimliğini o anahtar için oluşturulan sırla eşleştirin. Uç noktada `/s3` olmalı, yol tabanlı adresleme açık olmalı. İmzalı yöntem, nesne yolu, kodlanmış sorgu, Host ve gövde özeti üstbilgileri değişmeden ulaşmalı. İmzalı parçayı değiştiren vekil imzayı bozabilir. Hatalı gerçek işin seçtiği profili kontrol edin. Açık `--profile` seçeneği olmayan komutlar ortam erişim bilgilerini seçebilir. Amaçlanan kaynakları `aws configure list --profile dosya-help-check` ile özel olarak inceleyin.

**Önbellekten veya yeniden gönderilen istek.** İşin kayıtlı Authorization üstbilgilerini veya önceden imzalanmış URL’leri yeniden kullanmasını kapatın. SDK her isteği gönderirken imzalasın. Aynı baytları göndermek eski geçerlilik süresini korur. Doğrudan erişimle vekili atlarsanız farklı sunucular arasında tek imza taşımayın. Her yolda yeni imzayla davranışı karşılaştırın.

**Sır kayıp veya sızmış.** S3 **Etkin · göster** sırrı geri getiremez. Sır kayıpsa ama sızıntı şüphesi yoksa yeni erişim bilgileri oluşturun, ilgili imzalayanı güncelleyin, yenisini doğrulayıp eski anahtarı geçersiz kılın. Sızıntı şüphesinde önce açığa çıkan API anahtarını geçersiz kılın; istemcilerin geçici olarak çalışmamasını kabul edin. Yenisini denerken eskiyi açık tutmayın. Geçersiz kılma geri alınamaz; o anahtar/çifti kullanan tüm istemcileri etkiler, bulut dosyaları korunur. Geçersiz kılmada önbellek temizliği başlar; başka yalıtılmış çalışma örnekleri veya uç önbellekleri izni geçici olarak koruyabilir. Zararsız salt okunur istekle eski erişim bilgisinin reddedildiğini doğrulayın. Tek istek hatalı diye diğer istemcilerin anahtarlarını yenilemeyin.

## Beklenen sonuç

Yeni oluşturulan salt okunur istek doğru dosya.dev kovasında çalışır veya ayrıca incelenebilen tam erişim reddi döndürür. İmzalamanın çalıştığını anlamak için veri değişikliği gerekmez. Düzeltilen imzalayanı, uç noktayı ve zaman damgasını özel bir kayıtta saklayın. Sonraki zamanlanmış iş aynı ayarı kullansın.

## İlgili kılavuzlar

- [AWS CLI profili ve aktarım testi](/integrations/s3-aws-cli-connect)
- [S3 bağlantı alanları ve izin sınırı](/integrations/s3-connect)
- [Diğer S3 erişim sorunlarını giderme](/troubleshooting/s3)