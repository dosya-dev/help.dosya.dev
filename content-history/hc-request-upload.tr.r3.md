---
{
  "articleId": "hc-request-upload",
  "locale": "tr",
  "revision": 3,
  "title": "Dosya isteği üzerinden yükleyin",
  "summary": "dosya.dev hesabı olmadan gönderin. Uzantı, boyut ve yuva kurallarına uyun, kesilen aktarımı kurtarın, alındıyı saklayın.",
  "category": "sharing",
  "articleSlug": "request-upload",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts, apps/api/src/lib/upload-request/guard.ts, apps/api/src/lib/upload-request/visitor.ts ve ilgili dosya isteği testleri yerel kaynak kodundan incelendi. Kaynak seçimleri, tam kapalı/hata durumları, üç dosya ve üç parçalık eşzamanlılık, 50 MiB çok parçalı yükleme eşiği, 10 MiB parçalar, yalnızca aynı sayfada oturum kullanımı ve parça isteklerinin birden başlaması, kayıtlı parça numaralarının nesne depolamaya tekrar yüklemeden onaylanması, belirsiz yanıt kaybında önceki gönderimler ve alındıyla kontrol, çok parçalı iptal ve kontenjan bırakmanın olabildiğince denenmesi, tamamlanmış oturum/erişim süresi dolması durumlarında iptal, 30 dakikalık parola erişimi, 30 günlük ziyaretçi tanıma, sunucuda kontenjan/uzantı/boyut/kota/klasör kilidi kontrolleri, alındı içeriği ve geri çekmede silme doğrulandı. Eski hazırlık görseli güncel değil ve aşağıdaki otomatik yükleme düzeltmesinde kaldırıldı. Alındı görseli eşleşen damgayı hâlâ gösterir. Dar kapsamlı otomatik yükleme düzeltmesi, 2026-10-22 tarihinde src/pages/upload-request/[token].astro (addFiles, start, render, iptal ve alındı yolları), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts ve ilgili herkese açık istek testleriyle kaynak kodundan kontrol edildi. Kabul edilen eklemeler otomatik başlar. Etkin satırlar yüzde/bayt gösterir. İptal etkin satırları kaldırır, Cancel all bekleyenleri kaldırır. Eski hazırlık/hazır görselleri ve akış şemaları gözle incelendi. Güncel olmayan başvurular kaldırıldı. Tutulan görseller yalnızca incelenip eşleşen durumu anlatır. Tam makalenin lastReviewed tarihi değişmedi. Üretime istek veya yükleme yapılmadı.",
  "related": [
    "hc-file-request",
    "hc-request-limits",
    "hc-request-password",
    "hc-request-recipients",
    "hc-request-troubleshoot",
    "hc-request-uploader-save-receipt"
  ],
  "keywords": [
    "hesapsız dosya yükleme",
    "müşteri dosya isteği yükleme",
    "misafir bulut yüklemesi",
    "dosya isteği sınırları",
    "istenen dosya yüklemesini sürdürme",
    "dosya yükleme alındısı",
    "dosya.dev klasör gönderme"
  ],
  "sourceRevision": 4,
  "sourceHash": "1301f0cacd1b61efeacdaf4c808e61dbf67a986f455d1ec32afabcc9c3e31b55"
}
---
dosya.dev dosya isteğiyle hesap oluşturmadan gönderenin seçtiği bulut klasörüne yükleyebilirsiniz. Kabul edilen dosyalar eklenir eklenmez yüklenmeye başlar. Ayrı Upload düğmesi yoktur. Eklemeden önce isteği ve kaynak dosyalarınızı kontrol edin. Satır tamamlanıp sayfa damgalı alındı gösterdiğinde dosya gönderene ulaşmış olur.

## Adımlar

### Göndermeden isteği doğrulayın

- Beklenmeyen bağlantıda göndereni güvenilir kanaldan doğrulayın.
- Çalışma alanı adını, isteyeni, başlık/mesajı ve koşulları okuyun.
- Uzantıları, dosya başına en büyük boyutu ve kalan yuvayı kontrol edin.
- İstenen her dosya alınana veya açık bir hata verene kadar sayfayı açık tutun.
- Gerçek kaynağı kullanın. Uzantıyı değiştirmek içeriği dönüştürmez.

Süresi dolan sayfa **This request has expired**, geçersiz istek **This request was closed**, bilinmeyen/bozuk URL **No request at this link** der. Üçünde de eski adresi tekrar göndermek yerine güncel bağlantı isteyin.

### Korumalı isteğin kilidini açın

1. **Password** altına istek parolasını girip **Unlock** seçin.
2. Yanlışsa sayfa kuralları göstermeden sunucu hatasını gösterir.
3. **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.** Bekleme süresi bitene kadar parola girmeyin.

Başarılı parola izni 30 dakikadır. Aktarımda biterse **Your access timed out** ve **Unlock and continue** görünür. Güncel parola kalan dosyayı sürdürür, alınmış satırlar yeniden gönderilmez.

### Dosya veya klasör ekleyin

1. Dosyaları eklemeden önce yararlıysa **Your name (optional)** alanını doldurun. Herkese açık bağlantıda **Your email (optional)** de girebilirsiniz. Bu etiketler doğrulanmış kimlik değildir.
2. Gönderen yükleyici klasörlerini açtıysa **Your folder** ve **Your code** bilgilerini inceleyin. dosya.dev bunlarla çalışma alanı ağacını göstermeden gönderimleri ayırır.
3. Onaylamadan önce cihazın seçicisinde amaçladığınız adları, içeriği, boyutları ve klasör ağacını kontrol edin. Masaüstünde **Drop files here**, **Browse files** veya **Choose a folder** kullanın. Desteklenen dokunmatik cihazlarda **Photo library**, **Take a photo** ve **Browse files** bulunur. Sürükleyip bırakma ve yapıştırma da dosyaları hemen ekler.
4. Kabul edilen dosyalar otomatik yüklenmeye başlar. **This transfer** bölümünü izleyin. Etkin satırlar yüzde ve aktarılan baytları, reddedilenler nedenini gösterir.
5. İstenmeyen bekleyen veya reddedilen satırı **Remove _filename_** adıyla duyurulan kontrolle kaldırın. Etkin satırda **Cancel _filename_** bulunur. Gönderim başlamış olabileceğinden iptal, sunucuya hiç bayt ulaşmadığını garanti etmez. Geri çekme gerekip gerekmediğine karar vermeden alındıyı veya önceki gönderimleri kontrol edin.

Seçilen klasör güvenli göreli alt klasörleri hedef altında tutar. Dışarı çıkmaya çalışan yol **That folder path is not accepted - upload the files directly instead.** ile reddedilir.

### Yükleyip alındıyı bekleyin

1. Kabul edilen dosyaları eklemek yükleme kuyruğunu otomatik başlatır. Sayfayı açık tutun. Dosya sayısını gösteren bir Upload düğmesine basmanız gerekmez.
2. Her satırın aktarılan baytlarını ve yüzdesini izleyin. Sayfa aynı anda en fazla üç dosya gönderir.
3. Satırdaki **Cancel** işlemi aktarımı durdurup satırı kaldırır. **Cancel all**, etkin aktarımları iptal edip bekleyen satırları kaldırır. İptal edilen dosyayı tekrar göndermeden önce alınmış kopya olmadığını kontrol edip yeniden ekleyin.
4. Hatalı satırın tam mesajını okuyun. Yalnızca nedeni düzelttikten sonra **Retry** seçin.
5. İstekte bulunanın dosyayı aldığını belirten **has this file** veya **has these _N_ files** yeşil damgasını bekleyin. Toplam alınan boyut, yerel tarih/saat ve istek belirtecinin ilk 12 karakterinden oluşan başvuru kodunu içerir.
6. Yalnızca kontenjan kaldıysa ve başka gönderim istiyorsanız **Add more files** seçin.

<figure class="help-screenshot">
  <a href="/screenshots/request-upload-receipt-2026-10-12.webp"><img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="İsteyeni, alınma zamanını, toplam boyutu ve referansı belirten yeşil alındıyla tamamlanan dosya.dev isteği." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Teslim işareti damgalı alındıdır. Kuyrukta dosya adı veya ilerleme yüzdesi görünmesi tek başına bulut dosyasının gönderene ulaştığını kanıtlamaz. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Büyük dosya ve yeniden deneme davranışı

50 MiB veya altındaki dosyalar tek istekle yüklenir. Kesilen bağlantı **The connection dropped. Nothing was saved.** diyebilir ama bu istemci mesajı sunucunun dosyayı kaydedip yanıtı kaybetmeden önce hata verdiğini kanıtlamaz. Alındıyı ve geri dönünce önceki gönderimleri kontrol edin. Belirsiz yüklemeyi tekrarlamadan gönderene hedefi doğrulatın. Alınmış kopya yoksa **Retry** tüm dosyayı yeniden gönderir.

50 MiB üzerindeki dosyalar, devam edilebilir çok parçalı yüklemeyle 10 MiB'lik parçalar halinde aktarılır. Sayfa, tek bir dosyanın üç parçasını paralel olarak gönderebilir. Aynı sayfa açık kalıp kaynak ile oturum kimliğini tuttuğu sürece **Retry** aynı oturumu kullanır, ancak parça isteklerini 1 numaradan başlatır. Tarayıcı her isteği tekrarlar. Sunucu, kayıtlı bir parça numarası için baytları nesne deposuna yeniden yüklemeden kayıtlı sonucu döndürür. Tamamlama aşamasında, dosya kaydedilmeden önce toplam kontrol edilir. Sayfayı yenilemek, bellekteki hazır kuyruğun, kaynak baytlarının ve deneme bağlamının kaybolmasına neden olur. Dosyayı sonradan yeniden seçmek önceki yüklemeyi sürdürmez; yeni bir yükleme başlatır. Son tamamlama isteğinden sonra oluşan bir hatada sonuç belirsizdir. **Retry** seçeneğini seçmeden önce aynı isteği başka bir sekmede açıp önceki gönderimlere bakın. Alındı yoksa gönderene sorun.

Çok parçalı satırı iptal etmek/bırakmak tarayıcı isteklerini durdurup sunucuya mümkün olduğunca iptal gönderir. Kabul edilen iptal iki ayrı yazmayı dener: oturumu kapatma ve ayrılan istek yuvasını bırakma. İkisi de beklemede kalabilir. Yerel iptal veya başarılı iptal yanıtı yuvanın hemen geri geleceğini garanti etmez. Süresi dolmuş parola izni iptal isteğinin yazmalara ulaşmasını engelleyebilir. Tamamlanmış oturum, dosyanın kullandığı yuvayı koruduğu için çakışma döndürür. Yerel iptalin sunucu tamamlamasını geri aldığını varsaymak yerine isteği kontrol edin.

## Sınırlar ve sunucu kontrolleri

Gönderen uzantı listesini, tek dosya boyutunu ve en fazla sayıyı seçer. dosya.dev yüklemede tekrar denetler. Sayfanız açıldıktan sonra başka ziyaretçi son yuvayı alabilir.

Yaygın tam yanıtlar:

- **This request has reached its file limit.** Sahip üst sınırı artırabilir/temizleyebilir veya yeni istek açabilir. İstenmeyen gönderimi asıl yükleyen etkin sayfadan kalıcı olarak geri çekebilir. Sahibin normal silmesi yuvayı geri vermez.
- **File type ._ext_ is not allowed. Accepted: ...** İzinli kaynak seçin veya kural değişimi isteyin.
- **File is too large. Maximum size is _N.N_ MB.** Küçük dosya veya yüksek tek dosya sınırı kullanın.
- **This upload request can no longer accept files.** Hedef klasör, dosya isteği oluşturulduktan sonra kilitlendi.
- Kota mesajı, alıcı alanın plan/alan kapasitesinin yetersizliğidir. Yalnızca sahip depolamayı boşaltır veya ekler.

Sunucu tarayıcının boyutuna güvenmek yerine alınan baytları ölçer. Son aktarım güncel kurala aykırıysa erken tarayıcı kontrolünden sonra da dosyayı reddedebilir.

## Gönderimlerinize dönün

Normal genel bağlantıda dosya.dev 30 gün HttpOnly tarayıcı çerezinde yüksek entropili ziyaretçi sırrı, yüklemede yalnızca özetini tutar. Aynı tarayıcıda yeniden açınca yalnızca o ziyaretçinin eski gönderimi listelenir ve geri çekilebilir. Davetli URL aynı ayrımı alıcı belirteciyle yapar.

Çerez temizlemek, tarayıcı değiştirmek veya kişisel URL adresini kaybetmek, teslim edilen dosyayı silmeden önceki gönderimlerinize erişiminizi kaybetmenize neden olabilir. Genel sayfa başka yükleyenin dosyalarını veya alanın kalanını asla listelemez.

Eski yüklemeyi geri çekmek alınmış dosyayı alandan siler. Genel sayfadan geri alınamaz. Yalnızca gönderen teslim kopyasının kaldırılmasını onaylıyorsa kullanın.

## Beklenen sonuç

İstenen her dosya alınır; damga teslimi kaydeder. Gönderen ayrıntıda ve seçili Dosyalar hedefinde dosyaları görür. Hesap gerekmez, genel sayfa ilgisiz alan içeriğini göstermez.

## Sorun giderme

**Yükleme öncesi satır kırmızı.** Görünen uzantı, boş dosya, boyut veya yuva sorununu düzeltin. Aynı geçersiz kaynağı seçmek kuralı değiştirmez.

**Bazı dosyalar başarılı, bazıları hatalı.** Tamamlanan satırın alındısını saklayın. Yalnızca bildirilen sorunu giderdikten sonra hatalı satırı yeniden deneyin.

**Grup ortasında erişim süresi doldu.** **Unlock and continue** seçin. Geçerli parolayla kalanlar sürer, alınmış satırlar kalır.

**Alındı var ama gönderen dosyayı bulamıyor.** Özel referansı, adı, boyutu ve alındı zamanını gönderin. Sahip ayrıntıyı, etkin alanı ve hedefi incelemelidir.

## İlgili rehberler

- [Dosya isteği oluşturun](/sharing/file-request)
- [İstek sınırlarını ayarlayın](/sharing/request-limits)
- [İsteği parolayla koruyun](/sharing/request-password)
- [Yükleyeni davet edip izleyin](/sharing/request-recipients)
- [Reddedilen yüklemeyi giderin](/sharing/troubleshoot-file-request)
- [Gönderim alındısını saklayın](/sharing/request-uploader-save-receipt)
