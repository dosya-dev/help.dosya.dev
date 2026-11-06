---
{
  "articleId": "hc-mobile-backup-widget-android",
  "locale": "tr",
  "revision": 1,
  "title": "Android’e dosya.dev yedekleme araç takımını ekleyin",
  "summary": "Android ana ekran yedekleme araç takımını ekleyin. Küçük/orta düzeni, yenilenmeyi, eski durumu, depolama uyarısını ve dokunma davranışını yorumlayın.",
  "category": "files",
  "articleSlug": "mobile-backup-widget-android",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/modules/dosya-backup-status/android/src/main/AndroidManifest.xml, apps/mobile/modules/dosya-backup-status/android/src/main/res/xml/backup_widget_info.xml, apps/mobile/modules/dosya-backup-status/android/src/main/java/dev/dosya/backupstatus/BackupWidgetProvider.kt, apps/mobile/modules/dosya-backup-status/android/src/main/java/dev/dosya/backupstatus/WidgetRenderer.kt, apps/mobile/src/backup/statusBridge.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "mobil yedekleme Android araç takımı",
    "mobil yedekleme durumu ve araç takımları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "44764af822b2b9e05f5ea6dbf08a6ddc227db2724a17ed26d526a48af9f586c4"
}
---
Android ana ekran araç takımı **dosya backup** adıyla kayıtlıdır. Yatay veya dikey boyutlandırılabilir. Bildirilen en az genişlik 180 dp veya fazlaysa orta düzen, daha dar yerleşimde küçük düzen kullanılır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" alt="Android araç takımı: dosya backup seçeneğini seçip küçük veya orta boyutta yerleştirin. Adı belirlemek için yedekleme çalıştırın. Ad ve depolama farklıysa uygulamada doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>**dosya backup** araç takımını yerleştirin. Adı belirlemek için yedekleme çalıştırın. Küçük ve orta boyutlardaki bilgileri karşılaştırıp etkin alanı uygulamada doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Bu, yerel Android araç takımıdır. Yalnızca `dosya-backup-status` modülünü içeren üretim/dev-client derlemesinde bulunur. Expo Go yerel modülü yükleyemez.

## Adımlar

1. Android ana ekranda boş yere basılı tutup başlatıcının **Widgets** seçicisini açın.
2. dosya.dev altında **dosya backup** araç takımını bulup ana ekrana sürükleyin.
3. Küçük kart için daraltın. Orta bilgi düzeni için en az 180 dp genişlik verin.
4. dosya.dev’de oturum açın. Anlık durum hemen gönderilebilir. Ancak yedekleme taraması başlayana kadar çalışma alanı adı boş kalır.
5. Küçük bir yedekleme başlatın. **Backing up**, ilerleme ve güncel hızı Yedek ekranıyla karşılaştırın.
6. Araç takımına dokunup dosya.dev’de etkin alanı ve aktarımı doğrulayın. Hedefi yalnızca araç takımı adına göre doğrulamayın.

### Boyutlara göre görünenler

Küçük kart **dosya.dev**, depolama halkası, **Backing up** veya **Protected** ve varsa son çalışma zamanını gösterir. Orta kart çalışma alanı adı, **Free**, **Used** ve etkinse **Progress**/**Speed now**, boştaysa **Last backup**/**Last speed** ekler.

Depolama halkası %90 kullanımda uyarı rengine döner. Depolama bilgisi yoksa yüzde uydurmak yerine tire gösterir. Anlık durum yoksa **Open dosya to see your backup** yazar.

### Yenilenme ve eski veri

Durum, aşama, etkin çalışma alanı veya tema değişince ve çalışma bitince hemen gönderilir. Normal ilerleme en fazla 15 saniyede bir gönderilir. Alan değişimi depolama sorgusunu değiştirir ama `workspaceName` ayarlamaz. Ad yalnızca tarama başlarken yazılır ve boşta da korunur. İlk çalışmadan önce boş olabilir. Boşta alan değişince eski kalabilir veya yeni alan depolamasıyla uyuşmayabilir. Android, boşta olmayan 3.600 saniyeden eski durumu da eski sayar. Bir saatlik aktarımı sürüyormuş gibi göstermek yerine **Protected** gösterir.

Araç takımı etkin dosya.dev temasının iki paletiyle telefonun açık/koyu moduna uyar. Kartın her yerine dokunmak uygulamayı açar. Duraklatma veya yeniden deneme düğmesi yoktur.

## Beklenen sonuç

Yerleştirilen araç takımı en son yayımlanmış yedekleme durumunu, etkin alanın depolama bilgisini ve canlı/son çalışma bilgisini gösterir. Ad boşsa veya etkin alandan farklıysa hedefi dosya.dev’de doğrulayın. Önemli uygulama olaylarından sonra yenilenir, sistemle tema değiştirir ve dokununca dosya.dev’i açar.

## İlgili rehberler

- [Mobil yedeklemeyi izleme](/files/mobile-backup-progress)
- [Duraklayan arka plan yedeklemesini düzeltme](/troubleshooting/mobile-background-backup)
