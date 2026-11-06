---
{
  "articleId": "hc-two-factor-reenroll-after-recovery",
  "locale": "tr",
  "revision": 1,
  "title": "Kurtarmadan sonra iki adımlı doğrulamayı yeniden kurun",
  "summary": "Kurtarma koduyla erişimden sonra dosya.dev uygulama 2FA’sını yeniden kurun. Eski gizli değeri değiştirip oturumu güvenle bitirmeden önce yeni kodları doğrulayın.",
  "category": "account",
  "articleSlug": "two-factor-reenroll-after-recovery",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/login-2fa.tsx, apps/api/src/pages/api/auth/2fa/verify.ts, apps/api/src/pages/api/me/2fa/disable.ts ve apps/api/src/pages/api/me/2fa/verify-totp.ts üzerinden yerel kaynak doğrulaması yapıldı. Üretimde 2FA değişikliği yapılmadı.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "kurtarmadan sonra iki adımlı doğrulamayı yeniden kurma",
    "İki adımlı doğrulama işlemleri",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "c361c472c480214b0e843d4d510ba364b6d385c0d56a372a406d0e7363b03971"
}
---
Kurtarma kodu bir kez oturum açar. Uygulamayla 2FA’yı kapatmaz veya kaybolan gizli değeri geri getirmez. Açılan güvenilir oturum bitmeden ikinci adımı değiştirmek için o oturumu kullanın.

<figure class="help-screenshot"><a href="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp" alt="Tek kullanımlık kurtarma kodundan 2FA’yı kapat, yeni uygulama gizli değeri ve yeni kodlara uzanan yeniden kurulum şeması." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kurtarılan oturum kaybolan ikinci adımı yok etmek, Doğrula ve etkinleştir işlemini tamamlamak ve yeni verilen kodları saklamak için kullanılır. <a href="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. E-posta/parolayla oturum açmayı tamamlayıp **Kurtarma kodu kullan** seçin. Bir XXXX-XXXX değeri girip **Kurtarma kodu kullan** seçin. Boşluklar ve kısa çizgiler normalleştirilir. Başarılı kod bölünmez bir işlemle kullanıldı olarak işaretlenir.
2. Oturum açma doğrulaması 5 dakika sürer ve 5 denemeye izin verir. Hatalarda **Invalid code. N attempts remaining.** sayacı azalır. Sınırda **Too many attempts. Please log in again.** döner.
3. **Profil → Parola ve 2FA** bölümünü açın. Geçerli parolayı bildiğinizi doğrulayın. Yalnızca OAuth hesabı, 2FA’yı kapatmadan önce parola belirlemelidir.
4. **Kapat** seçip parolayı verin ve **2FA'yı kapat** işlemini tamamlayın. Eski uygulama gizli değeriyle kalan eski kurtarma kodlarının tümü yok edilir.
5. Hemen **Kimlik doğrulama uygulamasını etkinleştir** seçin. Yeni QR kodunu tarayıp altı haneli değeri girin ve **Doğrula ve etkinleştir** seçin.
6. Yeni gösterilen on kurtarma kodunu saklayıp **Kimlik doğrulama uygulaması** rozetini doğrulayın.
7. İkinci adım hırsızlık veya hesabın ele geçirilmesi nedeniyle kaybedildiyse oturumları inceleyin.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Parola ve 2FA menüsü vurgulanmış, Kimlik doğrulama uygulamasını etkinleştir seçeneği görünen güvenlik ayarları." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Görünen Kimlik doğrulama uygulaması satırı Açık değil der ve yeni kurulumu başlatan düğmeyi sunar. <a href="/screenshots/two-factor-start-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Kapatma ile başarılı kurulum arasındaki kısa sürede hesapta ikinci adım bulunmaz. Kimlik doğrulanmış tarayıcıyı özel tutun ve başından ayrılmadan değişimi tamamlayın.

## Beklenen sonuç

Girişte kullanılan kurtarma kodu yeniden kullanılamaz. Kaybolan uygulama gizli değeri artık çalışmaz. Yeni uygulama geçerli TOTP kodları üretir. Yalnızca yeni kurtarma kodları kullanılabilir kalır.

## İlgili kılavuzlar

- [İki adımlı doğrulamayı kurun](/account/two-factor)
- [İki adımlı doğrulama kurtarmasını kullanın](/account/two-factor-recovery)
