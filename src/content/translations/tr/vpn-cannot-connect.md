---
{
  "articleId": "hc-vpn-cannot-connect",
  "locale": "tr",
  "revision": 1,
  "title": "Başlamayan dosya VPN bağlantısını düzeltin",
  "summary": "dosya VPN Starting durumunda kaldığında veya hata gösterdiğinde sırasıyla planınızı, konumu, sistem izinlerini ve kendi ağınızı kontrol edin.",
  "category": "vpn",
  "articleSlug": "cannot-connect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-apple/App/Shared/AppModel.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Copy.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Client/Display.cs, apps/vpn-linux/src/display.rs, apps/api/src/lib/vpn/entitlement.ts ve apps/api/src/pages/api/vpn/devices/index.ts kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Hata durumları kaynak koddan okundu, bir cihazda yeniden üretilmedi.",
  "related": [
    "hc-vpn-server-start",
    "hc-vpn-no-internet",
    "hc-contact-support"
  ],
  "keywords": [
    "VPN bağlanmıyor",
    "VPN hatası",
    "Starting durumunda takılma",
    "couldn't turn on the VPN hatası",
    "VPN kullanılamıyor"
  ],
  "sourceRevision": 1,
  "sourceHash": "4309a384e35ca00921c12be39d914bae8979876b6aca966a05e1c248b3aaede8"
}
---
Uygulamanın gösterdiği iletiyle başlayın. Her ileti farklı bir nedene işaret eder.

## Uygulama VPN’in planınıza dahil olmadığını söylüyor

| İleti | Ne yapmalı |
| --- | --- |
| **The VPN is included with dosya's paid plans.** | Hesap ücretsiz plandadır. Planı yükseltin veya iPhone, iPad, Mac ya da Android uygulamasından abone olun. [dosya VPN’i kimler kullanabilir?](/vpn/plans-and-subscriptions) rehberine bakın. |
| **Your last payment didn't go through.** | Web uygulamasında **Faturalandırma** bölümünden ödeme bilgilerinizi güncelleyin, ardından **I've upgraded, check again** seçin. iPhone, iPad ve Mac’te düğmede **Check again** yazar. |
| **You've used this month's fair-use allowance.** | VPN ayın 1’inde geri gelir. [Aylık VPN veri kotanız](/vpn/monthly-data-allowance) rehberine bakın. |
| **The VPN isn't available on your account yet.** | Planın bulunduğu hesapla oturum açtığınızı kontrol edin. Hesap doğruysa destekle iletişime geçin. |
| **We can't check your plan right now.** | Bizim tarafımızda geçici bir sorun var. Bir dakika sonra yeniden deneyin. |

Ödemeyi yeni yaptıysanız birkaç saniye bekleyip yeniden kontrol düğmesine basın. Çıkış yapıp yeniden oturum açmak da planı yeniler.

## Adımlar: Starting durumunda kalırsa

Boştaki bir konumun başlaması yaklaşık 1–2 dakika sürer. Sorun olduğunu düşünmeden önce üç dakika bekleyin.

1. İptal etmek için düğmeye basın, ardından **Ready** etiketli bir konuma bağlanın. Bu işe yararsa ilk konum yalnızca yavaş başlıyordur.
2. **We couldn't start** ve ardından bir ülke adı görürseniz **Connect** düğmesine yeniden basın. Uygulama yeni bir deneme yapar.
3. **All of our VPN servers are busy right now** iletisini görürseniz birkaç dakika bekleyin veya **Ready** etiketli bir konum seçin.

## We couldn't turn on the VPN on this device iletisi

Sunucuda sorun yok ama cihazınız tüneli açmayı reddetti.

- **iPhone, iPad, Mac:** VPN yapılandırmasını reddetmiş olabilirsiniz. **Connect** düğmesine basıp **Allow** seçin. Mac’te doğrudan indirilen sürümde **System Settings** içinde dosya VPN genişletmesine izin verildiğini de kontrol edin. Yine olmazsa Mac’i yeniden başlatın. [dosya VPN’i Mac’e kurun](/vpn/install-mac) rehberine bakın.
- **Android:** **Connection request** isteğini kabul edin. Başka bir VPN uygulamasında **Always-on VPN** açıksa Android, siz onu kapatana kadar bizimkini engeller.
- **Windows:** **The dosya VPN service isn't running** iletisini görürseniz bilgisayarı yeniden başlatın. İleti yine görünürse uygulamayı yeniden kurun.
- **Linux:** iletideki yönergeyi izleyin. Snap paketi `sudo snap connect dosya-vpn:network-manager` komutunu, diğer paketler çalışan bir NetworkManager’ı gerektirir.

## We couldn't reach dosya iletisi

Uygulama hizmetimize hiç ulaşamıyor.

1. Bir web sitesi açarak internetin VPN olmadan çalıştığını kontrol edin.
2. Otel veya havalimanı gibi oturum açma sayfası olan Wi-Fi ağlarında önce oturum açmayı tamamlayın.
3. Diğer VPN, proxy veya filtreleme uygulamalarını kapatıp yeniden deneyin.

## Ağ VPN’leri engelliyor

Bazı iş yeri, okul ve halka açık ağlar 51820 numaralı UDP portunu kullanan WireGuard’ı engeller. Uygulama **Securing the connection** adımına ulaşır, sonra hata verir veya durmadan yeniden bağlanır. Doğrulamak için mobil veriyi veya başka bir ağı deneyin. Portu değiştiremeyiz. Bu yüzden böyle bir ağda VPN çalışmaz.

## Bu cihaz kaldırıldı

**This device was removed from your dosya VPN devices** iletisi, cihazın başka bir cihazdan veya web uygulamasından kaldırıldığını gösterir. Yeniden eklemek için **Connect** düğmesine basın. 5 cihaz sınırına ulaştıysanız önce başka bir cihazı kaldırın.

## Beklenen sonuç

Durum satırı **Connected** olur ve başlıkta **You're protected** yazar.

## Hâlâ çalışmıyorsa

[Destekle iletişime geçin](/troubleshooting/contact-support) ve platformunuzu, **Settings** ekranının en altında gösterilen uygulama sürümünü, denediğiniz konumu ve iletinin tam metnini belirtin. Profil dosyalarını veya anahtarları göndermeyin.

## İlgili rehberler

- [Bir konumun başlaması neden bir iki dakika sürer?](/vpn/first-connection-wait)
- [dosya VPN’e bağlıyken internet çalışmıyor](/vpn/no-internet-while-connected)
- [Destekle yararlı bilgiler paylaşın](/troubleshooting/contact-support)
