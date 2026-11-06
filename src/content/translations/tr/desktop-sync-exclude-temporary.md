---
{
  "articleId": "hc-desktop-sync-exclude-temporary",
  "locale": "tr",
  "revision": 1,
  "title": "Geçici dosyaları masaüstü senkronizasyonundan dışlayın",
  "summary": "Çift oluştururken önbellek, derleme, günlük ve geçici yolları dışlayın. Değişmeyen atlamaları ve mevcut çifti yeniden oluşturma sınırlarını öğrenin.",
  "category": "desktop",
  "articleSlug": "desktop-sync-exclude-temporary",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Yerelde apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/ignore-rules.ts, apps/desktop/src/main/sync/ignore-rules.test.ts, apps/desktop/src/main/sync/ipc-handlers.ts ve apps/desktop/src/main/sync/index.ts kullanılarak doğrulandı. Üretimdeki çift ayarları değiştirilmedi.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "masaüstü senkronizasyonu geçici dosya dışlama",
    "masaüstü senkronizasyon planlaması",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "93595c164dadf0641f9e93d7e7ee119f528ebf07b60ffeab22924c66f346393d"
}
---
Yayımlanan masaüstü arayüzünde dışlamalar yalnızca senkronizasyon çifti oluşturulurken ayarlanır. Mevcut çiftlerde dışlama düzenleyicisi yoktur. Kalıplarını değiştirmek için çifti kaldırıp yeniden oluşturmanız gerekir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" alt="Dört panel: Gelişmiş ayarları açma, varsayılan dışlamaları inceleme, dar kapsamlı kalıp ekleme ve mevcut çifti kaldırıp yeniden oluşturma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Senkronizasyonu başlatmadan önce geçici dosya kurallarını belirleyin. Mevcut çifti değiştirmek kayıtlı ayarlarını ve dizin durumunu siler. <a class="workflow-map-full" href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Başlamadan önce**

- Dışlanacak önbellek, derleme, günlük veya geçici öğenin tam adını belirleyin. Bulutta bulunması gereken kaynak malzeme içermediğini doğrulayın.
- Mevcut çifti kaldırmak, yerel klasörü veya bulut dosyalarını silmez. Ancak yerel senkronizasyon dizinini ve çakışma durumunu siler.

## Adımlar

1. **Senkronizasyon → Senkronizasyon klasörü ekle** seçeneğini seçin. Bulut ve yerel konumları, ardından senkronizasyon modunu seçip **Gelişmiş** adımına geçin.
2. Bir şey eklemeden önce **Dışlanan dosya ve klasörler** listesini inceleyin. Görünen varsayılanlar `node_modules`, `.git`, `.env`, `*.log`, `*.part` ve köke sabitlenmiş sistem yollarını zaten kapsar.
3. Desteklenen en dar kapsamlı kalıbı girip **Ekle** seçeneğini seçin. Tam ad, `*.log` gibi sonek, `*` ile biten önek veya `/bin` gibi sabitlenmiş mutlak yol kullanın. Her türlü joker karakter kalıbının çalışacağını varsaymayın.
4. Senkronize edilmesi gereken varsayılanı kaldırın veya ilk listeyi geri getirmek için **Varsayılanlara dön** seçeneğini seçin. Görünen seçimlerden bağımsız olarak `/proc`, `/sys`, `/dev` ve `/run` atlanır.
5. **Senkronizasyonu başlat** seçeneğini seçin. Dahili `.dosya-sync-` dosyaları, Office/LibreOffice kilit dosyaları, `~` ile biten düzenleyici yedekleri ve AppleDouble üstverileri düzenlenebilir listenin dışında teknik nedenlerle atlanır.
6. Mevcut çiftin menüsünden **Kaldır** seçeneğini seçin. Ardından düzeltilmiş Gelişmiş listesiyle yeniden oluşturun. Kaldırma, çiftin ayarlarını/dizin durumunu hemen siler. Yeniden oluşturunca yeni tarama yapılır.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Yeni çifte hangi geçici öğelerin gireceğini belirleyen Gelişmiş dışlamalarından önceki senkronizasyon modu sayfası." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Önce aktarım davranışını seçin. Ardından yeni çifti tam dışlama listesiyle tamamlayın. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yeni çift seçilen dışlama kalıplarını kaydeder. Tarama ve izleme sırasında eşleşen öğeleri atlar. Oluşturma başarılı olunca arayüzde **Senkronizasyon klasörü eklendi** görünür.

Mevcut çift için Kaydet işlemi veya yayımlanmış kalıp düzenleyicisi yoktur. Çifti kaldırmak yerel ve bulut dosyalarını korur. Ancak önceki yerel dizin, kuyruk durumu ve çakışmalar o çift kaydından kurtarılamaz.

## İlgili kılavuzlar

- [Senkronizasyon modu seçin](/desktop/sync-modes)
- [Senkronizasyon klasörü kurun](/desktop/sync-folder)
