---
{
  "articleId": "hc-signin-complete-email-verification",
  "locale": "tr",
  "revision": 2,
  "title": "Oturum açmadan önce e-postanızı doğrulayın",
  "summary": "En yeni altı haneli kodla dosya.dev e-posta doğrulamasını tamamlayın. Süre ve deneme sınırlarını öğrenin, e-posta gelmezse ne yapacağınızı görün.",
  "category": "account",
  "articleSlug": "signin-complete-email-verification",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "apps/web/src/pages/verify.tsx, apps/api/src/pages/api/auth/verify.ts, apps/api/src/pages/api/auth/resend-verification.ts ve apps/api/src/lib/verification-lockout.ts kaynak dosyalarıyla yerelde incelendi. Canlı ortamda doğrulama denenmedi.",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "oturum açmak için e-posta doğrulama",
    "Hesap kurtarma ayrıntıları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "9961d4b9a7a704e72d32886b7fa3365ad6212a1029f6f7e4debb0d9b18e73c47"
}
---
Doğrulanmamış bir hesapla parolayla oturum açmaya çalışırsanız **Please verify your email before signing in.** hatası alırsınız. Doğrulama sayfası, bekleyen adrese gönderilen altı haneli kodu kabul eder. Her kod 10 dakika geçerlidir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" alt="E-posta adresinizi doğrulayın ekranını, altı haneli kodu, 30 saniye sonra Kodu yeniden gönder seçeneğini ve sonra açılan sayfayı gösteren dört adımlı şema." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Akış görseli adres kontrolünü, en yeni altı haneli kodu, yeniden gönderme bekleme süresini ve Hoş geldiniz veya bekleyen kod kullanımı yolunu gösterir. <a class="workflow-map-full" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Kayıt sırasında veya doğrulama bağlantısıyla **E-posta adresinizi doğrulayın** sayfasını açıp görünen adresi kontrol edin.
2. Altı haneyi de girip **E-postayı doğrula** düğmesine basın. Altı rakamdan oluşmayan her giriş **E-postanızdaki 6 haneli kodu girin.** uyarısıyla engellenir.
3. Yalnızca en yeni iletiyi kullanın. **Kodu yeniden gönder** kullanılmamış eski kodları iptal eder, 10 dakika geçerli yeni kod oluşturur ve **E-posta adresinize yeni bir kod gönderildi.** mesajını gösterir.
4. Yeniden gönderimler arasında en az 30 saniye bekleyin. Daha erken isterseniz **Please wait Ns before requesting another code.** hatası alırsınız. IP başına saatte en çok 5 kod gönderilir.
5. Her kod için 5 doğrulama denemesi yapılabilir. Kodun süresi dolmuşsa veya etkin kod yoksa **This code has expired. Request a new one.** ya da **No active verification code. Request a new one.** mesajı görünür.
6. Yeni kod isteseniz de yanlış denemeler sayılır ve hesabı engeller: 10 yanlışta 15 dakika, 20 yanlışta 1 saat, 30 ve üzerinde 24 saat.
7. E-posta hiç gelmezse istenmeyen e-posta ve karantina klasörlerine bakın. Ardından **Destek ekibine ulaş** veya **Farklı e-posta adresi kullan** seçeneğini kullanın.

<figure class="help-screenshot"><a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Altı haneli kod, E-postayı doğrula, Kodu yeniden gönder, Destek ekibine ulaş ve Farklı e-posta adresi kullan içeren e-posta doğrulama ekranı." width="448" height="468" loading="lazy" decoding="async" /></a><figcaption>Form, kodun gönderildiği adresi gösterir. Kurtarma bağlantıları kod alanının ve doğrulama ile yeniden gönderme düğmelerinin altındadır. <a href="/screenshots/account-email-verification-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Doğrulama isteklerinde IP adresi başına 15 dakikada 20 isteklik bir istek sıklığı sınırı da vardır. Kabul edilen kod yeniden kullanılamaz.

## Beklenen sonuç

dosya.dev e-postanızı doğrulanmış olarak işaretler, hatalı deneme engelini kaldırır, 30 günlük bir tarayıcı oturumu açar ve bekleyen e-posta çerezini siler. Doğrulama API’si `/welcome` döndürür. Web sayfası önce oturumdan sonra gidilecek kayıtlı bir yol olup olmadığına bakar. Bekleyen bir kod kullanımınız varsa `/redeem` yoluna geçer, yoksa tarayıcı **Hoş geldiniz** sayfasını açar. Sonraki parolalı oturum açmalarda doğrulanmamış e-posta hatası görünmez.

Kaydolduktan sonraki 24 saat içinde doğrulamayı tamamlayın. E-postayla yapılan ve bundan uzun süre doğrulanmadan kalan kayıtlar silinir. Ayrıntıları [24 saatlik doğrulama kuralı](/account/unverified-signup-removal) açıklar.

## İlgili kılavuzlar

- [Parolanızı sıfırlayın](/account/reset-password)
- [Oturum açma yöntemlerini öğrenin](/account/identity-and-sign-in)
