---
{
  "articleId": "hc-notifications-delivery-channels",
  "locale": "tr",
  "revision": 1,
  "title": "Bildirim kanallarını seçin",
  "summary": "Uygulama, e-posta ve anlık bildirim iletimini ayrı ayarlayın, hesap ve cihaz kapsamlarını anlayın. Tüm bildirim yollarını kapatmaktan kaçının.",
  "category": "account",
  "articleSlug": "notifications-delivery-channels",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/groups.ts, apps/mobile/src/notifications/push.ts, apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts ve iletim denetimi testleriyle kaynaklar yerel olarak doğrulandı. Üretimde iletim denenmedi.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "bildirim iletim kanalları",
    "bildirim iletim ayarları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "c349c355d196b572c4d862da583ed06119bbf9e2fa0c200b09f81c2faf3bbda7"
}
---
dosya.dev üç hesap bildirim kanalı sunar: mobilde **Uygulama**, **E-posta** ve **Anlık bildirimler**, webde ise **Tarayıcı bildirimi**. Her iletim yönteminin ayrı ana anahtarı vardır.

<figure class="help-screenshot"><a href="/screenshots/notifications-delivery-channels-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-delivery-channels-help-workflow-2026-10-14.webp" alt="Uygulama, e-posta, mobil anlık bildirim, tarayıcı bildirimi ve ayrı izin katmanlarını gösteren bildirim iletim haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Önce hesap kanallarını ayarlayın, sonra anlık bildirim için cihaz veya tarayıcı iznini sağlayın. <a href="/screenshots/notifications-delivery-channels-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Bildirim ayarlarını açıp güncel sunucu değerlerinin yüklenmesini bekleyin.
2. Bildirim kutusu görünürlüğünü **Uygulama** ile yönetin. Mobil ekran şu uyarıyı gösterir: **Uygulama içi bildirimler kapalıysa e-posta ve anlık bildirimler dâhil hiçbir bildirim gönderilmez.** Uygulamadaki kısıtlama daha dardır. E-posta ve anlık bildirim bağımsız planlanır. Anahtarları ve grup izin verdiğinde iletilebilirler.
3. Hesap adresine gönderilen postalar için **E-posta** ayarlayın. Zorunlu e-posta bu anahtarı yine atlayabilir.
4. Mobilde **Anlık bildirimler** ayarlayın. Hesap değeri tüm iletim mantığında geçerlidir. Açmak, işletim sistemi izninden sonra bu cihazı da kaydeder. Webde o tarayıcı aboneliği için **Tarayıcı bildirimi** ve **Tarayıcı bildirimlerini aç** kullanın.
5. Denemeden önce sayfayı/ekranı yenileyip anahtarların sunucu değerlerini koruduğunu doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Uygulama, e-posta ve anlık bildirim kanalı tercihleri için dosya.dev profil görseli." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Anlık bildirim izni bir cihaz veya tarayıcıya ait olsa da ana iletim anahtarları hesap ayarıdır. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Kullanıcı henüz tercih kaydetmediyse kanal satırları varsayılan olarak açıktır. Olay grupları kanal varsayılanlarını sağlar. Her grup uygulamada açık, yalnızca belirli gruplar e-posta veya anlık bildirimde açıktır. Kayıtlı grup tercihi bu varsayılanları geçersiz kılar. Zorunlu kayıtlar ve açıkça onay gerektiren iki dosya ayarı istisnadır.

Anlık bildirim ayarları işletim sistemi/tarayıcı izninin yerini almaz. Mobilde Anlık bildirimler kapatılınca bu cihazın kaydı kaldırılmaya çalışılır. Kanal yeniden açık olduğunda başka kayıtlı cihaz, hesap anlık bildirimlerini almaya devam edebilir.

## Beklenen sonuç

Yeni isteğe bağlı bildirimler yalnızca olay grubunun izin verdiği açık iletim yöntemlerini kullanır. Bu nedenle bildirim kutusu, e-posta ve cihaz/tarayıcı uyarısı farklı olabilir. Bu, bulut dosyalarının yinelendiği veya kaybolduğu anlamına gelmez.

## Sorun giderme

**Bildirim kutusuna yeni öğe gelmiyor ama e-posta veya anlık bildirim geliyor.** Mobil uyarı aksini söylese de sunucu böyle çalışır. Uygun kayıtları yeniden görmek için Uygulama kanalını açın.

**Tarayıcı izni verilmedi.** Web, **İzin verilmedi** ve **Tarayıcı ayarlarından bildirimlere izin verin** gösterir. Desteklenmeyen tarayıcılar **Desteklenmiyor** ve **Bu tarayıcı anlık web bildirimlerini alamıyor** gösterir.

**Mobil anlık bildirim açık ama sessiz.** Fiziksel cihazda işletim sistemi iznini ve kaydı kontrol edin. Kayıtlı hesap kanalı tek başına platform belirteci oluşturmaz.

## İlgili rehberler

- [Hesap iletim yöntemlerini seçin](/account/notification-preferences)
- [Güvenlik bildirimlerini inceleyin](/account/security-notifications)
