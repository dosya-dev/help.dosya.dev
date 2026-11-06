---
{
  "articleId": "hc-mobile-signin",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde dosya.dev hesabınızda oturum açın",
  "summary": "iPhone veya Android üzerinde parola, Google, GitHub ya da Apple ile oturum açın. İstenen doğrulamayı tamamlayıp önce doğru çalışma alanını doğrulayın.",
  "category": "account",
  "articleSlug": "mobile-sign-in",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(auth)/login.tsx, apps/mobile/src/ui/AuthProviders.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/tokenStore.ts, apps/mobile/src/api/client.ts, apps/api/src/pages/api/auth/mobile/login.ts ve apps/api/src/lib/auth-login.ts kaynaklarıyla incelendi. Bu incelemede fiziksel iPhone, Android cihazı, mağaza derlemesi veya üretim hesabı kullanılmadı.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-two-factor-signin",
    "hc-sessions"
  ],
  "keywords": [
    "dosya.dev mobil oturum açma",
    "iPhone bulut depolamada oturum açma",
    "Android dosya paylaşımında oturum açma",
    "mobil iki adımlı doğrulama",
    "dosya.dev çalışma alanı"
  ],
  "sourceRevision": 6,
  "sourceHash": "cc6698e1b7e40b4dc1936621e4263fd0fb1ad6a0358bdb76b6e3ec4ddfbee87d"
}
---
dosya.dev mobil uygulaması e-posta/parola, Google, GitHub ve Apple ile oturum açmayı destekler. iPhone üzerinde **Apple ile oturum aç**, Apple sistem penceresini açar. Android üzerinde tarayıcı akışını kullanır. Google ve GitHub her iki platformda tarayıcı kullanır. Bu oturum açma yolları iOS 15.1 veya sonrası ve Android 7.0 veya sonrasında çalışır.

Kimlik doğrulama yapabilmenizi çalışma alanı rolü belirlemez. Hesap oturumu açıldıktan sonra görünen çalışma alanlarını ve dosyaları üyeliğiniz belirler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-sign-in-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" alt="Erişim bilgileri, olası iki adımlı doğrulama ve çalışma alanı kontrolünü gösteren mobil oturum açma haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İstenen hesap doğrulamasını kullanın, çıkarsa güvenlik doğrulamasını tamamlayın. Dosyaları değiştirmeden önce çalışma alanını inceleyin. <a class="workflow-map-full" href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-sign-in-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Kurulum rehberinde belirtilen platform kaynağından dosya.dev uygulamasını kurun.
- Hesabın e-posta/parolasını veya hesaba bağlı Google, GitHub ya da Apple kimliğine erişimi hazır tutun.
- İki adımlı doğrulama açıksa doğrulayıcıyı, e-posta gelen kutusunu veya kullanılmamış kurtarma kodunu hazır tutun.
- Telefonu internete bağlayın. Çevrimdışı açılış kayıtlı oturumu geri yükleyebilir. Ancak yeni oturum için API erişimi gerekir.

## Adımlar

1. dosya.dev uygulamasını açın. Daha önce kullanılan kurulumda **Tekrar hoş geldiniz**, **E-posta**, **Parola**, **Parola mı unuttunuz?** ve **Oturum aç** görünür.
2. Parolayla oturum açmak için tam e-posta adresini ve parolayı girip **Oturum aç** seçeneğine dokunun. Uygulama göndermeden önce e-postanın dış boşluklarını kırpar ve harflerini normalleştirir.
3. Alternatif olarak **Google ile devam et**, **GitHub ile devam et** veya **Apple ile oturum aç** seçeneğini seçin. Sağlayıcı ekranını tamamlayıp dosya.dev uygulamasına dönün. Bu telefonda son kullanılan sağlayıcıda **Son kullanım** rozeti görünür.
4. Hesap ek doğrulama istiyorsa dosya.dev **İki adımlı doğrulama** ekranını açar. E-posta veya doğrulayıcı kodunu girin ya da **Kurtarma kodu kullan** seçeneğine dokunun. Sonra **Doğrula** seçeneğine basın.
5. Oturum açılınca **Ayarlar** bölümünde hesap kartının adını ve e-postasını inceleyin.
6. **Dosyalar** bölümünü açıp başlıktaki çalışma alanı adını okuyun. Dosyalar başka alandaysa oradan değiştirin.
7. Bildiğiniz, hassas olmayan bir klasörü açın. Yedeklemeyi açmadan veya yükleme yapmadan içeriğin seçili hesap ve çalışma alanıyla eşleştiğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Desteklenen iPhone ve Android kurulumları için dosya.dev mobil uygulama kartları." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Desteklenen iPhone ve Android uygulamalarında aynı dosya.dev hesabı kullanılabilir. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

dosya.dev oturum sekmelerini açar. **Ayarlar** doğru kimliği, **Dosyalar** bu hesaba ait çalışma alanını gösterir. Yeni mobil oturum **Profil → Oturumlar** bölümünde de görünür. Erişim belirteci bir saat geçerlidir. İptal edilmezse 60 güne kadar geçerli kalabilen oturum erişim bilgisiyle yenilenir.

## Güvenlik ve oturum davranışı

- Oturum açılınca belirteç çifti ve son profil işletim sisteminin güvenli deposuna kaydedilir. iPhone yeniden başlatıldıktan sonra bir kez kilidi açılınca arka plan işleri belirteci okuyabilir.
- Uygulama süresi dolan erişim belirtecini kayıtlı yenileme oturumuyla yeniden dener. Ağ kesintisi veya sunucu hatası erişim bilgisini tek başına silmez.
- Açıkça **Çıkış yap** seçilince sunucuya erişilebiliyorsa mobil oturum iptal edilir. Yerel belirteçler ve önbellekteki hesap verileri kaldırılır; uygulama oturum açılmamış duruma döner.
- Hem parola hem OAuth yolları hesaba kayıtlı iki adımlı doğrulama yöntemini uygular. Sağlayıcı ekranını tamamlamak 2FA’yı aşmaz.
- Fotoğraf erişimi, anlık bildirim izni ve yedek tercihleri cihaz ayarlarıdır. Oturum açmak bunları kendiliğinden vermez.

## Sorun giderme

**“Email and password are required.” görünüyor.** İki alanı da doldurun. Boş parola veya yalnızca boşluk içeren e-posta, kimlik doğrulamadan önce reddedilir.

**“Invalid email or password.” görünüyor.** Erişim bilgilerini yeniden girin veya **Parola mı unuttunuz?** seçeneğini kullanın. Tahminleri tekrarlamayın: aynı ağdan hatalar 15 dakikalık ve bir saatlik ağ kilitleri oluşturur. Art arda 20 hata hesabı 24 saat kilitleyebilir.

**“Please verify your email before signing in.” yanıtı geliyor.** O adresin e-posta doğrulamasını tamamlayıp **Tekrar hoş geldiniz** ekranına dönün.

**dosya.dev “Ağ isteği gönderilemedi.” gösteriyor.** Bağlantıyı kontrol edip yeniden deneyin. Uygulama API yanıtı alamamıştır; bu, erişim bilgilerinin reddedilmesinden farklıdır.

**Sağlayıcının dönüşü reddedildi.** **Bu oturum açma bağlantısı bu uygulamadan gelmedi. Yeniden oturum açmayı deneyin.** gösteriliyorsa eski bağlantıyı yeniden açmak yerine sağlayıcı akışını dosya.dev uygulamasından yeniden başlatın.

**Oturum açınca yanlış dosyalar görünüyor.** Önce hesap kartını, sonra çalışma alanı başlığını kontrol edin. Çalışma alanı değiştirmek hesap değiştirmekten farklıdır.

## İlgili rehberler

- [dosya.dev mobil uygulamasını kurun](/account/mobile-install)
- [Mobilde iki adımlı oturum açmayı tamamlayın](/account/mobile-two-factor-signin)
- [Oturumları inceleyip iptal edin](/account/sessions)
