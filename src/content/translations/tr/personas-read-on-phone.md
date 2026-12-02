---
{
  "articleId": "hc-personas-read-on-phone",
  "locale": "tr",
  "revision": 2,
  "title": "Personas için fotoğrafları telefonunuzda okuyun",
  "summary": "dosya.dev uygulamasının Personas için fotoğrafları ne zaman okuyacağını seçin, iPhone veya Android’de arka planda okumayı sürdürün, ilerlemeyi ve bekleme nedenlerini görün.",
  "category": "files",
  "articleSlug": "personas-read-on-phone",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/mobile/app/personas/index.tsx, apps/mobile/src/personas/PersonasSettings.tsx, apps/mobile/src/personas/ProgressCard.tsx, apps/mobile/src/personas/FirstRun.tsx, apps/mobile/src/personas/device/gate.ts, apps/mobile/src/personas/device/settings.ts, apps/mobile/src/personas/device/background.ts, apps/mobile/src/personas/device/background-strings.ts, apps/mobile/src/personas/device/models.ts, apps/mobile/src/personas/device/engine-host.ts, apps/mobile/modules/dosya-personas-background/index.ts, apps/mobile/src/files/menu/MenuSections.tsx ve apps/mobile/src/i18n/messages/en.json kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Gerçek bir iPhone veya Android telefonda arka planda okuma, iOS 26’da okumaya devam etme, Android bildirimi, pil kullanımı ve bu ayarları içeren mağaza sürümü sınanmadı.",
  "related": [
    "hc-personas",
    "hc-personas-not-reading",
    "hc-personas-read-on-computer",
    "hc-mobile-vault-unlock"
  ],
  "keywords": [
    "Personas telefon",
    "Personas arka planda okuma",
    "Personas ne zaman okur",
    "şarjdayken fotoğraf okuma",
    "Personas pil",
    "Personas mobil veri"
  ],
  "sourceRevision": 2,
  "sourceHash": "89394a052a80ddfddc57d36db499cb0e5bed4b7a0c7c310af8c9ca226fadce59"
}
---
Telefonda Personas için fotoğraflarınızı dosya.dev uygulamasının kendisi okur. Bunu ne zaman yapabileceğine siz karar verirsiniz: yalnızca uygulama ekrandayken, telefon şarj olurken veya her zaman. Uygulama ayrıca Wi-Fi bağlantısını, pili ve telefonun sıcaklığını denetler. Böylece okuma veri paketinizi tüketmez ve pilinizi bitirmez.

Bu ayarlar yalnızca bu telefona aittir. Bilgisayarınız ve diğer telefonlarınız kendi seçimlerini korur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-read-on-phone-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" alt="Dört panel: telefonda Personas’ı açma, ayarlarını açma, ne zaman okuyacağını seçme ve mobil veri hakkında karar verme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Varsayılan seçenek <strong>Şarjdayken</strong>. Wi-Fi dışında da okumak için <strong>Mobil veri kullan</strong> seçeneğini açın. <a class="workflow-map-full" href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- dosya.dev uygulamasında oturum açıp fotoğraflarının gruplanmasını istediğiniz çalışma alanını seçin.
- O çalışma alanında Personas’ı kendiniz için açın. İlk adımlar [Personas ile kişileri bulun ve adlandırın](/files/personas) rehberinde.
- Vault parolanızı veya kurtarma kodunuzu hazır tutun. Personas kişilerinizi korumak için bunu kullanır. [Mobilde Vault kilidini açın](/files/mobile-vault-unlock) rehberine bakın.
- Personas’ı uygulama öndeyken ve bağlantı varken bir kez açın. İlk kullanımda uygulama yüzleri okumak için gereken yaklaşık 40 MB dosyayı indirir. Bunu yalnızca uygulama açıkken yapar.

## Adımlar: Personas’ı ve ayarlarını açın

1. **Dosyalar** sekmesinde yan menüyü açıp **Personas** seçeneğine dokunun.
2. **Fotoğraflarınızdaki kişileri bulun** görürseniz **Bu cihazda okumayı başlat** seçeneğine dokunun. Uygulama isterse Vault’u kurun veya kilidini açın.
3. Üst köşedeki dişli simgesine dokunun. Ekran okuyucular bu simgeyi **Personas ayarları** olarak okur.

## Adımlar: telefonunuzun ne zaman okuyacağını seçin

1. **Personas ayarları** içinde **Personas ne zaman okur** bölümünü bulun.
2. Telefonun fotoğrafları ne zaman okuyabileceğini seçin:
   - **Yalnızca dosya açıkken**: okuma yalnızca uygulama ekrandayken yapılır. Telefonun yine şarjda olması gerekir.
   - **Şarjdayken**: varsayılan seçenek. Telefon şarj olduğu sürece okuma uygulama açıkken veya arka planda yapılır.
   - **Her zaman**: okuma pildeyken de yapılır. Pil %20’nin altındayken ve telefon şarja takılı değilken ya da Düşük Güç Modu açıkken bekler.
3. **Mobil veri kullan** hakkında karar verin. Başta kapalıdır, yani fotoğraflar yalnızca Wi-Fi’de okunur. Mobil bağlantı üzerinden okumaya izin vermek için açın.

Hangi seçeneği seçerseniz seçin, telefon ısındığında okuma bekler. dosya.dev müzik veya başka bir ses çalarken arka planda okuma da bekler.

## iPhone: arka planda okuma

**Şarjdayken** veya **Her zaman** seçiliyken dosya.dev’in arka planda ne zaman çalışacağına iPhone karar verir. Bu çoğunlukla gece, telefon şarj olurken olur; bu yüzden ilerleme topluca gelebilir.

- Seçeneklerin altında **Background App Refresh is off for dosya** görünürse **Ayarları aç** seçeneğine dokunun ve dosya.dev için Arka Planda Uygulama Yenileme’yi açın.
- iOS 26 veya sonrasında **Her zaman** seçiliyken Personas ekranındaki ilerleme kartı **Arka planda okumaya devam et** seçeneğini sunar. Uygulamadan çıkmadan önce buna dokunun. iPhone, okuma sürerken sayıyla birlikte **Personas için fotoğraflar okunuyor** gösterir.
- dosya.dev’i uygulama değiştiricide kaydırarak kapatmayın. iPhone bundan sonra uygulamaya arka plan süresi vermeyi bırakabilir.

## Android: arka planda okuma

- **Şarjdayken** veya **Her zaman** seçeneğini ilk kez seçtiğinizde dosya.dev bir kez bildirim gönderme izni ister. İzin verin. Android, arka planda okumayı sürdüren uygulamaların görünür bir bildirim göstermesini şart koşar.
- Okuma sürerken bir bildirimde sayıyla birlikte **Personas için fotoğraflar okunuyor** yazar. Bildirimdeki **Duraklat** düğmesi bu telefonda Personas’ı duraklatır.
- **Personas için fotoğraf okumaya devam etmek üzere dokunun** görürseniz dokunun. Uygulama açılır ve devam eder.
- Seçeneklerin altında **Notifications are off for dosya** veya pil uyarısı görünürse **Ayarları aç** seçeneğine dokunun ve dosya.dev’in arka planda çalışmasına izin verin. Telefon üreticileri bu ayarları farklı adlandırır.

Aynı tür pil sınırları yedeklemeyi de engelleyebilir. [Yedeklemeyi duraklatan pil kısıtlamalarını inceleyin](/files/mobile-backup-battery-restrictions) rehberi bunları anlatır.

## İlerlemeyi kontrol edin

- Personas ekranının üstündeki kartta **Read … of … photos on this device**, bir ilerleme çubuğu ve **Duraklat** veya **Devam et** görünür.
- Çubuğun altındaki **Şarjdayken arka planda okumaya devam eder** veya **Arka planda okumaya devam eder** yazısı, arka planda okumanın kurulduğunu gösterir.
- Sayı durursa kart neyi beklediğini söyler, örneğin **Wi-Fi bekleniyor** veya **Şarj cihazı bekleniyor**.
- **Personas ayarları** içindeki **Last background read** satırı, telefonun arka planda en son ne zaman okuduğunu ve kaç fotoğrafı bitirdiğini gösterir.
- Tüm fotoğraflar okununca kart kaybolur.

Önce en yeni fotoğraflar okunur. Bir kişi, yüzü en az 3 fotoğrafta bulununca görünür.

## Beklenen sonuç

Telefonunuz fotoğrafları seçtiğiniz koşullarda okur, Personas kartındaki sayı zamanla artar ve Personas sayfasında yeni kişiler görünür. Bu telefonun okuduğu fotoğraflar şifreli kişi dizininize eklenir, böylece diğer cihazlarınız aynı kişileri görür.

## İlgili rehberler

- [Personas ile kişileri bulun ve adlandırın](/files/personas)
- [Fotoğraflar okunmadığında Personas’ı düzeltin](/files/personas-not-reading)
- [Personas için fotoğrafları bilgisayarda okuyun](/files/personas-read-on-computer)
- [Mobilde Vault kilidini açın](/files/mobile-vault-unlock)
- [Yedeklemeyi duraklatan pil kısıtlamalarını inceleyin](/files/mobile-backup-battery-restrictions)