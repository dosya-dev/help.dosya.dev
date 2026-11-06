---
{
  "articleId": "hc-identity-methods",
  "locale": "tr",
  "revision": 1,
  "title": "Hesap bilgilerini ve oturum açma yöntemlerini inceleyin",
  "summary": "Hesap e-postasını ve parola olup olmadığını doğrulayın. OAuth ile oluşturulmuş hesaba, erişimi kaybetmeden e-posta ve parolayla oturum açmayı ekleyin.",
  "category": "account",
  "articleSlug": "identity-and-sign-in",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/identity.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me.ts, apps/api/src/pages/api/me/password.ts ve apps/web/src/pages/login.tsx üzerinden yerel inceleme yapıldı. Yalnızca kaynak kodun incelendiği bu kontrolde canlı oturum açma veya sağlayıcı isteği yapılmadı.",
  "related": [
    "hc-profile-settings",
    "hc-password-reset",
    "hc-two-factor"
  ],
  "keywords": [
    "dosya.dev oturum açma yöntemleri",
    "hesap parolası belirle",
    "Google GitHub Apple ile oturum açma",
    "hesap bilgileri"
  ],
  "sourceRevision": 6,
  "sourceHash": "66735c4313bad699f6e05a4832995311f683919741e479d488dd760f46bf0c5f"
}
---
dosya.dev, oturum açma sayfasında e-posta ve parolanın yanında **Google ile devam et**, **GitHub ile devam et** ve **Apple ile devam et** seçeneklerini destekler. Profil, bağlı sağlayıcı listesi veya bağlantıyı kesme düğmesi sunmaz. Doğrulanmış hesap e-postasını ve hesabın kullanılabilir parolası olup olmadığını gösterir.

Google, GitHub veya Apple ile oluşturulan hesapta **Parola — Yok** görünebilir. Bu durumda **Parola belirle**, aynı hesaba e-posta ve parolayla oturum açmayı ekler. Sağlayıcıyla oturum açmayı kaldırmaz. Parola **8 ile 256 karakter** arasında olmalıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" alt="Doğrulanmış e-postayı Parola durumu ve gizli pencerede güvenli oturum testiyle ilişkilendiren hesap bilgileri incelemesi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>Profil bilgileri</strong> altındaki e-postayı doğrulayın. <strong>Parola ve 2FA</strong> bölümünü inceleyin. Yeni parolayı gizli pencerede test edin. <a class="workflow-map-full" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Profil → Profil bilgileri** bölümünü açıp **E-posta adresi** alanını okuyun. **Doğrulandı**, kayıtlı adresin doğrulandığını; **Doğrulanmadı**, doğrulanmadığını belirtir.
2. **Profil → Parola ve 2FA** bölümünü açın.
3. **Parola** satırında **Parolayı değiştir** varsa hesap e-posta ve parolayla oturum açmayı zaten destekler.
4. **Yok** yazıyorsa **Parola belirle** seçeneğini seçin. **Yeni parola** ve **Yeni parola tekrarı** alanlarını en az 8, en fazla 256 karakterle doldurun.
5. İletişim kutusunda **Parola belirle** seçeneğini seçin. Başarı mesajı **Parola belirlendi — Artık e-posta adresiniz ve parolanızla da oturum açabilirsiniz.** olur.
6. Geçerli oturumu açık tutun. Gizli tarayıcı penceresinde **Profil bilgileri** bölümündeki e-posta ve yeni parolayla oturum açın.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Oturum açma testindeki hesapla eşleşmesi gereken e-postayı gösteren Profil bilgileri referansı." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Parolayı test ederken burada gösterilen <strong>E-posta adresi</strong> değerini aynen kullanın. Görünen adı değiştirmek bu hesap bilgisini değiştirmez. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Kurallar ve etkiler

OAuth ile oluşturulmuş hesaplar ilk parolayı belirlerken mevcut parola gerektirmez. Zaten parolası olan hesaplarda **Parolayı değiştir** kullanılmalı ve **Mevcut parola** girilmelidir. Başarılı parola güncellemesi, isteği yapan erişim bilgisini korur. Diğer tarayıcı ve mobil oturumları sonlandırır. O cihazlarda yeniden oturum açmaya hazır olun.

Web profilinde parolası olmayan hesapta iki adımlı doğrulama açılamaz. Daha sonra kapatmak parola doğrulaması gerektirir. Önce parola belirleyin. Sonra e-posta veya kimlik doğrulama uygulamasıyla 2FA’yı ayarlayın.

Oturum açma sayfasındaki son kullanılan rozeti, o tarayıcıda saklanan kolaylaştırıcı bir ipucudur. Hesaba bağlı kimlik sağlayıcılarının güvenilir envanteri değildir.

## Sorun giderme

**Parolalar eşleşmiyor**, iki yeni değerin farklı olduğunu belirtir. 8 karakterin altında **Parola çok kısa** gösterilir. Gizli pencere testi başarısızsa ilk oturumu açık tutup e-postayı yeniden doğrulayın. Tekrar tekrar tahmin etmek yerine [Parola sıfırlama](/account/reset-password) rehberini kullanın.

## Beklenen sonuç

Hesabın doğrulanmış e-postasını ve parola durumunu bilirsiniz. Yeni parola, Google, GitHub veya Apple erişimini kaldırmadan aynı hesapta oturum açar.

## İlgili rehberler

- [Profil ayarlarını güncelleme](/account/profile-settings)
- [Parola sıfırlama](/account/reset-password)
- [İki adımlı doğrulama kullanma](/account/two-factor)
