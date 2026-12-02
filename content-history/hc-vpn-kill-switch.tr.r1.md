---
{
  "articleId": "hc-vpn-kill-switch",
  "locale": "tr",
  "revision": 1,
  "title": "VPN bağlantısı koparsa trafiği engelleyin",
  "summary": "dosya VPN yeniden bağlanırken uygulamalarınızın açık interneti kullanmasını iPhone, iPad, Mac ve Windows’ta acil durdurma anahtarıyla, Android’de Always-on VPN ile önleyin.",
  "category": "vpn",
  "articleSlug": "block-traffic-if-vpn-drops",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-apple/App/Shared/TunnelController.swift, apps/vpn-apple/App/Shared/AppModel.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Service/DpapiVault.cs ve apps/vpn-linux/ui/pages.slint kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için ayar bir cihazda denenmedi.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-no-internet",
    "hc-vpn-install-android"
  ],
  "keywords": [
    "acil durdurma anahtarı (kill switch)",
    "Always-on VPN ayarı",
    "VPN olmadan bağlantıları engelleme",
    "VPN bağlantısı kopuyor",
    "sızıntı koruması"
  ],
  "sourceRevision": 1,
  "sourceHash": "597cf83f762235c60f32dcd42498226457cb1ae3575427c9d26f38fa55c19a4c"
}
---
VPN bağlantısı bir anlığına koparsa, örneğin bir sunucu yeniden başlarken, uygulamalarınız normalde olağan bağlantınıza döner. **Block traffic if the VPN drops** (VPN koparsa trafiği engelle) ayarı bunu önler: VPN geri gelene kadar cihazdan hiçbir şey çıkmaz. Buna çoğu zaman acil durdurma anahtarı (kill switch) denir. Ayar varsayılan olarak kapalıdır.

## Adımlar: iPhone, iPad ve Mac

1. dosya VPN’i açıp **Settings** bölümüne gidin.
2. **Connection** altında **Block traffic if the VPN drops** ayarını açın.
3. Bağlantıyı kesip yeniden bağlanın. Ayar bir sonraki bağlantıdan itibaren geçerli olur.

VPN yeniden bağlanırken uygulamalarınız internete ulaşamaz. Bağlantı geri gelince kaldıkları yerden devam ederler.

## Adımlar: Windows

1. dosya VPN’i açıp **Settings** bölümüne gidin.
2. **Connection** altında **Block traffic if the VPN drops** ayarını açın.

VPN açıkken, bir sunucu yeniden başlarken bile bilgisayardan hiçbir şey dosya VPN’in dışından çıkmaz. VPN’i kapattığınızda engel kalkar. Böylece bağlantıyı kestikten sonra hiçbir zaman çevrimdışı kalmazsınız.

## Adımlar: Android

Android bu korumayı kendisi sağlar. Bu yüzden uygulamadaki satır bir anahtar gibi çalışmak yerine sistem ayarlarını açar.

1. dosya VPN’de **Settings** bölümünü açıp **Block traffic if the VPN drops** satırına dokunun. Android VPN ayarları açılır.
2. **dosya VPN** yanındaki dişli simgesine dokunun.
3. **Always-on VPN** ayarını, ardından **Block connections without VPN** ayarını açın.

İkisi de açıkken Android, cihaz yeniden başlatıldıktan sonra VPN’i başlatır ve VPN’in bağlı olmadığı her an tüm trafiği engeller. Bu anahtarların adları telefon üreticisine göre biraz değişir.

Bunun, bağlantıyı bilerek kestiğinizde de trafiği engellediğini unutmayın. İnterneti VPN olmadan kullanmak için **Block connections without VPN** ayarını yeniden kapatın.

## Linux uygulaması

Linux uygulamasında bu ayar yoktur. Linux’ta buna ihtiyacınız varsa olağan yöntem, yalnızca VPN arayüzünden geçen trafiğe izin veren bir güvenlik duvarı kuralıdır. Bunu uygulama yönetmez.

## Beklenen sonuç

Ayar açıkken, VPN koptuğunda yüklenmekte olan bir sayfa yalnızca duraklar. Durum satırı **Connected** durumuna dönünce devam eder ve arada hiçbir zaman olağan bağlantınız üzerinden yüklenmez.

## Ayarın kapsamadıkları

- **Konum değiştirme.** Uygulama yeni şehre bağlanmadan önce eski şehirle bağlantıyı keser. iPhone, iPad ve Mac’te engel yalnızca bir bağlantı etkinken veya yeniden bağlanırken geçerlidir. Bu yüzden kısa bir boşluk olabilir.
- **İlk bağlantıdan önce.** Android’in Always-on VPN ayarı dışında, siz **Connect** düğmesine basana kadar trafik açıktır.
- **Yerel cihazlar.** Engel açıkken, bağlı olduğunuz sırada kendi ağınızdaki yazıcılar veya yayın hedefleri gibi bazı cihazlara ulaşılamayabilir.

## İnternet kesilirse

Bu ayar açıkken yeniden bağlanamayan bir VPN sizi bilerek çevrimdışı bırakır. iPhone, iPad, Mac ve Windows’ta uygulamayı açıp **Disconnect** düğmesine basın veya ayarı kapatın. Android’de bağlantıyı kesmek engeli kaldırmaz: sistemin VPN ayarlarında **Block connections without VPN** ayarını kapatın. Diğer kontroller için [dosya VPN’e bağlıyken internet çalışmıyor](/vpn/no-internet-while-connected) rehberine bakın.

## İlgili rehberler

- [dosya VPN’e bağlanın ve bağlantıyı kesin](/vpn/connect-and-disconnect)
- [dosya VPN’e bağlıyken internet çalışmıyor](/vpn/no-internet-while-connected)
- [dosya VPN’i Android’e kurun](/vpn/install-android)
