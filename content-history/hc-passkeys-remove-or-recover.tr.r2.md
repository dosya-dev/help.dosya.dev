---
{
  "articleId": "hc-passkeys-remove-or-recover",
  "locale": "tr",
  "revision": 2,
  "title": "Geçiş anahtarını kaldırın veya cihaz kaybından sonra erişimi kurtarın",
  "summary": "dosya.dev geçiş anahtarınızı yeniden adlandırın veya kaldırın. Anahtarın bulunduğu cihaz kaybolur, çalınır ya da değişirse ne yapacağınızı ve parola sıfırlamanın etkisini öğrenin.",
  "category": "account",
  "articleSlug": "passkeys-remove-or-recover",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/web/src/pages/profile/passkeys.tsx, apps/web/src/i18n/messages/en.json, apps/api/src/pages/api/me/passkeys/[id].ts, apps/api/src/lib/passkeys/assertion.ts, apps/api/src/lib/passkeys/reset.ts, apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/auth/reset-password-code.ts, apps/api/src/lib/notifications/catalog.ts, apps/mobile/src/profile/PasskeysSection.tsx ve apps/mobile/src/i18n/messages/en.json kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Üretim ortamında hiçbir geçiş anahtarı yeniden adlandırılmadı, kaldırılmadı veya sıfırlanmadı. Mobil uygulama cihazda çalıştırılmadı.",
  "related": [
    "hc-passkeys",
    "hc-sessions-lost-device-response",
    "hc-password-reset"
  ],
  "keywords": [
    "geçiş anahtarını kaldırma",
    "geçiş anahtarını yeniden adlandırma",
    "kaybolan telefon geçiş anahtarı",
    "çalınan cihaz",
    "parola sıfırlama sonrası kaldırılan geçiş anahtarı"
  ],
  "sourceRevision": 2,
  "sourceHash": "22126ca967ca5ed4b5520e1f83a8c8be307777ef22469063f6c47f32d2435b70"
}
---
Geçiş anahtarlarınız **Profil → Parola ve 2FA** sayfasında, **Geçiş anahtarları** bölümünde listelenir. Buradan anahtara daha net bir ad verebilir veya onu hesabınızdan kaldırabilirsiniz. Kaldırmak yalnızca o anahtarla oturum açmayı engeller. Parolanız, Google, GitHub ya da Apple ile oturum açma ve iki adımlı doğrulama ayarlarınız aynı kalır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" alt="Dört panel: Parola ve 2FA sayfasında geçiş anahtarını bulma, yeniden adlandırma, kaybolan cihazın anahtarını kaldırma ve yeni cihazda anahtar ekleme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce kaybolan cihazın geçiş anahtarını kaldırın. Ardından o cihazın oturumlarını kapatıp yeni cihazda geçiş anahtarı ekleyin. <a class="workflow-map-full" href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar: geçiş anahtarını yeniden adlandırın

1. Web’de [Parola ve 2FA](https://app.dosya.dev/profile/password) sayfasını açın.
2. Anahtarı **Geçiş anahtarları** listesinde bulup **Yeniden adlandır** seçin.
3. **Geçiş anahtarını yeniden adlandır** alanına yeni adı yazın. Ad en çok 60 karakterdir.
4. **Kaydet** seçip **Geçiş anahtarının adı değişti** mesajını bekleyin.

Yeniden adlandırma yalnızca web’de yapılır. Mobil uygulamada liste görünür ama bu düğme yoktur.

## Adımlar: geçiş anahtarını kaldırın

1. **Parola ve 2FA** sayfasını açıp anahtarı **Geçiş anahtarları** bölümünde bulun.
2. **Kaldır** seçin. Telefonda anahtarın satırındaki **Kaldır** seçeneğine dokunun.
3. **Emin misiniz?** penceresi anahtarın adını gösterir ve onunla artık oturum açılamayacağını belirtir. Onaylamak için **Kaldır** seçin.
4. **Geçiş anahtarı kaldırıldı** mesajını bekleyin. Anahtar listeden çıkar.

**A passkey was removed from your account** başlıklı bir bildirim göndeririz. Anahtarı siz kaldırmadıysanız parolanızı hemen değiştirin.

Geçiş anahtarını dosya.dev’den kaldırmak onu cihazınızdan veya parola yöneticinizden silmez. Orada kalan kaydı kendiniz silebilirsiniz. Silseniz de silmeseniz de bu anahtarla artık dosya.dev’de oturum açılamaz.

## Cihazınızı kaybederseniz veya değiştirirseniz

Önce geçiş anahtarının satırına bakın. **Senkronize** rozeti, anahtarı parola yöneticinizin yedeklediğini gösterir. Bu durumda aynı yöneticiyi kullanan başka bir cihazdan genellikle onunla oturum açabilirsiniz. Bu rozeti olmayan geçiş anahtarı yalnızca kaybolan cihazdaydı.

1. **Başka bir yolla oturum açın.** E-posta ve parolanızı, **Google ile devam et**, **GitHub ile devam et** veya **Apple ile devam et** seçeneğini ya da başka bir cihazdaki senkronize geçiş anahtarını kullanın. İki adımlı doğrulama açıksa bu yöntemler için yine kodunuz veya bir kurtarma kodu gerekir.
2. **Kaybolan geçiş anahtarını kaldırın.** **Parola ve 2FA** sayfasını açıp kayıp cihazın adını taşıyan anahtarı kaldırın. **Son kullanım** tarihi onu tanımanıza yardımcı olabilir.
3. **Eski oturumları sonlandırın.** Kaybolan cihazda oturum hâlâ açık olabilir. Kapatmak için [Oturum açık olan cihaz kaybolduğunda dosya.dev hesabını koruyun](/account/sessions-lost-device-response) rehberini izleyin.
4. **Yeni cihazınıza geçiş anahtarı ekleyin.** [Geçiş anahtarı ekleyip onunla oturum açın](/account/passkeys) rehberine bakın.

## Hiç oturum açamıyorsanız

Hesabınıza girmenin tek yolu kaybolan cihazdaysa oturum açma sayfasından parolanızı sıfırlayın. Adımları [Oturum açın ve unuttuğunuz parolayı sıfırlayın](/account/reset-password) rehberinde bulabilirsiniz.

Parola sıfırlama yalnızca kaybolanı değil, hesaptaki tüm geçiş anahtarlarını kaldırır. Böylece başka birinin eklediği bir anahtar sıfırlamadan sonra çalışmaz. **Your passkeys were removed** başlıklı bir bildirim göndeririz. Hesaba yeniden girince elinizdeki cihazlara yeni geçiş anahtarları ekleyin.

## Beklenen sonuç

Kaybolan ya da istenmeyen anahtar artık **Geçiş anahtarları** bölümünde görünmez ve onunla oturum açılamaz. Parolanızı sıfırlamadığınız sürece diğer anahtarlarınız çalışır.

## Sorun giderme

- **Geçiş anahtarı kaldırılamadı.** veya **Geçiş anahtarı yeniden adlandırılamadı.** mesajı görünürse sayfayı yenileyip yeniden deneyin.
- **Passkey not found** görünüyorsa anahtar zaten kaldırılmıştır (belki başka bir cihazdan). Listeyi yenileyin.
- Kaldırdığınız bir geçiş anahtarı cihazınızın oturum açma isteminde hâlâ görünüyorsa bu, parola yöneticinizdeki kopyadır. Onu seçerseniz **We couldn't sign you in with that passkey. Try again or use another sign-in method.** mesajı görünür. Anahtarı parola yöneticisinden silin.

## İlgili rehberler

- [Geçiş anahtarı ekleyip onunla oturum açın](/account/passkeys)
- [Oturum açık olan cihaz kaybolduğunda dosya.dev hesabını koruyun](/account/sessions-lost-device-response)
- [İkinci adım kullanılamadığında erişimi kurtarın](/account/two-factor-recovery)