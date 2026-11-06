---
{
  "articleId": "hc-wordpress-disconnect-site",
  "locale": "tr",
  "revision": 1,
  "title": "WordPress sitesinin bağlantısını güvenle kesin",
  "summary": "WordPress sitesinin sınırlı anahtarını iptal edin. Sonraki bulut yüklemelerini durdurup kayıtlı yedekleri koruyun; gerektiğinde güvenli yeniden bağlantıyı anlayın.",
  "category": "integrations",
  "articleSlug": "wordpress-disconnect-site",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 kaynak incelemesi; üretim sitesinin bağlantısı kesilmedi. İddialar apps/web/src/pages/integrations/wordpress.tsx; apps/web/src/pages/integrations/wordpress.test.tsx; apps/api/src/pages/api/wp/sites/[id]/disconnect.ts; apps/api/src/pages/api/wp/sites/[id]/disconnect.unit.test.ts; apps/wordpress/src/Wp/Connector.php; apps/wordpress/src/Wp/Admin/AdminPage.php; apps/wordpress/assets/js/dosya.js; apps/wordpress/src/Wp/SiteKeyStore.php ile kontrol edildi. Görseller doğrulanmış karar akışını gösterir. 2026-10-23 dar kontrolü: apps/wordpress/assets/js/dosya.js, wp-admin için window.confirm kullanır. apps/web/src/pages/integrations/wordpress.tsx ise Cancel/Disconnect düğmelerini çizer. Onay adımı yüzeye göre ayrıldı; asıl tam inceleme tarihi korundu.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress site bağlantısını kesme",
    "WordPress yedek işlemleri",
    "WordPress site anahtarını iptal etme",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "b4cbdf67ff31ed04a3f2c6af9c79d3f774e39eef64753b8adec26ca670c5e1a7"
}
---
Bağlantı kesme sitenin sınırlı dosya.dev anahtarını iptal eder, sonraki bulut yüklemelerini önler. Önceden saklanan yedek, klasör, veritabanı kaydı ve etkin koruma kilitleri yerinde kalır.

<figure class="help-screenshot"><a href="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp" alt="Siteyi tanıma, tutulan yedekleri inceleme, onaylama ve erişimi iptal etme üzerinden güvenli WordPress bağlantı kesme yolu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Onaylamadan kurtarılabilir kopyaları doğrulayın. Bağlantıyı kesmek seçili sitenin erişimini kaldırır ama önceki bulut yedeklerini bilerek tutar. <a href="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Erişiminize uygun kontrolü seçin. Bağlantıyı kuran hesap dosya.dev **Entegrasyonlar → WordPress** ekranını, WordPress yöneticisi o kurulumun **dosya Backup → dosya** ekranını kullanabilir.
2. Önce tam site adını ve sunucuyu doğrulayın. Buluttan kurtarma önemliyse klasörü açıp kullanılabilir en az bir kopyayı doğrulayın.
3. dosya.dev içinde **İşlemler: _site_** menüsünü açıp **Bağlantıyı kes** seçeneğini seçin. **_site_ için dosya.dev bağlantısı kesilsin mi? dosya.dev'de kayıtlı yedekler korunur.** uyarısını okuyun. wp-admin içinde **Disconnect** düğmesine basıp site uyarısını okuyun.
4. Web üzerinde bağlantıyı korumak için **İptal**, ilerlemek için **Bağlantıyı kes** seçeneğini seçin. wp-admin içinde tarayıcı onayını iptal edin veya kabul edin. Düğmeler eklentiden değil tarayıcıdan gelir.
5. Web uygulamasında **Sitenin bağlantısı kesildi** ve `_site_ is no longer connected. Its backups are kept.` bildirimlerini bekleyin. Satır etkin listeden kaldırılır.
6. wp-admin sayfası istek sonrası yenilenir. Kart **Store copies in dosya** ve **Connect to dosya** durumuna döner.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Site satırı menüsünde Bağlantıyı kes işlemini sunan WordPress entegrasyonu genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Web yolu belirtilen satırın bağlantısını keser. wp-admin kendi site erişim bilgisiyle kendisinin bağlantısını da kesebilir. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

API anahtarı silinir, önbellek kaydı geçersiz kılınır, site kaydı bağlantısı kesilmiş olur. Mevcut bulut yedek kayıtları, dosyalar, klasörler ve kilitler korunur. WordPress sunucusundaki yerel yedeklere dokunulmaz.

Erişim bilgisi iptali geri alınamaz. Yeniden bağlamak yeni site anahtarını yetkilendirir; başka benzersiz sonekli klasör oluşturabilir. Tutulan dizini kullandığını varsaymak yerine yeni **Folder** bilgisini doğrulayın.

## Hata ve kurtarma davranışı

- dosya.dev içinde **Bağlantı kesilemedi**, sunucunun iptali doğrulamadığını belirtir. Pencere durumunu tutup bağlantıyı kontrol ettikten sonra yeniden deneyin.
- wp-admin önce açık bulut yüklemesini iptal etmeyi ve uzaktan bağlantıyı kesmeyi dener. Sonra uzak çağrı başarısızsa bile yerel anahtarı temizler. **Store copies in dosya** görünürse yeni bulut kopyası beklemeden yeniden bağlanın.
- Sonra **This site was disconnected from dosya.dev** görünürse **Connect again** seçeneğini seçin. Yükleme duraklamışken kayıtlı yedekler güvendedir.
- Bağlantı kesmek WordPress yerel zamanlamasını iptal etmez. **Schedule** sekmesinde **Automatic backups** ayarını **Off** yapana kadar işler yalnızca sunucu yedeği üretmeye devam edebilir.

## İlgili rehberler

- [WordPress’i bağlayın](/integrations/wordpress-connect)
- [WordPress yedeklerini yönetin](/integrations/wordpress-backups)
