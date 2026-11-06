---
{
  "articleId": "hc-plan-choose",
  "locale": "tr",
  "revision": 2,
  "title": "Depolama ihtiyacınıza uygun planı seçin",
  "summary": "Güncel dosya.dev planlarının kapasitesini, fiyatını ve işlem sınırlarını karşılaştırın. Satın almadan önce güncel katalogla faturalandırma dönemini seçin.",
  "category": "account",
  "articleSlug": "choose-plan",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "2026-10-14 tarihinde apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/lib/plans.ts ve apps/api/src/lib/addons.ts üzerinden yerel doğrulama yapıldı. Üretim kataloğu ve satın alma denenmedi. Fiyatlar, plan boyutları ve ek depolamanın yeni alıcılara satışının sona ermesi 2026-11-02 tarihinde apps/api/src/lib/plans.ts ve apps/api/migrations/0495_pricing_2026_11.sql kaynaklarından doğrulandı.",
  "related": [
    "hc-free-plan",
    "hc-storage-usage",
    "hc-plan-upgrade-storage",
    "hc-plan-cancel-downgrade"
  ],
  "keywords": [
    "plan seçme",
    "depolama planı",
    "faturalandırma planı",
    "kalan depolama payı",
    "plan karşılaştırma",
    "bulut depolama"
  ],
  "sourceRevision": 7,
  "sourceHash": "2836559e07d09b06f7d4a382bcd7966d0510060b0a9e357664598e39129f1c6f"
}
---
Güncel plan seçiciyi kullanın. dosya.dev etkin planları ve fiyatları faturalandırma kataloğundan yükler. Sabit yedek kapasiteler Free 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB, Business 2 TB, ardından 4 TB, 6 TB, 8 TB, 10 TB ve 20 TB olur.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/choose-plan-workflow-map-2026-10-14.webp" alt="Etkin seviye kartlarını, aylık veya yıllık dönemi, dahil depolamayı ve sepet inceleme yolunu gösteren plan seçici." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Güncel plan kartlarını ve işlem sınırlarını karşılaştırın. Stripe onayından önce seçilen dönemi ve tutarı inceleyin. <a class="workflow-map-full" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Faturalandırma** açıp sahip olunan çalışma alanlarının kullanımını ve **Toplam sınır** değerini okuyun.
2. Abonelik yoksa **Plan seç**, varsa **Planı değiştir** seçin. Kartları ve dahil depolamayı karşılaştırın.
3. Yalnız seçili katalog öğesi destekliyorsa aylık/yıllık dönem arasında geçin. Sepet, plan ve ek alanlar için gösterilen dönemi kullanır.
4. Depolamanın yanında plana özgü işlem sınırlarını da hesaba katın. Mevcut yedek değerlerde Free ile Business arasında WordPress site sayıları 1/3/10/25/sınırsız, yedek saklama üst sınırları 7/30/90/180/365 gündür. 4 TB ile 20 TB arasındaki boyutlar Business ile aynı sınırları kullanır.
5. Stripe işlemine veya mevcut abonelik güncellemesine devam etmeden önce sepeti, promosyon sonucunu ve güncel tutarı inceleyin.

Mevcut yedek aylık fiyatlar Starter $1,49, Plus $2,49, Pro $4,49, Business $6,99, 4 TB $12,99, 6 TB $19,49, 8 TB $25,99, 10 TB $32,49 ve 20 TB $64,99 olur. Yıllık değerler $14,99, $24,99, $44,99, $64,99, $129,99, $194,99, $259,99, $324,99 ve $649,99 olur. AB’de ödeme avro ile alınır: aylık €1,49, €2,49, €3,99, €6,49, €11,99, €17,99, €23,99, €29,99 ve €59,99, yıllık €14,99, €24,99, €39,99, €59,99, €119,99, €179,99, €239,99, €299,99 ve €599,99. Yıllık ödeme, aylık ödemeye göre %16, Business'ta %22 tasarruf sağlar. Mevcut abonelikler bir sonraki yenilemede orantılı ücretlendirme olmadan yeni ve daha düşük fiyata geçer. Yöneticiler etkin katalog değerlerini değiştirebildiğinden seçiciyi esas alın.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Kapasite planlaması için temel planı, ekleri, referans ödülünü ve Toplam sınırı listeleyen depolama dökümü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Tüm ayrı katkıları saydıktan sonra yeni seviyenin ne kadar temel kapasite sağlaması gerektiğini dökümle hesaplayın. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Seçilen seviye mevcut kullanımı ve beklenen büyümeyi karşılar. Satın alma özeti ödeme onayından önce dönemi ve tahsilatı açıkça belirtir.

Mevcut kullanımın altındaki plan veriyi kaldırmaz. Ancak sonuçta sınırı aşan hesap yeni yükleme kabul edemez. Ek depolama artık yeni alıcılara satılmıyor. Daha fazla alan gerekiyorsa daha büyük bir boyut seçin.

## İlgili kılavuzlar

- [Yükseltmeden önce depolamayı tahmin edin](/account/plan-estimate-storage-upgrade)
- [Planı yükseltin veya depolama alanı ekleyin](/account/upgrade-storage)