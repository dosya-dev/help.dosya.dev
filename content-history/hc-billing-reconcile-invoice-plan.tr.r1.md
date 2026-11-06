---
{
  "articleId": "hc-billing-reconcile-invoice-plan",
  "locale": "tr",
  "revision": 1,
  "title": "Faturayı etkin planla karşılaştırın",
  "summary": "Tahsil edilen abonelik öğesini, faturalandırma dönemini, depolama dökümünü ve orantılı ücretlendirmeleri aynı dönemi kapsayan faturayla karşılaştırın.",
  "category": "account",
  "articleSlug": "billing-reconcile-invoice-plan",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/billing.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/pages/api/billing/status.ts ve apps/api/src/pages/api/billing/receipt.ts üzerinden yerel doğrulama yapıldı. Üretim Stripe kayıtları açılmadı.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "faturalandırma faturayı planla karşılaştırma",
    "Fatura ve ödeme ayrıntıları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "73337a0d33d10f0d7e7badaa07e3cfae53c9629880019f40a28aeefddf9f9f77"
}
---
Faturayı onu oluşturan abonelik durumuyla karşılaştırın. Herkese açık güncel katalog eski, kampanyalı veya orantılı tahsilattan farklı olabilir.


<figure class="help-screenshot"><a href="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp" alt="Abonelik ve Depolama alanı dökümü değerlerinden eşleşen fatura dönemine ve orantılı ücretlendirmeye uzanan karşılaştırma yolu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Abonelik dönemini ve döküm kayıtlarını o dönemin her fatura kalemi, indirimi, vergisi, alacağı ve orantılı ücretlendirmesiyle karşılaştırın. <a href="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Faturalandırma bölümünü açın. **Abonelik** fiyatını, `/mo` veya `/yr` dönemini, plan adını, yenileme tarihini ve gizlenmiş kartı kaydedin.
2. **Depolama alanı dökümü** altında temel plan satırını, tüm ek alanları, kullanıma alınmış etkin paketleri ve **Referans ödülü** değerini kaydedin. Kalın yazılan **Toplam sınır**, hesabın geçerli üst sınırıdır.
3. Görünen dönemi tahsilatı kapsayan faturayı seçin. PDF belgesini indirip kalem açıklamalarını, miktarı, indirimleri, vergiyi, alacakları ve son toplamı karşılaştırın.
4. Plan değişikliğinde satın alma makbuzundaki **Sonraki fatura** ve **Fatura tarihi** satırlarını denetleyin. Mevcut abonelikteki değişiklikler Stripe orantılı ücretlendirmesini kullanır. Hemen satın alma tahsilatı yerine sonraki faturaya yansıyabilir.
5. Plan öğesinde tutulan Stripe birim tutarı, kataloğun güncel liste fiyatından farklıysa Stripe tutarını esas alın.

Sahip olunan çalışma alanlarının kullanımı hesap genelinde toplanır. Ek alanlar, etkin lisans hakları ve referans ödülü temel plana eklenir. Bu yüzden tek fatura kalemi **Toplam sınır** içindeki her baytı açıklamaz.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Ücretli planla fatura kayıtlarını karşılaştırmadan önce ücretli abonelik bulunmadığını gösteren ücretsiz plan genel görünümü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Bu başlangıç durumunda ücretli abonelik öğesi yoktur. Buradaki tahsilat başka hesaba veya eşleşmeyen Stripe kaydına işaret eder. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Faturalanan her kalem için eşleşen abonelik öğesi, orantılı ücretlendirme, vergi veya indirim açıklaması vardır. Faturalandırma dökümü ortaya çıkan depolama hakkını açıklar.

Dökümle toplam kısa süreliğine uyuşmazsa birkaç saniye sonra yeniden yükleyin. Arayüz açıkça **Toplam sınır** değerini esas alır. Açıklanamayan farkı bildirmeden önce fatura numarasını ve satın alma başvurusunu saklayın.

## İlgili kılavuzlar

- [Fatura dönemini bulun](/account/billing-locate-invoice-period)
- [Plan değişikliğini doğrulayın](/account/verify-plan-change)