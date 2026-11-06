---
{
  "articleId": "hc-batch-delete-files",
  "locale": "tr",
  "revision": 1,
  "title": "Birden fazla öğeyi birlikte silin",
  "summary": "Birden fazla dosya.dev dosya ve klasörünü güvenle silin. Parça sınırlarını, kilitli öğe retlerini ve kısmi sonuçları öğrenip her öğeyi Silindi bölümünde doğrulayın.",
  "category": "files",
  "articleSlug": "batch-delete-files",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "Yerel kaynaklar incelendi. Çöp kutusundaki veriler çalışma alanı sahibinin etkili planına göre Free için 7 gün, diğer planlar için 30 gün sonra günlük temizlik işiyle kalıcı olarak kaldırılır; yoğun kuyruklar tek tek öğelerin işlenmesini geciktirebilir. Üretim davranışı bu doküman güncellemesinde denenmedi. Doğrulama kaynakları: apps/web/src/pages/files.tsx, apps/web/src/lib/bulk-run.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/backup-lock.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts ve birim testleri, apps/desktop/src/renderer/pages/FileBrowserPage.tsx.",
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
  "sourceRevision": 7,
  "sourceHash": "a67bef9bf12ae5a6747839871162828a7f4dfce54678f2b713944228d39c1443"
}
---
Normal toplu silme geri alınabilir. Seçilen dosyaları ve klasörlerin tüm alt ağaçlarını **Silindi** bölümüne taşır. Sonradan kalıcı olarak silinene kadar baytlar çalışma alanının depolama kullanımına sayılmaya devam eder.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" alt="Seçim sayılarını, onayı, ilerleme parçalarını ve Silindi bölümündeki doğrulamayı gösteren dosya.dev toplu silme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Geri alınabilir silme görünür seçimi onaylar, sınırlı parçalar halinde işler ve incelenebilen, geri yüklenebilir çöp kutusu kökleri bırakır. <a class="workflow-map-full" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- `delete_any_file`, oluşturan kişiden bağımsız silmeye izin verir. `delete_own_files` yalnız oturum açan kişinin sahip olduğu öğelere ve içeriği aynı sahiplik denetimini geçen alt ağaçlara uygulanır.
- Seçilen kilitli dosya veya kilitli üst klasör altındaki silinmemiş dosya, API parçasının tamamını reddettirir. Gizli satırlar işleme alınmaz.
- Etkin WordPress yedek kilidi ayrı bir ön denetimdir. Seçili dosya veya klasör korunan ağaca dokunuyorsa API `error: backup_locked` ile HTTP 423 döndürür. Dosya veya klasör tarafına yazmadan karma isteğin tamamını reddeder. Bu denetim geçildikten sonra sahiplik, kendi/üst klasör kilidi veya alt ağaç erişim denetimini geçemeyen klasör atlanır. Uygun klasörler işlenmeye devam eder.
- Klasör seçimi, izinli anlık görüntüsündeki tüm silinmemiş alt klasör ve dosyaları içerir. Onay her alt öğeyi değil, seçilen kökleri adlandırır.
- API istek başına en fazla 500 dosya kimliği kabul eder. Web uygulaması ilerlemeyi göstermek için tüm seçimi dosya ve klasör kimlikleri birlikte 20 öğelik sıralı parçalara böler.

## Adımlar

1. **Dosyalar** bölümünde kaldırılacak satırları seçin. Live Photo fotoğrafını seçmek, eş videosunu silme isteğine otomatik ekler. Onay kaç ek video bulunduğunu belirtir.
2. Seçim çubuğunda **Sil** seçin.
3. **Seçili öğeler silinsin mi?** başlığını okuyup ayrı dosya ve klasör sayılarını doğrulayın. Klasör varsa içindeki her şeyin de silineceği uyarısını okuyun.
4. **Sil** düğmesine basın. Geri alınabilir silme başladıktan sonra iptal edilemez. Tüm parçaların sonuçlanmasını bekleyin.
5. Tam başarı için **Silindi**, kısmi sonuç için parçadaki silinen ve silinemeyen sayılarıyla **Bazı öğeler silinemedi.** mesajını okuyun.
6. **Silindi** bölümünü açıp amaçlanan her dosya veya klasör kökünü doğrulayın. Klasörün alt öğeleri bağımsız kökler olarak gösterilmez. Çöp kutusundaki o köke bağlı kalır ve onunla geri yüklenir.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Geri alınabilir silmeden önce satır onay kutularını ve toplu işlem alanını gösteren dosya.dev Dosyalar listesi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Özellikle rol yalnız kendi yüklemelerini silebiliyorsa işlem sonrasında seçilen satırları Silindi bölümüyle karşılaştırın. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Başarılı satırlar canlı listeden çıkar ve çalışma alanı sahibinin etkili planına göre çöp kutusu süresi boyunca geri yüklenebilir kalır: Free için 7 gün, diğer planlar için 30 gün. Günlük temizlik işi, bu süreyi aşan silinmiş verileri kalıcı olarak kaldırır; kuyruktaki yoğunluk tek bir öğenin işlenmesini geciktirebilir. Temizlenene kadar baytlar depolama kullanımına sayılmaya devam eder. Çöpe taşıma sırasında dosya ve klasör paylaşım bağlantıları iptal edilir. **Kalıcı olarak sil** seçeneğini bu süre dolmadan da kullanabilirsiniz; bu ayrı işlem baytları kaldırır ve geri alınamaz.

## Sorun giderme

- **“This file is locked and cannot be deleted.”** O parçadaki görünür bir dosyada `view_only` veya `full_lock` vardır. Seçimden çıkarın veya sahibinden kilidi değiştirmesini isteyin.
- **“This file is inside a locked folder. Unlock the folder to delete it.”** Üst klasörün kilidini açıp kalan satırları tekrar seçin.
- **Yanıt `error: backup_locked` ile HTTP 423.** İstenen dosya veya klasörlerden en az biri etkin korunan WordPress yedeğine dokunuyor. Karma istekteki hiçbir öğe silinmedi. Toplu seçimi yeniden yapmadan önce dönen `locked_until` zamanına kadar bekleyin.
- **İstek tamamlandı ama klasör silinmedi.** Toplu klasör silme uygun öğelerle devam eder. Rolün gerekli bir alt öğeye izni yoksa, ağaç kilitliyse veya klasör gizliyse kökü atlar. Özel ret nedenini görmek için o klasörü ayrı silin.
- **Başarı sayısı Silindi bölümünden büyük görünüyor.** Web uygulaması başarılı 20 öğelik isteği parça boyutu olarak sayar. Uç nokta ise gizli, eksik, zaten silinmiş veya izinsiz satırları atlayabilir. Gerçek çöp kutusu köklerini doğrulayın. Yalnız görünür kalanları yeniden deneyin.
- **Hemen depolama alanı gerekiyor.** **Silindi** bölümünü açın. Doğruladığınız çöp kutusu öğelerini seçip **Kalıcı olarak sil** kullanın. Bu ayrı işlem geri alınamaz. Büyük klasörler için sınırlı sayıda öğeyi kapsayan birkaç kalıcı temizleme işlemi gerekebilir.

## İlgili kılavuzlar

- [Dosyaları düzenleyin](/files/organize-files)
- [Dosyaları taşıyın ve yeniden adlandırın](/files/move-and-rename)