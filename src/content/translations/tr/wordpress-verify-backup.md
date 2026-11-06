---
{
  "articleId": "hc-wordpress-verify-backup",
  "locale": "tr",
  "revision": 1,
  "title": "Tamamlanmış WordPress yedeğini doğrulayın",
  "summary": "WordPress yedeğinin yerelde tamamlandığını doğrulayın. Yüklemeyi bulutta doğrulamadan ayırın; isterseniz yerel arşiv birimi bütünlüğünü kontrol edin.",
  "category": "integrations",
  "articleSlug": "wordpress-verify-backup",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Cli.php, apps/wordpress/src/Archive/VolumeReader.php, apps/api/src/pages/api/wp/backups/[id]/complete.ts, apps/wordpress/src/Wp/Admin/ListPayload.php kaynaklarıyla yerel olarak incelendi. “Tamamlanmış WordPress yedeğini doğrulayın” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "WordPress yedek doğrulama",
    "WordPress yedek ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "b4925cd8c4b95dbbbfc303d8ed6d7c8a470362a8bf135077b666b59a2962e6f7"
}
---
Tamamlanmış arşiv, başarılı yükleme ve bulutta doğrulama üç ayrı durumdur. Önce satır işlemlerine ve saklama rozetine bakın. Yerel arşiv birimi baytlarını doğrulamak için WP-CLI kullanın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" alt="Dört panel: tamamlanmış satırı eşleştirme, bulut rozetlerini ayırma, wp dosya verify ile yerel arşiv birimlerini kontrol etme ve denemelik sitede geri yükleme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: tamamlanmış satırı eşleştirin, bulut rozetlerini ayırın, wp dosya verify ile yerel birimleri kontrol edip denemelik sitede geri yükleyin. <a class="workflow-map-full" href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **dosya Backup → Backups** içinde saat, not, tür ve içerikle satırı bulun. Hatalı satırda Restore/Download yoktur; tamamlanmış yedek değildir.
2. Yerel tamamlanmayı doğrulayın. Normal satır boyut, arşiv birimi indirmeleri ve **Restore** sunar. **local**, kopyanın yalnızca bu WordPress sunucusunda olduğunu belirtir.
3. Bulut rozetini okuyun. **dosya · uploading** bitmemiştir. **dosya · not verified** yükleme tamamlanmasının kabul edilip her birimin doğrulanmadığını, **dosya · verified** bulut doğrulama onayını belirtir.
4. Komut satırı varsa tam yedek kimliğini kopyalamak için `wp dosya list`, sonra `wp dosya verify <backup-id>` çalıştırın. Her yerel birimin SHA-256 özetini ve arşiv yapısını kontrol eder.
5. **N volumes verified.** yalnızca yerel bütünlük kanıtıdır. **Volume N is missing or damaged.** ilk hatalı birimi belirtir. Bulut rozetini değiştirmez.
6. Kurtarma güveni için satırı ve dayandığı yedekleri koruyup denemelik kurulumda kontrollü geri yükleyin. Doğrulama geri yüklenen uygulamanın doğru çalıştığını kanıtlamaz.

Bulut tamamlama en fazla 2.000 arşiv birimi ve 2.000 başvuruyu doğrular. Dosyaların etkin ve doğru klasörde olduğunu kontrol eder; boyutlarını da doğrular. Yalnızca aynı sitenin yüklenmiş/doğrulanmış yedeklerine başvuru kabul eder.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="WordPress yedek doğrulama için dosya.dev WordPress eklentisi genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Tamamlanmış WordPress yedeğini doğrulayın” başvurusu: dosya.dev WordPress eklentisi genel bakış sayfası. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yedek kullanılabilir tamamlanmış yerel satır, net bulut durumu ve WP-CLI çalıştırıldıysa yerel bütünlük kanıtı taşır. Kopyanın yalnızca yerel, yüklenmiş ama doğrulama bekleyen veya bulutta doğrulanmış olduğunu bilirsiniz.

## İlgili rehberler

- [WordPress yedeklerini yönetin](/integrations/wordpress-backups)
- [Yedek durumunu inceleyin](/integrations/wordpress-review-backup-status)
