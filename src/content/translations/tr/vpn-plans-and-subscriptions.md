---
{
  "articleId": "hc-vpn-plans",
  "locale": "tr",
  "revision": 1,
  "title": "dosya VPN’i kimler kullanabilir ve nasıl alınır?",
  "summary": "Hangi dosya.dev planlarının VPN içerdiğini, uygulama içi VPN aboneliğinin farkını ve plan sona erdiğinde ya da ödeme alınamadığında VPN erişimine ne olduğunu görün.",
  "category": "vpn",
  "articleSlug": "plans-and-subscriptions",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/store-products.ts, apps/api/migrations/0519_vpn_store_subscription.sql, apps/vpn-apple/App/Shared/NoPlanView.swift, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt ve apps/vpn-android/app/src/main/res/values/strings.xml kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için satın alma yapılmadı.",
  "related": [
    "hc-vpn-manage-subscription",
    "hc-plan-upgrade-storage",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "VPN planı",
    "VPN aboneliği",
    "ücretli plan VPN",
    "ücretsiz plan VPN",
    "uygulama içi satın alma"
  ],
  "sourceRevision": 1,
  "sourceHash": "4d35a66b9e27fa8667227ec020bf75cc8b7a754210538fceeb87aada039b6cc8"
}
---
dosya VPN’i iki yolla kullanabilirsiniz: herhangi bir ücretli dosya.dev planıyla veya uygulama içinden alınan VPN aboneliğiyle. Ücretsiz planda VPN yoktur.

## Adımlar: ücretli dosya.dev planıyla kullanın

VPN, her ücretli dosya.dev planına ek ücret olmadan dahildir. Açmanız gereken bir ayar yoktur. Bir VPN uygulamasında aynı hesapla oturum açın. **Settings** içindeki **Plan** satırında **VPN included** yazar.

Ücretsiz plandaysanız web uygulamasında **Faturalandırma** bölümünden planınızı yükseltin. Ödeme adımlarını [plan yükseltme rehberi](/account/upgrade-storage) anlatır. Yükselttikten sonra VPN uygulamasına dönüp **I've upgraded, check again** seçin. iPhone, iPad ve Mac’te düğmede **Check again** yazar.

## Adımlar: uygulama içinden abone olun

Yalnızca VPN istiyorsanız iPhone, iPad, Mac App Store sürümü ve Android’de uygulamanın içinden abone olabilirsiniz. **Get dosya VPN** başlıklı ekran dört süre sunar: **1 month**, **3 months**, **6 months** ve **12 months** (1, 3, 6 ve 12 ay). Her sürede VPN aynıdır. Uzun sürelerin aylık maliyeti daha düşüktür. Uygulama, siz onaylamadan önce fiyatı kendi para biriminizde gösterir.

Bu abonelikle ilgili bilmeniz gerekenler:

- Ücreti Apple veya Google tahsil eder. Siz iptal edene kadar aynı süreyle otomatik olarak yenilenir.
- Satın alırken oturum açtığınız dosya.dev hesabına aittir. Bu yüzden VPN, o hesabı kullanan Windows ve Linux dahil diğer cihazlarınızda da çalışır.
- Yalnızca VPN’i ekler. Dosya depolama alanınız olduğu gibi kalır.

Windows ve Linux uygulamalarında ve dosya.dev’den indirilen Mac uygulamasında satın alma ekranı yoktur. Bunlarda ücretli dosya.dev planı kullanın veya telefondan bir kez abone olun.

## Beklenen sonuç

Hangi yolu seçerseniz seçin uygulamada **Settings** içindeki **Plan** satırında **VPN included** yazar ve ana ekrandaki **Connect** çalışır.

## İki kez ödeme yapmayın

Ücretli dosya.dev planı VPN’i zaten kapsar. App Store veya Google Play’den alınmış bir VPN aboneliği sürerken planınızı yükseltirseniz mağaza aboneliği, siz iptal edene kadar yenilenmeye devam eder. Nereden iptal edeceğinizi [VPN aboneliğini yönetin veya iptal edin](/vpn/manage-subscription) rehberi gösterir.

## Erişim ne zaman sona erer

- **Plan iptal edildi veya ücretsiz plana düşürüldü:** VPN, ücretli dönem bitince durur. O anda bağlı olan cihazın bağlantısı yaklaşık iki dakika içinde kesilir.
- **dosya.dev planında ödeme alınamadı:** VPN hemen duraklar ve uygulama **Your last payment didn't go through** der. Web uygulamasında **Faturalandırma** bölümünden ödeme bilgilerinizi güncelleyin, ardından **I've upgraded, check again** seçin. iPhone, iPad ve Mac’te düğmede **Check again** yazar.
- **Mağaza aboneliği iptal edildi:** VPN, **Settings** içinde **Ends** yanında gösterilen tarihe kadar çalışmaya devam eder.

Erişim duraklamışken cihazlarınız ve anahtarları hesapta kalır. Döndüğünüzde hiçbir şeyi yeniden kurmanız gerekmez.

## İlgili rehberler

- [VPN aboneliğini yönetin veya iptal edin](/vpn/manage-subscription)
- [Planı yükseltin veya depolama alanı ekleyin](/account/upgrade-storage)
- [Ödeme hatasını veya beklenmeyen faturayı inceleyin](/troubleshooting/billing)
