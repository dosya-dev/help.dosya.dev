---
{
  "articleId": "hc-vpn-connect",
  "locale": "tr",
  "revision": 1,
  "title": "dosya VPN’e bağlanın ve bağlantıyı kesin",
  "summary": "dosya VPN’i açıp kapatın, Connected, Starting ve Reconnecting durumlarının anlamını öğrenin ve trafiğinizin VPN’den geçtiğini kontrol edin.",
  "category": "vpn",
  "articleSlug": "connect-and-disconnect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/vpn-apple/App/Shared/HomeView.swift, apps/vpn-apple/App/Shared/Components.swift, apps/vpn-apple/Tunnel/PacketTunnelProvider.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Home.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw ve apps/vpn-linux/src/display.rs kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için cihaz testi yapılmadı.",
  "related": [
    "hc-vpn-locations",
    "hc-vpn-server-start",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "VPN’e bağlanma",
    "VPN bağlantısını kesme",
    "You're protected yazısı",
    "Reconnecting durumu",
    "VPN çalışıyor mu kontrol etme"
  ],
  "sourceRevision": 1,
  "sourceHash": "0233890b0f5f6d706e713be16e3b8af1fd543c8d8b82002cc5925b2c36f6e287"
}
---
Ana ekran her platformda aynı mantıkla çalışır: büyük bir düğme ve üstünde bir durum satırı. Bu rehber her durumun ne anlama geldiğini açıklar.

## Adımlar: bağlanın

1. dosya VPN’i açın.
2. **Location** kartına bakın. Bağlanacağınız ülkeyi ve şehri gösterir. Başka bir konum seçmek için karta dokunun veya tıklayın.
3. **Connect** düğmesine basın.

Konum zaten çalışıyorsa birkaç saniyede bağlanırsınız. Boştaysa uygulama önce bir sunucu başlatır ve ilerlemeyi gösterir.

## Her durum ne anlama gelir

| Durum satırı | Başlık | Ne oluyor |
| --- | --- | --- |
| **Not connected** | **Your connection is open** | Trafik her zamanki gibi kendi internet sağlayıcınız üzerinden çıkar. |
| **Starting** | **Starting your server** | Konumunuzda bir sunucu başlatılıyor. Düğme bir sayaç gösterir. İptal etmek için yeniden basın. |
| **Connected** | **You're protected** | Cihazdaki her şey tünelden geçer. Sayaç ne kadar süredir bağlı olduğunuzu gösterir. |
| **Reconnecting** | **Moving you to a new server** | Konumunuzdaki sunucu yeniden başlatıldı. Uygulama sizi yenisine taşır. Bu genellikle bir dakikadan kısa sürer ve sizin bir şey yapmanız gerekmez. |

## Adımlar: bağlantıyı kesin

Büyük düğmeye yeniden basın. Bağlıyken üzerinde **Disconnect** yazar. Windows ve Linux’ta sistem tepsisi simgesine sağ tıklayıp **Disconnect** de seçebilirsiniz.

Bağlıyken uygulamayı kapatabilirsiniz. Tünel, siz bağlantıyı kesene, çıkış yapana veya VPN’i sistem ayarlarından kapatana kadar açık kalır.

## Beklenen sonuç

Bağlandıktan sonra durum satırında sayaçla birlikte **Connected**, başlıkta **You're protected** yazar. Bağlantıyı kestikten sonra durum satırı **Not connected** durumuna döner.

## Bağlıyken görünen kart neleri gösterir

- **Websites see:** dosya.dev sunucusunun genel adresi. Siteler kendi adresiniz yerine bunu kaydeder.
- **Traffic leaves from:** o sunucunun şehri ve ülkesi.
- **This month:** aylık kotanızdan kullandığınız veri. [Aylık VPN veri kotanız](/vpn/monthly-data-allowance) rehberine bakın.

## Çalıştığını kontrol edin

1. Bağlanmadan önce web’de “IP adresim nedir” diye aratın ve adresi not edin.
2. Bağlanın, sayfayı yeniden yükleyin ve karşılaştırın.

Yeni adres uygulamadaki **Websites see** ile aynı olmalıdır. Bazı siteler bunun yerine bir IPv6 adresi gösterir. Bu adres uygulamadaki IPv4 adresinden farklıdır ama yine dosya.dev sunucusuna aittir.

## VPN kendiliğinden kapandığında

- Cihazınız, başka bir cihaz veya web uygulaması üzerinden hesaptan kaldırıldı.
- Planınız veya VPN aboneliğiniz sona erdi.
- Başka bir VPN uygulaması açıldı veya VPN sistem ayarlarından kapatıldı. Uygulama buna uyar ve kendiliğinden yeniden bağlanmaz.
- Uygulama, birkaç dakika boyunca yaptığı yaklaşık bir düzine denemede çalışan bir sunucuya ulaşamadı.

Her durumda ana ekran **Not connected** durumuna döner ve çoğu zaman nedenini açıklayan kısa bir ileti gösterir.

## İlgili rehberler

- [VPN konumunuzu seçin veya değiştirin](/vpn/choose-location)
- [Bir konumun başlaması neden bir iki dakika sürer?](/vpn/first-connection-wait)
- [Başlamayan dosya VPN bağlantısını düzeltin](/vpn/cannot-connect)
