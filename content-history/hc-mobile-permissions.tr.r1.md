---
{
  "articleId": "hc-mobile-permissions",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil fotoğraf ve bildirim izinlerini yönetin",
  "summary": "iPhone/Android’de tam, sınırlı veya reddedilmiş fotoğraf erişimini ve bildirim teslimini ayarlayın. dosya.dev’de saklı dosyalar değişmez.",
  "category": "account",
  "articleSlug": "mobile-permissions",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/src/onboarding/permissions.ts, apps/mobile/src/onboarding/steps/PhotoAccessStep.tsx, apps/mobile/src/onboarding/steps/PermissionDeniedStep.tsx, apps/mobile/src/backup/scanner.ts, apps/mobile/app/(tabs)/backup.tsx, apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts üzerinden incelendi. Fiziksel cihazda veya üretim bildirim hizmetinde izin istemi denenmedi. 2026-10-23 dar kanal etiketi kontrolü: apps/mobile/src/notifications/groups.ts:7, gelen kutusu anahtarında common.label.inApp (Uygulama) kullanır. Teslim davranışı iddiası değişmedi.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-limited-photo-access",
    "hc-notification-preferences"
  ],
  "keywords": [
    "dosya.dev mobil izinler",
    "iPhone fotoğraf erişimi",
    "Android seçili fotoğraflar",
    "bulut fotoğraf yedekleme izni",
    "anlık bildirim ayarları"
  ],
  "sourceRevision": 7,
  "sourceHash": "a9c0d64a2851e57aa8cc76be8b2f62427466565ab4cced8e35d17bc70c0fc67a"
}
---
Fotoğraf okuma ve bildirim göstermeyi telefonun sistemi belirler. dosya.dev izinli kapsamda kendi yedekleme filtrelerini ve bildirim tercihlerini uygular. İki izni de çalışma alanı rolü veya ücretli plan vermez.

Fotoğraf erişiminin üç durumu vardır. Tam erişim arşivi, sınırlı erişim seçilenleri açar. Ret taramayı önler. iOS kısmi erişime **Limited** der. Android 14 **Select photos** seçeneğini sunup aynı sınırlı durumu bildirir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" alt="Fotoğraf kapsamı, bildirim kaydı ve doğrulamak için dosya.dev’e dönüşü gösteren izin akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sistem izin kapsamını seçip ilgili dosya.dev ekranına dönün. Güvenli tek işlemle doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

### Fotoğraf erişimini ayarlayın

1. dosya.dev’de **Yedek** sekmesini seçin.
2. İzne henüz karar verilmediyse yedek kurulumunu açıp **Fotoğraf yedeklemeyi aç** ekranını okuyun. İlk kurulumun tek sistem istemi için **Devam et** düğmesine dokunun.
3. Geniş yedek kapsamı için tam arşiv erişimi seçin. Küçük sistem kapsamı için seçili/sınırlı erişim verin. Arşiv okunmasın istiyorsanız reddedin.
4. Reddedildiyse **Ayarları aç** seçeneğini **Fotoğraf erişimi kapalı** ekranında kullanın. iPhone’da **Ayarlar → dosya.dev → Fotoğraflar → Tam erişim**, Android’de **Ayarlar → Uygulamalar → dosya.dev → İzinler → Fotoğraflar ve videolar** yolunu izleyin.
5. **Yedek** sekmesine dönün. Sekme odaklandıkça izin denetlenir.
6. Uyarıda **Sınırlı fotoğraf erişimi** ve **Yalnızca seçili fotoğraflar yedekleniyor. Tam erişim izni vermek için Ayarlar’a dokunun.** varsa sistem kapsamını değiştirmek için dokunun.
7. **Yedekleme ayarları → Yedeklenecekler** bölümünü inceleyin. İzin adayları açar. Kuyruğu yine **Fotoğraflar**, **Videolar**, **Cihaz klasörleri**, **Başlangıç**, **Büyük dosyaları atla** belirler.

### Bildirim erişimini ayarlayın

1. **Ayarlar → Bildirimler** bölümünü açın.
2. **Gönderim** altında **Anlık bildirimler** seçeneğini açın. Fiziksel telefonda sistem hâlâ sorabiliyorsa izin istenir. Cihazın anlık bildirim belirteci etkin hesaba kaydedilir.
3. **Ayarlar’da dosya.dev için bildirimleri etkinleştirin.** bildirilirse sistem ayarlarında izin verin. Sistem yeniden sormayı yasakladıysa anahtarı değiştirmek yeni istem açamaz.
4. Zil ve gelen kutusu için **Uygulama** seçeneğini ayarlayın. E-posta/anlık bildirimin kendi anahtar ve olay kuralları vardır. **Uygulama** kapalıyken de sürebilirler.
5. **Bildirim konuları** altında beklediğiniz grupları açın. Üst grubu kapatmak alt anahtarlarını da kapatır.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="İzinleri sistemin yönettiği iPhone ve Android uygulamalarını tanıtan mobil platform kartları." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>İzin ifadesi platforma göre değişir. dosya.dev verilen, sınırlı veya reddedilmiş sonucu okur. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

**Yedek** yalnızca sistem kapsamındaki medyayı sayar. Sonra filtrelerle daraltır. Anlık bildirime izin varsa **Anlık bildirimler** açık kalır; fiziksel cihaz oturum hesabına kaydolur. İki izinden birini reddetmek mevcut bulut dosyalarını değiştirmez.

## Değişenler ve korunanlar

- Fotoğraf iznini kaldırmak yeni arşiv taramasını durdurur. Yüklenmiş kopyaları silmez.
- Sınırlı erişimde, **Fotoğraflar** ve cihaz klasörü ayarlarda açıkken bile fotoğraf eksik görünebilir.
- İlk oturum bildirim iznini bir kez sorabilir. Sonrakiler her açılışta sormadan kararı kullanır.
- Simülatörde bildirim kaydı desteklenmez; **Bildirimler gerçek cihaz gerektirir.** yazar. EAS proje kimliği yoksa **Bu derlemede anlık bildirim ayarlanmamış (EAS proje kimliği yok).** yazar.
- **Anlık bildirimler** seçeneğini kapatmak telefon belirtecini sunucu tesliminden kaldırır. Grupları kapatmaz.
- Kişiler izni Kişiler ekranından ayrı istenir. İlk fotoğraf kurulumu istemez.

## Sorun giderme

**Yedek hâlâ fotoğraf erişimi kapalı diyor.** Sistem Ayarlarında dosya.dev kaydını açıp değişikliğin kaydedildiğini doğrulayın. Sonra odak denetimi için **Yedek** sekmesinden ayrılıp dönün.

**Yalnızca bazı görseller sayılıyor.** Filtre değiştirmeden **Sınırlı fotoğraf erişimi** veya Android seçili fotoğraf modunu denetleyin. Sistemden gizli öğeler listelenemez.

**Bildirim açık ama uyarı gelmiyor.** Olay grubu, cihaz kaydı ve sistem iznini doğrulayın. Kayıt fiziksel cihaz ve internet ister. **Uygulama** yalnızca zil/gelen kutusunu etkiler; anlık bildirim teslimini değil.

**Sistem istemi artık yok.** Elle ayar yolunu kullanın. dosya.dev sistemin kullanılamaz işaretlediği izin isteğini döngüye sokmaz.

## İlgili rehberler

- [Mobil fotoğraf yedeklemeyi kurma](/files/mobile-photo-backup)
- [Sınırlı fotoğraf erişimini genişletme](/files/mobile-backup-limited-photo-access)
- [Bildirim tercihlerini seçme](/account/notification-preferences)
