---
{
  "articleId": "hc-desktop-sync-offline",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü senkronizasyonunda Çevrimdışı durumunu anlayın",
  "summary": "Çevrimdışı durumunu, 30 saniyelik kurtarma denetimini ve mevcut çiftin bağlantı sonrası sürdüğünü gösteren etkinlik kaydını anlayın.",
  "category": "desktop",
  "articleSlug": "desktop-sync-offline",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/desktop/src/main/sync/network-errors.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/tray.ts ve apps/desktop/src/main/sync-status-summary.ts üzerinden yerelde kaynak kodu incelendi. Üretimde kesinti oluşturulmadı.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "masaüstü senkronizasyonu çevrimdışı",
    "gelişmiş masaüstü senkronizasyonu",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "a5fdeed2190ea38e44997286902711a47e64fb85632089d84a9689a82ea04949"
}
---
**Çevrimdışı**, masaüstü senkronizasyon motorunun şu anda dosya.dev hizmetine ulaşamadığını belirtir. Çift korunur, yerel dosyalar yerinde kalır. İstemci yeni ayar gerektirmek yerine kullanılabilir oturumu yeniden denetler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" alt="Çevrimdışı senkronizasyon: durum ve etkinlik mesajını kontrol edin, bağlantıyı düzeltin, denetimi bekleyin ve sürdürmeyi doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mevcut çifti yeniden bağlayın. Yeniden oluşturmadan otomatik kurtarmayı doğrulamak için etkinliği ve dosya sonucunu kullanın. <a class="workflow-map-full" href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

**Senkronizasyon** bölümünü açın. Etkilenen çifti çalışma alanı, bulut klasörü ve yerel köküyle belirleyin. Gösterilen mesaj **Şu anda dosya.dev'e bağlanılamıyor. Bağlantı yeniden kurulduğunda senkronizasyon otomatik olarak sürdürülür.** olabilir. Tüm çiftlerin bağlantısı kesikse tepsi özeti **Çevrimdışı**, yalnızca bazıları etkilenmişse **N klasör çevrimdışı** gösterir.

## Adımlar

1. Çift adını, güncel **Çevrimdışı** durumunu ve **Etkinlik** altındaki son kaydı not edin.
2. Cihazın internet erişimi olduğunu doğrulayın. Güvenlik duvarı, VPN, bağlantı giriş sayfası veya vekil sunucunun dosya.dev erişimini engellemediğini kontrol edin.
3. Çifti kaldırmadan, klasörlerini değiştirmeden veya aynı yerel çalışmayı çoğaltmadan masaüstü bağlantısını düzeltin.
4. Hemen senkronizasyon denetimi istemek için dosya.dev uygulamasını çevrimiçi hâle getirin veya cihazı uyandırın. Aksi halde düzenli kurtarma denetimi için en fazla 30 saniye bekleyin.
5. Başarılı çalışma alanı bölge denetiminin masaüstü senkronizasyonunu normal tarama ve yoklama döngüsüne döndürmesini bekleyin.
6. Bekleyen, bilinen değişikliğin diğer tarafa ulaştığını ve güncel durumun düzeldiğini doğrulayın. Önceki bağlantı kaybı kaydı **Etkinlik** bölümünde geçmiş olarak kalır.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Çevrimdışı durumunu anlama: aktarım ve bağlantı durumunu gösteren, doğrulanmış dosya.dev masaüstü Senkronizasyon Etkinlik görünümü." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Çevrimdışı durumunu anlama: aktarım ve bağlantı durumunu gösteren, doğrulanmış dosya.dev masaüstü Senkronizasyon Etkinlik görünümü. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Bu geçişin etkinlik kaydı **Lost the connection to dosya.dev - sync will resume by itself when it is back** şeklindedir. Kurtarma, **Senkronize edildi** öncesinde boşta veya senkronize ediliyor durumundan geçebilir. Etiketin doğrudan Çevrimdışı durumundan Senkronize edildi durumuna geçmesi gerekmez.

## Beklenen sonuç

Mevcut çift yeniden bağlanır. Kuyruktaki veya yeni saptanan işleri sürdürür. Klasör eşleştirmesi yeniden oluşturulmaz. Bekleyen, bilinen değişikliğin sonucu son doğrulamayı sağlar.

Elle duraklatılmış, istek sıklığı sınırına takılmış, izni engellenmiş veya onay bekleyen çift, Çevrimdışı ile değiştirilmek yerine bu durumunu korur. Bağlantı zaten sağlıklıysa gösterilen durumu çözün.

## İlgili kılavuzlar

- [Senkronizasyonu tanılayın](/desktop/sync-issues)
- [Senkronizasyon modu seçin](/desktop/sync-modes)
