---
{
  "articleId": "hc-remote-import-services",
  "locale": "tr",
  "revision": 1,
  "title": "Desteklenen bulut içe aktarma hizmetini seçin",
  "summary": "Başka bir buluttan içe aktarmada kullanılabilen hizmetleri ve desteklenmeyen kaynakları inceleyin.",
  "category": "integrations",
  "articleSlug": "remote-import-services",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Türkçe taslak 08.11.2026 tarihinde İngilizce rehberin 1. sürümüyle karşılaştırılarak hazırlandı. Ürün davranışına ilişkin kaynak incelemesi İngilizce rehberin doğrulama alanında belirtilmiştir. Bu çeviri gerçek hesapta veya fiziksel cihazda sınanmadı; ana dilde insan incelemesi henüz yapılmadı.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-tokens",
    "hc-rclone-copy"
  ],
  "keywords": [
    "bulut içe aktarma hizmetleri",
    "MEGA pCloud Box",
    "S3 SFTP WebDAV"
  ],
  "sourceRevision": 1,
  "sourceHash": "a632bcb6afc455629cbfe5e44e84e385852933214f492a3e5045b9a0c4e4c9fa"
}
---
Kaynağı **Entegrasyonlar → Başka bir buluttan içe aktar** sayfasında seçin. Hizmeti bulmak için **Hizmet ara**, kategori filtresi veya tüm hizmetleri gösteren düğmeyi kullanın. Aktarım dosya.dev sunucularında yapılır. [Yerel rclone kurulumu](/integrations/rclone), bilgisayarınızdan kopyalama yapmak için ayrı bir yöntemdir.

## Adımlar: desteklenen hizmeti seçin

| Kategori | Hizmetler |
| --- | --- |
| Nesne depolama | Amazon S3 ve S3 uyumlu depolama, Backblaze B2, Azure Blob Storage, Azure Files, Google Cloud Storage, OpenStack Swift, Storj, QingStor, Internet Archive, Akamai NetStorage, Cloudinary, ImageKit |
| Sunucular ve protokoller | SFTP, FTP, SMB / CIFS, WebDAV, HTTP dizini, Seafile, Enterprise File Fabric, DOI veri kümesi |
| Bulut sürücüler | MEGA, pCloud, Box, Citrix ShareFile, Yandex Disk, Zoho WorkDrive, put.io, premiumize.me, HiDrive, Koofr, OpenDrive, Mail.ru Cloud, SugarSync, PikPak, 1Fichier, Gofile, Pixeldrain, Linkbox, Quatrix, FileLu, Filen, Internxt, Uloz.to, Files.com, Drime, Shade FS, Huawei Drive |

Alanlar hizmete göre değişir. dosya.dev parolanızı değil, kaynak hesabın erişim bilgilerini girin. **Belirteç** işareti ek bir [yetkilendirme adımı](/integrations/remote-import-tokens) olduğunu gösterir.

## Diğer yollardan içe aktarılacak kaynaklar

Google Drive, OneDrive ve Dropbox için ayrı yerel içe aktarma rehberlerini kullanın: [Google Drive](/integrations/google-drive), [OneDrive](/integrations/onedrive), [Dropbox](/integrations/dropbox).

Uzaktan içe aktarma iCloud, Proton Drive, Jottacloud veya Google Photos hizmetlerini desteklemez. Google Cloud Storage kovası, Google Photos ve Google Drive hizmetlerinden farklıdır.

Kaynağa dosya.dev sunucularından erişilebilmelidir. Özel ağ adresleri, localhost ve dosya.dev adresleri reddedilir. Yalnızca ev ağınızdan erişilen bir NAS cihazını özel adresiyle uzak SMB veya SFTP kaynağı olarak kullanamazsınız. Bu engeli aşmak için ağ güvenliğinizi değiştirmeyin.

Hizmeti seçtikten sonra [bağlantısını test edip içe aktarmayı başlatın](/integrations/remote-import-start).

## Beklenen sonuç

Desteklenen bir hizmeti seçtiğinizde bağlantı alanları açılır. Başarılı bağlantı testi kaynak dosyaları listeler ve içe aktarılacak klasörü seçmenizi sağlar.

## İlgili rehberler

- [Başka bir buluttan içe aktarın](/integrations/remote-import)
- [Bulut hizmetini uzaktan içe aktarma için yetkilendirin](/integrations/remote-import-tokens)
- [Bilgisayarınızda rclone çalıştırın](/integrations/rclone)
