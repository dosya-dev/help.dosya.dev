---
{
  "articleId": "hc-account-data-export",
  "locale": "tr",
  "revision": 1,
  "title": "Hesap verilerinizin dışa aktarılmasını isteyin",
  "summary": "Doğrulanmış hesap verisi kopyası isteyin. Raporu ve ZIP parçalarını yedi gün içinde indirin. Kod, arşiv, saklama ve yeniden deneme sınırlarına uyun.",
  "category": "account",
  "articleSlug": "account-data-export",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/account/privacy-section.tsx, apps/web/src/lib/data-rights.ts, apps/api/src/pages/api/me/data/index.ts, apps/api/src/pages/api/me/data/verify.ts ve apps/api/src/lib/account/export/constants.ts üzerinden yerel doğrulama yapıldı. Canlı ortam arayüzü kullanılmadı.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "hesap verilerini dışa aktarma",
    "hesap gizliliği ve erişim",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "8b36e26367ecb04636699785d4f2bc355a988a52ad829717934434e049a5b0bd"
}
---
Tarayıcıda oturum açıkken **Profil → Gizlilik → Verilerinizin bir kopyasını alın** yolunu açın. API anahtarı bu isteği okuyamaz veya başlatamaz.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/account-data-export-workflow-map-2026-10-14.webp" alt="İste, altı haneli kod onayı, dışa aktarma hazırlığı ve yedi günlük rapor/ZIP indirmelerini gösteren Gizlilik denetimleri." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>**Gizlilik** akışı, **İste** ve **Onayla** adımlarından rapora, içerik listesine ve yedi gün sonra süresi dolan numaralı arşivlere ilerler. Ekran görüntüsü İngilizce arayüzü gösterir. <a class="workflow-map-full" href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **İste** seçeneğini seçin. dosya.dev, 30 günlük yanıt süresiyle erişim isteğini kaydeder ve e-postayla altı haneli doğrulama kodu gönderir.
2. Kodu **E-postayla kod gönderdik** altında girip **Onayla** seçeneğini seçin. Kod 15 dakika geçerlidir. Yeniden gönderme en fazla 60 saniyede bir yapılabilir. Beş yanlış denemeden sonra kod kullanılamaz.
3. **Your code was accepted and we are putting your copy together** görünürken sayfayı açık tutun. Hazırlama 15 dakika takılı kalırsa başarısız olarak işaretlenir ve **Yeniden dene** kullanılabilir olur.
4. Okunabilir raporu, içerik listesini ve gösterilen tüm numaralı ZIP arşivlerini indirin. İndirmelerin geçerliliği oluşturulduktan yedi gün sonra biter.
5. Bir saat içinde yeniden isterseniz dosya.dev hesabı yeniden taramak yerine aynı güncel kopyayı döndürür.

Raporda hesap ve çalışma alanı kayıtları ile yapılandırılmış JSON/CSV bulunur. İndirme izinleri elverdiğinde arşivlere yüklediğiniz dosyalar dahil edilir. Arşiv planlaması 50.000 dosyada durur. Parçalar 5.000 kayıt veya 4 GiB sınırında bölünür. En fazla 10.000 yakın tarihli etkinlik kaydı tutulur. Eksik teslimat açık kalır ve henüz verilmesi gerekenleri açıklar.


<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Kişisel veri isteğinin hangi açık hesaba ait olacağını doğrulamaya yarayan profil bilgileri alanları." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kopyayı istemeden önce profil e-postasını kontrol edin. Tamamlanan dışa aktarma, kimliği doğrulanan o hesaba aittir. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

**Gizlilik** paneli isteği ve yanıt tarihini kaydeder. Tamamlanan yanıtta rapor ve mevcut tüm arşiv parçaları geçerlilik süreleri bitene kadar sunulur. Kopya istemek dosyaları, ayarları veya oturumları değiştirmez.

Sayfada **That code is not correct** yazıyorsa mevcut kodu beşinci başarısız denemeden önce yeniden deneyin. **That code has expired. Request a new one.** için geri sayım bittikten sonra **Bana kod gönder** seçeneğini kullanın. Dışa aktarmanın süresi dolduğunda ekrandaki istek kaydını saklayın. İndirme bağlantıları kalksa da yasal kayıt kalır.

## İlgili rehberler

- [Etkin oturumları inceleme](/account/sessions)
- [Hesabı silme](/account/delete-account)
