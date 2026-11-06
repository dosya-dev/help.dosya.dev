---
{
  "articleId": "hc-notification-troubleshoot",
  "locale": "tr",
  "revision": 1,
  "title": "Gelmeyen dosya.dev bildirimlerini araştırın",
  "summary": "Gelmeyen dosya.dev uyarısını olay uygunluğu, grup ve kanal ayarları, tarayıcı izni, e-posta iletimi ve uygulama içi bildirim kutusunda izleyin.",
  "category": "troubleshooting",
  "articleSlug": "notifications",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/profile/notifications.tsx; apps/web/src/lib/web-push.ts; apps/web/src/pages/notifications.tsx; apps/api/src/pages/api/me/notifications.ts; apps/api/src/pages/api/notifications/index.ts; apps/api/src/lib/notifications/groups.ts; apps/api/src/lib/notifications/group-info.ts; apps/api/src/lib/notifications/logic.ts; apps/api/src/lib/notifications/query.ts kaynakları incelendi. Canlı e-posta veya anlık bildirim iletimi yapılmadı. Yalnızca yerel kaynak kod kanıtları kullanıldı. Üretime istek gönderilmedi.",
  "related": [
    "hc-notification-preferences",
    "hc-email-notifications",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "dosya.dev bildirim gelmiyor",
    "tarayıcı bildirimi çalışmıyor",
    "e-posta uyarısı gelmedi",
    "bildirim kutusu boş"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5d18c3dac643b26cb2618d6b441c5843c23fdb16a92556810f09e5381872225"
}
---
Bildirim dört noktada kaybolabilir: dosya.dev hesabınız için o olayı üretmeyebilir, grubu susturulmuş olabilir, iletim kanalı kapalı olabilir veya tarayıcı/e-posta sağlayıcısı son mesajı engelleyebilir. Her seferinde beklenen tek olay ve tek kanalı inceleyin. Böylece ikinci ayarı değiştirmek ilk nedeni gizlemez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/notifications-workflow-map-2026-10-14.webp" alt="Gelmeyen dosya.dev uyarısını araştırma: olayı doğrulayın, grup ve kanala bakın, bildirim kutusunu kontrol edip tarayıcı veya e-posta iletimini sınayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gelmeyen uyarıyı olay kuralından seçilen kanala kadar izleyin. Bildirim kutusunda bulunmayan mesajın nedeni, orada olup e-posta veya anlık bildirimde görünmeyen mesajdan farklıdır. <a class="workflow-map-full" href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notifications-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

Olayı, etkilenen çalışma alanını, yaklaşık saati ve hedef kanalı yazın. Bildirimi alması gereken hesapta oturum açtığınızı kontrol edin. Çalışma alanı bildirimleri olayın alıcı kurallarına uyar. Bir üyenin işlemi görebilmesi, mutlaka bildirim alacağı anlamına gelmez.

Uygulamada **Bildirimler** açıp olay saatine bakın. İlk sayfa en fazla 30 öğe içerir. **Devamını yükle** eski sayfaları ekler. Sunucu istek başına en fazla 50 öğe döndürür. Öğe bu kutudaysa dosya.dev üretmiştir. Kalan sorun e-posta veya anlık bildirime özgüdür. Yoksa tarayıcı izinlerini değiştirmeden önce grup ve uygulama içi ayarları inceleyin.

## Kayıtlı dosya.dev ayarlarını kontrol edin

1. **Profil → Bildirimler** açın.
2. **Bildirim kanalları** altında gereken kanal anahtarını doğrulayın: **Uygulama**, **E-posta** veya **Tarayıcı bildirimi**.
3. Olayın grubunu bulun. Örnek: **Security and sign-in**, **File activity**, **Sync and backup**, **Integrations and API**. Yalnızca denediğiniz grubu açın.
4. Grubun alt anahtarı varsa ayrıca inceleyin. **File activity** açık olsa da **Uploads to your workspace** ve **Daily activity summary** varsayılan olarak kapalıdır.
5. Sayfadan çıkıp **Profil → Bildirimler** yeniden açın. Anahtarın değerini koruduğunu doğrulayın.

Sayfa her anahtarı anında kaydeder. Reddedilen kayıt, anahtarı eski değerine döndürür ve **Kaydedilemedi.** ile **Bildirim tercihiniz kaydedilemedi.** veya **Bildirim kanalı tercihiniz kaydedilemedi.** gösterir. Bağlantıyı düzeltin, yalnızca o anahtarı yeniden değiştirip sayfayı açın. Tekrar tekrar tıklamak kaydedilmemiş tercihi kalıcı yapmaz.

Bazı gruplarda **Her zaman açık** veya **Some messages in this group are always sent and cannot be switched off.** notu görünür. Zorunlu mesajlar grup tercihini atlar. Zorunlu e-posta, E-posta kanal anahtarını da atlar. Zorunlu uygulama içi ve anlık bildirimler ise kanal anahtarlarına uyar. Zararsız iletim denemesi için güvenlik mesajı kullanmayın.

## Tarayıcı bildirimi gelmiyorsa

Tarayıcı bildirimi için tüm koşullar gerekir: olay anlık bildirime izin vermeli, geçerli tercihi açık olmalı, **Tarayıcı bildirimi** açık olmalı, tarayıcı bildirim izni vermiş olmalı ve mevcut tarayıcıda kayıtlı anlık bildirim aboneliği bulunmalıdır.

**Tarayıcı bildirimlerini aç** seçin. Başarı mesajı **Tarayıcı bildirimleri açıldı**. Sonraki işlemi görünen sonuca göre seçin:

- **İzin verilmedi — Tarayıcı ayarlarından bildirimlere izin verin**, tarayıcıda sitenin bildirim izninin kapalı olduğunu belirtir. Tarayıcı ayarlarında dosya.dev uygulama adresi için bildirimlere izin verin, dosya.dev’i yenileyip düğmeyi tekrar seçin.
- **Desteklenmiyor — Bu tarayıcı anlık web bildirimlerini alamıyor**, bu tarayıcı bağlamının gereken service-worker veya PushManager desteğine sahip olmadığını belirtir. Desteklenen, gizli olmayan tarayıcı profilinde deneyin.
- Başarılı kayıt o tarayıcı profiline aittir. Başka tarayıcı veya cihaz kendi izin ve aboneliğini gerektirir.

Tarayıcı kabul etse de işletim sistemi odak modu veya bildirim ilkesi anlık bildirim afişini gizleyebilir. Önce tarayıcının bildirim iznini, ardından işletim sisteminin bildirim listesini ve odak ayarlarını kontrol edin.

## E-posta gelmiyorsa

**Profil → Profil bilgileri** altında hesap e-postasını doğrulayın. Kontrol ettiğiniz adresle eşleştiğini doğrulayın. Olay saatini ve dosya.dev göndericisini postada, istenmeyen postada, karantinada ve kurum filtrelerinde arayın. E-posta yönlendirme ve kurumsal ağ geçitleri, dosya.dev ilettikten sonra mesajı geciktirebilir veya reddedebilir.

Aynı olay uygulama içi kutuda görünüyor ama e-posta gelmiyorsa ilgili işlemi tekrar tekrar oluşturmayın. Kutudaki saat ve başlığı saklayın. İsteğe bağlı postada grubu ve **E-posta** kanalını yeniden kontrol edin. Zorunlu e-postanın gelmemesi tercih değişikliğinden kaynaklanmaz. Hedef adresi ve posta filtrelerini inceleyin.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Bildirim e-postalarını alması gereken hesap adresini doğrulamak için kullanılan dosya.dev Profil bilgileri sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Başka posta kutusunda aramadan veya hesap bildirim denetimlerini değiştirmeden önce oturum açılan hesap bilgilerini doğrulayın. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Aynı türden güvenli bir olay kendiliğinden gerçekleştiğinde kontrol edin. Saatini kaydedip yalnızca o olay için o anda açık kanallarda göründüğünü doğrulayın. Denemeden sonra tercih sayfasını yeniden açın. Anahtarın geçici görünümüyle sunucunun kaydettiği ayarı karıştırmayın.

Uyarı hâlâ yoksa olay adı, çalışma alanı, hesap e-postası, yerel saat ve saat dilimi, beklenen kanal, tarayıcı/uygulama sürümü ve öğenin uygulama kutusunda görünüp görünmediği bilgileriyle özel destek talebi açın. Parola, iki adımlı doğrulama kodu, API anahtarı, özel bağlantı veya gizli dosya içeriği eklemeyin.

## İlgili rehberler

- [Bildirim tercihlerini ayarlayın](/account/notification-preferences)
- [E-posta bildirimlerini yönetin](/account/email-notifications)
- [Mobil izinleri yönetin](/account/mobile-permissions)
