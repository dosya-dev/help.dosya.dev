---
{
  "articleId": "hc-vpn-no-internet",
  "locale": "tr",
  "revision": 1,
  "title": "dosya VPN’e bağlıyken internet çalışmıyor",
  "summary": "dosya VPN bağlıyken web sitelerinin neden yüklenmediğini veya yavaşladığını bulun ve konumu, ağı ya da engelleme ayarını değiştirerek düzeltin.",
  "category": "vpn",
  "articleSlug": "no-internet-while-connected",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/vpn-apple/Tunnel/PacketTunnelProvider.swift, apps/vpn-apple/Packages/VPNCore/Sources/VPNCore/TunnelSpec.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt, apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/Tunnel.kt, apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/api/src/pages/api/vpn/index.ts ve apps/vpn-node/README.md kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için belirtiler bir cihazda yeniden üretilmedi.",
  "related": [
    "hc-vpn-cannot-connect",
    "hc-vpn-kill-switch",
    "hc-slow-transfer"
  ],
  "keywords": [
    "VPN’de internet yok",
    "VPN yavaş",
    "VPN’de siteler açılmıyor",
    "Reconnecting durumu",
    "VPN’de e-posta gönderilmiyor"
  ],
  "sourceRevision": 1,
  "sourceHash": "bf4883459eddf8af9b624ce2180e3442c9d8aa1a6005ad0c1179f1ccc2b14805"
}
---
Uygulama **Connected** diyor ama sayfalar yüklenmiyor veya her şey yavaş. Bu kontrolleri sırayla yapın.

## Adımlar: nedeni bulun

### 1. Bağlantıyı kesin ve VPN olmadan deneyin

**Disconnect** düğmesine basıp bir web sitesi yükleyin. Yine yüklenmiyorsa sorun VPN’de değil, Wi-Fi veya mobil bağlantınızdadır.

Bağlantıyı kestikten sonra bile internete çıkamıyorsanız engelleme ayarı trafiği durduruyor olabilir. Android’de sistem VPN ayarlarında **Block connections without VPN** ayarını kapatın. iPhone, iPad ve Mac’te uygulamanın **Settings** bölümünde **Block traffic if the VPN drops** ayarını kapatın.

### 2. Yeniden bağlanmanın bitmesini bekleyin

Durum satırında **Reconnecting** yazıyorsa konumunuzdaki sunucu değiştirilmiştir ve uygulama sizi yenisine taşıyordur. Bu normalde bir dakikadan kısa sürer. Engelleme ayarı açıksa uygulamalarınız bu süre boyunca bilerek çevrimdışı tutulur.

Uygulama bağlantıyı yaklaşık 20 saniyede bir kontrol eder. Birkaç dakika boyunca sunucudan yanıt alamazsa bağlantıyı kendiliğinden onarmaya başlar. Birkaç dakika yeniden dener, olmazsa vazgeçip VPN’i kapatır.

### 3. Yeniden bağlanın veya konum değiştirin

1. Bağlantıyı kesin, beş saniye bekleyin ve yeniden bağlanın.
2. İşe yaramazsa başka bir konum, tercihen **Ready** etiketli bir konum seçin.

Bir konum sürekli sorun çıkarıp diğerleri çalışıyorsa hangisi olduğunu desteğe bildirin.

### 4. Ağ değiştirdikten sonra

Wi-Fi ile mobil veri arasında geçmek veya dizüstü bilgisayarı uykudan uyandırmak tünelin kısa süreliğine takılmasına yol açabilir. Genellikle bir dakika içinde kendiliğinden düzelir. Bağlantıyı kesip yeniden bağlanmak daha hızlıdır.

### 5. Tek bir site veya uygulama çalışmıyor, diğerleri çalışıyor

- **Yayın, bankacılık ve alışveriş siteleri** bazen VPN sunucularından gelen bağlantıları reddeder. Başka bir konum deneyin veya o site için bağlantıyı kesin.
- **E-posta uygulamasından e-posta gönderilemiyor.** Sunucularımız spam’i önlemek için 25 numaralı porttan giden e-postayı engeller. E-posta uygulamanızda çoğu sağlayıcının desteklediği 587 veya 465 numaralı portu ayarlayın ya da web tabanlı e-posta kullanın.
- **Yazıcılar, yayın cihazları ve diğer yerel cihazlar**, her bağlantı tünelden geçerken ulaşılamaz olabilir. Kullanmak için bağlantıyı kesin.
- **İş veya okul sistemi** yalnızca tanıdığı adreslerden gelen bağlantıları kabul ediyor olabilir.

### 6. Her şey çalışıyor ama yavaş

VPN yolu uzatır, bu yüzden bir miktar yavaşlama normaldir. Azaltmak için:

- Size en yakın konumu seçin. Mesafe her şeyden daha önemlidir.
- Önce hızınızı VPN olmadan ölçün. VPN, üzerinde çalıştığı bağlantıdan daha hızlı olamaz.
- Başka bir zaman yeniden deneyin. Her konum paylaşılan tek bir sunucudur ve yoğun olabilir.
- Wi-Fi’de yönlendiriciye yaklaşın veya kabloyla bağlanmayı deneyin.

### 7. İkinci bir VPN veya filtre olup olmadığına bakın

Başka bir VPN, kurumsal bir güvenlik yazılımı veya DNS filtreleme uygulaması tünelle çakışabilir. Bunları kapatıp yeniden bağlanın.

## Beklenen sonuç

Uygulama **Connected** gösterirken web siteleri yeniden yüklenir ve IP sorgulama sitesi yine dosya.dev sunucusunun adresini gösterir.

## Hâlâ çözülmediyse

Platformunuzu, uygulama sürümünü, konumu, bulunduğunuz ağın türünü ve bağlantıyı kestiğinizde ne olduğunu belirterek [destekle iletişime geçin](/troubleshooting/contact-support). Bu bilgiler ilgili sunucuya bakmamız için yeterlidir.

## İlgili rehberler

- [Başlamayan dosya VPN bağlantısını düzeltin](/vpn/cannot-connect)
- [VPN bağlantısı koparsa trafiği engelleyin](/vpn/block-traffic-if-vpn-drops)
- [Yavaş yükleme veya indirmeyi düzeltin](/troubleshooting/slow-transfer)
