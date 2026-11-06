---
{
  "articleId": "hc-duplicates-run-scan",
  "locale": "tr",
  "revision": 1,
  "title": "Birebir yinelenen dosya taramasını çalıştırın",
  "summary": "Taramanın ne zaman çalıştığını, yalnız D1 depolama desteğini, 256 MiB sınırını, ilerlemeyi, görünürlüğü ve boş sonucun anlamını öğrenin.",
  "category": "files",
  "articleSlug": "duplicates-run-scan",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts, apps/api/src/pages/api/duplicates.ts, apps/api/src/pages/api/internal/duplicate-hash-scan.ts, apps/api/src/lib/duplicates/plan.ts, apps/api/src/lib/duplicates/group.ts, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/cron/src/index.ts ve apps/cron/wrangler.jsonc incelendi. Etkinleştirme, data_home=do için yalnız D1 tarayıcısı sınırlaması, otomatik iki dakikalık zamanlama, sayfanın 15 saniyelik sorgusu, çalıştırma başına 100 aday/384 MiB, dosya başına 256 MiB, üç deneme, erişim/görünürlük kapsamı, grup sınırı ve boş/hata etiketleri doğrulandı. Yalnız yerel kaynaklar ve testler kullanıldı; üretim zamanlayıcısı ve nesne okumaları çalıştırılmadı.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "yinelenen dosya taraması çalıştırma",
    "yinelenen dosyaları temizleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "4171217d0406f061c47534097cd47b6035fb19f1f42443ddac730e1c5ce46eea"
}
---
dosya.dev birebir yinelenenleri arka planda bulur. **Yinelenen dosyalar** bölümünü açmak isteğe bağlı tarama başlatmaz; güncel web sayfasında **Run scan** düğmesi yoktur. Çalışma alanı ayarını, rolünde **Ayarlara erişim** ve **Yinelenen dosya taramasını değiştir** bulunan bir oturum çalışma alanı ayarları API’siyle veya operatör etkinleştirmelidir. Yayımlanmış istemciler bu anahtarı sunmaz.

<figure class="help-screenshot"><a href="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp" alt="Çalışma alanında etkinleştirme, zamanlanmış özet hesaplama, tarama sayacı ve aynı içerik gruplarını gösteren dört aşamalı harita." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Tarama açılınca uygun dosyalar kuyruğa alınır. Zamanlanmış gruplarda aynı içerik adaylarının özeti hesaplanır; iş sürerken Yinelenen dosyalar sayfası yenilenir. <a href="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Çalışma alanı yöneticisiyle taramanın etkin olduğunu doğrulayıp doğru alanda **Yinelenen dosyalar** bölümünü açın. Rolünüzde **Dosyalara erişim** yoksa API `You don't have access to the files page` döndürür. Sayfa `scan_enabled: false` yanıtını göstermez; tarama kapalıyken **Yinelenen dosya bulunamadı** görünebilir. Boş ekran tek başına etkinleştirmeyi kanıtlamaz.
2. Operatör veya destekten içerik yerleşimini doğrulamasını isteyin. Zamanlanmış tarayıcı dosya satırlarını hâlâ doğrudan D1’den okur. `data_home` değeri `do` olduğunda ayarı açmak nesne tarafı kuyruğunu yeniden etkinleştirir; yalnız D1 okuyan tarayıcı bunu tüketmez. Bu dosyalarda otomatik özet hesaplama şu an kullanılamaz.
3. **24 dosya hâlâ taranıyor** gibi ilerleme göstergesini bulun. Bekleyen sayısı sıfırdan büyükken web sayfası 15 saniyede bir güncel sonuç ister. Sayfadan ayrılabilirsiniz; D1 kullanan çalışma alanında tarayıcı bağımsız zamanlamayla çalışır.
4. Çalışan kuyruğun bitmesini bekleyin. Üretim cron’u iki dakikada bir, en fazla 100 aday ister. Bir çalıştırma en fazla 384 MiB uygun içerik okur; büyük kuyruk birkaç döngü sürebilir.
5. Grupları göründükçe inceleyin. Önce boyutlar karşılaştırılır; tam baytlar yalnız aynı boyutta eşi olan dosyalardan okunur. Aynı içerik özeti tam eşleşme grubu oluşturur; ad, uzantı ve klasörler farklı olabilir.
6. Dosyanın bulunduğu konumu satırın klasör kontrolüyle inceleyin. Dosyalar oluşturulma zamanına göre en yeniden en eskiye sıralanır; ilk kopyada **en yeni** işareti vardır.
7. Temizlemeden toplamı okuyun. Yanıt, boşaltılabilir toplam alanı en yüksek olan en fazla 100 grubu içerir. Daha fazlasında **_N_ gruptan en büyük 100 grup gösteriliyor. Bunları temizlediğinizde diğerleri yukarı taşınır.** yazar. Başlıktaki toplamlar yine tüm grupları kapsar.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Yinelenen dosyalar sayfasında birebir kopya grupları, en yeni işaretleri, klasör konumları, grup boyutları ve boşaltılabilir toplam baytlar." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Her sonuç birebir aynı baytları gruplar. Tutulacak kopyayı bilinçli seçmeniz için klasör konumu ve oluşturulma sırası görünür kalır. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

268.435.456 baytı (256 MiB) aşan dosyalar fazla büyük olarak işaretlenir; bu sürümde özetleri hesaplanmaz. Hesaplama hatası en fazla üç kez denenir. Bu yüzden **Yinelenen dosya bulunamadı**, uygun ve görünür dosyalarda şu an bilinen birebir grup olmadığını belirtir. Büyük veya tekrar hata veren dosyaların farklı olduğunu kanıtlamaz.

`data_home = do` çalışma alanında düşmeyen sayaç bilinen sınırlamayla uyumludur. Mevcut özetler grup oluşturabilir; daha çok cron döngüsü beklemek nesne kuyruğundaki satırların özetini hesaplatmaz. Ürün veri deposuna uygun tarayıcı sunana kadar desteğe başvurun.

Sonuç, görüntüleyen üyenin sınırlarına da uyar. Kök klasörle sınırlı üye yalnız o ağacı görür. Gizli dosyalar gruplamadan çıkarılır; gizli kopya görünmez, yanıltıcı tek dosyalık grup da bırakmaz. **Dosya ve klasörleri gizle** izni olan üyeler, ayrıcalıklı görünürlük kuralıyla gizli içeriği görebilir.

Yükleme hatasında **Yinelenen dosyalar yüklenemedi** ve **Yeniden dene** görünür. **Dosyalarınız taranıyor**, uygun iş kaldığını belirtir. Bekleyen sıfır olunca kalıcı boş görünüm **Yinelenen dosya bulunamadı** ve **Bu çalışma alanındaki tüm dosyalar benzersiz. Yeni yüklenenler otomatik kontrol edilir.** der.

## Beklenen sonuç

D1 tabanlı, taraması açık çalışma alanında uygun dosyalar otomatik işlenir, sayaç zamanlanmış çalıştırmalarda düşer ve içerik değişmeden birebir gruplar oluşur. `data_home = do` çalışma alanı mevcut tarayıcıyla bu sonuca ulaşmaz. Özet hesaplama salt okumadır; silme yalnız kopyaları ayrı seçip çöp kutusuna taşımayı onaylarsanız yapılır.

## İlgili kılavuzlar

- [Birebir yinelenen dosyaları inceleyin](/files/review-duplicates)
- [Silinen dosyaları geri yükleyin](/files/restore-deleted)
