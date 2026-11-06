---
{
  "articleId": "hc-notifications-enable-browser-push",
  "locale": "tr",
  "revision": 1,
  "title": "Tarayıcı bildirimlerini açın",
  "summary": "Tarayıcı izni verip güvenli anlık web bildirim aboneliği kaydedin. dosya.dev kanal ayarlarını uyumlu tutun, engel veya destek sorununu güvenle araştırın.",
  "category": "account",
  "articleSlug": "notifications-enable-browser-push",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/profile/notifications.tsx, apps/web/src/lib/web-push.ts, apps/web/public/sw.js, apps/api/src/pages/api/notifications/push/subscribe.ts, apps/api/src/lib/notifications/push.ts ve apps/api/src/lib/notifications/logic.ts kullanılarak incelendi. Tarayıcı izni istenmedi. Üretimde anlık bildirim aboneliği veya iletimi oluşturulmadı.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "tarayıcı bildirimlerini açma",
    "bildirim iletim ayarları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "10d114bf7b91ece70fa4aee9f0aca4787bc9cea11f977077a8c3d4a3b5616030"
}
---
Tarayıcı bildirimi iki bağımsız onay gerektirir: tarayıcı bildirim izni vermeli, dosya.dev tarayıcıyı oturum açılan hesaba kaydetmelidir. İletim için ayrıca **Tarayıcı bildirimi** ana anahtarı, uygun olay grubu ve anlık bildirimi destekleyen katalog kaydı gerekir.

<figure class="help-screenshot"><a href="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp" alt="Özellik desteği ve izinden dosya.dev abonelik kaydı ve olay iletimine uzanan tarayıcı bildirimi kurulumu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>İzin tek başına yetmez. Kayıt ve dosya.dev iletim denetimleri de etkin kalmalıdır. <a href="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Gereksinimler

Web uygulamasında oturum açın; hem service worker hem **PushManager** destekleyen bir tarayıcı kullanın. Service worker, normal tarayıcı kullanımında güvenli bağlam gerektirir. Hesap planı ve çalışma alanı rolü kaydı etkilemez.

Tarayıcı dosya.dev bildirimlerini zaten engelliyorsa izin istemi yeniden görünmeyebilir. Önce tarayıcı ayarlarında site iznini değiştirip web uygulamasına dönün.

## Adımlar

1. Uyarıları alması gereken tarayıcı ve hesapta **Profil → Bildirimler** açın.
2. **Bildirim kanalları** altında **Tarayıcı bildirimi** açın. Anahtar iletimi denetler, tek başına tarayıcı aboneliği oluşturmaz.
3. **Tarayıcı bildirimlerini aç** seçin.
4. Tarayıcı isteminde **İzin ver** seçin.
5. dosya.dev’in uygulama anahtarını almasını, kullanıcıya görünür anlık bildirim aboneliğini oluşturmasını ve uç noktayı hesabınıza kaydetmesini bekleyin.
6. **Tarayıcı bildirimleri açıldı** başarı mesajını doğrulayın.
7. Gereken olay grubu açık kalsın. Katalog kaydı anlık bildirimi destekleyen zararsız tek olay tetikleyin.

Kayıt; uç noktayı, şifreleme anahtarlarını ve cihaz adı olarak tarayıcının kullanıcı aracısı bilgisinden en fazla ilk 80 karakteri saklar. Aynı uç noktayı aynı hesaba yeniden kaydetmek anahtarlarını yeniler ve önceki geçersiz kılmayı kaldırır. Başka hesaba ait uç nokta yeniden atanmak yerine reddedilir.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Tarayıcı bildirimi uç noktasının doğru kullanıcıya kaydedilmesini doğrulamak için dosya.dev hesap bilgileri görseli." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Anlık bildirim uç noktaları kullanıcıya aittir. İzin vermeden önce yanlış hesapta oturum açıksa çıkış yapın. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İzin ve iletim hataları

- **İzin verilmedi** ile “Tarayıcı ayarlarından bildirimlere izin verin”, izin sonucunun `granted` olmadığını belirtir.
- **Desteklenmiyor** ile “Bu tarayıcı anlık web bildirimlerini alamıyor”, service-worker veya PushManager desteğinin bulunmadığını belirtir.
- Herkese açık anlık bildirim anahtarı ayarlanmamış sunucu **Push not configured** döndürür. Eksik alanlar, desteklenmeyen uç nokta sunucusu veya başka hesaba bağlı uç nokta da kayıt hatasına neden olabilir.

dosya.dev, anlık web mesajlarını 60 saniyelik geçerlilik süresiyle gönderir. İletim garanti değildir. Uygulamayı kapatmak desteklenir ama bildirim hizmeti veya çevrimdışı cihaz bu kısa süreyi kaçırabilir. Sağlayıcının 404 veya 410 yanıtı, kayıtlı aboneliği otomatik geçersiz kılar. Ardından yeniden açmak etkin kaydı oluşturur veya yeniler.

İşletim sistemi bildirimini seçmek onu kapatır, ilk açık dosya.dev penceresini öne getirip olay yoluna gider veya yeni pencere açar. Yol yoksa `/notifications` açılır.

**Tarayıcı bildirimi** kapatmak, tarayıcı iznini kaldırmadan veya uç nokta aboneliğini iptal etmeden uygun iletimi durdurur. Site iznini kaldırmak için tarayıcı ayarlarını kullanın. İzni tekrar vererek bu işlemi geri alabilirsiniz.

## Beklenen sonuç

Tarayıcı bildirim erişimi verir, dosya.dev kaydı onaylar ve anlık bildirime uygun kontrollü olay bu hesap için işletim sistemi bildirimi üretir. Seçildiğinde kayıtlı hedefi veya yedek hedef olan bildirim kutusunu açar.

## İlgili rehberler

- [Bildirim tercihlerini ayarlayın](/account/notification-preferences)
- [Hangi olay gruplarının bildirim vereceğini seçin](/account/notifications-event-groups)
- [Güvenlik bildirimlerini inceleyin](/account/security-notifications)
