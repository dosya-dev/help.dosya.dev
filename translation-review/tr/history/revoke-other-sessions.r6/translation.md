---
{
  "articleId": "hc-revoke-other-sessions",
  "locale": "tr",
  "revision": 1,
  "title": "Diğer tüm açık oturumları sonlandırma",
  "summary": "Bu cihazın erişim bilgilerini koruyarak diğer tüm cihazlardaki tarayıcı ve mobil erişimini Diğer tüm oturumları sonlandır ile kapatın.",
  "category": "account",
  "articleSlug": "revoke-other-sessions",
  "status": "draft",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/lib/auth/credential-revocation.ts ve packages/test-harness/tests/me-sessions.int.test.ts izlenerek doğrulandı. Üretim hesabına, bildirim kanalına veya dış sağlayıcıya bağlanılmadı.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "diğer oturumları sonlandırma",
    "diğer cihazlardan çıkış",
    "dosya.dev hesap güvenliği",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "18adc51256a051b4cfcb792ad64fa0d6339fd203671380d855a84827efe510e9"
}
---
**Diğer tüm oturumları sonlandır**, hesabınızın diğer tüm etkin tarayıcı oturumlarını ve mobil uygulama belirteçlerini kapatır. İsteği gönderen erişim bilgisi etkin kalır. Bu işlemi güvendiğiniz cihazdan yapın. Hesap güvenliği işlemidir, etkin çalışma alanına veya rolüne bağlı değildir.

**Etkin oturumlar** listesi tarayıcı ve mobil erişimini birleştirir. Tarayıcı satırlarında cihaz türü, tarayıcı, kayıtlı konum veya IP ve oturum açma zamanı bulunabilir. Mobil satırlar **dosya.dev app** ile son etkinliği gösterir. Web uygulamasında mevcut satırın **Bu oturum** rozeti vardır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" alt="Bu oturum satırını belirleyip diğer cihazların tüm tarayıcı ve mobil erişim bilgilerini sonlandıran etkin oturumlar akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diğer tüm tarayıcı ve uygulama oturumlarını kapatmadan önce güvendiğiniz cihazdaki <strong>Bu oturum</strong> oturumunu doğrulayın. <a class="workflow-map-full" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Açık kalmasını istediğiniz güvenilir cihazda **Profil → Oturumlar** açın.
2. **Bu oturum** işaretli satırı bulun. Cihaz, tarayıcı, konum veya IP ve etkinlik metnini elinizdeki cihazla karşılaştırın.
3. Diğer satırları inceleyin. Birden fazla oturum varsa web sayfası listenin altında **Diğer tüm oturumları sonlandır** gösterir.
4. **Diğer tüm oturumları sonlandır** seçin. Web işlemi hemen çalışır, onay penceresi açmaz.
5. **Oturumlar sonlandırıldı — Diğer tüm oturumlarınızdan çıkış yapıldı.** mesajını bekleyin.
6. Sayfa yenilenince mevcut cihazın kaldığını doğrulayın. Kontrolünüzdeki başka cihazın tarayıcısı veya uygulaması, sonraki kimliği doğrulanan istekte oturum açmanızı istemeli.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Hesap düzeyindeki Etkin oturumlar güvenlik sayfasına ulaşmak için Profil gezinme örneği." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Oturum sonlandırma, Profil’de gösterilen hesaba aittir. Çalışma alanını değiştirmek sonlandırılan cihazları değiştirmez. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Neler sonlandırılır?

İşlem diğer tarayıcı oturumlarını kaldırıp diğer mobil belirteçleri geçersiz olarak işaretler. Sonra kimlik doğrulama önbelleklerini temizler. Erişim, önbellek süresini beklemeden durur. Sonlandırılan cihazın oluşturduğu bağlı Files uzantısı erişim bilgileri de geçersiz olur. Mevcut tarayıcıya veya mobil oturuma bağlı bilgiler, koruduğunuz cihazı temsil ettikleri için kalır.

Başka oturum kalmamışsa da işlem başarılıdır. Listede tek kayıt varsa web arayüzü düğmeyi gizler.

Bu işlem parolayı değiştirmez, API anahtarlarını kapatmaz, herkese açık paylaşım bağlantılarını geçersiz kılmaz ve çalışma alanı üyeliklerini kaldırmaz. Şüpheli erişimde cihaz listesini inceledikten sonra parolayı değiştirin. Parola değişimi diğer hesap oturumlarını da sonlandırır.

## Sorun giderme

**Geçersiz kılınamadı.**, sunucunun işlemi tamamlamadığını belirtir. İstekte geçerli çerez veya mobil belirteç kalmadıysa API **No active session** döndürebilir. Güvendiğiniz cihazda tekrar oturum açıp incelemeyi yineleyin.

Mevcut cihaz listeden kaybolursa veya çıkış yapılırsa yeniden oturum açın. İşlemi beklediğinizden farklı tarayıcı profilinden veya uygulama kurulumundan yapıp yapmadığınızı kontrol edin.

## Beklenen sonuç

Yalnızca isteği gönderen cihaz ve doğrudan ona bağlı yerel erişim bilgisi kullanılabilir kalır. Listedeki diğer tüm tarayıcı ve mobil cihazlar yeniden kimlik doğrulamalıdır.

## İlgili kılavuzlar

- [Profil ayarlarını güncelleme](/account/profile-settings)
- [Etkin oturumları inceleme](/account/sessions)
