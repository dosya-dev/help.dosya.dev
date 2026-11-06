---
{
  "articleId": "hc-notifications-narrow-event-groups",
  "locale": "tr",
  "revision": 1,
  "title": "İsteğe bağlı bildirim gruplarını daraltın",
  "summary": "Zorunlu mesajları koruyup kanal varsayılanlarını anlayarak 14 bildirim grubunu ve onay gerektiren iki dosya uyarısını sınırlandırın.",
  "category": "account",
  "articleSlug": "notifications-narrow-event-groups",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/prefs.ts, apps/mobile/app/notification-settings.tsx ve grup tercihi testleriyle kaynaklar yerel olarak incelendi. Üretim tercihleri değişmedi.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "isteğe bağlı bildirim gruplarını daraltma",
    "bildirim iletimini tanılama",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "94634b7e5f161ee4a9608607819a090fa57ef1d6ab8c18984c29b7a5cf2f90dc"
}
---
dosya.dev, mobil, web ve masaüstünde ortak tercihler için sunucuda **14** olay grubu tanımlar: Security and sign-in, Account, Team and permissions, Billing and storage, File activity, Share links, File requests, Comments, Sync and backup, Imports and transfers, Integrations and API, Support and legal, Product updates ve System.

<figure class="help-screenshot"><a href="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp" alt="Sunucunun 14 konusunu, zorunlu istisnaları ve iki alt File activity onayını gösteren bildirim grubu akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Üst gruplar isteğe bağlı alt bildirimlerini susturur. Zorunlu katalog kayıtları belirtilmeye devam eder. <a href="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Bildirim ayarlarını açıp **Bildirim konuları** bölümüne kaydırın.
2. İstemediğiniz isteğe bağlı iletimi üreten ana grubu kapatın. Kapalı grup, altındaki isteğe bağlı anahtarların tümünü susturur.
3. Görünüyorsa **File activity** altında **Uploads to your workspace** ve **Daily activity summary** seçeneklerini ayarlayın. İkisi de varsayılan kapalıdır ve ayrı ayrı onay gerektirir.
4. Grubun susturulduğunu varsaymadan her zaman açık notunu okuyun. Zorunlu kayıtlar grup anahtarını atlar.
5. Sunucunun geçerli değerini doğrulamak için ayarları yeniden açın. Sonra değişen gruba ait tek olay deneyin.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Sunucunun olay gruplarının ve onay gerektiren dosya uyarılarının göründüğü dosya.dev profil bildirim bölümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>İsteğe bağlı konuları susturmadan grup açıklamalarını ve zorunlu bildirim notlarını okuyun. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

**Uploads to your workspace**, başkaları dosya eklediğinde klasör başına saatte tek özet gönderir. **Daily activity summary**, her sabah dünkü yeniden adlandırma ve taşımaları sayar. File activity kapatıldığında alt anahtarları açık olsa da bunlar engellenir. Grubu tekrar açmak bu seçenekleri otomatik onaylamaz.

Kayıtlı grup tercihleri olağan türlerde kanal varsayılanlarını geçersiz kılar. Ana kanal anahtarları izinli olayın uygulama, e-posta veya anlık bildirim kullanıp kullanmayacağını yine belirler. Belirtilen istisna zorunlu e-postadır.

## Beklenen sonuç

Yalnızca susturulan gruptaki isteğe bağlı olaylar durur. Diğer grupların değerleri korunur, dosya etkinliğinin alt seçenekleri güncel durumlarını gösterir. Zorunlu bildirimler, sunucunun notuyla belirtilmeye devam eder.

## Sorun giderme

**Alt anahtar kullanılamıyor.** Üst grubu kapalıdır. Alt seçeneği değiştirmeden grubu açın.

**File activity açık ama yüklemeler hâlâ bildirim vermiyor.** **Uploads to your workspace** seçeneğini de açın. Grubun açık olması bu türün varsayılan kapalı kuralını geçersiz kılmaz.

**Zorunlu bildirim yine geldi.** Zorunlu katalog kaydında beklenen budur. Hangi iletim yönteminin kapatılabileceğini anlamak için grup notunu ve bildirim kanalları rehberini kullanın.

## İlgili rehberler

- [Tek tek bildirim konularını ayarlayın](/account/notification-preferences)
- [Susturulan grupta iletimi kontrol edin](/troubleshooting/notifications)
