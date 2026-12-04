---
{
  "articleId": "hc-lightroom-revoke-connection",
  "locale": "tr",
  "revision": 2,
  "title": "Lightroom katalog bağlantısını geçersiz kılın",
  "summary": "Bir Lightroom katalog anahtarını geçersiz kılıp o bilgisayarın hemen oturumdan çıktığını doğrulayın. Önceden yayımlanan galerilerin neden çevrimiçi kaldığını öğrenin.",
  "category": "integrations",
  "articleSlug": "lightroom-revoke-connection",
  "status": "published",
  "lastReviewed": "2026-12-03",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/pages/api/lightroom/connection.ts ve apps/api/src/lib/lightroom/connect.ts üzerinden yerel kaynak incelemesi yapıldı. Lightroom katalog bağlantısını geçersiz kılma üretimde denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroom bağlantısını geçersiz kıl",
    "Lightroom Classic kurulumu",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "1c713ec390378722bf50a4eaa7a188ff2c9c5fb976375519621bf347e31d1b97"
}
---
Lightroom bağlantısını geçersiz kılmak, o bilgisayar için oluşturulan API anahtarını siler. Önbellek geçersiz kılındıktan hemen sonra katalog oturumdan çıkar. Galeri bağlantılarını geçersiz kılmaz veya yayımlanmış dosyaları kaldırmaz.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" alt="Lightroom katalog satırını eşleştiren, Geçersiz kıl seçen, uyarıyı okuyan ve Bağlantı geçersiz kılındı mesajını doğrulayan dört adım." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lightroom katalog satırını eşleştiren, Geçersiz kıl seçen, uyarıyı okuyan ve Bağlantı geçersiz kılındı mesajını doğrulayan dört adım. <a class="workflow-map-full" href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Kataloğu onaylayan dosya.dev hesabında **Entegrasyonlar → Lightroom Classic** sayfasını açın.
2. **Lightroom bağlantılarınız** altında **Bilgisayar**, **Bağlanma tarihi**, **Son kullanım** değerlerini yayımlaması durdurulacak kurulumla eşleştirin.
3. O satırın işlem menüsünde **Geçersiz kıl** seçeneğini seçin.
4. **_computer_ bağlantısı geçersiz kılınsın mı?** sorusunu ve **Onayladığınızda o bilgisayardaki Lightroom Classic oturumundan çıkış yapılır ve bu bilgisayardan artık galeri yayımlanamaz. Önceden yayımlanan galeriler çevrimiçi kalır.** uyarısını okuyun.
5. Yıkıcı **Geçersiz kıl** düğmesini bir kez seçip **Bağlantı geçersiz kılındı — Bu kataloğun dosya.dev oturumu kapatıldı.** mesajını bekleyin. Satır, sayfayı yenilemeden kaybolmalıdır.
6. İlgili bilgisayarda zararsız durum yenilemesi yapın. Katalog yeniden yayımlayacaksa tarayıcı onayıyla bağlayın. Geçersiz kılınan anahtar geri yüklenemez.

Bu işlem tek API anahtarını kaldırır. Lightroom kataloğunu, koleksiyonu, galeriyi, paylaşım URL’sini veya fotoğrafı kaldırmaz. Yeniden bağlamak yeni erişim bilgisi oluşturur. Yükleme, klasör ve paylaşım bağlantısı için alan izinleri yine gerekir.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Lightroom katalog bağlantısını geçersiz kılma referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Lightroom katalog bağlantısını geçersiz kılma referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Seçili bağlantı satırı kaybolur. O Lightroom kurulumu artık kimlik doğrulayamaz. Önceden yayımlanan galerilere kendi bağlantı süresi, parola ve geçersiz kılma ayarlarına göre erişilir.

**Geçersiz kılınamadı.**, satırı yerinde bırakıp sunucu mesajını gösterir. Başarı bildirimi görünene veya anahtar **Profil → API anahtarları** altında yok olana kadar erişimin bittiğini varsaymayın.

## İlgili rehberler

- [API anahtarları oluşturma ve yönetme](/developers/api-key)
- [dosya.dev uygulaması seçme](/account/choose-app)
