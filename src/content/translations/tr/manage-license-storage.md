---
{
  "articleId": "hc-license-manage",
  "locale": "tr",
  "revision": 1,
  "title": "Etkinleştirilmiş depolama paketlerini yönetin",
  "summary": "Her paketin sağlayıcısını, katkısını, sona erme veya yenileme durumunu okuyun. Hesabın toplam depolama alanı sınırına tam etkisini doğrulayın.",
  "category": "account",
  "articleSlug": "manage-license-storage",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/billing.tsx, apps/web/src/lib/license-timeline.ts, apps/api/src/pages/api/billing/status.ts ve apps/api/src/lib/billing/provider-entitlement.ts ile yerel olarak doğrulandı. Üretimde sağlayıcı üyelikleri değiştirilmedi.",
  "related": [
    "hc-license-redeem",
    "hc-storage-usage",
    "hc-plan-cancel-downgrade",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "etkinleştirilmiş paket",
    "lisans depolama alanı",
    "Gumroad depolama alanı",
    "paket geçerlilik süresi",
    "depolama alanı hakkı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "11dd01d24a9ad704eeb1c79aaa6a72aed4dbc629cb86b1407949be282392fde0"
}
---
Faturalandırma, Gumroad lisansları ve dosya.dev kuponlarıyla etkinleştirilen depolama alanını Stripe aboneliğinden ayrı listeler.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" alt="Sağlayıcıyı, yaşam döngüsü durumunu, Eklenen miktarını ve Depolama alanı dökümü katkısını gösteren paket akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Etkin paket satırlarını sayın. Eklenen değerlerini dökümle karşılaştırın. Dış üyelikler için Gumroad üzerinden yönet kullanın. <a class="workflow-map-full" href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Faturalandırma → Kullanılmış paketler** bölümünü açın. Satır; paket adı, sağlayıcı, biliniyorsa dönem, etkinleştirme tarihi, zaman çizelgesi durumu ve **Eklenen: [boyut]** değerini gösterir.
2. Yalnızca etkin satırları sayın. Bitmiş veya geçersiz kılınmış haklar geçmişte görünür, ancak sıfır bayt katkı sağlar.
3. Etkin paket katkısını **Depolama alanı dökümü** içindeki satırla ve kalın **Toplam sınır** ile karşılaştırın.
4. Gumroad paketlerinde dış üyeliği yönetmek için **Gumroad üzerinden yönet** seçeneğini seçin. Gösterilen sonraki yenileme satın alma tarihinden tahmin edilir. Kesin ücret tarihini Gumroad belirler.
5. Süreli kuponda görünen sona erme tarihini not edin. O anda depolama alanı katkısı durur. Mevcut dosyalar silinmez.

Etkinleştirilen kapasite temel plana, Stripe ek paketlerine ve referans ödüllerine eklenir. Hak kaybı kullanımı yeni toplamın üstünde bırakırsa dosyalar korunur, yüklemeler duraklar.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Etkin paketlerin temel plan, ek paketler ve referanslara eklenip Toplam sınır’ı oluşturduğu depolama alanı dökümü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Toplamı yalnızca etkin haklar artırır. Bitmiş veya geçersiz kılınmış paketler, sıfır bayt katkıyla geçmişte kalır. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Her paketin etkin/sona eriyor/bitti durumu açıktır. Hesabın geçerli depolama üst sınırına yalnızca etkin katkılar eklenir.

Sağlayıcı üyeliği etkin ama satır eskiyse Gumroad’da doğrulayıp Faturalandırma’yı yenileyin. Aynı kodu tekrar tekrar kullanmayın. Sonlanmış etkinleştirmeler, bağlantının/kodun kullanıldığını, süresinin dolduğunu veya kullanılamadığını bildirir.

## İlgili rehberler

- [Depolama lisansı kullanma](/account/redeem-license)
- [Yükseltme sonrası depolama alanını doğrulama](/account/plan-verify-storage-upgrade)
