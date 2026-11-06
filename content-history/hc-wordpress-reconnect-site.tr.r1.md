---
{
  "articleId": "hc-wordpress-reconnect-site",
  "locale": "tr",
  "revision": 1,
  "title": "Bağlantısı kesilen WordPress sitesini yeniden bağlayın",
  "summary": "Anahtar iptali veya yerel anahtar kaybından sonra WordPress’i bağlayın. Bulut yedeklerini koruyup yeni sınırlı yükleme yolunu güvenle doğrulayın.",
  "category": "integrations",
  "articleSlug": "wordpress-reconnect-site",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php, apps/wordpress/src/Wp/Connector.php, apps/api/src/pages/api/wp/connect/authorize.ts, apps/api/src/pages/api/wp/connect/exchange.ts, apps/api/src/pages/api/wp/sites/[id]/disconnect.ts kaynaklarıyla yerel olarak incelendi. “Bağlantısı kesilen WordPress sitesini yeniden bağlayın” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress sitesini yeniden bağlama",
    "WordPress yedek sorun giderme",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "d997d122569300700e23c20c9e33b5327f9fd51e85ccdc33fff178326f15d51e"
}
---
Site anahtarı iptal edildiyse veya WordPress güvenlik anahtarı değişince çözülemiyorsa yeniden bağlanmak gerekir. Mevcut dosya.dev yedekleri güvendedir. Yeni onaya kadar yüklemeler duraklar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" alt="Dört panel: okunamayan/iptal edilmiş anahtarı bulma, Connect again onayı, yeni klasörü kaydetme ve elle yedeğin dosya.dev hedefine ulaştığını doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: okunamayan/iptal edilen anahtarı belirleyin, Connect again ile onaylayın. Yeni klasörü kaydedip elle yedeğin dosya.dev hedefine ulaştığını doğrulayın. <a class="workflow-map-full" href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **dosya Backup → dosya** içinde durumu belirleyin. **Connection to dosya lost** yerel güvenlik anahtarının değiştiğini, **This site was disconnected from dosya.dev** bulut anahtarının iptalini belirtir.
2. Görünüyorsa eski klasörü, son yüklemeyi, saklama ve korumayı kaydedin. Erişimi kurtarırken eski dosyaları silmeyin.
3. **Connect again** seçeneğini seçin. Doğru dosya.dev hesabında oturum açıp **Yedeklerin kaydedileceği çalışma alanı** bölümünde doğru alanı seçin.
4. **İzin ver** seçeneğini bir kez seçip hızla dönün. Yetkilendirme kodu tek kullanımlıktır, 5 dakikada dolar. WordPress isteği 15 dakikada dolar.
5. Yeni **Connected to dosya** kartını doğrulayın. Akış yeni erişim bilgisi ve benzersiz sonekli klasör oluşturabilir. Önceki bulut zincirine yeniden bağlandığını varsaymayın.
6. Elle yedek alıp **dosya · not verified** veya **dosya · verified** durumunu bekleyin. Tutulan eski kopyayı değiştirmeden **Open in dosya ↗** ile yeni klasörü doğrulayın.

Tarayıcı **This connect link expired or was already used. Start again.** döndürürse wp-admin içinden yeni onay başlatın. Başka tarayıcı oturumunun URL’sini veya kodunu kullanmayın.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="WordPress yeniden bağlantısı için dosya.dev WordPress eklentisi genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Bağlantısı kesilen WordPress sitesini yeniden bağlayın” başvurusu: dosya.dev WordPress eklentisi genel bakış sayfası. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yüklemeler site klasörüyle sınırlı yeni erişim bilgisi üzerinden sürer. Önceki yedekler dosya.dev üzerinde kalır; bağlantı kesme/yenileme silmez. Yeni bağlantı kendi güncel tam yedeğiyle başlar.

## İlgili rehberler

- [WordPress’i bağlayın](/integrations/wordpress-connect)
- [Yedekleri yönetin](/integrations/wordpress-backups)
