---
{
  "articleId": "hc-mobile-backup-setup",
  "locale": "tr",
  "revision": 3,
  "title": "Mobil cihazda otomatik fotoğraf yedeklemeyi ayarlayın",
  "summary": "Fotoğraf erişimi verin, başlangıç arşiv aralığını seçip otomatik yedeklemeyi başlatın. Tam çözünürlüklü kopyaların doğru çalışma alanına güvenle ulaştığını doğrulayın.",
  "category": "files",
  "articleSlug": "mobile-photo-backup",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "apps/mobile/src/onboarding/OnboardingFlow.tsx ve steps/PhotoAccessStep.tsx, ChooseStep.tsx, FirstBackupStep.tsx, backup/orchestrator.ts, folders.ts üzerinden yerel olarak doğrulandı. Canlı üretim kanıt sayılmadı; dağıtım bekliyor. 2026-10-23 dar etiket kontrolü: apps/mobile/src/backup/ui/CoverageRing.tsx, elle başlatmada common.action.startBackup (Start backup) kullanır. Davranış değişmedi.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings",
    "hc-storage-usage",
    "hc-mobile-backup-albums",
    "hc-mobile-backup-attention"
  ],
  "keywords": [
    "otomatik fotoğraf yedekleme",
    "telefon yedekleme",
    "galeri yedekleme",
    "bulut depolama",
    "dosya yedekleme"
  ],
  "sourceRevision": 7,
  "sourceHash": "f75c4750042baa00b46ef7abc035aed6b9c3cc9b05529777463d325d5e379556"
}
---
İlk kurulum otomatik yedeklemeyi açıp hemen tam çözünürlüklü aktarım dener. Fotoğraf arşivi erişimi, çalışma alanında depolama alanı ve dosya yükleme ve klasör oluşturma izni olan bir rol gerekir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" alt="Çalışma alanı seçimi ve fotoğraf izninden ilk bulut yüklemesine kadar ilk mobil yedekleme sırası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Çalışma alanını oluşturun veya seçin. Arşive erişim izni verip kapsamı belirleyin. İlk çalışmanın yedeklemeyi başlatmasını izleyin. <a class="workflow-map-full" href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Mobilde oturum açın. Hesabın çalışma alanı yoksa **İlk çalışma alanınıza ad verin** adımında ad verin. **Depolama konumu** seçeneğini belirleyip **Devam et** düğmesine basın. Çalışma alanının depolama konumu bir kez seçilir.
2. **Fotoğraf yedeklemeyi aç** ekranında **Devam et** düğmesine basın. Sonraki sistem penceresi gerçek iOS/Android izin isteğidir. dosya.dev asılları tam çözünürlükte kopyalar, yedek için yeniden boyutlandırmaz.
3. Tam kapsam için **Tam erişim** verin. iOS sınırlı ve Android seçili fotoğraf erişimi desteklenir. Ancak yalnızca sistemin açtığı öğeler taranır.
4. **Yedeklenecekleri seçin** ekranında **Fotoğraflar**, **Videolar** veya ikisini açın. **Tümü**, **12 ay** veya **Bugün** seçin. Seçili öğe ve bayt tahmini alan toplamını aşarsa **Bu, paket kapasitenizi aşıyor** uyarısı görünür.
5. **Yedekle** düğmesine basın. Kurulum, yalnızca Wi-Fi ayarını açık, yalnızca şarj ayarını kapalı olarak kaydeder. Platformun varsayılan klasör seçimini uygular. Otomatik yedeklemeyi açıp ilk çalışmayı başlatır.
6. **Şimdi yedekleniyor** ilerleyene veya çalışma bitene kadar ekranı açık tutun. Uygulamanın kalanını kullanmaya hazırken **Tamam** düğmesine basın. İlerleme ve yeniden deneme Yedek sekmesindedir.
7. Aynı alanda **Dosyalar** bölümünü açıp `Mobile Backup/<device name>/Camera Roll/YYYY/MM` yolunu izleyin. Yıl/ay, telefonun yerel saat dilimindeki çekim zamanını kullanır.

Yeni Android kurulumunda dosya.dev tanınan Camera veya DCIM klasörlerini seçmeyi dener. Güvenle tanıyamazsa tüm klasörleri kapsayıp sonradan seçimi incelemenizi ister. iPhone’da albümler örtüştüğü ve bazı öğeler albümsüz olduğu için erişilebilir arşivin tamamıyla başlar.

İzin reddedilirse **Fotoğraf erişimi kapalı** görünür. **Ayarları aç** seçeneğini kullanın. Ya da iPhone’da `Settings → dosya.dev → Photos → Full Access`, Android’de `Settings → Apps → dosya.dev → Permissions → Photos and videos` yolunu izleyin. **Yedeklemeden devam et**, yükleme, göz atma, paylaşma ve Vault kullanımını açık tutar; otomatik fotoğraf yedekleme çalışamaz.

Otomatik iş, sistem zamanlayıcısına bağlıdır. dosya.dev en az 15 dakikalık aralık ister. Gerçek başlangıcı Android WorkManager/iOS BGTaskScheduler belirler. Uygulama açıkken yeni medya olayları yaklaşık 2 saniye gecikmeyle birleştirilir. iOS arka plan görevi yaklaşık 120 saniye hazırlama süresi verir. Büyük arşivlerin yedeklenmesine sonraki fırsatlarda devam edilir.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Otomatik fotoğraf yedekleme kurulumunda gereken dosya.dev uygulamasının iPhone ve Android yükleme kartları." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>İzin ve arka plan davranışı iOS/Android’de farklı olduğundan platforma uygun mobil derlemeyi kullanın. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Ayarlar kaydolunca **Otomatik yedekleme açık** görünür. Uygun asıllar seçili çalışma alanına kopyalanmaya başlar. Sonradan **Yedeklemeden sonra asılların silinmesi** seçeneği açılıp sistemin silme istemi kabul edilmedikçe mevcut cihaz dosyaları değişmez.

İlk çalışmada **Yedekleme başlatılamadı** varsa **Tamam** ile kurulumu bitirin. Erişim, depolama, üyelik veya rol izinlerini düzeltip Yedek sekmesinde **Yedekle** düğmesine dokunun. Motor alan başına parmak izi tutar. Sonraki çalışma, baytlarını tekrar göndermek yerine önceden yüklenen öğeyi bağlayabilir.

## İlgili rehberler

- [Telefon arşivi erişimi verme](/account/mobile-permissions)
- [Sonraki yedekleme davranışını ayarlama](/files/mobile-backup-settings)
- [Çalışma alanı depolama tüketimini denetleme](/uploading/storage-usage)
- [Uygun cihaz albümlerini seçme](/files/mobile-backup-albums)
- [Ekrandaki uyarıları çözme](/files/mobile-backup-attention)
