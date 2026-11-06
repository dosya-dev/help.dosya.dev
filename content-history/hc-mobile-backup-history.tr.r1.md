---
{
  "articleId": "hc-mobile-backup-history",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil yedekleme geçmişini inceleyin",
  "summary": "Cihaza özel Yedek Etkinlik akışındaki yedeklendi, zaten yedekli, hata ve yeni öğe yok satırlarını okuyun. Saklama süresini ve çıkış yapmanın etkisini öğrenin.",
  "category": "files",
  "articleSlug": "mobile-backup-history",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/src/backup/history.ts, apps/mobile/src/backup/ui/ActivityFeed.tsx, apps/mobile/src/backup/orchestrator.ts ve apps/mobile/app/(tabs)/backup.tsx üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "mobil yedekleme geçmişi",
    "mobil yedekleme durumu ve araç takımları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "a2f06799bb6da3ddd18ad2f94a64fe420446422b3d53e8c4a31a8cc73116536e"
}
---
Mobil **Etkinlik** akışı son yedeklemelerin cihaza özel özetidir. Bir çalışmayı bulup önemli dosyaları bulut **Dosyalar** içinde doğrulayın. Satırı bayt düzeyinde sonuç kaydı saymayın.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp" alt="Mobil yedekleme Etkinliğini, son çalışma sayılarını, sonuç doğrulamasını ve yenilemeyi gösteren koyu dört adımlı akış." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kartlarda mobil yedekleme açılır, son çalışma incelenir. Aktarılan, atlanan ve başarısız öğeler karşılaştırılıp etkinlik görünümü yeniden açılır. <a href="/screenshots/mobile-backup-history-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Geçmiş satırında görünenler**

Her satır biçimlendirilmiş çalışma zamanı ve çalışma alanı adıyla başlar. İkinci satır **_N_ öğe yedeklendi** ile başlar. Sıfırdan büyükse **_N_ öğe zaten yedeklenmiş** ve **_N_ öğe hata verdi** eklenir. Üçü de sıfırsa **Yeni öğe yok** yazar. Kaydedilen büyük boyut nedeniyle atlama sayısı bu satırda yazmaz.

## Adımlar

1. **Yedek** sekmesinde **Etkinlik** bölümüne ilerleyin. Süren işler **Arşiviniz taranıyor…**, tek tek yükleme yüzdeleri, kuyruk sayısı ve en fazla beş güncel hata satırı gösterebilir. Ardından **_N_ öğe daha başarısız.** gelir.
2. Doğru çalışma alanının en yeni satırını bulun. Geçmiş yeniden eskiye sıralanır ve sayfa başına altı çalışma gösterilir.
3. Sayıları canlı durum ve **Başarısız öğeler** ekranıyla karşılaştırın. Çalışma hataları gösterebilir; fazla büyük öğeler ayrı boyut sınırı kategorisindedir.
4. **Dosyalar** bölümünü açın. Beklenen birkaç bulut dosyasının hedef klasörünü, boyutunu ve okunabilir içeriğini doğrulayın.
5. Akışta **Henüz yedekleme yok.** varsa çalışmanın gerçekten iş yaptığını doğrulayın. Elle başlatılıp iş yapmayan çalışma, boş geçmiş kaydı eklemeden Son çalışma durumunu güncelleyebilir.


**Saklama ve gizlilik**

Yerel SQLite tablosu en yeni 100 çalışmayı tutar, eskileri kaldırır. Akış bu cihazdadır; hesap geçmişi olarak eşitlenmez. Çıkış yapmak tabloyu tümüyle temizler. Çünkü satırlar aynı kurulumda başka hesabın güvenle kullanabileceği biçimde hesapla sınırlandırılmamıştır.

Saklama sınırı veya çıkış nedeniyle geçmiş satırının silinmesi, buluta yüklenen dosyaları silmez. Geçmiş sayısı da dosyanın o çalışmadan sonra yeniden adlandırılmadığını, taşınmadığını, kilitlenmediğini veya silinmediğini kanıtlamaz.

## Beklenen sonuç

Etkinlik akışı son çalışmayı cihaza özel sayılarla açıklar. Sayfalar, saklanan eski çalışmaları gösterir. Buluttaki Dosyalar önemli sonuçları bağımsız doğrular.

## İlgili rehberler

- [Mobil yedeklemeyi izleme](/files/mobile-backup-progress)
- [Duraklayan arka plan yedeklemesini düzeltme](/troubleshooting/mobile-background-backup)
