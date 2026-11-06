---
{
  "articleId": "hc-wordpress-backup-retention",
  "locale": "tr",
  "revision": 1,
  "title": "WordPress yedek saklama kurallarını anlayın",
  "summary": "Yerel yedek sayısıyla bulut geçerlilik tarihini karşılaştırın. Artımlı bağımlılıkları koruyup hangi WordPress kopyasının kullanılabilir kalacağını öğrenin.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-retention",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/src/Wp/Admin/templates/schedule.php, apps/wordpress/src/Jobs/LocalStore.php, apps/wordpress/src/Jobs/BackupJob.php, apps/wordpress/src/Remote/RemoteStore.php, apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/backups/[id]/complete.ts, apps/api/src/pages/api/wp/connect/exchange.ts kaynaklarıyla yerel olarak incelendi. “WordPress yedek saklama kurallarını anlayın” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "WordPress yedek saklama",
    "WordPress yedek ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "d714f9bd0ac27c0c5a5b69c33bc3c3b78e3e5955016798009a163bfec143b5fb"
}
---
WordPress yerel yedekleri sayıya, bulut yedekleri geçerlilik zamanına göre tutar. İlkeler bağımsızdır. Yerel temizleme dosya.dev kopyasının süresinin dolduğunu kanıtlamaz; bulut süresinin dolması da eklentinin yerel sayısını değiştirmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" alt="Dört panel: yerel tutma sayısı, sitenin bulut saklama süresi, başarılı yedek sonrası temizlik ve tam zinciri yeniden başlatan otomatik koşullar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: yerel tutma sayısını ve sitenin bulut saklama süresini okuyun. Başarılı yedek sonrası temizliği ve tam zinciri başlatan otomatik koşulları inceleyin. <a class="workflow-map-full" href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **dosya Backup → Schedule** altında **Keep on this server** değerini okuyun. Yerel sayı 1–30 olabilir. Yeni kurulumda varsayılan 3’tür.
2. **dosya** sekmesinde bağlı sitenin **Retention** bilgisini okuyun. Plan daha yüksek üst sınır sunsa bile mevcut sürümde yeni bağlantı 7 günle başlar.
3. **Backups** bölümüne dönüp her oluşturma saatini iki ilkeyle karşılaştırın. Bulut tamamlama, sitenin kayıtlı saklama günlerinden `expires_at` belirler.
4. Yerel temizlik beklemeden başarılı yedek alın. Yerel temizlik başarıdan sonra çalışır; tutulan artımlı yedeğin hâlâ başvurduğu eski yedeği korur.
5. Yedek sayısı sınırı aşıldı diye eski tam yedeği silmeyin. Yeni yedekler ona bağlıysa arayüz silmeyi reddeder, bağımlı sayısını belirtir.
6. Sonraki satır tamsa otomatik zincir başlangıcı sayın. Kullanılabilir önceki bulut içerik listesi yoksa, temel zincir en az 30 günlükse, önceki liste alınamıyorsa, gerekli yerel arşiv birimleri eksikse veya başvuru sınırı aşılmışsa eklenti tam yedeği seçer. wp-admin içinde tam yedeği zorlama kontrolü yoktur.

Yerel ayar eski tamamlanmış yedekleri yalnızca başarılı işten sonra kaldırır. Kaynakta API’nin `expires_at` ataması bulundu. Ancak o saniyede hemen fiziksel silmeyi garanti eden yerel üretim temizleme sözleşmesi yoktu.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="WordPress yedek saklama için dosya.dev WordPress eklentisi genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“WordPress yedek saklama kurallarını anlayın” başvurusu: dosya.dev WordPress eklentisi genel bakış sayfası. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Hangi kopyanın yerel sayıya uyduğunu, hangisinin bulut geçerlilik tarihi taşıdığını belirleyebilirsiniz. Gerekli artımlı temeller başvuruldukça yerelde kalır. Bulut kaydı son tarihi gösterir; tam fiziksel silme dakikası sözü vermez.

## İlgili rehberler

- [WordPress yedeklerini yönetin](/integrations/wordpress-backups)
- [Yedek durumunu inceleyin](/integrations/wordpress-review-backup-status)
