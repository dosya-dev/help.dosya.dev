---
{
  "articleId": "hc-billing-troubleshoot",
  "locale": "tr",
  "revision": 1,
  "title": "Ödeme hatasını veya beklenmeyen faturayı inceleyin",
  "summary": "Satın almayı yeniden denemeden veya beklenmeyen özel tahsilatı bildirmeden önce aboneliği, depolama dökümünü, sonraki faturayı ve ödeme durumunu karşılaştırın.",
  "category": "troubleshooting",
  "articleSlug": "billing",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/portal.ts, apps/api/src/pages/api/billing/checkout.ts, apps/api/src/pages/api/billing/sync.ts, apps/api/src/pages/api/billing/receipt.ts, apps/api/src/lib/billing/cart.ts ve apps/api/src/lib/billing/sync-items.ts üzerinden kaynak kod yerelde incelendi. “Ödeme hatasını veya beklenmeyen faturayı inceleyin” üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-upgrade-storage",
    "hc-plan-cancel-downgrade",
    "hc-contact-support"
  ],
  "keywords": [
    "ödeme hatası",
    "beklenmeyen fatura",
    "faturalandırma hatası",
    "çift tahsilat",
    "satın alma bekliyor",
    "abonelik sorunu",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "f030d88340ee3545b152277156cdbcf2fb81550d6e73537cc6eada13c5ceb1dc"
}
---
Faturalandırma; abonelik durumunu, depolama hakkını, yaklaşan faturayı ve tamamlanan faturaları ayırır. Satın almayı yeniden denemeden veya tahsilat bildirmeden önce bu kayıtları karşılaştırın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-workflow-map-2026-10-14.webp" alt="Faturalandırma yükleme durumunu kaydetmeyi, Depolama alanı dökümünü karşılaştırmayı, Sonraki fatura ile Faturaları eşleştirmeyi ve güvenli bilgilerle başvuruyu gösteren dört panel." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ödeme bilgilerini güncellemeden veya özel destek kanalına başvurmadan önce Faturalandırma kayıtlarından etkilenen kapasiteyi ya da faturayı belirleyin. <a class="workflow-map-full" href="/screenshots/billing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Faturalandırma** bölümünü açın. Sayfa **Faturalandırma bilgileri yüklenemedi.** gösteriyorsa aboneliğin kaybolduğunu varsaymak yerine bir kez yeniden yükleyip saati kaydedin.
2. **Abonelik**, durum, dönem, iptal tarihi ve **Toplam sınır** bilgilerini okuyun. **Sınır aşıldı**, tüm çalışma alanlarında yüklemelerin duraklatıldığını belirtir. Dosyaların silindiği anlamına gelmez.
3. **Depolama alanı dökümü** satırlarında temel planı, abonelik ek alanlarını veya özel depolamayı, etkin harici lisans paketlerini ve **Referans ödülü** değerini karşılaştırın. Satır son değişikliği birkaç saniye gecikmeyle gösterebilir.
4. **Sonraki fatura** ile **Faturalar** listesini karşılaştırın. Fatura geçmişi taslak olmayan ve iptal edilmemiş en fazla 12 fatura içerir. Yaklaşan fatura verisinin eksik olması tek başına tahsilat olmadığını kanıtlamaz.
5. Kartla ilgilenmek için **Ödeme yöntemini yönet** seçip **Açılıyor…** yazarken bekleyin. Ödemesi gecikmiş abonelik orada düzeltilmelidir. İkinci abonelik girişimini önlemek için başka satın alma başlatılması reddedilir.
6. Kayıtlar hâlâ uyuşmuyorsa fatura kimliği, tutar, tarih, görünen durum, beklenen değişiklik ve yalnız kart markası/son dört haneyle özel destek kanalına başvurun. Tam kart numarası veya özel portal adresi vermeyin.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Plan ve ek depolama kaynaklarını ayrı gösteren dosya.dev depolama dökümü." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Toplamı beklenmeyen tahsilat saymadan önce her kapasite kaynağını Faturalandırma depolama dökümüyle eşleştirin. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Sorunun sayfa yükleme hatası, kapasite gecikmesi, yaklaşan fatura, tamamlanan fatura, ödenmemiş abonelik veya sağlayıcı portalı hatası olduğu belirlenir. Çözüm için güvenli kayıt elde edilir.

Mevcut abonelikle satın alma **You already have an active subscription. Use 'Update subscription' to change it.** döndürür. Ödemesi gecikmiş abonelikte **Your subscription has an unpaid invoice. Fix the payment via 'Manage billing' instead of starting a new subscription.** döner.

Eski `?success` satın alma dönüşü senkronizasyon yapar. Yaklaşık 2,5 saniye sonra tekrar denetler. Bu süre her sağlayıcı güncellemesinin 2,5 saniyede tamamlanacağı garantisi değildir.

## İlgili kılavuzlar

- [Faturaları ve ödeme ayrıntılarını bulun](/account/invoices-and-payment)
- [Planı yükseltin veya depolama alanı ekleyin](/account/upgrade-storage)
- [İptal edin veya daha düşük plana geçin](/account/cancel-or-downgrade)
- [Özel destek kanalına başvurun](/troubleshooting/contact-support)