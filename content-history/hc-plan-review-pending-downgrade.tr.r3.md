---
{
  "articleId": "hc-plan-review-pending-downgrade",
  "locale": "tr",
  "revision": 3,
  "title": "Bekleyen plan düşürme işlemini inceleyin",
  "summary": "Onaylanan alt plana geçişi, bunun depolama alanına anında etkisini ve orantılı ücretlendirmeyi inceleyin. Kota yeni yüklemeleri engellemeden önce yanlış değişikliği düzeltin.",
  "category": "account",
  "articleSlug": "plan-review-pending-downgrade",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/subscription.ts ve apps/api/src/pages/api/billing/cancel.ts kaynakları yerel olarak doğrulandı. Üretimde abonelik değişmedi.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "bekleyen plan düşürmeyi inceleme",
    "plan ve depolama alanı değişikliği ayrıntıları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "30a56a0c9176cff0cf6a1649e596d3035e0fc04ee0384412939f4dfeed213467"
}
---
dosya.dev ertelenmiş plan düşürme kuyruğu sunmaz. **Planı değiştir** ile gönderilen alt plan, mevcut aboneliğin güncellenmesidir. Dönem sonu zamanlaması tam iptale aittir.


<figure class="help-screenshot"><a href="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp" alt="Uygulanmış Planı değiştir işlemini İptal ediliyor aboneliği ve bitiş tarihiyle karşılaştıran Faturalandırma durumları." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Plan düşürme Plan güncellendi sonucunu verir. Aboneliğin tümünü iptal ettiğinizde İptal ediliyor, Bitiş ve Aboneliği sürdür görünür. <a href="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Faturalandırmayı açın. Yeni planın mı yoksa kehribar renkli iptal durumunun mu gösterildiğine bakın.
2. Alt plana geçerken gösterilen zorunlu uyarıyı inceleyin: **This replaces your [current] plan ([capacity]) with [new] ([capacity]).** Değişikliği yalnızca bu açık onayı verdikten sonra gönderin.
3. İşlem tamamlanınca **Plan güncellendi** iletisini, yeni planı ve dönemi, **Sonraki fatura** ve **Toplam sınır** değerlerini inceleyin. Stripe, öğe değişikliği için orantılı ücretlendirme ayarlamaları oluşturur.
4. İptal durumunda **İptal ediliyor** ve **Bitiş: [date]** ifadelerini, ayrıca **Aboneliği sürdür** seçeneğini arayın. Ücretli depolama alanı bitiş tarihine kadar ve ardından 14 günlük ek süre boyunca korunur.
5. Mevcut kullanımı, değişiklikten sonra geçerli olacak sınırla karşılaştırın. Hesap kotayı aşmışsa planı hemen düzeltin.

Yöneticinin özel olarak tanımladığı abonelik öğeleri, kullanıcının yaptığı plan değişimlerinde korunur. Ek ürünlerin miktarları gönderilen sepetten gelir ve temel plandan bağımsız değişebilir.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Alt plan uygulanınca yeni temel plan satırını ve Toplam sınır değerini gösteren depolama alanı dökümü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kullanımı değişim sonrası geçerli sınırla karşılaştırın. Hesap kota üstüne çıktıysa kapasiteyi hızla geri sağlayın. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Arayüz, uygulanmış plan değişimini veya aboneliğin tamamının zamanlanmış iptalini açıkça ayırt eder. Belirsiz “bekleyen plan düşürme” durumu yoktur.

Yanlış plan etkinleştiyse **Planı değiştir** seçeneğini yeniden açıp istediğiniz planı geri getirin. Bu düzeltme ikinci bir orantılı ücretlendirme ayarlaması oluşturabilir. Mutabakat için iki işleme ait makbuzların durumunu da kaydedin.

## İlgili rehberler

- [İptal edin veya planı düşürün](/account/cancel-or-downgrade)
- [Plan değişikliğini doğrulayın](/account/verify-plan-change)
