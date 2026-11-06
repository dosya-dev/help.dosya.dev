---
{
  "articleId": "hc-two-factor-recovery",
  "locale": "tr",
  "revision": 1,
  "title": "İkinci adım kullanılamadığında erişimi kurtarın",
  "summary": "Kod üreten cihaz kullanılamıyorsa saklanmış tek kullanımlık kurtarma koduyla oturum açın. Ardından kodları yenileyip hesap güvenliğini inceleyin.",
  "category": "account",
  "articleSlug": "two-factor-recovery",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel oturum açma 2FA kurtarma kodu yolu, tek kullanım davranışı ve yeniden oluşturma kontrolleri 2026-10-12 tarihinde yerel güncel web uygulaması, API ve otomatik testlerden incelendi. Gerçek kurtarma kodu girilmedi veya görüntülenmedi. 2026-10-23 tarihli dar kaynak düzeltmesi apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts ve src/pages/contact.astro üzerinden kontrol edildi. Önbelleğe yansıma ve uygun durumlarda işlemi yapanla bağlantılı erişim bilgilerinin korunması açıklandı. Web üzerinden geçersiz kılma ve oturum kapalıyken iletişim adımları güncellendi. Üç adımlık TOTP aralığı saat sapması toleransından ayrıldı. Mevcut tam inceleme tarihi ve ekran görüntüleri ilk kapsamını korur. Üretimde hesap işlemi yapılmadı.",
  "related": [
    "hc-two-factor",
    "hc-password-reset",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "kayıp kimlik doğrulama uygulaması",
    "kurtarma kodu",
    "2FA kurtarma",
    "ikinci adım",
    "kayıp telefon"
  ],
  "sourceRevision": 2,
  "sourceHash": "4eb96e1637004ea2b0356f652d4894f78346e5e98de08911edf631e455b4d4e2"
}
---
Kimlik doğrulama uygulamasıyla iki adımlı doğrulama kurulum sırasında tek kullanımlık kurtarma kodları verir. Hesap parolasını biliyor ama kod üreten cihaza erişemiyorsanız birini kullanın.

E-postayla 2FA uygulama kurtarma kodlarını kullanmaz. E-posta gelen kutusuna erişimi geri alın veya gizli olmayan hesap ayrıntılarıyla özel destek kanalına başvurun.

## Başlamadan önce

- Önce normal e-posta ve parolayla oturum açmayı tamamlayın.
- Uygulama kurulumunda sakladığınız kurtarma kodlarını bulun. Desteğe veya başkasına göndermeyin.
- Güvenilir cihaz ve özel bağlantı kullanın.
- Her kurtarma kodu bir kez çalışır.

## Adımlar: kurtarma koduyla oturum açın

1. **İki adımlı doğrulama** ekranında **Kurtarma kodu kullan** seçin.
2. Kullanılmamış bir kodu gösterilen biçimde girin.
3. **Kurtarma kodu kullan** seçin.
4. Oturum açtıktan sonra **Profil → Parola ve 2FA** bölümünü açın.
5. Kalan kurtarma kodu sayısını doğrulayın.
6. Kodlar açığa çıktıysa veya azaldıysa yeniden oluşturma işlemini seçip geçerli parolayla onaylayın.
7. Yeni kodları çevrimdışı saklayın. Yeniden oluşturma önceki kodları geçersiz kılar.
8. Eski cihaz kalıcı olarak kullanılamıyorsa yeni kimlik doğrulama uygulaması kurun.

<figure class="help-screenshot"><a href="/screenshots/account-two-factor-recovery-2026-10-12.webp"><img src="/screenshots/account-two-factor-recovery-2026-10-12.webp" alt="Kurtarma kodu alanına geçilmiş, Kurtarma kodu kullan düğmeli dosya.dev İki adımlı doğrulama sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Kurtarma kodu kullan seçip kullanılmamış kod girerek devam edin. Ekran görüntüsü veya destek iletisine gerçek kod eklemeyin. <a href="/screenshots/account-two-factor-recovery-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Geçerli ve kullanılmamış kurtarma kodu ikinci adımı tamamlayıp oturum açar. Kod kullanıldı olarak işaretlenir ve başka oturum açmayı doğrulayamaz.

<figure class="help-screenshot"><a href="/screenshots/two-factor-enabled-2026-10-10.webp"><img src="/screenshots/two-factor-enabled-2026-10-10.webp" alt="Uygulamayla korumanın etkin olduğunu ve kalan kurtarma kodlarını gösteren dosya.dev Parola ve 2FA ayarları." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Kurtarmadan sonra yöntemi incelemek ve gerekirse kurtarma kodlarını yenilemek için Parola ve 2FA’ya dönün. <a href="/screenshots/two-factor-enabled-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Sınırlar ve güvenlik davranışı

- Kurtarma kodları uygulamayla 2FA için geçerlidir ve tek kullanımlıktır.
- Kodları yeniden oluşturmak eski grubun kullanılmamış tüm kodlarını geçersiz kılar.
- Hesap parolasını sıfırlamak ikinci adım gerekliliğini kaldırmaz.
- Destek parola, uygulama kodu veya kurtarma kodu istememelidir.
- Uygulamayı ve tüm kurtarma kodlarını kaybetmek özel hesap kurtarma incelemesi gerektirebilir. Herkese açık bilgilerle kurtarma garanti değildir.

## Sorunları giderin

**Kod reddediliyor.** Yazım hatalarını kontrol edip aynı gruptan başka kullanılmamış kod deneyin. Önceden kullanılmış veya yeniden oluşturmayla geçersiz kılınmış kod çalışmaz.

**Sayfa altı hane bekliyor.** Harf ve rakamlardan oluşan kurtarma kodunu girmeden önce **Kurtarma kodu kullan** seçin.

**Hesap e-postayla 2FA kullanıyor.** Kurtarma kodu kullanılmaz. Gelen kutusuna erişimi geri alıp oturum açma akışından yeni e-posta kodu isteyin.

**Kurtarma bilgisi kalmadı.** Hâlâ açık olan güvenilir oturumda **Parola ve 2FA** bölümünü açıp kodları yeniden oluşturun. Güvenilir oturum yoksa [herkese açık iletişim formunu](https://dosya.dev/contact/) kullanın ve gizli bilgi paylaşmayın.

## İlgili kılavuzlar

- [İki adımlı doğrulamayı açın](/account/two-factor)
- [Oturum açıp unutulan parolayı sıfırlayın](/account/reset-password)
- [Şüpheli hesap etkinliğine yanıt verin](/account/suspicious-activity)
