---
{
  "articleId": "hc-mobile-notification-action",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil bildirimden öğe açın",
  "summary": "Mobil bildirimde desteklenen işlemi kullanın. Hangi web hedeflerinin mobil yolu olduğunu ve işlem yokken nasıl devam edeceğinizi öğrenin.",
  "category": "account",
  "articleSlug": "mobile-notification-action",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/mobile/src/notifications/inbox.ts, apps/mobile/src/notifications/remote.ts ve işlem yolu testleri üzerinden yerel kaynaktan doğrulandı. Üretim bildirim işlemi çalıştırılmadı.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "mobil bildirim işlemi",
    "mobil etkinlik ve bildirimler",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "150f0fb7094998f5dc14414f5e5ec7ce94b768cfa21413fbb624cac15720955c"
}
---
Mobil bildirim en fazla iki katalogda tanımlı işlem içerebilir. dosya.dev, yalnızca işleyicisi ve hedefi mobilde güvenle desteklenen işlemleri gösterir.

<figure class="help-screenshot"><a href="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp" alt="Desteklenen gezinme, okunma durumu, kaldırma ve gelen kutusuna dönüşü gösteren mobil bildirim işlem akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Yalnızca mobil yolu uygulanmış işlemler gösterilir. <a href="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Alan başlığındaki zili açıp bildirimi bulun. Başlık etkin alan gösterse de gelen kutusu oturum hesabına aittir.
2. İşlemden önce başlık, metin, yapan kişi ve göreli zamanı okuyun. İşlemler ekran açmayı veya kaldırmayı destekler. Doğrudan dosya değiştirmez, bağlantı süresi uzatmaz veya oturum sonlandırmaz.
3. Görünen işlem etiketini seçin. Yönlendirme bildirimi okundu olarak işaretleyip eşlenen mobil hedefi açar. Kaldırma, satırı bu hesabın gelen kutusundan çıkarır.
4. Bağlı kaynağı değiştirmeden hedefi ve çalışma alanı üyeliğini doğrulayın.

Mobil; tek `/files/:id` öğesi, Dosyalar, Paylaşımlar, Ekipler, Çalışma alanları, Profil, Bildirimler ve Vault kökü için tam hedefleri destekler. Rastgele web sayfası, HTTPS hedefi, iç Vault alanı veya eşleşmeyen yol açmaz. Desteksiz işlemler boş ekran açmak yerine gizlenir.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Yerel istemcinin gelen kutusu işlemleri için dosya.dev mobil kullanılabilirlik referansı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Desteklenmeyen web işlemleri mobil bildirim satırında görünmez. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Satıra dokunmak da bildirimi okundu olarak işaretler. Bağlantının mobil eşlemesi yoksa gelen kutusunda kalır. Desteklenmeyen veya hedefsiz sistem bildirimine dokunmak **Bildirimler** ekranına döner. Mesaj yine okunabilir.

## Beklenen sonuç

Desteklenen işlem ilgili mobil ekranı bir kez açar, okunmadı noktası kalkar. Kaldırma yalnızca bildirim kaydını görünümden çıkarır. Olayı geri almaz; dosya, bağlantı, istek veya üyeliği silmez.

## Sorun giderme

**İşlem düğmesi yok.** Sunucu yolunun mobil karşılığı olmayabilir. Yalnızca webdeki faturalandırma, bakım veya ayrıntılı ayar hedeflerini web uygulamasından açın.

**Kaynak açılmıyor.** Bildirimin ait olduğu kaynağa erişiminiz sona erse de bildirim kalabilir. Dosya silinmiş, paylaşım iptal edilmiş veya çalışma alanı üyeliği değişmiş olabilir. Sürekli satıra basmak yerine hesap ve kaynak izinlerini denetleyin.

**Anlık bildirim yalnızca gelen kutusunu açtı.** Desteklenmeyen `link_path` değerlerinde tasarlanan davranış budur. Duyuruyu okuyun. Mobil yol yoksa ilgili web/masaüstü ekranını kullanın.

## İlgili rehberler

- [Mobil bildirim işlemlerinin erişimini denetleme](/account/mobile-permissions)
- [Bildirim işlemi veya uyarısını düzeltme](/troubleshooting/notifications)
