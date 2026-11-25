---
{
  "articleId": "hc-plan-prepare-over-quota",
  "locale": "tr",
  "revision": 3,
  "title": "Sınırı aşan hesabı plan değişikliğine hazırlayın",
  "summary": "Yeni depolama sınırını aşan hesapta açığı ölçün, kapasite artırma veya veri temizleme yolunu seçin ve mevcut her dosyayı veri kaybından koruyun.",
  "category": "account",
  "articleSlug": "plan-prepare-over-quota",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/billing.tsx, apps/web/src/components/billing/cancel-dialog.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/subscription.ts ve apps/api/src/pages/api/billing/cron.ts kaynakları yerel olarak doğrulandı. Üretimde kota değişmedi.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "kota üstü hesabı plan değişimine hazırlama",
    "plan ve depolama değişikliği ayrıntıları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "0713a3cb32a893b2bad856473413d98aad122e5796da1c726bc82c4e3829f5e3"
}
---
Faturalandırmadaki sınır aşıldı uyarısı, sahibi olduğunuz alanların kullanımının hesabın geçerli depolama sınırını aştığını belirtir. dosya.dev tüm alanlarda yüklemeleri duraklatır ama kayıtlı dosyaları silmez.


<figure class="help-screenshot"><a href="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp" alt="Kullanım, güncel sınır, açık, Depolama alanı ekle ve Depolama alanı aç işlemlerini gösteren Sınır aşıldı uyarısı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kapasiteyi artırarak veya hesaba katılan dosyaları azaltarak görünen açığı kapatın. Kullanımın Toplam sınır değerini aşmayacak düzeye inmesini bekleyin. <a href="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Uyarının kullanımını, sınırını ve **Aşım: [size]** değerini okuyun.
2. **Depolama alanı ekle** veya **Depolama alanı aç** seçin. Açığı ve sıradaki yüklemeyi karşılayacak kapasite ekleyin. Temizleme, sahip olduğunuz alanların sayılan verisini sınır altına indirmelidir.
3. Plan düşürmeden veya paket süresi dolmadan hedef temel plan ve etkin kalacak eklerle gelecek sınırı hesaplayın.
4. Faturalandırmayı değiştirmeden etkin yüklemeleri bitirin veya durdurun. Yeni sınır doğrulanana kadar özgün yerel dosyaları saklayın.
5. Temizleme veya satın alma sonrası Faturalandırmayı yenileyin. Küçük yüklemeyi tekrar denemeden kullanımın **Toplam sınır** değerini aşmamasını bekleyin.

İptal ettiğinizde ücretli depolama alanınız dönem sonuna kadar ve ardından 14 günlük ek süre boyunca korunur. Onaylanan alt plana geçiş, abonelik güncelleme akışıyla uygulanır ve orantılı ücretlendirme ayarlaması oluşturabilir. Bilinçli olarak başka bir plan seviyesine geçtiğinizde, iptal için tanınan ek sürenin geçerli olduğunu varsaymayın.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Plan değişiminden sonra hangi plan, ek, lisans ve davet ödülü satırlarının kalacağını hesaplamak için depolama dökümü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Faturalandırma değişince yüklemeler duraklamasın diye etkin kalacak kapasite kalemleriyle yeni sınırı hesaplayın. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Kapasite artınca veya kullanılan alan azalınca kırmızı **Sınır aşıldı** durumu kalkar. Mevcut bulut dosyaları kısıtlama boyunca yerinde kalır.

Yüklemeler duraklı kalırsa hesap toplamına ek olarak alan sınırlarını ve rolün yükleme iznini kontrol edin. Stripe senkronizasyonu sürerken yinelenen ödeme yapmayın.

## İlgili rehberler

- [İptal edin veya planı düşürün](/account/cancel-or-downgrade)
- [Depolama yükseltmesini doğrulayın](/account/plan-verify-storage-upgrade)
