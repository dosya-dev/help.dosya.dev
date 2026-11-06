---
{
  "articleId": "hc-two-factor-move-new-phone",
  "locale": "tr",
  "revision": 1,
  "title": "İki adımlı doğrulamayı yeni telefona taşıyın",
  "summary": "Kurtarma seçeneklerini koruyup 2FA’yı güvenle kapatarak yeniden açın. Böylece erişimi kaybetmeden dosya.dev kimlik doğrulama uygulamasını yeni telefona taşıyın.",
  "category": "account",
  "articleSlug": "two-factor-move-new-phone",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/2fa/disable.ts ve apps/api/src/pages/api/me/2fa/verify-totp.ts üzerinden yerel kaynak doğrulaması yapıldı. Üretimde 2FA değişikliği yapılmadı.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "iki adımlı doğrulamayı yeni telefona taşıma",
    "İki adımlı doğrulama işlemleri",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "87828d2a15950116c7e019f8a2f8149e26c488e067e82aa8bf5956cc93288f20"
}
---
Güncel web arayüzünde doğrudan “telefonu taşı” düğmesi yoktur. 2FA’yı kapatıp **Kimlik doğrulama uygulaması** yöntemini yeniden açmak gerekir. Gizli değer ve kurtarma kodları değişir. Yeni kurulum başarılı olana kadar eski telefonu, geçerli oturumu ve kullanılmamış kurtarma kodunu koruyun.

<figure class="help-screenshot"><a href="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp" alt="Kapat ve Mevcut parola adımlarından yeni QR, Doğrula ve etkinleştir ve yeni kurtarma kodlarına uzanan yeni telefon 2FA şeması." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>İkinci adımı taşımak, yeni telefonu kurup ayrı oturum açmayı test etmeden önce eski gizli değeri ve kodları bilerek temizler. <a href="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Güvenilir tarayıcıda oturum açıp hesap parolasını bildiğinizi doğrulayın. Yalnızca OAuth kullanan hesaplar önce **Parola belirle** kullanmalıdır. 2FA’yı kapatmak parola gerektirir.
2. Kullanılmamış kurtarma kodunu çevrimdışı saklayın. Eski telefonu henüz silmeyin.
3. **Profil → Parola ve 2FA** bölümünde **Kapat** seçin. **Mevcut parola** alanını doldurup **2FA'yı kapat** seçin. Yanlış erişim bilgileri **Incorrect password** döndürür.
4. Geçişi dikkate alın. Kapatmak etkin ve bekleyen uygulama gizli değerlerini temizler ve mevcut tüm kurtarma kodlarını siler. Hesap geçici olarak ikinci adım olmadan kullanılabilir.
5. **Kimlik doğrulama uygulamasını etkinleştir** seçip yeni QR kodunu yeni telefonda tarayın. Yeni altı haneli kodu girip **Doğrula ve etkinleştir** seçin.
6. Yeni 10 kodu saklayın. Oturumu kapatmadan veya eski cihazı silmeden **Kimlik doğrulama uygulaması** rozetini doğrulayın.
7. Yeni telefonla ayrı oturum açmayı test edin. 2FA adımı 5 dakikada sona erer ve 5 denemeye izin verir. Tekrarlanan hatalarda oturum açmayı yeniden başlatmak gerekir.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Kimlik doğrulama uygulaması Açık değil durumunu ve yeşil etkinleştirme kontrolünü gösteren dosya.dev Parola ve 2FA ekranı." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Görsel Parola kartının altında kapalı uygulama satırını ve kurulum başlangıcını gösterir. <a href="/screenshots/two-factor-start-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Kapatma ve yeniden açma zorunlu güvenlik bildirimleri oluşturur. İkisinden birini siz yapmadıysanız hemen parolayı değiştirip oturumları inceleyin.

## Beklenen sonuç

Yalnızca yeni telefonun gizli değeri kabul edilen uygulama kodlarını üretir. Önceki gizli değer ve eski tüm kurtarma kodları geçersizdir. Yeni verilen on kod, gelecekteki oturum açmaları birer kez kurtarabilir.

## İlgili kılavuzlar

- [İki adımlı doğrulamayı kurun](/account/two-factor)
- [İki adımlı doğrulama kurtarmasını kullanın](/account/two-factor-recovery)
