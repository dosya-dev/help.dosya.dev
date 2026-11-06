---
{
  "articleId": "hc-signin-replace-expired-reset-link",
  "locale": "tr",
  "revision": 1,
  "title": "Süresi dolmuş parola sıfırlama bağlantısını yenileyin",
  "summary": "Bekleme süresinden sonra tek bir yeni bağlantı isteyin. Eski sıfırlama iletilerini bırakıp en yeni tek kullanımlık bağlantıyı 30 dakikalık süresinde kullanın.",
  "category": "account",
  "articleSlug": "signin-replace-expired-reset-link",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel parolamı unuttum ve parola sıfırlama sayfaları, 30 dakikalık belirteç süresi, tek kullanım, eski belirteç geçersizleştirme, 10 dakikalık yeniden gönderme bekleme süresi ve iki adımlı doğrulamaya devam 2026-10-14 tarihinde yerel ürün kaynakları ve ilgili testlerden incelendi. Ekran görüntüsü ayrı bir hesaptandır. 2026-10-23 tarihli dar kaynak düzeltmesi apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts ve src/pages/contact.astro üzerinden kontrol edildi. Önbelleğe yansıma ve uygun durumlarda işlemi yapanla bağlantılı erişim bilgilerinin korunması açıklandı. Web üzerinden geçersiz kılma ve oturum kapalıyken iletişim adımları güncellendi. Üç adımlık TOTP aralığı saat sapması toleransından ayrıldı. Mevcut tam inceleme tarihi ve ekran görüntüleri ilk kapsamını korur. Üretimde hesap işlemi yapılmadı.",
  "related": [
    "hc-password-reset",
    "hc-signin-find-missing-reset-email",
    "hc-two-factor"
  ],
  "keywords": [
    "süresi dolmuş parola sıfırlama bağlantısı",
    "yeni sıfırlama e-postası isteme",
    "dosya.dev kurtarma bağlantısı süresi doldu",
    "tek kullanımlık parola sıfırlama",
    "hesap kurtarma"
  ],
  "sourceRevision": 3,
  "sourceHash": "f7fcaa62061d8f1bac11c6c52fc6cc777f3e12f42db7cd80823344153e6e131e"
}
---
dosya.dev parola sıfırlama bağlantısı oluşturulduktan 30 dakika sonra sona erer ve yalnızca bir kez çalışır. Yeni sıfırlama belirteci aynı hesabın önceki kullanılmamış belirteçlerini de geçersiz kılar. Eski iletileri tekrar açmak yerine süresi dolmuş bağlantının yenisini isteyin.

## Başlamadan önce

- Hatanın `dosya.dev` sıfırlama sayfasından geldiğini doğrulayın.
- Doğru ve doğrulanmış hesap e-postasını hazır tutun.
- Eski sıfırlama sekmelerini kapatın. URL’lerini sohbet, not veya destek taleplerine kopyalamayın.
- Son sıfırlama isteğinden sonra başka ileti istemeden önce 10 dakika bekleyin.

## Adımlar: yeni bağlantı isteyip kullanın

1. Süresi dolmuş bağlantı iletisindeki **yeni bağlantı isteyin** bağlantısını izleyin veya doğrudan **Parolanızı mı unuttunuz?** sayfasını açın.
2. Hesabın tam e-posta adresini girip doğrulama adımını tamamlayın.
3. **Sıfırlama bağlantısı gönder** seçeneğini bir kez kullanın. Hesabın 10 dakikalık bekleme süresindeki istekler normal başarı iletisi döndürür ama başka e-posta göndermez.
4. **Reset your dosya.dev password** başlıklı en yeni iletiyi bulun. Teslim zamanlarını karşılaştırıp önceki tüm sıfırlama iletilerini yok sayın.
5. En yeni bağlantıyı güvenilir cihazda açın. dosya.dev belirteci belleğe alır ve yanlışlıkla açığa çıkmasını azaltmak için adres çubuğundan kaldırır.
6. Güçlü yeni parolayı girip onaylayın. Formu bir kez gönderin.
7. İstenirse iki adımlı doğrulamayı tamamlayın. Sıfırlama bu adımdan önce tamamlanmıştır. İkinci adım yeni oturuma izin verir.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Geçerli kurtarma e-postasından açılan dosya.dev Yeni parola belirle sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>En yeni geçerli bağlantı bu formu açar. 30 dakika içinde tamamlayıp yalnızca bir kez gönderin. <a href="/screenshots/account-password-reset-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

En yeni bağlantı parola formunu açar, yeni parola kabul edilir ve belirteç yeniden kullanılamaz. dosya.dev yeni oturumla hesabı açar veya iki adımlı doğrulamaya devam eder.

## Sınırlar ve önemli ayrıntılar

- Süresi dolmuş, kullanılmış veya geçersiz kılınmış bağlantılar yeniden etkinleştirilemez.
- Çok erken yeni sıfırlama istemek mevcut belirtecin süresini uzatmaz veya ikinci ileti göndermez.
- Parola sıfırlama önceki tarayıcı ve mobil erişim bilgilerini geçersiz kılar, önbellek geçersizleştirmesini başlatır. Başka etkin işçi örneği veya uç önbellek yetkilendirmeyi kısa süre koruyabilir. Önbellek değişikliği yansıdıktan sonra kontrolünüzdeki başka cihazdan yeni kimlik doğrulamalı istekle reddi doğrulayın.
- Sıfırlamadan sonra ikinci adım iletilemezse yeni parolayla normal oturum açıp başka doğrulama başlatın.

## Sorunları giderin

**En yeni iletide de süresi doldu yazıyor.** Teslim zamanını ve cihaz saatini doğrulayın. Ardından bekleme süresinin bitmesini bekleyip son kez yeni bir bağlantı isteyin.

**Bağlantı kullanılmış olduğunu söylüyor.** O denemede belirlenen parolayla oturum açmayı deneyin. Çalışmazsa yeni bağlantı isteyin.

**Form sıfırlama bağlantısının eksik veya geçersiz olduğunu söylüyor.** Tam bağlantıyı doğrudan e-postadan açın. Güvenlik ürünü veya elle kopyalama belirteç parçasını kaldırmış olabilir.

## İlgili kılavuzlar

- [Parolanızı sıfırlayın](/account/reset-password)
- [Gelmeyen sıfırlama e-postasını bulun](/account/signin-find-missing-reset-email)
- [İki adımlı doğrulamayı kullanın](/account/two-factor)
