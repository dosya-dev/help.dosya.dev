---
{
  "articleId": "hc-named-recipients",
  "locale": "tr",
  "revision": 1,
  "title": "Belirli e-posta alıcılarıyla paylaşın",
  "summary": "Belirli adreslere özel bağlantı gönderin, tek kullanımlık kod denetimini sınayın ve URL başkasına iletildiğinde ne olduğunu öğrenin.",
  "category": "sharing",
  "articleSlug": "named-recipients",
  "status": "published",
  "lastReviewed": "2026-10-12",
  "verification": "2026-10-12 tarihinde güncel İngilizce By email iletişim kutusu, herkese açık alıcı kodu denetimi, Shared ve analiz görünümleri, web/API kaynakları ve alıcı odaklı testler doğrulandı. Ekran görüntülerinde yalıtılmış yerel denemeler ve kurmaca adresler kullanıldı. İnceleme; küçük harfe çevrilip yinelenenleri çıkarılmış en fazla 50 adres için tek kısıtlı bağlantıyı, genel kod isteme yanıtlarını, kodun 15 dakikalık ömrünü, oluşturulan kod başına beş yanlış denemeyi, IP zaman aralığı başına on istek denemesini, alıcı erişim izni çerezlerini, isteğe bağlı bağımsız parola kontrollerini ve başkasına iletilen bağlantı davranışını doğruladı. Üretimden e-posta gönderilmedi.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-link-expiry",
    "hc-link-activity"
  ],
  "keywords": [
    "özel paylaşım bağlantısı",
    "belirli alıcılar",
    "e-postayla paylaşma",
    "tek kullanımlık kod",
    "e-posta doğrulama",
    "başkasına iletilen bağlantı",
    "alıcı kısıtlaması"
  ],
  "sourceRevision": 1,
  "sourceHash": "4781740d7ee364206259c2825880c64f3cf8d6633dea9a6b155ddf10b185bb58"
}
---
**Paylaş → E-postayla** yolunu kullanın ve **Yalnızca bu kişiler açabilir** seçili kalsın. dosya.dev, listedeki adreslere tek kısıtlı bağlantı oluşturur. Dosya sunulmadan önce her alıcı, davet edilen adresini girip altı haneli kodu doğrulamalıdır.

Olağan herkese açık URL’yi e-postayla göndermek bu kısıtlamayı oluşturmaz. Bağlantıyı herkese açıktan belirli alıcı erişimine geçiren ayar, bu onay kutusudur.

## Başlamadan önce

- Dosya yüklemesini tamamlayıp paylaşım bağlantısı oluşturabildiğinizi doğrulayın.
- Alıcı adreslerini tam olarak toplayın. Kısıtlı bağlantı en fazla 50 farklı adres içerebilir.
- Denerken kurmaca veya geçici adres kullanın. Son URL’yi veya alıcı listesini yayımlamayın.
- İkinci ve bağımsız denetim olarak parola ekleyip eklemeyeceğinize karar verin. Hem alıcı kısıtlaması hem parola koruması olan bağlantı iki kontrolü de gerektirir.

## Adımlar: özel bağlantı gönderin

1. Dosyanın **Paylaş** işlemini açın.
2. **E-postayla** seçin.
3. Adres girip eklemek için **Enter**, virgül veya Boşluk tuşuna basın. Virgül, noktalı virgül, boşluk veya yeni satırla ayrılmış birkaç adresi yapıştırabilirsiniz.
4. Her adres etiketini kontrol edin. Küçük harfe dönüştürüldükten sonra yinelenen adresler yok sayılır.
5. **Yalnızca bu kişiler açabilir** seçili kalsın. Altındaki açıklama, alıcıların tek kullanımlık kod kullandığını ve yalnızca bağlantıyı iletmenin başkasına erişim vermediğini doğrular.
6. **Bağlantı süresi** ve gereken Gelişmiş ayarlar seçeneklerini belirleyin. Alıcıya açıklama yapmak istiyorsanız isteğe bağlı mesaj ekleyin.
7. **Gönder** seçin. Özellikle bazı e-postaların gönderilemediği belirtiliyorsa tamamlanma mesajını okuyun.

<figure class="help-screenshot">
  <a href="/screenshots/share-named-recipients-2026-10-12.webp"><img src="/screenshots/share-named-recipients-2026-10-12.webp" alt="dosya.dev Paylaş iletişim kutusunda E-postayla sekmesi, iki kurmaca alıcı adresi ve seçili Yalnızca bu kişiler açabilir ayarı." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Alıcı etiketleri, kimin doğrulama yapabileceğini belirler. URL’nin iletilmesi erişim vermemeliyse kısıtlama seçili kalsın. <a href="/screenshots/share-named-recipients-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

Kısıtlamayı kaldırırsanız dosya.dev listedeki kişilere yine e-posta gönderir ama bağlantı herkese açık olur. URL’yi doğrudan alan veya başkasından iletilen URL’ye ulaşan herkes, diğer ayarlarına tabi olarak bağlantıyı açabilir.

## Alıcı doğrulaması

1. Alıcı e-postadaki URL’yi açar. Sayfada, dosya gösterilmeden **This file was shared privately** yazısı görünür.
2. Davet edilen adresin aynısını girip **Kod gönder** seçer.
3. Sayfa her zaman aynı genel yanıtı verir. Böylece URL’yi elinde tutan biri, hangi adreslerin davet edildiğini sınayamaz.
4. Alıcı, altı haneli kod için o gelen kutusunu kontrol eder, aynı sayfaya dönüp kodu 15 dakika içinde girer.
5. **Doğrula** seçer. Geçerli kod, o tarayıcıya alıcı erişim izni verir ve sayfa paylaşımı yeniden yükler.
6. Bağlantıda parola da varsa e-posta doğrulamasından sonra parola denetimi görünür.

<figure class="help-screenshot">
  <a href="/screenshots/share-recipient-code-2026-10-12.webp"><img src="/screenshots/share-recipient-code-2026-10-12.webp" alt="dosya.dev özel paylaşım sayfasında e-posta kontrolü adımı, altı haneli kod alanı ve Doğrula düğmesi." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Onay mesajı, adresin davet edilmiş olmasını bilerek “eğer” koşuluyla belirtir. Kodun 15 dakikalık süresi dolmadan aynı tarayıcıda girin. <a href="/screenshots/share-recipient-code-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Alıcı sınırları ve iletilen bağlantılar

Başkasına iletilen URL, aynı özel erişim denetimini açar. Listede olmayan kişi kod isteyebilir. Ancak sayfa, kişinin adresinin listede olup olmadığını açıklamaz ve davet edilmeyen gelen kutusuna kullanılabilir kod gönderilmez. Yalnızca URL’yi bilmek yeterli değildir.

Davet edilen alıcı, meşru erişimden sonra içeriği paylaşmayı yine seçebilir. Örneğin indirmeye izin verildiğinde dosyayı indirebilir veya ekranda görüneni kaydedebilir. Alıcı kısıtlaması, dosya.dev bağlantısına girişi denetler. Dijital hak yönetimi sağlamaz.

## Beklenen sonuç

Davet edilen adres doğrulamayı tamamlayıp öğeyi açabilir. Listede olmayan adres ve yalnızca iletilen URL’yi alan kişi, alıcı denetimini geçemez. **Paylaşıldı**, bağlantının kısıtlı olduğunu belirtir. Analiz sayfası, tek tek erişim kaydı olaylarını belirli bir alıcıya bağlamadan davet edilen ve doğrulanan adresleri gösterir.

## Sorun giderme

**Alıcıya kod gelmedi.** Davet edilen adresin tam eşleştiğini doğrulayın, istenmeyen posta ve e-posta filtrelerini kontrol edin, yeniden denemeden biraz bekleyin. Sayfanın genel yanıtı davet edilen ve edilmeyen adreslerde aynı görünür. Mesajı teslim kanıtı saymak yerine gönderenin alıcı listesini yeniden kontrol edin.

**Kodun süresi doldu.** Yeni kod isteyin. Her kod 15 dakika geçerlidir ve o alıcının önceki kullanılmamış kodunun yerini alır.

**Kod sürekli reddediliyor.** Altı haneyi de kontrol edin ve en yeni mesajı kullanın. Beş yanlış denemeden sonra kod kullanılamaz. Devam etmek yerine yeni kod isteyin. İstek ve doğrulama uç noktaları IP tabanlı sınırlama da uygular.

**İletilen bağlantı başkasına açıldı.** E-posta gönderilirken **Yalnızca bu kişiler açabilir** seçiminin kaldırılıp kaldırılmadığını veya tarayıcının davet edilen bir adres için erişim izni tutup tutmadığını kontrol edin. İlk ziyaret davranışını sınamak için yeni gizli pencere açın.

**Davet edilen kişi e-postayı doğruluyor ama ardından parola isteniyor.** Gönderen hem alıcı kısıtlamasını hem parola korumasını açmıştır. Alıcı, ayrıca iletilen parolaya da ihtiyaç duyar.

## Sık sorulan sorular

### Özel bağlantı başkasına iletilirse ne olur?

Yeni kişinin yine davet edilen e-posta adresini doğrulaması gerekir. Yalnızca URL erişim sağlamaz.

### Alıcıya neden doğrulama kodu gelmiyor?

Adres alıcı listesiyle tam eşleşmeyebilir, mesaj filtrelenmiş veya gönderilememiş olabilir. Listeyi gönderenin bağlantı ayrıntılarından doğrulayın. Gelen kutusunu kontrol edip yeni kod isteyin.

### E-postayla göndermek bağlantıyı her zaman özel yapar mı?

Hayır. **Yalnızca bu kişiler açabilir** seçili değilse gönderilen bağlantı herkese açık olur.

## İlgili rehberler

- [Paylaşım bağlantısı oluşturun](/sharing/create-link)
- [Paylaşım bağlantısına parola ekleyin](/sharing/password-link)
- [Bağlantı süresini ayarlayıp gerçek bitişi kontrol edin](/sharing/link-expiry)
- [Bağlantı erişim ve indirme etkinliğini okuyun](/sharing/link-activity)
