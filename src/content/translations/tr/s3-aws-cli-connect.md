---
{
  "articleId": "hc-s3-aws-cli-connect",
  "locale": "tr",
  "revision": 3,
  "title": "AWS CLI’yi dosya.dev S3’e bağlayın",
  "summary": "dosya.dev’in yol tabanlı S3 uç noktası için ayrı AWS CLI profili ayarlayın. Tek örneği güvenle listeleyin, yükleyin, indirin, karşılaştırın ve temizleyin.",
  "category": "integrations",
  "articleSlug": "s3-aws-cli-connect",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde yerel kod tabanı uygulaması ve testlerle incelendi. Yerel kanıtlar: apps/web/src/pages/integrations/s3.tsx; apps/web/src/lib/integrations.ts; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/web/src/components/api-keys/api-keys-section.tsx; apps/api/src/pages/api/me/api-keys/s3-credentials.ts; apps/api/src/lib/api-key-limits.ts; apps/api/src/pages/s3/[...path].ts; apps/api/src/lib/s3/auth.ts; apps/api/src/lib/s3/router.ts; apps/api/src/lib/s3/operations/list-objects.ts; apps/api/src/lib/s3/operations/put-object.ts; apps/api/src/lib/s3/operations/head-object.ts; apps/api/src/lib/s3/operations/get-object.ts; apps/api/src/lib/s3/operations/delete-object.ts; apps/api/src/lib/s3/operations/subresources.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/lib/usage/plan-limits.ts; src/pages/developer/s3.astro. Resmî kaynaklar: https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html; https://docs.aws.amazon.com/cli/latest/topic/s3-config.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-options.html; https://docs.aws.amazon.com/cli/latest/reference/s3api/list-objects-v2.html; https://docs.aws.amazon.com/cli/latest/reference/s3api/put-object.html; https://docs.aws.amazon.com/cli/latest/reference/s3api/get-object.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-returncodes.html. AWS CLI dış komutları kaynaktan türetildi ve belirtilen yerlerde geçici yerel test verileriyle kontrol edildi. Üretim erişim bilgisi veya uzaktan yazma kullanılmadı. Mevcut görseller asıl doğrulama kapsamını korur. Ek resmî kaynak kontrolü: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-envvars.html. İnceleme düzeltmesi: Önceki çizim, güncel kılavuzu izleyen kaynaktan türetilmiş akış şemasıyla değiştirildi. İki 1200x675 tema, metin kırpılması ve dar sayfa/tam boyut davranışı açısından incelendi. Şemalar komut aşamalarını gösterir, uydurma uygulama arayüzü değildir. İstek sınırlama yanıtı kanıtları: apps/api/src/lib/rate-limit.ts; apps/api/src/lib/usage/enforce.ts.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "AWS CLI S3 uyumlu uç nokta",
    "AWS profili",
    "yol tabanlı adresleme",
    "dosya.dev S3 yüklemesi"
  ],
  "sourceRevision": 5,
  "sourceHash": "ec15179628673dcc7855143ff06c5a6d4e982e108272cf33b6311feed7af82f3"
}
---
Normal AWS erişim bilgilerinizi değiştirmeden dosya.dev S3’ü denemek için ayrı adlandırılmış AWS CLI profili kullanın. Bu akış bir çalışma alanını listeler, benzersiz adlı metin dosyası yükleyip indirir ve baytlarını kontrol eder. Küçük dosya testini kolay incelemek için doğrudan `s3api` çağrıları kullanır.

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" alt="Akış şeması: ayrı AWS profili ayarlama, çalışma alanı kovasını listeleme, yeni örneği yükleyip inceleme, indirip baytlarını karşılaştırma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Akış şeması: ayrı AWS profili ayarlama, çalışma alanı kovasını listeleme, yeni örneği yükleyip inceleme, indirip baytlarını karşılaştırma. <a class="process-diagram-full" href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

[AWS’nin platform kurulum yönergeleriyle](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html) AWS CLI v2 kurup `aws --version` çalıştırın. Aşağıdaki örnekler macOS/Linux POSIX söz dizimidir. `aws` komutları PowerShell’de de çalışır. Yerel `printf`, `cmp` ve `$?` kontrollerini karşılıklarıyla değiştirin.

İlgili dosya.dev çalışma alanında **Entegrasyonlar → S3** açıp **Bucket** kimliğini kopyalayın. Uç nokta `https://api.dosya.dev/s3`, bölge `us-east-1`, adresleme **path** şeklindedir. WebDAV `All/` öneki yoktur. Kök klasöre bağlı anahtarda nesne anahtarları kökün altından başlar. İçine yazmak için `AnchorName/aws-check.txt` değil `aws-check.txt` kullanın.

**Profil → API anahtarları → Yeni API anahtarı** yolundan erişim bilgisi hazırlayın. Üç test için **Tam erişim**, ilgili **Çalışma alanı** ve **Kısıtlamalar ve geçerlilik süresi → Protokoller → Yalnızca seçtiklerim** altında **S3 ağ geçidi** seçin. Oluşturup satırı genişletin, **S3 kimlik bilgileri → Etkinleştir** seçin. Kutudan **Erişim anahtarı kimliği** ve **Gizli erişim anahtarı** kopyalayın. `dos_…` belirteci AWS CLI gizli anahtarı değildir. S3 gizli anahtarı yalnızca oluşturulurken gösterilir. **Etkin · göster** gizli anahtarı sonradan getiremez. Kaybolursa anahtarı/çifti değiştirip istemcileri yeni anahtara geçirin, sonra eskiyi geçersiz kılın.

Rolünüz S3, dosya listeleme, yükleme ve indirmeye izin vermeli. Yeni iç içe önek, klasör oluşturmayı da gerektirir. Ücretsiz plan hakları içinde kullanılabilir. Ücretsiz hesapta üç, genel olarak 20 API anahtarı sınırı vardır. Açık erişim/kullanım kısıtları her komutta geçerlidir.

## Adımlar: ayrı bir özel profil ayarlayın

1. **Henüz bulunmayan profil seçin.** Burada `dosya-help-check` kullanılır. Önce `aws configure list-profiles` kontrol edin. Profil zaten bir bağlantıya aitse başka adı her yerde tutarlı kullanın.
2. **Çifti etkileşimli girin.** Çalıştırın:

```sh
aws configure --profile dosya-help-check
```

İstemlerde oluşan S3 erişim kimliğini, S3 gizli anahtarını, `us-east-1` ve `json` girin. Bilgileri komut argümanı olarak yapıştırmayın. Oluşan dosyaları depoya göndermeyin. İstem, gizli anahtarı komut geçmişine yazmayı önler ama kayıt alınan terminal oturumunda çalıştırmayın. AWS CLI ayarlaması istemin gizleneceğini garanti etmez.

AWS CLI çifti varsayılan olarak `~/.aws/credentials`, ayarları `~/.aws/config` içinde saklar. Windows’ta da kullanıcı ana dizininizdedir. Bunlar şifreli parola kasası değil yerel dosyalardır. Özel Unix hesabında ayarladıktan sonra erişimlerini kısıtlayın:

```sh
chmod 600 ~/.aws/credentials ~/.aws/config
```

3. **Bu profilde S3 yol tabanlı adreslemeyi ayarlayın.** Yalnızca bu profilin ayarı değişir:

```sh
aws configure set s3.addressing_style path --profile dosya-help-check
aws configure get region --profile dosya-help-check
aws configure get s3.addressing_style --profile dosya-help-check
```

`us-east-1` ve `path` bekleyin. Aşağıdaki her uzak komut `--endpoint-url` değerini açıkça verir. Atlarsanız istek dosya.dev yerine AWS’ye gidebilir. Bu bilgileri doğrulamak için STS kimlik komutu çalıştırmayın. dosya.dev AWS STS değil, S3 ağ geçidi sunar.

4. **Seçili kaynakları özel olarak kontrol edin.** `aws configure list --profile dosya-help-check` çalıştırın. Adı açıkça belirtilen bu profil akışında erişim bilgileri ortak erişim dosyasından, bölge profil ayarından gelmeli. `--profile` kullanmayan komutlar başka çözümleme yoluyla ortam erişim bilgilerini seçebilir. Her testte profil seçeneği kalsın. Liste çoğu karakteri gizlese de çıktısı özel tanılama bilgisidir. [AWS erişim bilgisi önceliğine](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html) bakın.

## Adımlar: örneği listeleyin, yükleyin ve indirin

Her yerde `ws_example` yerine kopyalanan çalışma alanı kimliğini yazın. `aws-check-20261014-unique.txt` yerine kullanılmadığını doğruladığınız yeni ad koyun. Geçici yerel klasörden çalıştırın. Önemli mevcut anahtar seçmeyin. PUT, içeriğini yeni dosya.dev sürümüyle değiştirebilir.

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api list-objects-v2 --bucket ws_example --max-keys 10 --no-paginate
printf 'Dosya AWS CLI connection check\n' > ./aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api put-object --bucket ws_example --key aws-check-20261014-unique.txt --body ./aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api head-object --bucket ws_example --key aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api get-object --bucket ws_example --key aws-check-20261014-unique.txt ./aws-check-downloaded.txt
cmp ./aws-check-20261014-unique.txt ./aws-check-downloaded.txt
```

`--max-keys 10 --no-paginate` tek küçük liste sayfası ister. İzinli boş kökte Contents bulunmaması geçerlidir. Bu, başka sayfa olmadığını kanıtlamaz. Büyük listelerde sayfalama izlenmeli. Ağ geçidi bir sayfayı 1.000 kayıtla sınırlar.

PUT genelde **ETag** içeren JSON verir. HEAD **ContentLength** içerir. GET hedef dosyayı yazıp yanıt üstverisini gösterir. Yukarıdaki örnek satır, yeni satırla 31 bayttır. Yeni indirme adı da seçin. Mevcut yerel çıktı üzerine yazılabilir. `cmp` aynı dosyalarda çıktı vermez, sıfırla çıkar. PowerShell’de `(Get-FileHash ./source.txt).Hash` ile `(Get-FileHash ./download.txt).Hash` karşılaştırın. Her yerel AWS komutundan hemen sonra `$LASTEXITCODE` inceleyin. POSIX’te hemen `echo $?` kullanın. Sonraki komut durumu değiştirir.

dosya.dev **Dosyalar** bölümünde aynı ad ve boyutu seçili çalışma alanında veya anahtar kökünde doğrulayın. CLI'nin sıfır çıkış kodu ve eşleşen indirilen baytlar bağlantı testidir. Çok parçalı ETag’ler sıradan MD5 özetleri değildir. Bu işlem hiçbir alıcıya herkese açık bağlantı vermez.

## Beklenen sonuç ve bilinçli temizlik

Kovayı doğrudan listeleyebilen, örneğin indirilen baytlarının doğrulandığı ayrı profiliniz olur. Profili yalnızca kullanacaksanız, erişim dosyaları özel kalacak şekilde saklayın.

**Yalnızca bu bilinen örneği** kaldırmak için kova/anahtarı tekrar inceleyip çalıştırın:

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api delete-object --bucket ws_example --key aws-check-20261014-unique.txt
```

DeleteObject, var olmayan anahtarda da 204 döndürür. Sessiz sonucu nesnenin önceden var olduğuna kanıt saymayın. Gerçek silme dosyayı dosya.dev çöp kutusuna taşıyıp paylaşımları geçersiz kılar. Hemen depolama alanı boşaltmaz. Kalıcı temizlik, sahibin etkin planında ücretsiz yedi, ücretli 30 gün saklama süresini izler. Kalıcı silme kurtarılabilir baytları yok eder.

Bağlantıyı kaldırmak için ayrı API anahtarında **Geçersiz kıl** kullanın. Geri alınamaz, S3 çiftini de kapatır ama bulut verinizi kaldırmaz. Doğru profili düzenlediğinizi kontrol edip yerel erişim dosyasından yalnızca `[dosya-help-check]`, ayarlardan `[profile dosya-help-check]` bloğunu kaldırın. Ortak AWS ayar dosyalarını silmeyin. Yerel örnekleri gereken incelemelerden sonra silin.

## Sorun giderme

**AccessDenied: listeleme veya indirmede.** Yalnızca yükleme yetmez. Anahtarın izin kapsamını, S3 protokolünü, bağlı çalışma alanını, üye rolünü, adres ve etkin saat kısıtlarını kontrol edin. S3 kök listelemesi WebDAV koleksiyon adları değil normal dosya yollarını kullanır.

**SignatureDoesNotMatch.** Kimlik ve gizli anahtarın aynı S3 kutusundan geldiğini doğrulayın. İstemci, gerçekten gönderdiği uç nokta, bölge ve yolu imzalamalı. Vekil yol değişimi veya sarmalayıcının başka profil seçmesi, doğru kayıtlı profili de hataya düşürebilir.

**Kullanım veya giriş sıklığı sınırı.** 429 XML **SlowDown**, anahtar/rol kullanım denetiminden gelir. Message alanındaki mesajı okuyun. Varsa Retry-After süresine uyun. Eşzamanlılık reddinde paralel aktarımı azaltın. Yeniden denemek bayt hakkını yenilemez. Ayrı giriş sınırı, kişi başına 600 veya IP başına 1.200 istek/dakika bütçesi bitince Retry-After ile 429 JSON **{"ok":false,"error":"Too many requests"}** döndürür. Süreyi bekleyin. Çok istek yapan işleri farklı zamanlara yayın. Çalışma alanı depolama/dosya ilkeleri ve günlük veri çıkışı ayrı sınırlardır.

**Yedekleme istemcisi kova sürümleme veya Object Lock istiyor.** Bu AWS ayarları burada desteklenmez. Yol tabanlı adresleme bunları sağlamaz. Aynı adlı yüklemeler AWS S3 sürüm kimliklerini değil dosya.dev geçmişini kullanır. Varsayılan 10 sürüm, fazlayı silme ve ücretsiz sahiplerde yedi günlük eski sürüm saklaması geçerlidir. Bağımsız asılları koruyun.

Tam erişim bilgilerini, imzalı istek URL’lerini veya gizlenmemiş `--debug` çıktısını herkese açık sorun kaydına koymayın. Saat ve önceden imzalamaya özel retler için ilgili imza-zaman kılavuzuna bakın.

## İlgili kılavuzlar

- [S3 ayarları, işlem desteği ve izin hataları](/integrations/s3-connect)
- [S3 istek imzalama ve geçerlilik süresi sorunlarını çözme](/integrations/s3-fix-signature-time-error)
- [AWS CLI ayarları başvuru kaynağı](https://docs.aws.amazon.com/cli/latest/topic/s3-config.html)
