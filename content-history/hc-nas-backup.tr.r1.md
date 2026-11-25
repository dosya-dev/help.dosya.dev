---
{
  "articleId": "hc-nas-backup",
  "locale": "tr",
  "revision": 1,
  "title": "Synology, QNAP veya ASUSTOR NAS yedekleyin",
  "summary": "NAS yedekleme uygulamasını S3 bilgileriyle dosya.dev'e bağlayın ve geri yüklemeyi sınayın.",
  "category": "integrations",
  "articleSlug": "nas-backup",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Türkçe taslak 08.11.2026 tarihinde İngilizce rehberin 1. sürümüyle karşılaştırılarak hazırlandı. Ürün davranışına ilişkin kaynak incelemesi İngilizce rehberin doğrulama alanında belirtilmiştir. Bu çeviri gerçek hesapta veya fiziksel cihazda sınanmadı; ana dilde insan incelemesi henüz yapılmadı.",
  "related": [
    "hc-s3-connect",
    "hc-api-key",
    "hc-duplicati",
    "hc-trash-retention"
  ],
  "keywords": [
    "NAS yedekleme",
    "Synology Hyper Backup",
    "QNAP HBS 3",
    "ASUSTOR Cloud Backup Center",
    "S3 yedekleme",
    "NAS geri yükleme"
  ],
  "sourceRevision": 1,
  "sourceHash": "09ff1b6556424559a32c5c8f71255dcc7fb3307f882c86f49859ebe3a739458b"
}
---
NAS yedekleme uygulamanız dosyaları belirlediğiniz zamanda dosya.dev'e gönderebilir. Synology'de Hyper Backup, QNAP'te Hybrid Backup Sync 3, ASUSTOR'da Cloud Backup Center kullanın. İşleri ve geri yüklemeyi ilgili uygulama yönetir.

## Adımlar: hedef ve erişim bilgilerini hazırlayın

NAS yedekleme uygulamasını kurun veya güncelleyin. NAS saatini zaman sunucusuyla eşitleyin; yanlış saat S3 kimlik doğrulamasını engelleyebilir. Dosyalar, saklanan sürümler ve silinen yedekler için yeterli alanı olan çalışma alanı seçin.

1. dosya.dev içinde hedef alanı seçip **Entegrasyonlar → S3** açın. Görünen ad yerine çalışma alanı kimliği olan **Bucket** değerini kopyalayın.
2. **Profil → API anahtarları → Yeni API anahtarı** açın. NAS için ad verin. Yükleme, doğrulama, geri yükleme ve eski veriyi silme için **Tam erişim** seçin.
3. **Kısıtlamalar ve geçerlilik süresi** açın. **Protokoller** altında **Yalnızca seçtiklerim** ve **S3 ağ geçidi** seçin. **Çalışma alanı** hedefini belirleyin. Süre kısıtlamalarının yedekleme zamanına uyduğunu kontrol edin.
4. **Anahtar oluştur** seçin. Yeni anahtar satırını açıp **S3 kimlik bilgileri** yanındaki **Etkinleştir** seçin.
5. **Erişim anahtarı kimliği** ve **Gizli erişim anahtarı** değerlerini saklayın. Gizli değer yalnızca oluşturulurken gösterilir. NAS S3 formunda bunları kullanın; `dos_…` API anahtarı farklı bilgidir.

Var olan çalışma alanını kova olarak kullanın. Kova oluşturmak yeni dosya.dev çalışma alanı oluşturmaz. Rolünüz S3 ve gereken dosya işlemlerine izin vermelidir.

## Synology: Hyper Backup

DSM 7 **Package Center** içinden Hyper Backup kurun. **+ → Data backup task**, **S3 Storage**, sonra **Next → Create backup task** seçin.

| Alan | Değer |
| --- | --- |
| S3 Server | **Custom Server URL** |
| Server address | `s3.dosya.dev` |
| Signature version | **v4** |
| Request style | **Path Style** |
| Access key / Secret key | Oluşturulan S3 bilgileri |
| Bucket name | Listeden çalışma alanı kimliğiniz |
| Directory | `HyperBackup` gibi ayrı klasör |

1. Yedeklenecek paylaşılan klasörleri ve desteklenen uygulama ayarlarını seçin.
2. **Backup Settings** içinde zamanlama ve bütünlük kontrolü belirleyin. **Enable client-side encryption** açarsanız parolayı ve indirilen anahtar dosyasını NAS dışında saklayın. Şifreleme ve sıkıştırma daha sonra değiştirilemediği için işi oluşturmadan karar verin.
3. **Rotation Settings** içinde dönüşü açıp **Smart Recycle** gibi saklama ilkesi seçin. Sürüm sayısını alana göre ayarlayın.
4. Hemen yedekleme sorulduğunda **No** seçin. İş ayarlarında **Multipart Upload Part Size** değerini **64 MB** yapın, sonra **Back up now** seçin. Varsayılan 512 MB parça bu bağlantı için büyüktür.

İlk yedekten sonra işin büyüteç simgesiyle **Backup Explorer** açın. Sürüm seçip birkaç dosyayı **Copy to** veya **Download** ile geri alın. Tüm klasör için **Restore → Data** seçin; ilk sınamada ayrı hedef kullanın.

Yeni NAS üzerinde **Restore → Data → Restore from existing repositories** açın. Aynı S3 bilgilerini ve yedek klasörünü girin. Şifreleme açıksa parola veya anahtar dosyası gerekir.

## QNAP: Hybrid Backup Sync 3

**App Center** içinden HBS 3 kurun. **Storage Spaces → Create → Amazon S3 & S3 Compatible** açın.

| Alan | Değer |
| --- | --- |
| Name | `dosya` |
| Service provider | **S3 Compatible** |
| Server address | `s3.dosya.dev` |
| Signature version | **v4** |
| Region | `us-east-1` |
| Access key / Secret key | Oluşturulan S3 bilgileri |
| Use SSL connection | Açık |
| Validate SSL certificate | Açık |
| Use a proxy server | Ağınız gerektirmiyorsa kapalı |

1. **Create**, sonra **Backup & Restore → Create → New backup job** seçin.
2. Kaynakları, **dosya** depolama alanını, kova olarak çalışma alanı kimliğini ve `HBS3` gibi ayrı klasörü seçin.
3. **Scheduler** ve **Version Management** ayarlayın. Sürüm yönetimini açıp tutulacak sayıyı seçin.
4. **Methods** altında **Use QuDedup** ve **Use data compression** açın. İsterseniz **Policies** altında **Use client-side encryption** açıp parolayı NAS dışında saklayın. Sonradan değiştirilemez.
5. **Back up now** seçin. Bittikten sonra **Backup & Restore** içindeki işten **Restore** açın. Ayrı klasöre geri yüklemek için **Selected location** seçin.

NAS değişince bulut yedeğine yeniden bağlanmak istiyorsanız QuDedup açık kalsın. Yeni NAS'ta aynı depolama alanını ekleyip geri almak için **Create → Restore job**, var olan işe devam etmek için **Create → Relink backup job** kullanın. HBS 3 SFTP hedefi sunmaz.

## ASUSTOR: Cloud Backup Center

**App Central** içinden Cloud Backup Center kurun veya güncelleyin. Özel S3 sunucuları için ADM 4'te 1.0.3, ADM 5'te 1.0.4 veya sonraki sürüm gerekir. **Start** veya **+**, **Amazon S3**, sonra **Next** seçin.

| Alan | Değer |
| --- | --- |
| Server | **Optional Server** |
| Server address | `s3.dosya.dev` |
| Signature | **Version 4** |
| Access key / Secret key | Oluşturulan S3 bilgileri |
| Transfer mode | **Upload** |
| Enable SSL/TLS | Açık |

1. NAS kaynaklarını ve kova listesinden çalışma alanı kimliğini seçin. Ayrı hedef klasör belirleyin.
2. **1-on-1 Folder Synchronization** seçerseniz sonraki işler değişiklikleri gönderir ve silmeleri yansıtır. Kaynaktan silinen dosyanın dosya.dev kopyası da silinebilir.
3. **Scheduled backup** zamanını ayarlayın. Gelişmiş ayarlarda **Enable multipart uploads** açın, **Maximum simultaneous transfer** değerini en çok 4 yapın, işi adlandırıp **Finish** seçin.
4. **Back up now** çalıştırın. Geri yüklemeyi sınamak için aynı bağlantıyla ayrı bir iş oluşturun ve **Transfer mode → Download** seçin. Yedeği boş NAS klasörüne indirin.

**SFTP** kullanacaksanız **Host**=`sftp.dosya.dev`, **Port**=`2222`, **Username**=hesap e-postanız, **Password**=SFTP izni olan `dos_…` API anahtarı girin. Çalışma alanını adıyla, sonra yedek klasörünü seçin. S3 bilgileri SFTP parolası değildir.

Belgelenen Cloud Backup Center akışı istemci tarafı şifrelemeyi veya yedek sürümü saklamayı doğrulamaz. Şifreli ve sürümlü yedek deposu gerekiyorsa [Duplicati](/integrations/duplicati) rehberine bakın.

## Sonucu ve hataları kontrol edin

NAS uygulamasında işin bittiğini doğrulayın. Birkaç dosyayı başka klasöre geri yükleyip açın. dosya.dev üzerinde yedek dosyalarının görünmesi geri yüklenebileceklerini kanıtlamaz. Depo dosyalarını dosya.dev içinde yeniden adlandırmak veya silmek yerine yedekleme uygulamasıyla yönetin.

Kimlik doğrulama hatasında saat, S3 anahtar çifti, imza sürümü, protokol sınırı ve alan iznini kontrol edin. Synology büyük yüklemelerde başarısızsa **64 MB** parça ayarını inceleyin. dosya.dev ağ geçidi desteklemediği için S3 Object Lock ve değiştirilemez depolama seçeneklerini kapalı tutun.

Çöp Kutusu'ndaki silinmiş yedekler alan kullanmaya devam eder. Otomatik kaldırma, ücretsiz plan sahibinde yedi gün, ücretli plan sahibinde 30 gündür. Saklama seçerken buna yer ayırın.

## Beklenen sonuç

NAS uygulaması tamamlanmış iş bildirir. Ayrı klasöre geri yüklenen dosyalar açılabilir. Gelecekteki geri yükleme için bağlantı bilgilerini ve şifreleme kurtarma verilerini saklayın.

## İlgili rehberler

- [S3 uyumlu istemci bağlayın](/integrations/s3-connect)
- [API anahtarlarını yönetin](/developers/api-key)
- [Çöp Kutusu saklama süresi](/files/trash-retention)
