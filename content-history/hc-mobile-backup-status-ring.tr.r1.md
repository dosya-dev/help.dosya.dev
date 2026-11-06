---
{
  "articleId": "hc-mobile-backup-status-ring",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil yedekleme durum halkasını okuyun",
  "summary": "Halkanın üç saniyelik yenilenmesi dâhil mobil yedeklemenin yedekli, bekleyen, hatalı, atlanan, duraklatılan ve filtreli durumlarını doğru okuyun.",
  "category": "files",
  "articleSlug": "mobile-backup-status-ring",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/coverage.ts, apps/mobile/src/backup/ui/CoverageRing.tsx, apps/mobile/src/backup/ui/CoverageFigures.tsx, apps/mobile/src/backup/ui/coverageScope.ts, apps/mobile/src/backup/ui/engineStatus.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "mobil yedekleme durum halkası",
    "mobil yedekleme durumu ve araç takımları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "e65e5cb86aca471fde934751d522110aed4e80959a465dcf1ef0eb64833686fd"
}
---
Yedekleme halkası geçerli filtre kapsamındaki uygun fotoğraf ve videoları ölçer. Depolama ölçeri değildir. Yalnızca kayıt listesine taranmış satırlardan da türetilmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" alt="Yedeklenen oranı, Yedeklendi ve Bekliyor sayılarını, Hata ve fazla büyük sayılarını, kapsam metnini ve halka denetimi durumlarını gösteren mobil yedekleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce yedekli oranı ve kapsamı okuyun. Üç sayı sütununu karşılaştırıp hatalı veya fazla büyük öğeleri açın. Halkanın işlemini ve duraklama durumunu yorumlayın. <a class="workflow-map-full" href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Arşiv izni saymaya elveriyorsa başlık **_total_ öğeden _uploaded_ tanesi korunuyor** olur. Yay bu oranı kullanır. Canlı çalışmada kayıt sayıları 3 saniyede bir, geçen süre saati her saniye güncellenir.

## Adımlar

1. **Yedek** sekmesini açın. Yayı yorumlamadan halkanın iç başlığını okuyun.
2. **Yalnızca fotoğraflar**, **3 klasör** veya **17 Eyl 2025 tarihinden itibaren** gibi kapsam satırını okuyun. Sınırlayan ayarı değiştirmek için dokunun.
3. Altındaki **Yedeklendi**, **Bekliyor** ve **Hata** sayılarını karşılaştırın. Hata altında ayrıca **_N_ öğe çok büyük** görünebilir.
4. Hata veya boyut atlaması varsa Hata sütununa dokunun. **Başarısız öğeler** içinde adları ve mesajları okuyun.
5. Merkez ve açıklamayı okuyun: **Yedekle**, **Yedeklemeye devam et**, **Durdurmak için dokunun**, **Dokunup yeniden deneyin** veya **Yedekleme için bir çalışma alanı seçin**.
6. Buluttaki **Dosyalar** bölümünde, halka **Korumalı** durumunu gösterdiğinde sonucu doğrulayın. Halka arşiv kapsamını açıklar; tek bulut dosyasının açılmasını değil.

### Sayılar nasıl hesaplanır?

**Yedeklendi**, güncel uygun arşiv boyutunu aşmayacak şekilde sınırlanan yüklenmiş kayıt sayısıdır. **Bekliyor**; uygun öğelerden yüklenen, boyutla atlanan ve hatalı satırlar çıkarılarak hesaplanır. Kuyruktakiler beklemede kalır. Büyük arşiv, sırf küçük tarama dilimi kaydedildi diye bitmek üzere görünmez.

Okunabilir arşiv toplamı yoksa dosya.dev kayıt sayılarını kullanır. Yüklenen, tamamlanan sayıdır. `pending` ve `queued` ikisi de Bekliyor’a girer. Kısıtlı fotoğraf izni bu yüzden paydayı erişilemez veya tüm telefon arşivinden küçük yapabilir.

### Halka durumları

- **Taranıyor…**, uygun medya bulunduğunu belirtir.
- **Yedekleniyor**, yeşil etkin merkez kullanır. Açıklamaya hız, tahmini kalan süre ve geçen süre eklenebilir.
- **Wi-Fi beklenirken duraklatıldı**, **Şarj cihazı beklenirken duraklatıldı** veya **Çevrimdışı duraklatıldı** durumlarında, koşul düzelince yedekleme otomatik sürer.
- **Cihaz soğuyor…**, ısı nedeniyle yavaşlatmanın etkin olduğunu belirtir; yedekleme otomatik sürer.
- Uyarı renginde **Duraklatıldı** ve **Dokunup yeniden deneyin**, ilke beklemesi değil engelleyici hatadır.
- Otomatik yedekleme açık ve engelleyici iş yoksa **Korumalı**, kapalıysa **Hazır** görünür.

## Beklenen sonuç

Yedekli oran; seçili medya türü, klasör ve başlangıç tarihine uyar. Uygun öğeler sonuçlandıkça Bekliyor azalır. Hata ve fazla büyük öğelere ayrı işlem yapılabilir. Açıklama, dokunmanın başlatma, durdurma, sürdürme veya yeniden deneme olduğunu belirtir.

## İlgili rehberler

- [Mobil yedeklemeyi izleme](/files/mobile-backup-progress)
- [Duraklayan arka plan yedeklemesini düzeltme](/troubleshooting/mobile-background-backup)
