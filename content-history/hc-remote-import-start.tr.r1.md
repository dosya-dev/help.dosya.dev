---
{
  "articleId": "hc-remote-import-start",
  "locale": "tr",
  "revision": 1,
  "title": "Bulut içe aktarmasını başlatın",
  "summary": "Kaynak hizmete bağlanın, klasörleri ve hedefi seçin, bağlantıyı sınayın ve içe aktarmayı başlatın.",
  "category": "integrations",
  "articleSlug": "remote-import-start",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Türkçe taslak 08.11.2026 tarihinde İngilizce rehberin 1. sürümüyle karşılaştırılarak hazırlandı. Ürün davranışına ilişkin kaynak incelemesi İngilizce rehberin doğrulama alanında belirtilmiştir. Bu çeviri gerçek hesapta veya fiziksel cihazda sınanmadı; ana dilde insan incelemesi henüz yapılmadı.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-monitor",
    "hc-rclone-copy"
  ],
  "keywords": [
    "bulut içe aktarma başlatma",
    "kaynak klasör",
    "hedef klasör"
  ],
  "sourceRevision": 1,
  "sourceHash": "52b5fab64fbdfed80b7ba3449832e3a046ef4b203e6eb03eda2584bc5c939ef4"
}
---
Bu sihirbaz dosyaları dosya.dev sunucularında kopyalar. [Yerel rclone rehberindeki](/integrations/rclone) gibi bilgisayarınızda aktarım çalıştırmaz. **Belirteç** işaretli bir hizmet için önce [belirteç yetkilendirmesini](/integrations/remote-import-tokens) tamamlayın.

## Adımlar: kaynağa bağlanın

1. Dosyaların geleceği çalışma alanına geçin.
2. **Entegrasyonlar → Başka bir buluttan içe aktar** sayfasını açın. **Yeni içe aktarma** bölümünde hizmeti arayın veya kategori filtresi kullanın.
3. Hizmeti seçin. Gösterilen bağlantı alanlarını doldurun. Yıldızlı alanlar zorunludur. S3 uyumlu depolamada doğru alanların görünmesi için önce **Provider** seçin.
4. **İçe aktarılacak klasör** alanına gerekirse kova ve klasör gibi kaynak yolu girin. Hizmet izin veriyorsa kaynak kökünden başlamak için boş bırakın.
5. **Bağlantıyı test et** seçin. Dosya listesini ve bağlantının çalıştığı mesajını bekleyin. Test başarısızsa devam etmeden önce hesap bilgilerini veya yolu düzeltin.
6. Listede bir klasör açarak o klasörün içeriğini seçin. Geri dönmek için **Bir üst klasör** seçin. Devam etmeden önce listenin üstündeki yolu kontrol edin.

## Hedefi seçin ve başlatın

1. **Hedef klasör** yanındaki klasör düğmesini seçin. Başlangıçta çalışma alanı kökü seçilidir. Bu çalışma alanındaki istediğiniz klasörü seçin. Klasör erişimi sınırlı üyeler izin verilen alanın içinde kalmalıdır.
2. Kaynak yolunu ve hedefi yeniden kontrol edin. Sonucu mevcut dosyalarla birleştirmeden önce incelemek istiyorsanız ayrı bir hedef klasör kullanın.
3. **İçe aktarmayı başlat** seçin. Bu düğme başarılı bağlantı testinden sonra ve plan başka bir işe izin verdiğinde etkinleşir.
4. **İçe aktarma başladı** mesajını ve **İçe aktarmalar** tablosundaki yeni satırı bekleyin. Ardından sayfayı kapatabilirsiniz. Bu onaydan önce ayrılmak kopyalamanın başladığını göstermez.

Seçilen kaynak klasörün alt klasörleri dahil tüm içeriği aktarılır. Tamamlanan dosyalar işlem ilerlerken hedefte görünür. İncelemek için kaynak klasör açmanız, içe aktarılacak klasörü de değiştirir. Göz attıktan sonra gösterilen yolu kontrol edin.

İşin tamamen bitip bitmediğini veya bazı dosyaların eksik kaldığını görmek için [İçe aktarmayı izleyin veya iptal edin](/integrations/remote-import-monitor) rehberine bakın. Başlatma reddedilirse ya da dosyalar başarısız olursa [Başarısız içe aktarmayı düzeltin](/integrations/remote-import-troubleshoot) rehberini kullanın.

## Beklenen sonuç

**İçe aktarma başladı** mesajı görünür. Seçtiğiniz kaynak ve hedefle yeni iş **İçe aktarmalar** tablosunda listelenir. Kopyalama sırasında tamamlanan dosyalar hedefte görünmeye başlar.

## İlgili rehberler

- [Başka bir buluttan içe aktarın](/integrations/remote-import)
- [Bulut içe aktarmasını izleyin veya iptal edin](/integrations/remote-import-monitor)
- [Bilgisayarınızda rclone çalıştırın](/integrations/rclone)
