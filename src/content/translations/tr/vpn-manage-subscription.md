---
{
  "articleId": "hc-vpn-manage-subscription",
  "locale": "tr",
  "revision": 1,
  "title": "VPN aboneliğini yönetin veya iptal edin",
  "summary": "dosya VPN aboneliğinizi bulun, süresini değiştirin, App Store veya Google Play’de iptal edin ve satın alımı yeni cihazda geri yükleyin.",
  "category": "vpn",
  "articleSlug": "manage-subscription",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-apple/App/Shared/NoPlanView.swift, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-apple/App/Shared/PurchaseStore.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Billing.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/api/src/lib/vpn/entitlement.ts ve apps/api/migrations/0519_vpn_store_subscription.sql kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için gerçek satın alma, iptal veya para iadesi yapılmadı.",
  "related": [
    "hc-vpn-plans",
    "hc-plan-cancel-downgrade",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "VPN aboneliğini iptal etme",
    "satın alımları geri yükleme",
    "App Store aboneliği",
    "Google Play aboneliği",
    "para iadesi"
  ],
  "sourceRevision": 1,
  "sourceHash": "09f1c33da2f78b9f35ff35015b2cd7772bb855c5156f94b26f5e643e8fe523c5"
}
---
Bu rehber dosya VPN uygulamasının içinden alınan VPN aboneliği içindir. VPN’iniz ücretli bir dosya.dev planından geliyorsa o planı web uygulamasında **Faturalandırma** bölümünden yönetin. Bunu [iptal etme veya alt plana geçme rehberi](/account/cancel-or-downgrade) anlatır.

## Hangi aboneliğiniz olduğuna bakın

dosya VPN uygulamasında **Settings** bölümünü açın. Hesapta mağaza aboneliği varsa **VPN subscription** bölümü görünür. Bu bölüm **12 months** gibi süreyi gösterir. Ayrıca sonraki faturalandırma tarihiyle **Renews** veya erişimin son günüyle **Ends** yazar.

Bölüm yoksa ve **Plan** satırında **VPN included** yazıyorsa VPN’iniz bir dosya.dev planından gelir.

## Adımlar: iPhone, iPad veya Mac’te iptal edin

1. dosya VPN’de **Settings** bölümünü açıp **Manage subscription** seçin. Apple’ın abonelikler ekranı açılır.
2. **Cancel Subscription** seçip onaylayın.

Aynı ekrana App Store’dan da ulaşabilirsiniz: profil resminize, ardından **Subscriptions** seçeneğine dokunun.

## Adımlar: Android’de iptal edin

1. dosya VPN’de **Settings** bölümünü açıp **Manage subscription** seçeneğine dokunun. Google Play abonelikler sayfası açılır.
2. **dosya VPN**, ardından **Cancel subscription** seçeneğine dokunup yönergeleri izleyin.

## Beklenen sonuç

VPN, ödediğiniz dönemin sonuna kadar çalışmaya devam eder. **Settings** içinde **Renews** yerine o tarihle **Ends** görünür. Yeniden ücret alınmaması için yenileme tarihinden en az 24 saat önce iptal edin.

Uygulamayı silmek aboneliği iptal etmez.

## Farklı bir uygulama mağazasından abone olduysanız

Aboneliğiniz yalnızca satın alındığı mağazadan yönetilebilir. Uygulama hangisi olduğunu söyler:

- Android’de: **Manage it from the Apple device you subscribed on.**
- iPhone, iPad veya Mac’te: **Bought on Google Play. Manage it in the Play Store on your Android device.**

VPN yine de aynı dosya.dev hesabıyla oturum açılmış her cihazda çalışır.

## Süreyi değiştirin

Mağazanın abonelikler ekranını yukarıdaki gibi açıp başka bir süre seçin. Değişikliğin ne zaman geçerli olacağına ve farkın nasıl ücretlendirileceğine Apple ve Google karar verir.

## Satın alımı geri yükleyin

Uygulamayı yeniden kurduktan veya yeni telefona geçtikten sonra, abone olduğunuz hâlde uygulama **Get dosya VPN** gösteriyorsa bunu kullanın.

1. dosya VPN’de öncekiyle aynı dosya.dev hesabıyla oturum açın.
2. Cihazın, aboneliği satın alan Apple Hesabı’nı veya Google hesabını kullandığından emin olun.
3. **Get dosya VPN** ekranında **Restore purchases** seçin.

Hiçbir şey bulunamazsa uygulama bunu söyler. İki hesabın da doğru olduğunu kontrol edip yeniden deneyin.

## Ödedim ama VPN etkinleşmedi

Etkinleştirme genellikle birkaç saniye sürer. Ekran değişmezse iPhone, iPad veya Mac’te **Check again**, Android’de **I've upgraded, check again** seçin. Aile Paylaşımı’ndaki Satın Alma İzni İste gibi onay gerektiren bir satın almada VPN, satın alma onaylanır onaylanmaz etkinleşir.

## Para iadeleri

Kendi mağazalarından yapılan satın almaların para iadelerini Apple ve Google yürütür. Apple’da reportaproblem.apple.com adresinden, Google’da Google Play sipariş geçmişinizden iade isteyin.

## İlgili rehberler

- [dosya VPN’i kimler kullanabilir ve nasıl alınır?](/vpn/plans-and-subscriptions)
- [Aboneliği iptal ederken veya alt plana geçerken dosyalarınızı takip edin](/account/cancel-or-downgrade)
- [Ödeme hatasını veya beklenmeyen faturayı inceleyin](/troubleshooting/billing)
