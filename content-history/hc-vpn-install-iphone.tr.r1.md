---
{
  "articleId": "hc-vpn-install-iphone",
  "locale": "tr",
  "revision": 1,
  "title": "dosya VPN’i iPhone veya iPad’e kurun",
  "summary": "dosya VPN’i iPhone veya iPad’e kurun, dosya.dev hesabınızla oturum açın, VPN yapılandırmasına izin verin ve ilk bağlantınızı kurun.",
  "category": "vpn",
  "articleSlug": "install-iphone-ipad",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/vpn-apple/project.yml, apps/vpn-apple/App/Shared/OnboardingView.swift, apps/vpn-apple/App/Shared/SignInView.swift, apps/vpn-apple/App/Shared/PermissionView.swift, apps/vpn-apple/App/Shared/HomeView.swift ve apps/vpn-apple/App/Shared/NoPlanView.swift kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için fiziksel cihazda test yapılmadı.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-plans",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "iPhone için VPN",
    "iPad için VPN",
    "iOS için VPN",
    "VPN yapılandırması ekleme",
    "VPN kurulumu"
  ],
  "sourceRevision": 1,
  "sourceHash": "f154d3532fcb280b6f2a2eede379faf5e4424d95922a4a28a3d19c6a656ca66a"
}
---
iPhone ve iPad uygulaması iOS veya iPadOS 16 ya da sonrasını gerektirir. Kurulum yaklaşık iki dakika sürer. Boştaki bir konuma ilk kez bağlanırken buna kısa bir bekleme eklenir.

## Başlamadan önce

- dosya.dev hesabınız olmalı. Uygulamada da oluşturabilirsiniz.
- VPN, ücretli dosya.dev planıyla veya VPN aboneliğiyle çalışır. Kurulum sırasında uygulamadan abone olabilirsiniz.
- Hesabınızda iki adımlı doğrulama açıksa kimlik doğrulama uygulamanız yanınızda olsun.

## Adımlar: kurun ve oturum açın

1. App Store’u açın, **dosya VPN** aratın ve kurun. [dosya VPN sayfası](https://dosya.dev/vpn/) mağaza sayfasına bağlantı verir.
2. Uygulamayı açın. Üç tanıtım sayfasını kaydırarak geçin veya **Skip** seçeneğine dokunun.
3. **I already have an account** seçeneğine dokunun, ardından **Continue with Google**, **Continue with Apple**, **Continue with GitHub** veya **Sign in with email** seçin. dosya.dev için normalde kullandığınız yöntemi kullanın.
4. İstenirse kimlik doğrulama uygulamanızdaki 6 haneli kodu yazıp **Continue** seçeneğine dokunun.

Oturum açtıktan sonra uygulama **Get dosya VPN** ekranını gösteriyorsa hesabınızda henüz VPN yoktur. Bir süre seçip **Subscribe** seçeneğine dokunun ya da web’de dosya.dev planınızı yükseltip **Check again** seçin.

## Adımlar: VPN’e izin verin ve bağlanın

1. **One permission, then you're set** başlıklı ekranda **Continue** seçeneğine dokunun.
2. iOS, “dosya VPN” için VPN yapılandırması ekleme izni ister. **Allow** seçeneğine dokunun, ardından Face ID, Touch ID veya parolanızla onaylayın. Her VPN uygulaması bu izni ister ve uyarı metni hepsinde aynıdır.
3. Ana ekranda **Location** kartını kontrol edin. Başka bir şehir seçmek için karta dokunun.
4. **Connect** seçeneğine dokunun.

Sunucu başlarken uygulama üç adım ve bir sayaç gösterir: seçilen ülke, **Starting your server** ve **Securing the connection**. **Ready** etiketli konum saniyeler içinde bağlanır. **about 1–2 min** etiketli konum yaklaşık o kadar sürer.

## Beklenen sonuç

Ekranda **You're protected** yazar, üstünde **Connected** ve çalışan bir sayaç görünür. Alttaki kart, web sitelerinin artık gördüğü adresi ve trafiğinizin çıktığı şehri gösterir. iOS durum çubuğunda veya Denetim Merkezi’nde de bir **VPN** göstergesi belirir.

## Don't Allow seçeneğine dokunduysanız

Uygulama VPN yapılandırması olmadan bağlanamaz ve **We couldn't turn on the VPN on this device. Please try again.** iletisini gösterir. **Connect** seçeneğine yeniden dokunun ve iOS sorduğunda **Allow** seçin.

Yapılandırmayı sonradan kaldırmak için iOS **Settings** uygulamasını açın, **General → VPN & Device Management → VPN** yolunu izleyin ve **dosya VPN** kaydını silin. Uygulamada çıkış yapmak yapılandırmayı silmez.

## İlgili rehberler

- [dosya VPN’e bağlanın ve bağlantıyı kesin](/vpn/connect-and-disconnect)
- [dosya VPN’i kimler kullanabilir ve nasıl alınır?](/vpn/plans-and-subscriptions)
- [İkinci adım kullanılamadığında erişimi kurtarın](/account/two-factor-recovery)
