---
{
  "articleId": "hc-wordpress-status-load-error",
  "locale": "tr",
  "revision": 1,
  "title": "Yüklenmeyen WordPress yedek durumunda sorun giderin",
  "summary": "WordPress site listesi hatasını tek sitenin yedek listesi hatasından ayırın. Kanıtı koruyup sağlam sitelerin bağlantısını kesmeden yeniden deneyin.",
  "category": "integrations",
  "articleSlug": "wordpress-status-load-error",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/wordpress.tsx, apps/api/src/pages/api/wp/sites/index.ts, apps/api/src/pages/api/wp/sites/[id]/backups.ts, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php kaynaklarıyla yerel olarak incelendi. “Yüklenmeyen WordPress yedek durumunda sorun giderin” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress durum yükleme hatası",
    "WordPress yedek sorun giderme",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "982ad96605f6142742f5c2d0c2fe23b5f767fa41521176fd4a209e24d2265f19"
}
---
WordPress entegrasyonu siteler için tek istek, ardından görünen her site için yedek listesi ister. Üst düzey hata ve ayrıntısı bilinmeyen satırın nedenleri bu yüzden farklıdır. Aynı kurtarmayı tetiklememelidir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" alt="Dört panel: hesap uyarısını kaydetme, tek Bilinmiyor satırını ayırma, wp-admin kanıtını karşılaştırma ve arındırılmış hata yanıtını koruma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: hesap uyarısını kaydedin, tek Bilinmiyor satırını ayırın, wp-admin kanıtını karşılaştırıp arındırılmış hata yanıtını koruyun. <a class="workflow-map-full" href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Oturum açıkken **Entegrasyonlar → WordPress** bölümünü açıp tam uyarıyı kopyalayın. **WordPress siteleriniz yüklenemedi. Yeniden deneyin.**, site listesi isteğinin kendisinin başarısız olduğunu belirtir.
2. Tablo açılıyor ama bir satır **Bilinmiyor** veya boş ayrıntı gösteriyorsa site kimliğini ve URL’yi kaydedin. O sitenin yedek hatası bilinmeyen satıra çevrilir; diğerleri görünür kalır.
3. Tarayıcının çevrimiçi olduğunu doğrulayıp sayfayı bir kez yeniden yükleyin. Yalnızca durumu yenilemek için bağlantı kesmeyin; bu erişim bilgisini iptal eder, durumu yenilemez.
4. Hesap oturumunun süresini kontrol edin. Siteler yolu oturum yoksa **Sign in required**, eksik kayıtta **Site not found**, başka sahibin kaydında **You can only view your own sites** döndürür.
5. Aynı siteyi wp-admin içinde karşılaştırın. **dosya** sekmesi yerel anahtarın bağlı, okunamaz veya iptal edilmiş olduğunu gösterir. Yerel arşivin kaynağı Backups listesidir.
6. Yalnızca tek satır hatalıysa destek için istek durumunu ve yanıt gövdesini koruyun. Hepsi hatalıysa yeniden oturum açmadan üst uyarı, hesap, saat ve tarayıcıyı kaydedin.

Sayfa yalnızca ilk 20 sitenin ayrıntısını getirir. **N siteden 20 tanesi gösteriliyor.**, o görünümde yedeği istenmemiş ek etkin sitelerin olduğunu belirtir.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Yüklenmeyen WordPress yedek durumu için dosya.dev WordPress eklentisi genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Yüklenmeyen WordPress yedek durumunda sorun giderin” başvurusu: dosya.dev WordPress eklentisi genel bakış sayfası. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Sayfa hesabın etkin sitelerini ve en yeni yedek durumlarını getirir. Ya da kanıt hesap geneli site isteğiyle tek site yedek isteğinden hangisinin hatalı olduğunu belirler. Yenilemek için sağlam bağlantı iptal edilmez.

## İlgili rehberler

- [WordPress’i bağlayın](/integrations/wordpress-connect)
- [Yedekleri yönetin](/integrations/wordpress-backups)
