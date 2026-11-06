---
{
  "articleId": "hc-wordpress-copy-detected-warning",
  "locale": "tr",
  "revision": 1,
  "title": "WordPress kopya algılama uyarısına müdahale edin",
  "summary": "WordPress kopya uyarısında klonu belirleyin, yeni yedekleri durdurun. Devam etmesi gereken kurulumu bağlayarak sorunu çözün.",
  "category": "integrations",
  "articleSlug": "wordpress-copy-detected-warning",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/pages/api/wp/sites/[id]/heartbeat.ts, apps/api/src/pages/api/wp/backups/index.ts, apps/wordpress/src/Wp/Connector.php, apps/web/src/pages/integrations/wordpress.tsx, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php kaynaklarıyla yerel olarak incelendi. “WordPress kopya algılama uyarısına müdahale edin” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "WordPress kopya algılandı uyarısı",
    "WordPress yedek ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "292a0612b7b9bf3f6210f9109ce9189ea92ac26f0dffb307a435c4beaf64c7a9"
}
---
dosya.dev WordPress kurulumunu kayıtlı parmak iziyle tanır. Aynı erişim bilgisi başka site veya ana URL bildirirse hizmet, klonun asıl yedek zincirine sessizce yazmasını önlemek için bağlantıyı **Kopya algılandı. Siteyi kontrol edin.** olarak işaretler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" alt="Dört panel: kopya uyarısı satırını kaydetme, asıl ile klonu ayırma, kopyalanmış erişim bilgisini kesme ve doğru sitenin ayrı klasörünü doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: kopya uyarısını kaydedin, asıl ile klonu ayırın. Kopyalanmış erişimi kesip doğru sitenin ayrı klasörünü doğrulayın. <a class="workflow-map-full" href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. dosya.dev üzerinde **Entegrasyonlar → WordPress** bölümünü açıp **Kopya algılandı. Siteyi kontrol edin.** satırını not edin. İki kurulumu da değiştirmeden site adını, URL’yi, alanı ve son yedeği kaydedin.
2. URL değişiminin bilinçli taşıma, hazırlık klonu veya beklenmedik veritabanı kopyasından mı kaynaklandığını belirleyin. İki kurulum aynı kayıtlı anahtarı tutmasın.
3. Bağlantıya sahip olmaması gereken kopyada zamanlanmış yedekleri duraklatın. Klon olduğundan şüphelenilen site durum bildirebilir ve başlayan yedeği bitirebilir. Ancak API her yeni yedek kaydını reddeder.
4. Devam edecek kurulumda **dosya Backup → dosya** bölümünü açın. Hâlâ okunabiliyorsa kopyalanmış erişim bilgisinin bağlantısını kesin. Kayıtlı dosya.dev yedekleri tutulur.
5. **Connect again** seçeneğini seçin. Doğru alanı onaylayıp yeni sınırlı bağlantı oluşturun. Yeniden bağlantı yeni sonekli klasör oluşturabilir; eski zinciri birleştirmez.
6. Doğru kurulumdan elle yedek alın. Yeni site satırını ve klasörü doğrulayın. Ardından eski bağlantıyı tutma/kaldırmayı yeni kopyayı doğruladıktan sonra ayrı değerlendirin.

Kopya uyarısı erişim bilgisi/kimlik korumasıdır; ele geçirilme kanıtı değildir. Kopya beklenmedikse iki URL’yi ve son başarı zamanlarını koruyun.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="WordPress kopya uyarısı için dosya.dev WordPress eklentisi genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“WordPress kopya algılama uyarısına müdahale edin” başvurusu: dosya.dev WordPress eklentisi genel bakış sayfası. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yalnızca doğru WordPress kurulumu yeni erişim bilgisiyle yedek kaydedebilir. Önceki bulut yedekleri asıl klasöründe kalır. Yeni bağlantı klon verisini eski kayda sessizce eklemek yerine kendi zincirini başlatır.

## İlgili rehberler

- [WordPress yedeklerini yönetin](/integrations/wordpress-backups)
- [Yedek durumunu inceleyin](/integrations/wordpress-review-backup-status)
