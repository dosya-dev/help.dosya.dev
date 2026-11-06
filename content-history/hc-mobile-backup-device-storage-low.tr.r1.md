---
{
  "articleId": "hc-mobile-backup-device-storage-low",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil yedekleme durakladığında cihazda yer açın",
  "summary": "Telefon alanı azaldığı için duraklayan dosya.dev mobil yedeklemesini düzeltin. Bulutta doğrulanan asılları güvenle kaldırıp bekleyen yükleme kuyruğunu yeniden deneyin.",
  "category": "files",
  "articleSlug": "mobile-backup-device-storage-low",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Mobil yedekleme hazırlığı, duraklama, Depolama alanı aç ve yeniden deneme uygulaması için güncel yerel ürün kaynağıyla 2026-10-14 tarihinde doğrulandı. Cihaz alanı ile çalışma alanı bulut kotası ayrıldı. Görsel ve yinelenen metin, mevcut görev adımları ve ekran görüntüsü konusuyla karşılaştırıldı. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görseller değişmedi.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "mobil yedekleme cihaz alanı az",
    "yedekleme için telefonda yer aç",
    "bulut depolama yedekleme",
    "fotoğraf yedekleme duraklatıldı",
    "dosya.dev mobil yedekleme"
  ],
  "sourceRevision": 4,
  "sourceHash": "5a93d994ec81c5ebf6b06ea061e738e5ec7e3e71a0c0e38f1697626cd36b9626"
}
---
Dosya.dev, **Sıradaki fotoğrafları hazırlamak için bu cihazda yeterli boş alan yok** ile mobil yedeklemeyi duraklatabilir. Bu, telefondaki alanı belirtir; çalışma alanınızın depolama kotasını değil. iPhone’da kilitli ekran yüklemeleri, dosyalar sisteme verilmeden önce geçici alanda hazırlanır. Dosya.dev yükleme onaylanınca her geçici kopyayı kaldırır. Yine de sonraki grubun başlaması için yeterli yerel alan gerekir.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp"><img src="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp" alt="Mobil yedekleme duraklayınca cihazda yer açma: dosya.dev’in çalışma alanını denetlemesini bekleyin. Uygulama her adayı yalnızca yerel geçmişe değil, sunucuya göre yeniden denetler. Asılları kaldırma düğmesine dokunup işletim sistemi onayını verin." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Arayüz haritası: cihaz alanı duraklamasını tanıyın. Depolama alanı aç ile doğrulanan asılları inceleyip yedeklemeyi yeniden deneyin. <a href="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

1. Dosya.dev’i açıp **Yedek** sekmesini seçin.
2. **N öğe ilginizi gerektiriyor** altındaki öğeyi okuyun. Cihaz alanı sorunu, **bu cihazda** yeterli boş alan olmadığını söyler. Çalışma alanı kota sorunu ise çalışma alanı depolama sınırını belirtir.
3. Yedek sayfasında depolama çubuğunu denetleyin. Bulutta yer varsa planı değiştirmeden önce telefonda yer açın.
4. Bekleyen öğeleri olduğu gibi bırakın. Dosya.dev bunları sonraki çalışma için uygun tutar. Fotoğrafları yeniden seçmeniz gerekmez.

## Adımlar: cihazda güvenle yer açın

1. Mobil uygulamada **Ayarlar**, ardından **Yedekleme ayarları** bölümünü açın.
2. **Bu cihazdaki depolama alanı** altında **Depolama alanı aç** düğmesine dokunun.
3. Dosya.dev çalışma alanını denetlerken bekleyin. Her aday yalnızca yerel geçmişe değil, sunucuya göre yeniden denetlenir.
4. **Kaldırılmaya hazır** bölümündeki tahmini fotoğraf/video sayısını ve açılabilecek alanı inceleyin.
5. **Bu cihazda tutuluyor** bölümünü denetleyin. Bu öğeler çalışma alanında doğrulanamadığı için kaldırılmaz.
6. **N asıl dosyayı kaldır** düğmesine dokunup işletim sistemi onayını verin.

Kaldırılan asıllar dosya.dev bulut depolamasında kalır. Güncel mobil uygulama bunları tek dokunuşla telefonun fotoğraf arşivine döndürmez. Yerelde gerekecek öğeleri kaldırmadan önce indirin.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Otomatik tam çözünürlüklü fotoğraf yedeklemeyi anlatan dosya.dev mobil kullanılabilirlik sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Mobil yedekleme, tam çözünürlüklü asılları çalışma alanına kopyalar. Depolama alanı aç yalnızca alanın o anda doğruladığı asılları sunar. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Telefonun depolama ayarlarından da yer açabilirsiniz. Yüklemeler beklerken dosya.dev uygulama verilerini temizlemeyin veya uygulamayı kaldırmayın. Yerel aktarım durumu silinebilir.

## Yedeklemeyi yeniden deneyin

**Yedek** sekmesine dönüp yedekleme düğmesine dokunun. Elle yeniden deneme, kayıtlı otomatik yedekleme duraklamasını temizleyip bekleyen kuyruğu tarar. Tarama veya yükleme ilerlemesini görene kadar dosya.dev’i açık tutun. iPhone’da **Kilitliyken yükleme** açıksa uygulamayı açık uygulamalar arasında bırakın.

Düşük alan uyarısı kaybolup bekleyen sayı azalıyor ve son etkinlik yüklenen öğeleri gösteriyorsa kurtarma tamamdır. Uyarı hemen dönerse cihazda daha çok yer açın. Telefon şarjdayken yeniden deneyin.

## Sorun giderme

**Mesaj çalışma alanı depolamasını belirtiyor.**

Cihazı temizlemek dolu çalışma alanını düzeltmez. Doğru alana geçip depolama çubuğunu inceleyin. Çöp Kutusu'ndaki öğeleri gözden geçirin ve yalnızca artık ihtiyacınız olmayanları kalıcı olarak silin; bu işlem geri alınamaz. Çalışma alanının depolama kotasını da artırabilirsiniz. Sonra Yedek ekranına dönüp düğmeye dokunarak yeniden deneyin.

## Beklenen sonuç

Cihaz alanı uyarısı kaybolur, bekleyen sayı azalmaya başlar. Son Yedek etkinliği yüklenen öğeleri doğru çalışma alanında kaydeder.

## Sınırlar ve önemli ayrıntılar

Depolama alanı aç, yalnızca seçili çalışma alanının o anda doğruladığı medyayı sunar. Kaldırılan asılları telefona geri yüklemez. Dolu dosya.dev çalışma alanını da çözemez.

## İlgili rehberler

- [Başarısız yedekleme öğelerini yeniden deneme](/files/mobile-backup-retry-failed)
- [Mobil yedekleme ayarlarını seçme](/files/mobile-backup-settings)
