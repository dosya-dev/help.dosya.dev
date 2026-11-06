---
{
  "articleId": "hc-wordpress-backups",
  "locale": "tr",
  "revision": 1,
  "title": "WordPress yedeklerini yönetin",
  "summary": "İstenen kapsamda WordPress yedeği alın. Yerel ve dosya.dev durumlarını, günlük/indirmeleri okuyun. Kopyayı güvenle silmeden saklama kurallarını anlayın.",
  "category": "integrations",
  "articleSlug": "wordpress-backups",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 kaynak incelemesi; üretimde yedek, geri yükleme veya silme yapılmadı. İddialar apps/wordpress/src/Wp/Admin/templates/backups.php; apps/wordpress/src/Wp/Admin/templates/partials/status-card.php; apps/wordpress/src/Wp/Admin/templates/partials/backup-row.php; apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php; apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php; apps/wordpress/src/Wp/Admin/ListAssembler.php; apps/wordpress/src/Wp/Admin/Ajax.php; apps/wordpress/assets/js/backups.js; apps/wordpress/src/Wp/SettingsSchema.php; apps/wordpress/src/Jobs/BackupJob.php; apps/wordpress/tests/e2e/remote.sh ile kontrol edildi. Akış şemaları kaynakla doğrulanmış davranışı anlatır.",
  "related": [
    "hc-wordpress-connect",
    "hc-storage-usage"
  ],
  "keywords": [
    "WordPress yedek geçmişi",
    "WordPress bağlantısını kesme",
    "site yedeği",
    "dosya yükleme"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d634d6fb184ce5b719f02a2739e42b861e366fae254c6df5492044daeebdb21"
}
---
WordPress **Backups** sekmesinden veritabanı ve dosya, yalnızca veritabanı veya yalnızca dosya işi başlatın. Sunucunuzdaki kopyayı dosya.dev üzerindekinden ayırın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" alt="Kapsam seçimi, ilerleme, saklama rozetleri, günlükler ve güvenli silme kontrolleriyle WordPress yedek yönetim haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yedek içeriğini seçin, devam edilebilir işi tamamlayın. İndirme, geri yükleme veya kaldırmadan önce satırın **Stored** rozetini okuyun. <a class="workflow-map-full" href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. wp-admin içinde **dosya Backup** bölümünü açın. Yalnızca tek site yöneticisi (`manage_options`) veya çoklu site ağ yöneticisi (`manage_network_options`) kullanabilir.
2. **Backups** sekmesinde yeni işten önce kartı okuyun. **No backup yet**, **Backed up on this server**, **Uploading to dosya**, **Uploaded to dosya, not yet verified**, **Verified restorable** ayrı aşamalardır.
3. **Back up now** düğmesine basıp **What to back up** altında **Database and files**, **Database only** veya **Files only** seçeneklerinden birini seçin.
4. İsterseniz **Note (optional)** alanını doldurun. Eklenti en fazla 80 karakter tutar; notu oluşturma saatinin altında gösterir.
5. **Start backup** seçeneğini seçin. Aynı anda tek yedek veya geri yükleme çalışır. İş kısa, devam edilebilir adımlarda ilerlerken diğer başlatmalar kapanır.
6. Sonuç bildirimini bekleyip **Created** ve **Type** ile satırı bulun. Tabloda **Contents**, **Size**, **Stored** de vardır. Sayfa başına 20 satır, **Newer backups**/**Older backups** sayfalaması kullanılır.
7. **local** yalnızca bu sunucuda saklanır. Dış kopyaya güvenmeden **dosya · verified** durumunu tercih edin. **dosya · not verified**, **dosya · uploading**, **dosya · upload failed** dikkat ister.
8. **More actions** içinde **Download manifest**, numaralı `v0001.dosya` arşiv birimleri, **View log** veya **Delete** açın. Artımlı indirme önceki zinciri gerektirir. Taşıma için tam yedek kullanın.

İlk bulut yedeği tamdır. Önceki yüklenmiş zincir uygunsa sonraki işler artımlı olabilir; satırda `incremental, <size> new` yazar. Arşiv birimi boyutu varsayılan 64 MiB, geçerli aralık 16–256 MiB olur. Yerel saklama 1–30 yedektir. Başka kayıtlı değer yoksa Schedule seçenekleri 3, 5, 10’dur.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="WordPress yedek kontrollerinin bu entegrasyon sayfasında değil wp-admin içinde olduğunu hatırlatan Zapier API anahtarı ekranı." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Bu Zapier başvurusundan WordPress dosyası yönetmeyin. İş durumu, indirme, geri yükleme ve yerel silme için **dosya Backup → Backups** bölümüne dönün. <a href="/screenshots/zapier-setup-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Tamamlanan satır kapsamı ve bayt boyutunu belirtir. **Stored** rozeti kurtarılabilir kopyanın yerelde mi, aktarımda mı, yoksa dosya.dev tarafından doğrulanmış mı olduğunu söyler. Altta bu WordPress sunucusunda tutulan tüm yedek ve baytlar toplanır.

## Başarısız veya engelli işlemi çözün

- **Last backup failed: _cause_** önceki sağlam yedeği görünür tutar. **View log** seçeneğini seçin, nedeni düzeltip **Retry now** seçeneğini kullanın. Aynı kapsam tekrarlanır.
- **dosya connection lost, uploads paused**, yerel yedek olsa da dış aktarımın **Connect again** istediğini belirtir.
- **A backup or restore is running.** Başka yerel yedeği silmeden işi bekleyin.
- Kapalı **Delete**, seçili temele kaç yeni artımlının bağlı olduğunu belirtir. Önce bağımlıları kaldırın. Bu sayfadan silmek sunucu kopyasını kaldırır; dosya.dev kopyası kalır.
- WP-Cron site ziyaretinde başladığından otomatik işler seçilen saatten sonra çalışabilir. **Backup overdue** ancak 1,5 planlama aralığı geçince, tam bir iş fiilen kaçırılmışsa görünür.

## İlgili rehberler

- [WordPress’i bağlayın](/integrations/wordpress-connect)
- [Depolama kullanımını anlayın](/uploading/storage-usage)
