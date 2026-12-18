---
{
  "articleId": "hc-quick-send",
  "locale": "tr",
  "revision": 1,
  "title": "Quick Send ile hesap olmadan dosya gönderin",
  "summary": "dosya.dev/send adresindeki Quick Send ile 1 GB’a kadar tek bir dosya yükleyin, altı saat çalışan bir bağlantıyı kopyalayın ve hesabınızdaki bir paylaşım bağlantısının ne zaman daha uygun olduğunu öğrenin.",
  "category": "sharing",
  "articleSlug": "quick-send",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde src/pages/send/index.astro, src/pages/send/[code].astro, src/components/send/{SendWidget,SendLimitsTable}.astro, src/lib/send/{limits,faq}.ts, apps/api/src/lib/send/{limits,ids}.ts, apps/api/src/pages/api/send/init.ts, apps/api/src/pages/api/send/[code]/{complete,download,meta}.ts ve apps/api/migrations/0563_quick_send.sql kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Yüklemeler, bot denetimi ve günlük sınır canlı ortamda denenmedi.",
  "related": [
    "hc-quick-send-link",
    "hc-create-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-lan-transfer"
  ],
  "keywords": [
    "quick send",
    "hesap olmadan dosya gönderme",
    "büyük dosyayı ücretsiz gönderme",
    "anonim dosya yükleme",
    "geçici dosya bağlantısı",
    "dosya.dev/send",
    "üye olmadan dosya bağlantısı gönderme"
  ],
  "sourceRevision": 1,
  "sourceHash": "f02faf3215025afe047171a3d0470acbaaaa7f2d17be39aa241ecda3a14e07d2"
}
---
Quick Send, dosya.dev’de tek bir dosyayı indirme bağlantısına dönüştüren bir sayfadır. İki tarafta da hesap veya e-posta adresi gerekmez. Bağlantı, yükleme bittikten sonra altı saat geçerlidir. Ardından dosyayı sileriz. Hızlı bir inceleme için gönderilen bir video veya bir arkadaşa verilen bir kurulum dosyası gibi tek seferlik teslimler için uygundur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-help-workflow-2026-12-18.webp" alt="Dört panel: dosya.dev/send adresinde dosya seçme, yükleme yüzdesi, Copy link düğmesiyle hazır bağlantı ve bağlantının çalışmayı durduracağı saat." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tek dosya, tek bağlantı, altı saat. Kendi kopyanızı saklayın, çünkü süresi dolan bir dosya geri getirilemez. <a class="workflow-map-full" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Sınırlar

- **Dosya boyutu:** bağlantı başına tek dosya, en fazla 1 GB. Bir klasör veya birkaç dosya göndermek için önce onları zip olarak sıkıştırıp zip dosyasını gönderin.
- **Bağlantı süresi:** yüklemenin bittiği andan itibaren altı saat. Süre değiştirilemez.
- **Yüklemeler:** internet bağlantısı başına günde beş dosya. Ofis ağı veya bir VPN çıkışı gibi ortak kullanılan bir internet bağlantısı bu sayıyı paylaşır.
- **İndirmeler:** bağlantı geçerli olduğu sürece alıcı istediği kadar indirebilir.

Quick Send, dosya.dev’de oturum açmış olsanız da olmasanız da aynı şekilde çalışır. Dosya hiçbir çalışma alanına girmez ve depolama alanınızı kullanmaz.

## Adımlar

1. Bilgisayarda veya telefonda herhangi bir tarayıcıda [dosya.dev/send](https://dosya.dev/send/) adresini açın.
2. **Choose a file** seçin veya dosyayı kutuya bırakın.
3. **One moment…** gösterilirken bekleyin. Burada kısa bir bot denetimi çalışır, genellikle bulmaca çıkmaz.
4. **Sending your file…** altındaki yüzdeyi izleyin ve yükleme bitene kadar sekmeyi açık tutun.
5. **Your link is ready** göründüğünde **Copy link** seçin ve bağlantıyı bir sohbete, e-postaya veya kısa mesaja yapıştırın.
6. Düğmenin altındaki, bağlantının ne zaman çalışmayı bırakacağını söyleyen satırı okuyun ve alıcıya bildirin.

Başka bir şey göndermek için **Send another file** seçin.

## Yükleme durursa

Sayfa sorunun ne olduğunu söyler. **That file is too big**, dosyanın 1 GB’ı aştığı anlamına gelir. **You have sent 5 files today** yeniden gönderebileceğiniz saati gösterir. **We could not check you are a person** sayfayı yeniden yükleyip tekrar denemenizi ister. **The upload stopped** genellikle kopan bir internet bağlantısına işaret eder: **Try again** seçin. Yükleme sırasında sekmeyi kapatırsanız yükleme sürdürülemez, baştan başlayın.

## Hesabınızdaki paylaşım bağlantısı ne zaman daha uygun

Quick Send’in bilerek tek bir ayarı vardır. Parola, kendi belirlediğiniz bir sona erme tarihi, indirme sınırı, dosyayı kimin açtığının kaydı veya 1 GB’tan büyük bir dosya gerekiyorsa dosyayı dosya.dev çalışma alanınıza yükleyin ve orada bir paylaşım bağlantısı oluşturun. Ücretsiz hesapta 5 GB depolama alanı bulunur. [Güvenli dosya paylaşım bağlantısı oluşturun](/sharing/create-link) rehberine bakın.

## Beklenen sonuç

dosya.dev/send/ ve ardından 12 karakterlik bir koddan oluşan bir bağlantınız olur. Bağlantıyı açınca dosya adı, boyutu, kalan süre ve bir **Download** düğmesi görünür. Altı saat sonra aynı bağlantıda **This link no longer works** yazar.

## İlgili rehberler

- [Quick Send bağlantısını açın veya çalışmayan bağlantıyı düzeltin](/sharing/quick-send-link)
- [Güvenli dosya paylaşım bağlantısı oluşturun](/sharing/create-link)
- [Bağlantı süresini ayarlayıp gerçek son tarihi kontrol edin](/sharing/link-expiry)
- [Dosya paylaşım bağlantısını parolayla koruyun](/sharing/password-link)
- [Aynı ağdaki cihazlar arasında dosya gönderin](/sharing/lan-transfer)
