---
{
  "articleId": "hc-passkeys",
  "locale": "tr",
  "revision": 2,
  "title": "Geçiş anahtarı ekleyip onunla oturum açın",
  "summary": "Parola ve 2FA bölümünde geçiş anahtarı oluşturup ad verin. Web’de, masaüstünde veya telefonda yüzünüz, parmak iziniz ya da PIN’inizle dosya.dev’de oturum açın.",
  "category": "account",
  "articleSlug": "passkeys",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/web/src/pages/profile/passkeys.tsx, apps/web/src/pages/profile/password.tsx, apps/web/src/components/passkey-prompt.tsx, apps/web/src/pages/login.tsx, apps/web/src/lib/passkey-sign-in.ts, apps/web/src/pages/connect/desktop-passkey.tsx, apps/web/src/i18n/messages/en.json, apps/api/src/pages/api/me/passkeys/options.ts, apps/api/src/pages/api/me/passkeys/index.ts, apps/api/src/pages/api/me/passkeys/prompt.ts, apps/api/src/lib/passkeys/proof.ts, apps/api/src/lib/passkeys/routes.ts, apps/api/src/lib/notifications/catalog.ts, apps/desktop/src/renderer/pages/LoginPage.tsx, apps/mobile/src/profile/PasskeysSection.tsx, apps/mobile/src/ui/PasskeySignIn.tsx ve apps/mobile/src/i18n/messages/en.json kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için üretim ortamında geçiş anahtarı oluşturulmadı veya kullanılmadı. Mobil ve masaüstü akışları cihazda çalıştırılmadı.",
  "related": [
    "hc-two-factor",
    "hc-identity-methods",
    "hc-sessions"
  ],
  "keywords": [
    "geçiş anahtarı",
    "geçiş anahtarı ekleme",
    "geçiş anahtarıyla oturum açma",
    "Face ID ile oturum açma",
    "parmak izi",
    "parolasız oturum açma"
  ],
  "sourceRevision": 2,
  "sourceHash": "8ea2be3d7746913c07ac73eb95e3fa6751015d8307c8c0193605a646afc06be7"
}
---
Geçiş anahtarı, dosya.dev’de yüzünüz, parmak iziniz veya cihaz PIN’inizle oturum açmanızı sağlar. Parola yazmazsınız ve sizden iki adımlı doğrulama kodu istenmez. Geçiş anahtarını cihazınız veya parola yöneticiniz saklar. Biz yalnızca açık anahtarı saklarız; bu anahtar tek başına oturum açmaya yetmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/passkeys-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/passkeys-help-workflow-2026-11-27.webp" alt="Dört panel: Parola ve 2FA altında Geçiş anahtarları bölümünü açma, kimliğinizi doğrulama, geçiş anahtarına ad verip oluşturma ve onunla oturum açma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Geçiş anahtarını <strong>Parola ve 2FA</strong> sayfasından ekleyin. Sonraki oturum açışınızda <strong>Geçiş anahtarıyla oturum aç</strong> seçin. <a class="workflow-map-full" href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-help-workflow-2026-11-27-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Geçiş anahtarlarını destekleyen bir tarayıcıda dosya.dev’de oturum açın. Tarayıcı desteklemiyorsa sayfada **Bu tarayıcı geçiş anahtarlarını desteklemiyor.** yazar ve ekleme düğmesi gri kalır.
- Kimliğinizi doğrulamanız gerekir. Hesabınızın parolası varsa parolayı girersiniz. Google, GitHub veya Apple ile kaydolup hiç parola belirlemediyseniz bunun yerine size 6 haneli bir kod e-postayla göndeririz.
- Her hesapta en çok 20 geçiş anahtarı olabilir.
- Geçiş anahtarı Vault’un kilidini açmaz. Vault için yine Vault parolanız gerekir.

## Adımlar: web’de geçiş anahtarı ekleyin

1. Profil fotoğrafı menüsünü açın, **Profil** ve ardından **Parola ve 2FA** seçin. Doğrudan [Parola ve 2FA](https://app.dosya.dev/profile/password) sayfasına da gidebilirsiniz.
2. **Geçiş anahtarları** bölümüne kaydırıp **Geçiş anahtarı ekle** seçin. **Geçiş anahtarı ekle** penceresi açılır.
3. Kimliğinizi doğrulayın.
   - Parolayla: parolanızı **Mevcut parola** alanına yazıp **Devam et** seçin.
   - Parola olmadan: pencereyi açtığınızda size bir kod e-postayla göndeririz. Kodu **6 haneli kod** alanına yazıp **Devam et** seçin. Kod gelmezse **Kodu yeniden gönder** seçin.
4. Geçiş anahtarına ad verin. Cihazınıza göre **iPhone**, **Mac** veya **Windows** gibi bir ad öneririz. Bu adı değiştirebilirsiniz. Adlar en çok 60 karakter olabilir.
5. **Geçiş anahtarı oluştur** seçin. Tarayıcınız veya cihazınız yüzünüz, parmak iziniz, PIN’iniz ya da güvenlik anahtarınızla onay ister.
6. **Geçiş anahtarı eklendi** mesajını ve **Artık bu geçiş anahtarıyla oturum açabilirsiniz.** satırını bekleyin.

Oturum açtıktan sonra **Sign in faster with your face or fingerprint.** yazan bir çubuk da görebilirsiniz. Aynı adımları başlatmak için **Geçiş anahtarı ekle**, çubuğu gizlemek için **Daha sonra** seçin. Çubuğu kapatırsanız 30 gün sonra yeniden sorarız. İkinci kez **Daha sonra** seçtiğinizde artık sormayız.

## Adımlar: mobil uygulamada geçiş anahtarı ekleyin

1. Profilinizi açıp **Parola ve 2FA** seçeneğine dokunun.
2. **Geçiş anahtarları** bölümünde **Geçiş anahtarı ekle** seçeneğine dokunun.
3. Parolanızı **Parolanızı onaylayın**, e-postadaki kodu ise **E-postayla gönderilen kodu girin** alanına yazıp **Devam et** seçeneğine dokunun.
4. Sistem istemini onaylayın. Uygulama anahtara telefonunuzun model adını verir.

Mobil uygulamada geçiş anahtarı yeniden adlandırılamaz. Daha anlaşılır bir ad vermek için web’i kullanın.

## Beklenen sonuç

Yeni geçiş anahtarı **Geçiş anahtarları** listesinde adıyla görünür. Altındaki satırda **Eklendi**, tarih ve **Not used yet** yazar. İlk oturum açmadan sonra bu satır **Son kullanım** tarihini gösterir. **Senkronize** rozeti, anahtarı parola yöneticinizin yedeklediğini gösterir. Böylece anahtar diğer cihazlarınızda da kullanılabilir.

Ayrıca **A passkey was added to your account** başlıklı bir bildirim göndeririz. Bu anahtarı siz eklemediyseniz hemen kaldırın ve parolanızı değiştirin.

## Adımlar: geçiş anahtarıyla oturum açın

- **Web’de:** oturum açma sayfasında **Geçiş anahtarıyla oturum aç** seçip istemi onaylayın. Önce e-posta adresinizi yazmanız gerekmez.
- **Masaüstü uygulamasında:** **Geçiş anahtarıyla oturum aç** seçin. Tarayıcınızda **Sign in to the dosya desktop app** başlıklı bir sayfa açılır. Orada **Geçiş anahtarıyla oturum aç** seçin. İstemden sonra sayfada **You can return to the desktop app** yazar ve uygulama oturum açmayı tamamlar.
- **Mobil uygulamada:** oturum açma ekranında **Geçiş anahtarıyla oturum aç** seçeneğine dokunup istemi onaylayın.

Geçiş anahtarıyla açılan oturum normal bir oturumdur ve diğer cihazlarınızla birlikte [etkin oturumlar](/account/sessions) altında görünür.

## Sorun giderme

- **Bu cihazda hesabınız için zaten bir geçiş anahtarı var.** Mevcut anahtarı kullanın veya önce onu kaldırın.
- **Password is incorrect** veya **That code is not correct.** Girdiğiniz değeri kontrol edip yeniden deneyin. Beş hatalı denemeden sonra birkaç dakika bekleyin.
- **That code has expired. Request a new one.** Kodlar 10 dakika geçerlidir. **Kodu yeniden gönder** seçin.
- **You have reached the limit of 20 passkeys. Remove one to add another.** Eski bir geçiş anahtarını kaldırıp yeniden deneyin.
- **We couldn't sign you in with that passkey. Try again or use another sign-in method.** Geçiş anahtarı hesabınızdan kaldırılmış veya başka bir hesaba ait olabilir. Bunun yerine parolanızla veya sağlayıcınızla oturum açın.
- **Bu cihazda geçiş anahtarı kullanılamadı. Yeniden deneyin veya başka bir oturum açma yöntemi seçin.** Cihaz istemi tamamlayamadı. Başka bir cihaz veya oturum açma yöntemi deneyin.
- Masaüstü sayfasında **Bu bağlantı eksik** görünüyorsa tarayıcı, oturum açma bilgileri olmadan açılmıştır. Masaüstü uygulamasından yeniden başlayın.
- Telefonda **Geçiş anahtarını kaydetmek için bu cihazda bir parola yöneticisini etkinleştirin.** görünüyorsa geçiş anahtarını saklayabilecek bir parola yöneticisi henüz yoktur. Telefonunuzun ayarlarından bir parola yöneticisini etkinleştirin.

Cihaz istemini onaylamadan kapatırsanız hiçbir şey değişmez ve hata görünmez. Hazır olduğunuzda yeniden deneyin.

## İlgili rehberler

- [İki adımlı doğrulamayı açın](/account/two-factor)
- [Hesap bilgilerini ve oturum açma yöntemlerini inceleyin](/account/identity-and-sign-in)
- [Geçiş anahtarını kaldırın veya cihaz kaybından sonra erişimi kurtarın](/account/passkeys-remove-or-recover)