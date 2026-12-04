---
{
  "articleId": "hc-billing-apply-coupon",
  "locale": "tr",
  "revision": 2,
  "title": "Promosyon veya kupon uygulayın",
  "summary": "Promosyon kodunu seçilen faturalandırma dönemine ve kalan kullanım sayısına göre doğrulayın. Satın almadan önce süresini, İndirim satırını ve son toplamı denetleyin.",
  "category": "account",
  "articleSlug": "billing-apply-coupon",
  "status": "published",
  "lastReviewed": "2026-12-02",
  "verification": "apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/coupon/validate.ts, apps/api/src/lib/billing/promo-interval.ts ve apps/api/src/lib/billing/promo-seats.ts üzerinden incelendi. Gerçek kod kullanılmadı. Üretim veya Stripe sorgusu yapılmadı.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "dosya.dev promosyon kodu uygulama",
    "bulut depolama kuponu",
    "faturalandırma indirimi",
    "yıllık promosyon kodu"
  ],
  "sourceRevision": 7,
  "sourceHash": "a92a1437342e368bce0badbac3e060a8976732c66c8616d7093bae4b113dcf5d"
}
---
Promosyon kodu ödemeden veya abonelik güncellemesinden önce etkin **Aylık** veya **Yıllık** sepete göre doğrulanır. Geçerliyse **[CODE] kodu uygulandı** görünür, **İndirim** satırı eklenir ve **Toplam** yeniden hesaplanır. Yalnız doğrulamak hesaptan ücret almaz veya kodu tüketmez.

Kodlar faturalandırma dönemi, geçerlilik süresi, etkinlik durumu, toplam kullanım kontenjanı, indirim süresi, para birimi veya uygun ürünlerle sınırlanabilir. Satın alma ya da mevcut abonelik güncellemesi gönderilince sunucu tekrar doğrular. Elle hesaplanan indirime güvenmeyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" alt="Faturalandırma dönemi seçimi, Promosyon kodu uygulama ve İndirim/Toplam satırlarının denetimi için plan seçici akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kodu uygulamadan önce faturalandırma dönemini seçin. Ardından süresini ve yeniden hesaplanan sepet toplamını doğrulayın. <a class="workflow-map-full" href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Faturalandırma** bölümünü açıp **Plan seç** veya **Planı değiştir** seçin.
2. Önce **Aylık** veya **Yıllık** seçin. Belirli bir dönemle sınırlı kodlar bu seçime göre değerlendirilir.
3. Sepetin amaçladığınız satın almayı temsil etmesi için planı ve ek alanları seçin.
4. Kodu **Promosyon kodu** alanına girip **Uygula** seçin.
5. Başarı metnini okuyun. Tek kullanımlık indirimde **Yalnızca ilk ödemede indirim sağlar** yazar. Tekrarlanan promosyon kaç ay geçerli olduğunu belirtir.
6. Yeşil **İndirim** satırının göründüğünü ve **Toplam** değerinin beklenen `/mo` veya `/yr` dönemini gösterdiğini doğrulayın.
7. Mevcut bir aboneliğiniz varsa orantılı ücretlendirme satırını da kontrol edin: değişiklik daha pahalıysa **Bugün alınacak (orantılı)**, daha ucuzsa **Tahmini sonraki fatura (orantılı fark dahil)** görünür. Promosyon indirimi ile orantılı ücretlendirme ayrı ayrı hesaplanır.
8. Yalnız satın alma veya güncelleme özeti hâlâ istenen planı, dönemi, depolamayı ve indirimli tutarı gösteriyorsa devam edin.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Faturalandırma promosyonunu uygulamadan önce amaçlanan depolama aboneliğini seçmek için plan genel görünümü örneği." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Önce hedef planı belirleyin. Kupon fiyat koşullarını değiştirir. Seçilen depolama planını sessizce değiştirmez. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Hatalar ve sınırlar

- **Enter a promo code**, başındaki ve sonundaki boşluklar temizlendiğinde gönderilen alanın boş olduğunu belirtir.
- **That promo code is invalid or expired**, bilinmeyen veya kullanılamayan kodu kapsar.
- **This code is for yearly billing only.** veya aylık karşılığı, sepetin yanlış dönemi kullandığını belirtir.
- **This code cannot be used with this billing period.**, ayarlı dönem listesinin seçime izin vermediğini belirtir.
- **This code has no seats left.**, kampanyanın Stripe kullanımlarıyla kayıtlı elle kullanımlarının üst sınıra ulaştığını belirtir.
- **Too many promo code attempts. Try again in [n] minutes.**, tekrarlanan bilinmeyen kod tahminleri sonrasındaki hesap kilididir. IP sınırlayıcısı da dakikada en fazla 30 kod arama denemesine izin verir.

Yıllık moddan Aylık moda veya tersine geçmek, diğer döneme kısıtlı kodu otomatik kaldırır ve nedenini açıklar. Başka uygun kod uygulayın veya desteklenen döneme dönün.

## Beklenen sonuç

Kod seçilen döneme bağlı kalır. Süresi açıktır. Ödeme veya abonelik güncellemesinden önce İndirim ve Toplam satırları eşleşir.

## İlgili kılavuzlar

- [Faturaları ve ödemeleri inceleyin](/account/invoices-and-payment)
- [Plan seçin veya değiştirin](/account/choose-plan)