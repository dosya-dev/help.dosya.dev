---
{
  "articleId": "hc-vpn-devices",
  "locale": "tr",
  "revision": 1,
  "title": "VPN cihazlarını ekleyin, inceleyin ve kaldırın",
  "summary": "dosya VPN’inizi hangi cihazların kullandığını görün, 5 cihaz sınırını aşmayın, artık kullanmadığınız telefonu veya bilgisayarı kaldırıp sonra yeniden ekleyin.",
  "category": "vpn",
  "articleSlug": "manage-devices",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/api/src/lib/vpn/devices.ts, apps/api/src/pages/api/vpn/devices/index.ts, apps/api/src/lib/vpn/peer-cache.ts, apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Service/Cleanup.cs, apps/web/src/pages/vpn.tsx ve apps/web/src/i18n/messages/en.json kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için cihaz eklenmedi veya kaldırılmadı.",
  "related": [
    "hc-vpn-wireguard-profiles",
    "hc-sessions",
    "hc-vpn-fair-use"
  ],
  "keywords": [
    "VPN cihazları",
    "cihaz sınırı",
    "cihaz kaldırma",
    "kayıp telefon VPN",
    "5 cihaz"
  ],
  "sourceRevision": 1,
  "sourceHash": "347964e490f9d4f7072181009921f66955c14157aaf45c84be9892a4e902200e"
}
---
Bağladığınız her telefon, tablet veya bilgisayar hesabınızda bir VPN cihazı olur. En çok 5 cihazınız olabilir. Bir dosya VPN uygulamasından ilk kez bağlandığınızda cihaz otomatik olarak eklenir.

## Cihazlarınızı nerede görürsünüz

- **Uygulamada:** **Settings** bölümünü açıp **Devices** başlığına kadar kaydırın. Başlık kaç cihazınız olduğunu gösterir, örneğin **Devices · 2 of 5**.
- **Web’de:** [app.dosya.dev](https://app.dosya.dev) adresinde oturum açın, kenar çubuğunda **VPN** bölümünü açın ve **Your devices** başlığını bulun.

Her satır cihaz adını ve son bağlantı zamanını gösterir: **Active now**, **3 hours ago** gibi bir süre veya **Not connected yet**. Uygulama, elinizdeki cihazı bu cihaz olarak işaretler.

## Adımlar: kullandığınız cihazı kaldırın

1. dosya VPN uygulamasında **Settings** bölümünü açın.
2. **Remove this device** seçin.
3. **Are you sure?** penceresinde **Remove** seçin.

VPN bağlantısı kesilir ve bu cihaz artık cihaz sınırınıza dahil edilmez. Oturumunuz açık kalır. Sonradan **Connect** düğmesine basarsanız cihaz yeni bir anahtarla yeniden eklenir.

## Adımlar: artık elinizde olmayan cihazı kaldırın

Kayıp bir telefon veya eski bir bilgisayar için bu yolu izleyin.

1. Web uygulamasında oturum açıp **VPN** bölümünü açın.
2. **Your devices** altında cihazın yanındaki **Remove** seçin.
3. **Are you sure?** penceresinde onaylayın.

Cihaz, o anda bağlı olsa bile 2 dakika içinde bağlanamaz hâle gelir. WireGuard profilleriyle kurulduysa o profiller kalıcı olarak çalışmaz olur.

Cihaz kaybolduysa veya çalındıysa oturumunu da sonlandırın. O cihazın dosya.dev hesabınızdaki oturumunu kapatmak için [oturumlar rehberini](/account/sessions) izleyin.

## Beklenen sonuç

Kaldırılan cihaz listeden kaybolur ve **Devices** başlığındaki sayı bir azalır.

## Sınıra ulaştığınızda

Altıncı cihazı ekleme girişimi **You can have up to 5 devices. Remove one to add another.** iletisiyle reddedilir. Artık kullanmadığınız bir cihazı kaldırın, sonra yeni cihazda yeniden bağlanın.

Sınır, kullanılan bağlantıları değil hesaptaki cihazları sayar. Beş telefon ve bilgisayar kurulabilir ve beşi de aynı anda bağlı olabilir.

## Uygulamayı kaldırdığınızda, çıkış yaptığınızda veya sildiğinizde

- Windows’ta dosya VPN’i kaldırmak o bilgisayarı listenizden kaldırır.
- Çıkış yapmak cihazı kaldırmaz. Siz kaldırana kadar listede kalır.
- Telefonda uygulamayı silmek de cihazı kaldırmaz. Sonrasında web’den kaldırın.

## Cihaz ekleme reddedilirse

**You've added a lot of devices recently. Please try again later.** iletisi, bir ay içinde cihazlar çok kez eklenip kaldırıldığında görünür. Bu, hesapların geniş çapta paylaşılmasını önler. Birkaç gün bekleyin veya birkaç cihazı birden değiştirmek gibi gerçek bir ihtiyacınız varsa [destekle iletişime geçin](/troubleshooting/contact-support).

## İlgili rehberler

- [dosya VPN’i WireGuard uygulaması veya yönlendiriciyle kullanın](/vpn/wireguard-profiles)
- [Etkin oturumları inceleyin](/account/sessions)
- [Aylık VPN veri kotanız](/vpn/monthly-data-allowance)
