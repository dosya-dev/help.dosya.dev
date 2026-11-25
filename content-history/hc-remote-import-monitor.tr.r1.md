---
{
  "articleId": "hc-remote-import-monitor",
  "locale": "tr",
  "revision": 1,
  "title": "Bulut içe aktarmasını izleyin veya iptal edin",
  "summary": "İlerlemeyi ve kısmi sonuçları kontrol edin. Gerekirse devam eden işi iptal edin.",
  "category": "integrations",
  "articleSlug": "remote-import-monitor",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Türkçe taslak 08.11.2026 tarihinde İngilizce rehberin 1. sürümüyle karşılaştırılarak hazırlandı. Ürün davranışına ilişkin kaynak incelemesi İngilizce rehberin doğrulama alanında belirtilmiştir. Bu çeviri gerçek hesapta veya fiziksel cihazda sınanmadı; ana dilde insan incelemesi henüz yapılmadı.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-troubleshoot",
    "hc-rclone-copy"
  ],
  "keywords": [
    "içe aktarma durumu",
    "içe aktarma iptali",
    "kısmi sonuç"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e831b4398810ae2cccb58e00021a8347c3d8d3f8a46f3851c294d69204af185"
}
---
Uzaktan içe aktarma, sayfayı kapattıktan sonra dosya.dev sunucularında devam eder. [Yerel rclone rehberlerindeki](/integrations/rclone) terminal çıktısı bu işi izlemez.

## Adımlar: ilerlemeyi izleyin

1. İçe aktarma sürerken kenar çubuğundaki **Entegrasyonlar** yanındaki ilerleme halkasına bakın. Etkin işleri görmek için üzerine gelin. Toplam henüz bilinmiyorsa yüzde yerine dönen bir simge görünebilir.
2. Aynı çalışma alanında **Entegrasyonlar → Başka bir buluttan içe aktar** sayfasını açın ve **İçe aktarmalar** bölümüne gidin. Tablo kaynak, durum, ilerleme ve başlama zamanını gösterir.
3. Durumla birlikte dosya sayısını ve aktarılan boyutu da kontrol edin. Tek başına yüzde, her dosyanın geldiğini doğrulamaz.

| Durum | Kontrol edilecekler |
| --- | --- |
| Bekliyor | İş sıradadır ve kopyalama başlamamıştır. |
| Kopyalanıyor | Dosyalar geliyor. Toplam bilinmeden ilerleme çubuğu yüzde göstermeyebilir. |
| Tamamlandı | Hedefi açıp kopyalanan dosyaları kontrol edin. |
| Hatalarla tamamlandı | Bazı dosyalar aktarılmadı. Hata sayısını kontrol edin ve görünüyorsa **Ayrıntılar** bölümünü açın. |
| Tamamlanamadı | Yeniden başlatmadan önce nedeni ve **Ayrıntılar** bölümünü okuyun. Hata öncesinde kopyalanan dosyalar hedefte kalabilir. |
| İptal edildi | İş durdu. İptalden önce gelen dosyalar için hedefi inceleyin. |

**Tamamlandı** veya **Hatalarla tamamlandı** durumunda dosya kopyalandıysa **Klasörü aç** görünür. Hedefi kontrol etmek için bunu kullanın. Diğer durumlarda seçilen hedefi **Dosyalar** üzerinden açın.

## Kopyalamayı iptal edin

Sıradaki veya kopyalanan işin satırında **İptal** seçin. Devam eden iş dururken **İptal ediliyor…** gösterebilir. İşin durduğunu kabul etmeden önce son durumu bekleyin.

İptal, tamamlanan kopyaları geri almaz veya gelmiş dosyaları kaldırmaz. Kaynak dosyaları da silmez. Herhangi bir dosyayı kendiniz kaldırmaya karar vermeden önce hedefi kontrol edin.

## Kısmi sonucu değerlendirin

Hatayı incelerken başarıyla kopyalanan dosyaları saklayın. Kaynak yolunu, hesap bilgilerini ve kullanılabilir kotayı doğrulayın. Sonra [Başarısız bulut içe aktarmasını düzeltin](/integrations/remote-import-troubleshoot) rehberini izleyin. **Hatalarla tamamlandı** durumunun tüm kaynağın aktarıldığı anlamına geldiğini varsaymayın.

## Beklenen sonuç

**İçe aktarmalar** satırı son duruma ulaşır ve neyin kopyalandığını bildirir. İptal edilen iş yeni dosya kopyalamayı durdurur; tamamlanmış dosyalar hedefte kalır.

## İlgili rehberler

- [Bulut içe aktarmasını başlatın](/integrations/remote-import-start)
- [Başarısız bulut içe aktarmasını düzeltin](/integrations/remote-import-troubleshoot)
- [Bilgisayarınızda rclone çalıştırın](/integrations/rclone)
