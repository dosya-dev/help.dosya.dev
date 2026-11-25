---
{
  "articleId": "hc-billing-review-invoice-identity",
  "locale": "tr",
  "revision": 3,
  "title": "Faturadaki kişi ve şirket bilgilerini inceleyin",
  "summary": "Muhasebe veya masraf iadesi için kaydetmeden önce Stripe faturasındaki müşteriyi, fatura adresini, vergi alanlarını, para birimini ve fatura numarasını denetleyin.",
  "category": "account",
  "articleSlug": "billing-review-invoice-identity",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/billing.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/receipt.ts ve apps/api/src/pages/api/billing/portal.ts üzerinden yerel doğrulama yapıldı. Üretim faturaları açılmadı.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "faturalandırma fatura kimliği inceleme",
    "Fatura ve ödeme ayrıntıları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f5d6389f6b5f2f83efc38e6c71a3dcb3f55fa4cc1f1193dea20eaace40487e7"
}
---
Kişi veya şirket bilgilerini Stripe faturasında inceleyin. dosya.dev Faturalandırma listesi dönemi, tutarı ve durumu gösterir. Müşteri adresi veya vergi alanlarını göstermez.


<figure class="help-screenshot"><a href="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp" alt="Faturalandırma PDF indir işleminden Stripe müşteri, adres, vergi, para birimi ve fatura numarası alanlarına uzanan inceleme yolu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kesinleşmiş Stripe belgesini açın. Muhasebe için kaydetmeden önce müşteri kimliğini ve vergi alanlarını doğrulayın. <a href="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Faturalandırma → Faturalar** bölümünü açıp doğru dönemin PDF belgesini indirin veya tamamlanan satın almadaki **Faturayı görüntüle** bağlantısını izleyin.
2. Fatura numarasını, düzenlenme/ödeme tarihini, para birimini, müşteri adını, e-postayı, fatura adresini ve Stripe tarafından gösterilen vergi kimliğini denetleyin.
3. Plan veya ek alan açıklamasını ve miktarını dosya.dev **Depolama alanı dökümü** ile eşleştirin. Fatura tutarını Faturalandırma satırıyla karşılaştırın.
4. Maskelenmiş kart bilgilerini yalnızca yardımcı bir ipucu olarak kontrol edin. Stripe varsayılan kart döndürdüğünde dosya.dev markayı ve son dört haneyi gösterir.
5. Kimlik alanları yanlışsa fatura numarasını kaydedin. Sonraki faturadan önce faturalandırma desteğine başvurun. dosya.dev bu akışta ödeme yöntemi ve fatura erişimi sunar. Faturalandırma kimliği düzenleyicisi sunmaz.

Portal ayrıntılarını değiştirmek kesinleşmiş faturayı kendiliğinden değiştirmez. Muhasebe sürecinizin gerektirdiği özgün ve düzeltilmiş kayıtları saklayın. Geçmiş düzeltme için faturalandırma desteğine danışın.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="dosya.dev arayüzünde müşteri adresi veya vergi bilgisi bulunmayan ücretsiz plan Faturalandırma ekranı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>dosya.dev bu sayfada fatura kimliğini göstermez. Bu ayrıntılar çevrimiçi veya indirilen Stripe faturasında denetlenmelidir. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Fatura amaçlanan müşteriyi ve işlemi tanımlar. dosya.dev abonelik dönemiyle açıkça eşleştirilerek kaydedilebilir. İncelemek hesapta değişiklik yapmaz.

PDF simgesi yoksa satır **upcoming** olabilir veya Stripe `invoice_pdf` sağlamamıştır. Çevrimiçi fatura için portalı açın ya da tahmin kesinleşene kadar bekleyin.

## İlgili kılavuzlar

- [Makbuz ve faturayı ayırt edin](/account/billing-distinguish-receipt-invoice)
- [Ödeme yöntemini güncelleyin](/account/billing-update-payment-method)