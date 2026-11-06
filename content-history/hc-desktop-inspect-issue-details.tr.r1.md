---
{
  "articleId": "hc-desktop-inspect-issue-details",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü senkronizasyon sorununu güvenle inceleyin",
  "summary": "İçeriği veya erişim bilgilerini açığa çıkarmadan masaüstü senkronizasyon çifti hatalarını, macOS izin kaybını, çakışma bildirimlerini ve dosya hatalarını okuyun.",
  "category": "desktop",
  "articleSlug": "desktop-inspect-issue-details",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/status-assembly.ts, apps/desktop/src/main/sync/status-assembly.test.ts ve apps/desktop/src/renderer/lib/report-problem-store.ts üzerinden yerel olarak incelendi. Üretimde senkronizasyon çifti yeniden denenmedi veya temizlenmedi.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "masaüstü sorun ayrıntılarını inceleme",
    "masaüstü tanılama bilgileri ve kurtarma ayrıntıları",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "db8ef50c9ffc811e28669ff85c6dc4fd48c6544229b2d9e5cbfc0c8f54d47f24"
}
---
Masaüstü senkronizasyonunda iki kanıt yeri vardır. **Sorunlar** çift hatalarını, izin kaybını, bildirimleri ve çözülmemiş çakışmaları gösterir. **Genel bakış**, `N files not synced` rozetinden dosya bazlı hata kayıtlarını açar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" alt="Dört panel: sorun kartını okuma, macOS klasörünü yeniden seçme, senkronize olmayan dosyaları açma ve neden giderilince yeniden deneme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tam hata görünümünü ve yeniden deneme etiketini kullanın. Çift kartları, izin kurtarma ve dosya hata kayıtlarında farklı denetimler vardır. <a class="workflow-map-full" href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Başlamadan önce**

- Senkronizasyon çiftinin ait olduğu çalışma alanında **Senkronizasyon** bölümünü açın.
- Dosya içeriği veya erişim bilgilerini kopyalamayın. Yol ve adlar da özel olabilir. Yalnızca desteğin ihtiyaç duyduğu bilgileri paylaşın.

## Adımlar

1. **Sorunlar** içinde etkilenen bulut klasörünü bulun. Çift hata kartında klasör adı, tam hata, yerel yol, **Yeniden dene** ve **Sorunu bildir** vardır. Ayrı ayrıntı çekmecesi yoktur.
2. `macOS needs permission to this folder again.` için **Klasörü yeniden seç** seçeneğini seçin. Bu Mac App Store durumunda sandbox erişim izni yenilenmelidir. Bilerek **Yeniden dene** sunulmaz.
3. İşlemden önce durdurucu olmayan bildirimleri okuyun. Çakışma kopyasında **İki sürümü de göster** vardır. Zayıflayan izleme, atlanan dosyalar veya bekletilen silmeler normal yeniden denemeyle düzeltilemez.
4. Satırda `N files not synced` varsa **Genel bakış** bölümüne dönüp rozeti açın. İstemci yalnızca en yeni 200 denemeyi listelese bile gerçek sayı görünür.
5. Dosya başına yolu, mesajı, zaman damgası ipucunu ve **yeniden denenecek** veya **yeniden denenmeyecek** etiketini kaydedin. Etiketler geçici denemelerle motorun otomatik denemeyi bıraktığı kayıtları ayırır.
6. Belirtilen nedeni giderince **Yeniden dene**, kalıcı ve görünmeyen kayıtlar dâhil çiftin tüm başarısız dosyalarını sıfırlar. **Temizle** yalnızca hata kayıtlarını temizler. Sonraki taramalar dosyaları yine deneyebilir.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Görünür hatayı zamanıyla ilişkilendirmek için Sorunlar ile kullanılan masaüstü senkronizasyon etkinliği ve durum alanı." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Özel dosya verilerini bildirime eklemeden seçilen çiftin tam hatasını yakın zamandaki etkinlikle ilişkilendirin. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Kanıt, sorunun tüm çifte mi, kayıp macOS iznine mi, çakışma/bildirime mi yoksa tekil dosyalara mı ait olduğunu gösterir. **Sorunu bildir**, çiftin hata mesajı önceden doldurulmuş sorun formunu açar.

Yeniden deneme başarılı olsa da dosyalar senkronize olana kadar satırlar listede kalır. Çift **Hata** durumunda kalırsa genel izin veya depolama alanı nedenleriyle tahmin yürütmeyin. Tam mesajı koruyup bildirim gönderin.

## İlgili rehberler

- [Masaüstü senkronizasyon sorunlarını giderin](/desktop/sync-issues)
- [Masaüstü sorun bildirimi oluşturun](/desktop/desktop-problem-report)
