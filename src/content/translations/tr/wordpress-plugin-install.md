---
{
  "articleId": "hc-wordpress-plugin-install",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev WordPress yedek eklentisini kurun",
  "summary": "Resmi ZIP ile dosya Backup eklentisini kurun. Varsayılan zamanlamayı inceleyip alanı bağlayın. Güvenmeden önce ilk bulut yedeğini doğrulayın.",
  "category": "integrations",
  "articleSlug": "wordpress-plugin-install",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 kaynak incelemesi; üretim hesabı veya yerel istemci kurulumu yapılmadı. İddialar src/lib/wordpress-integration.ts; src/pages/integration/wordpress.astro; apps/wordpress/dosya-backup.php; apps/wordpress/bin/build; apps/wordpress/src/Wp/Plugin.php; apps/wordpress/src/Wp/SettingsSchema.php; apps/wordpress/src/Wp/Scheduler.php; apps/wordpress/src/Wp/Connector.php; apps/wordpress/src/Wp/SiteKeyStore.php; apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php; apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php; apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php; apps/wordpress/src/Wp/Admin/templates/partials/status-card.php; apps/wordpress/src/Wp/Admin/AdminPage.php; apps/wordpress/assets/js/backups.js; apps/api/src/lib/wp/connect.ts; apps/api/src/lib/wp/site-auth.ts; apps/api/src/lib/plans.ts; apps/api/src/pages/api/wp/connect/authorize.ts; apps/wordpress/tests/unit/Wp/ConnectorPkceTest.php; apps/wordpress/tests/unit/Wp/SettingsSchemaTest.php; apps/wordpress/src/Wp/Admin/Ajax.php; apps/wordpress/src/Wp/Admin/Connect.php; apps/api/src/pages/api/wp/connect/exchange.ts; apps/wordpress/src/Wp/Admin/ViewModel/RunningCard.php ile kontrol edildi. Dış istemci işlemi https://wordpress.org/documentation/article/manage-plugins/; https://developer.wordpress.org/plugins/cron/ üzerinden kontrol edildi. Açık/koyu şemalar ekran görüntüsü değil belgelenen kontrolleri ve sonuçları gösterir. 2026-10-23 dar kontrolü: sodium_crypto_secretbox yoksa apps/wordpress/src/Wp/SiteKeyStore.php::seal plain: değeri döndürür. apps/wordpress/src/Wp/Admin/templates/dosya.php şifrelenmemiş anahtar uyarısını gösterir. Anahtar saklama metni bu koşulu korur; asıl tam inceleme tarihi tutuldu.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress bulut yedek eklentisi kurma",
    "dosya-backup.zip kurulum",
    "WordPress 6.0 PHP 7.4 gereksinimleri",
    "Connect to dosya bağlantısı",
    "WordPress yedek doğrulandı",
    "WordPress yedek zamanlaması"
  ],
  "sourceRevision": 6,
  "sourceHash": "973039d6af2e1191bb13731a39f0e33ea7b83b7e726e9428af8c17f5c97582d8"
}
---
WordPress içinde resmi ZIP ile **dosya Backup 0.3.0** eklentisini kurun. Sunucu dışı kopya istiyorsanız siteyi dosya.dev hesabına bağlayın. Kurulum, yetkilendirme ve ilk yedek ayrı kontrollerdir. Hesap olmadan yerel yedek alınabilir; bulut yüklemesi site bağlantısı ister.

## Siteyi kontrol edip indirin

**WordPress 6.0+**, **PHP 7.4+**, **64 bit PHP**, **mysqli üzerinden MySQL veya MariaDB bağlantısı** gerekir. Eklenti kurma/etkinleştirme izni olan WordPress yönetici hesabını kullanın. Çoklu sitede ağ yönetiminden kurun/yönetin. dosya.dev yönetim sayfası çoklu sitede `manage_network_options`, tek sitede `manage_options` kullanır. ZIP işleminden önce barındırma hizmeti kapalı eklenti yüklemelerini açmalıdır.

[dosya-backup.zip](https://dosya.dev/downloads/wordpress/dosya-backup.zip) indirin. Benzer adlı arama sonucu yerine resmi elle kurulum paketini kullanın. WordPress yüklemesi için ZIP sıkıştırılmış kalsın. Üst klasör `dosya-backup`, içinde `dosya-backup.php` ve paketlenmiş iş zamanlayıcısı vardır.

İlk etkinleştirme, sitenin WordPress saat diliminde **her gün 03:00** yedeğini açar. Yalnızca elle istiyorsanız hemen **Schedule** sekmesini inceleyin. Varsayılanlar **3 yerel yedek**, **64 MiB** arşiv birimleri, geri yükleme güvenlik kopyası ve hata e-postasıdır. Başarı e-postası kapalıdır. Yerelde **1–30** yedek, **16–256 MiB** arşiv birimi seçilebilir. Bunlar bulut saklamadan ayrıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" alt="WordPress kurulumu: dosya-backup.zip yükleyip açın, Schedule sekmesini inceleyin, dosya.dev hesabına bağlanıp ilk bulut yedeğini doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Etkinleştirme varsayılan zamanlamayı başlatır. Connected to dosya kartı, dosya · verified yedeğinden ayrı kontroldür. <a class="workflow-map-full" href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: kurup etkinleştirin

1. WordPress wp-admin **Plugins → Add New Plugin** (bazı sürümlerde **Add New**) ve **Upload Plugin** ekranını açın.
2. `dosya-backup.zip` seçip **Install Now** düğmesine tıklayın. Kurulumu bekleyip **Activate Plugin** seçeneğini seçin. Çoklu sitede karşılık gelen ağ etkinleştirmesini kullanın.
3. **dosya Backup** menüsünü açın. Yedekten önce bağlanacaksanız önce **Schedule** sekmesini kontrol edin; kurulum bitene kadar otomatik yedekleri kapatın. Yoksa bağlantıdan önce yalnızca yerel yedek çalışabilir.
4. Eklenti listesinde sürümü doğrulayın. Etkinleştirme başarısızsa aynı arşivi tekrar kurmak yerine tam gereksinimi düzeltin.

İki etkinleştirme hatası **dosya Backup needs 64-bit PHP.** ve **dosya Backup needs a MySQL or MariaDB database connection.** olur. Bunlar eklentiyi kullanılabilir bırakmaz, kapatır. Barındırma hizmetinden PHP mimarisini/veritabanını düzeltmesini isteyin. Bozuk/eksik ZIP veya hatalı zamanlayıcı bağımlılığını yeni resmi paketle değiştirin.

## Siteyi bulut depolamaya bağlayın

1. **dosya Backup → dosya** içinde **Connect to dosya** düğmesine tıklayın. dosya.dev tarayıcı sayfasında oturum açıp site URL’sini/adını ve alanı inceleyin.
2. Üyeliğinizin **Klasör oluştur** ve **Dosya yükle** yapabildiği alanı seçin. Klasörle sınırlı üye kökte site klasörü oluşturamaz. Yerel/özel site adresi geçerli bulut bağlantı URL’si değildir.
3. Siteyi onaylayıp wp-admin içine dönün. Yetkilendirme sitenin PKCE isteğiyle korunan tek kullanımlık kod kullanır. Hesap API anahtarını WordPress içine yapıştırmazsınız. PHP sodium varsa özel erişim bilgisi site güvenlik anahtarlarıyla şifrelenir. Yoksa anahtar şifrelenmeden saklanır ve uyarı gösterilir.
4. Kartta **Connected to dosya**, hesap/alan ve **Folder** bilgilerini doğrulayın. **Open in dosya ↗** hedefi inceletir.

WordPress bekleyen bağlantıyı **15 dakika** tutar. Onaydan sonra değişim kodu **5 dakika** geçerli ve tek kullanımlıdır. Akış kesilirse eski dönüşü tekrar göndermek yerine Connect to dosya üzerinden başlayın. dosya.dev site adresini, adını ve aldığınız yedekleri alır. Bunlar veritabanı ve site dosyaları içerebilir. Yüklemek istemediğiniz veriyi saklamadan önce hariç tutma veya şifreleme ayarlayın.

Her site yedek klasörüyle sınırlı, silme izinsiz erişim bilgisi alır. WordPress sunucusuna genel hesap çapında REST, WebDAV veya S3 erişimi vermez. Yedekler onaylı alanda **WordPress Backups** altında tutulur, dosya.dev depolaması tüketir. Geçerli hesap planı aşağıdaki bağlantı/bulut saklama/koruma üst sınırlarını koyar. Mevcut kart ayarlanmış değerleri gösterir.

| Plan | Bağlı siteler | En uzun saklama | Yükleme sonrası en uzun kilit |
| --- | ---: | ---: | ---: |
| Ücretsiz | 1 | 7 gün | 24 saat |
| Starter | 3 | 30 gün | 72 saat |
| Plus | 10 | 90 gün | 168 saat |
| Pro | 25 | 180 gün | 336 saat |
| Business | Sınırsız | 365 gün | 720 saat |

Bulut kilidi süre dolana kadar kendi hesabınızdan da üzerine yazmayı/silmeyi önler. Hemen silecekseniz gizli veriyle test yüklemeyin. **Your dosya plan does not allow another connected site.** iletisi yeniden denemeden bağlantı yeri açmayı veya plan değiştirmeyi gerektirir.

## İlk yedekle sonucu doğrulayın

**Backups** içinde **Back up now**, tüm site kontrolü için **Database and files** ve **Start backup** seçin. İlerlemeyi izlerken sayfayı açık tutun. Arka plan işi paketlenmiş Action Scheduler ile çalışır. Arka plan/geri döngü çalışmıyorsa açık yönetim sayfası da ilerletebilir. Kuyrukta iş olması baytların dosya.dev hedefine ulaştığını kanıtlamaz.

Tamamlanan satırın **Stored** durumunu inceleyin. **dosya · verified**, her arşiv biriminin doğrulandığını; **dosya · not verified**, yüklenip doğrulama beklediğini belirtir. Yerel satır sunucudadır. Yükleme hatalı veya alan doluysa sunucu dışı kurtarma kopyası değildir. Open in dosya ile hedefi kontrol edin. Güvenmeden önce bağımsız geri yükleme testi için indirilmiş yedek tutun.

**Schedule** içinde kapalı/günlük/haftalık seçip sonraki işi doğrulayın. WordPress zamanlaması sunucu/cron erişimine bağlıdır. 03:00 hedeftir, tamamlanma garantisi değildir. Hariç tutma, yerel saklama ve hata e-postasını inceleyin. Başka iş çalışıyorsa zamanlanan iş aralığı atlanır. Geri yükleme mevcut veritabanı/dosyaların üzerine yazabilecek ayrı yıkıcı işlemdir. Kurulumu doğrulamak için Restore kullanmayın.

## Kurulum sorununu çözün

| İleti/durum | Çözüm |
| --- | --- |
| **This connect link expired or was already used. Start again.** | wp-admin içinden yeni bağlantı başlatıp onaydan sonra hızla dönün. |
| **This connect link does not match the request this site started. Start again.** | Aynı site/tarayıcı isteğini kullanın; eski dönüşü bırakın. |
| **Could not reach dosya to finish connecting. Please try again.** | Sunucunun dış HTTPS erişimini kontrol edip yeniden başlayın. |
| Güvenlik anahtarları değişince **Connection to dosya lost** | Connect again düğmesine tıklayın. Yeni salt değerleri eski şifreli anahtarı açamaz; bulut yedekleri güvendedir. |
| **The site's folder in dosya no longer exists. Connect the site again.** | Klasörü kimin kaldırdığını inceleyip yeniden bağlanın. |
| Yönetim işleminde **Session expired** | Yeni oturum ve işlem doğrulama değeri için wp-admin oturumunu yeniden açın veya sayfayı yeniden yükleyin. |
| İş takıldı veya yükleme hatalı | **Log** bölümünü okuyun. Yerel disk, zamanlayıcı/cron ve ağı kontrol edip yeni işten önce gerçek satırı inceleyin. |

## Yükseltme, devre dışı bırakma ve kaldırma

Elle ZIP yükseltmeden önce çalışan yedek tutun. Yeni resmi ZIP’i aynı Plugins ekranından yükleyip WordPress içinde mevcut eklentiyi değiştirmeyi onaylayın. Kod iş tablolarını sürüme göre yükseltir; ayarlar ve bağlantı korunur. Hiç ayarı kaydedilmemiş eski kurulum yalnızca güncellemeyle yeni kurulumun günlük zamanlamasını almaz.

Devre dışı bırakma zamanlanmış yedekleri ve kuyruktaki adımları kaldırır. Ayarlar, iş verisi ve bağlantı kalır. Yeniden etkinleştirme kayıtlı zamanlamayı açar. **Disconnect**, erişilebiliyorsa bulut bağlantısını iptal eder ve yerel anahtarı unutur. Açık yükleme iptal edilmeye çalışılır. Onay **Backups already stored in dosya are kept.** der. Uzak iptal dosya.dev hedefine ulaşmadıysa bağlı siteyi oradan da inceleyin.

Eklenti kodunu silmek ayar/iş tabloları veya yedekler için özel kaldırma temizliği yapmaz. Kod kaldırma ve veri silmeyi ayırın. Önce bağlantıyı kesin, kurtarma kopyası tutun. Sonra yerel/bulut yedekleri ve kilitlerini açıkça yönetin. Sunucu kaybolursa sırf eklenti bir zamanlar etkindi diye yerel yedekler kurtulmaz.

## Beklenen sonuç

WordPress dosya Backup eklentisini etkin gösterir. Zamanlama isteğinize uyar, ilk bulut kopyası seçili alanda doğrulanmış görünür. Yalnızca kurulum doğrulanmış yedek değildir.

## İlgili rehberler

- [WordPress sitesini bağlayın](/integrations/wordpress-connect)
- [WordPress yedeklerini yönetin](/integrations/wordpress-backups)
