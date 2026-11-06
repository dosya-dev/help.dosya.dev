---
{
  "articleId": "hc-notifications-event-groups",
  "locale": "tr",
  "revision": 1,
  "title": "Bildirim verecek olay gruplarını seçin",
  "summary": "Tek hesap ayarları sayfasında 14 bildirim grubunu, sık bildirim gönderen iki isteğe bağlı ayarı, kanal varsayılanlarını ve zorunlu olayları anlaşılır biçimde ayarlayın.",
  "category": "account",
  "articleSlug": "notifications-event-groups",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/prefs.ts, apps/api/src/lib/notifications/logic.ts, apps/api/src/pages/api/me/notifications.ts ve apps/web/src/pages/profile/notifications.tsx kaynakları incelendi. Üretimde olay tetiklenmedi veya kullanıcı tercihi kaydedilmedi.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "bildirim olay grupları",
    "bildirim iletim ayarları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc3a09c2e896ee3d7d07f4e5d8d6f6f3924405ecb38608880bce6ff860eefbef"
}
---
dosya.dev, yaklaşık 100 ayrıntılı bildirim türünü 14 anahtarda toplar. İlgili hesap olayları tek tercihi paylaşır. Sayfa sunucunun güncel adlarını ve geçerli değerleri gösterir. Her tıklama yalnızca değiştirdiğiniz anahtarı kaydeder.

<figure class="help-screenshot"><a href="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp" alt="Ana kategoriyi, zorunlu bildirim notunu ve alt dosya etkinliği onaylarını gösteren olay grubu seçimi." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Grup anahtarları ilgili olayları denetler. Yoğun bildirim üreten iki File activity seçeneği ayrıca onay gerektirir. <a href="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## 14 grup

- **Security and sign-in**: oturum açma, başarısız denemeler, parola, e-posta ve iki adımlı doğrulama değişiklikleri.
- **Hesap**: hesap veya çalışma alanı silme, sahiplik devirleri ve çalışma alanı ayarları.
- **Team and permissions**: davetler, üyelik, roller ve izin değişiklikleri.
- **Billing and storage**: ödemeler, planlar, yenilemeler ve depolama sınırları.
- **File activity**: sahip olduğunuz dosyalarda yükleme, silme, sürüm ve kilit işlemleri.
- **Paylaşım bağlantıları**: görüntülenmeler, indirmeler ve bağlantı süresi dolması.
- **Dosya istekleri**: alınan yüklemeler ve yaklaşan son tarihler.
- **Yorumlar**: dosyalarınızdaki yeni yorumlar ve yanıtlar.
- **Sync and backup**: hatalar, duran cihazlar, çakışmalar ve telefon yedekleme.
- **Imports and transfers**: bulut içe aktarmaları, uzak indirmeler ve bağlantı sorunları.
- **Integrations and API**: API anahtarları, S3 erişim bilgileri ve web kancası sağlığı.
- **Support and legal**: destek talebi yanıtları, telif hakkı ve içerik denetimi işlemleri.
- **Product updates**: özellikler, iyileştirmeler ve ipuçları.
- **Sistem**: planlı bakım ve hizmet sorunları.

Tüm gruplar varsayılan olarak uygulama içi bildirime uygundur. E-posta başlangıçta güvenlik, hesap, ekip, faturalandırma, istek, senkronizasyon, destek ve sistemde açıktır. Anlık bildirim güvenlik, faturalandırma, senkronizasyon, destek ve sistemde açıktır. Olay kataloğu daha az kanala izin verebilir. **Bildirim kanalları** bölümündeki üç anahtar bir yöntemi hesap genelinde engelleyebilir.

## Yoğun bildirim seçenekleri

İki **File activity** türü ayrı ayrı seçilene kadar kapalı kalır:

- **Uploads to your workspace**, başkaları dosya eklediğinde klasör başına saatte en fazla bir özet gönderir.
- **Daily activity summary**, önceki günün yeniden adlandırma ve taşıma sayılarını veren tek sabah mesajı gönderir.

**File activity** kapalıyken alt anahtarları kullanılamaz. Grubu yeniden açmak alt seçenekleri kendiliğinden açmaz.

## Adımlar

1. **Profil → Bildirimler** açıp gruplar sunucudan yüklenene kadar bekleyin.
2. Değiştireceğiniz kategorinin açıklamasını ve varsa italik zorunlu bildirim notunu okuyun.
3. Grubun anahtarını değiştirin. Tek anahtarlı istek değeri kaydederken arayüz hemen güncellenir.
4. **File activity** için alt onaylardan birini seçmeden grubu açın.
5. Sayfayı yenileyip hesap API’sinin döndürülen geçerli değerleri doğrulayın.
6. Seçilen kategoride zararsız olay oluşturun. Bildirimin yalnızca izin verilen açık kanaldan iletildiğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Kategori anahtarlarını değiştirmeden olay grubu tercihlerinin sahibini kontrol etmek için profil bağlamı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Bu denetimler çalışma alanı planı ve üye rolünden bağımsız kullanıcı tercihleridir. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Zorunlu bildirimler ve kayıt hataları

Grubun tüm katalog kayıtları zorunluysa anahtar yerine **Her zaman açık** görünür. Yalnızca bazıları zorunluysa isteğe bağlılar tercihinize uyar. Sayfa bazı mesajların kapatılamayacağını belirtir. Zorunlu e-posta, grubu veya E-posta kanalı kapalı olsa da gönderilir. Zorunlu anlık bildirim ve uygulama içi iletim, kanalın ana anahtarına yine uyar.

Kayıt reddedilirse dosya.dev önceki anahtar değerini geri getirip **Kaydedilemedi.** gösterir. Bağlantı düzelince yalnızca etkilenen satırı yeniden deneyin. Kategori değişikliği mevcut kutu kayıtlarını silmez. Kayıtlı her tercih daha sonra geri alınabilir.

## Beklenen sonuç

Seçilen grup ve alt seçenek değerleri yenilemeden sonra korunur. Yeni isteğe bağlı etkinlik; grup, tür, katalog ve kanal denetimlerine uyar. Zorunlu davranış, ilgili kategorinin yanında doğru belirtilir.

## İlgili rehberler

- [Bildirim tercihlerini ayarlayın](/account/notification-preferences)
- [E-posta bildirimlerini yönetin](/account/email-notifications)
- [Güvenlik bildirimlerini inceleyin](/account/security-notifications)
