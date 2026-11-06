---
{
  "articleId": "hc-mobile-install-verified-app",
  "locale": "tr",
  "revision": 1,
  "title": "Doğrulanmış dosya.dev mobil uygulamasını yükleyin",
  "summary": "dosya.dev’i güncel iOS, Google Play, AppGallery veya doğrudan APK kaynağından yükleyin. Paket kimliğini doğrulayın, imza çakışmalarından kaçının.",
  "category": "account",
  "articleSlug": "mobile-install-verified-app",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde src/pages/mobile.astro, src/lib/store-links.ts, apps/mobile/app.config.ts, apps/mobile/eas.json, apps/mobile/src/update/sideloadUpdate.ts ve mağaza bağlantısı/güncelleme testleriyle yerel kaynakta incelendi. Mağaza, APK veya üretim uç noktası açılmadı.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobil doğrulanmış uygulamayı yükle",
    "mobil kurulum ve izin ayrıntıları",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "8bb56e3fcd1b45e4dc171aa60880edcaa25609d680ea498b9941622516e4fa4d"
}
---
Benzer adlı veya yeniden paketlenmiş uygulamalardan kaçınmak için güncel tutulan dosya.dev mobil sayfasını kullanın. Mağaza görselleri veya sürüm numaraları değişse de resmi kimlikler sabittir.

<figure class="help-screenshot"><a href="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp" alt="dosya.dev’in güncel mağaza kimliklerini veya sağlama toplamlı Android APK’sını kullanan doğrulanmış mobil yükleme yolu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Yüklemeden önce platform kimliğini eşleştirin. Android’de tek imzalama kanalı kullanın. <a href="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Yükleyeceğiniz cihazdan `https://dosya.dev/mobile/` adresini açın.
2. iPhone/iPad için App Store düğmesinden liste kimliği **6796702157**, iOS paket kimliği `dev.dosya.app` ve **Dosya: Cloud Backup & Storage** adını doğrulayın. En az **iOS 15.1** desteklenir.
3. Google Play’de Android paketi `dev.dosya` olmalıdır. Huawei’de güncel AppGallery bağlantısı `C119259287` listesine gider. Android **7.0** ve sonrası desteklenir.
4. Doğrudan derleme için **Download .apk** seçeneğini seçin. Gösterilen SHA-256’yı macOS/Linux’ta `shasum -a 256 <file>`, Windows’ta `certutil -hashfile <file> SHA256` ile karşılaştırın.
5. Dosyayı açın. Android sorarsa Chrome/Files kaynağına yükleme izni verip dönün ve **Install** seçeneğini seçin. Play Protect tarayabilir.
6. dosya.dev’de oturum açıp **Ayarlar** bölümünü açın. Alttaki **Sürüm** yüklü ikiliden gelir.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Güncel iPhone ve Android yükleme seçeneklerini gösteren dosya.dev mobil sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Resmi sayfa, mağaza derlemelerini doğrudan imzalı Android APK’dan ayırır. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Google Play ve doğrudan APK farklı imza sertifikaları taşır. Android birini diğerinin üstüne yüklemez; **App not installed** veya `INSTALL_FAILED_UPDATE_INCOMPATIBLE` gösterebilir. Kanal değiştirmek önce kaldırmayı gerektirir. Yerel belirteç, önbellek, kuyruktaki işler ve yedek ayarı silinir. Bulut dosyaları hesapta kalır.

Doğrudan APK, daha yeni Android `versionCode` için dosya.dev API’sini **8 saniye** istek süresiyle denetler. Kesin sonuç **altı saat** saklanır. Yenisi varsa Ayarlarda **X sürümü kullanıma sunuldu.** görünür ve indirme sayfası açılır. Uygulama APK’yı indirmez veya sessizce kurmaz. Mağaza derlemeleri bu denetimi yapmaz.

## Beklenen sonuç

Yüklü uygulama dosya.dev olarak açılır, oturumsuz karşılama/doğrulama akışı sunar. Ayarlarda çalışma zamanı sürümünü bildirir. Yükleme tek başına oturum açmaz, fotoğraf izni istemez veya bulut depolamayı değiştirmez.

## Sorun giderme

**Sağlama toplamı farklı.** APK’yı silip güncel sayfadan yeniden indirin. SHA-256 değeri eşleşmeyen dosyayı kurmayın.

**Mağaza cihazı desteklemiyor.** En az iOS 15.1+ veya Android 7.0+ gereklidir. Bu depoda desteklenen doğrudan iPhone paketi yoktur.

**Android mevcut uygulamanın yerine yüklemiyor.** Tek kanal kullanın. Yüklemeleri bitirip farklı imzalı kopyayı kaldırın. Play veya doğrudan sayfadan yükleyip cihazı yeniden ayarlayın.

## İlgili rehberler

- [Tam mobil yükleme rehberini izleme](/account/mobile-install)
- [Doğrulanmış yüklemeden sonra izinleri ayarlama](/account/mobile-permissions)
