---
{
  "articleId": "hc-wordpress-review-backup-status",
  "locale": "tr",
  "revision": 1,
  "title": "WordPress yedek durumunu inceleyin",
  "summary": "Yüklemeyi tamamlanmış doğrulama sanmadan her bağlı sitenin son yedeğini, kayıtlı baytlarını, uyarısını ve koruma süresini okuyun.",
  "category": "integrations",
  "articleSlug": "wordpress-review-backup-status",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 kaynak incelemesi; üretim yedeği başlatılmadı/değiştirilmedi. İddialar apps/web/src/pages/integrations/wordpress.tsx; apps/web/src/pages/integrations/wordpress.test.tsx; apps/api/src/pages/api/wp/sites/index.ts; apps/api/src/pages/api/wp/sites/[id]/backups.ts; apps/api/src/lib/wp/types.ts; apps/api/src/lib/plans.ts ile kontrol edildi. Şemalar gerçek hesap görüntüsü değil açıklayıcı görseldir.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress yedek durumunu inceleme",
    "WordPress yedek işlemleri",
    "WordPress yedek durumu",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "576a8656618e9be311ec194b3883f5de457837aaa12a7e71d35a06d4c40e1a06"
}
---
WordPress entegrasyonu, siteyi bağlayan hesaba siteler arası durum görünümü verir. Kurtarma için wp-admin açmadan eski, hatalı, doğrulanmamış veya korunan yedekleri bulun.

<figure class="help-screenshot"><a href="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp" alt="dosya.dev WordPress sayfasında Site, Son yedekleme, Kaydedilen ve Durum sütunlarıyla durum incelemesi." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Tüm satırı okuyun. Güncellik, bayt sayısı ve koruma durumu farklı soruları yanıtlar; birlikte kontrol edilmelidir. <a href="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Bağlantıyı onaylayan dosya.dev hesabında oturum açıp **Entegrasyonlar → WordPress** bölümünü açın.
2. **WordPress siteleriniz** altında **Site** adı ve sunucuyla satırı bulun. En fazla 20 site yüklenir. Fazlaysa **_total_ siteden 20 tanesi gösteriliyor.** der.
3. **Son yedekleme** bilgisini okuyun. **Henüz yok** dönen yedek yok, **Yükleniyor…** en yeni iş sürüyor demektir. **Tamamlanamadı** ne zaman olduğunu içerir. Başarılı satır göreli zaman ve `full, <size>` veya `incremental, <size> new` gösterir.
4. **Kaydedilen** değerini karşılaştırın. Dönen geçmişin ilk yüklenmiş/doğrulanmış yedeğinin toplam baytları gösterilir. **Yok** kopya bulunamadı, **Bilinmiyor** o sitenin yedek isteği başarısız demektir.
5. Boyuttan bağımsız **Durum** bilgisini okuyun. **Henüz yedek yok**, **Son yedekleme yapılamadı**, **Kopya algılandı. Siteyi kontrol edin.**, **Koruma sonu: _date and time_**, **Bağlı**, **Bilinmiyor** olabilir.
6. Üst plan satırını kontrol edin: **Planınızdaki sınır: _limit_. Kullanılan: _count_ · _days_ gün saklama · _hours_ saat koruma**. Boyutlar ikili bayt biçiminde, koruma sonu kesin yerel tarih/saatle gösterilir.
7. İnceleme gerekiyorsa sitenin wp-admin **dosya Backup → Backups** ekranını açın. Web görünümü bilerek yedek başlatmaz, geri yüklemez, indirmez veya silmez.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Bağlı siteler durum tablosunu bulmak için dosya.dev WordPress entegrasyonu genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Genel görünüm hesap genelindeki site tablosuna götürür. Yedek işlemleri her sitenin WordPress yönetiminde kalır. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Sitenin en yeni yedeğinin durumunu, kayıtlı kopya baytlarını ve tutulan yedeğin hâlâ koruma altında olup olmadığını söyleyebilirsiniz. Yeşil **Bağlı** tek başına en yeni yüklemenin doğrulandığını iddia etmez.

## Olağandışı durumları yorumlayın

- **Bilinmiyor** değerinin **Son yedekleme**, **Kaydedilen** veya **Durum** altında görünmesi, sitenin listelenip yedeklerinin yüklenemediğini belirtir. Bir kez yenileyin. Sürerse wp-admin ve günlüğü inceleyin.
- **Kopya algılandı. Siteyi kontrol edin.**, yedek durumundan önceliklidir. Kopya kurulumun asıl kimlikle yüklemesine izin vermeden uyarıyı inceleyin.
- **Koruma sonu: _date_**, dönen yedeklerdeki en ileri kilit sonunu kullanır. O aralıkta sınırlı site anahtarı korunan bulut kopyasını değiştiremez/silemez.
- **Son yedekleme yapılamadı**, önceki tamamlanmış yedeği silmez. WordPress günlüğünde hatayı bulun. Yeniden denemeden eski satırı doğrulayın.

## İlgili rehberler

- [WordPress’i bağlayın](/integrations/wordpress-connect)
- [WordPress yedeklerini yönetin](/integrations/wordpress-backups)
