---
{
  "articleId": "hc-plan-estimate-storage-upgrade",
  "locale": "tr",
  "revision": 1,
  "title": "Plan yükseltmeden gereken depolama alanını hesaplayın",
  "summary": "Plan veya depolama miktarı seçmeden sahip olduğunuz alanların kullanımı, temel plan, ekler, lisanslar ve davet ödülleriyle kapasiteyi doğru hesaplayın.",
  "category": "account",
  "articleSlug": "plan-estimate-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/billing.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/addons.ts ve apps/api/migrations/0062_billing_v2_seed.sql kaynakları yerel olarak doğrulandı. Üretimde kapasite değişmedi.",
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
  "sourceRevision": 5,
  "sourceHash": "fff1a24f275138e466698ba8a290ff23d38e51dd203f11c47665bb46590d895c"
}
---
Faturalandırma kullanımı, sahibi olduğunuz her alanın depolamasını toplar. Hesabın sahip olduğu tüm çalışma alanlarının kullanımını esas alın.


<figure class="help-screenshot"><a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp" alt="Kullanılan depolama, Toplam sınır, büyüme tahmini ve Depolama alanı ekle seçenekleriyle kapasite hesabı akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Tahmini kullanımdan mevcut sınırı çıkarıp çalışma payı ekleyin. Sonra güncel 100 GB, 1 TB veya 5 TB seçeneklerini hesaplayın. <a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Faturalandırmadan **Kullanılan: [used]** ve **Toplam sınır** kaydedin. Mevcut açığı bulmak için kullanılan bayttan sınırı çıkarın.
2. Mevcut kullanıma beklenen yüklemeleri ve çalışma payını ekleyin. Başkasının sahip olduğu ortak alanlar sizin toplamınıza değil sahibinin toplamına sayılır.
3. Dökümü çıkarın: temel plan, her ekin miktarı, etkin kullanılmış paketler ve davet ödülü.
4. Tahmini güncel katalog kapasitesiyle karşılaştırın. Sabit başlangıçlar: Free 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB, Business 2 TB.
5. Yalnızca kapasite eksikse güncel **Depolama alanı ekle** seçeneklerini karşılaştırın. Başlangıç kataloğu `+100 GB` için en fazla 50, `+1 TB` için 20, `+5 TB` için 10 birim tanımlar. Plan özellikleri veya temel depolama değişecekse **Planı değiştir** kullanın.

Seçici ikili gigabaytla hesaplar (1 GB = 1.073.741.824 bayt). Etkin ekler, beş dakikalık önbellekle veritabanından gelir. Görünen katalog kullanılabilirliği ve fiyatı belirler. Sabit ek yedeği yoktur. Bugünün yuvarlanmış değeri kadar toplam seçmek yerine etkin yüklemeler ve yedek saklama için pay bırakın.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Temel planı, ek miktarlarını, kullanılmış paketleri, davet ödüllerini ve geçerli toplamı gösteren depolama alanı dökümü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Hesabın sahip olduğu tüm alanlarda gereken ek kapasiteyi hesaplamadan dökümün her bileşenini listeleyin. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Seçilen plan ve ekler, sahibi olduğunuz alanlardaki mevcut ve tahmini kullanımı aşar. Belgelenen pay, hemen kota hatası oluşmasını önler.

Görünen döküm satırlarının toplamı **Toplam sınır** değerinden kısa süreli farklıysa toplamı geçerli sınır kabul edin ve senkronizasyondan sonra yenileyin. Her çalışma alanının kendi sınırını ayrıca doğrulayın.

## İlgili rehberler

- [Plan seçin](/account/choose-plan)
- [Yükseltme ödeme adımını inceleyin](/account/plan-review-upgrade-checkout)
