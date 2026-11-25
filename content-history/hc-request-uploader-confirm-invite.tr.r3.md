---
{
  "articleId": "hc-request-uploader-confirm-invite",
  "locale": "tr",
  "revision": 3,
  "title": "Yüklemeden önce dosya isteği davetini doğrulayın",
  "summary": "İstemci yükleme davetiyle dosya göndermeden göndereni, çalışma alanını, alıcı adresini ve kuralları doğrulayın. Son alındıyı kontrol edin.",
  "category": "sharing",
  "articleSlug": "request-uploader-confirm-invite",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde src/pages/upload-request/[token].astro, apps/api/src/lib/email/file-request-templates.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/lib/upload-request/visitor.ts, apps/api/src/lib/upload-request/uploader-folder.ts ve ilgili herkese açık istek testleri yerel kaynak kodundan incelendi. Kilitli/açık sayfanın gösterdikleri, gelen kutusu doğrulaması olmadan alıcı belirteciyle ilişkilendirme, görünen kurallar ve başvuru kodu, seçim ile alındı farkı, önceki yüklemeyi tanıma ve asıl yükleyicinin kalıcı geri çekmesi doğrulandı. Eski elle hazırlama görseli güncel değil ve aşağıdaki otomatik yükleme düzeltmesinde kaldırıldı. Dar kapsamlı otomatik yükleme düzeltmesi 2026-10-22 tarihinde src/pages/upload-request/[token].astro (addFiles, start, render, iptal ve alındı yolları), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts ve ilgili herkese açık istek testleriyle kaynak kodundan kontrol edildi. Kabul edilen eklemeler otomatik başlar. Etkin satırlar yüzde/bayt gösterir. İptal etkin satırları, Cancel all bekleyenleri kaldırır. Eski hazırlık/hazır görselleri ve akış şemaları gözle incelendi. Güncel olmayan başvurular kaldırıldı. Tutulan görseller yalnızca incelenip eşleşen durumu anlatır. Tam makalenin lastReviewed tarihi değişmedi. Üretime istek veya yükleme yapılmadı.",
  "related": [
    "hc-request-upload",
    "hc-request-password",
    "hc-request-troubleshoot",
    "hc-request-recipients",
    "hc-named-recipients"
  ],
  "keywords": [
    "dosya isteği davetini doğrulama",
    "güvenli istemci dosya yükleme",
    "yükleme isteğini göndereni doğrulama",
    "alıcı yükleme bağlantısı",
    "güvenli dosya toplama",
    "dosya isteği kurallarını kontrol",
    "yükleme alındısı"
  ],
  "sourceRevision": 4,
  "sourceHash": "4539f6d4288a41fb81d301e6651ba62b75847f9a9c2180b7070a6007d7d243db"
}
---
Dosya isteği davetiyle başkasının dosya.dev çalışma alanına katılmadan dosya gönderebilirsiniz. Dosya seçmeden göndereni ve isteğin bağlamını doğrulayın. Alıcıya özel URL, elinde bulundurana erişim sağlayan bir bilgidir. Gönderimleri davetli adresiyle etiketleyebilir ama e-postayı kimin açtığını kanıtlamaz.

## Adımlar: davet mesajını kontrol edin

Kişi veya kuruluşun bu dosyaları beklediğini önceki görüşmenizden ya da bilinen başka bir kanaldan doğrulayın. Davette şunları karşılaştırın:

- gönderen adı;
- istek başlığı ve mesajı;
- varsa belirtilen geçerlilik süresi;
- yükleme bağlantısının hedef alan adı.

Yükleme sayfası dosya.dev alanında olmalı. Kopya sayfa, kısaltılmış URL veya benzer alan adı, dosya.dev markalamasını kullandığı için güvenilir olmaz. Dosya isteği sayfasına hesap parolası, API anahtarı, kurtarma anahtarı veya ödeme ayrıntıları girmeyin.

İstek beklenmedikse yalnızca yeni mesaja yanıt vermeyin. Gönderene bilinen adres veya telefon numarasından ulaşın.

## Dosya seçmeden herkese açık sayfayı doğrulayın

1. Tam davet URL’sini güncel tarayıcıda açın.
2. Üstteki çalışma alanı adını ve isteyenin adı varsa **Requested by** satırını okuyun.
3. **İstek amacını eşleştirin.** Başlık ve mesajı, sağlamayı kabul ettiğiniz işle karşılaştırın.
4. **Sending as** bilgisini kontrol edin. Alıcıya özel davette amaçladığınız e-posta görünmeli. Sayfa serbest e-posta alanını gizler.
5. Bu kurallar varsa **Accepts**, **Per file** ve **Slots** bilgilerini inceleyin.
6. Ayrı yükleyici klasörleri açıksa **Your folder** ve **Your code** bilgilerini not edin.
7. İsteği gönderene tarif etmek gerekirse görünen **Reference** bilgisi elinizde olsun.
8. **Depolama hedefini okuyun.** Dosyalar adı verilen çalışma alanının dosya.dev depolamasına gider. Yalnızca üyeleri bunları çalışma alanından açabilir.

URL’deki alıcı değeri doğrudan kayıtlı adresle eşleştirilir. Bu akış e-postayla altı haneli doğrulama kodu göndermez. İletilen davet başkasının adresini gösterebilir ve sonraki tamamlanan yüklemeyi ona kaydedebilir. **Sending as** yanlışsa kendi davetinizi isteyin.

## Parolalı isteğin kilidini güvenle açın

Parolalı istek başlangıçta sınırlı bilgi gösterir: başlık, varsa isteyen kişi ve hedef çalışma alanı. Mesajı, dosya kurallarını ve yükleme seçicisini göstermez.

İstek parolasını gönderenden anlaştığınız kanalla alın. Bu, dosya.dev hesap parolanız değildir. **Password** alanına girin. Varsa insan doğrulamasını tamamlayıp **Unlock** seçin.

İstek belirteci ve istemci IP’si için 15 dakikada beş deneme tanınır. Başarılı kilit açma, tarayıcıya 30 dakikalık erişim verir. Aktarımda **Your access timed out** görünürse mevcut parolayı girip **Unlock and continue** seçin.

Kilit açılınca göndereni, alıcıyı ve dosya kurallarını tekrar kontrol edin. Bu ayrıntılar öncesinde gizliydi.

## Eklemeden önce inceleyin, ardından This transfer bölümünü izleyin

Kabul edilen dosyalar eklenir eklenmez yüklenir. Son Upload düğmesi yoktur. Seçiciyi onaylamadan, dosya bırakmadan veya sayfaya yapıştırmadan önce:

1. Cihazınızda her dosyanın adını ve içeriğini kontrol edin. İlgisiz veya gizli dosyaları eklemeden ayırın.
2. **Aktarım boyutlarını kontrol edin.** Her kaynak dosyayı tek dosya sınırıyla karşılaştırın. Seçim kalan kontenjanı aşmasın.
3. **Klasör yollarını inceleyin.** Kaynak ağacını kontrol edip yalnızca amaçlanan alt öğeleri dahil edin.
4. **Your name (optional)** alanını, yalnızca alıcıya yardımcı olacaksa doldurun. Serbest metindir, doğrulanmaz.
5. **Browse files**, **Choose a folder** veya dokunmatik cihazdaki galeri/kamera işlemini seçin. Seçimi onaylamak dosyaları ekler ve kabul edilenleri otomatik başlatır.
6. İlerleme, ret nedenleri ve başarı işaretleri için **This transfer** izleyin. Bekleyen satır kaldırılabilir, etkin satır iptal edilebilir. İptal veya alındı yokluğu, sunucuda kopya olmadığını kanıtlamaz.

Listede ad görünmesi tek başına teslim kanıtı değildir. Aktarım başlamış olabilir. Sonucu başarı satırları, alındı ve geri dönen önceki gönderimlerle doğrulayın.

Tanımadığınız bir toplama isteğinde küçük, gizli olmayan örnekle beklenen biçimin kabulünü kontrol edebilirsiniz. Kimlik belgesi, parola veya üretim sırrını testte kullanmayın.

## dosya.dev’in ne aldığını doğrulayın

Aktarımda her satır bayt ve yüzde gösterir. Tamamlanınca dosya tarihli listeye taşınır. İstekte bulunanın dosyayı veya dosyaları aldığını belirten damga oluşur. Toplam alınan bayt, yerel tarih/saat ve istek başvuru kodunu içerir.

Alındı, dosya.dev’in dosyayı istek için kaydettiğini belirtir. İstekte bulunanın içeriği açtığı, onayladığı veya sakladığı anlamına gelmez.

Aynı alıcı URL’siyle dönünce dosya.dev o davetli adrese bağlı önceki dosyaları başka cihazda gösterebilir. Anonim ana bağlantı ziyaretçisi tarayıcı çereziyle tanınır. Tarayıcı değiştirmek anonim geçmişi kaybettirebilir.

Yalnızca e-posta onayı gelmedi diye dosyayı tekrar göndermeyin. Önce sayfadaki alındıya bakın veya sahibinden istek ayrıntısını incelemesini isteyin.

## Yanlış gönderimi geri çekin

İstek etkinken önceki **Received** öğesinin yanındaki kaldırma kontrolü asıl yükleyiciye geri çekme olanağı verir. dosya.dev bunu yüklemeyi yapan alıcı belirteci ve/veya tarayıcı ziyaretçi çereziyle onaylar.

Kaldırma kalıcıdır. Dosyayı, sürümleri ve ilişkili paylaşım bağlantılarını siler. Ölçülen çalışma alanı depolama alanını boşaltıp istek kontenjanını geri verir. Öğe **Silindi** bölümüne taşınmaz. Çalışma alanı sahibi çöp kutusundan geri yükleyemez.

Kontrol başkasının dosyasını geri çekemez. İstek süresi dolunca veya geçersiz kılınınca da çalışmaz. Kapalı istekte yanlış gönderim varsa hemen sahibine ulaşın.

Çalışma alanı sahibinin daha sonra **Dosyalar** içinden silmesi farklıdır. Dosya, saklama süresi boyunca geri yüklenebilir. Depolama alanını kullanmayı sürdürür, dosya isteği kontenjanını geri vermez.

## Şu durumlarda durup bağımsız doğrulayın

- İstek önceden konuşulmadan geldi.
- Çalışma alanı, isteyen, başlık veya amaç konuşmanızdan farklı.
- **Sending as** başka adres gösteriyor.
- URL eksik, kısaltılmış veya beklenen dosya.dev alanı dışında.
- Kurallar, anlaşmadan daha geniş dosya türü veya daha fazla veri istiyor.
- Sayfa isteğe özel parola yerine hesap erişim bilgileri istiyor.
- **No request at this link**, **This request has expired** veya **This request was closed** görünüyor.

Sahibi, süresi dolan istek için daha ileri bir geçerlilik tarihi belirleyebilir. Geçersiz kılınan istek yeniden açılamaz. Sahibi başka belirteç oluşturmalıdır.

## Sorun giderme

**Davet URL’si açılıyor ama adresim yok.** Ana bağlantıyı veya geçersiz alıcı değerini almış olabilirsiniz. İlişkilendirme önemliyse sahibinden alıcıya özel daveti yeniden göndermesini isteyin.

**Sayfa başkasının e-postasını gösteriyor.** Yüklemeden kapatın. İletilmiş alıcı bağlantısı dosyalarınızı o adrese kaydeder.

**Seçilen dosya reddedildi.** Tam uzantı, boyut, boş dosya veya kontenjan mesajını izleyin. Uzantı adını değiştirerek içeriği gizlemeyin.

**İlerleme başladıktan sonra bağlantı durdu.** Sayfayı açık tutun. Büyük dosyada **Retry** aynı sayfadaki oturumu kullanabilir. Yenileme seçili tarayıcı File nesnelerini kaybettirir. Baştan başlamadan tarihli alındıya bakın.

**Göndereni doğrulayamıyorsunuz.** Sayfadan ayrılıp kuruluşa önceden güvendiğiniz resmî kanalla ulaşın.

## Beklenen sonuç

İstek bağlamı anlaşmanızla eşleşir. Kişiselleştirilmişse **Sending as** amaçladığınız adresi gösterir. Her seçili öğe kurallara uyar. Son tarihli liste dosya.dev’in aldığı dosyaları tam olarak belirtir.

## İlgili kılavuzlar

- [Dosya isteğiyle dosya yükleme](/sharing/request-upload)
- [Parolalı isteğin kilidini açma](/sharing/request-password)
- [Reddedilen veya tamamlanmayan yüklemeyi düzeltme](/sharing/troubleshoot-file-request)
- [Yükleyicileri davet etme ve izleme](/sharing/request-recipients)
- [Adrese özel dosya paylaşımı davetini doğrulama](/sharing/named-recipients)
