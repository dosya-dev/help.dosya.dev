---
{
  "articleId": "hc-sessions-lost-device-response",
  "locale": "tr",
  "revision": 1,
  "title": "Oturum açık olan cihaz kaybolduğunda dosya.dev hesabını koruyun",
  "summary": "Telefon veya bilgisayar kaybolunca güvenilir cihazdan parolayı değiştirin, erişim bilgilerini sonlandırın ve 2FA’yı hemen kontrol ederek hesabı koruyun.",
  "category": "account",
  "articleSlug": "sessions-lost-device-response",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/api/src/pages/api/me/password.ts, apps/api/src/pages/api/me/sessions/index.ts ve apps/api/src/pages/api/me/sessions/[id].ts üzerinden kaynak kodu yerelde doğrulandı. Canlı oturum işleyişi denenmedi. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts ve apps/api/src/lib/kv-cache.ts üzerinden kontrol edildi. Parola değişiminde sonlandırma, önbelleğe yayılma ve çağırana bağlı erişim bilgilerinin korunmasıyla açıklandı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı hesap işlemi yapılmadı. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/api/src/pages/api/me/sessions/index.ts ve apps/api/src/pages/api/me/password.ts üzerinden kontrol edildi. Doğrulama artık güvenilir cihazın yenilenmiş oturum listesini kullanır; ret testi yalnızca hâlâ erişilebilen, kontrolünüzdeki başka cihazda yapılır. Kayıp donanıma erişim gerekmez. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı işlem yapılmadı.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "kayıp cihaza karşı oturum güvenliği",
    "etkin oturum yönetimi ayrıntıları",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 7,
  "sourceHash": "6aa2bbde5c71c38f9dbd2effb69f02d909e909d81c1dfdabc4df1ad611b557a7"
}
---
Hâlâ kontrolünüzde olan cihazı kullanın. Parola değişimi çağıran erişim bilgisini ve aynı cihaza doğrudan bağlı bilgileri korur. Diğer tarayıcı ve mobil erişim bilgilerini sonlandırıp önbellek geçersiz kılmayı başlatır. Başka worker örneği veya uç önbellek yetkilendirmeyi kısa süre koruyabilir. Güvenilir cihazdan **Profil → Oturumlar** sayfasını yenileyip kayıp cihazın erişim bilgisinin bulunmadığını doğrulayın. Kontrolünüzdeki başka cihaz da sonlandırıldıysa geçersiz kılma tamamlanınca orada yeni kimlik doğrulamalı istek deneyin. Test için kayıp donanıma erişebileceğinizi varsaymayın.

<figure class="help-screenshot"><a href="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp" alt="Güvenilir tarayıcıda parola değişiminden oturum sonlandırmaya, yeni iki adımlı doğrulamaya ve uzaktan silmeye kayıp cihaz müdahale haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Müdahale sırası güvenilir çağıranı korur, diğer dosya.dev erişim bilgilerini sonlandırır, kayıp doğrulama etkenini yeniler. Cihazdaki yerel kopyalar ayrıca ele alınır. <a href="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Güvenilir tarayıcıda oturum açın. Doğrulayıcınız kayıp cihazdaysa kullanılmamış bir kurtarma kodu kullanın.
2. **Profil → Parola ve 2FA → Parolayı değiştir** bölümünü açın. Mevcut parolayı ve en az 8 karakterli yeni parolayı girin. Yenisi mevcut paroladan farklı olmalıdır.
3. **Parola değiştirildi — Parolanız güncellendi.** bildirimini doğrulayın. dosya.dev, çağıranı ve bağlı yerel erişim bilgilerini korurken diğer web oturumlarını siler, diğer mobil erişim bilgilerini sonlandırır ve önbelleklerini geçersiz kılmaya başlar.
4. **Profil → Oturumlar** bölümünü açın. Birden fazla erişim bilgisi kalmışsa **Diğer tüm oturumları sonlandır** seçeneğini belirleyip **Oturumlar sonlandırıldı — Diğer tüm oturumlarınızdan çıkış yapıldı.** bildirimini bekleyin.
5. Doğrulayıcının bulunduğu telefon kayıpsa erişimi doğruladıktan sonra yeni cihazda yeniden kurun ve kurtarma kodlarını yeniden oluşturun.
6. Parola, oturum, giriş veya e-posta değişikliği güvenlik bildirimlerini kontrol edin. Kimlik değişikliğini siz yapmadıysanız desteğe başvurun.
7. Yerel dosyalar için cihaz üreticisinin uzaktan kilitleme ve silme araçlarını kullanın. dosya.dev donanımı silemez.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="İki Unknown device satırı, Firefox ve Brisbane üstverisi, bir Bu oturum rozeti ve Diğer tüm oturumları sonlandır düğmesiyle Etkin oturumlar." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Görünür sayfada iki tarayıcı erişim bilgisinin üstünde toplu sonlandırma düğmesi vardır. Alttaki satır Bu oturum işaretini taşır. <a href="/screenshots/sessions-review-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Sonlandırma, kayıp cihaza önceden indirilmiş dosyaları geri çekemez. Önbellek geçersiz kılma tamamlanınca silinmiş çerez veya sonlandırılmış belirteç yeni kimlik doğrulamalı isteğe izin veremez.

## Beklenen sonuç

Güvenilir çağıran ve doğrudan bağlı yerel erişim bilgileri açık kalır. Diğer tarayıcı ve mobil erişim bilgileri sonlandırılır; güvenilir cihazdaki yenilenmiş oturum listesinde bulunmaz. Önbellek geçersiz kılma tamamlanınca eski erişim bilgileri yeni isteklere izin veremez. Kayıp donanımda test gerekmez. Yeni iki adımlı doğrulama çalışır; yeniden oluşturma sonrası eski kurtarma kodları erişim vermez.

## İlgili kılavuzlar

- [Etkin oturumları inceleyin](/account/sessions)
- [Diğer oturumları sonlandırın](/account/revoke-other-sessions)
