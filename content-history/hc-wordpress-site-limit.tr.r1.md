---
{
  "articleId": "hc-wordpress-site-limit",
  "locale": "tr",
  "revision": 1,
  "title": "WordPress site sınırı hatasını düzeltin",
  "summary": "Etkin siteleri sayın, kullanılmayan doğru sitenin bağlantısını kesin veya plan kapasitesini artırarak WordPress bağlı site sınırı sorununu çözün.",
  "category": "integrations",
  "articleSlug": "wordpress-site-limit",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/plans.ts, apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/web/src/pages/connect/wordpress.tsx, apps/web/src/pages/integrations/wordpress.tsx, apps/api/src/pages/api/wp/sites/[id]/disconnect.ts kaynaklarıyla yerel olarak incelendi. “WordPress site sınırı hatasını düzeltin” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress site sınırı",
    "WordPress yedek sorun giderme",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "53f466dc6924e7c972772098c0598637c06de65da20d6c734e57f819f552721f"
}
---
WordPress bağlantısı bir etkin site yeri tüketir. Onay sayfası plan sınırını işlem içinde kontrol eder; eşzamanlı onaylar bu sınırı aşamaz. Bağlantısı kesilen siteler sayılmaz ama yedekleri tutulur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" alt="Dört panel: etkin sayıyı plan sınırıyla karşılaştırma, kullanılmayan siteyi bulma, yedekleri tutarak bağlantısını kesme ve yeni bağlantıyı doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: etkin sayıyı plan sınırıyla karşılaştırın, kullanılmayan siteyi bulun. Yedekleri tutup bağlantısını kesin ve yeni bağlantıyı doğrulayın. <a class="workflow-map-full" href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. dosya.dev **Entegrasyonlar → WordPress** içinde **WordPress siteleriniz** üstündeki plan satırını okuyun. Etkin sayıyı ve sonlu üst sınırı gösterir. Business sayısal üst sınır bildirmez.
2. Mevcut sınırlarla tanı koyun: Ücretsiz 1, Starter 3, Plus 10, Pro 25, Business sınırsız etkin WordPress sitesi.
3. URL, durum ve son yedekten kullanılmayan siteyi bulun. Tablo en fazla 20 satır çizer. Fazlaysa **N siteden 20 tanesi gösteriliyor.** der. Görünür kümeyi toplam sanmayın.
4. Kaldıracaksanız işlemlerinde **Bağlantıyı kes** seçeneğini seçin. Adı doğrulayın. Bu, API anahtarını hemen iptal eder ama yedek/klasör verisini tutar.
5. Yoksa onaydan önce planı değiştirin. Dolu hesapta sayfa **Your plan’s connected site limit is reached. See plans to connect more sites.** bildirir.
6. Doğru kurulumdan **Connect to dosya** başlatıp bir kez onaylayın. Yeni satırı ve plandaki kullanım sayısının bir arttığını doğrulayın.

Yalnızca hesabın sahibinin açık tarayıcı oturumu bağlantıyı onaylayabilir. Başkası adına açılmış oturum reddedilir. Onay yolu 15 dakikada 10 istekle de sınırlıdır; aşılırsa bekleme süresi döndürür.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="WordPress site sınırı için dosya.dev WordPress eklentisi genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“WordPress site sınırı hatasını düzeltin” başvurusu: dosya.dev WordPress eklentisi genel bakış sayfası. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Doğru site etkin site sınırında bağlanır. Bağlantısı kesilen site önceki yedekleri silmeden yer açar. Sınır aşımıyla reddedilen onay kullanılabilir anahtar veya kısmi site bağlantısı oluşturmaz.

## İlgili rehberler

- [WordPress’i bağlayın](/integrations/wordpress-connect)
- [Yedekleri yönetin](/integrations/wordpress-backups)
