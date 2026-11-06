---
{
  "articleId": "hc-mobile-two-factor-signin",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde iki adımlı oturum açmayı tamamlayın",
  "summary": "dosya.dev mobil oturumunu e-posta, doğrulayıcı veya kullanılmamış kurtarma koduyla açın. Süre ya da deneme sınırına ulaşıldığında güvenli biçimde yeniden başlayın.",
  "category": "account",
  "articleSlug": "mobile-two-factor-signin",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(auth)/2fa.tsx, apps/mobile/src/auth/api.ts, apps/mobile/src/auth/authStore.ts, apps/api/src/pages/api/auth/mobile/login.ts, apps/api/src/pages/api/auth/mobile/2fa.ts, apps/api/src/lib/totp.ts, apps/api/src/lib/totp-consume.ts ve apps/api/src/lib/recovery.ts kaynaklarıyla incelendi. Gerçek e-posta, doğrulayıcı cihazı, fiziksel telefon veya üretim oturumu denenmedi.",
  "related": [
    "hc-mobile-signin",
    "hc-two-factor",
    "hc-sessions"
  ],
  "keywords": [
    "dosya.dev mobil 2FA",
    "e-posta doğrulama koduyla oturum açma",
    "doğrulayıcı uygulama bulut depolama",
    "kurtarma koduyla oturum açma",
    "iki adımlı doğrulama deneme sınırı"
  ],
  "sourceRevision": 6,
  "sourceHash": "47a14fa7aedbd00446453010a992f9f86ada1f41e5e74079c54a4dd1da15340a"
}
---
Hesapta e-posta veya doğrulayıcı 2FA açıksa dosya.dev parola ya da kimlik sağlayıcısıyla oturum açmadan sonra ikinci doğrulama ister. İlk başarılı adım **beş dakikalık** doğrulama isteği oluşturur. Henüz açık mobil oturum oluşturmaz.

Mobil ekran hesabın belirttiği yöntemi kabul eder ve **Kurtarma kodu kullan** seçeneğini de sunar. Çalışma alanı rolleri ve planlar bu hesap güvenliği kontrolünü değiştirmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" alt="Beş dakikalık doğrulama isteği, yöntem seçimi ve yeni oturumu gösteren mobil iki adımlı oturum açma haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Doğrulama süresi dolmadan hesabın istediği yöntemi tamamlayın veya kayıtlı kurtarma kodlarından birini kullanın. <a class="workflow-map-full" href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- **Tekrar hoş geldiniz** ekranında doğru hesap için parola, Google, GitHub veya Apple adımını tamamlayın.
- E-posta 2FA için dosya.dev hesabının gelen kutusunu açın. Konusu altı haneli kodla başlayan en yeni iletiyi kullanın.
- Doğrulayıcı 2FA için `dosya.dev` kaydında görünen güncel altı haneli değeri kullanın.
- İki yöntem de yoksa doğrulayıcı 2FA açılırken veya yeniden oluşturulurken kaydettiğiniz kullanılmamış kurtarma kodunu bulun.

## Adımlar

1. **İki adımlı doğrulama** başlıklı ekranı bekleyin.
2. Alt başlığı okuyun. E-posta hesaplarında **E-postayla gönderdiğimiz kodu girin**, doğrulayıcı hesaplarında **Kimlik doğrulama uygulamanızdaki kodu girin** görünür.
3. **Kod** alanına altı haneyi girip **Doğrula** seçeneğine dokunun. Doğrulayıcı değerleri 30 saniyede değişir. Saat sapması için dosya.dev mevcut aralığı ve önceki/sonraki birer aralığı kabul eder.
4. Kurtarma için **Kurtarma kodu kullan** seçeneğine dokunun. Alan **Kurtarma kodu**, ikincil işlem **Kimlik doğrulama kodu kullan** olur.
5. Kayıtlı bir kurtarma değerini girin. Üretilen kodlar `XXXX-XXXX` biçiminde sekiz karakterdir. Doğrulama boşlukları ve kısa çizgiyi yok sayar.
6. **Doğrula** seçeneğine bir kez dokunun. Geçerli doğrulama tüketilir ve oturum sekmeleri açılır.
7. **Ayarlar** bölümünde kimlik kartına dokunup **Oturumlar** bölümünü açın. **Bu cihaz** işaretli yeni satırı bulun. Bu satır ikinci adımın tamamlandığını ve mobil oturum oluşturulduğunu kanıtlar.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Mobil iki adımlı doğrulamadan sonra ulaşılan hesabı doğrulamak için dosya.dev profil kimlik ekranı." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Doğrulamadan sonra yeni oturumu kullanmadan önce hesap e-postasını doğrulayın. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Doğrulama ekranı ancak sunucu yöntemi kabul edince kapanır. dosya.dev bir saatlik mobil erişim belirtecini ve en fazla 60 günlük yenilenebilir oturum erişim bilgisini saklar, doğru hesabı gösterir ve telefonu **Oturumlar** bölümünde listeler.

## Sınırlar ve geri alınamayan etkiler

- Etkin doğrulama isteğinde gönderilen her boş olmayan değer beş denemeden birini kullanır. Hata kalan denemeleri belirtir.
- Sınırdan sonra **Too many attempts. Please log in again.** döner. Parola veya sağlayıcıyla yeniden oturum açmak gerekir.
- İsteğin süresi ilk adımdan beş dakika sonra dolar. Mobil 2FA ekranında yeniden gönder düğmesi yoktur. Yeni istek ve e-posta kodu için oturum açmayı yeniden başlatın.
- Korumalı bir işlemde kabul edilen doğrulayıcı değeri aynı zaman aralığında tekrar kullanılamaz.
- Kurtarma kodu tek kullanımlıktır. Aynı kodu kullanan eşzamanlı iki istek birden kabul edilemez.
- TOTP kaydı on kurtarma kodu oluşturur. Mevcut sayı **Ayarlar → Güvenlik** bölümünde görünür. Yeniden oluşturmak önceki kümenin tümünü geçersiz kılar.

## Sorun giderme

**“Invalid code. 4 attempts remaining.” görünüyor.** İstenen yöntemi doğrulayıp en yeni e-postayı kullanın veya yeni doğrulayıcı aralığını bekleyin. Her ret bir deneme kullandığından tahmine devam etmeyin.

**“This challenge has expired. Please log in again.” görünüyor.** **Tekrar hoş geldiniz** ekranına dönüp ilk adımı yineleyin. Yeni doğrulamayı beş dakika içinde tamamlayın.

**“This challenge has already been used. Please log in again.” görünüyor.** Belirteç daha önce başarılı bir istekte tüketilmiştir. Ekranı yeniden göndermek yerine yeni oturum açın.

**Başka oturumdan hemen sonra doğrulayıcı kodu reddedildi.** Sunucu kabul edilmiş TOTP aralığını tek kullanımlık yapar. Uygulamanın sonraki altı haneli değeri göstermesini bekleyin.

**E-posta hiç gelmiyor.** Gereksiz klasörünü ve hesap adresini kontrol edin. İlk adım **Could not send verification email. Try again.** döndürürse tüm oturum akışını daha sonra deneyin. Gönderim başarısızsa kullanılabilir doğrulama isteği kaydedilmez.

## İlgili rehberler

- [Mobilde dosya.dev hesabınızda oturum açın](/account/mobile-sign-in)
- [İki adımlı doğrulamayı ayarlayın](/account/two-factor)
- [Oturumları inceleyip iptal edin](/account/sessions)
