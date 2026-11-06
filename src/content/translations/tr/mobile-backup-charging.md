---
{
  "articleId": "hc-mobile-backup-charging",
  "locale": "tr",
  "revision": 1,
  "title": "Şarj sırasında yedeklemeyi sürdürün",
  "summary": "Otomatik yedeklemede Yalnızca şarj olurken ayarını kullanın. Elle çalışmanın atladığı koşulu ve güç kesilince beş dakikalık beklemeyi öğrenin.",
  "category": "files",
  "articleSlug": "mobile-backup-charging",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/policy.ts, apps/mobile/src/backup/orchestrator.ts ve apps/mobile/app/(tabs)/backup.tsx üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi; bu revizyon yayımlanmayı bekliyor. 2026-10-23 dar etiket kontrolü: apps/mobile/src/backup/ui/CoverageRing.tsx, elle başlatmada common.action.startBackup (Start backup) kullanır. Davranış değişmedi.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "mobil yedekleme şarj",
    "mobil yedekleme denetimleri",
    "dosya.dev yardımı",
    "dosya aktarımı"
  ],
  "sourceRevision": 7,
  "sourceHash": "104db1ca23abb4f97bb0fc4328d0ac5272933a2fd3f10335132986f0939a86e0"
}
---
**Yalnızca şarj olurken** anahtarı otomatik başlatmayı ve etkin çalışma beklemelerini yönetir. Elle **Yedekle** denemesi, o çalışmada şarj koşulunu bilinçli olarak atlar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" alt="Mobil yedekleme ayarlarını, şarj kuralını, çalışma durumu doğrulamasını ve yenilemeyi gösteren açık temalı dört adımlı harita." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Akışta mobil yedekleme ayarları açılır, şarj kuralı değiştirilir. Durumun duraklamaları nasıl açıkladığı denetlenip görünüm yeniden açılır. <a class="workflow-map-full" href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Otomatik kuralı belirleyin**

Otomatik yedekleme ayrıca bağlantıyı, **Yalnızca Wi-Fi** ayarını ve şarja bağlı değilken %20 pil alt sınırını denetler. Pil yüzdesi başlatma koşuludur. Etkin çalışma, pil sırf %20’den %19’a düştü diye duraklamaz.

## Adımlar

1. Mobil uygulamayı açıp doğru çalışma alanını seçin ve **Yedekleme ayarları** bölümünü açın.
2. **Yedekleme zamanı** altında **Yalnızca şarj olurken** ayarını açın. Zamanlanmış işlerin bu kuralla başlaması için **Otomatik yedekleme** açık kalsın.
3. Otomatik çalışma başlamadan gücü kesin ve başlamadığını doğrulayın. İlke nedeni **waiting-for-charge** olur. Etkin Yedek arayüzünde **Şarj cihazı beklenirken duraklatıldı** yazar.
4. Tanınan bir şarj cihazı bağlayın. Ağ ve fotoğraf arşivi izinleri açık kalsın. Sonraki arka plan fırsatını işletim sistemi belirler; şarja takmak anında çalışma garantisi değildir.
5. Küçük otomatik çalışma sürerken gücü kesin. Yükleme **Şarj cihazı beklenirken duraklatıldı** durumuna geçip en fazla beş dakika bekler. Güç dönmezse çalışma düzgünce biter. Tamamlanmamış kayıt satırları sonraki çalışma için uygun kalır.


**Elle çalışma istisnası**

**Yedekle** düğmesine dokunmak, o çalışmada şarj koşulunu atlar. Kayıtlı anahtar değişmez. Şarja bağlı olmadan bilerek sürdürmek istediğinizde bu yolu kullanın. Yalnızca Wi-Fi için bir kerelik mobil veri istisnası da sunulabilir. Devam etmeden istemi okuyun.

Durdurma veya süre aşımı, tamamlanmamış kaynak medyayı silmez. Yedekleme sonrası silme seçeneğini kullanmadan veya asılları kendiniz silmeden önce **Dosyalar** içinde yedeklenen baytları doğrulayın.

## Beklenen sonuç

Otomatik işler kayıtlı şarj kuralına uyar. Kesilen çalışma şarj beklemesini gösterip beş dakika sonra biter. Elle yedekleme açık bir istisna olarak kalır.

## İlgili rehberler

- [Mobil yedeklemeyi kurma](/files/mobile-photo-backup)
- [Yedekleme ayarlarını değiştirme](/files/mobile-backup-settings)
