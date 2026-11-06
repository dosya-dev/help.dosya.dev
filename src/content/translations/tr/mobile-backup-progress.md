---
{
  "articleId": "hc-mobile-backup-progress",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil bulut yedekleme ilerlemesini izleyin",
  "summary": "dosya.dev’in yedekli, bekleyen, hatalı, kuyrukta, tarama, yükleme ve duraklama durumlarını okuyun. Telefondaki asıl dosyayı silmeden yeni bulut kopyasını doğrulayın.",
  "category": "files",
  "articleSlug": "mobile-backup-progress",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "Mobil kapsam hesabı, ilerleme halkası, motor durumları, canlı Etkinlik satırları, arka plan işleri, hata sayıları, geçmiş ve çalışma alanı doğrulaması için güncel yerel ürün kaynağıyla 2026-10-14 tarihinde doğrulandı. Görsel ve yinelenen metin, mevcut görev adımları ve ekran görüntüsü konusuyla karşılaştırıldı. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görseller değişmedi.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-background"
  ],
  "keywords": [
    "mobil yedekleme ilerlemesi",
    "bulut fotoğraf yedekleme durumu",
    "fotoğraf yükleme ilerlemesi",
    "yedekleme bekliyor",
    "yedekleme duraklatıldı",
    "dosya.dev mobil yedekleme"
  ],
  "sourceRevision": 3,
  "sourceHash": "f24fdbe054b225ec83c52670ada8918b23ecaad407e7aa4f0c65f4960d64b6a6"
}
---
Fotoğraf ancak yüklemesi bitip bulut kopyası açılabildiğinde yedeklenmiş sayılır. dosya.dev’in **Yedek** sekmesi arşiv kapsamını güncel aktarımdan ayırır. Halka, seçili kapsamın ne kadarının yedeklendiğini; döküm, çözülmemiş sayıları gösterir. **Etkinlik** güncel veya önceki çalışmanın yaptıklarını gösterir.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-progress-map-2026-10-14.webp"><img src="/screenshots/mobile-backup-progress-map-2026-10-14.webp" alt="Mobil bulut yedekleme ilerlemesi: Y öğeden X tanesinin korunduğunu okuyun. Toplam, telefondaki tüm fotoğraflar olmayabilir; dosya.dev filtrelerinden geçen erişilebilir arşivdir. Çalışma boşta duruma geçince aynı çalışma alanında Dosyalar bölümüne gidip yeni deneme fotoğrafını açın." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Arayüz haritası: kapsam halkasını okuyun. Sayı dökümünü ve Etkinliği inceleyip yeni bulut kopyasını açın. <a href="/screenshots/mobile-backup-progress-map-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Yedek sekmesinin üstündeki çalışma alanını doğrulayın.
- Toplama giren cihaz klasörü, medya türü, tarih ve boyutları bilmek için **Yedeklenenler** bölümünü inceleyin.
- Doğrulama için yeni, hassas olmayan bir fotoğraf bulundurun.
- **Yedekleme ayarları** bölümünde izin verilen ağ ve güç koşullarını sağlayın.

## Adımlar: yedekleme ilerlemesini okuma

1. **Yedek** sekmesini açın.
2. Kapsam halkasının merkezini okuyun:
   - **Taranıyor…**, uygun arşiv öğelerinin bulunduğunu belirtir.
   - **Yedekleniyor**, bir veya daha fazla yüklemenin etkin olduğunu belirtir.
   - **Wi-Fi beklenirken duraklatıldı**, **Şarj cihazı beklenirken duraklatıldı** veya **Çevrimdışı duraklatıldı** geçici beklemeyi belirtir.
   - **Cihaz soğuyor…** durumunda yedekleme, cihaz soğuyunca otomatik sürer.
   - Geçici beklemesiz **Duraklatıldı**, ilgilenilmesi ve yeniden denenmesi gereken kayıtlı hatadır.
   - **Korumalı**, otomatik yedekleme açıkken motorun boşta olduğunu belirtir.
3. **Y öğeden X tanesi korunuyor** bilgisini okuyun. Toplam, filtrelenmiş erişilebilir arşivdir; telefondaki tüm fotoğraflar olmayabilir.
4. **Yedeklendi**, **Bekliyor** ve **Hata** sayılarını karşılaştırın. Başarısız veya boyut nedeniyle atlanan varsa Hata alanına dokunun.
5. **Etkinlik** bölümüne ilerleyin. Çalışırken tarama, kuyruk sayısı, dosya yükleme yüzdeleri ve en fazla beş güncel hata gösterir.
6. Önceki çalışmaların zamanı, çalışma alanı, yüklenen ve zaten yedekli sayısı ve hataları için geçmişi inceleyin.
7. Çalışma boşta duruma geçince aynı çalışma alanında **Dosyalar** bölümüne gidip yeni deneme fotoğrafını açın.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Otomatik tam çözünürlüklü fotoğraf yedeklemeyi ve ilerlemeyi anlatan dosya.dev mobil sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Canlı aktarım durumunu Yedek sekmesinden, son bulut kopyası doğrulamasını Dosyalardan yapın. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yüklemeler sonuçlandıkça yedeklenen öğe sayısı artar, bekleyen öğe sayısı azalır. Etkinlik geçmişi tamamlanan çalışmayı doğru çalışma alanında kaydeder. Deneme fotoğrafı yenilemeden sonra dosya.dev’den açılır.

## Sınırlar ve önemli ayrıntılar

- Tarih, klasör, medya türü veya boyutla dışlananlar yedeklenen toplamın dışındadır.
- Hatalar ve boyut nedeniyle atlananlar ayrı sonuçlanır. **Bekliyor** sıfırken **Hata** veya **çok büyük** hâlâ inceleme isteyebilir.
- JavaScript yükleme listesi boşalsa da kuyruktaki iPhone arka plan işi sürebilir. Ekranda **Arka planda yükleniyor.** ipucu görünür.
- Sırf tarama bitti diye telefondaki asıl dosyayı silmeyin. Önce bulut kopyasını açın.

## Sorun giderme

**Toplam telefon arşivinden küçük.** Sınırlı fotoğraf erişimini ve tüm yedekleme filtrelerini denetleyin. Halka seçili kapsamı açıklar.

**İlerleme durakladı.** Bekleme veya uyarı metnini aynen okuyun. Geçici beklemede Wi-Fi veya gücü düzeltin. Ciddi duraklamada depolama, üyelik veya yükleme iznini düzeltip bir kez dokunarak yeniden deneyin.

**Dosya hatalı kalıyor.** Başarısız öğe görünümünde hatayı okuyup nedenini düzelterek yeniden deneyin. Deneme sınırından sonra otomatik yeniden deneme durur.

**Telefon medyası silinince sayı değişti.** Kapsam, güncel erişilebilir arşivden yeniden hesaplanır. Yükleme geçmişi, cihazdan kaldırılmış öğelerin kayıtlarını koruyabilir.

## İlgili rehberler

- [Mobil yedeklemeyi kurma](/files/mobile-photo-backup)
- [Arka plan yedeklemesini düzeltme](/troubleshooting/mobile-background-backup)
