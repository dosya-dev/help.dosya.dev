---
{
  "articleId": "hc-notifications-always-on",
  "locale": "tr",
  "revision": 1,
  "title": "Zorunlu dosya.dev bildirimlerini anlayın",
  "summary": "Zorunlu bildirim türlerini belirleyin, atladıkları grup ve kanal anahtarlarını anlayın ve gerekli e-postaların neden hâlâ gelebileceğini doğrulayın.",
  "category": "account",
  "articleSlug": "notifications-always-on",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/notifications/logic.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/catalog.ts, apps/api/src/lib/notifications/prefs.ts, apps/mobile/app/notification-settings.tsx ve bildirim mantığı testleri yerel olarak incelendi. Üretimde tercih değiştirilmedi.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "bildirimler her zaman açık",
    "bildirim iletim ayarları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "96f5f29d01ed8af2699ecef4816e287318df2b3f818d6d8981b193f29acf340c"
}
---
dosya.dev, kritik hesap, güvenlik, faturalandırma veya içerik denetimi bilgilerinin gönderildiğine dair kanıtı korumalıdır. Bu nedenle bazı bildirim kataloğu kayıtları zorunludur. Ayarlar API’si, bu kayıtları içeren grupları belirtir.

<figure class="help-screenshot"><a href="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp" alt="Tamamen veya kısmen zorunlu grupları ve kanallardaki davranışlarını tanıma için bildirim ayarları akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Her zaman açık notları, zorunlu e-posta dahil grup susturmayı atlayabilen mesajları belirtir. <a href="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Mobilde **Ayarlar → Bildirimler**, webde **Profil → Bildirimler** açın.
2. Her grubun notunu okuyun. Tüm kayıtları zorunlu grupta anahtar yerine **Daima açık** (mobil) veya **Her zaman açık** (web) görünür. Karma grupta **Some messages in this group are always sent and cannot be switched off.** yazısı görünür.
3. İsteğe bağlı grup veya kanalları ayrı ayarlayın. Zorunlu kayıt, grubunun anahtarını atlar.
4. Zorunlu postalar için hesapta geçerli e-posta adresi tutun. Zorunlu e-posta, E-posta kanal anahtarını dikkate almaz. Parola değişikliği, ödeme hatası, zamanlanmış hesap silme veya içerik kaldırma gibi durumları kapsar.
5. Anlık bildirim ve uygulama içi iletimde kanal anahtarları zorunlu kayıtlara da uygulanır. Kanalları kapatmak bu kopyaları engelleyebilir. Zorunlu e-posta ise iletilebilir kalır.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Bildirim ayarları ve zorunlu mesaj denetimleri için dosya.dev hesap profili başvuru görseli." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Her zaman açık durumu, oturum açılan hesabın sunucu kataloğundan gelir. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

“Her zaman açık” kuralı, belirli bir grubun tüm mesajlarına değil, bildirim türlerine bağlıdır. Ekip, paylaşım ve entegrasyon gruplarında isteğe bağlıların yanında zorunlu öğeler de olabilir. Grup kapalı olsa da zorunlu kayıtlar üretilebilir. Sunucu bu profili dinamik döndürür. İstemciler kendi sabit listelerini tutmaz.

## Beklenen sonuç

Ayarlar tümü zorunlu, kısmen zorunlu ve isteğe bağlı grupları doğru ayırt eder. İsteğe bağlı iletim, grup/kanal tercihlerinize uyar. Zorunlu e-posta ise ana E-posta anahtarından bağımsız gelebilir.

## Sorun giderme

**Susturulan gruptan mesaj geldi.** Konusunu ve grup notunu kontrol edin. Bu, grup ayarından bağımsız gönderilen zorunlu bir bildirim olabilir.

**Zorunlu anlık bildirim gelmedi.** Zorunluluk, anlık bildirimin kapalı olmasını, işletim sistemi engelini veya kayıtsız cihazı aşmaz. Bildirim kutusunu/e-postayı okuyun ve cihaz kaydını ayrıca düzeltin.

**Grubun yanında anahtar yok.** **Daima açık** (mobil) veya **Her zaman açık** (web), tüm bildirimlerin zorunlu olduğunu belirtir. Yükleme hatası yoktur.

## İlgili rehberler

- [Zorunlu bildirimler çevresindeki isteğe bağlı konuları ayarlayın](/account/notification-preferences)
- [Güvenlik bildirimlerini inceleyin](/account/security-notifications)
