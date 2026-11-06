---
{
  "articleId": "hc-desktop-read-activity-row",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü senkronizasyon etkinliği satırını okuyun",
  "summary": "Masaüstü senkronizasyon etkinliğinde zamanı, çift adını, ham mesajı ve canlı geçen süreyi yorumlayın. Ayrı yapılandırılmış aktarım ilerlemesi görünümünü öğrenin.",
  "category": "desktop",
  "articleSlug": "desktop-read-activity-row",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/index.ts ve apps/desktop/src/main/sync/types.ts üzerinden yerel olarak doğrulandı. Üretim senkronizasyon günlükleri veya müşteri çalışma alanı verileri okunmadı.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "masaüstü etkinlik satırını okuma",
    "masaüstü tanılama bilgileri ve kurtarma ayrıntıları",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "4a0dd593a887fb07377f05d01e21ca11e99237924715bd18b0980ca7fccb5587"
}
---
**Senkronizasyon → Etkinlik** satırı, zaman damgalı motor mesajıdır. Yapılandırılmış aktarım sonuç kaydı değildir. Dosya yönü, bayt ilerlemesi, yüzde ve tahmini kalan süre etkin aktarımda ayrıca **Genel bakış** bölümündedir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" alt="Dört panel: boş etkinlik, yerel günlük zamanı, bulut klasörü veya çift kimliği ve Genel bakışta ayrıntılı canlı aktarım alanları." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Günlük zamanı ve çift kimliği için Etkinlik’i okuyun. Yön, bayt, hız veya tahmini kalan süre için Genel bakış kullanın. <a class="workflow-map-full" href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Başlamadan önce**

- **Senkronizasyon** bölümünü açıp ilgili çifti veya bulut klasörünü belirleyin.
- Etkinlik genel son günlük listesini alır. Alan değiştirmek her görünen satırın seçili çalışma alanına ait olduğunu kanıtlamaz.

## Adımlar

1. **Etkinlik** sekmesini seçin. Kayıt yoksa **Henüz senkronizasyon etkinliği yok** ve **Senkronizasyon başladığında etkinlikler burada gösterilir.** görünür.
2. İlk sütunu saat, dakika ve saniyeyle yerel zaman olarak okuyun. Sunucu tamamlanma kaydını değil, motorun mesajı eklediği anı belirtir.
3. İkinci sütun bulut klasörü adıdır. Mevcut çift listesi günlükteki çift kimliğini çözemiyorsa dosya.dev kimliğin ilk sekiz karakterini gösterir.
4. Kalanı ham motor mesajı olarak okuyun. Tam söyleneni yorumlayın. Satırda ayrı yön, ilerleme veya son durum alanları yoktur.
5. Etkin çiftler için günlüğün üstündeki canlı başlığı kullanın. Bulut klasörünü, `statusText` veya **Senkronize ediliyor…** ve saniyede bir yenilenen geçen süreyi gösterir.
6. Etkin yükleme/indirme simgeleri, adlar, aktarılan baytlar, dosya sayıları, yüzde, hız ve tahmini kalan süre için **Genel bakış** bölümünü açın. En fazla beş etkin aktarım satırından sonra `+N more transferring...` satırı görünür.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Zaman damgası, klasör tanıtıcısı ve mesaj sütunlarıyla doğrulanmış masaüstü senkronizasyon etkinliği arayüzü." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Günlük satırı zaman, çift etiketi ve motor mesajından oluşur. Aktarım ölçümleri başka yerdedir. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Doğru yorum, yapılandırılmış alan uydurmadan zaman ve ham mesajı çifte bağlar. Motor en fazla 200 günlük kaydı tutar. Her durum yanıtı en yeni 50’sini gösterir.

İlerleme takılmış görünüyorsa bildirmeden önce canlı başlığı ve Genel bakış durumunu karşılaştırın. Bir saniyelik sayaç çiftin etkin olduğunu gösterirken bile uzun aşamada Etkinlik sessiz kalabilir.

## İlgili rehberler

- [Masaüstü senkronizasyon sorunlarını giderin](/desktop/sync-issues)
- [Masaüstü sorun bildirimi oluşturun](/desktop/desktop-problem-report)
