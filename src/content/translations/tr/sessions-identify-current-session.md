---
{
  "articleId": "hc-sessions-identify-current-session",
  "locale": "tr",
  "revision": 1,
  "title": "Mevcut dosya.dev oturumunu belirleyin",
  "summary": "Bu oturum rozetini bulun. Çerez ve mobil belirteç eşleştirmesini öğrenip bu cihazda kullandığınız erişim bilgisini sonlandırmaya çalışmaktan kaçının.",
  "category": "account",
  "articleSlug": "sessions-identify-current-session",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/sessions.tsx ve apps/api/src/pages/api/me/sessions/index.ts üzerinden kaynak kodu yerelde doğrulandı. Canlı oturum işleyişi denenmedi.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "mevcut oturumu belirleme",
    "etkin oturum yönetimi ayrıntıları",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "b2adf15fa79bd4900366576e4bd0af7f752ef0dfc5a4bec70dca879f94168aac"
}
---
dosya.dev, **Etkin oturumlar** sayfasını yükleyen erişim bilgisini yeşil **Bu oturum** rozetiyle işaretler. Sunucu tarayıcı oturum çerezini ve mobil taşıyıcı belirtecini ayrı kontrol eder. Mevcut satır tarayıcı veya dosya.dev uygulaması olabilir.

<figure class="help-screenshot"><a href="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp" alt="Bu oturum rozeti, active now üstverisi, cihaz etiketi ve çıkış kuralıyla mevcut oturumu belirleme haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Belirleme yolu, tekli veya toplu sonlandırmadan önce sayfayı yükleyen erişim bilgisini bulur. <a href="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Açık tutmak istediğiniz cihazdan **Profil → Oturumlar** bölümünü açın.
2. Cihaz etiketinin yanında **Bu oturum** rozetini bulun. Üstverisi **active now** ile biter.
3. Tarayıcı adını ve platformdan çıkarılan etiketi karşılaştırın: **Mac**, **Windows PC**, **Linux**, **iPhone**, **iPad**, **Android Phone** veya **Android Tablet**. Tanınmayan kullanıcı aracıları **Unknown device** gösterir.
4. Kullanıcı aracısı telefon modelini belirleyemiyorsa yerel telefon erişim bilgisi **Mobile app** ve **dosya.dev app** olarak görünebilir.
5. Yükleme sonrası hiçbir satır Bu oturum olarak işaretlenmemişse en yenisinin sizin olduğunu varsaymayın. Yenileyip yeniden oturum açın. İki erişim bilgisi de geçersizse toplu sonlandırma **No active session** döndürebilir.
6. Mevcut erişim bilgisini kapatmak için normal şekilde çıkış yapın. Doğrudan sonlandırma **Cannot revoke your current session. Use logout instead.** ile reddedilir.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="İki tarayıcı kaydıyla Etkin oturumlar. İkinci Unknown device satırında yeşil Bu oturum rozeti vardır; ikisinde de active now görünür." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Görselde ikinci tarayıcı satırı Bu oturum etiketini taşır. Her satırda Firefox, Brisbane, IP adresi ve active now bulunur. <a href="/screenshots/sessions-review-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Bağlı iOS Files veya macOS File Provider erişim bilgisi üst cihazına aittir. Toplu sonlandırma, isteği gönderenin ürettiği bağlı erişim bilgilerini korur; diğer cihazların alt erişim bilgilerini kaldırır.

## Beklenen sonuç

İsteği gönderen erişim bilgisi **Bu oturum** ile belirlenir ve **active now** gösterir. **Diğer tüm oturumları sonlandır** öncesinde yaştan tahmin etmek yerine koruyacağınız cihazı seçebilirsiniz.

## İlgili kılavuzlar

- [Etkin oturumları inceleyin](/account/sessions)
- [Diğer oturumları sonlandırın](/account/revoke-other-sessions)
