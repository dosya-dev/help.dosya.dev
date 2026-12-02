---
{
  "articleId": "hc-vpn-install-windows",
  "locale": "tr",
  "revision": 1,
  "title": "dosya VPN’i Windows’a kurun",
  "summary": "dosya VPN’i MSI kurucusuyla Windows 10 veya 11’e kurun, tarayıcınız üzerinden oturum açın, bağlanın ve VPN’i sistem tepsisi simgesinden yönetin.",
  "category": "vpn",
  "articleSlug": "install-windows",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/installer/Package.wxs, apps/vpn-windows/src/DosyaVpn.App/DosyaVpn.App.csproj, apps/vpn-windows/src/DosyaVpn.App/Tray.cs ve apps/vpn-windows/src/DosyaVpn.Service/Cleanup.cs kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için kurucu bir Windows bilgisayarda çalıştırılmadı.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "Windows için VPN",
    "Windows 11 için VPN",
    "MSI kurucusu",
    "sistem tepsisi simgesi",
    "Arm64"
  ],
  "sourceRevision": 1,
  "sourceHash": "f1bed708b3826aed1f9be8256a239c065506c00c39b6453736cba3bf2cba69ab"
}
---
Windows için dosya VPN, Windows 10 sürüm 1809 ve sonrası ile Windows 11’de çalışır. x64 ve Arm64 bilgisayarlar için kurucular vardır.

## Başlamadan önce

- Bilgisayarda yönetici izinleriniz olmalı. Kurucu, tüneli çalıştıran bir arka plan hizmeti ekler.
- Windows uygulamasında **Google** veya **GitHub** ile oturum açılır. E-posta ve parola formu yoktur. dosya.dev’de e-posta ve parolayla oturum açıyorsanız [dosya VPN’i WireGuard uygulaması veya yönlendiriciyle kullanın](/vpn/wireguard-profiles) rehberinde anlatıldığı gibi WireGuard uygulamasını kullanın.
- Windows uygulamasında satın alma ekranı yoktur. Hesabınızda ücretli dosya.dev planı veya telefonda ya da Mac’te satın alınmış VPN aboneliği olmalıdır.

## Adımlar: kurun

1. [dosya VPN sayfasını](https://dosya.dev/vpn/) açın ve bilgisayarınıza uygun Windows `.msi` dosyasını indirin. Çoğu bilgisayar için **x64**, Snapdragon cihazlar için **Arm64** seçin.
2. Dosyayı çalıştırın ve Windows yönetici istemini onaylayın. Windows yayıncıyla ilgili uyarı verirse devam etmeden önce dosyanın dosya.dev’den geldiğini kontrol edin.
3. Başlat menüsünden **dosya VPN** uygulamasını açın.

Kurucu, uygulamayı bilgisayardaki herkes için Program Files klasörüne kurar ve Windows açılınca sistem tepsisinde başlatır.

## Adımlar: oturum açın ve bağlanın

1. Tanıtımı okuyun veya atlayın, ardından **I already have an account** seçin.
2. **Continue with Google** veya **Continue with GitHub** seçin. Tarayıcınız açılır. Oturum açmayı orada tamamlayın. Uygulama penceresi kendiliğinden güncellenir.
3. Uygulama isterse 6 haneli kimlik doğrulama kodunuzu yazın.
4. **Location** kartını kontrol edin, ardından **Connect** düğmesini tıklayın. Sunucu başlarken düğmede bir sayaç ve **Click to cancel** yazar.

## Beklenen sonuç

Pencerede **You're protected** ile **Connected** ve bir sayaç görünür. Web sitelerinin gördüğü adres, trafiğinizin çıktığı yer ve bu ayın kullanımı da gösterilir. Sistem tepsisi simgesindeki nokta yeşile döner.

## Sistem tepsisi simgesini kullanın

Pencereyi kapatmak bağlantınızı kesmez. Uygulama sistem tepsisinde, saatin yanında çalışmaya devam eder. **Open dosya VPN**, **Connect** veya **Disconnect** ve **Quit dosya VPN** için simgeye sağ tıklayın.

## Paylaşılan bilgisayarlar

Tüneli aynı anda yalnızca bir kişi kullanabilir. Aynı bilgisayarda oturum açmış başka biri bağlıysa **Someone else signed in to this computer is using dosya VPN right now** iletisini görürsünüz. O kişi bağlantısını kesince bağlanabilirsiniz.

## Kaldırın

**Settings → Apps → Installed apps** yolunu izleyin, **dosya VPN** uygulamasını bulun ve **Uninstall** seçin. Bu işlem hizmeti durdurup kaldırır, uygulamanın verilerini bilgisayardan siler ve bu bilgisayarı VPN cihazları listenizden kaldırır.

## İlgili rehberler

- [dosya VPN’e bağlanın ve bağlantıyı kesin](/vpn/connect-and-disconnect)
- [VPN bağlantısı koparsa trafiği engelleyin](/vpn/block-traffic-if-vpn-drops)
- [Başlamayan dosya VPN bağlantısını düzeltin](/vpn/cannot-connect)
