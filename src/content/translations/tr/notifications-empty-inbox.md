---
{
  "articleId": "hc-notifications-empty-inbox",
  "locale": "tr",
  "revision": 1,
  "title": "Boş bildirim kutusunun nedenini bulun",
  "summary": "Yeniden denemeden önce hesap kapsamını, uygulama içi iletimi, kapatılanları, süreleri, sayfalamayı ve bağlantıyı kontrol ederek bildirim kutusunun neden boş olduğunu bulun.",
  "category": "account",
  "articleSlug": "notifications-empty-inbox",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/mobile/app/notifications.tsx, apps/api/src/pages/api/notifications/index.ts, apps/api/src/lib/notifications/query.ts, apps/mobile/src/notifications/inbox.ts ve bildirim kutusu/sorgu testleri yerel olarak incelendi. Üretimde bildirim kaydı incelenmedi veya kapatılmadı.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "bildirim kutusu boş",
    "bildirim kutusu",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e8609a37a140670ff37a7079b87e223f0b3af6b71db8e04941198ae362ee16f"
}
---
Kutunun boş olması; görünür mesaj bulunmadığı, tüm kayıtların kapatıldığı, **Uygulama** kanalının kapalı olduğu veya mevcut hesabın uygun bildirimi olmadığı anlamına gelebilir. Tüm çalışma alanlarında etkinlik olmadığını kanıtlamaz.

<figure class="help-screenshot"><a href="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp" alt="Boş kutu incelemesi: oturum açılan hesap, Uygulama kanalı, grup tercihleri, kapatılan bildirimler, süre ve yenileme." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Boş sonucun nedeni yalnızca çalışma alanı seçimi değil görünürlük ve iletim durumudur. <a href="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Mobil Ayarlar kartında veya web profilinde e-postayı doğrulayın. Bildirim geçmişi hesap genelindedir ve hesaplar arasında aktarılmaz.
2. Mobilde zile dokunun. Birleşik liste kayıt döndürmezse **Okunmamış bildiriminiz yok.** görünür. Webde tam sayfa **Henüz bir şey yok.** kullanır.
3. Bildirim ayarlarını açıp **Uygulama** ayarını kontrol edin. Kapalıysa kişisel ve toplu bildirim kutusu sorguları kayıtları dışlar. Kayıtlar saklanmaya, ayrı olarak açık olan e-posta veya anlık bildirim kanalları da iletime devam edebilir.
4. Olay gruplarını inceleyin. Susturulan toplu bildirimler dışlanır. İsteğe bağlı kişisel olaylar hiç kaydedilmemiş olabilir.
5. Bağlantıyı düzeltip kutuyu yeniden açın. Mobil, en yeni 30 kaydı ister ve liste sonuna yaklaşırken eskileri yükler. Webde **Devamını yükle** kullanılabilir.
6. Başka bir hesapla veya üyeden yardım alarak zararsız ve uygun tek bir olay tetikleyin. Sonra istemciyi yenileyin veya odağa getirin.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Boş bildirim kutusunun hangi hesaba ait olduğunu doğrulamak için dosya.dev profil bilgileri görseli" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Beklenen bildirimler yoksa ilk kontrol hesap e-postasıdır. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Sunucu, süresi dolan kişisel bildirimleri ve kapatılma zamanı olan kayıtları dışlar. Etkin toplu bildirimler de hesabın grup tercihi ve kapatılma durumuyla filtrelenir. Kaydı okundu olarak işaretlemek kaldırmaz. Kapatma denetimini kullanmak kaldırır.

## Beklenen sonuç

Kutu kontrollü olayı alır ya da kontroller, boş kalmasının nedenini hesap, kanal, grup, süre, kapatılma veya bağlantı olarak belirler.

## Sorun giderme

**Zil sayısı sıfır ama kayıtlar var.** Okunan kayıtlar, okunmamış sayısına katkı yapmadan görünür kalır. **Tümünü okundu olarak işaretle** sayıyı değiştirir, kayıtları silmez.

**Çalışma alanı değiştirmek etkilemedi.** Kutu etkin alana değil kullanıcıya aittir. Bildirimi açtıktan sonra kaynağa gitmek için yine alan değiştirmeniz gerekebilir.

**Deneme olayı yalnızca e-postada görünüyor.** Zorunlu posta E-posta tercihini atlayabilir. Uygulama veya anlık bildirim kapalı kalabilir. Olağan kanal davranışını denerken isteğe bağlı olay kullanın.

## İlgili rehberler

- [Bildirim kutusunu besleyen tercihleri düzeltin](/account/notification-preferences)
- [Bildirim listesinin neden boş olduğunu araştırın](/troubleshooting/notifications)
