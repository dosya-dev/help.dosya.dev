---
{
  "articleId": "hc-plan-estimate-storage-upgrade",
  "locale": "tr",
  "revision": 2,
  "title": "Plan yükseltmeden gereken depolama alanını hesaplayın",
  "summary": "Plan veya depolama miktarı seçmeden sahip olduğunuz alanların kullanımı, temel plan, ekler, lisanslar ve davet ödülleriyle kapasiteyi doğru hesaplayın.",
  "category": "account",
  "articleSlug": "plan-estimate-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/billing.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/addons.ts ve apps/api/migrations/0062_billing_v2_seed.sql kaynakları yerel olarak doğrulandı. Üretimde kapasite değişmedi. Fiyatlar, plan boyutları ve ek depolamanın yeni alıcılara satışının sona ermesi 2026-11-02 tarihinde apps/api/src/lib/plans.ts ve apps/api/migrations/0495_pricing_2026_11.sql kaynaklarından doğrulandı.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "plan yükseltme depolama alanı hesabı",
    "plan ve depolama alanı değişikliği ayrıntıları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "fed3c3aedea16ecd361ec8657a4d6af2e9270db5b9b1c2c8a0f215e19f6686ca"
}
---
Faturalandırma kullanımı, sahibi olduğunuz her alanın depolamasını toplar. Hesabın sahip olduğu tüm çalışma alanlarının kullanımını esas alın.


<figure class="help-screenshot"><a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp" alt="Kullanılan depolama, Toplam sınır, büyüme tahmini ve Depolama alanı ekle seçenekleriyle kapasite hesabı akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Tahmini kullanımdan mevcut sınırı çıkarıp çalışma payı ekleyin. Sonra güncel katalogdaki plan boyutlarını karşılaştırın. <a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Faturalandırmadan **Kullanılan: [used]** ve **Toplam sınır** kaydedin. Mevcut açığı bulmak için kullanılan bayttan sınırı çıkarın.
2. Mevcut kullanıma beklenen yüklemeleri ve çalışma payını ekleyin. Başkasının sahip olduğu ortak alanlar sizin toplamınıza değil sahibinin toplamına sayılır.
3. Dökümü çıkarın: temel plan, her ekin miktarı, etkin kullanılmış paketler ve davet ödülü.
4. Tahmini güncel katalog kapasitesiyle karşılaştırın. Sabit başlangıçlar: Free 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB, Business 2 TB, ardından 4 TB, 6 TB, 8 TB, 10 TB ve 20 TB.
5. Yalnızca kapasite eksikse **Planı değiştir** ile tahmini ve payınızı karşılayan en küçük boyutu seçin. Ek depolama artık yeni alıcılara satılmıyor. Zaten sahip olduğunuz ek depolama hesabınızda kalır.

Seçici ikili gigabaytla hesaplar (1 GB = 1.073.741.824 bayt). Görünen katalog kullanılabilirliği ve fiyatı belirler. Bugünün yuvarlanmış değeri kadar toplam seçmek yerine etkin yüklemeler ve yedek saklama için pay bırakın.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Temel planı, ek miktarlarını, kullanılmış paketleri, davet ödüllerini ve geçerli toplamı gösteren depolama alanı dökümü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Hesabın sahip olduğu tüm alanlarda gereken ek kapasiteyi hesaplamadan dökümün her bileşenini listeleyin. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Seçilen plan ve ekler, sahibi olduğunuz alanlardaki mevcut ve tahmini kullanımı aşar. Belgelenen pay, hemen kota hatası oluşmasını önler.

Görünen döküm satırlarının toplamı **Toplam sınır** değerinden kısa süreli farklıysa toplamı geçerli sınır kabul edin ve senkronizasyondan sonra yenileyin. Her çalışma alanının kendi sınırını ayrıca doğrulayın.

## İlgili rehberler

- [Plan seçin](/account/choose-plan)
- [Yükseltme ödeme adımını inceleyin](/account/plan-review-upgrade-checkout)
