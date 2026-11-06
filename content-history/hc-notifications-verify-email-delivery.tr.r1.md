---
{
  "articleId": "hc-notifications-verify-email-delivery",
  "locale": "tr",
  "revision": 1,
  "title": "E-posta bildirimlerinin iletimini doğrulayın",
  "summary": "Tercihle kapatmayı iletim hatası veya sağlayıcı gecikmesinden ayırmak için dosya.dev E-posta kanalını, olay kurallarını, gelen kutusunu ve zorunlu mesajları kontrol edin.",
  "category": "account",
  "articleSlug": "notifications-verify-email-delivery",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/notifications.tsx, apps/api/src/lib/notifications/notify.ts ve apps/api/src/lib/email/notification-template.ts kaynakları yerel olarak doğrulandı. Üretimden e-posta gönderilmedi.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "e-posta bildirimi iletimini doğrulama",
    "bildirim iletimini tanılama",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "383f2f94a1ed2a1722643bf1d61edab4f6893594bf3c3998dec5fb9cb0808ceb"
}
---
dosya.dev üzerinde **Send test email** denetimi yoktur. E-posta yalnızca olayın katalog kaydı bu kanalı destekliyorsa ve hesap izin veriyorsa gönderilir. Bazı güvenlik ve hesap bildirimleri zorunludur. **E-posta** kanalı veya grupları kapalı olsa da gönderilirler. Alt bilgileri abonelikten çıkılamayacağını belirtir.

<figure class="help-screenshot"><a href="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp" alt="E-posta kanalı ve olay grubu anahtarlarından dosya.dev bildirim kutusuna ve alıcının posta aramasına uzanan iletim kontrolü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Posta kontrolü; bildirim kanalları ve grup uygunluğunu güvenli olay, uygulama içi kaydı ve güncel hesap gelen kutusuyla birleştirir. <a href="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Profil → Bildirimler → Bildirim kanalları** açıp olağan e-posta için **E-posta** kanalının açık olduğunu doğrulayın.
2. Kanal anahtarlarının altında olayın grubunu bulun. Grubu açın. Alt seçenek yalnızca üst grubu açıkken etkilidir. **Her zaman açık** grupları kapatılamaz. Bazı zorunlu olaylar içeren gruplar notla belirtilir.
3. Belgelenmiş kanalları e-posta içeren güvenli tek olay oluşturun. Yalnızca tarayıcı veya uygulama içi bildirimi destekleyen olayı e-posta denemesi olarak kullanmayın.
4. **Profil → Profil bilgileri** altında gösterilen adresin gelen kutusuna bakın. İstenmeyen posta, tanıtımlar, karantina ve kurum posta kurallarını da inceleyin. Katalog postası olaya özel konu ve dosya.dev bildirim düzeni kullanır.
5. dosya.dev uygulama içi bildirimini e-postayla karşılaştırın. Her yöntem bağımsız denenir. Sağlayıcı e-postayı reddetse veya geciktirse de kutu kaydı bulunabilir.
6. Zorunlu güvenlik mesajı dosya.dev üzerinde var ama e-postada yoksa desteğe ulaşmadan olay saatini, hesap adresini ve bildirim başlığını kaydedin.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Açık bildirim mesajını alması gereken hesap e-posta adresini gösteren dosya.dev Profil bilgileri sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Gelen kutusunda, istenmeyen postada, karantinada ve kurum kurallarında olay konusunu ararken Profil bilgileri altında gösterilen e-postayı kullanın. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Anahtarlar hemen kaydedilir. Kayıt hatası önceki konumu geri getirir ve **Kaydedilemedi.** ile sunucu hatası veya **Bildirim kanalı tercihiniz kaydedilemedi.** gösterir.

## Beklenen sonuç

E-posta destekleyen olayın bildirimi, olağan kanal ve grup ayarları açıkken güncel hesap adresine ulaşır. Zorunlu güvenlik/hesap postası tercihlerden bağımsız gelebilir ve abonelikten çıkma bağlantısı yoktur. dosya.dev alıcıya teslim alındısı sunmaz. Bu nedenle kutu karşılaştırması ve sağlayıcıda arama pratik kontrollerdir.

## İlgili rehberler

- [Bildirim tercihlerini ayarlayın](/account/notification-preferences)
- [Bildirim sorunlarını araştırın](/troubleshooting/notifications)
