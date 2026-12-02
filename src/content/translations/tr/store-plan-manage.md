---
{
  "articleId": "hc-store-plan-manage",
  "locale": "tr",
  "revision": 2,
  "title": "App Store veya Google Play’den alınan planı yönetin",
  "summary": "Apple veya Google ile ödediğiniz dosya.dev planını değiştirin, iptal edin ya da iade isteyin. Planı web’de Faturalandırma sayfasında da görebilirsiniz.",
  "category": "account",
  "articleSlug": "store-plan-manage",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/web/src/pages/billing.tsx, apps/web/src/pages/billing.store.test.tsx, apps/web/src/components/billing/store-plan-card.tsx, apps/web/src/components/billing/store-conflict-card.tsx, apps/web/src/i18n/messages/en.json, apps/mobile/app/upgrade.tsx, apps/mobile/app/(tabs)/settings.tsx, apps/mobile/app/delete-account.tsx, apps/mobile/src/i18n/messages/en.json, apps/api/src/lib/billing/store/guards.ts, apps/api/src/lib/billing/store/eligibility.ts, apps/api/src/lib/billing/store/status.ts, apps/api/src/lib/billing/store/conflicts.ts, apps/api/src/lib/billing/provider-entitlement.ts ve apps/api/src/lib/email/billing-templates.ts kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için gerçek satın alma, iptal veya para iadesi yapılmadı.",
  "related": [
    "hc-store-plan-buy-restore",
    "hc-plan-cancel-downgrade",
    "hc-billing-request-refund"
  ],
  "keywords": [
    "App Store aboneliğini iptal etme",
    "Google Play aboneliğini iptal etme",
    "uygulama içi abonelikte para iadesi",
    "App Store’da yönetilen plan",
    "mağaza faturalandırması",
    "web faturalandırmasına geçme"
  ],
  "sourceRevision": 2,
  "sourceHash": "50518d7e689a407c9b1b5bb1cbd5fdec1f5126cf7c1c50951e15d88b462010e1"
}
---
dosya.dev mobil uygulamasında satın aldığınız planı biz değil, Apple veya Google faturalandırır. Ödeme, yenileme ve para iadesi mağaza üzerinden yürür. Bu rehber her işin nerede yapıldığını gösterir. Tarayıcıda ödediğiniz bir plan için bunun yerine [iptal etme veya alt plana geçme rehberini](/account/cancel-or-downgrade) kullanın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-light-href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/store-plan-manage-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/store-plan-manage-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" alt="Dört panel: mağazanın faturalandırdığı planı bulma, Manage subscription seçeneğini açma, mağazada iptal etme ve mağazadan para iadesi isteme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Planı Apple veya Google faturalandırır. Bu yüzden iptal, para iadesi ve kart sorunlarıyla mağaza ilgilenir. <a class="workflow-map-full" href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-light-href="/screenshots/store-plan-manage-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/store-plan-manage-help-workflow-2026-11-27-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Planınız nerede görünür?

**Uygulamada.** **Ayarlar** sekmesini açın. Planınızı mağaza faturalandırıyorsa **Manage subscription** satırı görünür. Bu satır mağazanın abonelikler sayfasını açar.

**Web’de.** **Faturalandırma** sayfasını açın. Kart başlığında **Managed in App Store** veya **Managed in Google Play** yazar. Kartta şunlar var:

- plan adı ve depolama boyutu
- sonraki ödeme tarihiyle **Renews on** veya yenileme kapalıysa **Ends on**
- **Manage in App Store** veya **Manage in Google Play** bağlantısı

Kartın altında depolama dökümünüz ve kullanım çubuğunuz yine görünür. Fiyatlar, faturalar, **Planı değiştir**, **Aboneliği iptal et** ve **İade iste** görünmez. Bunların hepsiyle mağaza ilgilenir.

## Adımlar: iPhone veya iPad’de iptal edin

1. Uygulamada **Ayarlar** sekmesini açıp **Manage subscription** seçeneğine dokunun. iPhone’daki **Ayarlar** uygulamasında adınıza, ardından **Subscriptions** seçeneğine de dokunabilirsiniz.
2. dosya.dev’i seçip **Aboneliği iptal et** seçeneğine dokunun.

## Adımlar: Android’de iptal edin

1. Uygulamada **Ayarlar** sekmesini açıp **Manage subscription** seçeneğine dokunun. Google Play, dosya.dev aboneliğini açar.
2. **Aboneliği iptal et** seçeneğine dokunup Google’ın adımlarını izleyin.

## Beklenen sonuç

Alanınız ödediğiniz tarihe kadar kalır. Web’deki **Faturalandırma** kartında o tarihle **Ends on** yazar. Tarih geçince hesabınız 5 GB’lık Ücretsiz plana geçer.

Plan bittiğinde hiçbir şey silinmez. 5 GB’tan fazla veri saklıyorsanız siz yer açana veya yeniden alan satın alana kadar yüklemeler durur. Bitiş tarihinden önce [sınırı aşan hesabı hazırlama](/account/plan-prepare-over-quota) rehberini okuyun.

Ödemeler, uygulamayı veya dosya.dev hesabınızı silmekle durmaz. Silme ekranı sizi uyarır: **Cancel your App Store subscription first, or it keeps renewing after the account is gone.**

## Daha büyük veya daha küçük boyuta geçin

Mağaza aboneliği sürerken boyut uygulamadan değiştirilemez. Bu mağazada zaten aboneyseniz **Get more space**, boyutların yerine **Manage subscription** gösterir.

- iPhone veya iPad’de **Manage subscription** ile Apple’ın abonelikler sayfasını açın. Apple diğer dosya.dev depolama boyutlarını orada listeler. Geçişin ne zaman başlayacağına ve fiyat farkının nasıl işleneceğine Apple karar verir.
- Android’de Google Play, dosya.dev boyutları arasında geçiş sunmaz. Bize ulaşın, ihtiyacınız olan boyuta geçmenize yardım edelim.

## Para iadeleri

Web’deki 14 günlük para iadesi, mağazadan yapılan satın alımlarda geçerli değildir. Ödemeyi alan mağazaya başvurun:

- Apple: reportaproblem.apple.com adresine gidip dosya.dev ödemesini seçin.
- Google: Google Play sipariş geçmişinizi veya Google’ın iade yardım sayfasını açın.

Apple veya Google satın alımı iade ederse mağaza bize iadeyi bildirdiğinde planınız sona erer.

## Ödeme sorunları

Mağaza kartınızdan ödeme alamazsa kısa bir süre denemeye devam eder. Bu sürede web’deki **Faturalandırma** sayfasında bir tarihle birlikte **Payment problem: update your payment method in App Store by** (veya Google Play) yazar. Alanınız o tarihe kadar çalışır. Kartı bizde değil, Apple veya Google hesabınızda düzeltin.

## Mağaza faturalandırmasından web faturalandırmasına geçin

İki yolla aynı anda ödeme yapamazsınız. Mağaza planı etkinken web’deki **Faturalandırma** sayfası web planı başlatmanıza izin vermez. Geçmek için:

1. Mağaza aboneliğini yukarıdaki gibi iptal edin.
2. **Ends on** tarihi geçene kadar bekleyin.
3. Web’de **Faturalandırma** sayfasını açıp **Plan seç** düğmesine basın.

Aynı kural tersi için de geçerlidir. Web’de ödüyorsanız uygulama **Your plan is managed on the web.** yazar ve fiyat göstermez.

## İki kez ödeme alındıysa

Nadiren bir hesapta hem web planı hem mağaza planı olur. **Faturalandırma** sayfasında **Two subscriptions on this account** veya **Two subscriptions are active** yazar ve iki plan yan yana görünür. İkisi de sürerken alanınızı web planı sağlar ve kartında **Aboneliği iptal et** kalır.

- Web planı sonra alındıysa onu iptal eder ve son ödemesini iade ederiz. Bununla ilgili bir e-posta alırsınız.
- Mağaza planı sonra alındıysa nasıl iptal edeceğinizi e-postayla bildiririz. Onu yalnızca Apple veya Google iade edebilir.

## Aile planları

Aile planı bir web planıdır. Planınızı mağaza faturalandırıyorsa **Faturalandırma** sayfasında aile planı kartı görünmez. Alanı ailenizle paylaşmak için önce web faturalandırmasına geçin, ardından [aile planı rehberini](/account/family-plan) izleyin.

## İlgili rehberler

- [Mobil uygulamada depolama planı satın alın veya geri yükleyin](/account/store-plan-buy-restore)
- [Dosyalarınızı gözden kaybetmeden iptal edin veya daha küçük bir plana geçin](/account/cancel-or-downgrade)
- [İade isteyin ve etkilerini öğrenin](/account/request-refund)