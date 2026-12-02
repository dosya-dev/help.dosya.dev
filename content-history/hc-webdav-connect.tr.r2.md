---
{
  "articleId": "hc-webdav-connect",
  "locale": "tr",
  "revision": 2,
  "title": "WebDAV ile dosya.dev’ye bağlanın",
  "summary": "Cyberduck’ta WebDAV için API anahtarını ve çalışma alanı yolunu doğrulanmış ekran görüntüleriyle ayarlayın. Aktarımı test edin; erişim, aktarım ve kurtarma sınırlarını öğrenin.",
  "category": "integrations",
  "articleSlug": "webdav",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-10-14 tarihinde yerel uygulama kodu ve testleriyle incelendi. 2026-10-11 tarihinde macOS’ta Cyberduck 9.5.4 ve güncel web anahtar oluşturma arayüzü, yerel HTTPS üzerinden yalıtılmış güncel API/D1/R2 ile doğrulandı. Tek çalışma alanında yalnız WebDAV’a izinli Tam erişim anahtarı altı koleksiyonu listeledi, örnek klasör oluşturdu, All içine 58 baytlık örnek yükleyip yerel istemciyle indirdi. API/bulut ve istemci indirmeleri asıl baytlarla eşleşti. Protokol kontrollerinde salt okunur kök/akıllı görünüm retleri, geçersiz anahtar ve REST dışlaması doğrulandı. Mevcut dört entegrasyon paketi yöntem, rol, kök klasör ve etiketli bağlantılar için 37 testi yeniden denemesiz geçti. Bilinen yerel test sertifikası kalıcı güven yüklenmeden her bağlantıda kabul edildi; üretim sertifikası doğrulanmadı. Finder, Windows Explorer, Linux, diğer istemci sürümleri, yerel klasörle sınırlı/salt okunur bağlantılar ve üretim doğrulanmadı. Görüntüler örnek hesap ve gerçek kontroller kullanır. Görseller ve yinelenen metin mevcut görev adımlarıyla karşılaştırıldı; geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görsel değiştirilmedi. Güncel kaynak ek incelemesi: src/pages/developer/webdav.astro; apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/lib/webdav/path-resolver.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/lib/files/purge.ts; apps/cron/src/index.ts. Resmî başvuru: https://docs.cyberduck.io/protocols/webdav/. Dış komutlar kaynaktan çıkarıldı; belirtildiği yerde geçici yerel test verisiyle kontrol edildi. Üretim erişim bilgisi veya uzaktan yazma kullanılmadı. Mevcut görüntülerin ilk doğrulama kapsamı korundu. Geri yükleme/paylaşım iptali kanıtı: apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/lib/repo/repo-d1/files.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/lib/webdav/views.ts.",
  "related": [
    "hc-api-key",
    "hc-upload-files",
    "hc-version-history",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "WebDAV",
    "Cyberduck",
    "depolamaya bağlanma",
    "API anahtarı",
    "All klasörü",
    "ağ sürücüsü",
    "çalışma alanı adresi"
  ],
  "sourceRevision": 5,
  "sourceHash": "3304b7fdaac2aa1703ac29addb36c49dc4a255cfe354aaf9f1f9e95d674ff7e5"
}
---
Doğru çalışma alanında **Entegrasyonlar → WebDAV** bölümünü açıp adresi kopyalayın. **WebDAV over HTTPS** ile bağlanın: kullanıcı adı hesap e-postanız, parola ise `dos_…` ile başlayan API anahtarınızın tamamıdır. Normal bağlantıda yüklemeden önce **All** klasörünü açın. Kökteki diğer koleksiyonlar salt okunur görünümlerdir.

## Başlamadan önce

- Oturum açıp doğru çalışma alanını seçin. Rolünüzün WebDAV'a ve yapacağınız dosya işlemlerine izin vermesi gerekir.
- HTTPS ve kullanıcı adı/parola girişini destekleyen bir istemci kullanın. Aşağıdaki adımlar macOS’taki Cyberduck içindir; başka istemcilerde alanların adları farklı olabilir.
- Yalnızca listeleme ve indirme mi, yoksa yükleme ve yönetim de mi gerektiğine karar verin. Her istemciye ayrı bir anahtar verin; böylece her birini diğerlerine dokunmadan değiştirebilir veya geçersiz kılabilirsiniz.
- İlk aktarımı önemsiz, benzersiz adlı bir deneme dosyasıyla yapın. Dosyayı hedefte kontrol edene kadar asıl yerel kopyayı silmeyin.
- Bu bağlantı normal çalışma alanı dosyaları içindir. Vault'un ayrı bir akışı vardır; WebDAV üzerinden erişilemez.

## Adımlar: istemci anahtarını oluşturun

1. **Profil → API anahtarları** bölümünü açın. **Yeni API anahtarı** düğmesine tıklayın ve **Ne için kullanılacak?** alanına istemci ve bilgisayar adı gibi tanınır bir etiket girin.
2. **Hangi işlemleri yapabilir?** altında listeleme/indirme için **Salt okunur** seçeneğini seçin. Yükleme örneği **Tam erişim** gerektirir; bu, hesabınızın erişiminde taşıma ve silmeye de izin verir. **Yalnızca yükleme** anahtarı klasörleri listeleyemediği için bu gezinme akışına uygun değildir.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-permission-2026-10-11.webp"><img src="/screenshots/webdav-key-permission-2026-10-11.webp" alt="Yeni API anahtarı formunda örnek WebDAV istemci etiketi ve Salt okunur, Yalnızca yükleme, Tam erişim izin seçenekleri." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>İzni göreve göre seçin. Yükleme testinde <strong>Tam erişim</strong> kullanılır. Listeleme/indirmeye <strong>Salt okunur</strong> yeter. <a href="/screenshots/webdav-key-permission-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

3. **Protokolü ve çalışma alanını sınırlayın.** **Kısıtlamalar ve geçerlilik süresi** bölümünü açın. **Nelere erişebilsin? → Protokoller** altında **Yalnızca seçtiklerim** seçip **WebDAV** seçeneğini işaretleyin; **Çalışma alanı** alanında doğru çalışma alanını seçin. Geçerlilik, adres, saat ve kullanım sınırlarını inceleyin; bu sınırlar istemci için de geçerlidir.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp"><img src="/screenshots/webdav-key-restrictions-2026-10-11.webp" alt="API anahtarı kısıtlarında Yalnızca seçtiklerim, WebDAV ve örnek çalışma alanı seçili." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Örnek anahtar tek çalışma alanında <strong>WebDAV</strong> kullanır. Protokol ve çalışma alanı kısıtları ayrı seçimlerdir. <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

4. **Oluşturup özel olarak saklayın.** Özeti kontrol edip **Anahtar oluştur** düğmesine basın. **Tamam** düğmesine basmadan önce tam anahtarı kopyalayın; anahtar yalnızca bir kez gösterilir. Listede görünen etiket ve ön ekle bağlantı kurulamaz. Tam akış için [API anahtarı yönetimi](/developers/api-key) bölümüne bakın.

## Adımlar: çalışma alanına bağlanın

1. **Çalışma alanı adresini kopyalayın.** **Entegrasyonlar → WebDAV** bölümüne dönüp **Uç nokta ve kimlik bilgileri** altındaki URL’yi kopyalayın. Yolu ve sondaki eğik çizgiyi de içeren adresin tamamını kopyalayın. Çalışma alanı kimliği çalışma alanını seçer; ad bölümü bağlantının etiketini sağlar. URL’yi kopyalarken `%20` gibi kodlanmış boşlukları koruyun.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-endpoint-2026-10-11.webp"><img src="/screenshots/webdav-endpoint-2026-10-11.webp" alt="WebDAV sayfasında örnek çalışma alanı uç noktası ve e-posta/API anahtarıyla doğrulama yönergeleri." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Şu an seçili çalışma alanının</strong> adresini kopyalayın. Kullanıcı adı e-postanız, parola API anahtarınızdır. <a href="/screenshots/webdav-endpoint-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

2. **İstemcide bağlantı penceresini açın.** Cyberduck’ta **Open Connection** ve **WebDAV (HTTPS)** seçin. Sürümünüzde **WebDAV (HTTP/SSL)** yazıyorsa güvenli seçenek odur. [Cyberduck WebDAV belgesi](https://docs.cyberduck.io/protocols/webdav/) HTTPS doğrulamasını açıklar.
3. **Adres ve erişim bilgilerini girin.** İstemci tam URL kabul ediyorsa adresi yapıştırın; ayrı alanlar varsa aşağıdaki değerleri kullanın. Cyberduck’ta yol **Server** değil ayrı **Path** alanına girilir.

| Alan | Girilecek değer |
| --- | --- |
| Protocol | WebDAV over HTTPS |
| Server | `api.dosya.dev` |
| Port | `443` |
| Path | Kopyalanan URL’de sunucudan sonraki her şey, `/webdav/mount/…/` dâhil |
| Username | API anahtarı sahibi hesabın e-postası |
| Password | Tam `dos_…` API anahtarı |

**Anonymous Login** kapalı kalsın. Hesap veya paylaşım parolası yerine API anahtarı kullanın. Bu bilgisayarda uygunsa anahtarı istemcinin kimlik bilgisi deposuna kaydedin.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Cyberduck WebDAV HTTPS penceresinde ayrı Server, Port, Username, maskeli Password ve Path alanları." width="1040" height="750" loading="lazy" decoding="async" /></a>
  <figcaption>Yerel pencere <strong>Server</strong> ve <strong>Path</strong> alanlarını ayırır. Görüntü yerel örnek sunucu kullanır. Kendi adresinizde <strong>api.dosya.dev</strong>, <strong>443</strong> bağlantı noktası ve kopyalanan yolu kullanın. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

4. **Bağlanıp sonucu inceleyin.** **Connect** düğmesine basın; giriş penceresi açılırsa aynı e-posta/API anahtarını girin. Normal çalışma alanı kökünde **All**, **Documents**, **Videos**, **Images**, **Shared** ve **Deleted** görünür. Gerçek klasör ağacını ve yükleme hedefini **All** içinden seçin.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-collections-2026-10-11.webp" alt="Bağlı Cyberduck istemcisinde örnek çalışma alanı kökünde All, Deleted, Documents, Images, Shared ve Videos listeleniyor." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>Normal bağlantı kökünde altı koleksiyon listelenir. Yazılabilir klasör ağacı için <strong>All</strong> açın; diğer beşi salt okunur görünümdür. <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: örnek aktarımı doğrulayın

1. **All içinde hedef seçin.** Normal çalışma alanı kökü için **All** veya altındaki doğru klasörü kullanın. Anahtar ve rol izin veriyorsa örnek klasör oluşturabilirsiniz. Bağlantı kökü ve beş akıllı görünüm yükleme hedefi değildir.
2. **Örneği yükleyin.** Cyberduck’ta **File → Upload…** ile benzersiz adlı örnek dosyayı seçip bitmesini bekleyin. İlk testte var olan bir dosyanın üzerine yazmayın.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-files-2026-10-11.webp" alt="Cyberduck’ta All içinde webdav-upload-check.txt, 58 bayt boyutu ve ayrı WebDAV checks klasörü." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>Yüklenen örnek, <strong>All</strong> kökünde <strong>webdav-upload-check.txt</strong> adı ve 58 bayt boyutuyla görünür. <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

3. **dosya.dev’de doğrulayın.** Aynı çalışma alanı ve klasörde **Dosyalar** bölümünü açın. Gerekirse yenileyip ad ve boyutu doğrulayın. WebDAV’daki **All**, normal çalışma alanı ağacının kendisidir; web’de ayrıca aranacak bir klasör değildir.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-destination-2026-10-11.webp"><img src="/screenshots/webdav-destination-2026-10-11.webp" alt="Dosyalar’da yerel WebDAV istemcisinin yüklediği aynı webdav-upload-check.txt örneği." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Dosyalar’da <strong>aynı çalışma alanı ve hedefi</strong> kontrol edin. Örnek, WebDAV All üzerinden normal köke yüklendi. <a href="/screenshots/webdav-destination-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

4. **İndirilen kopyayı kontrol edin.** Dosyayı istemciyle ayrı bir yerel konuma indirip açın. Bağlantıyı başka işler için kullanmadan önce bunun beklediğiniz dosya olduğunu doğrulayın.

## Beklenen sonuç

İstemci doğru çalışma alanı klasörlerini gösterir. İzinler yeterliyse örnek dosya hem **All** ağacında hem **Dosyalar** listesinde görünür; indirilen kopya kaynakla aynıdır.

Bağlantıyı kesmek dosyaları kaldırmaz veya anahtarı geçersiz kılmaz. Gerektiğinde kayıtlı adres/erişim bilgisiyle yeniden bağlanın. WebDAV tek başına eşlenmiş bir masaüstü senkronizasyon klasörü veya çevrimdışı kopya sağlamaz. Amaç buysa [masaüstü klasör senkronizasyonuna](/desktop/sync-folder) bakın.

## Klasörle sınırlı anahtarlar ve diğer sınırlar

Tek bir çalışma alanına sabitlenmiş bir anahtarda **Klasör seç…** seçeneğini kullanırsanız o klasör bağlantının kökü olur. Alt öğeler doğrudan görünür; normal **All** ve akıllı koleksiyonlar yoktur. Çalışma alanının kopyalanan adresini olduğu gibi kullanın; adrese klasör adını eklemeyin, klasör zaten kökün kendisidir. Bu anahtarlar WebDAV/S3 ağ geçidinde çalışır, REST API/SFTP’de reddedilir. Kök klasör çöp kutusuna taşınırsa bağlantı, klasör geri yüklenene kadar çalışmaz.

Anahtar izinleri rolün izinlerini genişletmez. Girişin başarılı olması yükleme, klasör oluşturma, taşıma veya silme izniniz olduğunu göstermez. Geçerlilik, protokol, adres, etkin saat, kullanım ve çalışma alanı depolama alanı sınırları da geçerlidir.

Yukarıdaki akış Cyberduck içindir. Finder/Explorer’da denetimler ve davranış farklıdır; [WebDAV bağlama kılavuzu](https://dosya.dev/tutorials/mount-your-storage-with-webdav/) ve [protokol belgesine](https://dosya.dev/developer/webdav/) bakın.


## Aktarım davranışı ve kurtarma sınırları

Yeni dosya oluşturan WebDAV PUT **201**, aynı yoldaki dosyayı değiştiren istek **204** döndürür ve yeni bir dosya.dev sürümü oluşturur. İkisinde de ETag bulunur. Ad çakışmasında zararsız bir kopya oluşmaz; üzerine yazmayı onaylamadan önce hedefi kontrol edin. Çalışma alanı ayarı değiştirmediyse geçmiş 10 sürümdür; ücretsiz sahiplerin eski sürümleri yedi günlük saklama taramasına tabidir. Yalnızca sürüm geçmişindeki yedek, kalıcı ve bağımsız bir kopya sayılmaz.

WebDAV yüklemede **Content-Length** gerekir. Yoksa **411** ve **Content-Length header is required** döner; gövde uzunluğu farklıysa 400 döner. Üst klasör yoksa PUT **409 Parent folder does not exist** bildirir. Çalışma alanı uzantı ilkesi, en büyük dosya boyutu ve depolama kotası, açık anahtar/rol bayt sınırlarıyla birlikte uygulanır. Boyut reddi 413, yetersiz depolama 507 olabilir. Bu değerler mevcut ilkenizden gelir. Bundan ayrı olarak, planınız ne olursa olsun tek bir WebDAV yüklemesi yaklaşık 100 MB’ı aşamaz. Daha büyük dosyaları web uygulamasından veya [S3 uç noktasından](/integrations/s3-connect) gönderin.

GET tek bayt aralığını **206** ve **Content-Range** ile destekler; geçersiz aralık **416** verir. Baytlar gönderilmeden önce erişim/indirme izni ve kilit durumu denetlenir. Her indirme akışı eşzamanlı aktarım sınırında yer tutabilir ve günlük veri çıkışı hakkından tüketebilir; HEAD veya gövdesiz 304 dosya indirme değildir. İstemci bir dosyaya paralel aralık akışları açıyorsa eşzamanlı dosyaları azaltmak akış eşzamanlılığını azaltmayabilir. Açık bir sınır isteği reddediyorsa paralel aktarım/aralık isteklerini azaltın.

WebDAV ücretsiz ve ücretli planlarda kullanılabilir. Planın istek sayısı/eşzamanlılık sınırı WebDAV girişinde uygulanmaz; açık anahtar/rol sınırları ve günlük plan çıkışı geçerlidir. Bunlardan bağımsız istek sınırları **hesap başına dakikada 600 istek** ve **IP başına 1.200** olur. 429, **Retry-After** içerebilir; hızlı yeniden bağlanmak yerine bekleyin. Girişin başarılı olması saat veya adres koşulunu devre dışı bırakmaz.

Tam erişimli bir WebDAV istemcisiyle silme işlemi buluttaki dosyaları etkiler. Silinen dosyalar ve klasör ağaçları çöp kutusuna taşınır; paylaşım bağlantıları iptal olur. Rolünüz yalnızca kendi dosyalarınızı silmenize izin veriyorsa, başkalarının da yüklediği bir klasörün silinmesi reddedilebilir. Çöp kutusundaki dosyalar kalıcı olarak silinene kadar yer kaplamaya devam eder. Otomatik saklama süresi sahibin planına göre ücretsiz planda yedi, diğerlerinde 30 gündür; süre dolunca zamanlanmış görev bunları kalıcı olarak siler. Kalıcı silme geri alınamaz; geri yükleme eski paylaşım URL’sini geri getirmez. **Deleted** salt okunurdur. Geri yükleme veya kalıcı silme için dosya.dev’deki çöp kutusu denetimlerini kullanın.

## Bağlantı reddi iletileri

| Durum ve yanıt | Kontrol edilecekler |
| --- | --- |
| 401 **Unauthorized**, `WWW-Authenticate: Basic realm="dosya.dev"` ile | Eksik/bozuk Basic, yanlış sahip e-postası, geçersiz/süresi dolmuş/iptal edilmiş anahtar veya WordPress site anahtarı. E-posta harf büyüklüğünden bağımsızdır; tam parola `dos_` ile başlamalı. |
| Doğrulamada 500 **Internal Server Error** | Sorun yanlış parola değil, erişim bilgileri deposundaki bir kesintidir; geçerli bir anahtarı değiştirmeden önce bekleyin. |
| 403 **This API key is not permitted to use WebDAV** | Protokol listesinde WebDAV yoktur. |
| 403 **This API key is pinned to a different workspace** | Bağlandığınız çalışma alanı, anahtarın sabitlendiği çalışma alanı değil. |
| 403 **Not a member of this workspace** | Anahtar yetmez; çalışma alanı üyeliği de gerekir. |
| 403 **This API key is anchored outside your permitted folder** | Anahtar kökü ile üyenin dar klasör sınırı uyumlu değildir. |
| 403 **This API key's anchor folder is no longer available** | Seçili klasör kaldırılmış/çöptedir. İzinli kökü geri yükleyin veya doğru kapsamlı yeni anahtar oluşturun. |
| 403 **This role is not permitted to use WebDAV** | Sahip/yöneticiden WebDAV erişimi isteyin. |
| 403 **API key scope 'read' cannot upload files** | Anahtarı salt okunur kullanmaya devam edin veya uygun kapsamlı ayrı bir yükleme anahtarı oluşturun. |
| 423 **Locked** | Dosya, üst klasör veya hedef kilitli. Üzerine yazmayı denemek yerine kilidi dosya.dev’de çözün. |

Giriş önce yol/ayar ve IP sıklığını, ardından doğrulama, protokol, anahtar koşulları/kullanımı, hesap sıklığı, çalışma alanı/üyelik/kök klasör ve rolü; sonra yöntemin dosya izinlerini denetler. Bir hatayı düzelttiğinizde geçerli olan başka bir kısıt ortaya çıkabilir. Görülemeyen gizli kaynak ve alt öğeler yok sayılır; yol tahmini erişimi genişletmez.

## Sorun giderme

**Parola tekrar isteniyor veya Unauthorized geliyor.** Sahip e-postası ve tam anahtarı kullanın. Süre/iptal durumunu kontrol edin; etiket veya ön ek yetmez. Kayıp anahtarı **Profil → API anahtarları** bölümünden değiştirin, istemciyi güncelleyin ve eskisini uygun biçimde geçersiz kılın.

**Forbidden geliyor.** **İzin**, **Protokoller**, **Erişim** ve rolün WebDAV iznini kontrol edin. Çalışma alanıyla sınırlı anahtar başka çalışma alanına bağlanamaz. Adres/saat koşulu geçerli anahtarı da reddeder. Rol değişecekse sahip veya yöneticiye başvurun.

**Listeleme çalışıyor, yükleme çalışmıyor.** Normal bağlantıda **All** veya alt klasörü kullanın. **Documents**, **Videos**, **Images**, **Shared** ve **Deleted** salt okunur. Anahtarın Salt okunur olup olmadığını, yükleme iznini, hedef kilidini/sınırını kontrol edin. Eksik üst klasör önce oluşturulmalıdır.

**All yok, tek klasörün altı var.** Anahtar veya çalışma alanı üyeliğinin klasörle sınırlı olup olmadığını kontrol edin. Klasör bağlantının köküdür; kendi listesinde görünmemesi beklenir.

**Sunucu veya çalışma alanı bulunamıyor.** Doğru çalışma alanının entegrasyon sayfasından mevcut adresi kopyalayın. Yalnızca sunucu adını yazmak veya adı tahmin etmek yerine kimliği ve tam yolu içeren adresi kullanın. Bakım sırasında veya istek sıklığı sınırına takıldığınızda belirtilen süre kadar bekleyin.

**Sertifika uyarısı var.** Durun; kopyalanan HTTPS adresini ve sunucuyu kontrol edin. Nedeni belli olmayan bir uyarıyı geçip bağlanmayın. İletiyi özel destek için kaydedin.

**Başarılı görünüyor ama hedef yok.** İki arayüzde çalışma alanı/klasörü kontrol edin, listeleri yenileyip aktarım sonucunu inceleyin. Yalnız bağlantı veya tamamlanma iletisine değil gerçek hedefe ve indirdiğiniz kopyaya bakın.

Sorun sürerse [özel desteğe](https://app.dosya.dev/support) istemci/sürüm, protokol, işlem ve hatayı iletin. Tam API anahtarı, parola alanı, doğrulama başlığı ve özel dosya adlarını paylaşılan görüntülerden çıkarın.

## Sık sorulan sorular

### Hesap parolamı mı kullanırım?

Hayır. Kullanıcı adına e-postanızı, parolaya tam API anahtarını girin. Anahtar WebDAV’a izin vermelidir.

### Documents veya Images içine yükleyebilir miyim?

Normal çalışma alanı bağlantısında kök koleksiyonlar salt okunur. **All** veya altındaki doğru klasöre yükleyin.

### İstemciyi tek klasörle sınırlayabilir miyim?

Evet. Anahtarı oluştururken çalışma alanı ve klasör seçin. O klasör bağlantının kökü olur; çalışma alanının genel koleksiyonları gösterilmez.

### Vault da bağlanır mı?

Hayır. WebDAV normal çalışma alanı dosyalarını sunar. Vault için kendi akışını kullanın.

## İlgili kılavuzlar

- [API anahtarı yönetimi](/developers/api-key)
- [Dosya ve klasör yükleme](/uploading/files-and-folders)
- [Eski sürümü geri yükleme](/files/version-history)
- [WebDAV protokol başvurusu](https://dosya.dev/developer/webdav/)
- [WebDAV nedir, ne zaman kullanılır?](https://dosya.dev/blog/what-is-webdav/)
