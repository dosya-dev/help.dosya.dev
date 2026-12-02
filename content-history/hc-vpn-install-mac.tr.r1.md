---
{
  "articleId": "hc-vpn-install-mac",
  "locale": "tr",
  "revision": 1,
  "title": "dosya VPN’i Mac’e kurun",
  "summary": "dosya VPN’i macOS’e Mac App Store’dan veya doğrudan indirerek kurun, sistem istemlerini onaylayın ve pencereden ya da menü çubuğundan bağlanın.",
  "category": "vpn",
  "articleSlug": "install-mac",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/vpn-apple/project.yml, apps/vpn-apple/App/MacDirect/SystemExtensionInstaller.swift, apps/vpn-apple/App/macOS/DosyaVPNMacApp.swift, apps/vpn-apple/scripts/direct-dmg.sh, apps/vpn-apple/App/Shared/PermissionView.swift, apps/vpn-apple/App/Shared/SignInView.swift ve apps/vpn-apple/App/Shared/AppModel.swift kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için sistem genişletmesi onay akışı bir Mac’te çalıştırılmadı.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "Mac için VPN",
    "macOS için VPN",
    "sistem genişletmesi",
    "Network Extensions ayarı",
    "menü çubuğunda VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "3671c7020788f3db086acbf13655fdaab1a1ee295980ba4113db6cf73f77ba3a"
}
---
dosya VPN, Apple çipli ve Intel işlemcili Mac’lerde macOS 13 ve sonrasında çalışır. İki sürümü vardır ve ikisi de aynı şekilde bağlanır. Kurulum ve ödeme biçimleri farklıdır.

| | Mac App Store | Doğrudan indirme |
| --- | --- | --- |
| Nereden alınır | Mac App Store | [dosya.dev/vpn](https://dosya.dev/vpn/), `.dmg` olarak |
| Oturum açma | Google, Apple, GitHub veya e-posta | Google, GitHub veya e-posta |
| Uygulamadan abone olma | Evet | Hayır, ücretli dosya.dev planı kullanın |
| Ek onay | Yok | Sistem genişletmesine bir kez izin verin |

## Adımlar: Mac App Store sürümü

1. Mac App Store’dan **dosya VPN** uygulamasını kurup açın.
2. dosya.dev hesabınızla oturum açın.
3. **One permission, then you're set** ekranında **Continue** düğmesini tıklayın.
4. macOS VPN yapılandırması eklemek istediğinde **Allow** düğmesini tıklayıp Mac parolanızı girin.
5. **Connect** düğmesini tıklayın.

## Adımlar: doğrudan indirilen sürüm

1. dosya VPN sayfasından `.dmg` dosyasını indirip açın ve **dosya VPN** uygulamasını **Applications** (Uygulamalar) klasörüne sürükleyin. İndirilen dosya Apple’ın noter onayından geçmiştir.
2. Uygulamayı **Applications** klasöründen açın. Başka bir yerden açarsanız **Move to Applications** seçeneğini sunar. macOS, VPN’i yalnızca bu klasördeki uygulamalar için açar.
3. Oturum açın, izin ekranında **Continue**, ardından **Connect** düğmesini tıklayın.
4. macOS, dosya VPN genişletmesine izin verebilmeniz için **System Settings** (Sistem Ayarları) penceresini açar:
   - **macOS 15 veya sonrası:** **General → Login Items & Extensions → Network Extensions** yolunu izleyip **dosya VPN** anahtarını açın.
   - **macOS 13 veya 14:** **Privacy & Security** bölümüne gidip dosya VPN’in yanındaki **Allow** düğmesini tıklayın.
5. Uygulamaya dönün. VPN istemi görününce **Allow** düğmesini tıklayın. Uygulama kendiliğinden ilerlemezse **Connect** düğmesini yeniden tıklayın.

Genişletmeyi bir kez onaylarsınız. Sonraki bağlantılarda bu adım atlanır.

## Menü çubuğunu kullanın

Uygulama çalışırken menü çubuğunda bir güç simgesi durur. Bağlıyken simgenin içi dolu olur. Tıkladığınızda bağlanma düğmesi, geçerli durum, web sitelerinin gördüğü adres ve bu ayın kullanımını içeren küçük bir panel açılır. **Open dosya VPN** ana pencereyi geri getirir, **Quit** uygulamayı kapatır.

## Beklenen sonuç

Pencerede **You're protected** ile sayaçlı **Connected** görünür. Menü çubuğu panelinde **Connected** ve ardından ülke adı yazar.

## Bilmeniz gerekenler

- Doğrudan indirilen sürümde çıkış yapmak VPN yapılandırmasını da siler. Bu yüzden macOS bir sonraki sefer yeniden izin ister.
- Genişletmeyi onayladıktan sonra hiçbir şey olmazsa Mac’i yeniden başlatıp tekrar bağlanın.
- Kaldırmak için uygulamadan çıkın ve uygulamayı **Applications** klasöründen Çöp Sepeti’ne taşıyın.

## İlgili rehberler

- [dosya VPN’e bağlanın ve bağlantıyı kesin](/vpn/connect-and-disconnect)
- [VPN bağlantısı koparsa trafiği engelleyin](/vpn/block-traffic-if-vpn-drops)
- [Başlamayan dosya VPN bağlantısını düzeltin](/vpn/cannot-connect)
