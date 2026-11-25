---
{
  "articleId": "hc-remote-import",
  "locale": "tr",
  "revision": 1,
  "title": "Başka bir buluttan içe aktarın",
  "summary": "Desteklenen bir hizmetten dosyaları dosya.dev çalışma alanına kopyalayın. Sunucu üzerinden içe aktarma ile bilgisayarınızda çalışan rclone arasındaki farkı öğrenin.",
  "category": "integrations",
  "articleSlug": "remote-import",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Türkçe taslak 08.11.2026 tarihinde İngilizce rehberin 1. sürümüyle karşılaştırılarak hazırlandı. Ürün davranışına ilişkin kaynak incelemesi İngilizce rehberin doğrulama alanında belirtilmiştir. Bu çeviri gerçek hesapta veya fiziksel cihazda sınanmadı; ana dilde insan incelemesi henüz yapılmadı.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-services",
    "hc-remote-import-plans",
    "hc-rclone-copy"
  ],
  "keywords": [
    "uzaktan bulut içe aktarma",
    "sunucuda kopyalama",
    "başka bir buluttan içe aktarma"
  ],
  "sourceRevision": 1,
  "sourceHash": "dc01dbb6eff4ed29edb0b4cf3fb72f0919b5d6d3890e45127cba67fc64b60c95"
}
---
**Başka bir buluttan içe aktar** özelliği, desteklenen bir hizmetteki dosyaları dosya.dev çalışma alanınızdaki bir klasöre kopyalar. Kopyalama dosya.dev sunucularında yapılır. İçe aktarma başladıktan sonra sayfayı kapatabilir ve bilgisayarınızı kapatabilirsiniz. Dosyalar geldikçe hedefte görünür.

## Uygun yöntemi seçin

Dosyalarınız başka bir bulut hizmetinde veya erişilebilir bir dosya sunucusundaysa [Başka bir buluttan içe aktar](https://app.dosya.dev/integrations/remote-rclone) sayfasını kullanın. Kopyalama için bilgisayarınıza aktarım uygulaması kurmanız gerekmez. Bazı hizmetlerde başlamadan önce bilgisayarınızda rclone ile [bir kez belirteç yetkilendirmesi](/integrations/remote-import-tokens) yapmanız gerekir.

Kopyalama, indirme veya zamanlanmış işi kendiniz çalıştırmak istiyorsanız [bilgisayarınızda rclone kullanın](/integrations/rclone). Bu rehberlerde aktarımı bilgisayarınız yapar ve işlem boyunca açık kalması gerekir. Sunucu üzerinden içe aktarma ayrı bir işlemdir.

Uzaktan içe aktarma dosyaları kopyalar. Zamanlanmış yedekleme veya sürekli iki yönlü eşitleme yapmaz. Kaynak dosyaları silmez.

## Kimler kullanabilir?

Uzaktan içe aktarma ücretli planlarda bulunur. Denemelerde küçük bir kota vardır. Başka bir üye içe aktarmayı başlatsa bile erişimi hedef çalışma alanının sahibinin planı belirler. Rolünüzün dosya eklemeye ve S3 erişimine izin vermesi gerekir. İzin reddedilirse çalışma alanı yöneticisine başvurun.

Sayfa, özelliğin hesabınızda henüz kullanılamadığını söylüyorsa içe aktarma başlatamazsınız. Yükseltme veya ödeme güncellemesi isteniyorsa önce bunu çözün. [Plan ve kotalara](/integrations/remote-import-plans) bakın.

## Adımlar: içe aktarmayı başlatın

1. [Desteklenen hizmetleri](/integrations/remote-import-services) kontrol edin ve kaynak hesap bilgilerini hazırlayın.
2. Bağlantıyı sınamak, kaynak ve hedef klasörleri seçmek için [Bulut içe aktarmasını başlatın](/integrations/remote-import-start) rehberini izleyin.
3. Sonucu kontrol etmek için [İçe aktarmayı izleyin veya iptal edin](/integrations/remote-import-monitor) rehberini kullanın. Bazı dosyalar aktarılmazsa [Başarısız içe aktarmayı düzeltin](/integrations/remote-import-troubleshoot) rehberine bakın.

## Beklenen sonuç

Başlatılan iş **İçe aktarmalar** tablosunda görünür ve dosya.dev sunucularında kopyalanmaya devam eder. Kaynağın kopyalandığını kabul etmeden önce son durumu ve hedef klasörü kontrol edin.

## İlgili rehberler

- [Bulut içe aktarmasını başlatın](/integrations/remote-import-start)
- [Desteklenen bulut içe aktarma hizmetini seçin](/integrations/remote-import-services)
- [Bulut içe aktarma planını ve kotasını denetleyin](/integrations/remote-import-plans)
