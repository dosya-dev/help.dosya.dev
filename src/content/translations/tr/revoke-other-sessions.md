---
{
  "articleId": "hc-revoke-other-sessions",
  "locale": "tr",
  "revision": 1,
  "title": "Diğer tüm açık oturumları sonlandırın",
  "summary": "Bu cihazın erişim bilgilerini koruyarak diğer tüm cihazlardaki tarayıcı ve mobil erişimini Diğer tüm oturumları sonlandır ile kapatın.",
  "category": "account",
  "articleSlug": "revoke-other-sessions",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/lib/auth/credential-revocation.ts ve packages/test-harness/tests/me-sessions.int.test.ts izlenerek doğrulandı. Üretimde hesap, bildirim kanalı veya dış sağlayıcıyla bağlantı kurulmadı. Dar kapsamlı sonlandırma önbelleği düzeltmesi 2026-10-23 tarihinde apps/api/src/pages/api/me/sessions/index.ts ve apps/api/src/lib/kv-cache.ts üzerinden kontrol edildi. Geçersizleştirme mevcut yalıtılmış çalışma örneğinin önbelleğini temizler ve KV’den silinmesini ister. Ancak çalışır durumdaki başka yalıtılmış örnek veya uç önbelleği, önbelleğe alınmış izni kısa süre tutabilir. Geçersizleştirme etkili olduktan sonra kontrolünüzdeki cihazdan yeni istekle reddi doğrulayın. Mevcut tam makale inceleme tarihi ve görüntüleri ilk kapsamını korur. Üretimde oturum sonlandırılmadı.",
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
  "sourceRevision": 7,
  "sourceHash": "9f8a58ed07def494ace5ca2aee90ef93c8cb161c740bb8e37b380855998d7c67"
}
---
**Diğer tüm oturumları sonlandır**, hesabınızın diğer tüm etkin tarayıcı oturumlarını ve mobil uygulama belirteçlerini kapatır. İsteği gönderen erişim bilgisi etkin kalır. Bu işlemi güvendiğiniz cihazdan yapın. Hesap güvenliği işlemidir, etkin çalışma alanına veya rolüne bağlı değildir.

**Etkin oturumlar** listesi tarayıcı ve mobil erişimini birleştirir. Tarayıcı satırlarında cihaz türü, tarayıcı, kayıtlı konum veya IP ve oturum açma zamanı bulunabilir. Mobil satırlar **dosya.dev app** ile son etkinliği gösterir. Web uygulamasında mevcut satırın **Bu oturum** rozeti vardır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" alt="Bu oturum satırını belirleyip diğer cihazların tüm tarayıcı ve mobil erişim bilgilerini sonlandıran etkin oturumlar akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diğer tüm tarayıcı ve uygulama oturumlarını kapatmadan önce güvendiğiniz cihazdaki <strong>Bu oturum</strong> oturumunu doğrulayın. <a class="workflow-map-full" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Açık kalmasını istediğiniz güvenilir cihazda **Profil → Oturumlar** bölümünü açın.
2. **Bu oturum** işaretli satırı bulun. Cihaz, tarayıcı, konum veya IP ve etkinlik metnini elinizdeki cihazla karşılaştırın.
3. Diğer satırları inceleyin. Birden fazla oturum varsa web sayfası listenin altında **Diğer tüm oturumları sonlandır** düğmesini gösterir.
4. **Diğer tüm oturumları sonlandır** seçeneğini seçin. Web işlemi hemen çalışır, onay penceresi açmaz.
5. **Oturumlar sonlandırıldı — Diğer tüm oturumlarınızdan çıkış yapıldı.** mesajını bekleyin.
6. Sayfa yenilenince mevcut cihazın kaldığını doğrulayın. Önbellek geçersizleştirmesi etkili olduktan sonra kontrolünüzdeki başka cihazın tarayıcısı veya uygulaması yeni kimlik doğrulamalı istekte oturum açmanızı istemelidir.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Hesap düzeyindeki Etkin oturumlar güvenlik sayfasına ulaşmak için Profil gezinme örneği." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Oturum sonlandırma, Profil’de gösterilen hesaba aittir. Çalışma alanını değiştirmek sonlandırılan cihazları değiştirmez. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Neler sonlandırılır?

İşlem diğer tarayıcı oturumlarını kaldırır ve diğer mobil belirteçleri geçersiz olarak işaretler. Ardından kimlik doğrulama önbelleklerini geçersizleştirmeyi başlatır. Başka yalıtılmış çalışma örneği veya uç önbelleği, önbelleğe alınmış izni kısa süre tutabilir. Geçersizleştirme etkili olduktan sonra kontrolünüzdeki sonlandırılan cihazın yeni kimlik doğrulamalı istekte reddedildiğini doğrulayın. Sonlandırılan cihazın oluşturduğu bağlı Files uzantısı erişim bilgileri de onunla geçersiz kılınır. Mevcut tarayıcıya veya mobil oturuma bağlı bilgiler, korumayı seçtiğiniz cihazı temsil ettikleri için kalır.

Başka oturum kalmamışsa da işlem başarılıdır. Listede tek kayıt varsa web arayüzü düğmeyi gizler.

Bu işlem parolayı değiştirmez, API anahtarlarını kapatmaz, herkese açık paylaşım bağlantılarını geçersiz kılmaz ve çalışma alanı üyeliklerini kaldırmaz. Şüpheli erişimde cihaz listesini inceledikten sonra parolayı değiştirin. Parola değişimi diğer hesap oturumlarını da sonlandırır.

## Sorun giderme

**Geçersiz kılınamadı.**, sunucunun işlemi tamamlamadığını belirtir. İstekte geçerli çerez veya mobil belirteç kalmadıysa API **No active session** döndürebilir. Güvendiğiniz cihazda tekrar oturum açıp incelemeyi yineleyin.

Mevcut cihaz listeden kaybolursa veya çıkış yapılırsa yeniden oturum açın. İşlemi beklediğinizden farklı tarayıcı profilinden veya uygulama kurulumundan yapıp yapmadığınızı kontrol edin.

## Beklenen sonuç

Önbellek geçersizleştirmesi etkili olduktan sonra yalnızca isteği gönderen cihaz ve doğrudan bağlı yerel erişim bilgileri kullanılabilir kalır. Listedeki diğer tarayıcı veya mobil cihazların kimliği yeniden doğrulanmalıdır.

## İlgili kılavuzlar

- [Profil ayarlarını güncelleme](/account/profile-settings)
- [Etkin oturumları inceleme](/account/sessions)