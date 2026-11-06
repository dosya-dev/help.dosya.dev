---
{
  "articleId": "hc-webdav-connect",
  "locale": "tr",
  "revision": 1,
  "title": "WebDAV ile dosya.dev’ye bağlanın",
  "summary": "Doğrulanmış ekranlarla Cyberduck’ta WebDAV için API anahtarı ve çalışma alanı yolunu ayarlayın. Baytları test edip erişim, aktarım ve kurtarma sınırlarını öğrenin.",
  "category": "integrations",
  "articleSlug": "webdav",
  "status": "published",
  "lastReviewed": "2026-10-22",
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
  "sourceRevision": 4,
  "sourceHash": "b12154ee1119856fd8b86541c4530ca2238362077774cdc5681efdb38e77f7d4"
}
---
Doğru çalışma alanında **Entegrasyonlar → WebDAV** bölümünü açıp adresi kopyalayın. **WebDAV over HTTPS** ile bağlanın: kullanıcı adı hesap e-postanız, parola tam `dos_…` API anahtarıdır. Normal bağlantıda yüklemeden önce **All** klasörünü açın. Kökteki diğer koleksiyonlar salt okunur görünümlerdir.

## Başlamadan önce

- Oturum açıp doğru çalışma alanını seçin. Rolünüz WebDAV ve kullanacağınız dosya işlemlerine izin vermelidir.
- HTTPS ve kullanıcı adı/parola destekleyen istemci kullanın. Aşağıdaki macOS Cyberduck akışında alan adları başka istemciden farklı olabilir.
- Yalnız listeleme/indirme mi, yükleme ve yönetim de mi gerektiğini belirleyin. Bağımsız değiştirmek/geçersiz kılmak için istemciye ayrı anahtar tutun.
- İlk aktarımda zararsız, benzersiz adlı örnek kullanın. Hedefi kontrol ederken asıl yerel kopyayı tutun.
- Bağlantı normal çalışma alanı dosyaları içindir. Vault, ayrı akışını kullanır; WebDAV’a sunulmaz.

## Adımlar: istemci anahtarını oluşturun

1. **Profil → API anahtarları** bölümünü açın. **Yeni API anahtarı** seçeneğini seçip **Ne için kullanılacak?** alanına istemci ve bilgisayar adı gibi tanınır etiket girin.
2. **Hangi işlemleri yapabilir?** altında listeleme/indirme için **Salt okunur** seçeneğini seçin. Yükleme örneği **Tam erişim** gerektirir; bu, hesabınızın erişiminde taşıma ve silmeye de izin verir. **Yalnızca yükleme** klasör listeleyemez; bu gezinme akışına uygun değildir.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-permission-2026-10-11.webp"><img src="/screenshots/webdav-key-permission-2026-10-11.webp" alt="Yeni API anahtarı formunda örnek WebDAV istemci etiketi ve Salt okunur, Yalnızca yükleme, Tam erişim izin seçenekleri." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>İzni göreve göre seçin. Yükleme testinde <strong>Tam erişim</strong> kullanılır. Listeleme/indirmeye <strong>Salt okunur</strong> yeter. <a href="/screenshots/webdav-key-permission-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

3. **Protokolü ve çalışma alanını sınırlayın.** **Kısıtlamalar ve geçerlilik süresi** bölümünü açın. **Nelere erişebilsin? → Protokoller** altında **Yalnızca seçtiklerim** seçip **WebDAV** seçeneğini işaretleyin; doğru **Çalışma alanı** seçin. Geçerlilik, adres, saat ve kullanım sınırlarını inceleyin; istemcide de geçerlidir.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp"><img src="/screenshots/webdav-key-restrictions-2026-10-11.webp" alt="API anahtarı kısıtlarında Yalnızca seçtiklerim, WebDAV ve örnek çalışma alanı seçili." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Örnek anahtar tek çalışma alanında <strong>WebDAV</strong> kullanır. Protokol ve çalışma alanı kısıtları ayrı seçimlerdir. <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

4. **Oluşturup özel olarak saklayın.** Özeti kontrol edip **Anahtar oluştur** düğmesine basın. **Tamam** demeden tam anahtarı kopyalayın; yalnız bir kez gösterilir. Listedeki etiket ve ön ekle bağlantı kurulamaz. Tam akış için [API anahtarı yönetimi](/developers/api-key) bölümüne bakın.

## Adımlar: çalışma alanına bağlanın

1. **Çalışma alanı adresini kopyalayın.** **Entegrasyonlar → WebDAV** bölümünde **Uç nokta ve kimlik bilgileri** altındaki URL’yi yol ve son eğik çizgiyle tam kopyalayın. Kimlik alanı seçer; ad bölümü bağlantı etiketidir. `%20` gibi kodlanmış boşlukları koruyun.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-endpoint-2026-10-11.webp"><img src="/screenshots/webdav-endpoint-2026-10-11.webp" alt="WebDAV sayfasında örnek çalışma alanı uç noktası ve e-posta/API anahtarıyla doğrulama yönergeleri." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Şu an seçili çalışma alanının</strong> adresini kopyalayın. Kullanıcı adı e-postanız, parola API anahtarınızdır. <a href="/screenshots/webdav-endpoint-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

2. **İstemcide bağlantı penceresini açın.** Cyberduck’ta **Open Connection** ve **WebDAV (HTTPS)** seçin. Sürümünüzde **WebDAV (HTTP/SSL)** yazıyorsa güvenli seçenek odur. [Cyberduck WebDAV belgesi](https://docs.cyberduck.io/protocols/webdav/) HTTPS doğrulamasını açıklar.
3. **Adres ve erişim bilgilerini girin.** Tam URL kabul ediyorsa yapıştırın. Ayrı alanlar varsa aşağıdakileri kullanın. Cyberduck’ta yol **Server** değil ayrı **Path** alanına girilir.

| Alan | Girilecek değer |
| --- | --- |
| Protocol | WebDAV over HTTPS |
| Server | `api.dosya.dev` |
| Port | `443` |
| Path | Kopyalanan URL’de sunucudan sonraki her şey, `/webdav/mount/…/` dâhil |
| Username | API anahtarı sahibi hesabın e-postası |
| Password | Tam `dos_…` API anahtarı |

**Anonymous Login** kapalı kalsın. Hesap veya paylaşım parolası yerine API anahtarı kullanın. Bu bilgisayar için uygunsa istemcinin özel erişim bilgisi alanına kaydedin.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Cyberduck WebDAV HTTPS penceresinde ayrı Server, Port, Username, maskeli Password ve Path alanları." width="1040" height="750" loading="lazy" decoding="async" /></a>
  <figcaption>Yerel pencere <strong>Server</strong> ve <strong>Path</strong> alanlarını ayırır. Görüntü yerel örnek sunucu kullanır. Kendi adresinizde <strong>api.dosya.dev</strong>, <strong>443</strong> bağlantı noktası ve kopyalanan yolu kullanın. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

4. **Bağlanıp sonucu inceleyin.** **Connect** düğmesine basın; giriş penceresi gelirse aynı e-posta/API anahtarını girin. Normal çalışma alanı kökünde **All**, **Documents**, **Videos**, **Images**, **Shared** ve **Deleted** görünür. Gerçek klasör ağacını ve yükleme hedefini **All** içinden seçin.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-collections-2026-10-11.webp" alt="Bağlı Cyberduck istemcisinde örnek çalışma alanı kökünde All, Deleted, Documents, Images, Shared ve Videos listeleniyor." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>Normal kökte altı koleksiyon listelenir. Yazılabilir klasör ağacı için <strong>All</strong> açın; diğer beşi salt okunur görünümdür. <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: örnek aktarımı doğrulayın

1. **All içinde hedef seçin.** Normal çalışma alanı kökü için **All** veya altındaki doğru klasörü kullanın. Anahtar ve rol izin veriyorsa örnek klasör oluşturabilirsiniz. Bağlantı kökü ve beş akıllı görünüm yükleme hedefi değildir.
2. **Örneği yükleyin.** Cyberduck **File → Upload…** ile benzersiz adlı örnek dosyayı seçip bitmesini bekleyin. İlk testte mevcut adın üzerine yazmayın.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-files-2026-10-11.webp" alt="Cyberduck’ta All içinde webdav-upload-check.txt, 58 bayt boyutu ve ayrı WebDAV checks klasörü." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>Yüklenen örnek, <strong>All</strong> kökünde <strong>webdav-upload-check.txt</strong> adı ve 58 bayt boyutuyla görünür. <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

3. **dosya.dev’de doğrulayın.** Aynı alan/klasörde **Dosyalar** bölümünü açın. Gerekirse yenileyip ad ve boyutu doğrulayın. WebDAV **All**, normal çalışma alanı ağacıdır; web’de bulunması gereken ek klasör değildir.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-destination-2026-10-11.webp"><img src="/screenshots/webdav-destination-2026-10-11.webp" alt="Dosyalar’da yerel WebDAV istemcisinin yüklediği aynı webdav-upload-check.txt örneği." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Dosyalar’da <strong>aynı çalışma alanı ve hedefi</strong> kontrol edin. Örnek, WebDAV All üzerinden normal köke yüklendi. <a href="/screenshots/webdav-destination-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

4. **İndirilen kopyayı kontrol edin.** İstemciyle ayrı yerel konuma indirin; kendi kopyanızı açın. Başka iş için bağlantıya güvenmeden beklediğiniz dosyayı doğrulayın.

## Beklenen sonuç

İstemci doğru çalışma alanı klasörlerini gösterir. Gerekli izinlerle örnek hem **All** ağacında hem **Dosyalar** listesinde görünür; indirilen kopya kaynakla eşleşir.

Bağlantıyı kesmek dosyaları kaldırmaz veya anahtarı geçersiz kılmaz. Gerektiğinde kayıtlı adres/erişim bilgisiyle yeniden bağlanın. WebDAV tek başına masaüstü senkronizasyon çifti veya çevrimdışı kopya sağlamaz. Amaç buysa [masaüstü klasör senkronizasyonuna](/desktop/sync-folder) bakın.

## Klasörle sınırlı anahtarlar ve diğer sınırlar

Tek çalışma alanıyla sınırlı anahtarda **Klasör seç…** seçerseniz klasör bağlantı kökü olur. Alt öğeler doğrudan görünür; normal **All** ve akıllı koleksiyonlar yoktur. Çalışma alanının kopyalanan adresini kullanın; klasör adını yeni kökün üstündeymiş gibi eklemeyin. Bu anahtarlar WebDAV/S3 ağ geçidinde çalışır, REST API/SFTP’de reddedilir. Kök klasörü çöp kutusuna taşımak geri yüklenene kadar bağlantıyı durdurur.

Anahtar izinleri rolün izinlerini genişletmez. Giriş başarısı yükleme, klasör oluşturma, taşıma veya silme iznini kanıtlamaz. Geçerlilik, protokol, adres, etkin saat, kullanım ve çalışma alanı depolama alanı sınırları da geçerlidir.

Yukarıdaki akış Cyberduck içindir. Finder/Explorer farklı kontroller ve davranış kullanır; [WebDAV bağlama kılavuzu](https://dosya.dev/tutorials/mount-your-storage-with-webdav/) ve [protokol belgesine](https://dosya.dev/developer/webdav/) bakın.


## Aktarım davranışı ve kurtarma sınırları

Yeni WebDAV PUT **201**; aynı yoldaki dosyayı değiştirme **204** döndürüp yeni dosya.dev sürümü oluşturur. İkisinde de ETag bulunur. Ad çakışması zararsız yinelenen dosya kontrolü değildir; üzerine yazma onayından önce hedefi doğrulayın. Çalışma alanı ayarı değiştirmediyse geçmiş 10 sürümdür; ücretsiz sahiplerin eski sürümleri yedi günlük saklama taramasına tabidir. Yalnız geçmişteki yedek kalıcı bağımsız kopya değildir.

WebDAV yüklemede **Content-Length** gerekir. Yoksa **411** ve **Content-Length header is required**; gövde uzunluğu farklıysa 400 döner. Üst klasör yoksa PUT **409 Parent folder does not exist** bildirir. Çalışma alanı uzantı ilkesi, dosya boyutu ve kota, açık anahtar/rol bayt sınırlarıyla birlikte uygulanır. Boyut reddi 413, yetersiz alan 507 olabilir. Değerler mevcut ilkenizden gelir; evrensel boyut sözü değildir.

GET tek bayt aralığını **206** ve **Content-Range** ile destekler; geçersiz aralık **416** verir. Bayttan önce erişim/indirme izni ve kilit denetlenir. Her indirme akışı eşzamanlı aktarım sınırında yer tutabilir ve günlük veri çıkışı hakkından tüketebilir; HEAD veya gövdesiz 304 dosya indirme değildir. İstemci bir dosyaya paralel aralık akışları açıyorsa eşzamanlı dosyaları azaltmak akış eşzamanlılığını azaltmayabilir. Açık sınır reddediyorsa paralel aktarım/aralık isteklerini azaltın.

Ücretsiz/ücretli planlar kullanabilir. Planın istek sayısı/eşzamanlılık sınırı WebDAV girişinde uygulanmaz; açık anahtar/rol sınırları ve günlük plan çıkışı geçerlidir. Bağımsız istek sınırları **hesap başına dakikada 600 istek** ve **IP başına 1.200** olur. 429, **Retry-After** içerebilir; hızlı yeniden bağlanmak yerine bekleyin. Giriş başarısı saat veya adres koşulunu aşmaz.

WebDAV tam erişim istemcisiyle silmek bulut işlemidir. Uygun dosya ve klasör ağaçları çöp kutusuna taşınır; paylaşım bağlantıları iptal olur. Rol yalnız kendi dosyanızı silmenize izin verebilir; karışık yükleyenlerin klasörü reddedilebilir. Çöp baytları kalıcı silmeye kadar yer kullanır. Sahibin geçerli planı otomatik saklamayı ücretsiz planda yedi, diğerlerinde 30 gün yapar; cron eşikten sonra işler. Kalıcı silme geri alınamaz; geri yüklemek eski paylaşım URL’sini oluşturmaz. **Deleted** salt okunurdur. Kurtarma/kalıcı silme için dosya.dev çöp kutusu kontrollerini kullanın.

## Tam bağlantı retleri

| Durum ve yanıt | Kontrol edilecekler |
| --- | --- |
| 401 **Unauthorized**, `WWW-Authenticate: Basic realm="dosya.dev"` ile | Eksik/bozuk Basic, yanlış sahip e-postası, geçersiz/süresi dolmuş/iptal anahtar veya WordPress site anahtarı. E-posta harf büyüklüğünden bağımsızdır; tam parola `dos_` ile başlamalı. |
| Doğrulamada 500 **Internal Server Error** | Erişim bilgisi hizmeti arızası yanlış paroladan farklıdır; geçerli anahtarı değiştirmeden bekleyin. |
| 403 **This API key is not permitted to use WebDAV** | Protokol listesinde WebDAV yoktur. |
| 403 **This API key is pinned to a different workspace** | Bağlantının çalışma alanı anahtarın çalışma alanı sınırıyla eşleşmez. |
| 403 **Not a member of this workspace** | Anahtarın yanı sıra üyelik gerekir. |
| 403 **This API key is anchored outside your permitted folder** | Anahtar kökü ile üyenin dar klasör sınırı uyumlu değildir. |
| 403 **This API key's anchor folder is no longer available** | Seçili klasör kaldırılmış/çöptedir. İzinli kökü geri yükleyin veya doğru kapsamlı yeni anahtar oluşturun. |
| 403 **This role is not permitted to use WebDAV** | Sahip/yöneticiden WebDAV erişimi isteyin. |
| 403 **API key scope 'read' cannot upload files** | Salt okunur tutun veya uygun kapsamlı ayrı yükleme anahtarı oluşturun. |
| 423 **Locked** | Dosya, üst klasör veya hedef kilitli. Üzerine yazmayı denemek yerine kilidi dosya.dev’de çözün. |

Giriş önce yol/ayar ve IP sıklığını, ardından doğrulama, protokol, anahtar koşulları/kullanımı, hesap sıklığı, çalışma alanı/üyelik/kök klasör ve rolü; sonra yöntemin dosya izinlerini denetler. Bir hatayı düzeltmek ayrı geçerli kısıtı açığa çıkarabilir. Görülemeyen gizli kaynak ve alt öğeler yok sayılır; yol tahmini erişimi genişletmez.

## Sorun giderme

**Parola tekrar isteniyor veya Unauthorized geliyor.** Sahip e-postası ve tam anahtarı kullanın. Süre/iptal durumunu kontrol edin; etiket veya ön ek yetmez. Kayıp anahtarı **Profil → API anahtarları** bölümünden değiştirin, istemciyi güncelleyin ve eskisini uygun biçimde geçersiz kılın.

**Forbidden geliyor.** **İzin**, **Protokoller**, **Erişim** ve rolün WebDAV iznini kontrol edin. Çalışma alanıyla sınırlı anahtar başka çalışma alanına bağlanamaz. Adres/saat koşulu geçerli anahtarı da reddeder. Rol değişecekse sahip veya yöneticiye başvurun.

**Listeleme çalışıyor, yükleme çalışmıyor.** Normal bağlantıda **All** veya alt klasörü kullanın. **Documents**, **Videos**, **Images**, **Shared** ve **Deleted** salt okunur. Anahtarın Salt okunur olup olmadığını, yükleme iznini, hedef kilidini/sınırını kontrol edin. Eksik üst klasör önce oluşturulmalıdır.

**All yok, tek klasörün altı var.** Anahtar veya çalışma alanı üyeliğinin klasörle sınırlı olup olmadığını kontrol edin. Klasör köktür; kendi listesinde olmaması beklenir.

**Sunucu veya çalışma alanı bulunamıyor.** Doğru çalışma alanının entegrasyon sayfasından mevcut adresi kopyalayın. Yalın sunucu veya ad tahmini yerine kimlik ve tam yolu koruyun. Bakım veya istek sıklığı sınırında belirtilen süreyi bekleyin.

**Sertifika uyarısı var.** Durun; kopyalanan HTTPS adresini ve sunucuyu kontrol edin. Üretime bağlanmak için açıklanamayan uyarıyı aşmayın. İletiyi özel destek için kaydedin.

**Başarılı görünüyor ama hedef yok.** İki arayüzde çalışma alanı/klasörü kontrol edin, listeleri yenileyip aktarım sonucunu inceleyin. Yalnız bağlantı veya tamamlanma iletisine değil gerçek hedefe ve indirdiğiniz kopyaya bakın.

Sürerse [özel desteğe](https://app.dosya.dev/support) istemci/sürüm, protokol, işlem ve hatayı iletin. Tam API anahtarı, parola alanı, doğrulama başlığı ve özel dosya adlarını paylaşılan görüntülerden çıkarın.

## Sık sorulan sorular

### Hesap parolamı mı kullanırım?

Hayır. Kullanıcı adına e-postanızı, parolaya tam API anahtarını girin. Anahtar WebDAV’a izin vermelidir.

### Documents veya Images içine yükleyebilir miyim?

Normal çalışma alanı bağlantısında kök koleksiyonlar salt okunur. **All** veya altındaki doğru klasöre yükleyin.

### İstemciyi tek klasörle sınırlayabilir miyim?

Evet. Anahtarı oluştururken çalışma alanı ve klasör seçin. O klasör kök olur; çalışma alanının genel koleksiyonları gösterilmez.

### Vault da bağlanır mı?

Hayır. WebDAV normal çalışma alanı dosyalarını sunar. Vault için kendi akışını kullanın.

## İlgili kılavuzlar

- [API anahtarı yönetimi](/developers/api-key)
- [Dosya ve klasör yükleme](/uploading/files-and-folders)
- [Eski sürümü geri yükleme](/files/version-history)
- [WebDAV protokol başvurusu](https://dosya.dev/developer/webdav/)
- [WebDAV nedir, ne zaman kullanılır?](https://dosya.dev/blog/what-is-webdav/)
