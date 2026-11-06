---
{
  "articleId": "hc-mobile-backup-retry-large-video",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil yedeklemede büyük videoyu yeniden deneyin",
  "summary": "Büyük videonun neden atlandığını öğrenip mobil yedekleme boyut sınırını değiştirin. Yeniden denemeye güvenmeden güncel kısıtlamayı belirleyin.",
  "category": "files",
  "articleSlug": "mobile-backup-retry-large-video",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/backup-failed.tsx, apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/orchestrator.ts, apps/mobile/src/backup/ledger.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "mobil yedekleme büyük video yeniden dene",
    "mobil yedekleme kurtarma ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "25d7c37545a93236697cefb989221e5a2c021ca14d28ceb960e1d7449ed9920f"
}
---
Ayarlı sınırı aşan video, yükleme hatası olarak değil, `skipped_large` olarak kaydedilir. Mobil istemci atlanan satırı ve boyut ayarını gösterir. Ancak güncel kayıt mantığı, ayar değişince mevcut atlanan satırı kuyruğa döndürmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" alt="Büyük video yedekleme: Başarısız öğelerde boyut bölümünü açın. Büyük dosyaları atla ayarını değiştirip yeniden çalıştırın. Mevcut atlanan satırın şu an yeniden denenmediğini görün." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Büyük video yedekleme: **Boyut sınırınız nedeniyle atlandı** bölümünü inceleyip **Büyük dosyaları atla** için uygun bir değer seçin. Yedeklemeyi yeniden çalıştırın. Güncel istemcinin önceden atlanan satırı sıfırlamadığını unutmayın. <a class="workflow-map-full" href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Büyük dosyaları atla** seçenekleri **Sınır yok**, **200 MB üstü**, **1 GB üstü** ve **5 GB üstü** şeklindedir. Sınırı artırmak yeni bulunan videoları kabul edebilir. **Tümünü yeniden dene: N** yalnızca `error` satırlarını etkiler.

## Adımlar

1. **Yedek** sekmesini açıp **Hata** sayısına dokunun. Videoyu **Boyut sınırınız nedeniyle atlandı** altında bulun.
2. Kuralı değiştirmeden dosya adı, bayt boyutu ve kayıtlı mesajı denetleyin.
3. **Yedekleme ayarları** ekranına dönün. **Büyük dosyaları atla** ayarını açıp video boyutundan yüksek bir sınır veya **Sınır yok** seçeneğini seçin.
4. Videoları ve onları içeren cihaz klasörünü seçili tutun. Yeniden başlatmadan hedef çalışma alanını doğrulayın.
5. Yedeklemeyi başlatıp yeni uygun videolar için **Bekliyor**, halka ve etkinlik akışını izleyin.
6. Bu video atlananlarda kalıyorsa **Bu hataları bildir** seçeneğini kullanın veya desteğe başvurun. Yayımlanan istemci `skipped_large` satırını sıfırlayan denetim sunmaz.

### Neden yeniden deneme görünmez?

Hata ekranı atlanan satırlarda bilinçli olarak **Tümünü yeniden dene: N** yerine **Boyut sınırını değiştir** seçeneğini sunar. Toplu yeniden deneme yalnızca `error` satırlarını sıfırlar. Sonraki taramalarda düzenleyici, zaten `skipped_large` durumundaki öğeyi de atlar. Sınırı değiştirmek tek başına geçmiş satırını kuyruğa almaz.

Deneme sırasında cihazdaki asıl dosyayı silmeyin. Atlanan video dosya.dev’e kopyalanmamıştır. Onu güvenceye alan başarı bildirimi veya tamamlanmış satır yoktur.

### Büyük aktarımı duraklatabilecek diğer koşullar

Boyut sınırı ağ ve güç ilkesinden ayrıdır. **Yalnızca Wi-Fi** açıkken çalışma **Wi-Fi beklenirken duraklatıldı** durumunu gösterebilir. **Yalnızca şarj olurken** ile şarj bekleyebilir. Elle başlatılan çalışma, başlatma ilkesine rağmen başlayabilir. Ancak çalışırken ağ veya şarj değişirse koşul dönene kadar yüklemeler bekleyebilir.

## Beklenen sonuç

Yeni sınır altındaki yeni videolar kuyruğa girebilir. Önceden atlanan video, istemci satırını sıfırlamadığı için boyut nedeniyle atlananlar listesinde kalabilir. Buluttaki **Dosyalar** bölümünde görünüp doğru açılana kadar yedeklenmemiş sayın.

## İlgili rehberler

- [Başarısız yedekleme öğelerini yeniden deneme](/files/mobile-backup-retry-failed)
- [Arka plan yedeklemesi sorunlarını giderme](/troubleshooting/mobile-background-backup)