---
{
  "articleId": "hc-notifications-preference-save-error",
  "locale": "tr",
  "revision": 1,
  "title": "Kaydedilmeyen bildirim tercihini düzeltin",
  "summary": "“Kaydedilemedi.” hatasında tek bildirim ayarını yeniden deneyin, oturumu doğrulayın ve sunucudan yeniden okuduktan sonra değeri kontrol edin.",
  "category": "account",
  "articleSlug": "notifications-preference-save-error",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/api.ts, apps/api/src/pages/api/me/notifications.ts, apps/api/src/lib/notifications/groups.ts ve tercih hata testleriyle kaynaklar yerel olarak incelendi. Üretimde hesap ayarı kaydedilmedi.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "bildirim tercihi kaydetme hatası",
    "bildirim iletim ayarları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "77a62530a5016bb41ca937a9c0a8b3674a6e2ee3c2a77aa54edc65008c557cb3"
}
---
Bildirim tercihi yalnızca kimliği doğrulanmış PUT başarılı olduktan sonra kaydedilir. Mobilde genel hata mesajı tam olarak **Kaydedilemedi. Yeniden deneyin.**, webde başlık **Kaydedilemedi.** olur.

<figure class="help-screenshot"><a href="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp" alt="İlk yükleme, oturumla kısmi güncelleme, geri alma, yeniden okuma ve anlık bildirim kaydını kontrol eden bildirim kayıt hatası akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Sunucunun doğruladığı ayar, sayfa yeniden açıldığında kalan değerdir. <a href="/screenshots/notifications-preference-save-error-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Oturum açılan hesabı doğrulayıp bildirim ayarlarını yeniden açın. Sayfada **Bildirim ayarları yüklenemedi.** yazıyorsa düzenlemeden önce **Yeniden dene** seçin.
2. Tek anahtar değiştirin. API anahtarı kullanmayın. `/api/me/notifications`, dosya erişimi değil hesap davranışı değiştirdiğinden oturum gerektirir.
3. Değer geri dönerse bağlantıyı düzeltin ve oturum süresinin dolmadığını doğrulayın. Sonra aynı anahtarı bir kez yeniden deneyin.
4. Ekrandan çıkıp yeniden açın. GET, 14 grup, alt onaylar ve üç kanalın geçerli sunucu durumunu döndürür.
5. Anlık bildirim hatasında işletim sistemi iznini ve fiziksel cihaz desteğini ayrıca doğrulayın. Yerel kayıt hatası, hesap kanalı kaydedildikten sonra oluşabilir.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Yeniden deneme sonrası sunucunun doğruladığı tercihi kontrol etmek için dosya.dev profil bildirim ayarları." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Kayıt hatasını giderdikten sonra oturum açık hesabın ayarını yeniden açın. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Uç nokta bilinmeyen anahtarları yok sayar. Geçerli tercih/kanal satırlarını toplu kaydeder ve profil güncelleme denetim olayı oluşturur. Saklanmış satır yoksa belgelenmiş varsayılanlar kullanılır. Yeniden yüklenen değer bu yüzden veritabanı satırı yerine varsayılan olabilir. Ancak iletimin kullandığı davranış yine budur.

## Beklenen sonuç

Değiştirilen anahtar ayarlar yeniden yüklendiğinde korunur ve sonraki uygun bildirimleri denetler. Tercih kaydedilirken dosya, paylaşım, çalışma alanı rolü veya mevcut kutu kaydı değişmez.

## Sorun giderme

**Ekran yükleme hatasından çıkmıyor.** Yeniden oturum açın veya API bağlantısını kontrol edip **Yeniden dene** seçin. Sunucu listesi gelene kadar düzenleme kullanılamaz.

**Mesaj belirli sunucu hatası içeriyor.** Önce o durumu çözün. Mobil, genel mesaj yerine `Error.message` gösterir.

**Yalnızca anlık bildirim çalışmıyor.** Platform belirteci olmadan kayıtlı hesap ayarı yetmez. İşletim sistemi iznini düzeltip ayarlanmış derlemeyle fiziksel cihazda anlık bildirimi yeniden değiştirin.

## İlgili rehberler

- [Bildirim tercihlerini baştan düzenleyin](/account/notification-preferences)
- [Güvenlik bildirimlerini inceleyin](/account/security-notifications)
