---
{
  "articleId": "hc-wordpress-full-vs-incremental",
  "locale": "tr",
  "revision": 1,
  "title": "Tam ve artımlı WordPress yedeklerini anlayın",
  "summary": "Tam ve artımlı WordPress yedeklerini ayırın. Bağımlılık zincirini ve sonraki geçerli işin neden yeniden tam yedek olabileceğini öğrenin.",
  "category": "integrations",
  "articleSlug": "wordpress-full-vs-incremental",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/wordpress/src/Jobs/BackupJob.php, apps/wordpress/src/Remote/RemoteStore.php, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/ListPayload.php, apps/api/src/pages/api/wp/backups/[id]/complete.ts kaynaklarıyla yerel olarak incelendi. “Tam ve artımlı WordPress yedeklerini anlayın” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "WordPress tam ve artımlı yedek",
    "WordPress yedek ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "f47366e7dee2ad56cf70fd703578bfe1d58cda4b37f4778380693bb9fbc3fb70"
}
---
Tam yedek seçili tüm veritabanı ve dosya içeriğini yazar. Artımlı yedek önceki kayıtlı arşiv birimlerinin değişmemiş satırlarını kullanıp yalnızca değişen veriyi yazar. Bu yüzden başvurduğu yedeklere bağımlıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" alt="Dört panel: tamamlanan satırları karşılaştırma, yeni baytı geri yükleme boyutundan ayırma, başvurulan zinciri koruma ve bağımlı yedek silme reddini okuma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: tamamlanan satırları karşılaştırın, yeni baytı geri yükleme boyutundan ayırın, zinciri koruyup bağımlı yedek silme reddini okuyun. <a class="workflow-map-full" href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **dosya Backup → Backups** bölümünü açıp iki tamamlanmış işin **Type**, **Contents**, **Size**, **Stored** sütunlarını karşılaştırın.
2. Artımlı satırın **incremental, 38 MB new** gibi içerik ipucunu okuyun. Ana boyut geri yükleme kümesidir; ipucu yeni yazılan bölümdür.
3. İlk bağlı yedek tam olur. Yalnızca veritabanı, yalnızca yerel veya kullanılabilir önceki bulut içerik listesi olmayan işler de tam kalır.
4. Artımlı için eklenti önceki ve başvurulan her yedeği yüklenmiş/doğrulanmış görmeli, yerel arşiv birimlerini bulmalı ve tam temeli 30 günden genç tutmalıdır.
5. Eski yedek listelenemiyorsa satırda **dosya could not be reached to check the earlier backups, so this backup is a full one.** kaydedilir. Başvuru sınırını aşan zincir de tam başlar.
6. Temel yedeği silmeden işlem reddini kontrol edin. Liste silmeyi kapatıp kaç yeni yedeğin ona bağlı olduğunu belirtir. Bağımlıları yalnızca zinciri kaldırmak istiyorsanız önce silin.

Yedek kapsamı ve türü farklıdır. **Database**, **Files**, **Database + files** içeriği anlatır. Tam/artımlı ayrımı kayıtlı arşiv birimlerinin eski veriyi kullanıp kullanmadığını belirtir.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Tam ve artımlı WordPress yedekleri için dosya.dev WordPress eklentisi genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Tam ve artımlı WordPress yedeklerini anlayın” başvurusu: dosya.dev WordPress eklentisi genel bakış sayfası. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Her satır geçerli yedek türünü ve yeni kaydedilen baytları belirtir. Tam yedeğe dönüldüğünde geçerli, bağımsız bir yedek oluşur. Artımlı yedek yalnızca başvurduğu yerel/bulut zinciri korundukça geri yüklenebilir kalır.

## İlgili rehberler

- [WordPress yedeklerini yönetin](/integrations/wordpress-backups)
- [Yedek durumunu inceleyin](/integrations/wordpress-review-backup-status)
