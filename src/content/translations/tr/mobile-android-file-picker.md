---
{
  "articleId": "hc-mobile-android-file-picker",
  "locale": "tr",
  "revision": 1,
  "title": "Android dosya seçicide dosya.dev’i kullanın",
  "summary": "Diğer uygulamalardan çalışma alanı dosyalarını açmak, kaydetmek ve düzenlemek için Android sistem dosya seçicisinde dosya.dev’i seçin. Uygulama kilidinin buna etkisini de öğrenin.",
  "category": "files",
  "articleSlug": "mobile-android-file-picker",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/mobile/modules/dosya-files-provider/android/src/main/AndroidManifest.xml ve java/dev/dosya/filesprovider/{DosyaDocumentsProvider,Catalog,Rows,ApiClient,Uploader,Names,AppLock,UploadFailureNotice}.kt, apps/mobile/src/filesProvider/{link,appLock}.ts ve apps/mobile/src/auth/authStore.ts kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Fiziksel bir Android telefonda sınanmadı: seçicinin kendi menüleri Android sürümüne ve telefon üreticisine göre değişir. Bir uygulamanın yeniden adlandırma, taşıma veya silme sunup sunmadığı o uygulamaya bağlıdır.",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "dosya.dev Android dosya seçici",
    "Android’de başka uygulamadan dosya.dev dosyası açma",
    "Android’de dosya.dev’e kaydetme",
    "Android Dosyalar’da dosya.dev",
    "Storage Access Framework dosya.dev",
    "Unlock the dosya.dev app to continue",
    "was not saved to dosya.dev"
  ],
  "sourceRevision": 1,
  "sourceHash": "2099c499cbc5d7e8d063c667a8bba9eda5eaf19fbebcc6a1c1718ab21052adc4"
}
---
Android’de dosya.dev uygulaması, sistem dosya seçicisine **dosya.dev** girişini ekler. Bu seçici, diğer uygulamaların bir belgeyi açarken veya kaydederken gösterdiği ekrandır. Buradan bir uygulama çalışma alanlarınızdaki bir dosyayı okuyabilir, oraya yeni bir dosya kaydedebilir veya değişiklikleri geri kaydedebilir. Bunu açmanız gerekmez: dosya.dev uygulaması yüklendiğinde görünür ve oturumunuz açıkken çalışır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" alt="Dört panel: başka bir uygulamadan dosya seçiciyi açma, dosya.dev’i seçme, bir çalışma alanına göz atma ve kaydedilen dosyayı dosya.dev’de kontrol etme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diğer uygulamalar çalışma alanlarınıza seçici üzerinden, her seferinde tek bir belgeyle ulaşır. <a class="workflow-map-full" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Seçici neleri gösterir

**dosya.dev** altında, üyesi olduğunuz her çalışma alanını bir klasör olarak görürsünüz. Vault çalışma alanları listelenmez, çünkü onların şifresini yalnızca dosya.dev uygulaması çözebilir. Oturumunuz kapalıyken girişte “Open the dosya.dev app to sign in” yazar.

- Klasör kilidi altındaki klasörler gizlenir. Kendi kilidi olan bir dosya listelenir, ancak başka bir uygulamadan açılamaz veya düzenlenemez.
- Burada çalışma alanı oluşturamaz, yeniden adlandıramaz veya kaldıramazsınız. Kaydetmeden önce bir çalışma alanını açın.

## Okuma, kaydetme ve düzenleme

- **Açma:** dosya ilk seferde dosya.dev uygulamasının önbelleğine indirilir ve dosya değişene kadar bu kopyadan açılır. Oturumu kapatmak önbelleği temizler.
- **Yeni kaydetme:** bir çalışma alanı klasörüne kaydetmek dosyayı yükler. Ad kullanılıyorsa dosya.dev bir numara ekler, örneğin “Notes 2.txt”.
- **Düzenleme:** değişiklikler, diğer uygulama dosyayı kapattıktan sonra yüklenir. Bu arada başka biri daha yeni bir sürüm kaydettiyse sizin düzenlemeniz onun yanında ayrı bir çakışma kopyası olarak saklanır.
- **Başarısız yüklemeler:** bir düzenleme yüklenemezse “ad was not saved to dosya.dev” başlıklı bir bildirim alırsınız. Android 13 ve sonrasında bunun için dosya.dev’e bildirim izni verilmesi gerekir. Yeniden çevrimiçi olduğunuzda dosyayı tekrar kaydedin.
- **Yeniden adlandırma, taşıma ve silme:** bu işlemleri sunan dosya yöneticileri onları kullanabilir. Taşımalar tek bir çalışma alanının içinde kalır. Silme ise öğeyi dosya.dev’de Silindi bölümüne taşır.

## Adımlar

1. Android telefonunuzda dosya.dev uygulamasında oturum açın.
2. Başka bir uygulamada sistem seçicisinin açılması için bir dosyayı açmayı, eklemeyi veya kaydetmeyi seçin.
3. Seçicinin yan menüsünü açıp **dosya.dev** seçin.
4. Bir çalışma alanı seçin, ardından istediğiniz klasöre gidin.
5. Açmak için bir dosya seçin ya da belgenizi bu klasöre kaydedin.
6. dosya.dev uygulamasında aynı klasörü açın ve dosyanın orada olduğunu kontrol edin.

## Uygulama kilidi açıkken

dosya.dev’de **Uygulama kilidi** ayarlıysa seçici buna uyar. dosya.dev kilitliyken dosya.dev girişi menüde “Unlock the dosya.dev app to continue” satırıyla kalır ve hiçbir şey listelenemez, açılamaz, kaydedilemez, yeniden adlandırılamaz, taşınamaz veya silinemez. Önceden teslim edilmiş bir yükleme tamamlanır. dosya.dev uygulamasının kilidini açın, ardından seçiciye geri dönün.

## Beklenen sonuç

Seçici, çalışma alanlarınızla birlikte **dosya.dev** girişini listeler. Diğer uygulama seçtiğiniz dosyayı açar veya kaydeder. dosya.dev uygulaması aynı dosyayı o klasörde gösterir.

## İlgili rehberler

- [iPhone Dosyalar uygulamasında dosya.dev’i kullanın](/files/mobile-files-app-iphone)
- [Mobil uygulamada PIN'i ve biyometrik kilit açmayı ayarlayın](/account/mobile-biometric-lock)
- [Silinen dosya ve klasörleri geri yükleyin](/files/restore-deleted)
- [Çıkış yapıp mobil hesap verilerini temizleyin](/account/mobile-signout)
