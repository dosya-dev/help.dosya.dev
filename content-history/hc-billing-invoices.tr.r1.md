---
{
  "articleId": "hc-billing-invoices",
  "locale": "tr",
  "revision": 1,
  "title": "Faturaları bulun ve ödeme bilgilerini güncelleyin",
  "summary": "Son ve yaklaşan Stripe faturalarını bulun. Mevcut PDF’leri güvenle indirin. Ücret alınan kartı inceleyin ve ödeme değişiklikleri için portalı açın.",
  "category": "account",
  "articleSlug": "invoices-and-payment",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/portal.ts ve apps/api/src/pages/api/billing/receipt.ts üzerinden yerel olarak doğrulandı. Üretimdeki Stripe kayıtları açılmadı.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-billing-troubleshoot",
    "hc-profile-settings",
    "hc-contact-support"
  ],
  "keywords": [
    "faturalandırma faturası",
    "fatura indir",
    "ödeme yöntemi",
    "Stripe portalı",
    "yaklaşan fatura",
    "faturalandırma bilgileri",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "908f13a7f23c41f98bdc6166d585f50e924fb75ec3d8c0a03e5e11daaf35e8e5"
}
---
Faturalandırma; etkin aboneliği, varsayılan kart bilgisini, son fatura geçmişini ve Stripe’ın güvenli portalına bağlantıları bir araya getirir.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-light-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" alt="Abonelik, Sonraki fatura, Faturalar, Stripe portalını aç ve Ödeme yöntemini yönet denetimlerini gösteren faturalandırma görünümü." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sayfa; güncel abonelik tahminini, son kesinleşmiş faturaları ve Stripe faturalandırma araçlarına güvenli erişim noktalarını birleştirir. <a class="workflow-map-full" href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-light-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Faturalandırma** sayfasını açın. **Abonelik** fiyatını, dönemini, yenilenme/sona erme tarihini, durum rozetini ve varsa maskelenmiş kartı okuyun.
2. İptal edilmeyen abonelikte **Sonraki fatura: [tutar]. Tarih: [tarih]** bilgisini inceleyin. Bu, Stripe’ın yaklaşan fatura tahminidir ve değişebilir.
3. **Faturalar** bölümünde dönem, tutar ve durumu karşılaştırın. dosya.dev, Stripe’tan 12 fatura ister. Taslak ve iptal edilenleri dışlar. Yalnızca Stripe PDF URL’si döndürürse **PDF indir** sunar.
4. Stripe’ın barındırdığı kayıtlar için **Stripe portalını aç**, varsayılan kartı değiştirmek için **Ödeme yöntemini yönet** seçeneğini seçin.
5. Kart değişikliğine veya yeni kesinleşen faturaya güvenmeden önce Faturalandırma’ya dönüp sayfayı yenileyin.

Faturalandırma erişimi çalışma alanı rolüne değil, oturum açan hesaba bağlıdır. API anahtarıyla kimlik doğrulamada reddedilir. Portal URL’si, elinde bulundurana erişim verir. Paylaşmayın veya destek mesajlarına kopyalamayın.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Aboneliği, varsayılan kartı, yaklaşan ücreti veya indirilebilir fatura satırı olmayan ücretsiz plan hesabı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ödenmiş bir ücreti araştırırken bu görünümü görmek genellikle yanlış hesapla oturum açıldığını gösterir. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

İstenen fatura Stripe’tan indirilir. Yaklaşan tutar tahmin olarak değerlendirilir. Ödeme yöntemi değişikliği, kart markası ve son dört hanesiyle görünür.

**Faturalandırma bilgileri yüklenemedi.**, durum isteğinin başarısız olduğunu belirtir. Yalnızca faturalar alınamazsa Faturalandırma’nın kalanı boş geçmişle yüklenebilir. Fatura olmadığı sonucuna varmadan önce Stripe portalını deneyin.

## İlgili rehberler

- [Fatura dönemini bulma](/account/billing-locate-invoice-period)
- [Ödeme yöntemini güncelleme](/account/billing-update-payment-method)
