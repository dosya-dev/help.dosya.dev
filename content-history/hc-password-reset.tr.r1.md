---
{
  "articleId": "hc-password-reset",
  "locale": "tr",
  "revision": 1,
  "title": "Oturum açın ve unuttuğunuz parolayı sıfırlayın",
  "summary": "Parola sıfırlama bağlantısı isteyin, yeni parola seçin ve hesap gerektiriyorsa iki adımlı doğrulamayı tamamlayın.",
  "category": "account",
  "articleSlug": "reset-password",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel oturum açma, unutulan parola, parola sıfırlama ve sıfırlama sonrası 2FA akışları 2026-10-12 tarihinde güncel yerel web uygulaması, API ve parola sıfırlama testleriyle incelendi. E-posta iletimi üretimde sınanmadı.",
  "related": [
    "hc-create-account",
    "hc-two-factor-recovery",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "parolamı unuttum",
    "parolayı sıfırla",
    "oturum aç",
    "sıfırlama e-postası",
    "oturum açma sorunu"
  ],
  "sourceRevision": 1,
  "sourceHash": "45f7af9afbb42e552beb33cdb78d1f90621eee6cb57a7d3b4abba3c0ad46a779"
}
---
E-posta ve parola kullanan hesapta oturum açılamıyorsa **Parolanızı mı unuttunuz?** kullanın. Bağlantı parolayı değiştirir. İki adımlı doğrulama açık hesapta oturum oluşturulmadan ikinci doğrulama yine tamamlanmalıdır.

## Başlamadan önce

- dosya.dev hesabının güncel e-posta adresini kullanın.
- Normalde Google, GitHub veya Apple ile oturum açıp açmadığınızı kontrol edin. Yalnızca sosyal sağlayıcıyla oluşturulan hesapta, Profil bölümünden belirlenene kadar parola olmayabilir.
- E-posta kutusuna, açıksa kimlik doğrulama uygulamasına veya kurtarma kodlarına erişiminiz olsun.
- Kendinize ait bir cihaz kullanın ve bitince parola sıfırlama bağlantısını kapatın.

## Adımlar: sıfırlama isteyip tamamlayın

1. dosya.dev oturum açma sayfasını açıp **Parolanızı mı unuttunuz?** seçin.
2. Hesap e-postasını girip kötüye kullanım denetimini tamamlayın.
3. **Sıfırlama bağlantısı gönder** seçin.
4. Gelen kutusuna ve istenmeyen postaya bakın. Onay, o adresin hesabı olup olmadığını bilerek açıklamaz.
5. En yeni sıfırlama e-postasını açıp bağlantısını izleyin.
6. Görünen koşulları karşılayan yeni parolayı girip doğrulayın.
7. Sıfırlamayı gönderin. Başarılı değişiklikten sonra eski sıfırlama bağlantıları kullanılamaz.
8. İstenirse kimlik doğrulama uygulaması, e-posta veya kurtarma kodunu girin. Parola sıfırlama iki adımlı doğrulamayı atlamaz.
9. Oturum açtıktan sonra etkin oturumları inceleyip tanımadıklarınızı sonlandırın.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="dosya.dev parola sıfırlama: e-posta alanı, kötüye kullanım denetimi ve Sıfırlama bağlantısı gönder düğmesi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Hesap e-postasını girip Sıfırlama bağlantısı gönder seçin. Yanıt, hesap gizliliği için genel kalır. <a href="/screenshots/account-password-reset-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

En yeni geçerli bağlantı sıfırlama formunu açar. Yeni parola kabul edilince 2FA olmayan hesapta normal akış tamamlanıp oturum açılır. 2FA açık hesapta oturum açılmadan önce ikinci doğrulama yapılır.

## Sınırlar ve güvenlik davranışı

- Sıfırlama bağlantılarının süresi dolar ve yalnızca bu işlem içindir. Sayfa geçersiz veya süresi dolmuş diyorsa yenisini isteyin.
- Tekrarlanan istekler bekleme süresi veya istek sıklığı sınırı başlatabilir.
- Form, e-postanın bir hesaba ait olup olmadığını doğrulamaz.
- Parola değiştirmek API anahtarlarını geçersiz kılmaz. Hesabın ele geçirildiğinden şüpheleniyorsanız ayrıca inceleyin.
- Yalnızca sosyal oturum açma kullanan hesapta sağlayıcıyla oturum açın veya oturumunuz açıkken Profil bölümünden parola belirleyin.

## Sorun giderme

**E-posta gelmiyor.** Yazımı doğrulayın, istenmeyen postaya bakın ve normal iletimi bekleyin. Birkaç kez istediyseniz yalnızca en yeni e-postayı kullanın.

**Bağlantı süresi dolmuş veya kullanılmış.** **Parolanızı mı unuttunuz?** ile yeni bağlantı isteyin.

**Yeni parola çalışıyor ama 2FA engelliyor.** Kimlik doğrulama uygulamasına dayalı 2FA için kayıtlı kurtarma kodunu kullanın. Aşağıdaki kurtarma rehberine bakın.

**Hesap sosyal oturum açma kullanıyor.** İlk sağlayıcıyı deneyin. Başka yerde oturum açıksa parola belirlemek için **Profil → Parola ve 2FA** açın.

**Sıfırlamayı siz istemediniz.** Bağlantıyı açmayın. Güvenilir, oturum açık cihazdan oturumları, parolayı, iki adımlı doğrulama ayarlarını ve API anahtarlarını inceleyin.

## İlgili rehberler

- [Hesap oluşturup e-postanızı doğrulayın](/account/create-and-verify-account)
- [İkinci doğrulamaya erişemediğinizde hesabı kurtarın](/account/two-factor-recovery)
- [Şüpheli hesap etkinliğinde harekete geçin](/account/suspicious-activity)
