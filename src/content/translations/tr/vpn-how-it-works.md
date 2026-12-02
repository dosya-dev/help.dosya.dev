---
{
  "articleId": "hc-vpn-overview",
  "locale": "tr",
  "revision": 1,
  "title": "dosya VPN nasıl çalışır?",
  "summary": "dosya VPN’in ne yaptığını, hangi cihazlarda çalıştığını, konumların gerektiğinde nasıl başladığını ve neyi koruyup neyi korumadığını öğrenin.",
  "category": "vpn",
  "articleSlug": "how-it-works",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/lib/vpn/locations.ts, apps/api/migrations/0518_vpn.sql, apps/api/src/pages/api/vpn/index.ts, apps/vpn-android/app/src/main/res/values/strings.xml ve apps/vpn-apple/App/Shared/OnboardingView.swift kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için cihaz testi yapılmadı.",
  "related": [
    "hc-vpn-plans",
    "hc-vpn-server-start",
    "hc-vpn-privacy"
  ],
  "keywords": [
    "dosya VPN",
    "WireGuard",
    "VPN konumları",
    "VPN ne işe yarar"
  ],
  "sourceRevision": 1,
  "sourceHash": "ec8fb970bdf01758bb519d2cfed6ad508ffdeac670b0f88cd7bf92886e518506"
}
---
dosya VPN, cihazınızın internette yaptığı her şeyi şifreli bir tünelle, seçtiğiniz şehirdeki dosya.dev sunucusuna gönderir. Web siteleri ev veya mobil adresiniz yerine o sunucunun adresini görür. İnternet sağlayıcınız ise yalnızca dosya.dev’e giden şifreli trafiği görür.

## Neler sunar

- **Altı platform için uygulama.** iPhone, iPad, Mac, Android, Windows ve Linux. Resmî WireGuard uygulamasını veya web uygulamasından alacağınız profillerle bir yönlendiriciyi de kullanabilirsiniz.
- **19 ülkede 20 konum.** Avrupa, Amerika kıtası, Asya-Pasifik, Orta Doğu ve Afrika. Amerika Birleşik Devletleri’nde iki konum vardır: New Jersey ve Los Angeles.
- Tek hesapta **en çok 5 cihaz**.
- Adil kullanım kapsamında **ayda 500 GB trafik**.
- Modern ve açık bir VPN protokolü olan **WireGuard**. IPv4 ve IPv6 dahil, cihazın tüm trafiği tünelden geçer.

VPN her ücretli dosya.dev planına dahildir. Telefon ve Mac uygulamalarında tek başına da satın alınabilir. [dosya VPN’i kimler kullanabilir?](/vpn/plans-and-subscriptions) rehberine bakın.

## Sunucular gerektiğinde başlar

Çoğu VPN hizmeti tüm sunucularını gün boyu açık tutar. Biz ise bir konumdaki sunucuyu, o konumu ilk isteyen kişi için başlatır, bir süre kullanılmadığında yeniden kapatırız. Uygulamada her konumun yanında iki etiketten birinin görünmesi bundandır:

- **Ready**: orada bir sunucu zaten çalışıyor. Bağlanmak birkaç saniye sürer.
- **about 1–2 min**: konum boşta. Uygulama sizin için bir sunucu başlatır ve sunucu açılır açılmaz bağlanır.

Aynı konuma bağlanan herkes o sunucuyu paylaşır. Beklemenin ayrıntıları [Bir konumun başlaması neden bir iki dakika sürer?](/vpn/first-connection-wait) rehberindedir.

## Anahtarınız nedir ve nerede durur

Her cihaz ilk bağlantıda kendi WireGuard anahtarını üretir. Anahtarın özel yarısı o cihazda kalır. Bize yalnızca açık yarısı ulaşır ve sunucu cihazı bununla tanır. dosya.dev’de hiç kimse anahtarınızı yeniden oluşturamaz veya sizin adınıza bağlanamaz.

## VPN neleri yapmaz

- Sizi anonim yapmaz. Web siteleri sizi oturum açtığınız hesaplardan, çerezlerden ve tarayıcı parmak izinden yine tanıyabilir.
- dosya.dev’deki dosyalarınızı farklı şekilde şifrelemez. Dosya aktarımları VPN olsa da olmasa da aktarım sırasında zaten şifrelidir.
- Reklamları, izleyicileri veya kötü amaçlı yazılımları engellemez.
- Toplu e-posta göndermek için değildir. Sunucularımızda 25 numaralı porttan giden e-posta engellenir.

## Adımlar: başlayın

1. Hesabınızda VPN olup olmadığını kontrol edin. Bunun yolları [dosya VPN’i kimler kullanabilir?](/vpn/plans-and-subscriptions) rehberinde sıralanır.
2. Cihazınızın kurulum rehberini açın: [iPhone ve iPad](/vpn/install-iphone-ipad), [Mac](/vpn/install-mac), [Android](/vpn/install-android), [Windows](/vpn/install-windows) veya [Linux](/vpn/install-linux).
3. Oturum açın, bir konum seçin ve **Connect** düğmesine basın.

## Beklenen sonuç

Uygulama **You're protected** (korunuyorsunuz) yazısını gösterdiğinde cihazdaki her uygulama internete seçtiğiniz konum üzerinden çıkar. Bağlıyken neleri kaydettiğimizi görmek için [dosya VPN sizinle ilgili neleri kaydeder?](/vpn/what-we-record) rehberini okuyun.

## İlgili rehberler

- [dosya VPN’i kimler kullanabilir ve nasıl alınır?](/vpn/plans-and-subscriptions)
- [Bir konumun başlaması neden bir iki dakika sürer?](/vpn/first-connection-wait)
- [dosya VPN sizinle ilgili neleri kaydeder?](/vpn/what-we-record)
