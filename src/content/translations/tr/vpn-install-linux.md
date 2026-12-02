---
{
  "articleId": "hc-vpn-install-linux",
  "locale": "tr",
  "revision": 1,
  "title": "dosya VPN’i Linux’a kurun",
  "summary": "dosya VPN’i Linux’a deb, rpm, AppImage veya snap olarak kurun, snap’e ağ iznini verin, oturum açın ve NetworkManager üzerinden bağlanın.",
  "category": "vpn",
  "articleSlug": "install-linux",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/vpn-linux/Cargo.toml, apps/vpn-linux/build/package.sh, apps/vpn-linux/snap/snapcraft.yaml, apps/vpn-linux/src/tunnel/nm.rs, apps/vpn-linux/src/display.rs, apps/vpn-linux/src/tray.rs, apps/vpn-linux/src/store.rs ve apps/vpn-linux/ui/auth.slint kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için paketler bir Linux bilgisayara kurulmadı.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-locations",
    "hc-vpn-wireguard-profiles"
  ],
  "keywords": [
    "Linux için VPN",
    "NetworkManager WireGuard desteği",
    "snap connect komutu",
    "deb rpm AppImage paketleri",
    "Ubuntu için VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "896338d13b86f03e58de47ed313f999be303a209f1c18cd72bc37ecf1316f4d7"
}
---
Linux uygulaması küçük, sisteme özgü bir penceredir. WireGuard tünelini çalıştırma işini NetworkManager’a bırakır. Bağlanmak için root parolası gerekmez.

## Gereksinimler

- Ubuntu 22.04, Debian 12, Fedora 38 veya benzer bir dağıtımın daha yeni bir sürümü.
- x64 veya Arm64 bilgisayar.
- WireGuard desteği olan **NetworkManager**. Masaüstü dağıtımlarının çoğu zaten bunu kullanır. Ağı başka bir yolla yöneten sistemler bunun yerine [WireGuard profillerini](/vpn/wireguard-profiles) kullanabilir.
- Hesabınızda ücretli dosya.dev planı veya VPN aboneliği. Linux uygulamasında satın alma ekranı yoktur.

## Adımlar: paket kurun

Sisteminize uygun dosyayı [dosya VPN sayfasından](https://dosya.dev/vpn/) indirin.

- **Debian, Ubuntu, Mint:** `.deb` paketini yazılım kurucunuzla kurun veya `sudo apt install ./` komutunun ardına dosya adını yazıp çalıştırın.
- **Fedora, openSUSE:** `.rpm` paketini yazılım kurucunuzla kurun veya `sudo dnf install ./` komutunun ardına dosya adını yazıp çalıştırın.
- **Herhangi bir dağıtım:** AppImage dosyasını indirin, `chmod +x` ile çalıştırılabilir yapın ve çalıştırın.

## Adımlar: snap paketini kurun

1. `sudo snap install dosya-vpn` komutunu çalıştırın.
2. snap’e ağ bağlantılarını yönetme izni verin:

   ```
   sudo snap connect dosya-vpn:network-manager
   ```

Adım 2 yalnızca bir kez gerekir. Bu adım olmadan bağlantı kurulamaz ve bu komutu yineleyen bir ileti görünür.

## Adımlar: oturum açın ve bağlanın

1. Uygulamalar menünüzden **dosya VPN** uygulamasını açın.
2. **I already have an account** seçin, ardından **Continue with Google**, **Continue with GitHub** veya **Sign in with email** seçin.
3. **Connect** düğmesini tıklayın. Önce başka bir şehir seçmek için **Location** kartındaki **Change** düğmesini kullanın.

## Beklenen sonuç

Pencerede **You're protected** ve sayaçla birlikte **Connected** görünür. Masaüstünüzün ağ menüsünde **dosya VPN** adlı bir bağlantı etkindir.

## Bilmeniz gerekenler

- Tünel yalnızca bağlıyken vardır. Anahtarınız kendi ayar klasörünüzde (`~/.config/dosya-vpn`) saklanır, onu yalnızca siz okuyabilirsiniz ve sistem ağ ayarlarına asla yazılmaz.
- Masaüstünüzde sistem tepsisi varsa pencereyi kapattığınızda VPN çalışmaya devam eder. Tepsi menüsünde **Open dosya VPN**, **Disconnect** ve **Quit dosya VPN** bulunur. Tepsi yoksa pencereyi kapattığınızda uygulamadan çıkılır.
- Linux uygulamasında, VPN bağlantısı koptuğunda trafiği engelleyen ayar yoktur. Uygulama, bilgisayarda oturum açtığınızda kendiliğinden de bağlanmaz.

## Bağlantı kurulamazsa

- **dosya VPN needs NetworkManager with WireGuard support:** NetworkManager eksik, durdurulmuş veya 1.20 sürümünden eski. Kurun veya başlatın.
- **Your system didn't let dosya VPN add a network connection:** büyük olasılıkla SSH veya başka bir uzak oturum üzerinden bağlısınız. Bilgisayarın başında oturum açmışken bağlanın.

## İlgili rehberler

- [dosya VPN’e bağlanın ve bağlantıyı kesin](/vpn/connect-and-disconnect)
- [VPN konumunuzu seçin veya değiştirin](/vpn/choose-location)
- [dosya VPN’i WireGuard uygulaması veya yönlendiriciyle kullanın](/vpn/wireguard-profiles)
