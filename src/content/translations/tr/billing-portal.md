---
{
  "articleId": "hc-billing-portal",
  "locale": "tr",
  "revision": 1,
  "title": "Faturalandırma yönetim portalını açın",
  "summary": "Kayıtlı ödeme yöntemini veya sağlayıcı fatura geçmişini yönetmek için dosya.dev üzerinden Stripe müşteri portalını açın. Plan değiştirmeden Faturalandırma bölümüne dönün.",
  "category": "account",
  "articleSlug": "billing-portal",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/portal.ts ve apps/api/src/lib/stripe.ts üzerinden incelendi. Doğrulamada portal oturumu veya üretim Stripe müşterisi açılmadı.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "Stripe faturalandırma portalı",
    "ödeme yöntemini yönetme",
    "dosya.dev faturaları",
    "bulut depolama faturalandırma"
  ],
  "sourceRevision": 6,
  "sourceHash": "ea1138b8afae486f3a871af2a0d427f81aa89a98152e34dbeee1aaafb2a1a333"
}
---
dosya.dev, oturum açan hesaba bağlı faturalandırma müşterisi için Stripe müşteri portalını açar. Kayıtlı ödeme yöntemi ve sağlayıcı fatura geçmişi için kullanın. Plan değiştirme ve abonelik iptali dosya.dev **Faturalandırma** sayfasında yapılır. Böylece depolama, ek alan ve daha düşük plana geçiş denetimleri çalışabilir.

İki dosya.dev kontrolü aynı tür portal oturumu oluşturur: Abonelik kartındaki **Ödeme yöntemini yönet** ve Faturalar başlığındaki **Stripe portalını aç**. Portal oturumu geçicidir. Çıktığınızda `/billing` yoluna döner.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-portal-workflow-map-2026-10-14.webp" alt="Ödeme yöntemi veya fatura yönetimi için Stripe müşteri portalını açıp Faturalandırma bölümüne dönen dosya.dev akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Portalı hesabın Faturalandırma sayfasından başlatın. Oradaki müşteri bilgilerini doğrulayın. Bitirince dosya.dev uygulamasına dönün. <a class="workflow-map-full" href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Aboneliğini yönetmek istediğiniz dosya.dev hesabında oturum açıp **Faturalandırma** bölümünü açın. Çalışma alanı değiştirmek faturalandırma müşterisini değiştirmez.
2. Abonelik kartının planını, durumunu, yenileme veya sona erme tarihini ve varsa kart markasıyla son dört hanesini inceleyin.
3. Ödeme yöntemi için **Ödeme yöntemini yönet** seçin. Sağlayıcı fatura geçmişi için **Faturalar** üstündeki **Stripe portalını aç** seçin.
4. Düğmede **Açılıyor…** yazarken bekleyin. dosya.dev müşteri portalı URL adresi ister ve tarayıcıyı oraya yönlendirir.
5. Stripe içinde ödeme bilgilerini değiştirmeden veya belge indirmeden önce müşteriyi ya da faturalandırma e-postasını ve abonelik bağlamını doğrulayın.
6. Sağlayıcı işlemini bitirip dönüş kontrolüyle dosya.dev Faturalandırma bölümüne dönün.
7. Faturalandırma sayfasını yeniden yükleyip kayıtlı kart özetini veya fatura listesini doğrulayın. Sağlayıcı değişikliklerinin dosya.dev durum kopyasına yansıması kısa süre alabilir.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Harici faturalandırma portalını açmadan önce hesabı ve planı doğrulamak için kullanılan dosya.dev abonelik özeti." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Harici müşteri portalına girmeden önce dosya.dev üzerindeki plan ve ödeme özetini esas alın. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Erişim ve kapsam

Portal erişimi kimliği doğrulanmış hesap oturumu ve mevcut Stripe müşteri kimliği gerektirir. API anahtarları dosya erişim bilgileridir. Faturalandırma portalı oturumu oluşturamaz. Çalışma alanı rolleri başka kişinin faturalandırma müşterisine erişim vermez.

Hesap hiç abone olmadıysa sunucu **No billing account found. Subscribe to a plan first.** döndürür. Bunun yerine abonelik başlatmak için **Plan seç** kullanın.

Portal URL adresi elinde bulundurana erişim verir. Destek mesajına, ekran görüntüsüne veya paylaşılan belgeye yapıştırmayın. Eski bağlantının süresi dolduysa Faturalandırma bölümünden yeni portal oturumu açın.

## Sorun giderme

dosya.dev sayfası portal hatası bildiriyorsa Faturalandırma bölümünde kalıp yeniledikten sonra tekrar deneyin. **Failed to create portal session**, kullanılabilir sağlayıcı adresi dönmediğini belirtir. Stripe yanlış müşteriyi gösteriyorsa değişiklik yapmadan portalı kapatın. Yanlış dosya.dev hesabından çıkış yapıp doğru hesapla yeniden başlayın.

Plan değişikliği, ek alan veya iptal için dosya.dev uygulamasına dönün. Bu işlemler ödeme yöntemi akışı yerine **Planı değiştir**, **Depolama alanı ekle** veya **Aboneliği iptal et** gerektirir.

## Beklenen sonuç

Portal doğru dosya.dev faturalandırma müşterisi için açılır. İstenen ödeme veya fatura işlemi tamamlanır. Tarayıcı Faturalandırma sayfasına döner.

## İlgili kılavuzlar

- [Faturaları ve ödemeleri inceleyin](/account/invoices-and-payment)
- [Plan seçin veya değiştirin](/account/choose-plan)