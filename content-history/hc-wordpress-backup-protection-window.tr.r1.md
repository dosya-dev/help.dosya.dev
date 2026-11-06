---
{
  "articleId": "hc-wordpress-backup-protection-window",
  "locale": "tr",
  "revision": 1,
  "title": "WordPress yedek korumasını anlayın",
  "summary": "WordPress yedeğinin kilidinin açılacağı kesin zamanı okuyun. Hangi site anahtarının kısıtlandığını anlayıp korunan bulut yedeğini silmeden önce bekleyin.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-protection-window",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/backups/[id]/complete.ts, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/Ajax.php, apps/wordpress/src/Jobs/LocalStore.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php ve apps/api/src/pages/api/wp/connect/exchange.ts kaynaklarıyla yerel olarak incelendi. “WordPress yedek korumasını anlayın” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "WordPress yedek koruma süresi",
    "WordPress yedek ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "7a9b4ad07083365bcb7dd8d6fed02a91334a2ceef5195da30994e4d65e235ba7"
}
---
Tamamlanan her bulut WordPress yedeği `locked_until` zamanı alır. Zaman gelecekteyken site anahtarı korunan kopyayı silemez veya değiştiremez. Backups satırında **🔒 until …** görünür.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" alt="Dört panel: kayıtlı satırı ve dosya rozetini doğrulama, bulut klasör kilit saatini süren site anahtarı yol kısıtlarından ayırma ve yerel silme ayrımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: kayıtlı satırı ve dosya rozetini doğrulayın. Bulut klasör kilit saatini devam eden site anahtarı yol kısıtlarından ve yerel silmeden ayırın. <a class="workflow-map-full" href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. wp-admin içinde **dosya Backup → Backups** bölümünü açın. Bulut yedeğinin satırını oluşturma saati ve notuyla bulun.
2. Dışarıda saklandığını doğrulayın: **dosya · not verified** veya **dosya · verified** görünmelidir. **local** satırında dosya.dev koruma süresi yoktur.
3. **🔒 until …** rozetini ve ipucunu okuyun. Saat, WordPress site saat dilimindedir; yalnızca bulut yedek klasörü kilidinin ne zaman dolduğunu belirtir. Site anahtarının yol kısıtları sonra da sürer. Sürenin dolması değiştirme/silme yolu vermez.
4. Bu süreyi dosya.dev bulut kontrolü sayın. WordPress sunucusundaki ayrı arşivi kilitlemez. Rozet, başvurulan önceki yedeklerin klasörleri hakkında bilgi vermez.
5. Süre hâlâ gelecekteyse kopyayı yerinde bırakın. Site bağlantısını kesmek anahtarını iptal eder ama saklanan yedekleri tutar. Mevcut kilidi kısaltmaz.
6. wp-admin **Delete** işlemini bulut kilidinden ayırın. Yerel klasörü kaldırır ve yalnızca daha yeni yerel bağımlıları kontrol eder. Rozetin dolmasını beklemez; korunan bulut klasörünü silmez.

Yeni bağlantı şu anda 24 saat korumayla başlar. Plan modeli daha yüksek koruma üst sınırları sunar. Ancak bağlantı için belirleyici değerler satır süresi ve dosya sekmesindeki **Protection** bilgisidir.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="WordPress yedek koruması için dosya.dev WordPress eklentisi genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“WordPress yedek korumasını anlayın” başvurusu: dosya.dev WordPress eklentisi genel bakış sayfası. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Satır bulut yedek klasörünün kilidinin açılacağı kesin zamanı gösterir. Site erişim bilgisi bulut klasörünü erkenden değiştiremez. Yerel wp-admin silme ayrı işlemdir. Bulut koruma saatine değil yerel artımlı bağımlılıklara uyar.

## İlgili rehberler

- [WordPress yedeklerini yönetin](/integrations/wordpress-backups)
- [Yedek durumunu inceleyin](/integrations/wordpress-review-backup-status)
