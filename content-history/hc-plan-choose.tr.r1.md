---
{
  "articleId": "hc-plan-choose",
  "locale": "tr",
  "revision": 1,
  "title": "Depolama ihtiyacınıza uygun planı seçin",
  "summary": "Güncel dosya.dev planlarının kapasitesini, fiyatını ve işlem sınırlarını karşılaştırın. Satın almadan önce güncel katalogla faturalandırma dönemini seçin.",
  "category": "account",
  "articleSlug": "choose-plan",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/lib/plans.ts ve apps/api/src/lib/addons.ts üzerinden yerel doğrulama yapıldı. Üretim kataloğu ve satın alma denenmedi.",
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
  "sourceRevision": 6,
  "sourceHash": "4d68ecc389eb481623b34ab46dbb4e0328229ad767a8c39f18d36582fea52960"
}
---
Güncel plan seçiciyi kullanın. dosya.dev etkin planları ve fiyatları faturalandırma kataloğundan yükler. Sabit yedek kapasiteler Free 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB ve Business 2 TB olur.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/choose-plan-workflow-map-2026-10-14.webp" alt="Etkin seviye kartlarını, aylık veya yıllık dönemi, dahil depolamayı ve sepet inceleme yolunu gösteren plan seçici." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Güncel plan kartlarını ve işlem sınırlarını karşılaştırın. Stripe onayından önce seçilen dönemi ve tutarı inceleyin. <a class="workflow-map-full" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Faturalandırma** açıp sahip olunan çalışma alanlarının kullanımını ve **Toplam sınır** değerini okuyun.
2. Abonelik yoksa **Plan seç**, varsa **Planı değiştir** seçin. Kartları ve dahil depolamayı karşılaştırın.
3. Yalnız seçili katalog öğesi destekliyorsa aylık/yıllık dönem arasında geçin. Sepet, plan ve ek alanlar için gösterilen dönemi kullanır.
4. Depolamanın yanında plana özgü işlem sınırlarını da hesaba katın. Mevcut yedek değerlerde Free ile Business arasında WordPress site sayıları 1/3/10/25/sınırsız, yedek saklama üst sınırları 7/30/90/180/365 gündür.
5. Stripe işlemine veya mevcut abonelik güncellemesine devam etmeden önce sepeti, promosyon sonucunu ve güncel tutarı inceleyin.

Mevcut yedek aylık fiyatlar Starter $3,99, Plus $9,99, Pro $19,99 ve Business $39,99 olur. Yıllık değerler $39,90, $99,90, $199,90 ve $399,90 olur. Yöneticiler etkin katalog değerlerini değiştirebildiğinden seçiciyi esas alın.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Kapasite planlaması için temel planı, ekleri, referans ödülünü ve Toplam sınırı listeleyen depolama dökümü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Tüm ayrı katkıları saydıktan sonra yeni seviyenin ne kadar temel kapasite sağlaması gerektiğini dökümle hesaplayın. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Seçilen seviye mevcut kullanımı ve beklenen büyümeyi karşılar. Satın alma özeti ödeme onayından önce dönemi ve tahsilatı açıkça belirtir.

Mevcut kullanımın altındaki plan veriyi kaldırmaz. Ancak sonuçta sınırı aşan hesap yeni yükleme kabul edemez. Temel özelliklerin değişmemesi gerekiyorsa **Depolama alanı ekle** kullanın.

## İlgili kılavuzlar

- [Yükseltmeden önce depolamayı tahmin edin](/account/plan-estimate-storage-upgrade)
- [Planı yükseltin veya depolama alanı ekleyin](/account/upgrade-storage)