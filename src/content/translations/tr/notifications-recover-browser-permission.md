---
{
  "articleId": "hc-notifications-recover-browser-permission",
  "locale": "tr",
  "revision": 1,
  "title": "İzin engelinden sonra tarayıcı bildirimini düzeltin",
  "summary": "Site iznini değiştirip tarayıcıyı yeniden kaydederek ve iki iletim anahtarını güvenle kontrol ederek engellenen dosya.dev bildirimlerini geri açın.",
  "category": "account",
  "articleSlug": "notifications-recover-browser-permission",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/lib/web-push.ts, apps/web/src/pages/profile/notifications.tsx ve apps/api/src/pages/api/notifications/push/subscribe.ts kaynakları yerel olarak doğrulandı. Üretimde iletim denenmedi.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "tarayıcı bildirim iznini düzeltme",
    "bildirim iletimini tanılama",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "eb67d7cbed329742ea875b1d6c88b65edf359a9bf5542d1c1b1ab44732f7bc26"
}
---
Tarayıcı bildirimi üç şeyi birden gerektirir: service worker ve PushManager desteği, dosya.dev sitesine izin ve dosya.dev **Tarayıcı bildirimi** kanalı. Önceki engelleme, dosya.dev abonelik oluşturamadan izin isteğini engeller.

<figure class="help-screenshot"><a href="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp" alt="app.dosya.dev bildirim iznini İzin ver yapmaktan Tarayıcı bildirimleri açıldı sonucuna uzanan tarayıcı bildirimi düzeltme haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Düzeltme sırası sitenin Bildirimler kuralını, Tarayıcı bildirimi kanalını, Tarayıcı bildirimlerini aç düğmesini ve açılma onayını kontrol eder. <a href="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Tarayıcının app.dosya.dev site ayarlarında **Bildirimler** için **Block** yerine **İzin ver** seçin. Tarayıcıdaki adlar değişir. Tüm siteler için sistem ayarı değil siteye özel izni kullanın.
2. dosya.dev’i yenileyin. **Profil → Bildirimler** açıp **Bildirim kanalları** altında **Tarayıcı bildirimi** açık kalsın.
3. **Tarayıcı bildirimlerini aç** seçin. Başarılı kayıt **Tarayıcı bildirimleri açıldı** gösterir.
4. dosya.dev’de **İzin verilmedi — Tarayıcı ayarlarından bildirimlere izin verin** yazıyorsa site kuralını tekrar kontrol edip yenileyin. **Desteklenmiyor — Bu tarayıcı anlık web bildirimlerini alamıyor**, tarayıcıda gereken API desteği olmadığını belirtir. E-posta veya uygulama içi iletim kullanın.
5. Kataloğun anlık bildirimle ilettiği zararsız olay tetikleyin. Denerken sekmeyi ve işletim sistemi bildirim ayarlarını erişilebilir tutun.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Tarayıcının site iznini değiştirdikten sonra kullanılan Bildirimler hedefiyle dosya.dev Profil gezinmesi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Oturum açık Profil bölümünden Bildirimler açın. Siteyi yeniledikten sonra tarayıcıyı yeniden kaydedin. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

dosya.dev kanalını değiştirmek tarayıcı engelini düzeltmez. Siteye izin vermek de kapattığınız dosya.dev kanalını açmaz. Yeniden açmak oturum açık hesap için tarayıcı aboneliğini oluşturur veya yeniler. Başka hesaba ait uç nokta reddedilir.

## Beklenen sonuç

Site izni **İzin ver**, **Tarayıcı bildirimi** açık kalır ve **Tarayıcı bildirimlerini aç** hatasız tamamlanır. Sonraki uygun olay o tarayıcıya ulaşabilir. Anlık bildirimin iletilmesi garanti değildir. İşletim sistemi afişi gizlerse aynı olayı dosya.dev bildirim kutusunda doğrulayın.

## İlgili rehberler

- [Bildirim tercihlerini ayarlayın](/account/notification-preferences)
- [Bildirim sorunlarını araştırın](/troubleshooting/notifications)
