---
{
  "articleId": "hc-billing-intervals",
  "locale": "tr",
  "revision": 2,
  "title": "Aylık ve yıllık faturalandırmayı karşılaştırın",
  "summary": "Aylık ve Yıllık sepetleri kesin toplam, plan erişimi, ek alan, promosyon kuralları ve mevcut aboneliğin orantılı ücretlendirme önizlemesiyle karşılaştırın.",
  "category": "account",
  "articleSlug": "billing-intervals",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/components/billing/plan-selector.tsx, apps/web/src/lib/billing/cart-math.ts ve apps/api/src/lib/billing/cart.ts incelendi. Karşılaştırma yalnız kaynak kod deposundaki verileri kullandı. Üretim veya Stripe sistemine veri gönderilmedi. Yıllık ipucu 2026-11-02 tarihinde apps/web/src/components/billing/plan-chooser.tsx ve apps/api/migrations/0495_pricing_2026_11.sql kaynaklarından doğrulandı.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "aylık yıllık faturalandırma karşılaştırma",
    "dosya.dev yıllık plan",
    "bulut depolama plan fiyatı",
    "faturalandırma dönemi"
  ],
  "sourceRevision": 7,
  "sourceHash": "665041a2676c6d726ad1eb04cccb885387bd5174a5dd2c97858e78a99135d0c3"
}
---
**Aylık** ve **Yıllık** düğmeleri tüm plan değişikliği sepetini denetler: temel plan, ekler, promosyon uygunluğu ve toplam. Yıllık fiyatlar varsa **Yıllık**, seçilen boyut için bir yılın ne kadar daha ucuz olduğunu yüzde olarak gösterir: çoğu boyutta %16, Business'ta %22. Yine de karşılaştırılacak değer kesin sepet toplamıdır.

Plan veya ek alan yalnız tek dönemde satılabilir. Dönem değiştirmek kullanılamayan ek alanları kaldırabilir, dönem kısıtlı promosyon kodunu geçersiz kılabilir veya seçili planı kullanılamaz yapabilir. Göndermeden önce her mesajı inceleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" alt="Aylık ve Yıllık toplamları, depolamayı, ek alan erişimini ve tahmini orantılı ücretlendirmeyi karşılaştıran plan seçici." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Aynı plan seçiliyken dönemi değiştirin. Ardından <strong>Toplam</strong>, <strong>Yeni depolama alanı</strong> ve ek alan/promosyon uyarılarını karşılaştırın. <a class="workflow-map-full" href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Faturalandırma** açıp **Plan seç** veya **Planı değiştir** seçin.
2. **Aylık** seçip düşündüğünüz planı seçin.
3. Kalem fiyatlarını, varsa **İndirim**, **Toplam …/mo**, **Yeni depolama alanı** ve mevcut abonelikte **Tahmini sonraki fatura (orantılı fark dahil)** bilgilerini kaydedin.
4. Planı değiştirmeden **Yıllık** seçin. **Toplam …/yr** ve aynı yardımcı satırları kaydedin.
5. Her ek alan satırını denetleyin. Ek alan kullanılamıyorsa seçici **yıllık faturalandırmada sunulmaz** veya **aylık faturalandırmada sunulmaz** der ve onu dışarıda bırakır.
6. Dönem değişince seçici kodu kaldırırsa promosyon kodunu yeniden uygulayın veya değerlendirin.
7. Mevcut abonelikte orantılı ücretlendirme tahminini yinelenen dönem toplamıyla karşılaştırın. Tahmin sonraki fatura düzeltmesini açıklar. Yinelenen yıllık veya aylık fiyat değildir.
8. Yalnız seçilen dönem, toplam depolama ve son sepet kararınızla eşleşiyorsa gönderin.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Aylık ve yıllık abonelik fiyatlarını karşılaştırmak üzere sepeti açmadan önce kullanılan plan genel görünümü örneği." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Faturalandırma bölümündeki mevcut plandan başlayın. Ardından güncel seçicide sunulan dönem fiyatlarını karşılaştırın. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Eşdeğer fiyatları karşılaştırın

Yıllık fiyatlar yıl başına, aylık fiyatlar ay başına alınır. Aynı temelde karşılaştırmak için yıllık toplamı 12 sayısına bölüp ortalama aylık maliyeti bulun veya aylık toplamı 12 ile çarpıp yıllık tahmini hesaplayın. Vergiler ve sağlayıcının hesapladığı düzeltmeler son tahsilatı değiştirebilir. Sepet ve satın alma özetini esas alın.

Ek alanlar toplam depolamayı yüksek tutsa bile daha küçük temel plan seçmek mevcut planı değiştirir. Temel plan düşürmede dosya.dev **Geçişi onaylıyorum: [plan]** onay kutusunu gerektirir. Seçici yeni dönemde ek alanın sunulmadığını açıkça bildirmedikçe ek alanlar ve kullanılmış paketler korunur.

## Sorun giderme

Plan için **yıllık faturalandırmada sunulmuyor** veya aylık karşılığı yazıyorsa önceki döneme dönün ya da başka plan seçin. Dönem değiştirmek kodu kaldırırsa mesaj kodu ve kısıtlı dönemi belirtir. **Invalid billing interval** sunucu yanıtı, gönderilen dönemin month veya year olmadığını belirtir.

## Beklenen sonuç

Seçtiğiniz dönemin kesin yinelenen toplamını, depolama hakkını, dahil edilen ek alanları, promosyon durumunu ve anlık orantılı ücretlendirmesini açıklayabilirsiniz.

## İlgili kılavuzlar

- [Faturaları ve ödemeleri inceleyin](/account/invoices-and-payment)
- [Plan seçin veya değiştirin](/account/choose-plan)