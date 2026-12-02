---
{
  "articleId": "hc-vpn-wireguard-profiles",
  "locale": "tr",
  "revision": 1,
  "title": "dosya VPN’i WireGuard uygulaması veya yönlendiriciyle kullanın",
  "summary": "Web uygulamasında dosya VPN için WireGuard profilleri oluşturun, QR kodunu tarayın veya dosyaları indirin, bir konumu başlatın ve tüneli açın.",
  "category": "vpn",
  "articleSlug": "wireguard-profiles",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/web/src/pages/vpn.tsx, apps/web/src/components/vpn/vpn-profiles.tsx, apps/web/src/components/vpn/vpn-dialogs.tsx, apps/web/src/lib/vpn-config.ts, apps/web/src/lib/vpn-guide.ts, apps/web/src/i18n/messages/en.json ve apps/api/src/pages/api/vpn/index.ts kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için hiçbir profil bir WireGuard istemcisinde veya yönlendiricide içe aktarılmadı.",
  "related": [
    "hc-vpn-devices",
    "hc-vpn-server-start",
    "hc-vpn-install-linux"
  ],
  "keywords": [
    "WireGuard profili",
    "conf dosyası",
    "QR kodu",
    "yönlendiricide VPN",
    "WireGuard uygulaması"
  ],
  "sourceRevision": 1,
  "sourceHash": "3d9518b5e1d6c70f0af84a8c99d8b56d2bddccdd343e1839978d86302774c6c6"
}
---
Uygulamalarımızı kullanmak zorunda değilsiniz. Her WireGuard istemcisi, web uygulamasından alınan bir profille dosya VPN’e bağlanabilir. Bu yol yönlendiriciler, uygulamamız olmayan cihazlar ve zaten WireGuard kullananlar için uygundur.

Uygulamalarımızdan farkı şudur: WireGuard istemcisi kendi başına sunucu başlatamaz. Önce konumu web’de başlatır, sonra tüneli açarsınız.

## Adımlar: cihazı ve profillerini oluşturun

1. [app.dosya.dev](https://app.dosya.dev) adresinde oturum açıp kenar çubuğunda **VPN** bölümünü açın.
2. **Add a device** seçin.
3. **Device name** alanına tanıyacağınız bir ad yazın, cihazın türünü seçin ve **Create** seçin.
4. Profilleri cihaza alın:
   - **Telefon veya tablet:** WireGuard uygulamasını açın, **+** simgesine dokunun, **Scan from QR code** seçin ve ekrandaki kodu tarayın. Başka bir konumun kodunu göstermek için **Profile for** seçeneğini kullanın.
   - **Bilgisayar veya yönlendirici:** **Download all 20 locations** seçin. İçinde her konum için `dosya-de.conf` gibi adlandırılmış bir `.conf` dosyası bulunan `dosya-vpn-profiles.zip` iner.
5. Bitirdiğinizde **I've scanned it** seçin.

İndirilen ZIP dosyasını güvenli bir yerde saklayın. Bu cihazın anahtarı tarayıcınızda üretilir ve bize hiç gönderilmez. Bu yüzden bu profilleri yeniden gösteremeyiz.

## Adımlar: bağlanın

1. **VPN** sayfasında, **Locations** listesinde konumu bulup **Start** seçin. Etiketi önce sayaçlı **Starting**, sonra **Ready** olur. Zaten **Ready** olan konum **Connect** gösterir ve bekleme gerektirmez.
2. Sayfada **Ready: turn the tunnel on in the WireGuard app** yazınca WireGuard istemcinizde aynı konumun profilini etkinleştirin.
3. Sayfayı izleyin. Sunucu cihazınızı görünce sayfa, cihazınızın adıyla **Connected** durumuna geçer.

Sayfada **Not connecting?** görünürse tüneli kapatın, birkaç saniye bekleyin ve yeniden açın.

## Beklenen sonuç

**VPN** sayfası cihazınızın adıyla **Connected** gösterir. WireGuard istemciniz yeni yapılmış bir el sıkışma ve iki yönde akan veri gösterir.

## Mevcut bir cihaza daha fazla konum ekleyin

1. **Your devices** altında cihazın yanındaki **Get profiles** seçin.
2. O cihazın mevcut `.conf` dosyalarından birini seçin. Dosya tarayıcınızda okunur ve yüklenmez.
3. Diğer konumların profillerini indirin veya tarayın.

Farklı bir cihaza ait dosya şu iletiyle reddedilir: **This file belongs to a different device.**

## Yönlendiriciler ve sürekli açık kurulumlar

Bir konumun `.conf` dosyasını yönlendiricinizin WireGuard istemci ayarlarında içe aktarın. İki şeyi hesaba katın:

- Bir sunucu, ona bağlı bir cihaz olduğu sürece açık kalır. Bu yüzden tüneli açık tutan bir yönlendirici konumunu çalışır durumda tutar.
- Yönlendiricide tünel, konumun kapanmasına yetecek kadar uzun süre kesik kalırsa yönlendiricinin yeniden bağlanabilmesi için önce konumu **VPN** sayfasında yeniden başlatın.

Yönlendiricinin arkasındaki tüm cihazlar 5 cihaz hakkınızdan birini ve aynı aylık veri kotasını paylaşır.

## Profil ayrıntıları

Profiller tüm IPv4 ve IPv6 trafiğini tünelden geçirir, UDP 51820 portunu kullanır ve DNS sunucularını 9.9.9.9 ve 149.112.112.112 olarak ayarlar. Trafiğin yalnızca bir kısmını yönlendirmek için **AllowedIPs** değerini düzenlerseniz kalanı normal bağlantınızı kullanır.

## İlgili rehberler

- [VPN cihazlarını ekleyin, inceleyin ve kaldırın](/vpn/manage-devices)
- [Bir konumun başlaması neden bir iki dakika sürer?](/vpn/first-connection-wait)
- [dosya VPN’i Linux’a kurun](/vpn/install-linux)
