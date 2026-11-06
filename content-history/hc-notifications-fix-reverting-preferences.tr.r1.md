---
{
  "articleId": "hc-notifications-fix-reverting-preferences",
  "locale": "tr",
  "revision": 1,
  "title": "Eski hâline dönen bildirim tercihlerini düzeltin",
  "summary": "Eski hâline dönen bildirim anahtarında önceden güncellenen görünümü, oturum ve ağ hatalarını, cihaz kaydını ve sunucunun doğruladığı değeri kontrol edin.",
  "category": "account",
  "articleSlug": "notifications-fix-reverting-preferences",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/api.ts, apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts ve tercih uç noktası testleriyle yerel olarak doğrulandı. Üretimde anahtar değiştirilmedi.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "bildirim tercihleri geri dönüyor",
    "bildirim iletimini tanılama",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "31f5c7f74720598140b479bad7b4c691ee2877edb087f15c8e10c947748a756a"
}
---
Bildirim anahtarları hemen değişir. Ardından dosya.dev tek anahtarı sunucuya kaydeder. İstek başarısızsa istemci değişiklik kaydedilmiş gibi göstermek yerine eski değeri geri getirir.

<figure class="help-screenshot"><a href="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp" alt="Anahtarın hemen değişmesinden kayıt hatasıyla geri alınmasına ve sunucudan yeniden okunmasına uzanan bildirim tercihi düzeltme süreci." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kayıtlı tercihi geçici görünümden ayırmak için tek değişiklikten sonra yenileyin. <a href="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Hesap e-postasını doğrulayın ve kararlı bağlantıyla bildirim ayarlarını açın.
2. Yalnızca bir grup veya kanal değiştirin. Mobil uygulama geçici bir görünüm katmanı kullanır. Web de PUT yanıtından önce anahtarı değiştirir.
3. Mobilde **Kaydedilemedi. Yeniden deneyin.**, webde sunucu hatasıyla **Kaydedilemedi.** mesajını izleyin.
4. Hata yoksa ayarlardan çıkıp yeniden açın. Böylece `/api/me/notifications` adresine yeni bir GET isteği gönderilir.
5. Anlık bildirimde cihaz iznini de kontrol edin. Sunucu kanalı mobil kayıttan önce kaydedilir. İşletim sistemi izni reddederse işlem normal döner, ayarlar mesajını gösterip sorguyu yeniler. Kayıtlı hesap değerini geri almaz veya geçici görünüm katmanını açıkça kaldırmaz.
6. Kimliği doğrulanmış oturumu veya ağı düzelttikten sonra yeniden deneyin. Tek kayıt hatasını araştırırken birkaç değeri hızla açıp kapatmayın.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Kayıt öncesi güncellenen görünümde hata sonrası bildirim tercihlerini açmak için dosya.dev profil görseli." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Hesap ayarlarını yeniden okumak, sunucudaki anahtar durumunu gösterir. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Uç nokta kısmi eşlemeleri kabul eder. Yalnızca tanınan kanalları, 14 grup anahtarını veya desteklenen `type:` onaylarını saklar. API anahtarı bu hesap ayarlarını değiştiremez. Yol, oturum kimlik doğrulaması gerektirir. İstemciler, başka açık oturumun düzenlemelerini ezmemek için istek başına bilerek tek değişen anahtar gönderir.

## Beklenen sonuç

Ekranı yeniden açmak, istediğiniz ve sunucunun doğruladığı değeri gösterir. Anlık bildirimde işletim sistemi izni ve cihaz kaydı da hesap kanalıyla uyumludur.

## Sorun giderme

**Değer hemen geri dönüyor.** Kaydetme çağrısı başarısız olmuş ve arayüz önceki değere dönmüştür. Gerekirse yeniden oturum açın, bağlantıyı kurup tek değişikliği tekrarlayın.

**İzin verilmedi ama anlık bildirim açık görünüyor.** Cihaz ayarlarını açıp bildirimlere izin verin. Sonra anlık bildirimi kapatıp açın. Kanalı kaydetmek ve cihazın yerel kaydı ayrı işlemlerdir.

**Ayarı başka cihaz değiştirdi.** İki oturumu da yenileyin. Yalnızca değişen değerin kaydedilmesi, eski ekrandaki tüm ayarların yeniden gönderilmesini önler. Ancak aynı anahtara son başarılı kayıt geçerli olur.

## İlgili rehberler

- [Geri alma sonrası tercih modelini inceleyin](/account/notification-preferences)
- [Kaydedilen ayardan sonra iletimi sınayın](/troubleshooting/notifications)
