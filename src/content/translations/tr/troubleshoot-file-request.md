---
{
  "articleId": "hc-request-troubleshoot",
  "locale": "tr",
  "revision": 1,
  "title": "Reddedilen veya eksik dosya isteği yüklemesini düzeltin",
  "summary": "Tam dosya isteği hatasını nedeniyle eşleştirin. Kesilen aktarımı kurtarıp yeniden denemeden önce dosya.dev uygulamasının dosyayı alıp almadığını doğrulayın.",
  "category": "sharing",
  "articleSlug": "troubleshoot-file-request",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/lib/upload-request/access.ts, apps/api/src/lib/quota.ts ve odaklı birim testleriyle yerel kaynak incelemesi yapıldı. Tam ziyaretçi iletileri, 50 MiB çok parçalı seçim, 10 MiB parçalar, üç dosya/üç dosya içi parça işçisi, aynı sayfada 1. parçadan yeniden deneme ve kayıtlı parçanın tekrar yazmadan onaylanması, erişim kilidini yeniden açma, ayrı ve garanti edilmeyen oturumu kullanımdan kaldırma/kontenjan boşaltma sonuçları, sekmeler arası alındı kontrolü ve ziyaretçinin kalıcı geri çekmesi doğrulandı. Mevcut görüntüler incelendi ve doğru kaldığı görüldü.",
  "related": [
    "hc-request-upload",
    "hc-request-limits",
    "hc-request-password",
    "hc-request-manage",
    "hc-storage-usage"
  ],
  "keywords": [
    "dosya isteği yüklemesi başarısız",
    "dosya isteği reddedildi",
    "eksik istemci yüklemesi",
    "kesilen yüklemeyi yeniden deneme",
    "istek dosya sınırı",
    "yükleme hata iletisi",
    "bulut depolama kotası"
  ],
  "sourceRevision": 2,
  "sourceHash": "137b9d3246fc9595f92a3c9f420c04774ee9b8abfb4744d81b2c55a536082f1a"
}
---
Yeni aktarım başlatmadan dosyanın yanındaki iletiyi kullanın. dosya.dev ad, bayt boyutu, kalan istek yeri, istek durumu, hedef kilidi ve alan depolamasını farklı noktalarda kontrol eder. Yeniden deneme yalnızca bağlantı hatasından sonra yararlıdır. Kuralı aşamaz veya kapalı isteği açamaz.

## Adımlar: yüklemenin durduğu aşamayı bulun

| Aşama | Sayfadaki kanıt | Anlamı |
| --- | --- | --- |
| Yüklemeden önce | Hazırlanan dosya adının altında kırmızı neden | O dosya için bayt gönderilmedi |
| Yükleme sırasında | Satır yüzde, sonra **Retry** ve hata gösterir | Tarayıcı aktarımı tamamlayamadı |
| Yüklemeden sonra | Dosya tarihli alındı listesine geçer; sayfa isteği açanın dosyayı aldığını söyler | dosya.dev dosyayı kaydetti |
| Yeniden açınca | Dosya önceki tarih altında **Received** ile görünür | Bu tarayıcı veya alıcı bağlantısı tamamlanmış gönderimi görebilir |

Bağlantı koparsa sayfa **The connection dropped. Nothing was saved.** gösterebilir. Bu, tarayıcının ağ hatası ifadesidir; yanıt kaybolmadan sunucunun bitirmediğini kanıtlamaz. Seçili dosya ve varsa çok parçalı oturum korunsun diye asıl sayfayı açık tutun. Aynı isteği başka sekmede açıp alınan dosya geçmişini inceleyin. Yalnızca tamamlanmayı doğrulayan alındı yoksa asıl sayfada yeniden deneyin.

## Aktarımdan önce reddedilen dosyayı düzeltin

Herkese açık sayfa **Upload N files** açılmadan aynı temel kontrolleri yapar:

- **This file has no extension, so its type cannot be checked**, istekte uzantı listesi olduğunu ama dosya adında uzantı olmadığını belirtir. Hangi gerçek biçimi sağlamanız gerektiğini sahibine sorun.
- **.exe is not accepted here - send .pdf, .docx** gibi ileti, son adın uzantısının **Accepts** dışında olduğunu belirtir. İlgisiz içeriği yeniden adlandırmak dönüştürmez.
- **84 MB is over the 50 MB limit for this request** gibi ileti dosyayı gösterilen **Per file** üst sınırıyla karşılaştırır.
- **This file is empty**, sıfır baytlık öğeyi reddeder.
- **There is no slot left on this request**, tamamlanan dosya ve devam eden ayrılmış oturumların **Dosya sayısı sınırı** değerine ulaştığını belirtir.

Reddedilen satırı kaldırın, belirtilen sorunu düzeltip dosyayı yeniden seçin. Uzantı karşılaştırması büyük/küçük harf ayrımı yapmaz. Sayfa yüklendikten sonra başka yükleyen son yeri alır veya sahip kural değiştirirse sunucu dosyayı yine reddedebilir.

<figure class="help-screenshot">
  <a href="/screenshots/request-upload-ready-2026-10-12.webp">
    <img src="/screenshots/request-upload-ready-2026-10-12.webp" alt="Aktarıma hazır kabul edilmiş SVG ve uzantı kuralıyla reddedilmiş EXE gösteren herkese açık dosya isteği." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Kabul edilen dosya hazır kalır. Reddedilen satır düzeltilmesi gereken uzantı kuralını belirtir. <a href="/screenshots/request-upload-ready-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>


## Sunucu hatasını sahibin yapacağı işlemle eşleştirin

| Hata veya durum | Değişen koşul | Çözüm |
| --- | --- | --- |
| **This request has expired** | Son tarih geçti | Sahip tarihi geleceğe veya **Hiçbir zaman** değerine alabilir |
| **This request was closed** | Sahip isteği iptal etti | İptal geri alınamaz; yeni istek gerekir |
| **This request has reached its file limit.** | Atomik yer ayırma kapasite bulamadı | Sahip **Dosya sayısı sınırı** değerini artırır veya sınırı kaldırır veya yeni istek oluşturur |
| **This upload request can no longer accept files.** | Hedef veya üst klasör tam kilitlendi | Sahip yapılandırılmış kilidi kaldırır/değiştirir veya hedefi değiştirir |
| **File is too large. Maximum size is N MB** | Ölçülen/bildirilen boyut mevcut üst sınırı aştı | Daha küçük izinli dosya sağlayın veya sahibinden sınırı değiştirmesini isteyin |
| **File type .ext is not allowed. Accepted: ...** | Sunucu son uzantıyı reddetti | Listelenen biçimlerden birini gönderin |
| Alan depolama sınırı iletisi | Alıcı alanda yeterli tahsis yok | Sahip kalıcı temizlik yapar, alan sınırını değiştirir veya başka alan seçer |

Sahip **Dosya istekleri** bölümünde isteği açıp **Düzenle** ile **Sona erme**, **Yükleme hedefi**, **İzin verilen uzantılar**, **En büyük dosya boyutu (MB)** ve **Dosya sayısı sınırı** ayarlarını kontrol edebilir. Düzenlemek iptal edilmiş belirteci geri getirmez.

<figure class="help-screenshot">
  <a href="/screenshots/request-advanced-limits-2026-10-12.webp">
    <img src="/screenshots/request-advanced-limits-2026-10-12.webp" alt="Gelen dosyalar için izinli uzantı, en büyük dosya boyutu ve dosya sayısı ayarlarıyla dosya isteği formu." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Yeniden denemeden hatalı dosyayı sahibin güncel uzantı, dosya başına boyut ve toplam dosya kontrolleriyle karşılaştırın. <a href="/screenshots/request-advanced-limits-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>


## Kesilen aktarımı kurtarın

50 MiB üzeri dosyalar devam edilebilir oturum kullanır. dosya.dev bunları 10 MiB parçalara ayırır; dosya başına en fazla üç parçayı ve en fazla üç dosyayı eşzamanlı işler. Aynı yüklü sayfa kaynak dosyayı ve oturum kimliğini tutarken **Retry** aynı oturumu kullanır ama istekleri 1. parçadan başlatır. Tarayıcı her parçayı yeniden ister. Sunucu parça numarasını kaydetmişse baytları nesne depolamaya tekrar yazmadan kayıtlı sonucu döndürür.

1. İstek sekmesini açık, asıl dosyayı cihazda hazır tutun.
2. Satır hatalı duruma geçince tam hatayı okuyun.
3. Kararlı bağlantıyı sağlayıp o satırda **Retry** seçeneğini seçin.
4. İstek parolalıysa ve **Your access timed out** görünüyorsa güncel istek parolasını girip **Unlock and continue** seçeneğini seçin. Kalan dosyalar devam eder; tamamlanan alındı satırları tamamlanmış kalır.
5. Tarihli alındıyı ve isteği açanın dosyayı aldığını belirten iletiyi bekleyin.

Yenileme tarayıcının bellek kuyruğunu kapatır ve seçili File nesnelerine erişimi kaldırır. Yeni sayfa aynı devam edilebilir oturumu diskten kuramaz. Yenilemeden sonra alındıyı kontrol edin. Dosya yoksa yeniden seçip yeni yükleme başlatın.

Küçük dosyalar çok parçalı oturum yerine tek istek kullanır. Önceki bayttan devam edemez. Alındıda olmadığını doğruladıktan sonra yeniden deneme küçük dosyanın tümünü tekrar gönderir.

## İptal, kaldırma veya geri çekme

- **Cancel all**, etkin tarayıcı isteklerini durdurur. Hazır öğe yeniden gönderilebilir kalır.
- Hatalı çok parçalı satırı kaldırmak sunucuda iptali dener. Oturumu kullanımdan kaldırma ve istek yerini boşaltma ayrı, garanti edilmeyen yazmalardır. Uç nokta başarılı yanıtlasa bile biri bekleyebilir. Yanlış parola veya etkin olmayan istek, ikisi de yapılmadan çağrıyı durdurabilir. Oturum kullanımdan kaldırılamazsa bekleyen/yüklenen oturum eski oturum temizliğine kalır. Yer boşaltılamazsa otomatik süre düşümü olmadan bir yer sayılmaya devam edebilir. Sayıyı sahip veya dosya.dev desteği düzeltmek zorunda kalabilir. Oturum tamamlandıysa iptal çakışma döndürür; kayıtlı dosya yerini haklı olarak tutar.
- Hiç başlamamış hazır öğeyi kaldırmak yalnızca tarayıcı listesini değiştirir.
- Önceki **Received** öğesinin yanındaki kaldırma kontrolü geri çekmedir. Yalnızca yükleyenle aynı alıcı belirteci veya tarayıcı ziyaretçi kimliğinde kullanılabilir.

Geri çekme alan dosyasını, sürümlerini ve bağlı paylaşımları kalıcı olarak siler; istek sayısını azaltır ve ölçülen alanı boşaltır. Dosya **Silindi** bölümüne taşınmaz; yükleyen veya sahip dosya.dev çöp kutusundan geri getiremez. Sahibin alınan dosyayı **Dosyalar** üzerinden silmesi farklıdır: normal işlem çöp kutusuna taşır, saklanırken alan tüketir ve isteğe yer iade etmez.

Herkese açık geri çekme, istek süresi dolunca veya iptal edilince çalışmaz. İstek kapandıysa saklama konusunu sahibine sorun.

## Parola ve davet kontrolleri

İstek parolası dosya.dev hesap parolasından ayrıdır. İstek belirteci ve istemci IP’si başına 15 dakikada beş kilit açma denemesi vardır. Sınırdan sonra sayfa kilit açmanın 15 dakika duraklatıldığını söyler. Başarılı açma o tarayıcıya 30 dakika istek erişimi verir.

E-postalı davet URL’ye alıcı belirteci ekler. Gelen kutusu kodu göndermeden veya kontrol etmeden yüklemeyi davetli adresle ilişkilendirir. Bu URL’yi iletmek başka kişinin gönderimini davetli adrese yazabilir. Doğru izleme için alıcının asıl bağlantısını kullanın. Ancak **Uploaded** kimlik kanıtı değildir.

## Beklenen sonuç

Aktarım ancak dosya tarihli kayıt listesinde görününce ve onay damgası sayı, alınan boyut, saat ve istek referansını içerince tamamdır. Sahip de isteğin yükleme tablosunda ve hedef klasörde görmelidir.

İzinli küçük test hâlâ başarısızsa sahibine istek başlığını, saati/saat dilimini, tarayıcıyı, yaklaşık boyutu, gerçek uzantıyı ve gizli bilgileri çıkarılmış tam iletiyi gönderin. URL, parola veya içeriği yayımlamayın. Sahip [dosya.dev desteğine](https://dosya.dev/contact/) başvurmadan istek durumunu, hedef erişimini ve alan depolamasını doğrulamalıdır.

## İlgili rehberler

- [Dosya isteği üzerinden yükleyin](/sharing/request-upload)
- [İstek tür, boyut ve sayı sınırlarını belirleyin](/sharing/request-limits)
- [Dosya isteğini parolayla koruyun](/sharing/request-password)
- [Dosya isteğini düzenleyin veya kapatın](/sharing/manage-file-request)
- [Çalışma alanı depolamasını anlayın](/uploading/storage-usage)
