---
{
  "articleId": "hc-signin-complete-email-verification",
  "locale": "tr",
  "revision": 1,
  "title": "Oturum açmadan önce e-postanızı doğrulayın",
  "summary": "En yeni altı haneli kodla dosya.dev e-posta doğrulamasını tamamlayın. Süre ve deneme sınırlarını öğrenip e-posta gelmediğinde sorunu güvenle giderin.",
  "category": "account",
  "articleSlug": "signin-complete-email-verification",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/verify.tsx, apps/api/src/pages/api/auth/verify.ts, apps/api/src/pages/api/auth/resend-verification.ts ve apps/api/src/lib/verification-lockout.ts üzerinden yerel kaynak doğrulaması yapıldı. Üretimde kimlik doğrulama denenmedi.",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "oturum açma e-posta doğrulamasını tamamlama",
    "Hesap erişimini kurtarma ayrıntıları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "eab4640eb9ae23537be436fea1176a83c762d221bcecd9b8b6e51418b486263c"
}
---
Parolayla oturum açma, doğrulanmamış hesabı **Please verify your email before signing in.** ile reddeder. Doğrulama sayfası bekleyen adrese gönderilen altı haneli kodu kabul eder. Her kod 10 dakikada sona erer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" alt="E-posta adresinizi doğrulayın ekranını, altı haneli kodu, 30 saniye sonra Kodu yeniden gönder seçeneğini ve oturum sonrası hedefi gösteren dört adımlı şema." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Akış görseli adres kontrolünü, en yeni altı haneli kodu, yeniden gönderme bekleme süresini ve Hoş geldiniz veya bekleyen kod kullanımı yolunu gösterir. <a class="workflow-map-full" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Kaydolma akışından veya doğrulama bağlantısından **E-posta adresinizi doğrulayın** sayfasını açıp görünen adresi doğrulayın.
2. Altı hanenin tamamını girip **E-postayı doğrula** seçin. Başka girişler cihazda **E-postanızdaki 6 haneli kodu girin.** ile engellenir.
3. Yalnızca en yeni iletiyi kullanın. **Kodu yeniden gönder**, önceki kullanılmamış tüm kodları geçersiz kılar, yeni 10 dakikalık kod oluşturur ve **E-posta adresinize yeni bir kod gönderildi.** gösterir.
4. Yeniden gönderimler arasında en az 30 saniye bekleyin. Erken istek **Please wait Ns before requesting another code.** döndürür. Sınır IP adresi başına saatte 5 yeniden gönderimdir.
5. Her kod için 5 doğrulama denemesi yapılabilir. Süresi dolmuş veya bulunmayan doğrulama **This code has expired. Request a new one.** veya **No active verification code. Request a new one.** der.
6. Yeni kod istendikten sonra da yanlış tahminler hesap genelinde engel başlatır. 10 yanlışta 15 dakika, 20 yanlışta 1 saat, 30 veya daha fazlasında 24 saat.
7. E-posta hiç gelmezse istenmeyenleri ve karantinayı inceleyin. Ardından **Destek ekibine ulaş** veya **Farklı e-posta adresi kullan** seçeneğini kullanın.

<figure class="help-screenshot"><a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Altı haneli kod, E-postayı doğrula, Kodu yeniden gönder, Destek ekibine ulaş ve Farklı e-posta adresi kullan içeren e-posta doğrulama ekranı." width="448" height="468" loading="lazy" decoding="async" /></a><figcaption>Görünen form hedef adresi belirtir. Kurtarma bağlantıları kod, doğrulama ve yeniden gönderme kontrollerinin altındadır. <a href="/screenshots/account-email-verification-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Doğrulama isteklerinde IP başına 15 dakikada 20 istek sıklığı sınırı da vardır. Başarılı kod tüketilir ve yeniden kullanılamaz.

## Beklenen sonuç

dosya.dev e-postayı doğrulandı olarak işaretler, hatalı doğrulama engelini temizler, 30 günlük tarayıcı oturumu oluşturur ve bekleyen e-posta çerezini temizler. Doğrulama API’si `/welcome` döndürür. Web sayfası önce kayıtlı oturum sonrası yolu kontrol eder. Bekleyen kod kullanımı `/redeem` yoluna devam eder. Yoksa tarayıcı **Hoş geldiniz** sayfasını açar. Sonraki parolalı oturum açmada doğrulanmamış e-posta hatası dönmez.

## İlgili kılavuzlar

- [Parolanızı sıfırlayın](/account/reset-password)
- [Oturum açma yöntemlerini öğrenin](/account/identity-and-sign-in)
