---
{
  "articleId": "hc-request-recipients",
  "locale": "tr",
  "revision": 1,
  "title": "Yükleyenleri dosya isteğine davet edip gönderimleri izleyin",
  "summary": "Alıcıya özel yükleme daveti gönderin. Bekliyor ve Yüklendi durumunu, güvenli yeniden gönderimi, iletme, kaldırma ve teslim sınırlarını anlayın.",
  "category": "sharing",
  "articleSlug": "request-recipients",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/file-requests.tsx, apps/web/src/pages/file-request-detail.tsx, src/pages/upload-request/[token].astro, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/[id]/recipients.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/uploads.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/lib/repo/repo-d1/requests.ts ve odaklı kaynak/kapı testleri yerel kaynakta incelendi. İlk 100 adres dilimi, sonradan tek tek ekleme ve ayrı toplam sınır olmaması, küçük harfli tekrarlar, teslim zamanının sınırları, kutu doğrulamadan alıcı belirteciyle ilişkilendirme, ilk tamamlama, iletme ve kaldırma doğrulandı. Mevcut alıcı görüntüleri doğrudur.",
  "related": [
    "hc-file-request",
    "hc-request-password",
    "hc-request-uploader-confirm-invite",
    "hc-request-upload",
    "hc-request-manage"
  ],
  "keywords": [
    "dosya isteği alıcıları",
    "müşteri yükleyen daveti",
    "dosya gönderimi izleme",
    "bekleyen dosya isteği",
    "yükleme daveti yeniden gönderme",
    "alıcı yükleme durumu",
    "dosya toplama e-postası"
  ],
  "sourceRevision": 3,
  "sourceHash": "4c04358f55750354845212e44f6da83ae802c92285f35cf46caef8811b2eb474"
}
---
dosya.dev her yükleyene özel URL gönderecek ve ilk tam gönderimi adresle ilişkilendirecekse **E-postayla** seçin. Davetler teslim ve ilişkilendirme sinyali sağlar. İsteği yalnızca davetliye açmaz, alıcının e-posta kutusuna erişimini doğrulamaz.

URL tek başına yükleme denetimini açmaya yetmesin istiyorsanız istek parolası ekleyin.

## Adımlar: ilk alıcı listesini gönderin

1. **Dosya istekleri** açıp **Yeni istek** seçin.
2. **E-postayla** seçili kalsın.
3. **Her alıcıyı ekleyin.** Adresi girip Enter, virgül veya Boşluk tuşuna basın. Pencere boşluğu kırpar, küçük harfe çevirir, önceden girilmiş tekrarı yok sayar.
4. Alıcının tanıyacağı başlık/mesaj girin.
5. Süreyi, **Yükleme hedefi** ve **Her yükleyen için ayrı klasör oluştur** kullanılıp kullanılmayacağını seçin.
6. Gerekirse parola veya **Gelişmiş ayarlar** ekleyin.
7. **İstek gönder** seçin.
8. Yeni satırda **Alıcılar** açıp kayıtlı adresleri inceleyin.

Oluşturma geçerli adresleri sırayla ele alır, en fazla ilk 100 adresi kabul eder. API alıcı kaydını yalnızca e-posta aktarımı ayarlıysa yazar. Üretim teslimi kullanıcının kutusundan bağımsızdır. Davet kaydı veya gönderim zamanı, sağlayıcının kutuya koyduğunu kanıtlamaz.

Her alıcı aynı temel istek belirtecini ve URL içinde benzersiz alıcı değerini alır. E-posta göndereni ve isteği adlandırır, mesaj ve süreyi içerebilir.

## Oluşturduktan sonra kişi ekleyin

1. İstek satırında **Alıcılar** açın.
2. **E-posta adresi ekleyin…** altına tek adres girin.
3. **Ekle ve gönder** seçin.
4. Adresin **Bekliyor** göründüğünü doğrulayın.

Sonradan ekleme eylem başına tek adres alır. Uç nokta oluşturmadaki 100 adres dilimini veya ayrı toplam alıcı sınırını uygulamaz. Gerçek eklemeler için kullanın, toplu postalama için değil.

Adresler harf büyüklüğünden bağımsız karşılaştırılır. Mevcut adres **This email is already a recipient** döndürür. Harfi değiştirmek yerine satırı yeniden gönderin. Geçersiz girdi pencerede **Geçerli bir e-posta adresi girin.**, API üzerinden **Geçerli e-posta gerekli.** gösterir.

Alıcı eklemek o isteği yönetme ve alan yükleme izni gerektirir. Davet yükleme erişimi verir. **view_all_shares** rolü herkesin, **view_own_shares** yalnızca oluşturanın kendi isteğini yönetir. Klasörle sınırlı üye, hedefi kendi kapsamındaki istekle sınırlı kalır.

<figure class="help-screenshot">
  <a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Bir yüklendi, iki bekleyen adres, Ekle ve gönder, Tümünü yeniden gönder ve tekil Yeniden gönder ile Alıcılar penceresi." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Tek adres ekleyin veya bekleyen satırı yeniden gönderin. Alıcı durumu ve son kayıtlı gönderim zamanı ayrı alanlardır. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Daveti yeniden gönderin

Tek adres yanında **Yeniden gönder** veya **Yüklendi** zamanı olmayan tüm satırlar için **Tümünü yeniden gönder** seçin. Web hatırlatmaları sırayla gönderir.

E-posta yardımcısı tamamlanınca uç nokta gönderim zamanını günceller. Adres baskılansa veya sağlayıcı/ağ işlenen bir hata döndürse de yardımcı tamamlanır. Zaman, sağlayıcı kabulünü veya kutuya teslimi kanıtlamaz. Normal fırlatılan istisna **Failed to send email** verir, zaman değişmez. Alan geçiş hatası yeniden fırlatılır, denenebilir 503 yanıtı olur. **Tümünü yeniden gönder** kaç bekleyen satırı denediğini bildirir ama tekil hataları geçer. Özeti teslim kanıtı saymak yerine pencereyi yeniden açıp satırları kontrol edin.

Yeniden gönderim mevcut alıcı belirtecini kullanır. Yeni istek oluşturmaz, süreyi sıfırlamaz, parolayı değiştirmez veya kullanılmış yuvayı geri vermez.

## Bekliyor ve Yüklendi durumlarını anlayın

Geçerli alıcı URL açılınca sayfa kayıtlı adresle **Sending as** gösterir, isteğe bağlı e-posta girdisini gizler. Altı haneli kod gönderilmez veya istenmez. İlişkilendirme erişim bilgisi alıcı belirtecidir.

**Bekliyor** alıcı satırını işaretlemiş tam dosya yok demektir. Mesajın okunmadığını, teslim edilmediğini veya yok sayıldığını göstermez.

**Yüklendi**, o belirteçle ilk küçük dosya kaydedilince veya çok parçalı yükleme tamamlanınca zamanlanır. İlk tamamlanma zamanı kalır. Sonraki dosya başka alıcı durumu oluşturmaz.

Alıcı özetini yükleme tablosuyla karşılaştırmak için istek ayrıntısını açın. Bir adres birkaç dosya gönderebilir. Yükleyen alıcı ve alınan dosya sayısı farklı soruları yanıtlar.

<figure class="help-screenshot">
  <a href="/screenshots/request-recipient-status-2026-10-12.webp"><img src="/screenshots/request-recipient-status-2026-10-12.webp" alt="Alıcılar açık, bir adres yükledi, ikisi bekliyor ve yükleyeni belirtilen üç dosyayla istek ayrıntısı." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>En az bir aktarımı tamamlayanı alıcı durumundan bulun. Gerçekte geleni doğrulamak için dosya tablosunu inceleyin. <a href="/screenshots/request-recipient-status-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Kimlik ve iletmeyi anlayın

Alıcı daveti taşıyana erişim veren URL adresidir. Hesap oturumu veya kutu doğrulaması değildir. İletilmiş URL alan herkes:

- Davetli adresi **Sending as** altında görebilir.
- O adrese bağlı dosya gönderebilir.
- O belirtece bağlı eski dosyaları görebilir.
- İstek etkinken görünen gönderimleri geri çekebilir.

İsteğe bağlı **Your name** alanı serbest metindir. Kişi veya ekibi adlandırır, doğrulanmış kimlik değildir.

Yanlış iletme önemliyse parola kullanıp ayrı iletin. Parola ortak engel ekler, alıcı belirteci adres bağını korur. İkisi de cihazı hangi insanın tuttuğunu kanıtlamaz.

Kısıtlı paylaşım bağlantısı farklı denetim kullanır: altı haneli kod e-postalar, beş yanlış deneme tanır, 30 dakika doğrulanmış alıcı izni oluşturur. İstek daveti bu akışı kullanmaz.

## Alıcıyı kaldırın veya erişimi kapatın

**Alıcılar** içinden satır kaldırmak izleme kaydını siler. Şunları yapmaz:

- Temel istek belirtecini geçersiz kılmaz.
- Yükleme sayfasını kapatmaz.
- Alınmış dosyayı kaldırmaz.
- Teslim edilmiş e-postayı geri çağırmaz.
- Kopyalanan alıcı URL adresinin artık genel isteği açamayacağını garanti etmez.

Kaldırınca eski alıcı değeri artık adrese çözülmez. Temel istek genel kaldığı için URL anonim istek bağlantısı olarak açılabilir. Başka engel yoksa kaldırılan adrese bağlanmadan yükleyebilir.

Sonraki tüm erişimi hemen kesmek için isteği geçersiz kılın. Kalıcıdır ve kayıtlı alıcıya bildirilir. Tam dosyalar alan sahibinde kalır. Belirteci kapatmadan ortak sırrı değiştirmek için parola ekleyin veya değiştirin.

## Gönderim kaldırma ve saklama

Alıcı kaydını kaldırmak tam dosyaları hedefte ve istek dökümünde bırakır. Sahip bunları **Dosyalar** üzerinden yönetir. Sahibin normal silmesi dosyayı **Silindi** bölümüne taşır, istek sayısını azaltmaz.

Genel yükleyicinin kendi kaldırması farklıdır. Aynı alıcı belirteci veya ziyaretçi çerezi etkin sayfadan alınmış öğeyi geri çekerse dosya.dev dosyayı kalıcı temizler, istek sayısını azaltır, depolamayı boşaltır. Çöp kutusundan kurtarma yoktur.

## Sorun giderme

**Davet gelmedi.** Adresi ve istenmeyen posta klasörünü kontrol edin. Alıcı önceden dosya.dev davetlerinden çıktıysa eski mesajın abonelikten çıkma sayfasında **Undo, and start receiving them again** seçebilir. Sonra yeniden gönderin. Zaman ilerliyor ama mesaj gelmiyorsa durun. İstek başlığı, alıcı adresi, deneme zamanı ve saat dilimiyle [dosya.dev desteğine](https://dosya.dev/contact/) başvurun. URL veya parola eklemeyin. Temel bağlantıyı ancak alıcı bağının kaybı kabul edilebilirse elle paylaşın.

**Adres zaten alıcı.** Mevcut küçük harfli satırı bulup yeniden gönderin. dosya.dev harf büyüklüğü değişmiş kopya eklemez.

**Yükleme söylense de satır Bekliyor.** Yükleyenin tam o alıcı URL ile alındıya ulaştığını doğrulayın. Temel URL, kesilen aktarım veya başka alıcı URL beklenen adresi işaretlemez.

**Kaldırılan alıcı sayfayı açabiliyor.** Taşıyana erişim veren istekte normaldir. Parola ekleyin/değiştirin veya hemen kapatmak için tüm isteği geçersiz kılın.

**Davette yanlış gönderen veya istek var.** Yükleyene dosya seçmeden durup yerleşik kanaldan doğrulamasını söyleyin.

## Beklenen sonuç

Sahip kayıtlı her adresi, son gönderim zamanını ve ilk tam yükleme durumunu görür. Ayrıntı gerçek dosyaları ve ilgili yükleyen etiketini listeler. Davetli dosya.dev hesabı oluşturmadan gönderebilir.

## İlgili rehberler

- [Müşteri dosya isteği oluşturun](/sharing/file-request)
- [İsteği parolayla koruyun](/sharing/request-password)
- [Yüklemeden önce daveti doğrulayın](/sharing/request-uploader-confirm-invite)
- [İstek üzerinden yükleyin](/sharing/request-upload)
- [Dosya isteğini düzenleyin veya geçersiz kılın](/sharing/manage-file-request)