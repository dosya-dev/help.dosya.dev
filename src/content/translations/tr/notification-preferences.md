---
{
  "articleId": "hc-notification-preferences",
  "locale": "tr",
  "revision": 1,
  "title": "Bildirim tercihlerini ayarlayın",
  "summary": "Hesap geneli bildirim gruplarını ve kanallarını yönetin. Zorunlu bildirimleri tanıyın ve her anahtarın tüm hesap için kaydedildiğini doğrulayın.",
  "category": "account",
  "articleSlug": "notification-preferences",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/logic.ts ve apps/api/src/lib/notifications/query.ts kaynakları incelendi. İnceleme yerel kaynak kod kanıtlarını kullandı. Üretimde tercih değiştirilmedi veya bildirim gönderilmedi.",
  "related": [
    "hc-email-notifications",
    "hc-contact-support"
  ],
  "keywords": [
    "bildirim ayarları",
    "uyarılar",
    "hesap bildirimleri",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "28b37716399e7179e9785f49dcef277857abc5876f0337a4f329685d3e0738ba"
}
---
Bildirim ayarları dosya.dev hesabınıza aittir ve hesabın tüm çalışma alanlarındaki olayları kapsar. Ücretli plan veya çalışma alanı rolü gerektirmez. Üç kanal anahtarı genel iletim ayarlarını belirler. On dört olay grubu, desteklenen olaylardan hangilerinin bu ayarlara göre iletileceğini belirler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" alt="Kanal denetimlerini, olay grubu anahtarlarını ve kaydedilen deneme olayını gösteren hesap bildirimi akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İletim yöntemi için kanal satırını kullanın. Sonra alttaki olay gruplarıyla hesabın uyarılarını sınırlandırın. <a class="workflow-map-full" href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Değişiklik yapmadan önce

Güncellemek istediğiniz hesapta oturum açıkken `/profile/notifications` yolunu açın. Anahtarları kullanmadan grup listesinin yüklenmesini bekleyin. Sayfada **Kaydet** düğmesi yoktur. Her anahtar kendi hesap tercihini anında kaydeder.

**Bildirim kanalları** denetimlerinin etkileri şunlardır:

- **Uygulama**, uygun kişisel ve toplu bildirimlerin zil menüsünde ve bildirim kutusunda görünüp görünmeyeceğini belirler.
- **E-posta**, hesap genelindeki ana e-posta anahtarıdır. İletim hizmeti bu mesajları her durumda gerekli saydığından zorunlu e-posta yine gönderilebilir.
- **Tarayıcı bildirimi**, kayıtlı web tarayıcılarına iletimi denetler. Kapatmak, tarayıcının mevcut anlık bildirim aboneliğini silmez.

Olayın iletilmesine katalog kaydı ve olay grubu da izin vermelidir. **Her zaman açık**, tüm grubun kapatılamayacağını belirtir. “Some messages in this group are always sent and cannot be switched off.” notu, olağan olayların anahtara uyduğunu ama zorunlu kayıtların grup tercihini atladığını belirtir. Kanal kuralları zorunlu uygulama içi ve anlık bildirimlerde de geçerlidir. Belgelenmiş istisna zorunlu e-postadır.

## Adımlar

1. **Profil → Bildirimler** açıp profil bölümündeki hesap bilgilerini kontrol edin.
2. **Bildirim kanalları** altında, uygun olayları almak istediğiniz yöntemler açık kalsın.
3. Olay gruplarını inceleyin. İsteğe bağlı olaylarını istemediğiniz grubu kapatın.
4. **File activity** açıksa altındaki **Uploads to your workspace** ve **Daily activity summary** ayarlarını ayrı belirleyin. Siz açana kadar kapalıdırlar.
5. Her tıklamadan sonra isteğin bitmesini bekleyin. Başarılı kayıt, anahtarı seçtiğiniz konumda bırakır.
6. Sayfayı yenileyip seçtiğiniz durumların sunucudan geldiğini doğrulayın.
7. Açık bir grubun kapsadığı zararsız bir olay oluşturun; örneğin hassas olmayan bir dosyaya deneme yorumu ekleyin. Yalnızca o olayın desteklediği kanalları kontrol edin.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Bildirim tercihlerinin ait olduğu hesabı doğrulamak için dosya.dev profil bilgileri paneli." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Hesabın tüm çalışma alanlarına uygulanan tercihleri düzenlemeden önce oturum açılan hesap bilgilerini doğrulayın. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Anahtar geri dönüyorsa

Arayüz, sunucu yanıtını beklemeden görünümü günceller. Sunucu grup tercihini kaydetmeyi reddederse anahtar eski değerine döner. **Kaydedilemedi.** başlığıyla sunucu hatası veya “Bildirim tercihiniz kaydedilemedi.” görünür. Kanal değişikliği kaydedilemezse aynı başlıkla “Bildirim kanalı tercihiniz kaydedilemedi.” görünür. Bağlantıyı düzeltin, yalnızca o anahtarı yeniden deneyin ve sunucu değerini doğrulamak için yenileyin.

Bu ayarları değiştirmek, bildirim kutusu geçmişini silmez veya tarayıcı iznini kaldırmaz. Her tercihi aynı sayfadan geri alabilirsiniz.

## Beklenen sonuç

**Profil → Bildirimler** yenilendiğinde kayıtlı kanal ve grup durumları görünür. Kontrollü deneme olayı yalnızca izin verilen açık kanallardan iletilir. Sayfa, grup düzeyinde susturulamayan zorunlu mesajları belirtmeye devam eder.

## İlgili rehberler

- [E-posta bildirimlerini yönetin](/account/email-notifications)
- [Tarayıcı bildirimlerini açın](/account/notifications-enable-browser-push)
- [Destek ekibine ulaşın](/troubleshooting/contact-support)
