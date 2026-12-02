---
{
  "articleId": "hc-vpn-server-start",
  "locale": "tr",
  "revision": 1,
  "title": "Bir konumun başlaması neden bir iki dakika sürer?",
  "summary": "Boştaki dosya VPN konumunun neden yaklaşık 1–2 dakikada başladığını, sunucuların ne zaman yeniden kapandığını ve beklemeden nasıl kaçınacağınızı öğrenin.",
  "category": "vpn",
  "articleSlug": "first-connection-wait",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/lib/vpn/sweep.ts, apps/api/src/lib/vpn/usage.ts, apps/api/src/pages/api/vpn/locations/[code]/start.ts, apps/vpn-node/README.md, apps/web/src/pages/vpn.tsx ve apps/vpn-android/app/src/main/res/values/strings.xml kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Başlama süreleri 2026-11-24 ve 2026-11-25 tarihli kendi ölçümlerimize dayanır. Bu rehber için yeni bir süre testi yapılmadı.",
  "related": [
    "hc-vpn-locations",
    "hc-vpn-connect",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "Starting your server ekranı",
    "VPN yavaş bağlanıyor",
    "yaklaşık 1 ila 2 dakika",
    "gerektiğinde başlayan sunucu",
    "sunucular meşgul"
  ],
  "sourceRevision": 1,
  "sourceHash": "5e357ef0fb8ca57b5b8330668b0c3e85de7ce6fd484df4da3bd5c387342559e2"
}
---
Kimsenin kullanmadığı bir konuma bağlandığınızda dosya VPN orada sizin için yeni bir sunucu oluşturur. Bu yaklaşık 1–2 dakika sürer. Sunucu açıldıktan sonra siz ve o konumu seçen herkes saniyeler içinde bağlanır.

## Konum başlarken neler görürsünüz

Düğmede bir sayaç görünür ve uygulama üç adım listeler:

1. Seçtiğiniz ülke.
2. **Starting your server in** ve şehir adı. Uzun süren adım budur.
3. Bir iki saniye süren **Securing the connection**.

Uygulamayı açık bırakabilir veya arka plana alabilirsiniz. Beklemeyi bırakmak için düğmeye yeniden basıp iptal edin. İptal etmenin bir bedeli yoktur.

Kendi testlerimizde yeni bir sunucu kabaca 70 ile 90 saniye içinde hazır oldu. Sunucu 10 dakika sonra hâlâ açılmadıysa ondan vazgeçeriz ve uygulama ülke adıyla birlikte **We couldn't start** iletisini gösterir. **Connect** düğmesine yeniden basmak yeni bir deneme başlatır.

## Sunucular ne zaman kapanır

Bir sunucu, kendisine bağlı bir cihaz olduğu sürece açık kalır. Son cihazın bağlantısı kesildikten sonra, biri geri dönerse diye sunucuyu bir süre çalışır durumda tutarız, sonra sileriz. Pratikte bu, konum boşta kaldıktan sonra 30 ile 90 dakika arasında bir süredir.

Yani öğle yemeği için bağlantıyı kesip yeniden bağlanırsanız konum genellikle hâlâ **Ready** durumundadır. Ertesi sabah yeniden bağlanırsanız, o şehri başkaları kullanmıyorsa kısa beklemeyi yine yaşarsınız.

## Adımlar: beklemeden kaçının

- Listede **Ready** etiketli bir konum seçin.
- Bağlı kalın. Etkin bir bağlantı sunucuyu çalışır durumda tutar.
- Uygulamayı ihtiyacınızdan bir dakika önce açın ve **Connect** düğmesine o zaman basın.

## Beklenen sonuç

Boştaki bir konum, **Connect** düğmesine basmanızdan yaklaşık 1–2 dakika sonra **Connected** olur. **Ready** olan konum saniyeler içinde bağlanır.

## Neden böyle tasarladık

20 şehirde günün her saati sunucu çalıştırmanın maliyeti, bağlı biri olsa da olmasa da aynıdır. Sunucuları gerektiğinde başlatmak, VPN için ek ücret almak yerine onu her ücretli plana dahil etmemizi sağlar. Bu aynı zamanda her sunucunun yeni olduğu anlamına gelir: günlük kayıtları yalnızca bellekte durur ve sunucu silinince yok olur.

## Görebileceğiniz iletiler

- **All of our VPN servers are busy right now. Please try again in a few minutes.** Aynı anda çalışan sunucu sayısını sınırlıyoruz. **Ready** etiketli bir konumu deneyin veya birkaç dakika bekleyin.
- **New VPN connections are paused for the rest of the month. Locations that are already running still work.** Yeni sunucu başlatmak için aylık sınırımıza ulaştık. **Ready** etiketli bir konum seçin.
- **You've started a lot of locations recently. Please try again in a while.** Bir hesap saatte sınırlı sayıda yeni sunucu başlatabilir. Bekleyin veya **Ready** etiketli bir konum kullanın.

## Bağlıyken sunucu yeniden başlarsa

Bazen bir sunucu, kendisine bağlı kişiler varken değiştirilir. Uygulama bunu fark eder, **Reconnecting** gösterir ve sizi yeni sunucuya taşır. Bu genellikle bir dakikadan kısa sürer. Hiçbir şeye basmanız gerekmez.

## İlgili rehberler

- [VPN konumunuzu seçin veya değiştirin](/vpn/choose-location)
- [dosya VPN’e bağlanın ve bağlantıyı kesin](/vpn/connect-and-disconnect)
- [Başlamayan dosya VPN bağlantısını düzeltin](/vpn/cannot-connect)
