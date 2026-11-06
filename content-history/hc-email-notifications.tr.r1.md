---
{
  "articleId": "hc-email-notifications",
  "locale": "tr",
  "revision": 1,
  "title": "E-posta bildirimlerini yönetin",
  "summary": "E-posta kanalını ve olay gruplarını ayarlayın. Hangi iletilerin zorunlu kaldığını öğrenin. Dosya ayrıntısı veya gizli bilgi açmadan teslimatı tanılayın.",
  "category": "account",
  "articleSlug": "email-notifications",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/notifications.tsx, apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/logic.ts, apps/api/src/lib/notifications/notify.ts ve apps/api/src/lib/email/notification-template.ts kullanılarak 2026-10-14 tarihinde incelendi. Canlı e-posta üretilmedi, hesap ayarı değiştirilmedi, üretim hizmetlerine bağlanılmadı.",
  "related": [
    "hc-notification-preferences",
    "hc-profile-settings"
  ],
  "keywords": [
    "e-posta bildirimleri",
    "bildirim e-postası",
    "eksik uyarı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "1a42760394571bcb8c0b345504e682404402cd244484b1aad00be651d3b1d537"
}
---
dosya.dev bildirim e-postaları oturum açan hesabın adresini kullanır. Gönderimi olayın desteklenen kanalları, olay grubu tercihi ve **E-posta** ana anahtarı belirler. E-posta teslimatı garanti edilmez. Güncel hesap etkinliği ve erişimi incelemek için uygulama içi gelen kutusu esas alınır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/email-notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/email-notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/email-notifications-workflow-map-2026-10-14.webp" alt="Hesap adresinden kanal ve olay uygunluğuna, ardından gelen kutusunda doğrulamaya kadar e-posta uyarısı kurulumu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce hesap adresini kontrol edin. Gönderimi test etmeden önce E-posta kanalını ve olay grubunu uyumlu ayarlayın. <a class="workflow-map-full" href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/email-notifications-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## E-postayla neler gönderilebilir?

Kayıtlı değişikliği olmayan yeni hesapta e-posta varsayılan olarak **Security and sign-in**, **Account**, **Team and permissions**, **Billing and storage**, **File requests**, **Sync and backup**, **Support and legal** ve **System** gruplarında açıktır. **File activity**, **Share links**, **Comments**, **Imports and transfers**, **Integrations and API** ve **Product updates** gruplarında kapalıdır. Olay kataloğu üst sınırdır. Grubu açmak e-posta sürümü olmayan olaya e-posta ekleyemez.

Ayarlar sayfası her seferinde tek anahtarı kaydeder. Test gönderme düğmesi yoktur. Grubu açıkça değiştirmek hesaba özel tercihi kaydeder. **E-posta** satırı ayrı ana geçit olarak kalır.

Bazı güvenlik, hesap, faturalandırma, hukuki ve hizmet mesajları zorunludur. Zorunlu posta hem grup tercihini hem E-posta ana anahtarını yok sayar. Altbilgi bildirim ayarlarından bağımsız gönderildiğini belirtir ve bildirimden çıkma bağlantısı içermez. Normal bildirimler uygun çıkış hedefi varsa dosya.dev ayarlarına bağlantı ekler.

## Adımlar

1. **Profil** bölümünü açın. Hesap e-postasını doğrulayın. Yanlışsa uyarıları test etmeden önce hesap bilgilerini düzeltin.
2. **Profil → Bildirimler** bölümünde **Bildirim kanalları** altında **E-posta** anahtarını açın.
3. Gereken olay grubunu etkinleştirin. Yanındaki her zaman açık notunu okuyun.
4. Düşük riskli, desteklenen olayı bir kez tetikleyin. Test yorumuna veya isteğine gizli dosya adı veya kişisel bilgi koymayın.
5. Hesap adresinin ana gelen kutusunu, spam/istenmeyen klasörünü, kuralları, karantinaları ve yönlendirme hedefini kontrol edin.
6. Konuyu ve işlemi dosya.dev olayıyla eşleştirin. Mesaj izin, faturalandırma veya paylaşılan dosyayla ilgiliyse web uygulamasını doğrudan açın.
7. Kanal ve grup değerlerinin kaydedildiğinden emin olmak için bildirim ayarlarını yeniden yükleyin.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="dosya.dev hesap e-postalarının hedef adresini doğrulamak için Profil bilgileri." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Profil adresi katalog temelli hesap bildirimlerinin kullanacağı posta kutusunu belirler. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Posta gelmiyorsa

E-posta anahtarı hemen geri dönüyorsa dosya.dev **Kaydedilemedi.** ve “Bildirim kanalı tercihiniz kaydedilemedi.” gösterir. Bağlantıyı düzeltip yeniden deneyin. Ayar kalıyor ama posta gelmiyorsa belirli olayın e-posta desteklediğini, grubunun açık olduğunu ve posta filtrelerinin yönlendirmediğini doğrulayın. Başarılı uygulama içi kayıt bağımsız e-posta aktarımının başarılı olduğunu kanıtlamaz.

Hassas bildirimi dosya.dev üzerinden paylaşım yerine başkasına iletmeyin. Güncel dosya, rol, bağlantı veya faturalandırma durumu gönderimden sonra değişebilir.

## Beklenen sonuç

Seçili E-posta ve olay grubu kontrolleri yeniden yükleyince korunur. Desteklenen kontrollü olay, dosya.dev etkinliğine uygun içerik ve işlemle hesap posta kutusuna ulaşır. İsteğe bağlı e-posta susturulsa da zorunlu iletiler gönderilmeye devam edebilir.

## İlgili kılavuzlar

- [Bildirim tercihlerini ayarlayın](/account/notification-preferences)
- [dosya.dev bildirim gelen kutusunu açın](/account/notifications-open-inbox)
- [Profil ayarlarını güncelleyin](/account/profile-settings)
