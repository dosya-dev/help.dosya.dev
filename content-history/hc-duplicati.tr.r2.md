---
{
  "articleId": "hc-duplicati",
  "locale": "tr",
  "revision": 2,
  "title": "Duplicati ile S3, WebDAV veya SFTP üzerinden yedekleyin",
  "summary": "dosya.dev'i Duplicati yedekleme hedefi yapın, birim boyutunu sınırlar içinde tutun ve yeni klasöre geri yüklemeyi sınayın.",
  "category": "integrations",
  "articleSlug": "duplicati",
  "status": "published",
  "lastReviewed": "2026-11-29",
  "verification": "Türkçe taslak 08.11.2026 tarihinde İngilizce rehberin 1. sürümüyle karşılaştırılarak hazırlandı. Ürün davranışına ilişkin kaynak incelemesi İngilizce rehberin doğrulama alanında belirtilmiştir. Bu çeviri gerçek hesapta veya fiziksel cihazda sınanmadı; ana dilde insan incelemesi henüz yapılmadı. Revizyon 2, 29.11.2026 tarihinde İngilizce revizyon 2 ile güncellendi.",
  "related": [
    "hc-s3-connect",
    "hc-webdav-connect",
    "hc-sftp-connect",
    "hc-nas-backup"
  ],
  "keywords": [
    "Duplicati yedekleme",
    "Duplicati S3",
    "Duplicati WebDAV",
    "Duplicati SFTP",
    "yedekten geri yükleme",
    "uzak birim boyutu"
  ],
  "sourceRevision": 1,
  "sourceHash": "50882ecc0520697fd70166193e60585d50d307226a0f00fd62e85bc04e724711"
}
---
Duplicati bilgisayarınızda veya NAS cihazınızda çalışır. Şifrelemeyi, zamanlamayı, saklamayı ve geri yüklemeyi o yönetir. dosya.dev yedek dosyalarını saklar. Verilerinizin tümünü eklemeden önce küçük bir klasörü yedekleyip geri yükleyin.

## Adımlar: yedekleme bilgilerini hazırlayın

1. dosya.dev içinde hedef çalışma alanını seçin. S3 için **Entegrasyonlar → S3** bölümünü açın ve **Bağlantı ayarları** altında `ws-` ile başlayan küçük harfli kova adını kopyalayın. Bu ad, **Bucket** yanında görünen çalışma alanı kimliğiyle aynı çalışma alanını açar.
2. **Profil → API anahtarları → Yeni API anahtarı** açın. Anahtarı bu yedeğe göre adlandırıp **Tam erişim** seçin. Duplicati doğrulama ve saklama işlemleri için dosyaları listelemeli, yüklemeli, indirmeli ve silebilmelidir.
3. **Kısıtlamalar ve geçerlilik süresi** altında **Protokoller** için **Yalnızca seçtiklerim** seçin. Hedefe göre **S3 ağ geçidi**, **WebDAV** veya **SFTP** işaretleyin. Hedef **Çalışma alanı** ve süre sınırlarını kontrol edin.
4. **Anahtar oluştur** seçin. WebDAV veya SFTP için `dos_…` API anahtarını şimdi saklayın. Bağlantı parolası bu anahtardır.
5. S3 için kaydedilmiş anahtar satırını açın. **S3 kimlik bilgileri** yanındaki **Etkinleştir** seçin. Pencere kapanmadan **Erişim anahtarı kimliği** ve **Gizli erişim anahtarı** değerlerini saklayın. Gizli anahtar yalnızca oluşturulurken görünür.

Rolünüz seçilen protokole ve gereken dosya işlemlerine izin vermelidir. Her yedekleme işi için ayrı hedef klasör kullanın.

## S3 ile yedekleme ekleyin

Duplicati içinde **Add backup → New backup** seçin. Yedeği adlandırın, **Encryption** için AES-256 açık kalsın ve parola belirleyin. Parolayı bilgisayar veya NAS dışında saklayın. dosya.dev şifreli yedeği parola olmadan kurtaramaz.

Hedef adımında **Select storage type** altında **S3 Compatible** seçin.

| Alan | Değer |
| --- | --- |
| Server | `s3.dosya.dev` |
| Use TLS (https) | Açık |
| Bucket name | Entegrasyonlar → S3 içindeki küçük harfli `ws-…` adı |
| Folder path | `duplicati/laptop` gibi ayrılmış yol |
| Access Key ID | Oluşturulan `DOSYA…` erişim anahtarı kimliği |
| Secret Access Key | Eşleşen S3 gizli anahtarı |

Varsayılan **AWS Library** seçili kalsın. Var olan çalışma alanı kovasını kullanın; Duplicati yeni çalışma alanı oluşturamaz. Buraya çalışma alanı kimliğini girmeyin: kimlik büyük harf içerdiği için Duplicati onu geçersiz kova adı olarak işaretler, MinIO Library ise reddeder.

Devam etmeden önce **Test now** düğmesine basıp bağlantıyı doğrulayın. Kullanılmamış hedef boş görünmelidir. Duplicati kova oluşturmayı önerirse önce kova adını ve anahtarın erişim izinlerini yeniden kontrol edin.

## WebDAV kullanın

Hedef türü olarak **WebDAV** seçin.

| Alan | Değer |
| --- | --- |
| Server | `api.dosya.dev` |
| Use SSL | Açık |
| Path on server | **Entegrasyonlar → WebDAV** adresindeki yol ve ayrı yedek klasörü |
| Username | dosya.dev hesap e-postanız |
| Password | WebDAV izni olan `dos_…` API anahtarınız |

Örneğin uygulama `https://api.dosya.dev/webdav/mount/ws_example/Personal/` gösteriyorsa **Path on server** için `webdav/mount/ws_example/Personal/duplicati-laptop` girin. Kendi adresinizdeki çalışma alanı kimliğini ve etiketini koruyun. Tam URL'yi sunucu alanına yapıştırmayın.

**Test now** seçin. Yeni klasör çalışma alanı yolunun içinde olmalıdır.

## SFTP kullanın

Hedef türü olarak **SFTP (SSH)** seçin.

| Alan | Değer |
| --- | --- |
| Server | `sftp.dosya.dev` |
| Port | `2222` |
| Folder path | `/<workspace name>/duplicati-laptop` |
| Username | dosya.dev hesap e-postanız |
| Password | SFTP izni olan `dos_…` API anahtarınız |

SFTP yolunda çalışma alanının görünen adını kullanın. Sunucu kökü çalışma alanlarını listeler; yedek klasörü birinin içinde olmalıdır. Daha derin yol istiyorsanız üst klasörleri önce oluşturun. Duplicati kurulumda eksik klasör zinciri yerine yalnızca bir düzey oluşturabilir.

**Test now** seçin. SSH ana makine anahtarı uyarısında beklenmedik anahtarı kabul etmeden önce [SFTP anahtar rehberine](/integrations/sftp-host-key-warning) bakın.

## Kaynağı, zamanı ve saklamayı seçin

1. Duplicati içinde kaynakları seçin. Bilgisayarın veya NAS cihazının açık olacağı zamana uygun zamanlama ayarlayın.
2. Seçeneklerde **Remote volume size** değerini **50 MB** bırakın; **64 MB** veya altında tutun. Daha büyük yükleme istekleri reddedilebilir.
3. **Backup retention** için **Smart backup retention** gibi bir ilke seçin. Saklanan sürümler için yeterli çalışma alanı bırakın.
4. Uzak dosya kilidi ve S3 Object Lock seçeneklerini kapalı tutun. dosya.dev ağ geçidi S3 Object Lock desteklemez.
5. İşi kaydedip çalıştırın. Bittikten sonra geri yüklemeyi sınayın.

Silinen birimler Çöp Kutusu'nda kalır ve kalıcı silinene kadar depolama kullanır. Ücretsiz plan sahibinde otomatik kaldırma yedi gün, ücretli plan sahibinde 30 gündür. Duplicati saklama süresini azaltmak alanı hemen boşaltmayabilir.

## Dosyaları geri yükleyip doğrulayın

Duplicati içinde **Restore** açın, yedeği ve sürümü seçin, geri alınacak dosyaları belirleyin. İlk sınamada yeni klasöre geri yükleyin, sonra dosyaların içeriğini açıp kontrol edin.

Eski bilgisayar yoksa Duplicati'yi başka bilgisayara kurup **Restore → Direct restore from backup files** seçin. Aynı hedef ve şifreleme parolasını girin. Hedefe erişen yeni dosya.dev anahtarı kayıp bağlantı bilgisinin yerine geçebilir; şifreleme parolasının yerine geçemez.

Yedek dosyalarını Duplicati yönetsin. dosya.dev içinde tek tek birimleri yeniden adlandırmak veya silmek geri yüklemeyi bozabilir.

## Yaygın sorunlar

- **Bucket name is invalid** veya **Bucket name cannot have upper case**: Çalışma alanı kimliği yerine Entegrasyonlar → S3 içindeki küçük harfli `ws-` adını girin ve **AWS Library** seçimini koruyun. Bu ad aynı çalışma alanını açar, yani mevcut yedekleriniz yerinde kalır.
- Bağlantı veya kimlik doğrulama hatası: TLS/SSL, bilgi türü, protokol sınırı ve çalışma alanı izinlerini kontrol edin. S3 için oluşturulan çift, WebDAV ve SFTP için `dos_…` anahtarı gerekir.
- Büyük birim yüklemesi başarısız: **Remote volume size** değerini 50 MB yapın ve yükleme hatalarını inceleyin.
- SFTP klasörü bulunamadı: çalışma alanı adını ekleyip eksik üst klasörleri oluşturun.
- Alan dolu: saklama ilkesini değiştirmeden önce canlı yedekleri, sürümleri ve Çöp Kutusu'nu kontrol edin.

## Beklenen sonuç

Duplicati yedeği tamamlar ve deneme dosyalarını ayrı klasöre geri yükler. Zamanlanmış işe güvenmeden önce geri alınan dosyaları açın.

## İlgili rehberler

- [S3 uyumlu istemci bağlayın](/integrations/s3-connect)
- [WebDAV ile bağlanın](/integrations/webdav)
- [SFTP ile bağlanın](/integrations/sftp-connect)
- [NAS yedekleyin](/integrations/nas-backup)
