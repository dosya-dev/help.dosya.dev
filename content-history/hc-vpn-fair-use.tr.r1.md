---
{
  "articleId": "hc-vpn-fair-use",
  "locale": "tr",
  "revision": 1,
  "title": "Aylık VPN veri kotanız",
  "summary": "Bu ay ne kadar dosya VPN verisi kullandığınızı, 500 GB’lık adil kullanım kotasına nelerin sayıldığını ve kotaya ulaşırsanız ne olacağını öğrenin.",
  "category": "vpn",
  "articleSlug": "monthly-data-allowance",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/usage.ts, apps/api/src/lib/constants.ts, apps/api/migrations/0518_vpn.sql, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw ve apps/web/src/i18n/messages/en.json kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için sınıra bir test hesabında ulaşılmadı.",
  "related": [
    "hc-vpn-privacy",
    "hc-vpn-plans",
    "hc-vpn-connect"
  ],
  "keywords": [
    "VPN veri sınırı",
    "adil kullanım",
    "500 GB",
    "VPN kullanımı",
    "This month kartı"
  ],
  "sourceRevision": 1,
  "sourceHash": "376aa2ba7bd0725e6317de1666575bf726e7fb714d035ab9bc14604a5c2b12a8"
}
---
dosya VPN, adil kullanım kapsamında her takvim ayı için 500 GB trafik içerir. Çoğu kişi bunun küçük bir kısmını kullanır. Kotanın amacı, çok yoğun birkaç bağlantının paylaşılan sunucuları herkes için yavaşlatmasını önlemektir.

## Adımlar: kullanımınızı kontrol edin

- **Uygulamada:** ana ekranda bir **This month** kartı veya satırı görünür, örneğin **12.4 / 500 GB**.
- **Web’de:** web uygulamasında **VPN** bölümünü açın. **This month** kartı kullanılan miktarı ve sıfırlanma tarihini gösterir.

Sunucular toplamları belirli aralıklarla bildirdiği için rakam gerçek kullanımınızın birkaç dakika gerisinde kalabilir.

## Beklenen sonuç

Tüm hesap için tek bir rakam görürsünüz. Web’de kart, rakamın sıfıra döneceği tarihi de belirtir.

## Neler sayılır

- İki yön de sayılır: VPN üzerinden indirdikleriniz ve yükledikleriniz.
- Hesabınızdaki tüm cihazlar tek bir toplamda birleşir.
- Profilinizi kullanan bir yönlendiricinin arkasındaki cihazlar da sayılır.
- VPN kapalıyken geçen trafik sayılmaz.

Kabaca bir saatlik HD video yaklaşık 3 GB, bir saatlik 4K video yaklaşık 7 GB tutar. Web’de gezinme, e-posta ve mesajlaşma çok daha az veri harcar.

## Kullanım ne zaman sıfırlanır

Kullanım, UTC’ye göre her ayın 1’i başlarken sıfıra döner. Saat diliminize göre bu an, ayın son gününün akşamına veya 1’inin sabahına denk gelebilir.

Kullanılmayan veri sonraki aya devretmez.

## Kotaya ulaşırsanız

VPN ay sonuna kadar durur ve uygulama şunu gösterir:

> **You've used this month's fair-use allowance. The VPN is back on the 1st.**

O anda bağlı olan cihazın bağlantısı birkaç dakika içinde kesilir. Hesabınız, dosyalarınız, planınız ve cihazlarınız etkilenmez ve ek ücret alınmaz. VPN sıfırlamadan sonra kendiliğinden yeniden çalışır.

Bu ay için daha fazla VPN verisi satın almanın bir yolu yoktur. İşiniz düzenli olarak kotadan fazlasını gerektiriyorsa [destekle iletişime geçin](/troubleshooting/contact-support) ve ne için kullandığınızı bize anlatın.

## Kullanımınızı azaltın

- Oyun güncellemeleri gibi VPN gerektirmeyen büyük dosyaları indirirken bağlantıyı kesin.
- Yayın uygulamalarında video kalitesini düşürün.
- Bağlıyken arka planda yükleme yapan yedekleme veya senkronizasyon uygulamalarını kontrol edin.
- Artık tanımadığınız VPN cihazlarını kaldırın. [VPN cihazlarını ekleyin, inceleyin ve kaldırın](/vpn/manage-devices) rehberine bakın.

## Neleri saymayız

Her hesap için ayda tek bir toplam tutarız. Verinin hangi sitelere veya hizmetlere gittiğini kaydetmeyiz ve uygulamalara göre ayırmayız. Tuttuğumuz her şey [dosya VPN sizinle ilgili neleri kaydeder?](/vpn/what-we-record) rehberinde listelenir.

## İlgili rehberler

- [dosya VPN sizinle ilgili neleri kaydeder?](/vpn/what-we-record)
- [dosya VPN’i kimler kullanabilir ve nasıl alınır?](/vpn/plans-and-subscriptions)
- [dosya VPN’e bağlanın ve bağlantıyı kesin](/vpn/connect-and-disconnect)
