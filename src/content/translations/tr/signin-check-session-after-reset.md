---
{
  "articleId": "hc-signin-check-session-after-reset",
  "locale": "tr",
  "revision": 1,
  "title": "Parolanızı sıfırladıktan sonra oturumlarınızı kontrol edin",
  "summary": "Yeni parola ve ikinci adımın çalıştığını doğrulayın. Parola sıfırlamanın önceki tüm tarayıcı ve mobil oturumlarını kaldırdığını kontrol edin.",
  "category": "account",
  "articleSlug": "signin-check-session-after-reset",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel web sıfırlama formu, parola sıfırlama API’si, tarayıcı ve mobil erişim bilgilerinin geçersiz kılınması, iki adımlı doğrulama yolu ve Oturumlar sayfası 2026-10-14 tarihinde yerel ürün kaynakları ve ilgili testler üzerinden incelendi. Ekran görüntüleri ayrı bir hesaptandır. 2026-10-23 tarihli dar kaynak düzeltmesi apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts ve src/pages/contact.astro üzerinden kontrol edildi. Önbelleğe yansıma ve uygun durumlarda işlemi yapanla bağlantılı erişim bilgilerinin korunması açıklandı. Web üzerinden geçersiz kılma ve oturum kapalıyken iletişim adımları güncellendi. Üç adımlık TOTP aralığı saat sapması toleransından ayrıldı. Mevcut tam inceleme tarihi ve ekran görüntüleri ilk kapsamını korur. Üretimde hesap işlemi yapılmadı.",
  "related": [
    "hc-password-reset",
    "hc-sessions",
    "hc-two-factor"
  ],
  "keywords": [
    "parola sıfırlama sonrası oturumlar",
    "parola değişikliğinden sonra cihaz oturumlarını kapatma",
    "dosya.dev hesabını güvene alma",
    "parola sıfırlama oturum geçersiz kılma",
    "hesap kurtarma"
  ],
  "sourceRevision": 3,
  "sourceHash": "6f4ce5e23fc9334642eac3793f9a01d95863ada42339ecfb96c5e6473b79e305"
}
---
Tamamlanan dosya.dev parola sıfırlaması hesabın önceki tarayıcı ve mobil erişim bilgilerini geçersiz kılar, önbellek geçersizleştirmesini başlatır. Başka etkin işçi örneği veya uç önbellek, önbellekteki yetkilendirmeyi kısa süre koruyabilir. İkinci adım kurulu değilse sıfırlama yapılan tarayıcı yeni oturum alır. İki adımlı doğrulama kullanan hesap önce doğrulama adımını tamamlamalıdır.

## Başlamadan önce

- En yeni parola sıfırlama e-postasını kullanıp güvendiğiniz cihazda tamamlayın.
- Sıfırlama URL’sini, yeni parolayı veya iki adımlı doğrulama kodunu başkasına göndermeyin.
- Hesabın e-postasına ve kurulu doğrulayıcıya veya e-posta adımına erişiminizi koruyun.
- Sıfırlamayı siz istemediyseniz durun. Devam etmeden önce e-posta hesabını güvene alın.

## Adımlar: sıfırlamayı tamamlayıp geçerli oturumu kontrol edin

1. Sıfırlama bağlantısını açıp yeni parolayı iki kez girin. Güç göstergesindeki tüm kurallara uyun.
2. **Parolayı sıfırla** seçeneğini bir kez kullanın. Sıfırlama bağlantısı tek kullanımlıktır. Başarıdan sonra aynı bağlantı yeniden denenirse kullanılmış olduğu bildirilir.
3. dosya.dev iki adımlı doğrulama sayfasını açarsa beklenen kodu girin. Parola bu noktada değişmiştir. Kod yeni oturum açma işlemini kontrol eder.
4. Parolanın değiştiği ama doğrulama kodunun gönderilemediği bildirilirse oturum açmaya dönüp yeni parolayla yeni doğrulama başlatın.
5. Erişimi geri aldıktan sonra **Profil → Oturumlar** bölümünü açın.
6. Sıfırlama sonrası geçerli oturumun bulunduğunu, önceki tarayıcı veya telefonların bulunmadığını doğrulayın. Sıfırlama onları otomatik geçersiz kılar.
7. Önbellek değişikliği yansıdıktan sonra hâlâ kontrolünüzdeki başka cihazda yeni bir kimlik doğrulamalı istek deneyin. Eski erişim bilgisi doğrulanmış erişimi sürdürmek yerine yeniden oturum açmayı gerektirmelidir.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Parola ve onay alanlarını içeren dosya.dev Yeni parola belirle sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Sıfırlamayı güvenilir cihazda tamamlayın. Gönderilen sıfırlama önceki tarayıcı ve mobil erişim bilgilerini geçersiz kılar. <a href="/screenshots/account-password-reset-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yeni parola çalışır ve gereken iki adımlı doğrulama tamamlanır. Oturumlar sayfasında yalnızca sıfırlamadan sonra oluşturulmuş oturumlar bulunur. Önbellek değişikliği yansıyınca önceki tarayıcı ve mobil oturumlarından gelen yeni istekler yeniden kimlik doğrulaması gerektirir.

## Sınırlar ve önemli ayrıntılar

- Parola sıfırlama, o sırada çevrimdışı cihazlar dâhil tarayıcı oturumlarını ve mobil yenileme erişim bilgilerini geçersiz kılar.
- İki adımlı doğrulama kullanılan hesap, ikinci adım tamamlanmadan tam oturum alamaz.
- Parola değişikliği API anahtarlarını veya üçüncü taraf entegrasyon erişim bilgilerini yenilemez. Açığa çıkmış olabileceklerse ayrıca inceleyin.
- Oturumun cihaz veya konum etiketi yaklaşık olabilir. Zamanı ve kendi etkinliğinizi bağlam olarak kullanın.

## Sorunları giderin

**Yeni parola çalışıyor ama dosya.dev kod istiyor.** İki adımlı doğrulama kuruluysa bu beklenir. Yapılandırılmış yöntemle doğrulamayı tamamlayın.

**Eski cihaz önbellekteki içeriği hâlâ gösteriyor.** Önbellek değişikliği yansıyınca yenileyip kimlik doğrulamalı yeni işlem deneyin. Eski ekran görünse bile geçersiz kılınmış erişim bilgisi reddedilmelidir.

**Hâlâ tanımadığınız yeni oturum var.** Hemen geçersiz kılın. E-posta hesabını ve iki adımlı doğrulama yöntemini güvene alın. Ardından gizli olmayan zaman ve cihaz etiketleriyle özel destek kanalına başvurun.

## İlgili kılavuzlar

- [Parolanızı sıfırlayın](/account/reset-password)
- [Etkin oturumları inceleyin](/account/sessions)
- [İki adımlı doğrulamayı kullanın](/account/two-factor)
