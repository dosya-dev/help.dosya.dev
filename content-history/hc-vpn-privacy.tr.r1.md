---
{
  "articleId": "hc-vpn-privacy",
  "locale": "tr",
  "revision": 1,
  "title": "dosya VPN sizinle ilgili neleri kaydeder?",
  "summary": "Bağlanınca dosya VPN’in tam olarak ne sakladığını, neyi asla görmediğini ve tutmadığını, anahtarınızın nerede durduğunu ve hangi DNS çözümleyiciyi kullandığını okuyun.",
  "category": "vpn",
  "articleSlug": "what-we-record",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/api/migrations/0518_vpn.sql, apps/api/src/lib/vpn/usage.ts, apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/pages/api/internal/vpn/node/sync.ts, apps/api/src/lib/audit/non-audited.ts, apps/api/src/pages/api/vpn/index.ts, apps/vpn-node/image/setup.sh ve apps/vpn-node/README.md kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber hizmeti o tarihteki hâliyle anlatır. Hukuki tavsiye değildir ve gizlilik politikasının yerini tutmaz.",
  "related": [
    "hc-vpn-overview",
    "hc-vpn-fair-use",
    "hc-sessions"
  ],
  "keywords": [
    "VPN günlük kayıtları",
    "kayıt tutmayan VPN",
    "VPN gizliliği",
    "VPN hangi verileri tutar",
    "DNS"
  ],
  "sourceRevision": 1,
  "sourceHash": "fc58820727c9686a9ab7fbd9e4c804dc69d432c40a57155896c94f3e7a098746"
}
---
dosya VPN’i, hizmeti çalıştırıp sınırlarını uygularken olabildiğince az veri tutacak şekilde geliştirdik. Bu rehber bunun uygulamada ne anlama geldiğini tek tek anlatır.

## Asla kaydetmediklerimiz

- **Kullandığınız web siteleri ve hizmetler.** Sunucular hedefleri günlüğe kaydetmez ve bunlarla ilgili hiçbir şey sistemlerimize gönderilmez.
- **Trafiğinizin içeriği.**
- **Hangi adresten bağlandığınız.** VPN sunucuları kullanımı bize yalnızca cihaz anahtarına göre bildirir. Sistemlerimiz istemci adresi içeren bir bildirimi reddeder.
- **Özel anahtarınız.** Cihazınızda, WireGuard profillerinde ise tarayıcınızda üretilir ve oradan hiç çıkmaz.

## Tuttuklarımız

| Ne | Neden | Ayrıntı |
| --- | --- | --- |
| Aylık kullanılan veri | Adil kullanım kotasını uygulamak için | Her ay için hesap başına tek bir toplam, yükleme artı indirme. Siteye, uygulamaya veya konuma göre döküm yoktur. |
| VPN cihazlarınız | Sunucuların onları tanıyabilmesi için | Verdiğiniz ad ve tür, açık anahtar, ne zaman eklendiği ve ne zaman kaldırıldığı. |
| Her cihazın son bağlantı zamanı | Cihaz listenizde göstermek için | Cihaz başına, bağlıyken güncellenen tek bir zaman damgası. |
| Sunucuyu kimin başlattığı | Bir hesabın başlatabileceği sunucu sayısını sınırlamak için | **Connect** düğmesine bastığınızda boştaki bir konum başlarsa hesabınızın o konumu başlattığını ve zamanını kaydederiz. Zaten çalışan bir konuma katılmak böyle bir kayıt bırakmaz. |

Bağlantılarınızın geçmişini tutmayız. Yukarıdaki iki kayıt (cihaz başına son bağlantı zamanı ve sunucu başlatmaları) dışında oturum, saat veya süre listesi yoktur.

## Adımlar: hesabınız için tuttuklarımızı görün

1. Web uygulamasında oturum açıp kenar çubuğunda **VPN** bölümünü açın.
2. **Your devices** bölümüne bakın. Her satır, son bağlantı zamanıyla birlikte saklanan bir cihazdır.
3. **This month** kartına bakın. Bu rakam, bu ay için saklanan toplamdır.

## Beklenen sonuç

Hesabınıza bağlı olup kendiniz inceleyebileceğiniz VPN verileri bir cihaz listesi ve tek bir aylık toplamdır. Oradan kaldırdığınız bir cihaz 2 dakika içinde bağlanamaz olur.

## Siz bağlıyken VPN sunucusu neleri bilir

Çalışan bir sunucu, trafiği yönlendirebilmek için cihazınızın geçerli adresini ve açık anahtarını zorunlu olarak bellekte tutar. Sunucularımız, sistem günlükleri diskte değil yalnızca bellekte tutulacak şekilde kurulmuştur. Konumu boşta kalan bir sunucu silindiğinde o bellek de yok olur.

## DNS sorguları

Bağlıyken cihazınız DNS sorgularını tünel üzerinden bağımsız bir genel çözümleyici olan Quad9’a (9.9.9.9 ve 149.112.112.112) gönderir. Quad9 sorguların sizin adresinizden değil dosya.dev sunucusundan geldiğini görür. Bu sorguları biz yanıtlamayız ve günlüğe kaydetmeyiz.

## dosya.dev hesabınız ayrıdır

Bir VPN uygulamasında oturum açtığınızda dosya.dev’de sıradan bir oturum açmış olursunuz. Bu oturum da diğerleri gibi cihazı ve yaklaşık konumuyla hesabınızın oturum listesinde görünür. Bu kayıt VPN üzerinden yaptıklarınızla değil oturum açmayla ilgilidir. [Oturumlar rehberine](/account/sessions) bakın.

Plan veya VPN aboneliği ödemelerini ödeme sağlayıcımız, Apple veya Google yürütür ve bunlar satın alma olarak kaydedilir.

## Başkalarının yine de görebildikleri

- **İnternet sağlayıcınız** bir dosya VPN sunucusuna şifreli trafik gönderdiğinizi ve ne kadar gönderdiğinizi görür.
- **Web siteleri** dosya.dev sunucusunun adresini görür ve sizi hesaplar, çerezler veya tarayıcı parmak izi üzerinden yine de tanıyabilir.
- **Sunucularımızı barındıran şirket**, her VPN’de olduğu gibi sunucudan web sitelerine doğru çıkan trafiği görebilir.

VPN, güvenilmeyen ağlarda gizliliği artırır ve adresinizi sitelerden gizler. Sizi anonim yapmaz.

## İlgili rehberler

- [dosya VPN nasıl çalışır?](/vpn/how-it-works)
- [Aylık VPN veri kotanız](/vpn/monthly-data-allowance)
- [Etkin oturumları inceleyin](/account/sessions)
