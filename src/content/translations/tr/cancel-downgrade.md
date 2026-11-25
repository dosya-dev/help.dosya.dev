---
{
  "articleId": "hc-plan-cancel-downgrade",
  "locale": "tr",
  "revision": 3,
  "title": "Aboneliği iptal ederken veya alt plana geçerken dosyalarınızı takip edin",
  "summary": "İptali zamanlayın veya küçük planı onaylayın. Orantılı ücretlendirme ve depolama etkilerini öğrenin. Yüklemeler yeniden duraklamadan önce durumu güvenle düzeltin.",
  "category": "account",
  "articleSlug": "cancel-or-downgrade",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/billing/cancel-dialog.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/cancel.ts, apps/api/src/pages/api/billing/subscription.ts ve apps/api/src/pages/api/billing/cron.ts üzerinden yerel doğrulama yapıldı. Üretim faturalandırması değiştirilmedi.",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-download-files",
    "hc-account-deletion"
  ],
  "keywords": [
    "aboneliği iptal etme",
    "daha düşük plana geçme",
    "faturalandırma bitiş tarihi",
    "depolama sınırı aşıldı",
    "aboneliği sürdürme",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "962e14e231a155be0772ac8f64f875acc4038b1ca7759e45e8b6850e9f670170"
}
---
İptal etmek ve daha düşük plan seçmek farklı işlemlerdir. **Aboneliği iptal et** tüm abonelik öğelerinin bitişini zamanlar. **Planı değiştir**, Stripe orantılı ücretlendirmesiyle yeni abonelik kalemlerini hemen gönderir.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" alt="Aboneliği iptal et ile Planı değiştir işlemlerini dönem sonu ve anlık güncelleme sonuçlarıyla ayıran Faturalandırma karar haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İptalde İptal ediliyor durumu ve bitiş tarihi görünür. Onaylanan daha düşük plan, abonelik güncelleme akışıyla etkin planın yerini alır. <a class="workflow-map-full" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Faturalandırma bölümünde sahip olunan çalışma alanlarının kullanımını **Toplam sınır** ve hedef plan kapasitesiyle karşılaştırın.
2. Yenilemeyi durdurmak için **Aboneliği iptal et** seçin. **Abonelik iptal edilsin mi?** penceresini okuyup onaylayın. **Aboneliği sürdür** faturalandırmayı değiştirmeden pencereyi kapatır.
3. Plan ve tüm ek alanlar gösterilen sona erme tarihine kadar etkindir. Sonra eski sınır 14 günlük ek süre boyunca devam eder. Ardından ücretsiz planın 5 GB sınırı uygulanır.
4. Bunun yerine daha küçük ücretli seviye için **Planı değiştir** seçin. dosya.dev hangi mevcut plan/kapasitenin hangi yeni plan/kapasiteyle değiştirildiğini açıkça belirten ikinci onayı ister.
5. İki işlemden sonra da Faturalandırma sayfasını yeniden yükleyin. İptalde **İptal ediliyor**, **Bitiş: [date]** ve **Aboneliği sürdür** görünür. Plan değişikliği başarı sayfasını ve makbuzu açar.

İptal veya kota aşımı nedeniyle dosyalar hiçbir zaman otomatik silinmez. Kullanım geçerli sınırı aşınca alan açılana veya kapasite geri gelene kadar sahip olunan tüm çalışma alanlarında yüklemeler duraklar.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="İptal veya plan düşürme sonrası kalan kapasiteyi sahip olunan alanların kullanımıyla karşılaştırmak için Depolama alanı dökümü ve Toplam sınır." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Yeni yüklemeleri duraklatabilecek daha küçük kapasiteyi seçmeden önce kapasiteyi oluşturan her kalemi ve kalın yazıyla gösterilen toplamı kaydedin. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Abonelik için geri alınabilir bir dönem sonu iptali planlanır veya onaylanan daha küçük plan uygulanır. Mevcut dosyalar olağan izinleri kapsamında okunabilir kalır.

İptali geri almak için sona erme tarihinden önce **Aboneliği sürdür** kullanın. Yanlışlıkla daha düşük plan seçtiyseniz **Planı değiştir** tekrar açıp istediğiniz seviyeyi seçin. Düzeltme başka Stripe orantılı ücretlendirmesi oluşturabilir.

## İlgili kılavuzlar

- [Kota aşan hesabı hazırlayın](/account/plan-prepare-over-quota)
- [Bekleyen plan düşürmeyi inceleyin](/account/plan-review-pending-downgrade)