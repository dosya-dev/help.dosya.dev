---
{
  "articleId": "hc-two-factor-confirm-enrollment",
  "locale": "tr",
  "revision": 1,
  "title": "İki adımlı doğrulama kurulumunu onaylayın",
  "summary": "Yeni altı haneli kodla dosya.dev kimlik doğrulama uygulaması kurulumunu onaylayın. Kabul edilen zaman aralığını öğrenip kurtarma kodlarını güvenle çevrimdışı saklayın.",
  "category": "account",
  "articleSlug": "two-factor-confirm-enrollment",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/2fa/verify-totp.ts, apps/api/src/lib/totp.ts ve apps/api/src/lib/totp-consume.ts üzerinden yerel kaynak doğrulaması yapıldı. Üretimde 2FA değişikliği yapılmadı. 2026-10-23 tarihli dar kaynak düzeltmesi apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts ve src/pages/contact.astro üzerinden kontrol edildi. Önbelleğe yansıma ve uygun durumlarda işlemi yapanla bağlantılı erişim bilgilerinin korunması açıklandı. Web üzerinden geçersiz kılma ve oturum kapalıyken iletişim adımları güncellendi. Üç adımlık TOTP aralığı saat sapması toleransından ayrıldı. Mevcut tam inceleme tarihi ve ekran görüntüleri ilk kapsamını korur. Üretimde hesap işlemi yapılmadı.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "iki adımlı doğrulama kurulumunu onaylama",
    "İki adımlı doğrulama işlemleri",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "824b8b7138fdc5ba808cecc28a294a483e13898be71d834991fe015e7258e12c"
}
---
**Kimlik doğrulama uygulamasını etkinleştir** seçeneğini açmak bekleyen gizli değer oluşturur. Altı haneli kod kabul edilmeden uygulamayla 2FA etkinleşmez. Gizli değeri etkinleştirme ve kurtarma kodlarını oluşturma tek veritabanı işlem grubunda yapılır.

<figure class="help-screenshot"><a href="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp" alt="Kimlik doğrulama uygulamasını etkinleştir ve QR taramadan Doğrula ve etkinleştir ile on kurtarma koduna uzanan kurulum şeması." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kurulum yalnızca yeni altı haneli TOTP kabul edilip Kurtarma kodları ekranı gösterilince etkinleşir. <a href="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Profil → Parola ve 2FA → Kimlik doğrulama uygulamasını etkinleştir** yolunu izleyin.
2. QR kodunu tarayın veya gösterilen gizli değeri kimlik doğrulama uygulamanıza girin. Kurulumda sağlayıcı **dosya.dev**, altı hane, SHA-1 ve 30 saniyelik dönem kullanılır.
3. Geçerli kod değişmek üzereyse yenisini bekleyin. Altı hanenin tamamını yazıp **Doğrula ve etkinleştir** seçin.
4. dosya.dev geçerli 30 saniyelik adımı ve hemen önceki veya sonraki birer adımı kabul eder. Bu üç adım 90 saniyeyi kapsar. 90 saniyelik saat sapmasına izin verildiği anlamına gelmez. Geçersiz değer **Invalid code. Check your authenticator app and try again.** döndürür.
5. Kurulum başlatılmadıysa veya bekleyen gizli değer yoksa yanıt **No TOTP secret found. Start setup first.** olur.
6. Başarıdan sonra 10 kurtarma kodunun tamamını **Tümünü kopyala** veya **İndir** ile saklayıp **Tamam** seçin.
7. Ayar satırına dönüp **Kimlik doğrulama uygulaması** rozetini ve **10 koddan 10 kaldı** durumunu doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Parola ve 2FA seçili, kimlik doğrulama uygulaması Açık değil durumunda ve etkinleştirme düğmesi bulunan güvenlik sayfası." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Görselde kimlik doğrulama uygulaması yöntemi henüz kapalıdır. Kurulumu başlatan kontrol gösterilir. <a href="/screenshots/two-factor-start-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Kurulum kodunun zaman adımı kullanıldı olarak kaydedilir. Aynı uygulama koduyla hemen oturum açılamaz. Doğrulamadan pencereyi kapatmak 2FA’yı değiştirmez.

## Beklenen sonuç

Bekleyen şifreli gizli değer etkin uygulama gizli değeri olur. Yöntem TOTP’ye geçer. On tek kullanımlık kurtarma kodu özeti önceki kodların yerini alır. Zorunlu güvenlik bildirimi uygulamayla 2FA’nın açıldığını kaydeder.

## İlgili kılavuzlar

- [İki adımlı doğrulamayı kurun](/account/two-factor)
- [İki adımlı doğrulama kurtarmasını kullanın](/account/two-factor-recovery)
