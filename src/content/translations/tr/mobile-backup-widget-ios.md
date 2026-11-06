---
{
  "articleId": "hc-mobile-backup-widget-ios",
  "locale": "tr",
  "revision": 1,
  "title": "iPhone’a dosya.dev yedekleme araç takımını ekleyin",
  "summary": "iPhone yedekleme araç takımını ekleyip desteklenen boyutu seçin. Canlı ve son çalışma bilgisini, yenilenmeyi, temayı ve Canlı Etkinliği öğrenin.",
  "category": "files",
  "articleSlug": "mobile-backup-widget-ios",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/targets/backup-widget/index.swift, apps/mobile/modules/dosya-backup-status/ios/DosyaBackupStatusModule.swift, apps/mobile/src/backup/statusBridge.ts, apps/mobile/app.config.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "mobil yedekleme iOS araç takımı",
    "mobil yedekleme durumu ve araç takımları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "7f3fd9b4919f8994bf21ff14d6f7b583e1e2fe252950340727cfc2ae0ff9b6f8"
}
---
dosya.dev iOS uzantısı küçük ve orta sistem boyutlarında **Backup status** araç takımını sunar. Aynı hedef, desteklenen iOS sürümlerinde etkin yedekleme için Canlı Etkinlik de sunar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" alt="iPhone araç takımı: Backup status araç takımını ekleyip adı belirlemek için yedekleme çalıştırın. Korunan ad ile etkin alanın depolaması farklıysa uygulamada doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>**Backup status** araç takımını ekleyin. Adı belirlemek için yedekleme çalıştırın. Etkin alanı dosya.dev’de doğrulayın. Çalışırken Canlı Etkinliği denetleyin. <a class="workflow-map-full" href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Araç takımı, **BackupWidget** hedefini ve paylaşılan App Group’u içeren imzalı üretim/geliştirme derlemesi ister. Expo Go’da yoktur.

## Adımlar

1. iPhone Ana Ekranında basılı tutun. **Düzenle** ve **Add Widget** seçeneklerini seçip dosya.dev’i arayın.
2. **Backup status** seçeneğini seçip küçük veya orta boyutu seçin. Çok büyük ve Kilit Ekranı araç takımı aileleri tanımlı değildir.
3. dosya.dev’de oturum açın. Paylaşılan anlık durum hemen oluşturulabilir. Tarama başlayana kadar çalışma alanı adı boş kalır.
4. Küçük bir yedekleme başlatıp araç takımının **Backing up** durumunu uygulamadaki ilerlemeyle karşılaştırın.
5. iOS 16.2 veya sonrasında izin veriliyorsa Kilit Ekranı veya Dynamic Island’da Canlı Etkinliği denetleyin.
6. Çalışmayı bitirip araç takımının son yedekleme bilgisini denetleyin. Sonra etkin alanı dosya.dev’de doğrulayın; boştaki ad son taramadan kalır.

### Küçük ve orta boyut bilgileri

Küçük araç takımı **dosya.dev**, halkada boş alan, **Backing up** veya **Protected** ve son çalışma zamanını gösterir. Orta boyut çalışma alanı adı, kullanım yüzdesi, **Free**, **Used** ve **Progress**/**Speed now** ya da **Last backup**/**Last speed** gösterir.

%90 kullanımda halka ve boş alan bilgisi uyarı rengine döner. Depolama veya son çalışma bilgisi yoksa tire görünür. Araç takımı etkin dosya.dev temasının açık/koyu paletlerinden iPhone görünümüne uyanı kullanır.

### Güncelleme zamanı ve Canlı Etkinlik

dosya.dev aşama, tema, etkin alan değişiminde ve çalışma bitiminde WidgetKit’ten hemen yenileme ister. Diğer ilerleme gönderimleri en fazla 15 saniyede bir yapılır. Zaman çizelgesi 30 dakika sonrasına yedek yenileme planlar. Depolama etkin alan sorgusundan gelir. `workspaceName` ise yalnızca tarama başlarken ayarlanır ve boşta da kalır. İlk çalışmadan önce boş olabilir. Boşta alan değişince eski kalıp depolamayla uyuşmayabilir.

Canlı Etkinlik yalnızca toplam öğe sayısı pozitifken başlar. Aşama değişmedikçe en fazla 3 saniyede bir güncellenir ve iş bitince sona erer. iOS Canlı Etkinlikleri kapatabilir. Burada görünmemesi tek başına yedeklemenin durduğunu göstermez. Uygulamada doğrulayın.

## Beklenen sonuç

Ana Ekran araç takımı seçili boyut ve temayla en son paylaşılan durumu gösterir. Etkin hedef alanı dosya.dev’den doğrulayın. Desteklenen etkin çalışmada Canlı Etkinlik ilerlemeyi ayrı gösterir. Bitince araç takımı yedekli duruma ve son çalışma bilgisine döner.

## İlgili rehberler

- [Mobil yedeklemeyi izleme](/files/mobile-backup-progress)
- [Duraklayan arka plan yedeklemesini düzeltme](/troubleshooting/mobile-background-backup)
