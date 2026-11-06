---
{
  "articleId": "hc-wordpress-connect",
  "locale": "tr",
  "revision": 1,
  "title": "WordPress sitesini bağlayın",
  "summary": "wp-admin içinden dosya Backup eklentisini bağlayın. İzinli alanı seçip siteyi onaylayın. Sınırlı yedek anahtarını, klasörü ve durumu doğrulayın.",
  "category": "integrations",
  "articleSlug": "wordpress-connect",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 kaynak incelemesi; üretim sitesi bağlanmadı. İddialar apps/wordpress/README.md; apps/wordpress/src/Wp/Plugin.php; apps/wordpress/src/Wp/Connector.php; apps/wordpress/src/Wp/Admin/Connect.php; apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php; apps/web/src/pages/connect/wordpress.tsx; apps/api/src/lib/wp/connect.ts; apps/api/src/lib/plans.ts; apps/api/src/pages/api/wp/connect/authorize.ts; apps/web/src/pages/connect/wordpress.test.tsx ile kontrol edildi. Şemalar üretim görüntüsü değil doğrulanmış kontrol ve sonuçları anlatır.",
  "related": [
    "hc-cloud-import-connect",
    "hc-contact-support"
  ],
  "keywords": [
    "WordPress yedeği",
    "WordPress bağlama",
    "WordPress entegrasyonu",
    "dosya yükleme"
  ],
  "sourceRevision": 7,
  "sourceHash": "c0ec17ca9752810ab1a19dba869e4ed76a3b5d2fa929e85f9d12b00974169ce8"
}
---
WordPress içinden dosya Backup eklentisini bağlayın, dış kopyaların yerini seçip siteye özel erişim bilgisini onaylayın. Bağlantı WordPress yönetici parolanızı istemez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" alt="dosya sekmesinden alan onayına ve Connected to dosya durumuna uzanan WordPress bağlantı haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sitenin dosya Backup ekranından başlayın. Tarayıcıda görünen sunucuyu ve alanı onaylayıp bağlantı kartına dönün. <a class="workflow-map-full" href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Bağlamadan önce

- WordPress 6.0 veya yenisi, PHP 7.4 veya yenisi, 64 bit PHP ve `mysqli` üzerinden MySQL/MariaDB gerekir. PHP ZIP uzantısı gerekmez.
- Tek sitede WordPress’te `manage_options` yetkisi olan bir rolle oturum açın. Çoklu sitede `manage_network_options` yetkisi olan ağ yöneticisi hesabını kullanın.
- Onaylayan dosya.dev hesabı seçili alanda klasörle sınırlanmamış üye olmalı; hem `create_folders` hem `upload_files` izinlerine sahip olmalıdır. Klasörle sınırlı üye site klasörünü alan köküne koyamaz.
- Plan, bağlı site sayısı üst sınırını ve saklama/koruma sınırlarını belirler: Free 1 site / 7 gün / 24 saat; Starter 3 / 30 / 72; Plus 10 / 90 / 168; Pro 25 / 180 / 336; Business sınırsız / 365 / 720. Bunlar plan sınırlarıdır; bağlantıya otomatik atanan ayarlar değildir. Yeni bağlantılarda saklama 7 gün, koruma 24 saat olarak başlar ve etkin planın sınırlarını aşmaz. Gerçek değerler için bağlı sitenin **Retention** ve **Protection** bilgilerine bakın.

## Adımlar

1. wp-admin içinde **dosya Backup** bölümünü açın, **dosya** sekmesinde **Connect to dosya** düğmesine basın.
2. dosya.dev oturum isterse aynı tarayıcıda tamamlayın. Kayıtlı bağlantı URL’sini tekrar kullanmayın: WordPress isteği 15 dakika tutar, tek seferlik yetkilendirme kodu 5 dakika geçerlidir.
3. **Siteyi dosya.dev'e bağla: _host_** başlığında site adını ve sunucuyu başlattığınız kurulumla karşılaştırın.
4. **Yedeklerin kaydedileceği çalışma alanı** altında doğru alanı seçin. Sayfa planın site sayısını, saklama günlerini ve değişmezlik saatlerini gösterir.
5. **İzin ver** düğmesine basın. dosya.dev `WordPress Backups/<site name> (<host>)` oluşturur. Ad varsa `(2)`, `(3)` veya uygun başka sonek kullanır.
6. wp-admin dönüşünde **Connected to dosya** durumunu arayın. Yedeklemeden hesap, alan, **Folder**, **Retention**, **Protection** bilgilerini doğrulayın.

Site anahtarı o sitenin yedek klasörüne yazabilir ve yedeklerini kaydedebilir. Alanın kalanına göz atamaz, yedeğin üzerine yazamaz veya korunan kopyayı silemez.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="WordPress’in yapıştırılan API anahtarı yerine İzin ver ile anahtar oluşturduğunu karşılaştırmak için dosya.dev Zapier sayfası." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Diğer entegrasyonlar API anahtarı sunabilir. WordPress özel **Connect to dosya** onayı kullanır; elle oluşturulmuş tam kapsamlı anahtar verilmemelidir. <a href="/screenshots/zapier-setup-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

wp-admin kartı **Connected to dosya** der. Seçili alanı ve site klasörünü tanımlar; **Open in dosya ↗** ve **Disconnect** sunar. İlk yedek sunucuda kalıp gösterilen klasöre ikinci kopyayı yükleyebilir.

## Bağlantı başarısızsa

- **Your plan's connected site limit is reached.** Kullanılmayan sitenin bağlantısını kesin veya sınırı daha yüksek bir plan seçin.
- **You don't have permission to back up a site into this workspace.** Alan yöneticisinden klasör oluşturma ve yükleme izni isteyin veya bunların bulunduğu alanı seçin.
- **This connect link expired or was already used. Start again.** Eklentinin **dosya** sekmesinden yeni istek başlatın.
- **This connect link does not match the request this site started. Start again.** Aynı wp-admin oturumunu ve en yeni sekmeyi kullanın. Durum tek isteğe aittir.
- **The site's folder in dosya no longer exists. Connect the site again.** Tekrar onay yeni klasör ve sınırlı anahtar oluşturur; silinen klasörü geri yüklemez.
- **Connecting was cancelled. Nothing was changed.** Yalnızca listelenen site ve alanı onaylamaya hazırken yeniden başlayın.

## İlgili rehberler

- [Bulut hesabı bağlayın](/integrations/connect-cloud-account)
- [Destekle iletişime geçin](/troubleshooting/contact-support)
