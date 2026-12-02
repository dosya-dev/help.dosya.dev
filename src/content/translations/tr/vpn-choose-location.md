---
{
  "articleId": "hc-vpn-locations",
  "locale": "tr",
  "revision": 1,
  "title": "VPN konumunuzu seçin veya değiştirin",
  "summary": "dosya VPN konumu seçin, 20 şehirlik listede arayın, Ready ve about 1–2 min etiketlerinin anlamını öğrenin ve bağlıyken şehir değiştirin.",
  "category": "vpn",
  "articleSlug": "choose-location",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/api/migrations/0518_vpn.sql, apps/api/src/lib/vpn/locations.ts, apps/vpn-apple/App/Shared/LocationPickerView.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/ConnectionMachine.kt, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw ve apps/vpn-linux/ui/pages.slint kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için cihaz testi yapılmadı.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-server-start",
    "hc-vpn-overview"
  ],
  "keywords": [
    "VPN konumu",
    "ülke değiştirme",
    "VPN şehirleri",
    "sunucu listesi",
    "Ready etiketi"
  ],
  "sourceRevision": 1,
  "sourceHash": "f2f41af833e094e14118f89b78515171e9199831e1eea281c1aeec281f2b348b"
}
---
dosya VPN’in 19 ülkede 20 konumu vardır. Uygulama en son kullandığınız konuma bağlanır. İlk seferde bu konum Almanya’daki Frankfurt’tur.

## Adımlar: konum seçin

1. Ana ekranda **Location** kartına dokunun veya tıklayın. Mac ve Linux’ta kartta **Change** düğmesi vardır.
2. Listeyi kaydırın veya arama kutusuna yazın. Ülkeye, şehre veya iki harfli ülke koduna göre arayabilirsiniz.
3. Bir satır seçin.

Liste kapanır ve uygulama o konuma hemen bağlanır. Zaten başka bir yere bağlıysanız uygulama önce eski konumla bağlantıyı keser, sonra yenisine bağlanır. Aradaki birkaç saniye boyunca, [VPN bağlantısı koparsa trafiği engelleyin](/vpn/block-traffic-if-vpn-drops) rehberindeki ayarı açmadıysanız trafiğiniz normal bağlantınızı kullanır.

## Etiketlerin anlamı

Her satırda bir bayrak, ülke ve şehir ile tek bir etiket bulunur:

- Yeşil noktalı **Ready** (hazır): bir sunucu çalışıyor. Saniyeler içinde bağlanırsınız.
- **about 1–2 min** (yaklaşık 1–2 dakika): konum boşta. Seçerseniz bir sunucu başlar, bu da o kadar sürer.

Son konumunuz en üstte **Recent** altında görünür. Diğerleri bölgeye göre gruplanır.

## Kullanılabilir konumlar

| Bölge | Şehirler |
| --- | --- |
| Avrupa | Londra, Paris, Frankfurt, Amsterdam, Madrid, Stockholm, Varşova |
| Amerika kıtası | New Jersey, Los Angeles, Toronto, Meksiko, São Paulo, Santiago |
| Asya-Pasifik | Mumbai, Tokyo, Seul, Singapur, Sidney |
| Orta Doğu ve Afrika | Tel Aviv, Johannesburg |

## Hangi konumu seçmeliyim?

- **Hız için** size en yakın şehri seçin. Uygulama en hızlı konumu otomatik olarak seçmez.
- **Belirli bir ülkedeki hizmet için** o ülkedeki bir şehri seçin. Her yayın veya bankacılık hizmetinin VPN bağlantılarını kabul edeceğine söz veremeyiz.
- **En kısa bekleme için** **Ready** etiketli bir satır seçin.

## Konum başlatma sınırları

Boştaki bir konum başlatıldığında yeni bir sunucu kullanılır. Bunun adil kalması için bir hesap saatte yalnızca birkaç yeni sunucu başlatabilir. Boştaki birçok konum arasında hızla geçiş yaparsanız uygulama **You've started a lot of locations recently. Please try again in a while.** iletisini gösterir. **Ready** etiketli konumlar bundan etkilenmez, onlara yine bağlanabilirsiniz.

## Beklenen sonuç

Bir şehir seçtikten sonra ana ekranda **Connected** görünür ve **Traffic leaves from** yeni şehrin adını gösterir. Bir IP sorgulama sitesinde görünen ülke seçiminizle eşleşir.

## İlgili rehberler

- [dosya VPN’e bağlanın ve bağlantıyı kesin](/vpn/connect-and-disconnect)
- [Bir konumun başlaması neden bir iki dakika sürer?](/vpn/first-connection-wait)
- [dosya VPN nasıl çalışır?](/vpn/how-it-works)
