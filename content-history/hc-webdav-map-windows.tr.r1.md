---
{
  "articleId": "hc-webdav-map-windows",
  "locale": "tr",
  "revision": 1,
  "title": "Windows’ta dosya.dev WebDAV sürücüsü bağlayın",
  "summary": "HTTPS WebDAV URL’sini Windows Dosya Gezgini’ne bağlayın. WebClient sınırlarını ve doğru ağacı, uyumluluğun test edildiğini varsaymadan doğrulayın.",
  "category": "integrations",
  "articleSlug": "webdav-map-windows",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihli yerel kaynak incelemesi: apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/path-resolver.ts; apps/api/src/lib/webdav/methods/propfind.ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/lib/repo/repo-d1/files.ts. Windows sürücü bağlantısı test edilmedi. Harita kaynaklı adımları gösterir; Windows arayüzü değildir. Resmî başvurular: https://learn.microsoft.com/en-us/iis/publish/using-webdav/using-the-webdav-redirector; https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows; https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features; https://docs.cyberduck.io/cyberduck/bookmarks/.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "Windows WebDAV sürücüsü bağlama",
    "WebDAV bağlı sürücü işlemleri",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "789ec750f0aa2b2340257ab1da427195fe6aca27acc04f0c35a3d3ba5b275708"
}
---
Windows Dosya Gezgini, **WebClient** hizmeti ve yönlendiricisi varsa HTTPS WebDAV adresi bağlayabilir. Tam dosya.dev URL’si ve parola olarak API anahtarı kullanın. Microsoft WebClient’ı kullanımdan kaldırılacak olarak işaretledi; yerleşik yol Windows kurulumuna/ilkesine bağlıdır. Yönlendirici yoksa [Cyberduck](/integrations/webdav-cyberduck) kullanabilirsiniz.

Yöntem, Microsoft WebDAV belgesiyle güncel Dosya Gezgini kontrollerini birleştirir. Windows’ta dosya.dev ile test edilmedi. Harita süreç şemasıdır; Windows pencere görüntüsü değildir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-light-href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-dark-href="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-map-windows-process-2026-10-14.webp" alt="WebClient kontrolü, HTTPS URL bağlama, e-posta/API anahtarı girişi ve All ağacını doğrulama Windows WebDAV akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bağlama uzak sürücü bağlantısı oluşturur. Önemli bulut dosyalarını açmadan All hedefini test edin. <a class="workflow-map-full" href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-light-href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-dark-href="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Windows bağlantısını hazırlayın

Doğru çalışma alanında **Entegrasyonlar → WebDAV** bölümünü açın. **Uç nokta ve kimlik bilgileri** altından yolu ve son eğik çizgiyi içeren tam URL’yi kopyalayın. Tanıtım sayfası, paylaşım bağlantısı veya yalın sunucu yerine `https://api.dosya.dev/…` kullanın.

**Profil → API anahtarları → Yeni API anahtarı** bölümünde özel anahtar oluşturun. Listeleme için **Salt okunur**, yükleme/yönetim için **Tam erişim** seçin. **Kısıtlamalar ve geçerlilik süresi → Protokoller → Yalnızca seçtiklerim → WebDAV** seçip doğru **Çalışma alanı** seçimini sabitleyin. **Anahtar oluştur** işleminden sonra tam değeri kopyalayın. Çalışma alanı rolünüz ayrıca WebDAV ve işlemlere izin vermelidir.

Windows’ta **Services** içinde **WebClient** hizmetini inceleyin. Varsa ama durmuşsa ilke izin verdiğinde yönetici başlatabilir. Yoksa veya devre dışıysa her sürümde var sanmak yerine başka HTTPS WebDAV istemcisi kullanın. Microsoft [özellik bildiriminde](https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features) kullanımdan kaldırılacak olarak listeler.

## Adımlar: Dosya Gezgini’nde sürücü harfi bağlayın

1. **File Explorer → This PC** bölümünü açın. **More (…) → Map network drive** veya **This PC** sağ tık menüsünü kullanın. [Microsoft yönergeleri](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows) bu kontrolleri açıklar.
2. Boş **Drive** harfi seçin. **Folder** alanına tam yollu HTTPS WebDAV URL’sini yapıştırın. [WebDAV yönlendirici yöntemi](https://learn.microsoft.com/en-us/iis/publish/using-webdav/using-the-webdav-redirector) bu sihirbazda web URL’sini belgeler.
3. Varsa **Connect using different credentials** kullanın. **Reconnect at sign-in** isteyip istemediğinizi belirleyin. Yeniden bağlanmayı ister ama süresi biten anahtar, ağ veya ilke engelleyebilir.
4. **Finish** düğmesine basın. Kullanıcı adına anahtar sahibinin tam e-postasını, parolaya tam `dos_…` API anahtarını girin. Windows veya dosya.dev hesap parolası kullanmayın. Ortak bilgisayarda kaydetmeyin.
5. Sürücüyü açın. Normal bağlantıda gerçek ağaç için **All** klasörüne girin. **Documents**, **Videos**, **Images**, **Shared**, **Deleted** salt okunur. Klasörle sınırlı anahtar alt öğeleri doğrudan gösterir.

**Add a network location**, harf yerine adlı konum oluşturur. **Map network drive** için gerekmez; ikisini karıştırıp harf atandığını varsaymayın. Sihirbaz HTTPS URL’sini kabul etmiyorsa SMB adresi tahmin etmek yerine durup Cyberduck kullanın.

## Beklenen sonuç: uzak konumu doğrulayın

Önce bilinen küçük dosyayı açın; ayrı yerel dizine bir kopyasını indirip bayt boyutunu ve içeriğini karşılaştırın. Tam erişim ve yükleme izniyle **All** veya izinli klasöre benzersiz geçici metin kopyalayın. Bitmesini bekleyip aynı çalışma alanında **Dosyalar** bölümünü yenileyin; adı, boyutu ve indirilen içeriği doğrulayın.

Explorer bulut dosyalarına erişir. Sürücü bağlantısı çevrimdışı senkronizasyon oluşturmaz. Düzenleyicide mevcut uzak adı kaydetmek içeriği değiştirebilir; davranışı önce geçici dosyada test edin. Geçmişin saklama sınırı vardır; bağımsız asıllar tutun. Silme çöp kutusuna taşıyıp paylaşım bağlantılarını geçersiz kılabilir. Kalıcı olarak silinen kopyalar kurtarılamaz.

## Windows sınırları ve hatalar

Microsoft varsayılan **FileSizeLimitInBytes** değerini aktarım için **50.000.000 bayt**, koleksiyon özelliklerinin **FileAttributesLimitInBytes** değerini **1.000.000 bayt** belgeler. Bunlar Windows ayarıdır; dosya.dev depolama hakkı değildir. Küçük test büyük dosya/listeyi kanıtlamaz. Yönetici kayıt defterini değiştirmeden önce Cyberduck deneyin.

Belgelenen **BasicAuthLevel** varsayılanı **1**, Basic’e yalnız HTTPS’te izin verir. **0** kapatır. E-posta/API doğrulamasında HTTPS’i koruyun. **2**, şifresiz HTTP’ye de izin verir; gerekmez. Yerel ilke belgelenenden farklı olabilir.

| Belirti | Kontrol |
| --- | --- |
| **System error 67** / **The network name cannot be found** | WebClient ve tam HTTPS URL’sini kontrol edin. Yanlış anahtara kanıt saymayın. |
| **System error 5** / **Access is denied** veya tekrar giriş | Anahtar sahibinin tam e-postasını ve anahtarını girin; süre, WebDAV ve rol erişimini kontrol edin. |
| Yalnız küçük dosyalar çalışıyor | Windows aktarım/koleksiyon sınırlarına bakıp özel istemciyle deneyin. |
| Göz atılıyor ama köke kopyalanmıyor | All veya sınırlı hedefe girin; salt okunur görünüm yazmayı reddeder. |
| dosya.dev’den **429**, **413**, **423**, **507** | Windows doğrulamasını değiştirmek yerine bekleme, boyut, kilit veya depolama reddini izleyin. |

Yönlendirici belgesi eski Windows sürümlerine yöneliktir. Güncel kontrol adları ve kullanımdan kaldırma bildirimi ayrı kaynaklıdır; hiçbiri cihazınızda dosya.dev uyumunu test etmiş sayılmaz. Gerekirse tam yerel hatayı ve zamanı kaydedin.

## Bulut dosyalarını silmeden bağlantıyı kesin

İşiniz bitince This PC içinden sürücüyü ayırın. Z: olarak oluşturduğunuzda `net use Z: /delete` alternatiftir. Windows girişi kaydettiyse ilgili kaydı **Credential Manager → Windows Credentials** ile kaldırın. Sonraki kullanımı engellemek için dosya.dev’de özel API anahtarını geçersiz kılın. Bunlar yüklenen dosyayı silmez; bulut silmesini ayrı tutun.

## İlgili kılavuzlar

- [Cyberduck WebDAV kurulumu](/integrations/webdav-cyberduck)
- [WebDAV sınırları ve kurtarma](/integrations/webdav)
