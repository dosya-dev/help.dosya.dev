---
{
  "articleId": "hc-mobile-backup-attention",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil yedeklemede ilgilenilmesi gereken öğeleri inceleyin",
  "summary": "Mobil yedekleme uyarılarını yorumlayın. Doğru kurtarma işlemini açıp deneme sınırına ulaşan hataları yeniden başlatın; boyut atlamalarını ve beklemeleri gözden kaçırmayın.",
  "category": "files",
  "articleSlug": "mobile-backup-attention",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "apps/mobile/src/backup/ui/attention.ts, coverageScope.ts, ledger.ts, orchestrator.ts ve apps/mobile/app/(tabs)/backup.tsx, backup-failed.tsx ile ilgili testler üzerinden yerel olarak doğrulandı. Bu yeniden yazım henüz üretimde değil.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "mobil yedekleme ilgilenilmesi gerekenler",
    "yedekleme başarısız öğeler",
    "fotoğraf yedekleme uyarısı",
    "bulut depolama",
    "dosya yedekleme"
  ],
  "sourceRevision": 6,
  "sourceHash": "b1817d83e6a5159da77d148ae5fab10930651a7fc5fe90710097c0aca1e90ac2"
}
---
Yedek sekmesi, kurulum ve ilke uyarılarını tek tek aktarım hatalarından ayırır. Kurtarma yolunu satırdaki ifadeye göre seçin. Her satır hata belirtmez; her satıra dokunarak işlem yapılamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" alt="Kurulum, fotoğraf erişimi, klasör kapsamı, ağ, duraklama, hata ve boyut sınırı durumlarını yönlendiren mobil yedekleme kurtarma haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Görünen uyarıyı doğru ayar, izin, ağ veya başarısız öğe kurtarma işlemiyle eşleştirin. <a class="workflow-map-full" href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Yedek** sekmesini açıp başlıktaki çalışma alanını doğrulayın. En az iki satır varsa başlık ilk kurulumda **İlk yedekleme öncesinde N öğe**, sonrasında **N öğe ilginizi gerektiriyor** olur.
2. Önce **kurulum ve erişim** satırlarını düzeltin:
   - **Yedekleme ayarlarını tamamlayın** ilk kuruluma döner.
   - **Fotoğraf izni** arşiv izni ister.
   - **Sınırlı fotoğraf erişimi** işletim sistemi seçimini genişletmek için cihazın Ayarlar ekranını açar.
   - **Klasör seçilmedi**, **Cihaz klasörleri** ekranını açar. En az bir kaynak açın.
   - **Yedeklenecekleri seçin**, tüm klasörleri kapsayan geniş seçimi incelemenizi ister.
3. Dışlama uyarısından **Cihaz klasörleri** veya **Yedekleme ayarları** açılır. Hedef; nedene, yani albüm, medya türü, en erken tarih veya boyut sınırına bağlıdır.
4. Bağlantı satırlarını başarısız öğe değil, durum olarak okuyun. **Çevrimdışısınız**, **Bağlantı yeniden kurulduğunda yedekleme sürer.** der. **Wi-Fi bekleniyor**, otomatik iş mobil veride durakladığından ayarlara bağlanır. **Wi-Fi kapalı**, şimdi elle yedeklemenin mobil veri kullanacağına dikkat çeker.
5. **Otomatik yedekleme duraklatıldı** için görünen depolama alanı, üyelik veya izin sorununu düzeltin. Etkin çalışmanın bitmesini bekleyip satıra dokunarak yeniden deneyin. Motor ana düğmeyi hâlâ Durdur olarak görürken bu satır bilinçli olarak işlem yapmaz.
6. **Hata** kapsam sayısına dokunup **Başarısız öğeler** listesini açın. Öğe ilk kaydedilen hatasından sonra görünür. Deneme sayısı 5’ten azsa sonraki otomatik taramada yeniden denenebilir. Beşinci hatadan sonra **Tümünü yeniden dene: N** denemeleri sıfırlayana kadar devreden çıkar.
7. Dosya adını, bayt boyutunu ve son hatayı okuyun. Ekran en yeni en fazla 200 satırı yükler ama gerçek toplamı korur. Daha fazlasında **Toplam N öğenin en yeni 200 tanesi gösteriliyor.** yazar.
8. **1 öğeyi yeniden dene** veya **Tümünü yeniden dene: N** seçeneğini seçin. Sıfırlama, o çalışma alanındaki tüm hata satırlarını sıfır denemeye döndürüp çalışma başlatır. **N öğe yeniden deneniyor** doğrulama mesajıdır. **Yeniden deneme tamamlanamadı: <message>**, yeniden başlatmanın kendisinin başarısız olduğunu belirtir.
9. **Boyut sınırınız nedeniyle atlandı** ayrı tutulur. Gelecekteki boyut kararları için **Boyut sınırını değiştir** düğmesine basın. Yeniden deneme düğmesi boyut nedeniyle atlanan satırları sıfırlamaz.

Okunamayan asıllar da Yedek ekranında görünebilir. iPhone metni iCloud indirme veya erişim sorununu, Android ise dosya erişimini belirtir. Bunlar sonraki çalışmada yeniden denenir. Android öğesinin boyutu 1,5 saniye sonra tekrar okunduğunda hâlâ sıfır baytsa deneme hakkı harcar. Sonunda boş bulut kopyası yüklemek yerine Hata durumuna geçer.

Durdur, kuyruktaki işleri iptal eder ve yedekleme sonrası silinmeyi bekleyen asıllar listesini temizler. Başlamış yerel platform yüklemesi sunucuda yine de bitebilir. Sonraki çalışma, baytları yeniden gönderip göndermeyeceğine karar vermeden önce sunucu parmak izlerini denetler.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Mobil Yedek ekranını ve başarısız öğe listesini açmak için dosya.dev iPhone ve Android uygulama seçenekleri." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Kurtarma işlemlerini, ilgili fotoğraf arşivi ve arka plan izinlerinin ait olduğu yerel uygulamada açın. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Düzeltilen ilke veya izin satırı, koşulu yeniden değerlendirildiğinde kaybolur. Sıfırlanan aktarım, başarılı yüklemeden sonra **Başarısız öğeler** listesinden çıkar. Geri dönerse tanılama veya **Bu hataları bildir** işlemi için en yeni hatası görünür kalır.

Boş başarısız öğe listesindeki mesaj **Hiçbir işlem başarısız olmadı. Bu çalışma alanındaki her öğe tamamlandı veya hâlâ sırada.** şeklindedir. Geçerli filtrelerin bilinçli olarak dışladığı öğeleri saymaz. Boyut nedeniyle atlanan bölüm ayrı izlenir.

Güncel yerel uygulamada sınırı yükseltmek, `skipped_large` olarak kaydedilmiş satırları yeniden kuyruğa almaz. Geçmişte görünür kalırlar. Bu asıllardan birini hemen kopyalamak için çalışma alanı yükleme sınırını ve rol izninizi doğrulayıp Dosyalar üzerinden yükleyin.

## İlgili rehberler

- [İlk fotoğraf yedekleme kurulumunu tamamlama](/files/mobile-photo-backup)
- [Telefon yedekleme koşullarını düzenleme](/files/mobile-backup-settings)
