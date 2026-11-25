---
{
  "articleId": "hc-remote-import-plans",
  "locale": "tr",
  "revision": 1,
  "title": "Bulut içe aktarma planını ve kotasını denetleyin",
  "summary": "Ücretli plan erişimini, çalışma alanı sahibinin kotasını, aylık sıfırlamayı ve deneme sınırını öğrenin.",
  "category": "integrations",
  "articleSlug": "remote-import-plans",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Türkçe taslak 08.11.2026 tarihinde İngilizce rehberin 1. sürümüyle karşılaştırılarak hazırlandı. Ürün davranışına ilişkin kaynak incelemesi İngilizce rehberin doğrulama alanında belirtilmiştir. Bu çeviri gerçek hesapta veya fiziksel cihazda sınanmadı; ana dilde insan incelemesi henüz yapılmadı.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-troubleshoot",
    "hc-rclone-copy"
  ],
  "keywords": [
    "içe aktarma kotası",
    "ücretli plan",
    "deneme sınırı"
  ],
  "sourceRevision": 1,
  "sourceHash": "5d4b874801a739609ef1b78dbcf95949dbd7374b2b67485f484944dde033b10b"
}
---
Uzaktan içe aktarma ücretli planlarda kullanılabilir. Hedef çalışma alanının sahibinin planı geçerlidir. Başka bir üyeye plan satın almak sahibinin içe aktarma kotasını değiştirmez.

Bu kotalar dosya.dev sunucularında yapılan kopyalamalar için geçerlidir. [Bilgisayarınızda rclone ile yaptığınız aktarımlar](/integrations/rclone) farklı bir yöntemdir ve kendine özgü depolama ve aktarım sınırlarına tabidir.

## Adımlar: aylık kotayı kontrol edin

Hedef çalışma alanında **Başka bir buluttan içe aktar** sayfasını açın. **Bu ay** alanı mevcut kullanımı ve aynı anda izin verilen içe aktarma sayısını gösterir.

Normal içe aktarma kotası, UTC takvimine göre her ayın başında sıfırlanır. İçe aktarılan dosyaları saklamak için gereken depolama alanından ayrıdır. Aynı kişinin sahip olduğu çalışma alanlarındaki kullanım ve devam eden işler birlikte sayılır. Başka bir alandaki iş, buradaki kota veya boş eşzamanlı içe aktarma hakkını etkileyebilir.

Kota dolduysa yeni içe aktarma için sonraki ayı bekleyin. Önceden kopyalanan dosyalar hedefte kalır. İşi tekrarlamadan önce bunları kontrol edin.

## Denemeler

Denemenin tamamı için geçerli küçük bir sınır vardır. Bu, **Deneme kotası** olarak gösterilir. Deneme sırasında her ay yenilenen ayrı bir kota değildir. Kota dolarsa yeniden denemeden önce sahibinin ödeme durumunu inceleyin.

## Başlatma engellendiyse

- **Yükselt** uyarısı, çalışma alanı sahibinin uygun bir ücretli plana geçmesi gerektiğini gösterir.
- **Ödemeyi güncelle** uyarısı, yeni işler başlamadan önce sahibinin ödemeyi düzeltmesi gerektiğini gösterir.
- Devam eden içe aktarma uyarısı, boş yer açılmasını beklemeniz gerektiğini gösterir. Bu sırada sonraki bağlantıyı hazırlayıp test edebilirsiniz.
- Plan kontrol edilemedi uyarısında daha sonra yeniden deneyin. Bu uyarı, hesabın yükseltme gerektirdiğini doğrulamaz.

Her ret için sonraki adımı [sorun giderme rehberinde](/integrations/remote-import-troubleshoot) bulun. Erişim sağlandığında [Bulut içe aktarmasını başlatın](/integrations/remote-import-start) rehberini izleyin.

## Beklenen sonuç

Sayfa, sahibin yeni bir kopyalama başlatıp başlatamayacağını ve geçerli kullanım dönemini gösterir. Engellenen başlatma, plan, ödeme, kota veya devam eden iş koşulu çözülene kadar kullanılamaz.

## İlgili rehberler

- [Başka bir buluttan içe aktarın](/integrations/remote-import)
- [Başarısız bulut içe aktarmasını düzeltin](/integrations/remote-import-troubleshoot)
- [Bilgisayarınızda rclone çalıştırın](/integrations/rclone)
