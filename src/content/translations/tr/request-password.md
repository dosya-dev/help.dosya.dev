---
{
  "articleId": "hc-request-password",
  "locale": "tr",
  "revision": 1,
  "title": "Dosya isteğini parolayla koruyun",
  "summary": "İstek parolasını ekleyin, değiştirin veya kaldırın. Açma denemelerini, tarayıcı erişimini, davetli takibini ve hemen kapatmayı anlayın.",
  "category": "sharing",
  "articleSlug": "request-password",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/file-requests.tsx, apps/web/src/components/file-request-edit-dialog.tsx, src/pages/upload-request/[token].astro, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/[id].ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/lib/upload-request/access.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/rate-limit.ts ve odaklı oluşturma, izin, kilit açma/kaynak testleri yerel kaynakta incelendi. Boşluk kırpma, sekiz karakter alt sınırı, e-posta/bağlantı tamamlanma farkı, ekleme/düzenleme/kaldırma, erişim kuralı değişiminde yükleme izni, 15 dakikada belirteç/IP başına beş deneme, 30 dakika imzalı istek erişimi, alıcı belirteci bağımsızlığı ve geçersiz kılma doğrulandı. Mevcut ayar ve kilit açma görüntüleri doğrudur.",
  "related": [
    "hc-file-request",
    "hc-request-manage",
    "hc-request-recipients",
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "dosya isteği parolası",
    "parolalı yükleme isteği",
    "istek parolası değiştirme",
    "istek parolası kaldırma",
    "istek kilidi açılamadı",
    "güvenli müşteri yüklemesi",
    "30 dakika yükleme erişimi"
  ],
  "sourceRevision": 3,
  "sourceHash": "21c5a08c1bc3ba0a164321b445b0a08590f7434bbce9f6499770ad42269d4b61"
}
---
Dosya isteği parolası, ziyaretçi o isteğin kilidini açana kadar mesajı, kabul kurallarını ve yükleme denetimlerini gizler. Ortak bilgidir, tüm dosya.dev hesap parolalarından ayrıdır. Giren kişiyi tanımlamaz.

Teslim ve gönderimi adrese bağlamak için e-postalı alıcı daveti kullanın. Yalnızca URL sahibi olmak yönergeyi göstermesin veya yüklemeye izin vermesin istiyorsanız parola kullanın.

## Adımlar: yeni isteği koruyun

1. **Dosya istekleri** açıp **Yeni istek** seçin.
2. İzlenen davet için **E-postayla**, kendiniz ileteceğiniz URL için **Bağlantıyla** seçin.
3. Başlık, mesaj, süre ve **Yükleme hedefi** doldurun.
4. **Parola (isteğe bağlı)** altına gizli değeri girin. Web baştaki/sondaki boşluğu kırpar. Kalan değer en az sekiz karakter olmalıdır.
5. Gereken **Gelişmiş ayarlar** seçeneklerini belirleyin.
6. **Seçilen gönderim kipini tamamlayın.** **E-postayla** için **İstek gönder** seçin. Pencere kapanır, **İstek gönderildi** gösterir. Test URL gerekiyorsa **Dosya istekleri** içinde yeni satırın **Bağlantıyı kopyala** denetimini seçin. **Bağlantıyla** için **Bağlantı oluştur**, satır içi **İstek bağlantısı** kopyalama ve **Tamam** sırasını izleyin.
7. **Özel test açın.** URL adresini yeni özel tarayıcı penceresine yapıştırın.
8. **Kilitli isteği inceleyin.** Varsa isteyeni ve dosyaların yerini göstersin, mesaj ve kuralları gizlesin.
9. **Password** alanına istek parolasını girin. Varsa insan doğrulamasını tamamlayıp **Unlock** seçin.

Oluşturan, rolünde yükleme izni olan alan üyesi olmalıdır. İstek bu yeteneği ziyaretçiye verir. Klasör alt ağacıyla sınırlı üye yalnızca o kapsamı hedefler. Oluşturan kendi açsa da tam kilitli hedef veya üst klasör genel istek alamaz.

<figure class="help-screenshot">
  <a href="/screenshots/request-password-settings-2026-10-12.webp"><img src="/screenshots/request-password-settings-2026-10-12.webp" alt="Brand asset collection için gizli parola, yedi gün süre ve ayrı yükleyen klasörleriyle Dosya iste penceresi." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption><strong>İstek gönder</strong> veya <strong>Bağlantı oluştur</strong> öncesi yalnızca isteğe ait parolayı girin. <a href="/screenshots/request-password-settings-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/request-password-unlock-2026-10-12.webp"><img src="/screenshots/request-password-unlock-2026-10-12.webp" alt="Password alanı, Unlock düğmesi ve aşağıda hedef çalışma alanı adıyla kilitli genel dosya isteği sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Kilit açılmadan önceki sayfa hedef bağlamını gösterir ama mesajı, kuralları ve seçiciyi parola arkasında tutar. <a href="/screenshots/request-password-unlock-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Etkin isteğin parolasını değiştirin

1. **Dosya istekleri** içinde doğru satırda **Düzenle** seçin.
2. **Parolayı kaldır** işaretli olmasın.
3. **Yeni parolayı girin.** Baştaki ve sondaki boşluklar çıkarılınca en az sekiz karakter olsun.
4. **Değişiklikleri kaydet** seçip **İstek güncellendi — Değişiklikleriniz kaydedildi.** bekleyin.
5. **URL adresini test edin.** Yeni özel pencerede eski, ardından yeni değeri deneyin.
6. **Yeni istek parolasını iletin.** Güvenilir kanal kullanın, URL ile aynı genel mesaja koymayın.

Erişim kuralı değiştirmek istek yönetimine ek yükleme izni gerektirir. **view_all_shares** rolü başkasının isteğini, **view_own_shares** yalnızca üyenin kendi isteğini yönetir. Oluşturan sonradan yükleme iznini kaybetse de rolü yönetebiliyorsa metni değiştirir veya geçersiz kılar. Parola, süre, hedef veya yükleme sınırını değiştiremez.

Parolanın özeti saklanır, arayüz parolayı göstermez. Aslı kayıpsa yenisini belirleyin.

## Parola korumasını kaldırın

**Düzenle** açıp **Parolayı kaldır** seçin ve kaydedin. Bu kutuyu seçmeden parola girdisini boş bırakmak mevcut parolayı korur.

Korumayı kaldırmak etkin URL adresini elinde tutan herkese açar. Süre, dosya sınırı, hedef durumu ve alan depolaması sürer. Yeniden dağıtmadan özel pencerede etkisini test edin.

## Kilit açma sınırları ve tarayıcı süresi

Genel kilit açma uç noktası 15 dakikada istek belirteci/istemci IP çifti başına beş deneme kabul eder. Sınırda sayfa **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.** gösterir.

Doğru parola 30 dakikalık imzalı tarayıcı erişim izni oluşturur. Bu istek belirtecine aittir, başka istek veya paylaşım bağlantısında kullanılamaz.

Dosyalar kalırken izin biterse **Your access timed out** görünür. Güncel parolayı girip **Unlock and continue** seçin. Kayıtlı dosyalar alındıda kalır, bellekte kalan kuyruk sürer.

Parola değiştirmek veya kaldırmak verilmiş izni geçersiz kılmaz. Önceden açan tarayıcı 30 dakikalık izni bitene kadar sürdürür. Erişim hemen duracaksa isteği geçersiz kılın.

## Parola ve adlandırılmış davet ayrıdır

**E-postayla** davetinde alıcıya özgü URL parametresi vardır. Açılınca tamamlanan gönderimi davetli adrese bağlar. Posta kutusuna tek kullanımlık kod göndermez veya o e-posta hesabının kontrolünü kanıtlamaz. İstekte parola varsa yine geçerlidir.

Alıcı URL ve parolayı alan herkes o adres adına yükleyebilir. Temel URL ve parolayla alıcıya bağlanmadan yüklenebilir. Bu yüzden:

- Her alıcıya üretilmiş kendi davetini gönderin.
- **Yüklendi** durumunu doğrulanmış kimlik değil, belirteçle ilişkilendirme sayın.
- Alıcıya özel URL iletmeyin.
- Gerçek ad ve sayıları alındı tablosuyla doğrulayın.

Bu, alıcının e-postalı altı haneli kod doğruladığı kısıtlı paylaşım bağlantısından farklıdır. İstek daveti bilerek bu doğrulamayı kullanmaz.

## Hemen kapatma ve geri alınamaz etkiler

URL veya parola açığa çıktıysa ve tarayıcı iznini bekleyemezseniz **Geçersiz kıl** seçin. Geçersiz kılma o belirteç için kalıcıdır. Genel sayfa **This request was closed** olur. Sahip daha fazla dosya için yeni istek açmalıdır.

Geçersiz kılma tamamlanmış gönderimi silmez. Hedefte ve istek dökümünde kalır. Sahip alınmış dosyayı **Silindi** bölümüne taşıyarak silebilir. Asıl genel yükleyicinin kaldırması farklıdır: gönderimi kalıcı geri çeker, depolamayı ve yuvasını boşaltır, çöp kutusundan kurtarılamaz.

## Sorun giderme

**Parola en az 8 karakter olmalıdır.** Kırpılan değeri sayın. Kenar boşluklarına güvenmek yerine karakter ekleyin.

**Incorrect password.** Güncel parolayı ve tam harf büyüklüğünü isteyene doğrulatın. URL doğru isteğe ait olsun.

**Parola değişti ama açık tarayıcı hâlâ yüklüyor.** Önceki 30 dakikalık izni kullanır. Hemen kesmek için isteği geçersiz kılın.

**Kilitli sayfada beklenmedik kişi veya alan var.** Parolayı girmeden durun. Bilinen kanaldan gönderenle URL doğrulayın.

**İstek açılıyor ama dosyayı reddediyor.** Parola uzantı, boyut, sayı, hedef veya depolama kuralını aşmaz. Dosya adı altındaki mesaja uyun.

## Beklenen sonuç

Güncel izni olmayan ziyaretçi kilitli sayfayı görür. Doğru giriş o tarayıcıda en fazla 30 dakika mesaj, koşul ve seçiciyi açar. Yanlış giriş bu ayrıntıların hiçbirini göstermez.

## İlgili rehberler

- [Müşteri dosya yükleme isteği oluşturun](/sharing/file-request)
- [Dosya isteğini düzenleyin veya kapatın](/sharing/manage-file-request)
- [Yükleyeni davet edin ve izleyin](/sharing/request-recipients)
- [İstek yüklemesini tamamlayın](/sharing/request-upload)
- [Reddedilen veya eksik yüklemeyi kurtarın](/sharing/troubleshoot-file-request)