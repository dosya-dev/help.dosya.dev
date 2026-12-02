---
{
  "articleId": "hc-plan-cancel-downgrade",
  "locale": "tr",
  "revision": 4,
  "title": "Dosyalarınızı gözden kaybetmeden iptal edin veya daha küçük bir plana geçin",
  "summary": "İptali dönem sonuna planlayın veya düşük planı onaylayın. Orantılı ücretlendirmenin ve depolamanın nasıl etkilendiğini öğrenin; yüklemeler durmadan önce durumu düzeltin.",
  "category": "account",
  "articleSlug": "cancel-or-downgrade",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-10-14 tarihinde apps/web/src/components/billing/cancel-dialog.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/cancel.ts, apps/api/src/pages/api/billing/subscription.ts ve apps/api/src/pages/api/billing/cron.ts üzerinden yerel doğrulama yapıldı. Üretim faturalandırması değiştirilmedi.",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-download-files",
    "hc-account-deletion"
  ],
  "keywords": [
    "aboneliği iptal etme",
    "alt plana geçme",
    "faturalandırma sona erme tarihi",
    "depolama sınırını aşma",
    "aboneliği sürdürme",
    "bulut depolama"
  ],
  "sourceRevision": 7,
  "sourceHash": "929bc3a82636a0bc3235e4b9cff8924884e78bf023604412553512d5a96b7f04"
}
---
İptal etmek ve daha düşük plan seçmek farklı işlemlerdir. **Aboneliği iptal et**, aboneliğin tamamının sona ermesini planlar. **Planı değiştir** ise aboneliği yeni kalemlerle hemen günceller ve Stripe orantılı ücretlendirme uygular.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" alt="Aboneliği iptal et ile Planı değiştir işlemlerini dönem sonu ve anlık güncelleme sonuçlarıyla ayıran Faturalandırma karar haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İptalde İptal ediliyor durumu ve sona erme tarihi görünür. Onaylanan daha düşük plan, aboneliği güncelleme akışıyla etkin planın yerini alır. <a class="workflow-map-full" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Faturalandırma bölümünde sahip olduğunuz çalışma alanlarının kullanımını **Toplam sınır** ve hedef planın kapasitesiyle karşılaştırın.
2. Yenilemeyi durdurmak için **Aboneliği iptal et** düğmesine tıklayın. **Abonelik iptal edilsin mi?** penceresini okuyup onaylayın. **Aboneliği sürdür** faturalandırmayı değiştirmeden pencereyi kapatır.
3. Plan ve tüm ek alanlar gösterilen sona erme tarihine kadar etkindir. Sonra eski sınır 14 günlük ek süre boyunca geçerli kalır. Ardından Ücretsiz planın 5 GB sınırı uygulanır.
4. Bunun yerine daha küçük bir ücretli seviye seçmek için **Planı değiştir** düğmesine tıklayın. dosya.dev, hangi mevcut plan/kapasitenin hangi yeni plan/kapasiteyle değiştirildiğini açıkça belirten ikinci bir onay ister.
5. İki işlemden sonra da Faturalandırma sayfasını yeniden yükleyin. İptalde **İptal ediliyor**, **Ends [date]** ve **Aboneliği sürdür** görünür. Plan değişikliği başarı sayfasını ve makbuzu açar.

İptal veya kota aşımı nedeniyle dosyalar hiçbir zaman otomatik olarak silinmez. Kullanım geçerli sınırı aşınca, yer açılana veya kapasite geri gelene kadar sahip olduğunuz tüm çalışma alanlarında yüklemeler durur.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="İptal veya alt plana geçiş sonrası kalan kapasiteyi sahip olunan alanların kullanımıyla karşılaştırmak için depolama dökümü ve Toplam sınır." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Gelecekteki yüklemeleri durdurabilecek daha küçük bir kapasite seçmeden önce kapasiteyi oluşturan her kalemi ve kalın yazılan toplamı not edin. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Abonelik için geri alınabilir bir dönem sonu iptali planlanır veya onaylanan daha küçük plan uygulanır. Mevcut dosyalar olağan izinler çerçevesinde okunabilir kalır.

İptali geri almak için sona erme tarihinden önce **Aboneliği sürdür** kullanın. Yanlışlıkla daha düşük plan seçtiyseniz **Planı değiştir** seçeneğini yeniden açıp istediğiniz seviyeyi seçin. Bu düzeltme yeni bir Stripe orantılı ücretlendirmesi oluşturabilir.

Planınızı App Store veya Google Play’den mi aldınız? Bu durumda planı orada iptal edin; adımlar [Mağaza planını yönetme](/account/store-plan-manage) rehberinde. Plan sona erdikten sonra dosyalarınıza ne olacağını görmek için [Kullanılmayan hesaba veya sona eren plana ne olur](/account/inactive-account-ended-plan) rehberini okuyun.

## İlgili rehberler

- [Sınırı aşan hesabı hazırlayın](/account/plan-prepare-over-quota)
- [Bekleyen plan düşürme işlemini inceleyin](/account/plan-review-pending-downgrade)