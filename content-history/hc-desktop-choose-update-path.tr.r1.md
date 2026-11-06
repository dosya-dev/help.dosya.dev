---
{
  "articleId": "hc-desktop-choose-update-path",
  "locale": "tr",
  "revision": 1,
  "title": "Doğru masaüstü güncelleme yolunu seçin",
  "summary": "Kaynakları karıştırmadan kurulu dosya.dev masaüstü kanalını doğrudan indirme, Microsoft Store, Mac App Store, Snap veya Linux AppImage güncelleme yöntemiyle eşleştirin.",
  "category": "desktop",
  "articleSlug": "desktop-choose-update-path",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/main/distribution.ts, apps/desktop/src/main/updater.ts, apps/desktop/src/main/update-install.ts, apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/renderer/lib/store-surfaces.ts ve apps/desktop/src/main/menu-template.ts üzerinden yerel olarak doğrulandı. Profil → Hakkında doğrudan güncelleme denetimleri, ayrı dosya.dev hakkında mağaza işlemleri, Snap davranışı, kurucunun çıkış denetimi ve platforma özgü güncelleme yolları incelendi. Mağaza sayfaları, canlı güncelleme akışları ve üretim kurucuları açılmadı.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "masaüstü güncelleme yolu seçme",
    "masaüstü uygulama yaşam döngüsü ayrıntıları",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 7,
  "sourceHash": "0bdc90ef1551c5206957cf7f1d80f3ec3bed671a7dc3c0066b1a85d7378a30e2"
}
---
dosya.dev güncelleme yolunu kurulu dağıtıma göre seçer. Önce **dosya.dev hakkında** içindeki **Dağıtım kanalı** değerini okuyun. Doğrudan derlemeler dosya.dev güncelleyicisini, Microsoft Store ve Mac App Store derlemeleri kendi mağazalarını kullanır. Snap, kurulduğu Snap ortamından güncellenir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" alt="Dört panel: dosya.dev hakkında sürüm ve kanal, doğrudan indirilen derleme denetimi, Linux AppImage değiştirme ve gereken mağazayı açma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce kurulu kanalı okuyun. Sonra ona uygun doğrudan indirme, AppImage veya mağaza yönetimli güncelleme yolunu izleyin. <a class="workflow-map-full" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Başlamadan önce**

- **dosya.dev hakkında** bölümünü açıp **Dağıtım kanalı** değerini okuyun. **Doğrudan indirme**, **Microsoft Store**, **Mac App Store** veya **Snap Store** olabilir.
- Windows veya macOS doğrudan kurulumunun yeniden başlatmasından önce çalışmayı kaydedin. Masaüstü istemcisini incelemek veya güncellemek için çalışma alanı rolü ya da ücretli plan gerekmez.

## Adımlar

1. Uygulama menüsünden **dosya.dev hakkında** bölümünü açıp **Sürüm** ve **Dağıtım kanalı** değerlerini kaydedin. Çalışma alanını veya hesabı değil, paketlenmiş dağıtımı tanımlarlar.
2. **Doğrudan indirme** için **Profil → Hakkında** içinde **Güncellemeleri denetle** seçeneğini seçin. Denetim ve indirme bitene kadar bekleyin.
3. Windows veya macOS doğrudan derlemesinde düzenleyici çalışmasını kaydedin. **Kur ve yeniden başlat** seçeneğini seçip kaydedilmemiş çalışma onayını izleyin. Kurulum bitince uygulama kapanıp yeniden açılır.
4. Doğrudan Linux AppImage’da güncelleme hazır olunca **İndirilen dosyayı göster** seçeneğini seçin. Eski AppImage’ı elle değiştirin, çalıştırma iznini koruyup yenisini başlatın.
5. **Microsoft Store** veya **Mac App Store** için **dosya.dev hakkında** bölümünü açıp **Mağazayı aç: Microsoft Store** veya **Mağazayı aç: Mac App Store** seçeneğini seçin. Mağaza kendi derlemesini yönetir. Profil → Hakkında doğrudan güncelleme denetimlerini gizler.
6. **Snap Store** için Snap kurulum ortamında `snap refresh dosya` komutunu çalıştırın. Snap’te uygulama içi güncelleme işlemi yoktur.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Güncelleme sonrası beklenen hesap ve çalışma alanının yeniden açıldığını doğrulamak için masaüstü genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Kanala özel güncelleme bitince dosya.dev uygulamasını yeniden açıp kullanılabilir çalışma alanına döndüğünü doğrulayın. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

**dosya.dev hakkında** içindeki **Dağıtım kanalı** kurulu dağıtımı tanımlar. Windows ve macOS doğrudan derlemeleri güncellenmiş sürümde yeniden açılır. Linux yeni AppImage’ı çalıştırır. Her mağaza kendi güncelleme sonucunu bildirir.

Beklenen denetim yoksa **dosya.dev hakkında** ve **Profil → Hakkında** bölümlerini kontrol edin. Microsoft Store ve Mac App Store derlemelerinde dosya.dev hakkında mağaza düğmelerini gösterir. Profil doğrudan güncelleyiciyi gizler. Snap’te uygulama içi güncelleme işlemi yoktur.

## İlgili rehberler

- [Masaüstü uygulamasını kurup oturum açın](/desktop/install-and-sign-in)
- [Masaüstü güncellemelerini denetleyin](/desktop/desktop-check-updates)
