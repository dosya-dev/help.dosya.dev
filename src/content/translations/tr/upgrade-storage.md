---
{
  "articleId": "hc-plan-upgrade-storage",
  "locale": "tr",
  "revision": 2,
  "title": "Planı yükseltin veya depolama alanı ekleyin",
  "summary": "20 TB’a kadar daha büyük bir plan boyutu seçin. Güncel fiyatları inceleyin; Stripe işlemi tamamlanınca oluşan hesap kapasitesini doğrulayın. Ek depolama artık satılmıyor.",
  "category": "account",
  "articleSlug": "upgrade-storage",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "2026-10-14 tarihinde apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/lib/addons.ts, apps/api/migrations/0062_billing_v2_seed.sql, apps/api/src/pages/api/billing/checkout.ts ve apps/api/src/pages/api/billing/subscription.ts ile yerel olarak doğrulandı. Üretimde ödeme denenmedi. Fiyatlar, plan boyutları ve ek depolamanın yeni alıcılara satışının sona ermesi 2026-11-02 tarihinde apps/api/src/lib/plans.ts ve apps/api/migrations/0495_pricing_2026_11.sql kaynaklarından doğrulandı.",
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
  "sourceRevision": 7,
  "sourceHash": "a3fb3d0842e6f2aaaf225e091521d998361152a76925be8b6f7ad2b90bd69de3"
}
---
Daha fazla alan gerektiğinde **Planı değiştir** ile 20 TB’a kadar daha büyük bir boyut seçin. Ek depolama artık yeni alıcılara satılmıyor. Ücretini zaten ödediğiniz bir ek depolama varsa hesabınızda kalır ve eskisi gibi faturalandırılır.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" alt="Planı değiştir, Depolama alanı ekle, güncel katalog miktarı, Stripe kontrolü ve eşitlenen Toplam sınır ile faturalandırma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Daha büyük plan boyutunu seçin. Bir kez onaylayıp oluşacak kayıt satırını bekleyin. <a class="workflow-map-full" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Faturalandırma bölümünde kullanılan miktarı, temel plan satırını, ekleri ve **Toplam sınır** değerini kaydedin.
2. Yeni temel kapasite veya özellik sınırı için **Planı değiştir** seçeneğini seçin. **Depolama alanı ekle** artık ek depolama listelemez.
3. Güncel katalogdan dönemi ve boyutu seçin. Boyutlar 100 GB, 500 GB, 1 TB ve 2 TB’tan 4 TB, 6 TB, 8 TB, 10 TB ve 20 TB’a kadar uzanır.
4. Stripe tutarını veya mevcut planın orantılı ücretlendirmesini inceleyip işlemi bir kez gönderin.
5. **Satın alma tamamlandı** veya **Plan güncellendi** onayını bekleyin. Büyük yüklemelere dönmeden oluşan kayıt satırını ve toplamı doğrulayın.

Seçici güncel plan kataloğunu ve fiyatları gösterir. Plan değişikliği etkin özel paketleri korur. Seçili plan mevcut plandan küçükse dosya.dev ayrı düşürme onayı ister.


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="İstenen yükleme mevcut hesap veya çalışma alanı kapasitesini aşınca gösterilen depolama kotası hatası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Yükseltmeden sonra Faturalandırma Toplam sınır değeri yüklemeye ve alana özel sınıra yettiğinde yeniden deneyin. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Faturalandırma istenen temel planı gösterir. Geçerli depolama alanı sınırı beklenen kadar artar.

Başarı sayfası hâlâ **Depolama alanınız ekleniyor** diyorsa 2,5 saniye aralıklı sekiz durum denemesinin bitmesini bekleyin. Sunulursa yeniden deneyin. Kart ödemesi tamam ama Faturalandırma eskiyse tekrar satın almak yerine fatura referansıyla bildirin.

## İlgili rehberler

- [Plan seçin](/account/choose-plan)
- [Plan değişikliğini doğrulayın](/account/verify-plan-change)
