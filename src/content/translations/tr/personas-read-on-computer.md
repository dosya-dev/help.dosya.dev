---
{
  "articleId": "hc-personas-read-on-computer",
  "locale": "tr",
  "revision": 2,
  "title": "Personas için fotoğrafları bilgisayarda okuyun",
  "summary": "Personas için masaüstü uygulaması ile tarayıcıyı karşılaştırın, okumayı sürdürün, bir cihazı duraklatın ve okunan fotoğrafların cihazlarınız arasında nasıl paylaşıldığını görün.",
  "category": "files",
  "articleSlug": "personas-read-on-computer",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/web/src/pages/personas/index.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/lib/personas-device/engine-host.ts, apps/web/src/lib/personas-device/reader.ts, apps/web/src/lib/personas-device/reader-pool.ts, apps/desktop/src/renderer/pages/PersonasPage.tsx, apps/desktop/src/renderer/components/settings/PersonasSection.tsx, apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/renderer/lib/personas-device/engine-host.ts, packages/personas-engine/src/engine.ts, apps/web/src/i18n/messages/en.json ve apps/mobile/src/i18n/messages/en.json kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Okuma hızı, masaüstü penceresi küçültülmüş veya sistem tepsisine kapatılmışken davranış ve okunan fotoğrafların gerçek cihazlar arasında paylaşılması sınanmadı.",
  "related": [
    "hc-personas",
    "hc-personas-read-on-phone",
    "hc-personas-not-reading",
    "hc-desktop-install"
  ],
  "keywords": [
    "Personas masaüstü uygulaması",
    "Personas tarayıcı",
    "Personas okuma hızı",
    "Personas’ı duraklatma",
    "Personas birden çok cihaz",
    "bilgisayarda fotoğraf okuma"
  ],
  "sourceRevision": 2,
  "sourceHash": "623a150785fbc2ce24b9a24eb91faa63a32639997d811731fd059dd101a980d7"
}
---
Personas, fotoğraflarınızı dosya.dev masaüstü uygulamasında veya app.dosya.dev adresindeki tarayıcıda okuyabilir. İkisi de önünüzdeki bilgisayarda okur. Aralarındaki fark, hızları ve ne zaman durduklarıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" alt="Dört panel: bilgisayarda Personas’ı açma, okumayı başlatma, uygulamayı veya sekmeyi açık tutma ve ilerlemeyi kontrol etme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Masaüstü uygulaması açık olduğu sürece okumaya devam eder. Tarayıcı ise yalnızca dosya.dev sekmesi görünürken okur. <a class="workflow-map-full" href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Fotoğrafların nerede okunacağını seçin

**Masaüstü uygulaması.** En hızlı okuma burada yapılır. Boşta işlemci çekirdeği olan bir bilgisayarda uygulama birkaç fotoğrafı aynı anda işler. Penceresi görünmese bile uygulama açık olduğu sürece okumaya devam eder. Telefon uygulaması da ilk ekranında aynı şeyi söyler: **Masaüstü uygulamasında okuma daha hızlı.**

**Tarayıcı.** Okuma yalnızca dosya.dev sekmesi görünürken çalışır. Başka sekmeye geçer veya pencereyi küçültürseniz durur, geri döndüğünüzde yeniden başlar. Telefon veya tablet tarayıcısında bellekten tasarruf etmek için fotoğraflar tek tek okunur.

**Telefon uygulaması.** Telefonunuz da okuyabilir, arka planda bile. [Personas için fotoğrafları telefonunuzda okuyun](/files/personas-read-on-phone) rehberine bakın.

Bunlardan yalnızca birini seçmek zorunda değilsiniz. Cihazlarınızdan birinin okuduğu fotoğraflar şifreli kişi dizininize kaydedilir ve diğer cihazlarınız onları atlar.

## Adımlar: masaüstü uygulamasında okuyun

1. Uygulamayı kurup oturum açın. [Masaüstü uygulamasını kurup oturum açın](/desktop/install-and-sign-in) rehberine bakın.
2. Çalışma alanını seçip kenar çubuğunda Dosyalar altındaki **Personas** bölümünü açın. Bu bölüm yoksa uygulamayı güncelleyin.
3. **Bu cihazda okumayı başlat** düğmesine basın. İstenirse Vault’u kurun veya kilidini açın.
4. Uygulamayı açık bırakın. İlerleme kartı bu cihazda okunan fotoğrafları sayar.

## Adımlar: tarayıcıda okuyun

1. Güncel bir tarayıcıda app.dosya.dev adresini açıp çalışma alanını seçin.
2. Kenar çubuğunda Dosyalar altındaki **Personas** bölümünü açıp **Bu cihazda okumayı başlat** düğmesine basın.
3. Okuma sürerken dosya.dev sekmesini önde tutun. İlk kullanımda tarayıcı, yüzleri okumak için gereken yaklaşık 35 MB dosyayı indirir.

Kartta **Bu tarayıcı fotoğrafları okuyamıyor. Diğer cihazlarınız okuyabilir.** yazıyorsa bu tarayıcıda okuyucunun ihtiyaç duyduğu bir özellik eksik. Tarayıcıyı güncelleyin, başka tarayıcı deneyin veya masaüstü uygulamasında okuyun.

## Bir cihazı duraklatın

- İlerleme kartında **Duraklat** düğmesine basın. Sürdürmek için **Devam et** düğmesine basın.
- Ya da **Personas ayarları** bölümünü açıp **Bu cihazda okuma** ayarını kapatın veya açın.

Duraklatma yalnızca duraklattığınız bilgisayarı etkiler. Telefonunuz ve diğer bilgisayarlarınız kendi ayarlarıyla devam eder.

## Beklenen sonuç

Masaüstü uygulaması açıkken veya tarayıcı sekmesi görünürken ilerleme kartındaki sayı artar. Önce en yeni fotoğraflar okunur. Bir kişinin yüzü en az 3 fotoğrafta bulununca o kişi oturum açtığınız her cihazda görünür.

## İlgili rehberler

- [Personas ile kişileri bulun ve adlandırın](/files/personas)
- [Personas için fotoğrafları telefonunuzda okuyun](/files/personas-read-on-phone)
- [Fotoğraflar okunmadığında Personas’ı düzeltin](/files/personas-not-reading)
- [Masaüstü uygulamasını kurup oturum açın](/desktop/install-and-sign-in)