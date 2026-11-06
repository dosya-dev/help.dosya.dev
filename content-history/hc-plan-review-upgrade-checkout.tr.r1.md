---
{
  "articleId": "hc-plan-review-upgrade-checkout",
  "locale": "tr",
  "revision": 1,
  "title": "Ödemeden önce depolama alanı yükseltmesini inceleyin",
  "summary": "Depolama alanı yükseltmesini güvenle onaylayıp ödemeden önce planı, dönemi, ek miktarlarını, promosyonu ve güncel Stripe toplamını inceleyin.",
  "category": "account",
  "articleSlug": "plan-review-upgrade-checkout",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/pages/api/billing/preview.ts, apps/api/src/pages/api/billing/checkout.ts ve apps/api/src/pages/api/billing/subscription.ts kaynakları yerel olarak doğrulandı. Üretimde ödeme adımı denenmedi.",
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
  "sourceRevision": 5,
  "sourceHash": "b80c5570e316bbd9a23948f42e0679f0e3f1ff15b46f031bee7a4d29b0081a27"
}
---
Özellikle plan depolama alanı ve 100 GB eki yan yanaysa dosya.dev’den Stripe’a gitmeden sepeti inceleyin.


<figure class="help-screenshot"><a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp" alt="Seçilen planı, dönemi, 100 GB ek miktarını, promosyon sonucunu ve güncel Stripe toplamını gösteren yükseltme sepeti." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Depolama alanı alımını onaylamak için dosya.dev’den çıkmadan her sepet miktarını ve oranlı ücretlendirme veya ödeme tutarını doğrulayın. <a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Faturalandırmayı açın. Temel planı değiştirmek için **Planı değiştir**, mevcut plan kartları gizli kalsın diye **Depolama alanı ekle** seçin.
2. Planı, aylık/yıllık dönemi ve her ekin miktarını doğrulayın. Bu örnek, en fazla 50 birime izin veren başlangıç `+100 GB` seçeneğini kullanır. Güncel katalog daha büyük kapasiteler de sunabilir.
3. Promosyonu tutar/yüzde, süre, dönem kısıtı ve kullanılabilirliğini kontrol ettikten sonra uygulayın. Sunucu tekrar doğrular.
4. Güncel ödeme tutarını ve oluşan kapasiteyi mevcut kullanımla karşılaştırın. Mevcut abonelikte yeni ödeme beklemek yerine oranlı ücretlendirme önizlemesini inceleyin.
5. Devam işlemini bir kez başlatın. Kimlik doğrulama ve dosya.dev’e dönüş boyunca Stripe sekmesini açık tutun.

Seçicinin yüklediği katalog geçerlidir. Güncel yedek plan kapasitesi Starter 100 GB ile Business 2 TB arasındadır. Etkin fiyat ve kullanılabilirlik sunucuda değiştirilebilir.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Mevcut kapasiteyi incelenen ödemeden beklenen toplamla karşılaştırmak için depolama alanı dökümü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Stripe tamamlanıp dosya.dev senkronize olduktan sonra planlanan temel plan ve ek miktarları bu dökümle uyuşmalıdır. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Onaylanan satın alma doğru planı, dönemi ve depolama alanı miktarını içerir. Tarayıcı ikinci ödeme yapmadan dosya.dev başarı durumuna döner.

Eski ve yeni planı adlandıran sunucu reddi, yükseltme hatası değil düşürme denetimidir. Geçersiz promosyonda kodu kaldırın veya tekrar göndermeden uygun fatura dönemi seçin.

## İlgili rehberler

- [Gereken depolama alanını hesaplayın](/account/plan-estimate-storage-upgrade)
- [Tamamlanan değişikliği doğrulayın](/account/verify-plan-change)
