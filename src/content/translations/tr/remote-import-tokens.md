---
{
  "articleId": "hc-remote-import-tokens",
  "locale": "tr",
  "revision": 1,
  "title": "Bulut hizmetini içe aktarma için yetkilendirin",
  "summary": "Belirteç isteyen hizmetler için bilgisayarınızda bir kez rclone authorize çalıştırın ve belirteci içe aktarma formuna girin.",
  "category": "integrations",
  "articleSlug": "remote-import-tokens",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Türkçe taslak 08.11.2026 tarihinde İngilizce rehberin 1. sürümüyle karşılaştırılarak hazırlandı. Ürün davranışına ilişkin kaynak incelemesi İngilizce rehberin doğrulama alanında belirtilmiştir. Bu çeviri gerçek hesapta veya fiziksel cihazda sınanmadı; ana dilde insan incelemesi henüz yapılmadı.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-services",
    "hc-rclone-copy"
  ],
  "keywords": [
    "rclone authorize",
    "içe aktarma belirteci",
    "Box pCloud yetkilendirme"
  ],
  "sourceRevision": 1,
  "sourceHash": "da3e520a4989d4b53831999914af4eb3436b5ba2156dc764a79efa5a90f71847"
}
---
Bazı kaynaklarda oturum açıp belirteç almak için kendi bilgisayarınızda bir kez **rclone authorize** çalıştırmanız gerekir. Sonraki kopyalama yine dosya.dev sunucularında yapılır. İçe aktarma sırasında rclone uygulamasını açık tutmanız gerekmez.

Bu yetkilendirme, kopyalamayı bilgisayarınızın yaptığı [yerel rclone aktarımından](/integrations/rclone) farklıdır.

## Belirteç isteyen hizmetler

İçe aktarma formu, seçtiğiniz hizmet için tam komutu gösterir.

| Hizmet | Komut |
| --- | --- |
| pCloud | `rclone authorize "pcloud"` |
| Box | `rclone authorize "box"` |
| Citrix ShareFile | `rclone authorize "sharefile"` |
| Yandex Disk | `rclone authorize "yandex"` |
| Zoho WorkDrive | `rclone authorize "zoho"` |
| put.io | `rclone authorize "putio"` |
| premiumize.me | `rclone authorize "premiumizeme"` |
| HiDrive | `rclone authorize "hidrive"` |
| Huawei Drive | `rclone authorize "huaweidrive"` |

## Adımlar: belirteci alın ve kullanın

1. **Başka bir buluttan içe aktar** sayfasını açın ve **Belirteç** işaretli hizmeti seçin.
2. rclone henüz kurulu değilse [rclone kurulum rehberindeki](/integrations/rclone) bağlantıyı kullanarak bilgisayarınıza kurun.
3. Yetkilendirme komutunun yanındaki **Kopyala** düğmesini kullanın. Komutu bilgisayarınızdaki terminalde çalıştırın.
4. Kaynak hizmetin oturum açma ve yetkilendirme adımlarını tamamlayın. İçe aktarmak istediğiniz dosyaların bulunduğu hesapla giriş yaptığınızı kontrol edin.
5. rclone çıktısındaki JSON belirtecinin tamamını kopyalayın ve formdaki **Token** alanına yapıştırın. Terminal yönergelerini veya yalnızca access-token değerini yapıştırmayın.
6. İstenen diğer bağlantı alanlarını doldurup **Bağlantıyı test et** seçin. Listenin doğru hesaba ait olduğunu doğrulayın.
7. [Bulut içe aktarmasını başlatın](/integrations/remote-import-start) rehberiyle devam edin.

Belirteci gizli tutun. Ekran görüntülerine veya destek mesajlarına eklemeyin. Hizmet belirteci reddederse yeniden yetkilendirin ve testi tekrarlamadan önce alandaki değeri değiştirin. Belirteç, hizmetin istediği ana makine adı veya bölge gibi diğer alanların yerine geçmez.

## Beklenen sonuç

**Bağlantıyı test et**, yetkilendirdiğiniz hesaptaki dosyaları listeler. Ardından hedefi seçip yerel rclone uygulamasını açık tutmadan sunucu kopyalamasını başlatabilirsiniz.

## İlgili rehberler

- [Bulut içe aktarmasını başlatın](/integrations/remote-import-start)
- [Desteklenen bulut içe aktarma hizmetini seçin](/integrations/remote-import-services)
- [Bilgisayarınızda rclone çalıştırın](/integrations/rclone)
