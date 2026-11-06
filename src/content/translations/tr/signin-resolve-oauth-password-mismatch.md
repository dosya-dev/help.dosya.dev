---
{
  "articleId": "hc-signin-resolve-oauth-password-mismatch",
  "locale": "tr",
  "revision": 1,
  "title": "OAuth ve parola kimliği uyuşmazlığını giderin",
  "summary": "Hesabın ilk yöntemini belirleyip parola ekleyerek Google, GitHub, Apple ve parolayla dosya.dev oturum açma karışıklığını giderin.",
  "category": "account",
  "articleSlug": "signin-resolve-oauth-password-mismatch",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/login.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/lib/oauth-accounts.ts ve apps/api/src/pages/api/me/password.ts üzerinden yerel kaynak doğrulaması yapıldı. Üretimde kimlik doğrulama denenmedi. 2026-10-23 tarihli dar kaynak düzeltmesi apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts ve src/pages/contact.astro üzerinden kontrol edildi. Önbelleğe yansıma ve uygun durumlarda işlemi yapanla bağlantılı erişim bilgilerinin korunması açıklandı. Web üzerinden geçersiz kılma ve oturum kapalıyken iletişim adımları güncellendi. Üç adımlık TOTP aralığı saat sapması toleransından ayrıldı. Mevcut tam inceleme tarihi ve ekran görüntüleri ilk kapsamını korur. Üretimde hesap işlemi yapılmadı.",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "oturum açma OAuth parola uyuşmazlığını giderme",
    "Hesap erişimini kurtarma ayrıntıları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "08979a56397571c48c4b666cd710887973a0c6ea2d9ac0a8a471a620f75aff31"
}
---
Google, GitHub veya Apple ile oluşturulan hesapta başlangıçta kullanılabilir dosya.dev parolası yoktur. Tahmin edilen sağlayıcı parolası girilirse diğer hatalı parolayla oturum açmalar gibi **Invalid email or password** yanıtı alınır.

<figure class="help-screenshot"><a href="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp"><img src="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp" alt="Google/GitHub/Apple ile devam et, Parola — Yok ve Parola belirle adımlarını gösteren OAuth oturum açma şeması." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kimlik akışı önce bağlı sağlayıcıya döner. Ardından istenirse Parola ve 2FA bölümünde dosya.dev parolası ekler. <a href="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Oturum aç** ekranında ilk seçtiğiniz sağlayıcıyı kullanın: **Google ile devam et**, **GitHub ile devam et** veya **Apple ile devam et**. **Son kullanım** rozeti sunucunun doğruladığı hesap geçmişini değil yalnızca bu tarayıcının sakladığı seçimi yansıtır.
2. Sağlayıcı hatalarında tam hata bandını izleyin. Eksik e-posta, doğrulanmış/herkese açık sağlayıcı e-postası ve e-posta erişimi ister. İptal, oturum açmanın iptal edildiğini belirtir. Diğer hatalar başka yöntem sunar.
3. Sağlayıcıyla oturum açtıktan sonra **Profil → Parola ve 2FA** bölümünü açın. Yalnızca OAuth kullanan hesapta **Parola — Yok** ve **Parola belirle** görünür.
4. En az 8 karakterli parola belirleyin. Henüz parola belirlenmediği için mevcut parola istenmez. Başarıda **Parola belirlendi — Artık e-posta adresiniz ve parolanızla da oturum açabilirsiniz.** yazar.
5. Sonraki ziyaretlerde bağlı sağlayıcı kimliği veya yeni e-posta/parola aynı dosya.dev hesabına erişir.
6. Sağlayıcı e-postası değişirse sabit sağlayıcı kimliği mevcut hesaba bağlı kalır. İlk bağlantıda standartlaştırılmış e-posta eşleşmesi sağlayıcıyı mevcut dosya.dev hesabına bağlayabilir.
7. Sağlayıcı farklı kimlik veya erişilemeyen yönlendirme adresi döndürürse ikinci hesap oluşturmadan önce desteğe ulaşın.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Aynı hesabı tekrar oluşturmak yerine amaçlanan hesaba dönmek için e-posta girişi içeren dosya.dev kimlik doğrulama kurtarma ekranı." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Erişilemeyen yönlendirme adresi veya farklı sağlayıcı kimliği oturum açmayı engellerse hesap kurtarmayı veya ilk sağlayıcıyı kullanın. <a href="/screenshots/account-password-reset-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Parola belirlemek güvenlik değişikliğidir. İşlemi yapanın ve aynı cihazda doğrudan bağlantılı erişim bilgilerinin oturumu açık kalır. Diğer tarayıcı/mobil erişim bilgileri geçersiz kılınır ve önbellek geçersizleştirmesi başlar. Başka işçi örneği veya uç önbellek yetkilendirmeyi kısa süre koruyabilir. Önbellek değişikliği yansıyınca kontrolünüzdeki başka cihazdan yeni kimlik doğrulamalı istekle reddi doğrulayın. Sağlayıcı parolası değişmez.

## Beklenen sonuç

İlk sağlayıcı amaçlanan dosya.dev hesabını açar. İstenirse **Parola belirle** çalışan ikinci bir yöntem ekler. Çalışma alanı üyeliği ve dosyalar kimlikler arasında taşınmak yerine belirlenen hesapta kalır.

## İlgili kılavuzlar

- [Parolanızı sıfırlayın](/account/reset-password)
- [Oturum açma yöntemlerini öğrenin](/account/identity-and-sign-in)
