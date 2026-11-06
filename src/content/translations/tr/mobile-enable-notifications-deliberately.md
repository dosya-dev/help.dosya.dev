---
{
  "articleId": "hc-mobile-enable-notifications-deliberately",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil bildirimleri bilinçli olarak açın",
  "summary": "Doğru hesap ve fiziksel cihazda anlık bildirimleri açın. dosya.dev ve sistem ayarlarını uyumlu tutup diğer kanalları değiştirmeden teslimi deneyin.",
  "category": "account",
  "articleSlug": "mobile-enable-notifications-deliberately",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/src/notifications/remote.ts, apps/mobile/app/_layout.tsx ve anlık bildirim testleriyle yerel kaynaktan doğrulandı. Sistem istemi veya üretim bildirimi tetiklenmedi.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobil bildirimleri bilinçli aç",
    "mobil kurulum ve izin ayrıntıları",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "31753e553f3c0853ec8c3ea2d22829b356ec3c8f7604abb5a00b4de051eb6ef1"
}
---
Mobil bildirimler iki bağımsız seçim ister: hesabın dosya.dev **Anlık bildirimler** kanalı ve bu kurulum için iOS/Android bildirim izni.

<figure class="help-screenshot"><a href="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp" alt="Hesap kanalından sistem iznine ve kontrollü teslim denemesine giden mobil bildirim kurulumu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Anlık bildirim ancak hesap tercihi, cihaz kaydı ve sistem uyarı ilkesi uyumluysa ulaşır. <a href="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Ayarlar** içinde hesap e-postasını doğrulayın. **Bildirimler** seçeneğini **Tercihler** altında açın.
2. **Bildirim ayarları** ekranının yüklenmesini bekleyin. **Gönderim** altındaki mevcut uyarıyı not edin: **Uygulama içi bildirimler kapalıysa e-posta ve anlık bildirimler dâhil hiçbir bildirim gönderilmez.** Sunucu gerçekte e-posta ve anlık bildirimi ayrı değerlendirir. Bu anahtar gelen kutusu satırlarını gizler ve yalnızca uygulama içi kanalı kapatır.
3. **Anlık bildirimler** seçeneğini açın. Önce hesap kanalı kaydolur. Sonra sistem izni istenir ve bu fiziksel cihazın Expo belirteci güncel hesaba kaydedilir.
4. Sistem isteminde bildirimlere izin verin. Başlık, ses, kilit ekranı veya odak davranışını sistemden ayarlayın. dosya.dev bunları geçersiz kılamaz.
5. **Bildirim konuları** altında yalnızca istediğiniz olay gruplarını açık tutun. Varsa başka deneme üyesinin zararsız olayını kullanın. Zili ve cihaz uyarısını izleyin.

Ayar plan veya çalışma alanı rolüne bağlı değildir; hesap genelindedir. Ancak bildirimin yönlendirdiği dosya/ekip sayfası üyeliği yine denetler. Simülatör anlık bildirim alamaz ve **Bildirimler gerçek cihaz gerektirir.** döndürür. EAS proje kimliği olmayan derleme **Bu derlemede anlık bildirim ayarlanmamış (EAS proje kimliği yok).** döndürür.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Cihazın anlık bildirim izni ve kaydı için dosya.dev mobil kullanılabilirlik referansı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Uzaktan anlık bildirim için desteklenen fiziksel kurulum gerekir. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

dosya.dev ön plandayken sunucu bildirimi sistemden sesli başlık ve bildirim listesi kaydı ister, uygulama rozetini ayarlamaz. Android, yüksek önem düzeyindeki **Bildirimler** kanalını kullanır. Sistem odak modu, uygulamaya özel ses ayarı, pil denetimi veya reddedilen sistem izni görünümü engelleyebilir.

## Beklenen sonuç

Ayarlar yeniden yüklenince Anlık bildirimler açık kalır. Fiziksel cihaz güncel hesaba kayıtlıdır. Uygun olay hem gelen kutusu satırı hem sistem bildirimi olabilir.

## Sorun giderme

**“Ayarlar’da dosya.dev için bildirimleri etkinleştirin.” yazıyor.** Hesap tercihi kaydolmuş, sistem izni reddedilmiş olabilir. Cihaz Ayarlarında izin verip dönün. Yeniden kaydolmak için **Anlık bildirimler** seçeneğini kapatıp açın.

**İstem görünmüyor.** İstem her kurulum için ayrı gösterilir. Sistem artık sormaya izin vermiyorsa cihaz Ayarlarında izni değiştirin. Otomatik oturum açma kaydı yalnızca bir kez sorar; sürekli araya girmez.

**Bu telefonun bildirimi başka hesaba gidiyor.** Oturum açmak mevcut belirteci güncel hesaba yönlendirir. Açıkça çıkış yapmak belirteçleri temizlemeden önce kaydı kaldırmayı dener. Yönlendirme eskiyse çıkış yapıp yeniden bağlanın ve hesap kartını doğrulayın.

## İlgili rehberler

- [Desteklenen uygulama dağıtımını seçme](/account/mobile-install)
- [Telefon bildirim iznini yönetme](/account/mobile-permissions)
