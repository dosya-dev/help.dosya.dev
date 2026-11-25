---
{
  "articleId": "hc-remote-import-troubleshoot",
  "locale": "tr",
  "revision": 1,
  "title": "Başarısız bulut içe aktarmasını düzeltin",
  "summary": "Plan, ödeme, kota, eşzamanlı iş, reddedilen adres ve Koofr parolası sorunlarını kontrol edin.",
  "category": "integrations",
  "articleSlug": "remote-import-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Türkçe taslak 08.11.2026 tarihinde İngilizce rehberin 1. sürümüyle karşılaştırılarak hazırlandı. Ürün davranışına ilişkin kaynak incelemesi İngilizce rehberin doğrulama alanında belirtilmiştir. Bu çeviri gerçek hesapta veya fiziksel cihazda sınanmadı; ana dilde insan incelemesi henüz yapılmadı.",
  "related": [
    "hc-remote-import-plans",
    "hc-remote-import-monitor",
    "hc-rclone-copy"
  ],
  "keywords": [
    "içe aktarma hatası",
    "adres reddedildi",
    "Koofr uygulama parolası"
  ],
  "sourceRevision": 1,
  "sourceHash": "9a4a3acd67b099e30a9b3d5fac0a316ee90337fbe7b52c1077897ea9ed698698"
}
---
Önce bağlantı testinin yanındaki mesajı veya **İçe aktarmalar** tablosundaki işin **Ayrıntılar** bölümünü okuyun. Bu adımlar dosyaların dosya.dev sunucularında kopyalandığı **Başka bir buluttan içe aktar** özelliği içindir. Komutu bilgisayarınızda çalıştırdıysanız [yerel rclone rehberini](/integrations/rclone) kullanın.

## Reddedilen başlatmayı çözün

| Mesaj veya durum | Yapılacak işlem |
| --- | --- |
| Yükseltme gerekiyor | Hedef çalışma alanı sahibinden planını kontrol etmesini isteyin. Uzaktan içe aktarma ücretli plan gerektirir. Deneme erişimi sınırlıdır. |
| Ödeme düzeltilmeli | **Ödemeyi güncelle** seçin veya sahibinden fatura bölümündeki ödemeyi düzeltmesini isteyin. Ödeme geciktiğinde ücretli plan etiketi tek başına yeni işe izin vermez. |
| Kota doldu | **Bu ay** veya **Deneme kotası** alanını kontrol edin. Normal kota UTC takvimine göre sonraki ay başında yenilenir. Deneme sınırı tüm deneme dönemi içindir. |
| Aynı anda çok fazla iş var | Bir işin bitmesini bekleyin veya artık gerekmeyen işi iptal edin. Sahibinin diğer çalışma alanları aynı eşzamanlı içe aktarma haklarını kullanabilir. |
| Plan kontrol edilemedi | Daha sonra yeniden deneyin. Plan kontrolü yokken tekrar tekrar iş oluşturmayın. |
| Hesabınızda henüz kullanılamıyor | Özellik şu anda bu hesapta kullanılamıyor. Farklı parola bu mesajı çözmez. |
| Dosya ekleme veya S3 izni yok | Çalışma alanı yöneticisinden rolünüzü ve hedef klasörü kontrol etmesini isteyin. |
| Klasör bulunamadı | Geçerli çalışma alanında hedefi yeniden seçin. Klasör taşınmış, silinmiş veya başka bir çalışma alanında seçilmiş olabilir. |

Aboneliği değiştirmeden önce [plan ve kotalara](/integrations/remote-import-plans) bakın.

## Adres reddedildi

Uzaktan içe aktarma dosya.dev sunucularının adreslerini, localhost ve özel ağ adreslerini reddeder. dosya.dev WebDAV veya S3 adresi yerine kaynak hizmetin herkese açık uç noktasını girdiğinizi kontrol edin. Özel NAS adresine bu akıştan erişilemez. Ret kararını aşmak için başka bir IP adresi kullanmayın.

## Adımlar: bağlantıyı ve kaynağı kontrol edin

1. Seçilen hizmeti ve kaynak hesabı doğrulayın. Parola yöneticisi başka hesabın bilgilerini doldurmuş olabilir.
2. Hizmet gerektiriyorsa kova adı dahil **İçe aktarılacak klasör** yolunu kontrol edin. Klasör bulunamıyorsa üst yolu sınayın.
3. **Belirteç** işaretli hizmet için [belirteç yetkilendirmesini](/integrations/remote-import-tokens) yeniden yapın ve belirtecin tamamını yapıştırın.
4. **Koofr** için [Koofr parola ayarlarından](https://app.koofr.net/app/admin/preferences/password) rclone adına bir uygulama parolası oluşturun. Normal Koofr hesap parolanız yerine bu parolayı **Password** alanına girin.
5. Yeniden **Bağlantıyı test et** seçin. Çok sayıda test yaptıysanız yeniden sınamadan önce bekleyin.

## Kopyalama başladıktan sonra bazı dosyalar aktarılamadıysa

Hedefi açıp nelerin geldiğini kontrol edin. Başarısız veya iptal edilmiş iş, tamamlanan dosyaları hedefte bırakabilir. **Hatalarla tamamlandı** sonucu da eksiktir. **Ayrıntılar** bölümünü okuyun, bildirilen sorunu çözün ve hazır olduğunuzda etkilenen kaynak klasör için yeni bir içe aktarma başlatın.

Hedefi kontrol edene kadar kaynak dosyaları saklayın. Destek ekibine yazarken hizmet adını, durumu ve hata metnini ekleyin. Belirteçleri, parolaları ve özel dosya adlarını çıkarın. Tablo kontrolleri için [izleme ve iptal rehberine](/integrations/remote-import-monitor) bakın.

## Beklenen sonuç

Bildirilen neden çözüldüğünde **Bağlantıyı test et** başarılı olur ve uygun hesap içe aktarma başlatabilir. Daha önce kısmi kalan kopyayı tam saymadan önce hedefi ve başarısız dosya ayrıntılarını inceleyin.

## İlgili rehberler

- [Bulut içe aktarma planını ve kotasını denetleyin](/integrations/remote-import-plans)
- [Bulut içe aktarmasını izleyin veya iptal edin](/integrations/remote-import-monitor)
- [Bilgisayarınızda rclone çalıştırın](/integrations/rclone)
