---
{
  "articleId": "hc-notifications-open-inbox",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev bildirim kutusunu açın",
  "summary": "Bildirim zili ve tam kutuyu kullanın, okunmamış ve boş durumları anlayın. Gerekli hesap etkinliği bilgilerini incelemeden bildirimi kapatmayın.",
  "category": "account",
  "articleSlug": "notifications-open-inbox",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/web/src/components/notifications/notification-bell.tsx, apps/web/src/components/notifications/notification-card.tsx, apps/web/src/stores/notifications.ts, apps/web/src/pages/notifications.tsx ve apps/api/src/lib/notifications/query.ts kaynaklarından incelenip doğrulandı. İnceleme salt okunurdu. Üretim kutusunda hiçbir öğe açılmadı, okunmadı veya kapatılmadı.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "bildirim kutusunu açma",
    "bildirim kutusu",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "be9cab11ecae0c927f61f951e2d68b6fe9c445d91470a5bedf2c34e53db4cdb4"
}
---
Zilin açılır paneli hesap düzeyinde son etkinliği gösterir. **Tümünü gör** tam, sayfalı kutuyu açar. İki görünüm de seçilen alanla filtrelemek yerine oturum açılan hesaptaki uygun etkinliği birleştirir.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp" alt="Bildirimler zilinden son bildirimler paneline ve en yeniler önce sıralı tam kutuya uzanan yol." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Son etkinlik için zilden başlayın. Sayfalı hesap geçmişi gerektiğinde Tümünü gör kullanın. <a href="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Zilde neler görünür?

Açma denetiminin adı **Bildirimler**. Rozeti okunmamış toplamını gösterir. Görünen sayı en fazla **99+** olur. Açıldığında cihazın yerel gün sınırına göre **Bugün** ve **Daha önce** gruplarındaki son kayıtları yükler.

Panelde **Tümünü okundu olarak işaretle**, **Tümünü gör** ve **Ayarlar** bulunur. **Tümünü okundu olarak işaretle** yerel rozeti hemen sıfırlar ve ekrana yüklenmemiş eski sayfalar dahil hesabın tüm mevcut bildirimlerini okundu olarak kaydeder. Okunmamış durumunu geri getiren denetim yoktur. **Ayarlar**, `/profile/notifications` açar.

Hedefi olan kartı seçmek o öğeyi okundu olarak işaretleyip kayıtlı yoluna gider. Kartın **Kapat** düğmesi veya içindeki kapatma işlemi kaydı kutudan kaldırır. Geri alma denetimi yoktur. Önemli güvenlik, faturalandırma veya paylaşım etkinliğini kapatmadan başlığı, metni, işlemi yapanı ve hedefi inceleyin.

## Adımlar

1. Profil fotoğrafı menüsünden hesabı doğrulayıp erişilebilir adı **Bildirimler** olan zili seçin.
2. Panelde **Yükleniyor…** yazarken bekleyin. Uygun kayıt yoksa **You’re all caught up 🎉** görünür.
3. Okunmamış noktalarını, **az önce**, **5m**, **2h** veya **3d** gibi göreli süreleri ve gün gruplarını inceleyin.
4. **Tümünü gör** seçip `/notifications` açın.
5. En yeni sayfanın yüklenmesini bekleyin. Tam sayfada sonuç yoksa **Henüz bir şey yok.** görünür.
6. Bildirimi yalnızca hedefine gitmek ve okundu olarak işaretlemek istediğinizde seçin.
7. Eski uygun kayıtlar varsa dolu sayfanın altındaki **Devamını yükle** kullanın.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Bildirim kutusunu doğru oturum açılan dosya.dev kullanıcısıyla eşleştirmek için hesap profili görseli." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Kutu kullanıcıya aittir. Beklenmedik boş durum, yalnızca yanlış hesabın etkin olduğunu gösterebilir. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Etkinlik yoksa

**Profil → Bildirimler** bölümünü kontrol edip **Uygulama** açık olduğundan emin olun. Kutu sorgusu kapatılan kayıtları, süresi dolan kişisel kayıtları ve grup tercihiyle susturulan toplu bildirimleri gizler. Geçici özet veya liste hatası istemcinin eski durumunu korur. Ayar değiştirmeden bağlantıyı kurup zili yeniden açın.

Kutu görünümlerinden birini açmak tüm kayıtları okundu yapmaz. Yalnızca karta gidilmesi, **Tümünü okundu olarak işaretle** veya açık bir işlem durumu değiştirir.

## Beklenen sonuç

Zil güncel okunmamış sayısını ve son uygun etkinliği gösterir. **Tümünü gör**, günlere ayrılmış hesap geçmişini sayfalar hâlinde, en yeniler önce olacak şekilde açar. İlgili denetimi kullanana kadar okundu veya kapatılma durumu değişmez.

## İlgili rehberler

- [Eski dosya.dev bildirimlerini yükleyin](/account/notifications-load-older)
- [Hangi olay gruplarının bildirim vereceğini seçin](/account/notifications-event-groups)
- [Bildirim sorunlarını araştırın](/troubleshooting/notifications)
