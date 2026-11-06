---
{
  "articleId": "hc-wordpress-connect-workspace",
  "locale": "tr",
  "revision": 1,
  "title": "WordPress sitesini dosya.dev çalışma alanına bağlayın",
  "summary": "WordPress sitesinin tek bir dosya.dev alanına bağlantısını onaylayın. Sınırlı site anahtarını anlayıp klasörünü, saklama ve koruma bilgilerini doğrulayın.",
  "category": "integrations",
  "articleSlug": "wordpress-connect-workspace",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/connect/wordpress.tsx, apps/api/src/lib/wp/connect.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/api/src/pages/api/wp/connect/exchange.ts, apps/wordpress/src/Wp/Connector.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php, apps/wordpress/readme.txt kaynaklarıyla yerel olarak incelendi. “WordPress sitesini dosya.dev çalışma alanına bağlayın” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress çalışma alanına bağlama",
    "WordPress yedek işlemleri",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "b47995de6f0d65efb97c5758448b8f0000c6dc354f5f760702e0d2edb22786ba"
}
---
Bağlantı akışı WordPress kurulumuna, yeni site klasörüyle sınırlı özel `wp_site` anahtarı verir. Eklentiye genel çalışma alanı erişimi vermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" alt="Dört panel: Connect to dosya ile başlatma, tüm üyeliklerden alan seçip İzin ver sırasında izin kontrolü, sınırlı klasör erişimini onaylama ve bağlantı bilgilerini doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: Connect to dosya ile başlatın, tüm üyeliklerden alan seçin. İzin ver sırasında ayrı izin kontrolünü, sınırlı klasör erişimini ve bağlantı bilgilerini doğrulayın. <a class="workflow-map-full" href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. WordPress 6.0 veya sonrası, PHP 7.4 veya sonrası, MySQL/MariaDB bağlantısı ve 64 bit PHP bulunduğunu doğrulayın. Hedef alana üye dosya.dev hesabında oturum açın.
2. wp-admin içinde **dosya Backup → dosya** bölümünü açıp **Connect to dosya** seçeneğini seçin. Tarayıcı onay isteği WordPress tarafında 15 dakika sonra dolar.
3. **Yedeklerin kaydedileceği çalışma alanı** altında doğru alanı seçin. Seçici tüm üyelikleri listeler. Varsa etkin alanı, yoksa ilk satırı seçer. Yedek iznine göre ön süzme yapmaz.
4. Erişimi okuyup **İzin ver** seçeneğini bir kez seçin. Yetkilendirme ayrı olarak hem `create_folders` hem `upload_files` ister. Yetersiz rol **You don't have permission to back up a site into this workspace** döndürür, bağlantı oluşturmaz. Kabul edilen site anahtarı yeni `WordPress Backups` site klasörüyle sınırlıdır.
5. Tek kullanımlık değişim süresinde wp-admin içine dönün. Kod 5 dakika geçerlidir; tekrar kullanılamaz. Süresi dolunca **This connect link expired or was already used. Start again.** görünür.
6. **Connected to dosya** durumunu doğrulayın; **Folder**, **Retention**, **Protection** bilgilerini kaydedin. Elle yedek alıp dış kopya rozetini bekleyin.

Eklenti, site adresini, adını ve yedek verisini dosya.dev hizmetine gönderir. PHP sodium yoksa eklenti kayıtlı site anahtarının WordPress veritabanında şifrelenmeden saklandığını bildirir.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="WordPress alan bağlantısı için dosya.dev WordPress eklentisi genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“WordPress sitesini dosya.dev çalışma alanına bağlayın” başvurusu: dosya.dev WordPress eklentisi genel bakış sayfası. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Sitenin kendi sınırlı erişim bilgisi ve `WordPress Backups` altında benzersiz klasörü vardır. dosya sekmesi hesap ve alanı belirtir. Mevcut bağlantı 7 gün saklama, 24 saat korumayla başlar. Plan sayfasında üst sınırlar yüksek olsa da görünen bilgiler belirleyicidir.

## İlgili rehberler

- [WordPress’i bağlayın](/integrations/wordpress-connect)
- [WordPress yedeklerini yönetin](/integrations/wordpress-backups)
