---
{
  "articleId": "hc-sessions-revoke-all-others",
  "locale": "tr",
  "revision": 1,
  "title": "Diğer tüm etkin oturumları sonlandırın",
  "summary": "Diğer tarayıcı, mobil ve bağlı cihaz oturumlarını sonlandırırken mevcut dosya.dev erişim bilgisini koruyun. Son listeyi ve erişimi doğrulayın.",
  "category": "account",
  "articleSlug": "sessions-revoke-all-others",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts ve apps/api/src/lib/notifications/catalog.ts üzerinden kaynak kodu yerelde doğrulandı. Canlı oturum işleyişi denenmedi. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts ve apps/api/src/lib/kv-cache.ts üzerinden kontrol edildi. Toplu sonlandırma, çağırana bağlı erişim bilgilerinin korunması ve önbelleğe yayılmayla açıklandı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı hesap işlemi yapılmadı.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "diğer tüm oturumları sonlandırma",
    "etkin oturum yönetimi ayrıntıları",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "4850c04d558014106f4519ae2554543e6b7ff95dcfa10dac942c37d8ac834089"
}
---
**Diğer tüm oturumları sonlandır**, çağıran erişim bilgisini ve aynı cihaza doğrudan bağlı bilgileri koruyarak diğer etkin tarayıcı ve mobil erişim bilgilerini kaldırır. Düğme yalnızca yüklenmiş listede birden fazla satır varsa görünür.

<figure class="help-screenshot"><a href="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp" alt="Etkin oturumlar, diğerlerini sonlandırma denetimi, amaçlanan tek oturumun kalması ve yenilemeyle kontrolü gösteren dört adımlı harita." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Görselde Etkin oturumlar açılır, toplu denetim okunup onaylanır. Kalan amaçlanan oturum kontrol edilir; görünüm yeniden açılır. <a href="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Koruyacağınız cihazdan **Profil → Oturumlar** bölümünü açıp yeşil **Bu oturum** rozetini doğrulayın.
2. Başka kaç satır olduğunu inceleyin. Yalnızca çağıran kalmışsa toplu sonlandırma düğmesi gizlenir.
3. **Diğer tüm oturumları sonlandır** seçeneğini seçin. İstek sürerken arayüz denetimi devre dışı bırakır.
4. Başarıda **Oturumlar sonlandırıldı — Diğer tüm oturumlarınızdan çıkış yapıldı.** bildirimini okuyun. Sayfa listeyi yeniden yükler.
5. **Geçersiz kılınamadı.** gösterilirse sunucu mesajını saklayın. Yedek mesaj **Diğer oturumlar sonlandırılamadı.** olur. Geçerli çerezi veya taşıyıcı belirteci olmayan çağıran **No active session** alır.
6. Amaçlanan mevcut cihaz ve bağlı uzantılarının çalıştığını doğrulayın. Diğer oturum çerezleri silinip mobil belirteçler sonlandırılır; sonra önbellek geçersiz kılma başlar. Başka worker örneği veya uç önbellek yetkilendirmeyi kısa süre koruyabilir. Geçersiz kılma tamamlanınca sonlandırılan, kontrolünüzdeki cihazda yeni kimlik doğrulamalı istekle reddi doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Diğer tüm oturumları sonlandır düğmesi, iki Unknown device tarayıcı satırı ve ikinci satırda Bu oturum ile Etkin oturumlar." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Görselde toplu sonlandırma düğmesi iki tarayıcı erişim bilgisinin üstündedir; alttaki kayıt Bu oturum işaretini taşır. <a href="/screenshots/sessions-review-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Bu işlem bulut dosyalarını, çalışma alanı içeriğini veya önceden indirilmiş kopyaları silmez. O erişim bilgileri için geri alınamaz; kaldırılan her cihaz yeniden oturum açmalıdır.

## Beklenen sonuç

Mevcut tarayıcı veya mobil uygulama ve doğrudan bağlı yerel erişim bilgileri çalışmaya devam eder. Diğer cihazlar önbellek geçersiz kılma tamamlanınca kimlik doğrulamalı erişimi kaybeder. dosya.dev zorunlu **All sessions were signed out** güvenlik bildirimi gönderir. Sayı, tarayıcı oturumları ve mobil belirteçleri kapsar.

## İlgili kılavuzlar

- [Etkin oturumları inceleyin](/account/sessions)
- [Diğer oturumları sonlandırın](/account/revoke-other-sessions)
