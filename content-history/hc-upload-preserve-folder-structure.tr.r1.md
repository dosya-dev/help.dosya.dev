---
{
  "articleId": "hc-upload-preserve-folder-structure",
  "locale": "tr",
  "revision": 1,
  "title": "Yüklemede klasör yapısını koruyun",
  "summary": "Klasör seç veya klasör bırakma kullanın. dosya.dev önce üst klasörleri oluştursun. Düzleştirilmiş yüklemeyi kabul etmek yerine atlanan alt ağaçları doğrulayın.",
  "category": "uploading",
  "articleSlug": "upload-preserve-folder-structure",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde yerel kaynaklar incelendi. Bu revizyonun üretim davranışı denenmedi. Doğrulama kaynakları: apps/web/src/pages/uploads.tsx, apps/web/src/lib/upload-drop.ts, apps/web/src/lib/dropped-entries.ts, apps/web/src/lib/folder-upload.ts, apps/api/src/pages/api/folders/index.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "yüklemede klasör yapısını koruma",
    "Yükleme hazırlığı ve ön kontrol",
    "dosya.dev yardım",
    "dosya yükleme"
  ],
  "sourceRevision": 5,
  "sourceHash": "e4bb39c624cea4ceb963010f513774cff38bdfb13a9821f8025a274614e9c674"
}
---
**Klasör seç** kullanın veya **Yüklemek için dosyaları veya klasörleri buraya bırakın** alanına klasör sürükleyin. Tarayıcı her dosyanın göreli yolunu sağlar. dosya.dev üst klasörleri alt klasörlerden önce oluşturup her dosyayı çözümlenen klasörüne gönderir. Tek tek dosya seçimi klasör yapısını taşımaz.

Tek klasör işlemi ilk 2.000 dosyayı kabul eder. Klasör sürükleyip bırakma FileSystem Entry API üzerinden boş klasörleri koruyabilir. **Klasör seç** yalnızca dosyaların göreli yollarından klasör oluşturur. Tamamen boş klasörler bulunmaz. `.DS_Store`, `Thumbs.db`, `desktop.ini` ve `._` AppleDouble girdileri atlanır. `access_upload`, `upload_files` ve `create_folders` gerekir. Klasör oluşturma izni yoksa dosya.dev etkilenen alt ağaç dosyalarını hedefte düzleştirmek yerine dışarıda bırakır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" alt="Hedef seçimi, Klasör seç ile boş klasörleri de koruyan sürükleyip bırakma ayrımı, iç içe satırlar ve son yol karşılaştırmasını gösteren dört adımlı yükleme şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dosyalardan oluşan yollar için <strong>Klasör seç</strong> kullanın. Tamamen boş klasörler önemliyse sürükleyip bırakın. İç içe satırları ve oluşan yolları inceleyin. <a class="workflow-map-full" href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Yüklemeler** sayfasını açın. **Yükleme seçenekleri** altındaki **Klasör** ile yüklenecek en üst klasörü içermesi gereken üst klasörü seçin.
2. Dosya yollarındaki klasörleri oluşturmak için **Klasör seç** kullanın. Tamamen boş klasörler de korunacaksa klasörü sürükleyip bırakın. Göreli yol gerekiyorsa **Dosya seç** kullanmayın.
3. Tarayıcının klasör erişim isteğini onaylayın. dosya.dev **Önce N klasör yeniden oluşturuluyor, sonra yükleme başlıyor.** bildirirken sekmeyi açık tutun.
4. İç içe klasör satırları, dosya sayıları, toplam bayt ve hata sayılarını incelemek için **Yükleme kuyruğu** bölümünü genişletin. Görünen satır sayısı 50’yi aşan ağaçlar başlangıçta yalnızca en üst düzeyini açar.
5. **Bazı klasörler oluşturulamadı.** bildirilirse başarısız klasör ve dışarıda kalan dosya sayılarını kaydedin. Belirtilen izin, kilit veya ad sorununu düzeltip o alt ağacı yeniden deneyin.
6. Beklenen her dosya **Bitti** olunca temsilî satırlarda **Klasörüne git** seçin. Oluşan üst/alt yolları kaynak ağacıyla karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Klasör ağacı seçilmeden önce Client delivery klasörü ve vurgulanan Yükle işlemiyle dosya.dev Dosyalar görünümü." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Klasör yüklemeden önce amaçlanan Dosyalar konumunu açın. Yeniden oluşturulan ağacın doğru üst klasörde olmasını sağlayın. <a href="/screenshots/files-upload-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Seçili hedef, seçilen girişin temsil ettiği desteklenen yapıyı içerir. Kabul edilen dosyalar göreli yollarını izler. Boş klasörler yalnızca tarayıcı klasör sürükleyip bırakma yoluyla sağlarsa korunur. Cihazdaki kaynak dosyalar taşınmaz veya silinmez.

**Tek seferde yüklenebilecek dosya sayısı aşıldı.**, yalnızca ilk 2.000 dosyanın kuyruğa alındığını belirtir. Bildirim kaçının dışarıda kaldığını söyler. Bu dosyaları ayrıca ekleyin. **You don't have permission to create folders** için sahip veya yönetici rolü değiştirmelidir. Üst klasörün oluşturulamaması alt klasörlerin de oluşturulamamasına, dosyalarının kuyruğa alınmamasına yol açar. Böylece ağaç sessizce düzleştirilmez.

## İlgili kılavuzlar

- [dosya.dev’e dosya ve klasör yükleyin](/uploading/files-and-folders)
- [Yükleme kuyruğunda iç içe klasör satırlarını izleyin](/uploading/progress-and-states)
