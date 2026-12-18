---
{
  "articleId": "hc-mobile-files-app-iphone",
  "locale": "tr",
  "revision": 1,
  "title": "iPhone Dosyalar uygulamasında dosya.dev’i kullanın",
  "summary": "Dosyalar uygulamasında Konumlar altında dosya.dev’i bulun, çalışma alanı dosyalarını orada açıp kaydedin ve Uygulama kilidi açıkken nelerin değiştiğini görün.",
  "category": "files",
  "articleSlug": "mobile-files-app-iphone",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/mobile/targets/files-provider/{FileProviderExtension,Enumerators,Item,ProviderErrors,expo-target.config}.swift/js, apps/mobile/targets/_core/{APIClient,AppLock}.swift, apps/mobile/modules/dosya-files-provider/ios/{DosyaFilesProviderModule,AppLockState}.swift, apps/mobile/src/filesProvider/{link,appLock}.ts, apps/mobile/app/_layout.tsx, apps/mobile/src/auth/authStore.ts ve apps/mobile/app.config.ts kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Fiziksel bir iPhone’da sınanmadı: iOS Dosyalar menülerindeki adlar (Göz At, Düzenle, İndirileni Sil) dosya.dev kodundan değil iOS’tan gelir. Diğer cihazlardaki değişikliklerin ne kadar hızlı görüneceği, iOS’un güncellemeleri ne zaman istediğine bağlıdır.",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-mobile-offline-files",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "dosya.dev iPhone Dosyalar uygulaması",
    "Dosyalar uygulamasında dosya.dev konumu",
    "dosya.dev dosyalarını başka uygulamalarda açma",
    "iPhone’dan dosya.dev’e kaydetme",
    "File Provider dosya.dev",
    "dosya.dev Dosyalar’da görünmüyor",
    "dosya.dev is locked Dosyalar uygulaması"
  ],
  "sourceRevision": 1,
  "sourceHash": "dd1fc29016c37afb267e1b0274a835885fb26d9ad7e599f96c73b7e6692b5476"
}
---
iOS 16 veya sonrası yüklü bir iPhone’da dosya.dev uygulaması, Apple’ın Dosyalar uygulamasına **dosya.dev** adlı bir konum ekler. Bu konum sayesinde diğer uygulamalar çalışma alanı dosyalarınızı açabilir. Siz de dosya.dev’i önce açmadan dosyaları kaydedebilir, yeniden adlandırabilir, taşıyabilir ve silebilirsiniz. dosya.dev’de açmanız gereken bir ayar yoktur: oturum açmak konumu ekler, oturumu kapatmak kaldırır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" alt="Dört panel: dosya.dev’de oturum açma, Dosyalar’da Konumlar altında dosya.dev’i bulma, bir çalışma alanını açma ve kaydedilen dosyayı dosya.dev uygulamasında kontrol etme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dosyalar uygulaması, Vault dışında dosya.dev uygulamasında gördüğünüz çalışma alanlarının aynısını okur ve onlara yazar. <a class="workflow-map-full" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Neler görürsünüz

**dosya.dev** içinde, üyesi olduğunuz her çalışma alanı en üst düzeyde bir klasördür. Vault çalışma alanları hiç görünmez, çünkü dosyaları cihazınızda şifrelenir ve Dosyalar uygulaması onları açamaz. İki çalışma alanı aynı adı taşıyorsa Dosyalar’ın onları ayırt edebilmesi için birine parantez içinde kısa bir etiket eklenir.

- Klasör kilidi altındaki klasörler dışarıda bırakılır. Kendi kilidi olan bir dosya listelenir, ancak açmaya çalıştığınızda kilitli olduğu söylenir ve dosya.dev uygulamasını kullanmanız istenir.
- Çalışma alanlarının kendisi Dosyalar’dan yeniden adlandırılamaz, taşınamaz veya silinemez. Yanlarına öğe de ekleyemezsiniz. Önce bir çalışma alanı seçin.

## Neler yapabilirsiniz

- **Açma:** bir dosyaya dokunduğunuzda indirilir. iOS, siz indirileni silene veya oturumu kapatana kadar bu kopyayı telefonda tutar.
- **Kaydetme ve düzenleme:** bir çalışma alanı klasörüne kaydettiğiniz dosyalar dosya.dev’e yüklenir. Başka bir uygulamada yapılan düzenlemeler yeni bir sürüm olarak yüklenir. Siz dosyayı açtıktan sonra başka biri onu değiştirdiyse düzenlemeniz, onun çalışmasının yerine geçmek yerine yanına “ad (conflicted copy)” olarak kaydedilir.
- **Ad çakışmaları:** adı kullanılan yeni bir dosya örneğin “Report 2.pdf” olarak kaydedilir.
- **Taşıma:** taşımalar tek bir çalışma alanı içinde çalışır. Çalışma alanları arasında taşıma reddedilir. Bunun yerine öğeyi kopyalayın.
- **Silme:** Dosyalar’da silmek, öğeyi dosya.dev’de Silindi bölümüne taşır. Oradan geri yükleyebilirsiniz.
- Klasör adları / veya \\ içeremez. Uygulama paketleri ve diğer adlar (alias) reddedilir. Önce onları .zip olarak sıkıştırın.

## Adımlar

1. iPhone’unuzda dosya.dev uygulamasında oturum açın ve konumu kurabilmesi için uygulamayı bir süre açık tutun.
2. Dosyalar uygulamasını açıp **Göz At** öğesine dokunun. Konumlar altında **dosya.dev** girişini arayın.
3. Görünmüyorsa Göz At ekranının üstündeki daha fazla düğmesine dokunun, **Düzenle** seçin, **dosya.dev** girişini açın ve **Bitti** öğesine dokunun.
4. **dosya.dev** girişine, ardından istediğiniz çalışma alanına dokunun ve bir klasöre gidin.
5. Açmak için bir dosyaya dokunun ya da başka bir uygulamadan bu klasöre bir dosya kaydedin.
6. Aynı klasörü dosya.dev uygulamasında açın ve dosyanın beklediğiniz boyutla orada olduğunu kontrol edin.

## Uygulama kilidi açıkken

dosya.dev’de **Uygulama kilidi** kullanıyorsanız Dosyalar uygulaması buna uyar. Kilit devreye girdiğinde konumda “dosya.dev is locked. Open the dosya.dev app and unlock it.” yazar ve hiçbir şey listelenmez, açılmaz veya yüklenmez. Kilitliyken yapılan bir silme reddedilir ve öğe geri gelir. Kilitten önce başlamış bir yükleme tamamlanır. Devam etmek için dosya.dev’in kilidini açıp Dosyalar’a dönün.

## Beklenen sonuç

**dosya.dev**, Konumlar altında çalışma alanlarınızı gösterir. Dosyalar seçtiğiniz uygulamalarda açılır ve oraya kaydettiğiniz her şey dosya.dev uygulamasında aynı klasörde görünür.

## İlgili rehberler

- [Android dosya seçicide dosya.dev’i kullanın](/files/mobile-android-file-picker)
- [Mobil uygulamada PIN'i ve biyometrik kilit açmayı ayarlayın](/account/mobile-biometric-lock)
- [Dosya ve klasörleri telefonda çevrimdışı tutun](/files/mobile-offline-files)
- [Silinen dosya ve klasörleri geri yükleyin](/files/restore-deleted)
- [Çıkış yapıp mobil hesap verilerini temizleyin](/account/mobile-signout)
