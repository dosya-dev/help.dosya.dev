---
{
  "articleId": "hc-billing-update-payment-method",
  "locale": "tr",
  "revision": 1,
  "title": "Faturalandırma portalında ödeme yöntemini güncelleyin",
  "summary": "dosya.dev Faturalandırma üzerinden erişimi kısıtlı Stripe portalını açın. Aboneliğin ödeme yöntemini değiştirip döndükten sonra gizlenmiş kartı güvenle doğrulayın.",
  "category": "account",
  "articleSlug": "billing-update-payment-method",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/portal.ts ve apps/api/src/pages/api/billing/receipt.ts üzerinden yerel doğrulama yapıldı. Üretim Stripe portalı davranışı denenmedi.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "faturalandırma ödeme yöntemini güncelleme",
    "Fatura ve ödeme ayrıntıları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "8df5b2aa3595271ad3faa50607c1ff290ea8af93ad2984c120963c79e94bb76b"
}
---
Ödeme bilgileri Stripe müşteri portalında yönetilir. dosya.dev portal oturumunu yalnız zaten Stripe müşteri kaydı olan, oturum açmış hesap için oluşturur.


<figure class="help-screenshot"><a href="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp" alt="Ödeme yöntemini yönet kontrolünü, Stripe portalı kimlik doğrulamasını ve yenilenen gizlenmiş kartı gösteren ödeme kontrolleri." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ödeme yöntemini yönet seçin. Değişikliği Stripe içinde tamamlayın. Döndükten sonra yeni markayı ve son dört haneyi doğrulayın. <a href="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Faturalandırma** bölümünü açın. Abonelik planını, yenileme tarihini ve gösterilen kart markası/son dört hanesini doğrulayın.
2. **Ödeme yöntemini yönet** seçin. dosya.dev kısa ömürlü portal adresi isterken düğme **Açılıyor…** olur.
3. Stripe içinde ödeme yöntemini ekleyin veya değiştirin. İstendiğinde aboneliğin varsayılanı yapın. Banka istiyorsa Stripe kimlik doğrulama adımını izleyin.
4. Portalın dönüş işlemiyle dosya.dev Faturalandırma bölümüne dönün. Yeniden yükleyip gizlenmiş kart satırını denetleyin.

Aynı portal, Faturalar üzerindeki **Stripe portalını aç** ile de açılır. dosya.dev kendi denetimli akışlarıyla plan değiştirme ve iptal işlemlerini yürütür. Bu işlemler için Faturalandırma bölümündeki **Planı değiştir** veya **Aboneliği iptal et** seçeneğini kullanın.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Yönetilecek Stripe müşterisi veya abonelik ödeme yöntemi olmadığında görünen ücretsiz plan durumu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Bu durumdaki hesap için Stripe faturalandırma müşterisi oluşana kadar ödeme yöntemi yönetimi açılamaz. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Stripe yeni yöntemi saklar. dosya.dev sonrasında markayı ve son dört haneyi gösterir. Kart numaraları dosya.dev arayüzünde açığa çıkarılmaz.

**No billing account found. Subscribe to a plan first.**, hesapta yönetilecek Stripe müşterisi olmadığını belirtir. **Failed to create portal session**, kullanılabilir portal adresi dönmediğini belirtir. Yeniden denemeden önce Faturalandırma sayfasını yükleyin. Kart satırının eksik olması, abonelik mevcut olsa da Stripe sisteminin varsayılan kart döndürmediği anlamına gelebilir.

## İlgili kılavuzlar

- [Faturaları ve ödeme ayrıntılarını bulun](/account/invoices-and-payment)
- [Faturadaki kimlik bilgilerini inceleyin](/account/billing-review-invoice-identity)