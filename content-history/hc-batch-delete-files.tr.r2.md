---
{
  "articleId": "hc-batch-delete-files",
  "locale": "tr",
  "revision": 2,
  "title": "Birden fazla öğeyi birlikte silin",
  "summary": "Birden fazla dosya.dev dosya ve klasörünü güvenle silin. Parça sınırlarını, kilitli öğe retlerini ve kısmi sonuçları öğrenip her öğeyi Silindi bölümünde doğrulayın.",
  "category": "files",
  "articleSlug": "batch-delete-files",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "2026-11-10 tarihinde yerel olarak şu kaynaklarla karşılaştırılarak incelendi: apps/web/src/pages/files.tsx (runBulkDelete), apps/web/src/lib/folder-trash.ts, apps/web/src/lib/folder-purge.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/pages/api/folders/[id].ts, apps/api/src/lib/backup-lock.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts ve birim testleri, apps/desktop/src/renderer/pages/FileBrowserPage.tsx. Günlük çöp kutusu temizliği, saklama süresinde çalışma alanı sahibinin geçerli planını esas alır: Free için 7 gün, diğer planlar için 30 gün. Üretim davranışı bu doküman güncellemesinde denenmedi.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "toplu dosya silme",
    "toplu dosya işlemleri",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 8,
  "sourceHash": "5b9d42d8872502b99579448d7213dc34ae308c1594c2cfbb57554f1cc6707ae3"
}
---
Normal toplu silme geri alınabilir. Seçilen dosyaları ve klasörlerin tüm alt ağaçlarını **Silindi** bölümüne taşır. Sonradan kalıcı olarak silinene kadar baytlar çalışma alanının depolama kullanımına sayılmaya devam eder.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" alt="Seçim sayılarını, onayı, ilerleme parçalarını ve Silindi bölümündeki doğrulamayı gösteren dosya.dev toplu silme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Geri alınabilir silme görünür seçimi onaylar, sınırlı parçalar halinde işler ve incelenebilen, geri yüklenebilir çöp kutusu kökleri bırakır. <a class="workflow-map-full" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- `delete_any_file`, oluşturan kişiden bağımsız silmeye izin verir. `delete_own_files` yalnız oturum açan kişinin sahip olduğu öğelere ve içeriği aynı sahiplik denetimini geçen alt ağaçlara uygulanır.
- Seçilen bir dosya kilitliyse veya silinmemiş bir dosya kilitli bir üst klasörün altındaysa o dosyanın bulunduğu en fazla 20 dosyalık grubun tamamı reddedilir. Bu yüzden gruptaki diğer dosyalar da silinmeden kalır. Gizli satırlar işleme alınmaz.
- Etkin WordPress yedek kilidi ayrı bir ön denetimdir. Korunan ağacı etkileyen dosya grubu veya klasör için `error: backup_locked` ile HTTP 423 döner ve grup veya klasör bütünüyle reddedilir. Masaüstü uygulaması seçili dosya ve klasörleri tek istekte gönderir. Bu yüzden masaüstü uygulamasında korunan tek bir öğe bile olsa dosya veya klasör tarafına hiçbir şey yazılmadan karma isteğin tamamı reddedilir. Bu denetim geçildikten sonra böyle bir karma istekte sahiplik, kendi/üst klasör kilidi veya alt ağaç erişim denetimini geçemeyen klasör atlanır. Uygun klasörler işlenmeye devam eder.
- Klasör seçimi, izinli anlık görüntüsündeki tüm silinmemiş alt klasör ve dosyaları içerir. Onay her alt öğeyi değil, seçilen kökleri adlandırır.
- API istek başına en fazla 500 dosya kimliği kabul eder. Web uygulaması seçilen dosyaları 20 dosya kimliğinden oluşan sıralı gruplar halinde gönderir. Ardından seçilen her klasörü, her seferinde sınırlı sayıda öğe işleyerek ayrı ayrı çöp kutusuna taşır. Böylece büyük seçimlerde de ilerleme sürer.

## Adımlar

1. **Dosyalar** bölümünde kaldırılacak satırları seçin. Live Photo fotoğrafını seçmek, eş videosunu silme isteğine otomatik ekler. Onay kaç ek video bulunduğunu belirtir.
2. Seçim çubuğunda **Sil** seçin.
3. **Seçili öğeler silinsin mi?** başlığını okuyup ayrı dosya ve klasör sayılarını doğrulayın. Klasör varsa içindeki her şeyin de silineceği uyarısını okuyun.
4. **Sil** düğmesine basın. Geri alınabilir silme başladıktan sonra iptal edilemez. Her dosya grubu ve klasör tamamlanana kadar bekleyin.
5. Tümü silinirse **Silindi**, bazıları silinemezse silinen ve silinemeyen sayılarıyla birlikte **Bazı öğeler silinemedi.** mesajı görünür. Bu mesaj yalnız sayıları bildirir, tek bir öğenin neden silinemediğini söylemez.
6. **Silindi** bölümünü açıp amaçlanan her dosya veya klasör kökünü doğrulayın. Klasörün alt öğeleri bağımsız kökler olarak gösterilmez. Çöp kutusundaki o köke bağlı kalır ve onunla geri yüklenir.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Geri alınabilir silmeden önce satır onay kutularını ve toplu işlem alanını gösteren dosya.dev Dosyalar listesi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Özellikle rol yalnız kendi yüklemelerini silebiliyorsa işlem sonrasında seçilen satırları Silindi bölümüyle karşılaştırın. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Başarılı satırlar canlı listeden çıkar ve çalışma alanı sahibinin etkili planına göre çöp kutusu süresi boyunca geri yüklenebilir kalır: Free için 7 gün, diğer planlar için 30 gün. Günlük temizlik işi, bu süreyi aşan silinmiş verileri kalıcı olarak kaldırır; kuyruktaki yoğunluk tek bir öğenin işlenmesini geciktirebilir. Temizlenene kadar baytlar depolama kullanımına sayılmaya devam eder. Çöpe taşıma sırasında dosya ve klasör paylaşım bağlantıları iptal edilir. **Kalıcı olarak sil** seçeneğini bu süre dolmadan da kullanabilirsiniz; bu ayrı işlem baytları kaldırır ve geri alınamaz.

## Sorun giderme

- **Kısmi hatadan sonra bazı dosyalar silinmeden kaldı.** `view_only` veya `full_lock` kilidi olan görünür bir dosya ya da kilitli klasördeki bir dosya, en fazla 20 dosyalık grubundaki her dosyanın reddedilmesine yol açar. Kilitli dosyayı seçimden çıkarın, sahibinden kilidi değiştirmesini isteyin veya üst klasörün kilidini açın. Ardından kalan satırları tekrar seçin. API istemcileri nedeni doğrudan alır: “This file is locked and cannot be deleted” veya “This file is inside a locked folder. Unlock the folder to delete it.”
- **Yanıt `error: backup_locked` ile HTTP 423.** İstenen dosya veya klasörlerden en az biri etkin korunan WordPress yedeğini etkiliyor. O gruptaki veya istekteki hiçbir öğe silinmedi. Bu öğeleri yeniden seçmeden önce dönen `locked_until` zamanına kadar bekleyin.
- **Klasör silinmedi.** Rolün gerekli bir alt öğeye izni yoksa, ağaç kilitliyse veya klasör gizliyse web uygulaması o klasörü silinemeyen olarak sayar. Asıl ret nedenini görmek için o klasörü ayrı silin. Masaüstü uygulaması gibi klasörleri `folder_ids` içinde listeleyen bir istek uygun öğelerle devam eder. Böyle bir kök klasörü atlar, diğerleri bundan etkilenmez.
- **Büyük klasörün bir bölümü silinmeden kaldı.** Hata mesajı kaç dosyanın önceden kaldırıldığını belirtir. Bu dosyalar **Silindi** bölümündedir. Kalanlarla devam etmek için klasörü yeniden silin.
- **Başarı sayısı Silindi bölümünden büyük görünüyor.** Web uygulaması başarılı dosya isteğini grubunun tam boyutu olarak sayar. Uç nokta ise gizli, eksik, zaten silinmiş veya izinsiz satırları atlayabilir. Gerçek çöp kutusu köklerini doğrulayın. Yalnız görünür kalanları yeniden deneyin.
- **Hemen depolama alanı gerekiyor.** **Silindi** bölümünü açın. Doğruladığınız çöp kutusu öğelerini seçip **Kalıcı olarak sil** kullanın. Bu ayrı işlem geri alınamaz. Büyük klasörler için sınırlı sayıda öğeyi kapsayan birkaç kalıcı temizleme işlemi gerekebilir.

## İlgili kılavuzlar

- [Dosyaları düzenleyin](/files/organize-files)
- [Dosyaları taşıyın ve yeniden adlandırın](/files/move-and-rename)