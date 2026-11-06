---
{
  "articleId": "hc-mobile-install",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev mobil uygulamasını yükleyin",
  "summary": "dosya.dev’i iOS 15.1+ veya Android 7.0+ cihazda resmi mağaza ya da desteklenen APK’dan yükleyin. O cihazda oturum açmadan derlemeyi doğrulayın.",
  "category": "account",
  "articleSlug": "mobile-install",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde src/pages/mobile.astro, src/lib/store-links.ts, apps/mobile/app.config.ts, apps/mobile/eas.json, apps/mobile/src/lib/appVersion.ts ve mağaza bağlantısı testleriyle kaynak incelendi. Fiziksel telefonda yükleme tekrarlanmadı. Canlı mağaza veya üretim indirme isteği yapılmadı.",
  "related": [
    "hc-choose-app",
    "hc-mobile-signin",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "dosya.dev mobil uygulama yükle",
    "iPhone bulut depolama uygulaması",
    "Android dosya yedekleme uygulaması",
    "dosya.dev APK indirme",
    "Google Play bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "ab579627befd8b36fdbebcde601d29384a0df1cca390db7aef952ebd89008d65"
}
---
dosya.dev mobil uygulaması **iOS 15.1 veya sonrası** ve **Android 7.0 veya sonrası** sürümlerini destekler. iPhone sürümü App Store’dan dağıtılır. Android, Google Play, Huawei AppGallery veya dosya.dev’in güncel doğrudan APK bağlantısından yüklenebilir.

Adla aramak yerine `https://dosya.dev/mobile/` düğmelerini kullanın. Güncel hedefler iPhone’u App Store kimliği `6796702157`, Android’i `dev.dosya` paketi, doğrudan derlemeyi ise API’nin sunduğu en son dosyayla tanımlar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-install-workflow-map-2026-10-14.webp" alt="Resmi mobil kaynağı seçme, uyumluluğu denetleme ve dosya.dev’i açma yükleme haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Güncel mobil sayfadan başlayın. Platform kanalını seçip yüklü derlemeyi Ayarlarda doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

### iPhone veya iPad

1. `https://dosya.dev/mobile/` adresini açıp **iPhone** kartını bulun.
2. iOS 15.1 veya sonrası olduğunu doğrulayıp **Download on the App Store** düğmesine dokunun.
3. App Store kimliği `6796702157` ve **Dosya: Cloud Backup & Storage** adını denetleyin.
4. Apple’ın normal onay akışıyla yükleyin.
5. dosya.dev’i açın. İlk ekran oturumsuz karşılama/doğrulama sunmalıdır. Yükleme tek başına fotoğraf arşivi izni istemez.

### Mağazadan Android

1. Aynı sayfada **Get it on Google Play** ile `dev.dosya` paketine gidin. Play’siz Huawei’de AppGallery rozeti `C119259287` listesine gider.
2. Android 7.0 veya sonrası olduğunu doğrulayıp mağazadan yükleyin.
3. Sonraki güncellemeleri aynı mağazanın vermesi için Google Play/AppGallery kurulumunu o kanalda tutun.

### Doğrudan APK ile Android

1. Mobil sayfada **Download .apk** seçeneğini seçin. SHA-256 gösteriliyorsa yüklemeden macOS/Linux’ta `shasum -a 256 <file>`, Windows’ta `certutil -hashfile <file> SHA256` ile karşılaştırın.
2. APK’yı tarayıcı bildiriminden veya **Files → Downloads** içinden açın.
3. Android bilinmeyen uygulamayı hangi kaynağın yükleyebileceğini sorarsa dosyayı açan Chrome veya Files gibi kaynağa izin verip dönün.
4. **Install** düğmesine dokunun. Sunulursa Play Protect taramasına izin verin.
5. dosya.dev’i açıp sonra **Ayarlar** içindeki **Sürüm** değerini denetleyin. Değer yüklü ikiliden okunur.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="iPhone/Android için ayrı kullanılabilirlik kartlarıyla dosya.dev mobil indirme sayfası." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Mobil sayfa App Store yolunu Android mağaza ve doğrudan indirmeden ayırır. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Uygulama **dosya.dev** olarak açılır. **Ayarlar** altında derleme numarası görünür ve mobil oturum açma deneyimi sunulur. Kimliğinizi doğrulayıp işlem yapana kadar bulut dosyası, üyelik veya çalışma alanı içeriği değişmez.

## Android kanal kuralları

- Google Play ve doğrudan APK farklı anahtarla imzalanır. Android birini diğerinin üstüne yüklemez. **App not installed** veya `INSTALL_FAILED_UPDATE_INCOMPATIBLE` gösterebilir.
- Play/doğrudan kanal değişiminde önce mevcut kopya kaldırılmalıdır. Yerel belirteç, önbellek, kuyruktaki işler ve yedek ayarı silinir. Hesaptaki bulut dosyaları kalır.
- Doğrudan APK’yı Google Play güncellemez. Uygulama birkaç saatte bir yenisini denetler. Varsa **Ayarlar** içinde gösterir.
- Kurulumdan sonra kaynağın yükleme iznini kaldırmak dosya.dev’i kaldırmaz. Android yalnızca kaynak başka APK kurmak istediğinde yeniden sorar.
- Bu projede doğrudan iOS paketi yoktur. Apple’da App Store kullanın.

## Sorun giderme

**Mağaza cihazı desteklemiyor.** Yayımlanan gereksinimleri doğrulayın: iOS 15.1+ ve Android 7.0+.

**Android “App not installed” diyor.** Play/doğrudan karışıyorsa bulut yüklemelerini bitirin. Mevcut uygulamayı kaldırıp seçili kanaldan yükleyin. Oturum açıp yedeklemeyi yeniden ayarlamanız gerekir.

**APK sağlama toplamına uymuyor.** Silip resmi mobil sayfadan yenisini indirin. SHA-256 sonucu farklı dosyayı kurmayın.

**Ayarlarda sürüm yok.** Yüklü sürüm derlemesini yeniden açın. Uygulama tahmini ayar değeri yerine gerçek paket sürümünü okur.

## İlgili rehberler

- [Doğru dosya.dev uygulamasını seçme](/account/choose-app)
- [Mobilde dosya.dev oturumu açma](/account/mobile-sign-in)
- [Mobil izinleri yönetme](/account/mobile-permissions)
