---
{
  "articleId": "hc-mobile-activity-open",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde çalışma alanı etkinliğini açın",
  "summary": "Mobilde görüntüleme izniniz olan çalışma alanı denetim kayıtlarını açın. Olay ayrıntılarını ve 30 satırlık sayfaları inceleyin. Gizlilik filtrelerini öğrenin.",
  "category": "account",
  "articleSlug": "mobile-activity-open",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/app/activity.tsx, apps/mobile/src/activity/ActivityEntry.tsx, apps/mobile/src/activity/api.ts, apps/api/src/pages/api/activity.ts ve apps/api/src/lib/paging.ts ile yerel olarak doğrulandı. Üretim çalışma alanı veya denetim kaydına erişilmedi.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "mobil etkinlik aç",
    "mobil etkinlik ve bildirimler",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "d3d0b094fd3d8630494108b20aeda258e889a232ffe9d2fc786e1f2e412bd302"
}
---
**Etkinlik** ile çalışma alanı işlemini kimin yaptığını, hangi kaynağı etkilediğini ve ne zaman olduğunu öğrenin. Akış tüm alanı kapsar ve `view_activity` iznini gerektirir. Kişisel cihaz günlüğü değildir.

<figure class="help-screenshot"><a href="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp" alt="Çalışma alanı seçimini, olay sayfalamasını ve genişletilmiş denetim bilgilerini gösteren mobil Etkinlik akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Geçerli rolün almasına izin verilen alanları incelemek için olayı yerinde açın. <a href="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Mobil başlıkta çalışma alanı adını kontrol edin. Yanlışsa seçiciyi açıp devam etmeden önce doğru alanı seçin.
2. **Ayarlar → Etkinlik** bölümünü açın. Başlık önce **Yükleniyor…**, sonra toplam olarak **1 etkinlik** veya **N etkinlik** değerini gösterir.
3. Satırda işlemi yapan kişiyi, işlem ifadesini, kaynağı, göreli zamanı ve rozetleri okuyun. Başarısız sonuç, mobil/CLI kaynağı, eski/yeni ad, e-posta, dosya sayısı veya “adına” kimliği bulunabilir.
4. Satıra dokunup yerinde genişletin. Ayrıntı etiketleri **Zaman**, **Konum**, **Cihaz**, **Kaynak**, **Sonuç**, **Kaynak**, **Hesap** ve **Oturum** olur. **Zaman**, kesin yerel zaman damgasını ve göreli zamanı içerir.
5. Sonraki sayfa için **Daha eskileri yükle** seçeneğini seçin. Mobil **sayfa başına 30 denetim satırı** ister. Sunucu 10–100 kabul eder ama ekran varsayılanı kullanır.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Çalışma alanı denetim satırlarını genişleten uygulamayı tanıtan dosya.dev mobil referansı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Yayımlanmış mobil istemci, izinli üyelere Ayarlar üzerinden Etkinlik sunar. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Sahipler ve yöneticiler diğer üyelerin adli inceleme ayrıntılarını alabilir. Etkinlik erişimi olan diğer roller, kendilerine ait tüm ayrıntı alanlarını görür. Ancak API, başka üyenin kaynak IP’sini, cihaz/kullanıcı aracısını, konumunu, oturumunu, istek kimliğini ve onaylanmamış üstverisini kaldırır. Görüntüleyenin açamadığı dosya/klasör adları da çıkarılır. Gizlilik denetimleri yalnızca telefonda değil, sunucuda çalışır.

## Beklenen sonuç

Görüntüleme izniniz olan en yeni olay başta görünür. Satırı genişletmek yalnızca hesabın alabileceği ayrıntıları gösterir. Kullanılmamış çalışma alanında **Burada henüz etkinlik yok.** yazar.

## Sorun giderme

**“Not a member” görüyorsunuz.** Çalışma alanı silinmiş, üyeliğiniz bitmiş veya hesabınız tek klasörle sınırlanmış olabilir. Başka geçerli bir çalışma alanı seçin veya sahibinden üyeliği incelemesini isteyin.

**Kaynak adı veya adli inceleme alanı yok.** Kasıtlı olabilir. Gizli, kilitli veya erişilemeyen kaynakların adları çıkarılır. Sahip/yönetici olmayanlar başka üyenin hassas istek bilgilerini almaz.

**Sayfalama hatayla durdu.** Yüklü sayfalar listede kalır. Bağlantıyı düzeltip **Daha fazlası yüklenemedi. Tekrar deneyin.** altındaki **Tekrar** seçeneğine basın.

## İlgili rehberler

- [Denetimleri okumadan önce mobil erişimi kontrol etme](/account/mobile-permissions)
- [Etkinlik bildirimindeki eksikleri inceleme](/troubleshooting/notifications)
