---
{
  "articleId": "hc-webdav-cyberduck",
  "locale": "tr",
  "revision": 1,
  "title": "Cyberduck’ı WebDAV ile bağlayın",
  "summary": "Cyberduck’ta doğru dosya.dev bağlantı alanlarıyla HTTPS yer imi kaydedin. All veya sınırlı kökü seçip iki yönde aktarımı doğrulayın.",
  "category": "integrations",
  "articleSlug": "webdav-cyberduck",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "İncelenen kaynaklar: apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/path-resolver.ts; apps/api/src/lib/webdav/methods/propfind.ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/lib/repo/repo-d1/files.ts; src/pages/developer/cyberduck.astro. Yerel istemci görselleri ve 58 baytlık Cyberduck testi, hc-webdav-connect içindeki 2026-10-11 yalıtılmış kaynak/macOS doğrulamasını korur. Yeni üretim veya Windows istemci doğrulaması yapılmadı. Resmî başvurular: https://docs.cyberduck.io/protocols/webdav/; https://docs.cyberduck.io/cyberduck/bookmarks/; https://docs.cyberduck.io/cyberduck/connection/.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "WebDAV Cyberduck bağlantısı",
    "protokol istemcisi iş akışları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "cce7d7c0ad43b1f8086646ee30ba14583d911df9fd3f757da92ba08b69290e8f"
}
---
Cyberduck’ı bulut depolamaya bağlamak için **Entegrasyonlar → WebDAV** adresiyle **WebDAV HTTPS** yer imi kaydedin. Giriş e-postanız ve API anahtarıdır. Normal bağlantı koleksiyon listesi açar; **All** yazılabilir klasör ağacıdır.

## Anahtarı ve adresi hazırlayın

Web’de hedef çalışma alanını seçip **Entegrasyonlar → WebDAV** bölümünü açın. **Uç nokta ve kimlik bilgileri** altındaki adresi `/webdav/mount/…/` yolu ve son eğik çizgiyle tam kopyalayın. Kimlik depolamayı seçer; son ad bağlantı etiketidir. Paylaşım URL’si WebDAV uç noktası değildir.

**Profil → API anahtarları → Yeni API anahtarı** bölümünde bilgisayarın Cyberduck bağlantısına **Ne için kullanılacak?** altında tanınır etiket girin. Göz atma/indirme için **Salt okunur**, aşağıdaki yükleme için **Tam erişim** seçin. **Yalnızca yükleme** klasör listeleyemez. **Kısıtlamalar ve geçerlilik süresi → Nelere erişebilsin? → Protokoller** altında **Yalnızca seçtiklerim** ve **WebDAV** seçip **Çalışma alanı** seçimini doğru çalışma alanına sabitleyin. **Anahtar oluştur** işleminden sonra **Tamam** demeden tam `dos_…` değerini kopyalayın. Ön ek yetmez; gizli değer tekrar gösterilmez.

Rol WebDAV ve istenen her dosya işlemine izin vermelidir. Tam erişim anahtarı üyenin çalışma alanı izinlerini genişletmez. Yer imi kaydetmeden geçerlilik, adres, etkin saat ve kullanım sınırlarını inceleyin.

<figure class="help-screenshot"><a href="/screenshots/webdav-endpoint-2026-10-11.webp"><img src="/screenshots/webdav-endpoint-2026-10-11.webp" alt="Örnek çalışma alanı adresi ve e-posta/API anahtarı yönergeleriyle WebDAV kurulumu." width="1160" height="850" loading="lazy" decoding="async" /></a><figcaption>Kopyalanan bağlantı yolu seçili çalışma alanına aittir. Cyberduck alanlarına ayırırken koruyun. <a href="/screenshots/webdav-endpoint-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: Cyberduck yer imi oluşturun

1. Cyberduck **Bookmarks** görünümünde **Bookmark → New Bookmark** kullanın. Güvenli **WebDAV (HTTPS)** seçeneğini seçin; **WebDAV (HTTP/SSL)** adlı sürümlerde bu HTTPS demektir. Bu adreste düz HTTP, FTP veya SFTP seçmeyin.
2. **Nickname** alanına çalışma alanı/bilgisayarı belirleyen ad girin. **Path** ve **Server** ayrı olacak şekilde şu değerleri girin.

| Yer imi alanı | Değer |
| --- | --- |
| Server | `api.dosya.dev` |
| Port | `443` |
| Username | Anahtar sahibinin dosya.dev e-postası |
| Sorulduğunda Password | Tam API anahtarı |
| Path | Kopyalanan uç noktada sunucu adından sonraki tam yol |
| Anonymous Login | Kapalı |

3. Kodlanmış karakterleri ve çalışma alanı etiketini koruyun. Tam URL kabul ediyorsa bağlanmadan oluşan Server/Path değerlerini kontrol edin. Anahtarı URL’ye veya yer imi adına koymayın.
4. Düzenleyiciyi kapatıp yer imini açın. Parola istemine API anahtarı girin. Yalnız kullanıcı hesabına güvendiğiniz bilgisayarda kaydedin. Cyberduck, macOS Keychain veya Windows Credential Manager kullanır. Yer imini silmek gizli değeri geçersiz kılmak değildir.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Cyberduck penceresinde ayrı HTTPS sunucusu, bağlantı noktası, kullanıcı adı ve yol; parola maskeli." width="1040" height="750" loading="lazy" decoding="async" /></a><figcaption>Doğrulanan pencere yerel test aktarımı kullanır. Gerçek yer iminde örnek sunucu yerine api.dosya.dev, 443 ve kopyalanan yolu kullanın. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Görüntü macOS Cyberduck 9.5.4 ile yalıtılmış güncel dosya.dev API’sinden alındı. Yerel test altı koleksiyon listeleyip 58 bayt aktardı; Windows veya üretim sertifikasını doğrulamadı. Gerçek bağlantı `api.dosya.dev` sertifikasını doğrulamalıdır. Anahtar vermeden sertifika/sunucu adı uyarısını araştırın.

## Doğru kökü seçin

Normal yer imi **All**, **Documents**, **Videos**, **Images**, **Shared** ve **Deleted** listeler. Yüklemeden **All** ve hedef klasörü açın. Kök ve diğer beş koleksiyon Tam erişimle bile salt okunurdur. **All** gerçek çalışma alanı ağacıdır; Dosyalar’ın içinde ek klasör değildir.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-collections-2026-10-11.webp" alt="Örnek bağlantıda All, Deleted, Documents, Images, Shared ve Videos koleksiyonlarını listeleyen Cyberduck." width="2200" height="1600" loading="lazy" decoding="async" /></a><figcaption>Cyberduck’ta yüklenebilir klasörler için All’a çift tıklayın. Deleted yalnız göz atma görünümüdür; geri yükleme kontrolü değildir. <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Anahtarda **Klasör seç…** varsa o klasör kök olur; altları hemen görünür ve All yoktur. Aynı kopyalanmış çalışma alanı URL’sini kullanın; kök klasör adını tekrar eklemeyin. Kökü çöp kutusuna taşımak geri yüklenene kadar engeller. Yalnız çalışma alanına sabitlemek klasör kökü seçildiği anlamına gelmez.

## Yükleme ve indirmeyi kontrol edin

1. `cyberduck-check-20261014.txt` gibi benzersiz adlı küçük yerel metin oluşturun. Aslı indirme hedefi dışında tutun.
2. **All** veya sınırlı kökte izinli klasör açın. **File → Upload…** ile örneği seçip Cyberduck’ın bitmesini bekleyin. İlk testte üzerine yazma isteminde durun.
3. Web tarayıcısındaki dosya listesini yenileyin. dosya.dev **Dosyalar** bölümünde aynı çalışma alanını ve klasörü açıp örnek dosyanın adını ve bayt boyutunu karşılaştırın. Tamamlanan aktarım tek başına doğru hedefi kanıtlamaz.
4. Buluttaki örneği ayrı yerel dizine indirin. Baytları dosya karşılaştırma veya SHA-256 aracıyla asılla eşleyin. Salt okunur yer iminde yüklemek yerine bilinen dosya kullanın.
5. Kapatıp kayıtlı yer imini açarak yolu doğrulayın. Çevrimdışı senkronizasyon değil çevrimiçi dosya bağlantısıdır.

## Beklenen sonuç

Yer imi doğru kökü açar; Cyberduck’tan indirilen test dosyası asılla eşleşir. Bulut kopyası aynı çalışma alanındadır. Yer imi kaydetmek çevrimdışı yedek oluşturmaz.

## Sınırlar ve sonuçlar

WebDAV ücretsiz/ücretli hesaplarda kullanılabilir. Depolama alanı, uzantı/boyut ilkesi ve açık rol/anahtar sınırları geçerlidir. Planın protokol sınırları girişte istek/eşzamanlılık saymaz; günlük indirme veri çıkışı yine geçerlidir. Ayrı sınırlar hesap başına dakikada 600, IP başına 1.200 istek kabul eder. **429** için **Retry-After** süresini bekleyip paralelliği azaltın. Tekrar bağlanmak sıklık sınırını düzeltmez.

Yeni yola yükleme 201; değiştirme 204 döndürüp yeni sürüm yazar. Çalışma alanı ayarı değiştirilmediyse geçmiş 10 sürümdür; ücretsiz sahiplerde yedi günlük tarama da uygulanır. Bilerek üzerine yazmadan bağımsız kopya tutun. İstemcide silme uygun öğeleri çöp kutusuna taşır, paylaşımları geçersiz kılar. Çöpte kullanım sürer; ücretsiz sahipte yedi, diğer planda 30 gün saklanır. Kalıcı silme geri alınamaz; geri yükleme eski paylaşım bağlantısını oluşturmaz.

## Asıl hatayı çözün

| Yanıt | Kurtarma |
| --- | --- |
| **401 Unauthorized** veya yeni parola istemi | Tam değer, sahip e-postası, süre ve iptali kontrol edin. WordPress site anahtarı WebDAV’a giremez. |
| Girişte **500 Internal Server Error** | Hizmeti bekleyin; geçerli anahtarın değiştiğini varsaymayın. |
| **403 This API key is not permitted to use WebDAV** | Protokol kısıtında WebDAV seçin veya yeni anahtar oluşturun. |
| **403 This role is not permitted to use WebDAV** | Çalışma alanı sahibi/yöneticisinden izin isteyin. |
| **403 This API key is pinned to a different workspace** | Yer imi yolunu anahtarın çalışma alanıyla eşleyin. |
| **411 Content-Length header is required** | Bayt uzunluğu gerekir; gönderen istemci modunu kullanın. |
| **409 Parent folder does not exist** | Yenileyip All veya kök altında gerçek hedef açın. |
| **423 Locked** | Yeniden denemeden dosya/klasör kilidini dosya.dev’de çözün. |
| **413** veya **507** | Boyut reddini veya boş alanı kontrol edin. Yer imini değiştirmek sınırı yükseltmez. |

Cyberduck yanıtı kendi hata penceresinde gösterebilir. Anahtarı gizleyip sayısal yanıt, ad ve zamanı kaydedin. Kök yükleme hatasında **All** açılmalıdır; yeniden bağlanmak salt okunur görünümü yazılabilir yapmaz.

## Bu bilgisayarın erişimini kaldırın

Oturumu kesin, gerekmiyorsa Cyberduck yer imini kaldırın. Kayıtlı erişim bilgisini ayrıca Keychain Access veya **Control Panel → User Accounts → Credential Manager → Windows Credentials** içinden silin. **Profil → API anahtarları** bölümünde özel Cyberduck anahtarını geçersiz kılın. Yer imini/anahtarı kaldırmak bulut dosyalarını tutar; dosya silmek ayrı bulut işlemidir.

## İlgili kılavuzlar

- [WebDAV bağlantısı ve protokol davranışı](/integrations/webdav)
- [API anahtarı kontrolleri](/developers/api-key)
