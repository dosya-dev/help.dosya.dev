---
{
  "articleId": "hc-mobile-notifications-inbox",
  "locale": "tr",
  "revision": 3,
  "title": "Mobil uygulamada bildirim kutusunu açın",
  "summary": "Hesap genelindeki mobil gelen kutusunu okuyup yönetin. 30 öğelik sayfaları, okunma durumunu, kaldırmayı, yönlendirmeyi ve çevrimdışı kurtarmayı öğrenin.",
  "category": "account",
  "articleSlug": "mobile-notifications-inbox",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/api.ts, apps/mobile/src/notifications/inbox.ts, apps/mobile/src/notifications/NotificationBell.tsx, apps/api/src/pages/api/notifications/index.ts ve bildirim sorgu testleri üzerinden yerel olarak incelendi. Üretim gelen kutusu verisi okunmadı.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "mobil bildirim gelen kutusu",
    "mobil etkinlik ve bildirimler",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "fa2e5ae6e77cdb4306b835a064390c0f7fd0eba11d507f1e20b19f9bda60979b"
}
---
Mobil gelen kutusu kişisel bildirimleri ve etkin hesap duyurularını en yeniden en eskiye sıralayarak birleştirir. Hesap genelindedir. Etkin çalışma alanını değiştirmek satırları filtrelemez.

<figure class="help-screenshot"><a href="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp" alt="Okunmadı rozeti, Bugün/Daha önce bölümleri, 30 öğelik sayfalama, okuma ve kaldırma için mobil gelen kutusu akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Gelen kutusu, hesabın güncel bildirimlerini en yeniden başlayarak birleştirir. <a href="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Çalışma alanı araması yanındaki zile dokunun. Rozet 99’a kadar tam sayı, üstünde **99+** gösterir. Özet, uygulama odaklanınca yenilenir ve **30 saniye** güncel sayılır.
2. **Bildirimler** ekranında cihazın yerel gece yarısına göre gruplanan **Bugün**/**Daha önce** satırlarını okuyun. Göreli zaman şimdi, dakika, saat veya gündür.
3. Satıra dokunup okundu olarak işaretleyerek desteklenen hedefi açın. Renkli nokta bildirimin okunmadığını belirtir.
4. Kapat düğmesiyle kaldırın. Duyuru bu hesapta gizlenir. Mesajdaki kaynak değişmez.
5. Okunmamış varsa başlıkta **Tümünü okundu olarak işaretle** seçeneğini seçin. Okunma durumu değişir; satırlar kutuda kalır.
6. Sona ilerleyip eski sayfaları otomatik yükleyin. Mobil her seferinde **30 öğe** ister. Sunucu istek başına **50** sınırı koyar. Önceki sayfanın oluşturma zamanı imleçtir.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Hesap genelindeki gelen kutusu için dosya.dev mobil kullanılabilirlik referansı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Buradaki sayfalama, okunma ve yönlendirme davranışı için güncel istemci kullanın. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

API, sayfa sınırını uygulamadan önce kişisel satır ve duyuruları birleştirir. Süresi dolan kişisel duyuru, kaldırılan satır, kapalı duyuru ve **Uygulama** nedeniyle bastırılan içerik görünmez. Sayfalar bildirim kimliğiyle tekilleştirilip telefonda yeniden sıralanır.

## Beklenen sonuç

Liste, hesabın izinli ve kaldırılmamış mesajlarını en yeniden en eskiye gösterir. Hiç satır dönmezse **Okunmamış bildiriminiz yok.** yazar.

## Sorun giderme

**Tümünü okundu işaretleyince geri okunmadı oluyor.** Değişiklik önce yerelde uygulanır. Sunucu yazması hata verirse durumu geri alır/yeniler ve **Tümü okundu olarak işaretlenemedi.** gösterir. Bağlanıp bir kez yeniden deneyin.

**Kaldırılan öğe dönüyor.** Kaldırma da önce yerelde uygulanır. İstek hatasında yerel katman temizlenir, sunucu listesi yeniden alınır.

**Hata sırasında zil rozeti yok.** Özet hatasında zil kullanılabilir kalır; sayı uydurulmaz. Bağlantı dönünce gelen kutusunu açın.

## İlgili rehberler

- [Bu telefonda bildirim yetkilendirmesini inceleme](/account/mobile-permissions)
- [Eksik mobil gelen kutusunu tanılama](/troubleshooting/notifications)
