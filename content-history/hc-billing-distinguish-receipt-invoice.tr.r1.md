---
{
  "articleId": "hc-billing-distinguish-receipt-invoice",
  "locale": "tr",
  "revision": 1,
  "title": "Makbuz ile faturayı ayırt edin",
  "summary": "Ödeme onayı için dosya.dev satın alma makbuzunu kullanın. Muhasebeye vermeden önce Stripe fatura PDF belgesindeki vergi bilgilerini, tarihleri, durumu ve toplamları denetleyin.",
  "category": "account",
  "articleSlug": "billing-distinguish-receipt-invoice",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/checkout-success.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/receipt.ts ve apps/api/src/pages/api/billing/status.ts üzerinden yerel doğrulama yapıldı. Üretim Stripe kayıtları açılmadı.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "faturalandırma makbuz fatura farkı",
    "Fatura ve ödeme ayrıntıları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "06e76308029297cdfc3abad46f285ccb43d46fa14e29e5923eee69383fa90ad5"
}
---
dosya.dev Stripe satın alması sonrasında ilişkili iki kayıt sunar. **Sipariş makbuzu · Stripe** paneli tamamlanan işlemi doğrular. Bağlantılı Stripe faturası kalıcı faturalandırma belgesidir.


<figure class="help-screenshot"><a href="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp" alt="Stripe işlem ayrıntılarının yanında Ödeme alındı ve Faturayı görüntüle gösteren satın alma makbuzu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Satın almayı doğrulamak için makbuzu kullanın. Ardından numara, kimlik, vergi, para birimi ve kesinleşmiş toplamlar için bağlantılı Stripe faturasını açın. <a href="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Satın alma başarı sayfasında **Sipariş makbuzu · Stripe** panelini inceleyin. Fatura, Tarih, Plan, Tutar, Kart, E-posta ve Depolama alanı gösterebilir.
2. Durumun **Ödeme alındı** olduğunu doğrulayın. **Ödeme işleniyor**, Stripe sisteminin satın almayı henüz ödenmiş olarak işaretlemediğini belirtir. Kapasite ödeme tamamlanınca görünür.
3. Fatura URL adresi varsa **Faturayı görüntüle** seçin. Muhasebe fatura numarası, satıcı/müşteri kimliği, vergi bilgileri, para birimi, kalemler ve resmî ödeme durumu istediğinde bu çevrimiçi/PDF belgeyi kullanın.
4. Eski işlem için **Faturalandırma → Faturalar** bölümünü açın. Dönemi ve tutarı eşleştirip **PDF indir** başlıklı simgeyi kullanın.

Başarı sayfasındaki makbuz kullanışlı bir ekran özetidir. Stripe sisteminin döndürmediği satır gösterilmeyebilir. Faturalandırma listesi taslak ve iptal edilmiş faturaları dışarıda bırakır. En fazla 12 Stripe faturası içerir. Başına PDF belgesi olmayan **upcoming** tahmini eklenebilir.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Ücretli fatura geçmişi veya Stripe makbuzu olmayan ücretsiz plandaki Faturalandırma sayfası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Stripe faturalandırma kaydı olmayan ücretsiz hesap, muhasebe için gerekli ücretli fatura PDF belgesini sunmaz. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Muhasebe için fatura PDF belgesini saklarsınız. Makbuz paneliyle bu faturaya yol açan satın almayı doğrularsınız. İki belgeden birini indirmek aboneliği veya depolama hakkını değiştirmez.

Makbuz ayrıntıları yüklenemiyorsa Faturalandırma bölümünü açıp fatura listesini veya **Stripe portalını aç** seçeneğini kullanın. upcoming tahmini ödeme kanıtı değildir. Tamamlanan dönemi kapsayan ödenmiş faturayı bekleyin.

## İlgili kılavuzlar

- [Faturaları ve ödeme ayrıntılarını bulun](/account/invoices-and-payment)
- [Fatura dönemini bulun](/account/billing-locate-invoice-period)