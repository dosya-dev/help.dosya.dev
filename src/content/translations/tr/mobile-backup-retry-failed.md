---
{
  "articleId": "hc-mobile-backup-retry-failed",
  "locale": "tr",
  "revision": 1,
  "title": "Başarısız mobil yedekleme öğelerini yeniden deneyin",
  "summary": "Mobil yedeklemenin tüm hata satırlarını topluca sıfırlayın. Ön plan ve arka planın beş deneme durumlarını, boyut atlamalarını ve ciddi duraklamaları ayırın.",
  "category": "files",
  "articleSlug": "mobile-backup-retry-failed",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/backup-failed.tsx, apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/ledger.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/src/backup/transport/backgroundTransport.ts, apps/mobile/src/backup/ui/ActivityFeed.tsx ve apps/mobile/src/backup/ui/CoverageRing.tsx üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "mobil yedekleme hataları yeniden dene",
    "mobil yedekleme durumu ve araç takımları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "cdd73d03f230debc29185cca3a011fc70fc0e5c5d2040da2707571db274dd5f5"
}
---
dosya.dev’in **Başarısız öğeler** ekranı, durumu `error` olan tüm kayıt satırlarını listeler. Beş denemeye ulaşmasını beklemez. Ön plan işleme, arka plan hazırlığı ve yerel arka plan aktarımı farklı yeniden deneme kuralları kullanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" alt="Mobil yedekleme hatası: Başarısız öğelerde tüm hata satırlarını inceleyin. Ortak nedeni düzeltip tek toplu yeniden denemeyi kullanın. Ayrı duraklama durumunu temizleyip güncel sonucu doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobil yedekleme hatası: **Başarısız öğeler** ekranını açıp tüm hata satırlarını inceleyin. Ortak nedeni düzeltip tek toplu **Tümünü yeniden dene: N** işlemini kullanın. Ayrı **Duraklatıldı** durumunu temizleyip güncel sonucu doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Ekranın içeriği**

Yedek sekmesindeki hata sayısına dokunup **Başarısız öğeler** ekranına gidin. Ekran, etkin çalışma alanında bir kez hata veren veya beş denemesini tüketen tüm `error` satırlarını içerir. Listede en yeni en fazla 200 hata satırı tutulur. Daha fazlasında **Toplam _N_ öğenin en yeni 200 tanesi gösteriliyor.** yazar. Düğme sayısı ve sıfırlama yine gerçek toplamı kullanır.

## Adımlar

1. Dosya adlarını ve hataları aynen okuyun. Ortak nedeni düzeltin: fotoğraf erişimi, aslı okuma, hedefin kilidini açma veya izin verme, yeniden bağlanma, çalışma alanı depolaması ve üyelik.
2. Hatalar açıklanamıyorsa **Bu hataları bildir** seçeneğini seçin. Rapor, gösterilen 200 dışındakiler dâhil toplam `error` sayısını içerir.
3. **1 öğeyi yeniden dene** veya **Tümünü yeniden dene: _N_** düğmesine dokunun. Öğe ayrıntısı veya satır başına yeniden deneme yoktur. Toplu işlem etkin alandaki her `error` satırını `pending` yapar, deneme sayısını sıfırlar, kayıtlı hatayı temizler ve yedekleme başlatır.
4. **1 öğe yeniden deneniyor** veya **_N_ öğe yeniden deneniyor** mesajını izleyin. Sıfırlama veya başlatma çağrısı hata verirse **Yeniden deneme tamamlanamadı: _reason_** yazar.
5. Buluttaki **Dosyalar** bölümünü denetleyip **Başarısız öğeler** ekranını yeniden açın. Başarılı satır listeden çıkar. Yeni hata ve deneme sayısıyla geri dönebilir.

### Beş deneme sınırı yola göre nasıl değişir?

Ön planda, beş denemeden az olan `error` satırı sonraki çalışmada denenebilir. Tarayıcı beşinciden sonra dışlar. Yerel arka plan aktarım hatalarıysa satırı `pending` yapıp bir deneme ekler. Planlayıcı `attempts < 5` iken yeniden deneyebilir.

Okunamayan yerel arka plan hazırlığında da satır `pending` kalır, deneme sayısı artar. Beş denemede planlayıcı satırı dışlar. Ancak `error` olmaz. Bu yüzden **Başarısız öğeler** içinde görünmez ve **Tümünü yeniden dene: N** ile sıfırlanmaz. Asıl dosya artık okunabildiği hâlde bu durumda takılıysa hata ekranından sıfırlanmasını beklemeyin; bildirin.

Boş arka plan hazırlama dosyası veya doğrudan yükleme başlatma reddi hemen `error` olur. **Başarısız öğeler** içinde görünür ve beşten az denemesi olsa da toplu yeniden denemeyi bekler. Yerel hazırlama kapasitesi sınırına veya cihaz alanı sınırına ulaşılması öğenin deneme sayısını artırmaz.

### Atlanan dosyalar ve ciddi duraklamalar

**Boyut sınırınız nedeniyle atlandı** altındaki satırlar yeniden denemeye dâhil değildir. **Boyut sınırını değiştir** seçeneğini kullanın. Ayar değişmezse dosya yine atlanır. Bu liste de gerçek toplamı koruyarak en yeni en fazla 200 satırı yükler.

Çalışma alanını durduran hata, sonraki öğeler başlamadan etkilenen öğeyi kaydedip ayrıca **Duraklatıldı** durumuna geçirebilir. Alan sorununu düzeltip ana **Yedek** ekranına dönün. **Dokunup yeniden deneyin** yazan **Duraklatıldı** yedekleme denetimine dokunun. **Tümünü yeniden dene: N** hata satırlarını sıfırlar; alan duraklamasını tek başına temizlemez.

Hata veya boyut atlaması kalmayınca **Hiçbir işlem başarısız olmadı. Bu çalışma alanındaki her öğe tamamlandı veya hâlâ sırada.** yazar. Ekran yalnızca `error` ve `skipped_large` satırlarını denetler. Bu yüzden mesaj, deneme sınırına ulaşmış bekleyen arka plan hazırlık satırını da kapsayabilir.

## Beklenen sonuç

Neden düzeltilince toplu düğme, etkin alandaki görünen/görünmeyen tüm `error` satırlarını sıfırlayıp çalışma başlatır. Boyut atlamaları, ayrı alan duraklaması ve sınırına ulaşıp `pending` kalan arka plan hazırlıkları ayrı kurtarma adımları gerektirir.

## İlgili rehberler

- [Mobil yedeklemeyi izleme](/files/mobile-backup-progress)
- [Duraklayan arka plan yedeklemesini düzeltme](/troubleshooting/mobile-background-backup)