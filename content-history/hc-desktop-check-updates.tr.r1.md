---
{
  "articleId": "hc-desktop-check-updates",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü uygulaması güncellemelerini denetleyin",
  "summary": "Doğrudan indirilen masaüstü derlemesinde güncellemeleri denetleyin, indirme durumlarını izleyin. Windows, macOS ve Linux’ta işinizi kaybetmeden güvenle kurun.",
  "category": "desktop",
  "articleSlug": "desktop-check-updates",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/updater.ts, apps/desktop/src/main/update-install.ts ve apps/desktop/src/main/update-install.test.ts üzerinden yerel olarak doğrulandı. Mevcut denetimler ve durum etiketleri, kaydedilmemiş düzenleyici çalışması için çıkış denetimi, Linux’ta indirilen AppImage’ı gösterme, başlangıç/dört saatlik kontroller ve çökme döngüsü koruması incelendi. Üretim güncelleme akışları ve kurucuları çalıştırılmadı. Üretimde işlem yapılmadı.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "masaüstü güncellemelerini denetleme",
    "masaüstü uygulama yaşam döngüsü",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 8,
  "sourceHash": "bca5e253f1b46da2512843e88eb7b1432ea507c076f5ac2472d9520e3b9b77ab"
}
---
Doğrudan indirilen dosya.dev derlemesi güncelleme akışını otomatik ve istek üzerine denetler. Elle denetimi **Profil → Hakkında** içinde başlatın. Mağaza derlemeleri doğrudan güncelleme denetimlerini gizler, kendi mağazalarından güncellenir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" alt="Güncellemeleri denetle, indirme, yeniden başlatma ve sürüm doğrulamasıyla doğrudan indirilen masaüstü güncelleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Güncel güncelleme durumunu izleyin. Yalnızca etkin aktarımlar güvenli noktaya geldikten sonra kurun. <a class="workflow-map-full" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- **Profil → Hakkında** bölümünü açın. Güncelleme denetiminden önce uygulama adını ve mevcut **Sürüm {version}** değerini doğrulayın.
- Düzenleyicideki çalışmayı kaydedin. Yeniden başlatmadan önce yüklemelerin, indirmelerin ve senkronizasyon değişikliklerinin güvenli duruma gelmesini bekleyin. Güncelleme, oturum açılan tüm planlarda kullanılabilir, çalışma alanı rolü gerektirmez.
- Bu yöntem Windows, macOS ve Linux’ta doğrudan indirilen derlemeler içindir. Mağaza derlemeleri uygulama içi güncelleme denetimlerini gizler. Microsoft Store, Mac App Store veya Snap için kanal rehberini okuyun.
- **api.dosya.dev** ağ erişimini koruyun. Paketlenmiş uygulama her başlangıçtan 5 saniye sonra akışı denetler. Çökme döngüsü koruması dışında, çalışırken 4 saatte bir de denetler.

## Adımlar

1. **Profil → Hakkında** içinde **Güncellemeleri denetle** seçeneğini seçin. Durum **Kontrol ediliyor…** olur.
2. Güncelleme varsa **İndiriliyor (%{percent})** görünür. İndirme tamamlanana kadar bekleyin.
3. Windows veya macOS’ta düzenleyicideki çalışmayı kaydettiğinizi doğrulayın. **Kur ve yeniden başlat** seçeneğini seçip kaydedilmemiş çalışma onayını izleyin. Kurulum başlayınca **Sürüm kuruluyor: {version}. dosya.dev birazdan yeniden açılacak.** görünür. Uygulama kapanır, kurulur ve yeniden açılır.
4. Linux AppImage’da **İndirilen dosyayı göster** seçeneğini seçin. Durum, indirilen sürümün elle kurulması gerektiğini açıklar. Etkin AppImage’ı değiştirin, çalıştırma iznini koruyup yeni dosyayı başlatın.
5. Yeniden açılınca **Profil → Hakkında** bölümünde **Sürüm {version}** değerinin istediğiniz sürüm olduğunu doğrulayın. Senkronizasyon çiftlerinin beklenen duruma döndüğünü kontrol edin.
6. **En yeni sürümü kullanıyorsunuz** yazıyorsa yeniden başlatmak gerekmez. **Güncelleme yapılamadı: {message}** varsa yeniden denemeden önce mesajı not edin.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Kurulan sürümü ve devam eden senkronizasyon bağlamını doğrulamak için yeniden açılan dosya.dev masaüstü çalışma alanı." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Kurulumdan sonra aynı çalışma alanını açıp hem uygulama sürümünü hem senkronizasyonun sağlığını doğrulayın. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Durumlar, zamanlama ve korumalar

**Profil → Hakkında** içinde güncelleme denetiminde **Güncellemeleri denetle**, **Kontrol ediliyor…**, **İndiriliyor (%{percent})** veya **Kur ve yeniden başlat** görünebilir. Durum alanında **Kuruluma hazır sürüm: {version}**, **En yeni sürümü kullanıyorsunuz** veya **Güncelleme yapılamadı: {message}** bildirilir. Linux’ta **İndirilen dosyayı göster** görünür ve elle kurulum açıklanır. Bu sayfada sürüm geçmişi listesi yoktur.

Windows veya macOS’ta yeniden başlamadan önce uygulama kaydedilmemiş düzenleyici çalışmasını kontrol eder. İstemde **Düzenlemeye devam et** veya **Yine de çık** sunulur. **Düzenlemeye devam et** seçeneğini seçip yeniden denemeden önce çalışmanızı kaydedin. Bir pencere kurulumu hâlâ engelliyorsa 15 saniyelik güvenlik zamanlayıcısı zorla kapatabilir. Linux, yeniden başlatan bu kurulum yerine elle değiştirme için indirilen AppImage’ı gösterir.

Çökme döngüsü koruması yakın zamandaki başlatmaları inceler. Önceki üç başlatma kaydı hâlâ 30 saniyelik aralıktaysa sonraki başlangıç otomatik indirme ve kurulumu kapatır, yalnızca tekrarlanan dört saatlik denetimi bastırır. Başlangıçtan beş saniye sonraki tek denetim yine çalışır. 60 saniyelik kararlı çalışma bu kaydı temizler. Hatalı sürümü tekrar tekrar açmak yerine elle incelemek daha güvenlidir.

## Sorun giderme

- **Güncelleme yapılamadı: {message}** güncelleyicinin hata metnini içerir. Akışa ağ erişimini doğrulayıp mesajı kaydedin. Bir kez yeniden deneyin.
- **Kur ve yeniden başlat** görünmüyorsa hazır durumunu bekleyin. Mağaza derlemeleri doğrudan güncelleme denetimlerini gizler.
- Linux’ta **İndirilen dosyayı göster** seçeneğini seçip etkin AppImage’ı değiştirin. Çalıştırma iznini koruyun. Öncekini silmeden yeni dosyayı başlatın.
- Sürüm bilgisi için **Sürüm notları** bağlantısıyla dosya.dev/changelog açın.

## Beklenen sonuç

Doğrudan derleme ya **En yeni sürümü kullanıyorsunuz** mesajını bildirir ya da kurulu platformun güncellemesini indirir. Windows ve macOS yeni sürümü kurup yeniden açılır. Linux elle değiştirme için AppImage’ı gösterir. Son sürüm kontrolünü **Profil → Hakkında** içinde yapın.

## İlgili rehberler

- [Masaüstü uygulamasını kurun](/desktop/install-and-sign-in)
- [Masaüstü senkronizasyonunu inceleyin](/desktop/sync-issues)
