---
{
  "articleId": "hc-desktop-find-installed-version",
  "locale": "tr",
  "revision": 1,
  "title": "Yüklü dosya.dev masaüstü sürümünü bulun",
  "summary": "Tam dosya.dev masaüstü sürümünü, dağıtım kanalını, sistem mimarisini, motor sürümlerini, açık hesabı ve mevcut senkronizasyon özetini bulun.",
  "category": "desktop",
  "articleSlug": "desktop-find-installed-version",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/about-window.ts ve apps/desktop/src/main/menu-template.ts yerel kaynaklarında doğrulandı. Yayımlanan masaüstü paketleri üretimde başlatılmadı.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "yüklü masaüstü sürümünü bulma",
    "masaüstü uygulama yaşam döngüsü ayrıntıları",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c0c19c101223a82fa57786f36a1b582ea2c0dfd51eee5292fa0ee8f7ceb30f6"
}
---
Çalışan istemci için uygulama içindeki esas bilgi kaynağı **dosya.dev hakkında** bölümüdür. Uygulama sürümünü dağıtım kanalından ayırır ve destek için kopyalanabilir bilgi sunar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" alt="Dört panel: dosya.dev hakkında açma, çalışan sürümü okuma, dağıtım kanalını bulma ve ayrıntıları kopyalamanın onayını görme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Çalışan uygulamayı ve güncellemeyi yöneten kaynağı belirlemek için dosya.dev hakkında bölümünü kullanın. Ardından destek bilgilerini özel olarak kopyalayın. <a class="workflow-map-full" href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Başlamadan önce**

- Sürümünü öğrenmek istediğiniz çalışan masaüstü istemcisini açın. Kurulum dosyası adına veya eski indirmeye güvenmeyin.
- Bu sorgu yereldir. Çalışma alanı rolü, güncelleme denetimi veya üretimde değişiklik gerektirmez.

## Adımlar

1. Uygulama menüsünden **dosya.dev hakkında** seçeneğini seçin. Ayrı panel 400 × 540 pikseldir. Ana pencere varsa onun üzerinde açılır.
2. İlk satırı, `Version _version_`, okuyun. Tamamlanan güncellemeden sonra da dâhil olmak üzere o anda çalışan yürütülebilir dosyayı tanımlar.
3. **Dağıtım kanalı** satırını okuyun: **Doğrudan indirme**, **Mac App Store**, **Microsoft Store** veya **Snap Store**. Bu satır isteğe bağlı sürüm etiketi değil, yüklenen Hakkında verisinin parçasıdır.
4. Platform ve CPU mimarisini gösteren **Sistem** ile Electron ve Chromium sürümlerini gösteren **Uygulama motoru** değerlerini kaydedin. Desteğe işletim sistemi çekirdek sürümü gerekirse Sorunu bildir tanılama bilgilerini kullanın.
5. Sürümü gözlenen oturumla ilişkilendirmek için **Oturum açan hesap** ve **Senkronizasyon** satırlarını kontrol edin. Senkronizasyonda **Klasör yok**, **Duraklatıldı**, hata, etkin senkronizasyon, senkronize olmayan dosyalar veya **Tümü senkronize edildi** görülebilir.
6. **Ayrıntıları kopyala** seçeneğini seçin. **Kopyalandı** onayının 1,5 saniye göründüğünü doğrulayın. Bilgiyi özel nota veya destek bildirimine yapıştırıp gereksiz hesap ayrıntılarını çıkarın.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Çalışan istemciyi tanımlamak için Hakkında panelinin arkasındaki dosya.dev masaüstü genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Kaydedilen sürümün kullanılan yürütülebilir dosyaya ait olması için Hakkında bölümünü çalışan istemciden açın. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Kopyalanan kayıt, çalışan dosya.dev sürümünü, kanalı, sistem mimarisini, motorları, hesabı ve senkronizasyon özetini tanımlar. İsteğe bağlı **Finder konumu** satırı macOS uygulama konumunu da gösterebilir.

Hakkında yüklenmezse görünen bilgileri kaydedip tanılama için **Yardım → Sorunu bildir** seçeneğini kullanın. Çalışan yürütülebilir dosyanın sürümü yerine indirilmiş kurulum dosyasının sürümünü vermeyin.

## İlgili rehberler

- [Masaüstü uygulamasını kurup oturum açın](/desktop/install-and-sign-in)
- [Masaüstü güncellemelerini denetleyin](/desktop/desktop-check-updates)
