---
{
  "articleId": "hc-plan-upgrade-storage",
  "locale": "tr",
  "revision": 1,
  "title": "Planı yükseltin veya depolama alanı ekleyin",
  "summary": "Plan veya 100 GB, 1 TB, 5 TB ek depolama seçin. Güncel fiyatları inceleyin; Stripe işlemi tamamlanınca oluşan hesap kapasitesini doğrulayın.",
  "category": "account",
  "articleSlug": "upgrade-storage",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/lib/addons.ts, apps/api/migrations/0062_billing_v2_seed.sql, apps/api/src/pages/api/billing/checkout.ts ve apps/api/src/pages/api/billing/subscription.ts ile yerel olarak doğrulandı. Üretimde ödeme denenmedi.",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-billing-invoices",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "plan yükseltme",
    "depolama alanı ekleme",
    "ek depolama alanı",
    "faturalandırma ödeme",
    "kapasite artırma",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "017bfbc1c727d4894710c777712f82855a2c6f29347227e56c96a48270992604"
}
---
Temel planı değiştirmek için **Planı değiştir**, temel planı koruyup ayrı kapasite öğelerini ayarlamak için **Depolama alanı ekle** kullanın.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" alt="Planı değiştir, Depolama alanı ekle, güncel katalog miktarı, Stripe kontrolü ve eşitlenen Toplam sınır ile faturalandırma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Temel plan değişikliği veya veritabanı kaynaklı ek kapasite seçin. Bir kez onaylayıp oluşacak kayıt satırını bekleyin. <a class="workflow-map-full" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Faturalandırma bölümünde kullanılan miktarı, temel plan satırını, ekleri ve **Toplam sınır** değerini kaydedin.
2. Yeni temel kapasite veya özellik sınırı için **Planı değiştir** seçeneğini seçin. Yalnızca ek kapasite seçicisi için **Depolama alanı ekle** seçeneğini seçin.
3. Güncel katalogdan dönemi ve miktarı seçin. Başlangıç seçenekleri `+100 GB` için en fazla 50, `+1 TB` için 20, `+5 TB` için 10 adettir.
4. Stripe tutarını veya mevcut planın orantılı ücretlendirmesini inceleyip işlemi bir kez gönderin.
5. **Satın alma tamamlandı** veya **Plan güncellendi** onayını bekleyin. Büyük yüklemelere dönmeden oluşan kayıt satırını ve toplamı doğrulayın.

Ek kapasite tanımları/fiyatları veritabanından ve beş dakikalık önbellekten gelir. Sabit ek kapasite yedek tanımı kullanılmaz. Plan değişikliği etkin özel paketleri korur. Ek kapasite ise gönderilen sepetteki miktarlarla değiştirilir. Seçili plan mevcut plandan küçükse dosya.dev ayrı düşürme onayı ister.


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="İstenen yükleme mevcut hesap veya çalışma alanı kapasitesini aşınca gösterilen depolama kotası hatası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Yükseltmeden sonra Faturalandırma Toplam sınır değeri yüklemeye ve alana özel sınıra yettiğinde yeniden deneyin. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Faturalandırma istenen temel planı veya ek miktarını gösterir. Geçerli depolama alanı sınırı beklenen kadar artar.

Başarı sayfası hâlâ **Depolama alanınız ekleniyor** diyorsa 2,5 saniye aralıklı sekiz durum denemesinin bitmesini bekleyin. Sunulursa yeniden deneyin. Kart ödemesi tamam ama Faturalandırma eskiyse tekrar satın almak yerine fatura referansıyla bildirin.

## İlgili rehberler

- [Plan seçin](/account/choose-plan)
- [Plan değişikliğini doğrulayın](/account/verify-plan-change)
