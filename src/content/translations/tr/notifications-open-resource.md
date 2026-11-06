---
{
  "articleId": "hc-notifications-open-resource",
  "locale": "tr",
  "revision": 1,
  "title": "Bildirimde bağlantısı verilen kaynağı açın",
  "summary": "Mobilde desteklenen bildirim hedeflerini izleyin. Okundu olarak işaretlemeyi ve gizlenen işlemleri anlayın, kaldırılmış veya erişilemeyen kaynaklarda sorunu giderin.",
  "category": "account",
  "articleSlug": "notifications-open-resource",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/mobile/src/notifications/remote.ts, apps/api/src/lib/notifications/logic.ts ve bildirim işlemi testleriyle yerel olarak doğrulandı. Üretimde bağlantı veya kaynak açılmadı.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "bildirim kaynağını açma",
    "bildirim kutusu",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "2c6c1bd3e4117cfa76153ab71bebe81a7575bb3b07495d8a99d3d6818be99825"
}
---
Bildirim bağlantısı bir işarettir, erişim izni değildir. Mobil uygulama yol eşlemesini doğrular. Hedef, güncel hesap/çalışma alanı erişimini yeniden kontrol eder.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp" alt="Okundu durumundan güvenli yol eşlemeye, erişim denetimine ve desteklenmeyen hedefte yedek davranışa uzanan mobil bildirim bağlantısı işleme." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Bildirimi açmak, kaynak API tarafından reddedilecek erişimi asla vermez. <a href="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Bildirimler** açın. İlgili satırda işlemi yapanı, metni ve zaman damgasını okuyun.
2. Satıra dokunun. dosya.dev okunmamış durumunu yerel olarak hemen değiştirip okundu güncellemesini arka planda gönderir.
3. Desteklenen yolda hedefi doğrulayın: dosya, Dosyalar kökü, Paylaşımlar, Ekipler, Çalışma alanları, Profil, Bildirimler veya Vault kökü.
4. Satırda işlem düğmesi varsa adını okuduktan sonra kullanın. En fazla iki katalog işlemi olabilir. Desteklenmeyen gezinme hedefleri mobilde gösterilmez.
5. Kutuya dönüp okunmamış noktasının kalktığını doğrulayın. Kapat simgesini yalnızca bildirimi kutudan da kaldırmak istiyorsanız kullanın.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Bildirim kutusuna girip desteklenen kaynak yolunu izlemek için kullanılan dosya.dev hesap bölümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Mobil hedefi açamıyorsa kutu okunabilir mesajı korur. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

İç hedefler tek `/` ile başlamalıdır. Protokole göreli `//` bağlantılar reddedilir. Sunucu kataloğu web/sistem mesajlarında HTTPS kabul edebilir. Ancak mobilin harici yol eşlemesi yoktur. Anlık bildirime dokunulduğunda kutuya döner. Yolu eşlenemeyen satır yine okundu olarak işaretlenir ama yerinde kalır.

Okundu ve kapatma istekleri, sunucu yanıtından önce görünümü günceller. İstek başarısızsa telefon geçici yerel katmanını kaldırıp sunucu durumunu yeniden alır. İki işlem de ilgili dosyayı, paylaşım bağlantısını, isteği, faturayı veya üyeliği değiştirmez.

## Beklenen sonuç

Geçerli ve desteklenen bağlantı, güncel izinlerle erişilen kaynağı açıp okunmamış durumunu kaldırır. Desteklenmeyen veya eski hedefler, güvenilmeyen bir şemaya gitmeden erişimi kapalı tutar.

## Sorun giderme

**Satıra dokununca hiçbir şey olmuyor.** Bağlantının mobil karşılığı olmayabilir. O bildirim için web/masaüstü kullanın veya ilgili bölümü elle açın.

**Dosya ekranı erişimi reddediyor.** Dosya silindikten veya izinler değiştikten sonra olay kalabilir. Çalışma alanı üyeliğini ve kaynağın güncel durumunu doğrulayın.

**Okunmamış noktası geri geliyor.** Arka plandaki okundu isteği başarısız olmuştur. Bağlantıyı düzeltip satıra tekrar dokunun. Sunucu durumu geçerlidir.

## İlgili rehberler

- [Kaynak bildirimlerinin konularını yönetin](/account/notification-preferences)
- [Bildirim hedefini yeniden açın](/troubleshooting/notifications)
