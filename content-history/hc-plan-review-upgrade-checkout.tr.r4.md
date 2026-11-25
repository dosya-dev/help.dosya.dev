---
{
  "articleId": "hc-plan-review-upgrade-checkout",
  "locale": "tr",
  "revision": 4,
  "title": "Ödemeden önce depolama alanı yükseltmesini inceleyin",
  "summary": "Depolama alanı yükseltmesini güvenle onaylayıp ödemeden önce planı, dönemi, ek miktarlarını, promosyonu ve güncel Stripe toplamını inceleyin.",
  "category": "account",
  "articleSlug": "plan-review-upgrade-checkout",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "2026-10-14 tarihinde apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/pages/api/billing/preview.ts, apps/api/src/pages/api/billing/checkout.ts ve apps/api/src/pages/api/billing/subscription.ts kaynakları yerel olarak doğrulandı. Üretimde ödeme adımı denenmedi. Fiyatlar, plan boyutları ve ek depolamanın yeni alıcılara satışının sona ermesi 2026-11-02 tarihinde apps/api/src/lib/plans.ts ve apps/api/migrations/0495_pricing_2026_11.sql kaynaklarından doğrulandı.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "plan depolama alanı yükseltme ödemesi",
    "plan ve depolama alanı değişikliği ayrıntıları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "290e15be94901d721d0151b2e67788e506f1e811418f05b3f7f49593502b0699"
}
---
Stripe’a gitmeden önce dosya.dev’de sepeti, özellikle plan boyutunu, dönemi ve ek satırlarını inceleyin.


<figure class="help-screenshot"><a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp" alt="Seçilen planı, dönemi, 100 GB ek alan miktarını, promosyon sonucunu ve güncel Stripe toplamını gösteren yükseltme sepeti." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Depolama alanı satın alımını onaylamak için dosya.dev’den çıkmadan sepetteki miktarları ve orantılı ücretlendirme veya ödeme tutarını doğrulayın. <a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Faturalandırmayı açıp **Planı değiştir** seçeneğini seçin. Ek depolama alanı artık yeni alıcılara satılmadığından, daha fazla alan için daha yüksek kapasiteli bir plan seçin.
2. Planı, aylık veya yıllık ödeme dönemini ve her ekin miktarını doğrulayın. Plan kapasiteleri 20 TB'a kadar çıkar.
3. Promosyonun tutarını veya yüzdesini, süresini, dönem kısıtını ve kullanılabilirliğini kontrol ettikten sonra promosyonu uygulayın. Sunucu promosyonu tekrar doğrular.
4. Güncel ödeme tutarını ve oluşan kapasiteyi mevcut kullanımla karşılaştırın. Mevcut abonelikte yeni bir ödeme beklemek yerine orantılı ücretlendirme önizlemesini inceleyin.
5. Devam işlemini bir kez başlatın. Kimlik doğrulama ve dosya.dev’e dönüş boyunca Stripe sekmesini açık tutun.

Seçicinin yüklediği katalog geçerlidir. Katalog yüklenemediğinde kullanılan varsayılan plan kapasiteleri, Starter için 100 GB ile başlayıp 20 TB'a kadar çıkar. Etkin fiyat ve kullanılabilirlik sunucuda değiştirilebilir.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Mevcut kapasiteyi incelenen ödemeden beklenen toplamla karşılaştırmak için depolama alanı dökümü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Stripe tamamlanıp dosya.dev senkronize olduktan sonra planlanan temel plan ve ek miktarları bu dökümle uyuşmalıdır. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Onaylanan satın alma doğru planı, dönemi ve depolama alanı miktarını içerir. Tarayıcı ikinci ödeme yapmadan dosya.dev başarı durumuna döner.

Eski ve yeni planı adlandıran sunucu reddi, yükseltme hatası değil düşürme denetimidir. Geçersiz promosyonda kodu kaldırın veya tekrar göndermeden uygun fatura dönemi seçin.

## İlgili rehberler

- [Gereken depolama alanını hesaplayın](/account/plan-estimate-storage-upgrade)
- [Tamamlanan değişikliği doğrulayın](/account/verify-plan-change)
