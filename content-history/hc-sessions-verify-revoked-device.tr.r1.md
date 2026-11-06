---
{
  "articleId": "hc-sessions-verify-revoked-device",
  "locale": "tr",
  "revision": 1,
  "title": "Sonlandırılan oturumun kapandığını doğrulayın",
  "summary": "Önbellek geçersiz kılma tamamlanınca sonlandırılan tarayıcı veya mobil erişim bilgisinin kaybolduğunu ve yeni kimlik doğrulamalı isteğin reddedildiğini doğrulayın.",
  "category": "account",
  "articleSlug": "sessions-verify-revoked-device",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/sessions/index.ts ve apps/api/src/lib/mobile-auth.ts üzerinden kaynak kodu yerelde doğrulandı. Canlı oturum işleyişi denenmedi. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts ve apps/api/src/lib/kv-cache.ts üzerinden kontrol edildi. Sonlandırma doğrulaması, hemen sonraki isteğin reddedileceği sözü yerine önbelleğe yayılmayla açıklandı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı hesap işlemi yapılmadı.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "sonlandırılan cihazı doğrulama",
    "etkin oturum yönetimi ayrıntıları",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "bdfd6ad48d04b87c03cb6b3d06330b9d43b87c23ea0ce7b02eeea9f76f9e3959"
}
---
Başarılı sonlandırma, tarayıcı oturum satırını kaldırır veya mobil belirteç ailesini sonlandırılmış olarak işaretler. Ardından eşleşen kimlik doğrulama önbelleğini geçersiz kılmaya başlar. Başka etkin yalıtılmış çalışma örneği veya uç önbellek yetkilendirmeyi kısa süre koruyabilir. Hedef, şu anda isteği gönderen erişim bilgisi olamaz.

<figure class="help-screenshot"><a href="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp" alt="Yenilenen oturum listesinden kaldırılan cihazdaki kimlik doğrulamalı isteğe ve giriş hatasına sonlandırma doğrulama haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Önceden çizilen ekran görünür kalabileceği için doğrulamada hem hedef satırın yokluğu hem sunucu isteğinin reddi gerekir. <a href="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Güvenilir cihazda sonlandırmadan sonra **Profil → Oturumlar** sayfasını yeniden yükleyin. Hedef satırın artık görünmediğini kontrol edin.
2. **Diğer tüm oturumları sonlandır** seçeneğini kullandıysanız listede **Bu oturum** kaldığını doğrulayın. Aynı cihazı temsil ettikleri için çağırana bağlı uzantılar da korunabilir.
3. Sonlandırılan cihazda oturum gerektiren sayfayı yenileyin veya başka kimlik doğrulamalı işlem deneyin. Önceden çizilmiş ekran, sunucuya bağlanana kadar görünür kalabilir. Görünmesi tek başına erişim kanıtı değildir.
4. Önbellek geçersiz kılma tamamlanınca yeni istekte oturum açma gereksinimi veya kimlik doğrulama hatası bekleyin. Sonlandırılan telefon, bağlı Files uzantısı erişim bilgileri dâhil belirteç ailesini kaybeder.
5. **A session was signed out** uygulama içi veya anlık bildirimini inceleyin. Hedefi kayıtlı tarayıcı/işletim sistemi, yaş ve konum ya da IP yedeğiyle adlandırır. Bu olağan olay e-postayla gönderilmez.
6. Yeni girişten sonra satır dönerse yeni zamanını karşılaştırın. Olağan oturum açma yeni erişim bilgisi oluşturur.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="İki Unknown device tarayıcı satırı, Bu oturum rozeti ve Diğer tüm oturumları sonlandır düğmesiyle Etkin oturumlar sayfası." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Görselde toplu sonlandırma denetiminin altında konum, IP ve active now ayrıntılarıyla iki Firefox erişim bilgisi vardır. <a href="/screenshots/sessions-review-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Önbellek geçersiz kılma tamamlanınca sonlandırma gelecekteki sunucu erişimini durdurur. O makinede önceden önbelleğe alınan veya indirilen içeriği geri çekemez. Sorun yerel kopyalara sahip olunmasıysa cihaz düzeyinde uzaktan silme kullanın.

## Beklenen sonuç

Yeni listede sonlandırılan kayıt yoktur. Önbellek geçersiz kılma tamamlanınca eski erişim bilgisi yeni kimlik doğrulamalı isteği tamamlayamaz; yeniden giriş gerekir. Tek cihaz bildirimi, işlemi başlatan güvenilir cihazı değil, sonlandırılan erişim bilgisini anlatır. Toplu sonlandırma ise birleşik cihaz sayısını bildirir.

## İlgili kılavuzlar

- [Etkin oturumları inceleyin](/account/sessions)
- [Diğer oturumları sonlandırın](/account/revoke-other-sessions)
