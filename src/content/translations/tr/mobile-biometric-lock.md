---
{
  "articleId": "hc-mobile-biometric-lock",
  "locale": "tr",
  "revision": 1,
  "title": "Biyometrik uygulama kilidini açın",
  "summary": "Oturum açılmış mobil uygulamayı cihazda kayıtlı biyometriyle koruyun, uygulamayı arka plana alıp dönerek kilidi sınayın ve biyometri kullanılamazsa güvenli biçimde kurtarın.",
  "category": "account",
  "articleSlug": "mobile-biometric-lock",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde yerel kaynaklar apps/mobile/app/security.tsx, apps/mobile/src/auth/biometric.ts, apps/mobile/src/auth/BiometricGate.tsx, apps/mobile/src/auth/purge.ts ve ilgili Jest testleri incelendi. Biyometrik istem ve işletim sisteminin yedek yöntemi fiziksel bir cihazda veya üretim hizmetinde denenmedi.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "dosya.dev biyometrik kilidi",
    "Face ID ile bulut depolama uygulaması",
    "Android parmak izi uygulama kilidi",
    "mobil hesap güvenliği",
    "dosya.dev kilidini açma"
  ],
  "sourceRevision": 6,
  "sourceHash": "1674ebc8d5784b7d71cb6711bf51fa759eca64c013bd17160c64d4f2cc5bda22"
}
---
**Biyometrik kilit açma**, tek telefonda oturum açmış dosya.dev uygulamasının arayüzünü korur. İşletim sisteminde kayıtlı biyometrik donanımı kullanır; hesap parolasının yerini almaz, iki adımlı doğrulamayı etkinleştirmez, bulut dosyalarının şifrelenme biçimini değiştirmez ve hiçbir oturumu sonlandırmaz.

Bu ayar, plan ve çalışma alanı rolünden bağımsız olarak oturum açmış tüm hesaplarda kullanılabilir. Cihazda biyometrik donanım veya kayıtlı biyometrik kimlik yoksa dosya.dev tüm **Uygulama kilidi** bölümünü gizler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" alt="Güvenlik ayarından başlayıp uygulamayı arka plana alıp açma testiyle biten biyometrik uygulama kilidi akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cihazdaki tercihi etkinleştirin, dosya.dev'i arka plana alın ve gerçek kilit denetimini doğrulamak için uygulamaya dönün. <a class="workflow-map-full" href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-biometric-lock-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü açın</a>.</figcaption></figure>

## Başlamadan önce

- Telefonun güvenlik ayarlarında Face ID, Touch ID veya desteklenen bir Android biyometrisi kaydedin.
- Korumak istediğiniz açık uygulamanın bağlı olduğu dosya.dev hesabında oturum açın.
- dosya.dev hesabı parolasını aklınızda tutun ve 2FA kurtarma yöntemini hazır bulundurun. Uygulama kilidi hesap kurtarma yöntemi değildir.
- Testten önce hassas dosya işlemlerini tamamlayın veya duraklatın; böylece iptal edilen bir biyometrik istem, incelemekte olduğunuz işlemi kesintiye uğratmaz.

## Adımlar

1. dosya.dev’de **Ayarlar** bölümünü açın.
2. Açıklaması **Parola, 2FA ve biyometrik kilit açma** olan **Güvenlik** seçeneğini belirleyin. Açılan ekranın başlığı **Parola ve 2FA** şeklindedir.
3. **Uygulama kilidi** altında **Biyometrik kilit açma** seçeneğini açın. Anahtar tercihi hemen kaydeder; mevcut uygulama bu aşamada kayıt onayı istemi göstermez.
4. Başka bir uygulama açarak dosya.dev’i arka plana alın. Yalnızca sistem biyometri penceresini göstermek gerçek bir arka plan olayı sayılmaz; bu nedenle başarılı kilit açma sonrasında dosya.dev aynı istemi yeniden göstermez.
5. dosya.dev’e dönün. İşletim sistemi istemi **dosya.dev'in kilidini aç** ile gösterir.
6. Kayıtlı biyometriyle doğrulamayı tamamlayın. Kimlik doğrulama iptal edilir veya başarısız olursa dosya.dev, **Kilidi aç** düğmesinin bulunduğu **Kilitli** ekranını gösterir; yeniden denemek için düğmeye dokunun.
7. Normal bir uygulama yeniden başlatmasının ardından **Ayarlar → Güvenlik** bölümünü tekrar açın ve **Biyometrik kilit açma** seçeneğinin açık kaldığını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Yerel uygulama kilidinin hangi oturum açmış hesabı koruduğunu gösteren dosya.dev profil bilgileri görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Paylaşılan bir telefonda cihaz düzeyindeki kilidi sınamadan önce profil bilgilerini kontrol edin. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Tam boy ekran görüntüsünü açın</a>.</figcaption></figure>

## Beklenen sonuç

Uygulama arka planda kaldıktan sonra geri döndüğünüzde dosya.dev, oturum açılmış sekmeleri göstermeden önce yerel kimlik doğrulamayı başlatır. Başarılı doğrulama uygulamayı hemen açar. İptal edilen veya başarısız bir girişim **Kilitli** ekranını görünür bırakır ve yeniden **Kilidi aç** olanağı sunar.

## Cihaz ve hesap üzerindeki sonuçlar

- Tercih, kurulumla ilişkilendirilmiş güvenli cihaz depolamasında tutulur. Çıkış yapma ve hesap değiştirme sırasında yapılan temizlik bu tercihi özellikle korur; böylece telefonda oturum açacak sonraki hesap da korunur.
- Biyometrik donanım kullanılamaz hâle gelirse veya kayıtlı tüm biyometriler kaldırılırsa dosya.dev, erişilemeyen bir kilit ekranında bırakmak yerine kilidi açmadan devam eder. İşletim sistemi düzeyinde biyometriyi yeniden kaydedin, ardından ayarı tekrar inceleyin.
- Uygulama biyometrik şablonu dosya.dev’e göndermez. Expo yerel kimlik doğrulama köprüsü yalnızca sistem denetiminin başarılı olup olmadığını döndürür.
- Kilit, uygulama arka plandan döndüğünde ve başlangıçta uygulanır. Bir saatlik erişim belirtecinden ve yenilenebilir 60 günlük mobil oturumdan ayrıdır.
- Anahtarı kapatmak yerel tercihi siler. Bu işlem hemen gerçekleşir ve çalışma alanı izni gerektirmez.

## Sorun giderme

**Uygulama kilidi bölümü görünmüyor.** Uygulama, bu bölümü yalnızca işletim sistemi hem uyumlu donanım hem de kayıtlı biyometri bildirdiğinde gösterir. Sistem güvenlik ayarlarında biyometri kaydedin ve **Parola ve 2FA** bölümünü yeniden açın.

**Anahtar açılırken istem görünmedi.** Bu beklenen bir durumdur. dosya.dev’i arka plana alın, yeniden açın ve dönüşte kilidi sınayın.

**Ekran Kilitli durumunda kalıyor.** **Kilidi aç** seçeneğine dokunun ve işletim sistemi iletişim kutusunu tamamlayın. Biyometri çalışmıyorsa dosya.dev’i kapatın, sistem ayarlarında kaydı düzeltin veya kaldırın ve uygulamayı yeniden açın. Kullanılabilir biyometri yoksa dosya.dev kilit uygulamadan açılır; ayarı yeniden inceleyebilirsiniz.

**Hesap değişince seçenek kapanmadı.** Uygulama kilidi bilerek cihaz düzeyinde uygulanır. Yeni hesapla oturum açan kişi için uygun değilse yeni oturumda **Biyometrik kilit açma** seçeneğini kapatın.

## İlgili kılavuzlar

- [Mobilde dosya.dev’de oturum açın](/account/mobile-sign-in)
- [Oturumları inceleyip sonlandırın](/account/sessions)
- [Mobil uygulamada hesap değiştirin](/account/mobile-switch-account)
