---
{
  "articleId": "hc-batch-move-files",
  "locale": "tr",
  "revision": 1,
  "title": "Birden fazla dosyayı birlikte taşıyın",
  "summary": "dosya.dev içinde dosya ve klasörlerden oluşan karma seçimi taşıyın. Kısmi sonuçları ve Live Photo eşlerini öğrenip izin veya hedef çakışmalarını giderin.",
  "category": "files",
  "articleSlug": "batch-move-files",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/files.tsx, apps/web/src/lib/bulk-run.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/files/[id]/move.ts ve apps/api/src/pages/api/folders/[id]/move.ts üzerinden yerel inceleme yapıldı. Bu belge güncellemesinde üretim davranışı denenmedi.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "toplu dosya taşıma",
    "toplu dosya işlemleri",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "de32d9ef2c222d99500b7b60d9c1a54c05261c46a87afa24413b19adbbede757"
}
---
Seçimi taşımak, her öğenin aynı çalışma alanındaki üst klasörünü değiştirir. dosya.dev taşıma sırasında dosya baytlarını kopyalamaz. Ancak karma seçim tek tek işlendiğinden bir ret, zaten taşınanları geri almaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" alt="Karma seçimden hedef seçiciye, taşınan ve atlanan sayılarına uzanan dosya.dev toplu taşıma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Karma toplu işlem, seçilen her satır için bir taşıma yapar. Tüm istekler sonuçlandıktan sonra taşınan veya atlanan sayısını bildirir. <a class="workflow-map-full" href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Amaçlanan çalışma alanında **Dosyalar** bölümünü açın. Hedef seçici o alanın içinde kalır. Bu akış çalışma alanları arasında taşıma yapamaz.
- Dosya taşımak rol izni `upload_files`, klasör taşımak `rename_folders` gerektirir. İkisinden biri varsa **Taşı** düğmesi görünür. Bu yüzden karma seçimde rolünüzün taşıyamayacağı satırlar bulunabilir.
- Gerektiğinde seçilen dosyanın, üst klasörlerinin ve hedefin kilidini açın. Kilitli WordPress yedeğinin içine, dışına veya kendi içinde taşıma yapılamaz.
- Hedefte aynı adlı dosya ve klasör olup olmadığını denetleyin. dosya.dev taşıma sırasında birleştirmez veya üzerine yazmaz.

## Adımlar

1. Dosya ve klasörlerin yanındaki onay kutularını seçin. **Tümünü seç** kullanmadan önce mevcut klasörü, filtreleri ve sayfayı denetleyin.
2. Toplu işlem çubuğundaki seçim sayısını okuyup **Taşı** seçin.
3. **Klasöre taşı** içinde istediğiniz hedefi açın veya seçiciyi çalışma alanı kökünde bırakın. Tek klasör taşınıyorsa seçici onu göstermez. Ancak alt klasörleri gezilebilir. Sunucu bu döngüyü reddeder.
4. **Taşı** seçin. Web istemcisi aynı anda en fazla altı öğe isteği yürütür. Seçilen Live Photo fotoğrafıyla birlikte eş videosu da taşınır. Ancak video görünen seçim sayısına eklenmez.
5. Tamamlanma bildirimini okuyun. Tüm seçili satırlar başarılıysa **Taşındı**, kısmi sonuçta “Taşınan: N. Atlanan: M” ile **Taşıma tamamlandı** gösterilir. Bu sayılar ek Live Photo video isteğini içermez. Bu yüzden eş video taşınamadığında bile **Taşındı** görünebilir.
6. Hem kaynağı hem hedefi açın. Beklenen her öğenin bir kez göründüğünü doğrulayın. Seçilen her Live Photo fotoğrafıyla eş videosunun birlikte ulaştığını ve atlanan satırların kaynakta kaldığını denetleyin.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Toplu taşıma kaynağını seçilen hedefle karşılaştırmak için dosya.dev Dosyalar genel görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Son konumu yenilenen dosya listesinden doğrulayın. Başka öğe atlandığında başarılı öğeler geri alınmaz. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Başarılı dosyanın klasör başvurusu değişir. Kimliği, baytları, sürümleri ve depolama kullanımı korunur. Başarıyla taşınan klasör tüm alt ağacını yeni üst klasöre götürür. Mevcut bağlantılar aynı kimlikleri kullanır. Senkronizasyon veya WebDAV listeleri eski ve yeni konumlar için yenilenir.

## Sorun giderme

- **“File is already in this folder” veya “Folder is already here.”** Başka hedef seçin. Öğe bulunduğu yerde kalır.
- **Aynı adlı öğe taşımayı engelliyor.** Dosyalar **A file with this name already exists in the target folder**, klasörler **A folder with this name already exists in the target folder** döndürür. Yeniden denemeden önce bir öğeyi yeniden adlandırın.
- **Klasör atlanıyor.** Klasörün kendisini veya altındaki herhangi bir klasörü seçmeyin. Tam döngü hataları **Cannot move a folder into itself** ve **Cannot move a folder into its own subfolder** olur.
- **Seçimin yalnız bir bölümü taşındı.** İzinler, klasör kısıtlaması, gizli durum, kilitler ve hedef çakışmaları her öğe için değerlendirilir. Atlananları düzeltin. Kaynakta kalanları seçip ikinci taşıma yapın.
- **“Taşındı” görünmesine rağmen Live Photo iki klasöre ayrıldı.** Web sonucu ek eş video isteğini yok sayar. Fotoğrafı ve videoyu bulun. Kalan yarıyı amaçlanan hedefe taşıyıp ikisini orada doğrulayın.
- **Masaüstünde tek tek hata bildirimlerinden sonra öğelerin taşındığı söyleniyor.** Masaüstü şu anda her öğenin hatasını yakalayıp toplu işleme devam eder. Yenilenen kaynak ve hedef listesini esas alın.

## İlgili kılavuzlar

- [Dosyaları düzenleyin](/files/organize-files)
- [Dosyaları taşıyın ve yeniden adlandırın](/files/move-and-rename)