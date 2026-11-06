---
{
  "articleId": "hc-wordpress-open-backup-folder",
  "locale": "tr",
  "revision": 1,
  "title": "WordPress sitesinin yedek klasörünü açın",
  "summary": "Bağlı sitenin doğru dosya.dev klasörünü açın. Üretilen yolu ve yedek dosyalarını doğrulayın; klasör kontrolü yoksa güvenle inceleyin.",
  "category": "integrations",
  "articleSlug": "wordpress-open-backup-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 kaynak incelemesi; üretimde klasör veya yedek değiştirilmedi. İddialar apps/web/src/pages/integrations/wordpress.tsx; apps/web/src/pages/integrations/wordpress.test.tsx; apps/api/src/pages/api/wp/sites/index.ts; apps/api/src/pages/api/wp/connect/authorize.ts; apps/api/src/lib/wp/names.ts; apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php; apps/wordpress/src/Wp/Admin/templates/partials/connect-card.php ile kontrol edildi. Görüntüler gerçek depolama verisi değil görev şeması ve genel bakış görselidir.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress yedek klasörü açma",
    "WordPress yedek işlemleri",
    "WordPress yedek klasörü",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f9625c1221b8312e624346babc19f130289b72d54c00df90562a00d8b5a8b4a"
}
---
Onaylanan her WordPress bağlantısı `WordPress Backups` altında kendi klasörünü alır. Benzer adlar yanlış yedek kümesine götürmesin diye bağlı site satırından açın.

<figure class="help-screenshot"><a href="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp" alt="Doğrulanmış WordPress site satırından o sitenin dosya.dev Dosyalar yedek klasörüne açılış sırası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Önce site adı ve sunucuyu eşleştirin. **Klasörü aç**, bağlantıya kayıtlı kök klasöre doğrudan gider. <a href="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Siteyi ilk onaylayan dosya.dev hesabıyla **Entegrasyonlar → WordPress** bölümünü açın.
2. **WordPress siteleriniz** altında kalın site adını ve küçük sunucu adını eşleştirin. Bu, üretim/hazırlık/klon karışıklığını önler.
3. Satırda **Klasörü aç** seçeneğini seçin. Yalnızca bağlı site kaydında `root_folder_id` varsa bulunur. O klasör seçili olarak Dosyalar açılır.
4. Gezinti yolunu ve klasör adını kontrol edin. Bağlantı `WordPress Backups/<site name> (<host>)` oluşturur. Çakışma başka sitenin dizinini kullanmaz; `(2)`, `(3)` veya uygun sonraki soneki alır.
5. Oradaki normal dosyaları inceleyin. İndirme/geri yüklemeden yedek zamanlarını ve boyutlarını WordPress **Backups** sekmesiyle karşılaştırın.
6. wp-admin içinde aynı hedef için **dosya Backup → dosya** bölümünü açıp **Open in dosya ↗** seçeneğini seçin. **Folder** bilgisi web hedefiyle uyuşmalıdır.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Bağlı site klasörü işlemine erişilen WordPress entegrasyonu genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>WordPress entegrasyonu genel görünümünden başlayın. Tekrarlı olabilecek site başlığıyla aramak yerine satırdaki hedefi kullanın. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Dosyalar seçilen WordPress sitesine atanmış kökü açar. Görünür yol incelediğiniz bağlantıyla eşleşir. Klasör açmak tek başına salt okumadır; yedek başlatmaz, WordPress geri yüklemez veya saklamayı değiştirmez.

## Klasörü aç yoksa veya yanlışsa

- **Klasörü aç** yoksa site listesi kök klasör kimliği almamıştır. Sayfayı yenileyip wp-admin **dosya Backup → dosya** içinde **The site's folder in dosya no longer exists. Connect the site again.** uyarısını kontrol edin.
- Başka alan üyesiyle oturum açtıysanız site görünmeyebilir. Sayfa, bağlantıyı kuran dosya.dev hesabının sitelerini listeler.
- Klasör silindiyse yeniden bağlanmak yeni sınırlı anahtar ve benzersiz adlı klasör oluşturur. Silinen dosyaları yeniden kuramaz.
- Sunucu veya site adı beklenmedikse indirme veya geri yüklemeye başlamadan durun. Bağlı siteler tablosundaki olası klon uyarısını çözün.

## İlgili rehberler

- [WordPress’i bağlayın](/integrations/wordpress-connect)
- [WordPress yedeklerini yönetin](/integrations/wordpress-backups)
