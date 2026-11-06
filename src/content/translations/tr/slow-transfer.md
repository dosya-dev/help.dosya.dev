---
{
  "articleId": "hc-slow-transfer",
  "locale": "tr",
  "revision": 1,
  "title": "Yavaş yükleme veya indirmeyi düzeltin",
  "summary": "Küçük aktarımla karşılaştırın, hizmet ve kuyruk durumunu kontrol edin. Eşzamanlı işleri azaltıp ağ gecikmesini ilke veya depolama hatasından ayırın.",
  "category": "troubleshooting",
  "articleSlug": "slow-transfer",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-12 tarihinde güncel İngilizce web aktarım durumları, yükleme kontrolleri, herkese açık durum yolu, bölge belgeleri ve web/API kaynakları incelendi. Yalıtılmış ekran görüntüleri gerçek kuyruk etiketleriyle ilerleme alanlarını gösterir. Kaynak ve açık belgeler sabit çalışma alanı depolama konumunu, en yakın uç yönlendirmesini, çok parçalı yüklemeyi, eşzamanlılık kontrollerini ve sunucuda uzaktan indirmeyi doğruladı. Üretim bant genişliği ölçümü veya hız garantisi kullanılmadı. Ağ yavaşlatma, VPN yolları ve kesintiler kişiye/zamana göre değişir.",
  "related": [
    "hc-upload-states",
    "hc-large-upload",
    "hc-download-files",
    "hc-failed-upload",
    "hc-storage-usage"
  ],
  "keywords": [
    "yavaş yükleme",
    "yavaş indirme",
    "aktarım hızı",
    "ağ sorunu",
    "hizmet kesintisi",
    "çalışma alanı bölgesi",
    "kuyruktaki yükleme",
    "bant genişliği"
  ],
  "sourceRevision": 1,
  "sourceHash": "eaf7d3a697be39434bfe1c7cf772456c385324adda0e7e0b602508b1c510d7b5"
}
---
Önce durumu belirleyin. Sonra aynı cihaz ve bağlantıda küçük aktarımla karşılaştırın. **Kuyrukta** durumundaki yükleme bekliyordur. **Hata**, ret veya başarısızlıktır. Baytları yavaş değişen etkin yüklemede ise hız sorunu vardır.

Birden fazla işlem veya cihaz birlikte etkilenirse [dosya.dev hizmet durumunu](https://status.dosya.dev/) kontrol edin. Durum normalse ve tek bağlantı etkileniyorsa akışı değiştirmeden yerel ağı, tarayıcıyı ve diğer trafiği kontrol edin.

## Başlamadan önce

- Asıl yükleme kaynağını ve eksik yerel indirmeyi koruyun.
- Dosya adını, yaklaşık boyutu, başlangıç saatini ve saat dilimini, çalışma alanını, istemciyi ve görünen durum/hatayı kaydedin.
- Aynı büyük aktarımı tekrar tekrar başlatmayın. Yinelenen denemeler bant genişliğini paylaşır ve kanıtı okumayı zorlaştırır.
- Aktarım reddedilirse [depolama kullanımını](/uploading/storage-usage), rol iznini ve dosya ilkesini kontrol edin. Kota veya izin hatası düşük aktarım hızı değildir.
- Karşılaştırmada hassas olmayan küçük dosya kullanın. Yalnızca hız testi için gizli veri yüklemeyin.

## Adımlar: yavaş olanı belirleyin

1. Yükleme için **Yüklemeler**, indirme için tarayıcının indirme göstergesini açın.
2. Her öğenin durumunu okuyun. **Kuyrukta** boş yer bekler, **Yükleniyor** ilerler, **Hata** nedeni belirtir, **Kesintiye uğradı** kurtarma ister, **İptal edildi** durdurulmuştur.
3. Aktarılan baytları kısa süre izleyin. Değişiyorsa aktarım etkindir ama yavaş olabilir. Parça tamamlanırken veya hizmet dosyayı sonlandırırken yüzde tek başına durabilir.
4. Aynı çalışma alanında aynı yönde küçük dosyayla karşılaştırın. Küçük aktarım çalışıyorsa bağlantı kullanılabilir olabilir. Asıl aktarımda süre, boyut veya çok dosya ek yükü ortaya çıkıyordur.
5. Yükleme ve indirmeyi ayrı karşılaştırın. Ev bağlantılarında yükleme kapasitesi genelde daha düşüktür. Hızlı indirme, büyük yüklemenin eşit hızda olması gerektiğini kanıtlamaz.

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Etkin bayt ilerlemesiyle Kuyrukta, Bitti, Hata, Kesintiye uğradı ve İptal edildi örneklerini gösteren dosya.dev Dosya yükle sayfası." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Satırı yavaş saymadan durumunu okuyun. <strong>Kuyrukta</strong> boş yer bekler. Etkin arşiv yüzdeyi ve aktarılan baytları gösterir. Bunlar kontrollü yerel örneklerdir. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>


## Adımlar: ağ, istemci ve hizmet nedenlerini ayırın

1. Ayrı sekmede [status.dosya.dev](https://status.dosya.dev/) sayfasını açın. Kişiler veya bileşenler arasında eşleşen kesinti hizmete işaret eder. Normal sayfa her yerel yolun sağlam olduğunu kanıtlamaz.
2. İlgisiz bulut senkronizasyonunu, yayınları, yedekleri ve büyük aktarımları duraklatın. Web yüklemesinde bağlantıyı daha az dosyanın paylaşması için **Yükleme seçenekleri → Eşzamanlı yüklemeler** değerini düşürün.
3. Cihazı uyanık, sekmeyi açık tutun. Uygunsa kararlı kablolu ağa bağlanın. Wi-Fi dolaşımı, uyku, VPN yeniden bağlantısı ve mobil/Wi-Fi geçişi uzun istekleri kesebilir.
4. VPN veya proxy olmadan yalnızca kurumunuz izin veriyorsa deneyin. Kurumsal yol neden olabilir ama zorunlu kontrolü aşmak uygun test değildir.
5. Aynı hassas olmayan örneği başka güncel tarayıcıda veya masaüstü/CLI akışında deneyin. Sorun tek istemciyi izliyorsa istemciye, bağlantıyı izliyorsa ağa işaret eder.
6. Kaynakta zaten doğrudan herkese açık indirme URL’si varsa dosya.dev **Uzaktan indirme** entegrasyonunu değerlendirin. Sunucudan sunucuya alır; dosyayı cihazınızdan geçirmeden sürebilir.

## Adımlar: çok sayıda küçük dosya

1. Yavaş işte binlerce küçük dosya olup olmadığını kontrol edin. Toplam bayt az olsa bile her öğe liste, ilke ve aktarım işi ister.
2. İş akışı izin veriyorsa klasörü yerelde arşivleyip tek arşiv yükleyin. Arşivi ve hedefi doğrulayana kadar asıl klasörü koruyun.
3. Tekrarlı senkronizasyon veya otomasyonda işe uygun masaüstü, CLI, rclone, WebDAV veya S3 akışını kullanın. Eşzamanlılığı ölçülü ayarlayıp erişim bilgisinin kullanım sınırlarına uyun.
4. Son içeriği doğrulayın. Arşivleme gerekli üstveriyi değiştiriyor veya iş birliğini uygulanamaz kılıyorsa hızın yararı yoktur.

## Beklenen sonuç

Sorunu boş yer bekleme, etkin ama bant genişliği sınırlı aktarım, kesinti, ilke/kota reddi, tek istemci/ağa özgü hata veya hizmet kesintisi olarak sınıflandırabilirsiniz. Kontrollü küçük aktarım ve durum kanıtı desteğe incelenecek somut veri verir.

Tek test hız garantisi vermez. Aktarım hızı kaynak cihaz, yerel yükleme/indirme kapasitesi, yol, diğer trafik, dosya sayısı, protokol ve hedefin yanıtına göre değişir.

## Sınırlar ve bölge davranışı

- Çalışma alanının depolama konumu oluşturulurken seçilir ve sabittir. Başka alan seçmek veya oluşturmak mevcut dosyaları taşımaz.
- Yükleme ve indirme, alanın depolama konumuna ulaşmadan en yakın Cloudflare uç noktasından geçer. Verinin saklandığı yer ve ağ yolu ayrıdır.
- Başka bölgede alan oluşturmak mevcut aktarımı taşımaz veya hızlandırmaz. Yeni dosyalar için ayrı depolama hedefi oluşturur.
- Çok parçalı yükleme kopan bağlantıyı kurtarma maliyetini azaltır. Yavaş yükleme bağlantısını mevcut bant genişliğinin üstüne çıkaramaz.
- Ücretsiz API, WebDAV, S3 erişim bilgileri ve herkese açık paylaşım bağlantılarında belgelenmiş adil kullanım sınırları vardır. İstek/kullanım sınırı yanıtı hız ayarı değil sıfırlanma veya ilke işlemi gerektirir. Normal açık web oturumunun davranışını kendi iletisine göre inceleyin.
- dosya.dev belirli dosya veya bağlantı için tamamlanma süresi sözü vermez.

## Sorun giderme

**Yükleme Kuyrukta kalıyor.** Etkin satırları ve **Eşzamanlı yüklemeler** ayarını kontrol edin. Çalışma alanı daha düşük eşzamanlı yükleme sınırı koyabilir. Bekleyen öğe henüz yükleme bant genişliği tüketmez.

**Aktarım etkin ama neredeyse ilerlemiyor.** Diğer trafiği durdurun, cihazı uyanık tutun, kararlı kablolu yol ve küçük örnek deneyin. Yalnızca “yavaş” demek yerine belirli bir zaman aralığında değişen baytları kaydedin.

**Her sayfa ve aktarım hata veriyor.** Hizmet durumunu ve varsa başka ağı kontrol edin. Etkilenen bileşenleri ve saati kaydedin. Kesintide yıkıcı veya ücretli işlemi tekrar tekrar denemeyin.

**Yalnızca yüklemeler yavaş.** Bağlantının yükleme kapasitesini ölçüp diğer yükleme trafiğini kontrol edin. Bireysel bağlantılar çoğu zaman indirmeden çok daha az yükleme bant genişliği sunar.

**Yalnızca bir büyük dosya etkileniyor.** Kalan alanı, çalışma alanı azami dosya boyutunu, tür ilkesini ve satır iletisini kontrol edin. [Büyük dosya yükleme](/uploading/large-files) ve [başarısız yüklemeyi kurtarma](/troubleshooting/failed-upload) rehberlerine bakın.

**Denemede yeni bölge daha hızlı görünüyor.** Bunu taşıma veya garanti değil, farklı alan ve farklı test sayın. Asıl çalışma alanı/dosyalar sabit konumda kalır. Normal yol değişkenliği tek ölçümü etkileyebilir.

## Sık sorulan sorular

### Çalışma alanı bölgesini değiştirmek mevcut yüklemeyi hızlandırır mı?

Hayır. Alanın konumu sabit olduğundan mevcut aktarım taşınmaz. Yeni alan başka hedeftir. dosya.dev aktarımları depolama yerinden bağımsız olarak zaten en yakın uç noktadan yönlendirir.

### Ağ sorununu hizmet kesintisinden nasıl ayırırım?

Hizmet durumunu, başka bağlantı veya cihazı ve küçük aktarımı karşılaştırın. Birden çok kişide eşleşen kesinti hizmeti işaret eder. Tek ağ veya istemciyi izleyen sorun yereldir. Destek için saati ve tam durumu saklayın.

### Eşzamanlı yüklemeleri artırmalı mıyım?

Yalnızca bağlantıda boş kapasite varsa ve alan izin veriyorsa. Düşük eşzamanlılık tek büyük dosyada daha kararlı olabilir. Yüksek eşzamanlılık çok küçük dosyada yararlı olabilir ama her dosyayı da yavaşlatabilir.

## İlgili rehberler

- [Yükleme ilerlemesini ve aktarım durumlarını anlayın](/uploading/progress-and-states)
- [Boş alanla büyük dosyaları yükleyin](/uploading/large-files)
- [Bir veya birden fazla dosyayı indirin](/uploading/download-files)
- [Başarısız yüklemede sorun giderin](/troubleshooting/failed-upload)
- [Depolama kullanımını ve kota retlerini anlayın](/uploading/storage-usage)
