---
{
  "articleId": "hc-desktop-launch-login",
  "locale": "tr",
  "revision": 1,
  "title": "Sistem oturumu açılınca dosya.dev otomatik başlasın",
  "summary": "Sistem oturumu açılınca dosya.dev uygulamasını başlatın. macOS veya Windows’ta gizli başlangıcı doğrulayın, uygulamayı elle açmadan senkronizasyon çiftleri hazır olsun.",
  "category": "desktop",
  "articleSlug": "desktop-launch-login",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde ayar etiketi ve oturum açılış kaydı `apps/desktop/src/renderer/pages/SyncPage.tsx`, `main/ipc.ts` ve `main/window-show.ts` üzerinden incelendi. Üretimde başlangıç denenmedi.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "masaüstü oturum açıldığında başlatma",
    "masaüstü uygulama yaşam döngüsü",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "c57b16ce234b0f25f132364e4d4ecd3a1653c7035cc7d4bdbf2a9f018e560bb2"
}
---
Bu bilgisayarda sistem hesabının oturumu açılınca dosya.dev otomatik başlamalıysa **Oturum açıldığında başlat** ayarını açın. macOS ve Windows’ta başlangıç bilerek gizlidir. Böylece ana pencere diğer uygulamaların önüne gelmeden senkronizasyon başlayabilir.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" alt="Oturum açıldığında başlat ayarını açma ve tekrar sistem oturumu açınca gizli başlangıcı doğrulama için dosya.dev masaüstü akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>dosya.dev ayarlarında sistemin oturum açılış kaydını etkinleştirin. Bir oturum açma testi yapıp Senkronizasyon genel bakışını inceleyin. <a class="workflow-map-full" href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Başlamadan önce

- dosya.dev masaüstü uygulamasında oturum açıp mevcut senkronizasyon çiftlerinin bu bilgisayarda çalışması gerekenler olduğunu doğrulayın.
- Başlangıç kaydının gerektiği sistem hesabını kullanın. Ayar çalışma alanına değil, bilgisayardaki sistem hesabına aittir.
- Mac App Store derlemesinde macOS 13 veya üstü gerekir. Doğrudan indirilen macOS ve Apple dışı mağaza derlemeleri normal başlangıç yardımcısını kullanır.
- Denemek için sistemden çıkmadan önce çalışmayı kaydedin. Dosyalar değişiyorsa önce senkronizasyonu duraklatın.

## Adımlar

1. Masaüstü kenar çubuğunda **Senkronizasyon** bölümünü açıp **Ayarlar** seçeneğini seçin. **Masaüstü uygulaması** bölümüne kaydırın.
2. **Oturum açıldığında başlat** ayarını açın. Açıklama **Bilgisayarda oturum açtığınızda dosya.dev otomatik başlatılır.** şeklindedir. Anahtar hemen uygulanır. Ayrı **Ayarları kaydet** düğmesi eşzamanlılık gibi senkronizasyon değerlerini yönetir. Başlangıç kaydı için basmanız gerekmez.
3. Ayarlardan çıkıp yeniden açın. Anahtarın açık kaldığını doğrulayın. Uygulama durumu sistemden okur, kapalı görünmesi kaydın uygulanmadığını belirtir.
4. Mevcut sistem oturumundan çıkış yapıp yeniden oturum açın. macOS ve Windows’ta ana pencerenin açılmasını beklemeyin. Başlangıç kaydı gizli açılır.
5. Tepsi veya menü çubuğu simgesinden dosya.dev uygulamasını açın. **Senkronizasyon → Genel bakış** içinde her çiftin beklenen durumunu doğrulayın. **Senkronize edildi**, **Senkronize ediliyor**, **Duraklatıldı**, **Çevrimdışı**, **Bekliyor**, **İşlem gerekiyor** ve **İzin gerekiyor** ayrı sonuçlardır. Otomatik başlangıç duraklatmayı veya hatayı aşmaz.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Başlangıç sonrası senkronizasyon genel bakışına ve çiftlerin durumuna ulaşmak için dosya.dev masaüstü çalışma alanı." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Sistemde oturum açınca gizli arka plan uygulamasını açın. Otomatik senkronizasyona güvenmeden önce çalışma alanını doğrulayın. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Sistem oturumu açılınca dosya.dev bir kez başlar. macOS veya Windows’ta açılana kadar tepside ya da menü çubuğunda kalır. Etkin çiftler modlarına, izinlere, pil tercihine, ağa ve kayıtlı duraklatmaya bağlı olarak senkronizasyon motorunda kullanılabilir olur. Başlangıcı açmak yeni çift oluşturmaz, tek başına dosya taşımaz.

Sonradan **Oturum açıldığında başlat** ayarını kapatmak yalnızca gelecekteki sistem oturumlarını etkiler. Mevcut süreci sonlandırmaz, kayıtlı çifti kapatmaz, dosya.dev oturumunu geçersiz kılmaz, yerel veya bulut içeriğini kaldırmaz.

## Sorun giderme

**Oturum açıldığında başlat yok.** Mac App Store derlemesi macOS 12’de gereken hizmeti kaydedemez, anahtarı gizler. Bilgisayarı macOS 13 veya üstüne yükseltin ya da sistem oturumu açılınca dosya.dev uygulamasını elle açın.

**Anahtar açık kalmıyor.** Sistem, başlangıç kaydını etkin bildirmedi. Sistemin oturum açılış öğesi veya başlangıç uygulaması ayarlarını ve cihaz ilkesini kontrol edip uygulamada yeniden deneyin.

**Başlangıçtan sonra senkronizasyon duraklatılmış kaldı.** Elle genel duraklatma korunur. **Tümünü sürdür** seçeneğini kullanın. 30 dakika, 1 saat, 4 saat veya 8 saatlik süreli duraklatma kayıtlı zamanda biter. Başlangıç bunu iptal etmez.

**Oturum açınca uygulama öne geliyor.** Desteklenen macOS ve Windows yollarında başlangıç gizli sinyali taşır. dosya.dev uygulamasının başka kısayol veya başlatıcıdan değil, kayıtlı başlangıç öğesinden açıldığını doğrulayın.

## İlgili rehberler

- [Masaüstü uygulamasını kurun](/desktop/install-and-sign-in)
- [Masaüstü senkronizasyonunu inceleyin](/desktop/sync-issues)
