---
{
  "articleId": "hc-wordpress-plugin-update",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev WordPress eklentisini güncelleyin",
  "summary": "dosya.dev WordPress eklentisini güvenle güncelleyin. Veritabanı yükseltmesini doğrulayıp korunan zamanlamayı ve çalışma alanı bağlantısını deneyin.",
  "category": "integrations",
  "articleSlug": "wordpress-plugin-update",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/wordpress/dosya-backup.php, apps/wordpress/src/Wp/Plugin.php, apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/readme.txt, apps/web/src/pages/integrations/wordpress.tsx kaynaklarıyla yerel olarak incelendi. “dosya.dev WordPress eklentisini güncelleyin” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress eklenti güncelleme",
    "WordPress yedek sorun giderme",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "08b723e6491dbd3ca8bd029508f91a3bec9a407503bdf612cbe1bb2d2af65ae6"
}
---
Kaynakta mevcut sürüm dosya Backup 0.3.0 olarak tanımlıdır. Sürüm değişince iş tablosu kurulur/yükseltilir, ayarlar korunur. Hiç ayar kaydetmemiş bir sitede, beklenmedik günlük yedekler alınmaması için otomatik zamanlama kapalı kalır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" alt="Dört panel: ayar/bağlantı bilgilerini kaydetme, resmi paketi kurma, korunan zamanlama/alanı kontrol etme ve veritabanı deneme yedeğini tamamlama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: ayar ve bağlantı bilgilerini kaydedin, resmi paketi kurun. Korunan zamanlama/alanı kontrol edip veritabanı deneme yedeğini tamamlayın. <a class="workflow-map-full" href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Önce **dosya Backup → Schedule** içinde zamanlama, saat, yerel sayı, hariç tutma, güvenlik kopyası ve e-posta tercihlerini kaydedin. **dosya** sekmesinde bağlı alanı ve klasörü kaydedin.
2. Sunucunun hâlâ WordPress 6.0+, PHP 7.4+, 64 bit PHP ve MySQL/MariaDB gereksinimlerini karşıladığını doğrulayın. Kodu değiştirmeden kullanılabilir site yedeği alın.
3. Resmi `dosya-backup.zip` ile **Plugins → Add New → Upload Plugin** yolunu kullanın. Aynı paket sunuluyorsa normal güncelleme kontrolünü de kullanabilirsiniz. Güncelleme için eklenti verisi silmeyin.
4. Etkinleştirmeyi sonraki sürüm geçişinden ayırın. `PHP_INT_SIZE < 8` hatalı 64 bit olmayan PHP, desteklenmeyen veritabanı veya iş tablosu kurulumu gibi etkinleştirme hataları eklentiyi kapatıp `wp_die` ile durur. Normal `plugins_loaded` başlatmasında sürüm geçişi sırasında tablo hatası oluşursa başlatma hatası kaydedilir; eklenti o istek için boşta kalır.
5. **dosya Backup** bölümünü yeniden açıp kayıtlı zamanlama ve bağlantıyı doğrulayın. **Connection to dosya lost** varsa anahtarı yapıştırmak/kopyalamak yerine yeniden bağlanın.
6. Elle veritabanı yedeği alıp son rozeti/günlüğü inceleyin. Bu test sınırlı veriyle iş tablosunu, arşiv oluşturmayı ve mevcut bulut erişim bilgisini dener.

Devre dışı bırakma zamanlanmış ve kuyruktaki Action Scheduler kancalarını kaldırır. Otomatik yedek bekleniyorsa eklentiyi kapalı bırakmayın. Güncelleme eski yedeğin geri yüklenebildiğini doğrulamaz; önceki kopyayı tutun.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="WordPress eklenti güncellemesi için dosya.dev WordPress eklentisi genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“dosya.dev WordPress eklentisini güncelleyin” başvurusu: dosya.dev WordPress eklentisi genel bakış sayfası. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Güncel eklenti yüklenir, istenen kayıtlı ayarı korur ve kontrollü yedeği tamamlar. Sürüm geçişi yeni veritabanı sürümünü yalnızca iş tablosu kurulumu başarılı olunca kaydeder.

## İlgili rehberler

- [WordPress’i bağlayın](/integrations/wordpress-connect)
- [Yedekleri yönetin](/integrations/wordpress-backups)
