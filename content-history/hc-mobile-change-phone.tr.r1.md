---
{
  "articleId": "hc-mobile-change-phone",
  "locale": "tr",
  "revision": 1,
  "title": "Yeni telefona geçin, bulut kopyalarını koruyun",
  "summary": "Eski telefon yüklemelerinin tamamlandığını doğrulayın; oturumunu sonlandırın, yeni telefonda oturum açın ve yedekleme ayarlarını yinelenen dosya oluşturmadan geri yükleyin.",
  "category": "account",
  "articleSlug": "mobile-change-phone",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(tabs)/backup.tsx, apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/settings.ts, apps/mobile/src/backup/ledger.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/app/sessions.tsx, apps/mobile/src/auth/purge.ts ve oturumlar API’si incelendi. Gerçek bir telefon taşıma işlemi veya üretim çalışma alanı kullanılmadı.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-sessions",
    "hc-review-duplicates"
  ],
  "keywords": [
    "telefon değişikliği bulut yedeği",
    "dosya.dev’i yeni iPhone’a taşıma",
    "Android fotoğraf yedeğini taşıma",
    "bulut fotoğraflarını koruma",
    "eski telefon oturumunu sonlandırma"
  ],
  "sourceRevision": 6,
  "sourceHash": "8fde6408d82a3226a1ba65ac73408e7861daa5094167ea64429349c1ae5373aa"
}
---
dosya.dev çalışma alanına ulaşan dosyalar telefona değil hesaba aittir. Yeni bir telefonda oturum açınca bulut kopyalarına göz atabilirsiniz. Eski cihazın yükleme kuyruğu, yedekleme kaydı, izinleri, seçilen klasörleri ve yedekleme anahtarları cihazda kalır; sunucudaki tüm öğelerin bulunduğunu kanıtlamaz.

Eski telefonu silmeden veya takas etmeden önce doğrulamayı tamamlayın. Buluta hiç ulaşmamış ve **Yedeklendi** olarak işaretlenmemiş yerel aslı silmek, başka kopyası yoksa geri alınamayabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" alt="Telefon geçiş akışı: yedeklemeyi tamamlama, bulut kopyalarını doğrulama, yeni cihazı kurma ve eski oturumu kapatma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce bulut kopyalarını doğrulayın, yeni yedekleme kitaplığını dikkatle ayarlayın ve yeni telefon çalıştıktan sonra eski telefonun oturumunu geçersiz kılın. <a class="workflow-map-full" href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Önemli bulut dosyalarını oturum açık olan başka bir istemciden kontrol edene kadar iki telefonu da açık ve ağa bağlı tutun.
- Eski telefonda **Yedek** bölümünü açın; yedekleme motoru durumunda görünen depolama, ağ, izin veya üyelik kaynaklı duraklamaları giderin.
- Taşıma kontrolü sırasında **Yedeklemeden sonra asılların silinmesi** seçeneğini kapalı tutun. Yalnızca işletim sisteminin silme onayını anlıyor ve bu onayı özellikle istiyorsanız açın.
- Yedeklerin hangi dosya.dev hesabına ve çalışma alanına gideceğini belirleyin. İkinci bir hesap veya benzer adlı çalışma alanı farklı dosya kümeleri gösterir.

## Adımlar

1. Eski cihazda **Yedek** bölümünü açın; tarama ve yüklemelerin tamamlanmasını bekleyin. En son etkinlik kaydındaki **Yedeklendi**, **zaten yedeklendi**, **Hata** ve **atlanan büyük dosya** sayılarını inceleyin.
2. Web uygulamasından veya güvendiğiniz başka bir dosya.dev istemcisinden yeni ve önemli birkaç dosyayı açın. Yalnızca tamamlanma yüzdesine güvenmeyin; dosya adlarını, önizlemeleri ve doğru çalışma alanını doğrulayın.
3. Desteklenen platform kanalından dosya.dev’i yeni telefona kurun ve aynı hesapla oturum açın. İstenirse 2FA adımını tamamlayın.
4. **Dosyalar** bölümünde asıl çalışma alanını seçip aynı örnek dosyaları açın. Yeni telefonda fotoğraf izni vermeden önce bulut içeriğinin erişilebilir olduğunu doğrulayın.
5. **Yedek** bölümünü açıp yeni cihazın fotoğraf erişimini seçin. Telefonda eski cihazdan farklı arşiv, albüm listesi veya seçili fotoğraflara erişim izni kapsamı bulunabilir.
6. **Ayarlar → Yedek** bölümüne girin. **Fotoğraflar**, **Videolar**, **Cihaz klasörleri**, **Başlangıç**, **Büyük dosyaları atla**, **Otomatik yedekleme**, **Yalnızca Wi-Fi**, **Yalnızca şarj olurken** ve hedef çalışma alanlarını gerektiği gibi yeniden ayarlayın. Bu ayarlar hesapla birlikte taşınmaz.
7. Küçük bir elle yedekleme başlatıp etkinliğini inceleyin. dosya.dev, her hedef çalışma alanındaki dosya parmak izlerini karşılaştırır. Eşleşen dosya **zaten yedeklendi** sayılır ve baytlar yeniden gönderilmek yerine hesaba bağlanır.
8. Yeni telefon dosyalara göz atıp yedekleme yapabildiğinde **Ayarlar** bölümünü açın, ad ve e-posta bilgilerinin bulunduğu hesap kartına dokunun, ardından **Oturumlar** seçeneğini seçin. Eski mobil oturumu cihaz etiketi ve son etkinliğine göre bulun; oturum kapatma simgesini kullanın. Geçerli satır **Bu cihaz** olarak işaretlidir ve bu satırdan iptal edilemez.
9. Eski telefon hâlâ sizdeyse orada da **Ayarlar → Çıkış yap** seçeneğini kullanın. Telefonu ancak bulut denetimlerini ve oturum temizliğini tamamladıktan sonra silin.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Yeni iPhone veya Android telefona dosya.dev kurulumu için platform kullanılabilirlik görünümü." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Yeni telefona doğru platform derlemesini kurun, ardından doğrulanmış dosya.dev hesabını kullanın. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yeni telefon doğrulanmış bulut dosyalarını açar, gözden geçirilmiş yeni izin ve yedekleme ayarlarını kullanır ve kendi mobil oturumunu kaydeder. Eski telefonun oturumu iptal edilince gelecekte hesaba erişimi kesilir. Bu işlem boyunca sunucu dosyaları çalışma alanlarında kalır.

## Otomatik olarak aktarılmayanlar

- Çalışma alanına özel yedekleme kaydı ve geçmişi telefonda tutulur. Yeni cihaz, arşivini tarayıp parmak izlerini sunucuyla karşılaştırarak hangi dosyaların yedeklendiğini yeniden belirler.
- Önbelleğe alınmış küçük resimler, indirilmiş dosya baytları, sıraya alınmış yüklemeler, kişi yedekleme durumu, etkin çalışma alanı seçimi ve bekleyen kuyruk girdileri cihazda kalır.
- Biyometrik kilit tercihi cihaza özgüdür. Yeni telefonda ayrıca ayarlayın; eski uygulamayı kaldırmak veya telefonu silmek eski cihazdaki tercihi de kaldırır.
- Fotoğraf ve bildirim izinleri her işletim sistemi kurulumuna aittir. Bir telefondaki izin diğerine erişim sağlamaz.
- Oturumu iptal etmek o kimlik bilgisini engeller; hesabı veya bulut depolamasını silmez. **Diğer cihazların oturumunu kapat**, işlemi yapan telefonun oturumu açık kalırken diğer tüm tarayıcı ve mobil oturumları kapatır.

## Sorun giderme

**Yeni fotoğraflar bulutta yok.** Eski telefona dönüp başarısız, atlanan veya bekleyen işleri inceleyin. Başka bir istemci eksik öğeleri açana kadar telefonu silmeyin.

**Yeni tarama binlerce dosya adayı buluyor.** Devam etmeden önce **Başlangıç**, medya türlerini ve cihaz klasörlerini yeniden kontrol edin. Yerel yedekleme kaydının yeniden oluşturulması normaldir; sunucudaki parmak izi eşleşmesi, doğrulanmış içeriğin yeniden yüklenmesini önler.

**Yine de yinelenen dosya görünüyor.** Kaynak değişmiş, okunabilir baytlarını kaybetmiş veya başka bir çalışma alanına kaydedilmiş olabilir. Dosya boyutunu ve hedefi karşılaştırın; körlemesine silmek yerine yinelenen dosyaları inceleyin.

**Eski telefon önbellekteki içeriği hâlâ açıyor.** Oturumu uzaktan iptal etmek, sunucuya yapılan kimlik doğrulamalı istekleri durdurur. Yerel önbellekteki baytları kaldırmak için eski cihazı silin veya uygulamayı kaldırın.

## İlgili rehberler

- [Mobil yedekleme ilerlemesini izleme](/files/mobile-backup-progress)
- [Oturumları inceleyip sonlandırma](/account/sessions)
- [Yinelenen dosyaları inceleme](/files/review-duplicates)
