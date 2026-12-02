---
{
  "articleId": "hc-vpn-install-android",
  "locale": "tr",
  "revision": 1,
  "title": "dosya VPN’i Android’e kurun",
  "summary": "dosya VPN’i Android 8.0 veya sonrasına Google Play’den kurun, oturum açın, bağlantı isteğini kabul edin ve ilk konumunuza bağlanın.",
  "category": "vpn",
  "articleSlug": "install-android",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/vpn-android/app/build.gradle.kts, apps/vpn-android/app/src/main/AndroidManifest.xml, apps/vpn-android/app/src/main/res/values/strings.xml ile apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn altındaki Auth.kt, Home.kt, MainActivity.kt ve MonitorService.kt kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için fiziksel cihazda test yapılmadı.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-plans"
  ],
  "keywords": [
    "Android için VPN",
    "Google Play VPN uygulaması",
    "bağlantı isteği",
    "VPN bildirimi"
  ],
  "sourceRevision": 1,
  "sourceHash": "a52584b2991b3213c4397cadc1b3af1544d37f073ee49ec169903ba6d275c43a"
}
---
Android uygulaması, Android 8.0 veya sonrasını kullanan telefon ve tabletlerde çalışır. Google Play’den kurun, oturum açın ve tek bir sistem istemini onaylayın.

## Başlamadan önce

- dosya.dev hesabınız hazır olsun veya uygulamada Google ya da GitHub ile oluşturun.
- VPN için ücretli dosya.dev planı veya uygulamadan satın alabileceğiniz VPN aboneliği gerekir.
- Android’de aynı anda yalnızca bir VPN uygulaması etkin olabilir. Önce diğer VPN’leri kapatın.

## Adımlar: kurun ve oturum açın

1. Google Play’i açın, **dosya VPN** aratın ve **Install** seçeneğine dokunun. [dosya VPN sayfasındaki](https://dosya.dev/vpn/) Google Play bağlantısını da kullanabilirsiniz.
2. Uygulamayı açıp tanıtımı izleyin veya **Skip** seçeneğine dokunun.
3. **I already have an account** seçeneğine dokunun. Tarayıcınızı açan **Continue with Google** veya **Continue with GitHub** seçeneklerinden birini seçin ya da **Sign in with email** seçeneğine dokunup e-postanızı ve parolanızı girin.
4. Uygulama isterse kimlik doğrulama uygulamanızdaki 6 haneli kodu girin.

Hesabınızda VPN yoksa **Get dosya VPN** ekranı açılır. Google Play ile ödemek için bir süre seçip **Subscribe** seçeneğine dokunun veya tarayıcıda dosya.dev planınızı yükseltip **I've upgraded, check again** seçin.

## Adımlar: bağlantı isteğini onaylayın

1. Uygulama izni **One permission, then you're set** başlıklı ekranda açıklar. **Continue** seçeneğine dokunun.
2. Android, dosya VPN’in bir VPN bağlantısı kurmak istediğini söyleyen **Connection request** (bağlantı isteği) penceresini gösterir. **OK** seçeneğine dokunun. Android bu uyarıyı her VPN uygulaması için gösterir.
3. Android 13 veya sonrasında uygulama bildirim gönderme izni de isteyebilir. Bağlantı durumunu bildirim panelinde görmek istiyorsanız izin verin. Hangisini seçerseniz seçin VPN bağlanır.
4. **Connect** seçeneğine dokunun.

## Beklenen sonuç

Ana ekranda **You're protected** yazar. Durum çubuğunda bir anahtar simgesi belirir. **dosya VPN** başlıklı bildirimde **Connected through** ve ardından konum kodu, örneğin DE yazar. Uygulamaya dönmek için bildirime dokunun.

## Bağlıyken

Bildirim, VPN açık olduğu sürece kalır. Uygulama kapalıyken Android’in bağlantıyı açık tutmasını sağlar. Bağlı olduğunuz sunucu yeniden başlarsa uygulama sizi yeni sunucuya taşır ve bildirim **Reconnecting** olarak değişir.

Telefon yeniden başladıktan sonra VPN kendiliğinden başlamaz. Android’in sizin yerinize başlatması için [VPN bağlantısı koparsa trafiği engelleyin](/vpn/block-traffic-if-vpn-drops) rehberinde anlatıldığı gibi **Always-on VPN** ayarını açın.

## Cancel seçeneğine dokunduysanız

**Connect** seçeneğine yeniden dokunun ve istekte **OK** seçin. Bu arada başka bir VPN uygulaması devreye girdiyse Android, dosya VPN ile bir sonraki bağlantınızda yeniden sorar.

## İlgili rehberler

- [dosya VPN’e bağlanın ve bağlantıyı kesin](/vpn/connect-and-disconnect)
- [VPN bağlantısı koparsa trafiği engelleyin](/vpn/block-traffic-if-vpn-drops)
- [dosya VPN’i kimler kullanabilir ve nasıl alınır?](/vpn/plans-and-subscriptions)
