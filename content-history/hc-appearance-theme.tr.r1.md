---
{
  "articleId": "hc-appearance-theme",
  "locale": "tr",
  "revision": 1,
  "title": "Açık veya koyu görünümü seçin",
  "summary": "Açık, Koyu veya Sistem moduna geçin. Sekiz renk temasından seçin, hesap senkronizasyonunu doğrulayın ve bu cihazda görünüm kaydedilemiyorsa sorunu giderin.",
  "category": "account",
  "articleSlug": "appearance",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/profile/appearance.tsx, apps/web/src/components/layout/profile-menu.tsx, apps/web/src/lib/theme.ts, apps/web/src/lib/themes.ts, apps/web/src/lib/boot.ts, apps/api/src/lib/appearance.ts ve apps/api/src/pages/api/me/appearance.ts üzerinden kaynak kod incelendi. Üretim profili güncellenmedi. İnceleme kalıcı hesap teması uygulamadı.",
  "related": [
    "hc-profile-settings",
    "hc-navigate-web-app"
  ],
  "keywords": [
    "açık tema",
    "koyu tema",
    "görünüm",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "02e9a1696c0575d9234a1a7d2e0e16301655c9377a75f127423468c4b909469a"
}
---
Görünüm iki parçalı hesap tercihidir: renk paleti için **Tema**, açık/koyu görünüm için **Mod**. Mod **Açık**, **Koyu** veya **Sistem** olabilir. Sistem, cihazın açık/koyu ayarını izler. Seçim dosya.dev arayüzünü değiştirir. Dosya içeriğini, paylaşım bağlantısı stilini veya alıcının kendi görünümünü asla değiştirmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/appearance-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/appearance-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/appearance-workflow-map-2026-10-14.webp" alt="Modu, renk temasını, anında önizlemeyi, hesaba kaydetmeyi ve yeniden yükleyerek doğrulamayı kapsayan görünüm akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Modu ve paleti ayrı seçin. Sonra yeniden yükleyerek hesaba kaydedilen seçimi yerel önizlemeden ayırın. <a class="workflow-map-full" href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/appearance-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Kullanılabilir tercihler

Tam **Görünüm** sayfasında sekiz tema bulunur: **Varsayılan**, **Tek renk**, **Claude**, **Kehribar**, **Okyanus**, **Sakız**, **Vercel** ve **Yeni brütalizm**. Her tema üç modla da çalışır. Yeni veya geçersiz tercihte **Varsayılan** teması ve **Sistem** modu kullanılır.

Profil fotoğrafı menüsünde yalnız **Açık mod** ve **Koyu mod** radyo kontrollerini içeren kısa **Görünüm** satırı bulunur. Bu kontroller menüyü açık tutar ve seçili renk temasını korur. **Sistem** veya farklı palet için bağlantılı Görünüm sayfasını açın.

## Adımlar

1. Hesap menüsünü açıp **Görünüm** seçin veya doğrudan `/profile/appearance` yoluna gidin.
2. **Mod** altında **Açık**, **Koyu** veya **Sistem** seçin.
3. **Tema** altında etiketli sekiz renk örneğinden birini seçin.
4. Gezinmeyi, Dosyalar bölümünü, bir ayar formunu, odak göstergelerini, durum renklerini ve kullandığınız kod veya belge önizlemelerini inceleyin.
5. Sayfayı yeniden yükleyin. Uygulanan mod ve tema hesap profilinden geri gelmelidir.
6. Desteklenen başka tarayıcı veya cihazda oturum açın. Hesap tercihinin orada da uygulandığını doğrulayın.

Sayfa her değişikliği hemen önizler, yerel depolamaya yazar ve tema-mod çiftinin tamamını hesap API hizmetine gönderir. Plan veya çalışma alanı izni gerekmez. Her seçim geri alınabilir. Saklanan dosyaları değiştirmez.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Kaydedilen dosya.dev görünüm tercihinin kime uygulanacağını doğrulamak için kullanılan Profil hesap paneli." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Başka oturum hesap profilini yüklediğinde kaydedilen palet ve mod bu hesap kimliğini izler. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Kaydetme, hareket ve düzeltme

Tam Görünüm sayfasında kayıt reddedilirse önceki mod ve palet geri yüklenir. **Kaydedilemedi.** ardından sunucu hatası veya “Temanız kaydedilemedi.” gösterilir. Yeniden bağlanın, tek seçim yapın ve başka cihazı denemeden önce sayfayı yeniden yükleyin.

Profil fotoğrafı menüsündeki açık/koyu kontrolü hemen yerel olarak uygulanır. Hesaba kayıt arka planda başlar. Bu kısayol kayıt sonucunu göstermediği için kalıcı olduğunu doğrulayan belirleyici adım yeniden yüklemektir.

Desteklenen tarayıcılar, kişinin başlattığı tema değişimini kısa görsel geçişle gösterir. Cihaz **prefers-reduced-motion: reduce** bildiriyorsa veya tarayıcıda View Transitions API yoksa dosya.dev bu geçişi atlar. Sistem modu uygulama açıkken işletim sisteminin renk düzeni değişimlerini izler.

Bir palet kontrolü okumayı zorlaştırıyorsa **Varsayılan** temasına ve ortama en uygun okunabilir moda geçin. Görünüm değişiklikleri izinleri, depolamayı, yüklemeleri, bağlantıları veya bildirim iletimini değiştirmez.

## Beklenen sonuç

Seçilen palet ve mod hemen uygulanır. Başarılı kayıttan sonra yeniden yüklemede korunur. Aynı hesapla desteklenen başka bir oturum başlatıldığında da uygulanır. Sistem modu cihazın düzeniyle değişir. Açıkça seçilen Açık veya Koyu sabit kalır.

## İlgili kılavuzlar

- [Profil ayarlarını güncelleyin](/account/profile-settings)
- [Web uygulamasında gezinin](/account/navigate-web-app)