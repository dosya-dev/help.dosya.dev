---
{
  "articleId": "hc-move-folder",
  "locale": "tr",
  "revision": 1,
  "title": "Klasörü içeriğiyle taşıyın",
  "summary": "Veriyi kopyalamadan tüm dosya.dev klasör ağacını taşıyın. Rol, yedek kilidi, aynı ad/yer ve döngü retlerini güvenle çözün.",
  "category": "files",
  "articleSlug": "move-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/files.tsx, apps/mobile/app/pick-destination.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/move.ts ve apps/api/src/pages/api/folders/[id]/move.conflict.unit.test.ts ile yerelde incelendi. Bu belge güncellemesinde üretim davranışı test edilmedi.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "klasör taşıma",
    "klasör yönetimi",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "00e804a57807032ce94577f46b3a268331ef2aadc14399b318fe23130d811bfc"
}
---
Klasör taşımak, aynı çalışma alanında klasörün ve tüm mevcut alt ağacının üst klasörünü değiştirir. Alt dosyaları yüklemez, kopyalamaz veya yeniden şifrelemez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/move-folder-workflow-map-2026-10-14.webp" alt="Kaynak gezinti yolu, hedef seçimi, döngü kontrolü ve yenilenen yolla dosya.dev klasör taşıma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Hedef kök klasörün yeni üstü olur. İç içe tüm dosya ve klasörler ona bağlı kalır. <a class="workflow-map-full" href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- `rename_folders` içeren rol kullanın. Yapısal klasör taşımaları bu izni kullanır.
- Klasöre sınırlandırılmış üyede API, kaynağın atanmış alt ağaçta olmasını ister. Hedefin yalnızca aynı çalışma alanında mevcut ve görünür klasör olmasını kontrol eder. dosya.dev seçicisi gösterdiği seçenekleri daraltabilir; taşıma uç noktası kaynak klasör kısıtını hedefe uygulamaz.
- Kilitli WordPress yedeği taşınamaz/adlandırılamaz. Başka klasör de korunan ağacına taşınamaz.
- Hedefte aynı adlı klasör arayın. Taşımak iki ağacı asla birleştirmez.

## Adımlar

1. **Dosyalar** bölümünde kaynak menüsünden web/masaüstünde **Taşıma hedefi seç…**, mobilde **Taşı…** seçin.
2. **Klasöre taşı** veya **Taşı…** içinde yeni üst klasörü bulun. Çalışma alanı köküne taşımak için en üst düzeyde kalın.
3. Hedef gezinti yolunun kaynak klasörün içinde olmadığını doğrulayın.
4. **Taşı** veya **Buraya taşı** seçip **Taşındı** ya da **Başarıyla taşındı** bildirimini bekleyin.
5. Kaynak üst klasörü yenileyip klasörün o düzeyden gittiğini doğrulayın.
6. Hedefi açın. Yeni gezinti yolunu, örnek alt dosya ve klasörleri kontrol edin.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Tüm klasör alt ağacı için mevcut bir üst klasör seçmeye yarayan dosya.dev Klasöre taşı seçicisi." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Taşınan kökü içerecek üstü seçin. Alt öğeleri ayrı seçmeniz gerekmez. <a href="/screenshots/move-file-picker-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Kimlik ve kayıtlı ad korunur; alt ilişkiler bozulmaz. Çalışma alanı depolaması değişmez. Yola dayalı istemciler sonraki yenilenmiş liste veya senkronizasyon anlık görüntüsünde eski yolun gittiğini, yeninin geldiğini görür.

## Sorun giderme

- **“You don’t have permission to move folders.”** Yöneticiden `rename_folders` isteyin veya yetkili üyeye taşıtın.
- **“Destination folder not found.”** Hedef silinmiş, role gizli, başka çalışma alanında veya seçicide eski olabilir. Yenileyip görünür hedef seçin.
- **“Folder is already here.”** Seçili üst klasör zaten mevcut üst klasördür. Tekrar denemeden iptal edin.
- **“Cannot move a folder into itself” veya “Cannot move a folder into its own subfolder.”** Üst klasöre veya ayrı bir dala taşıyın. Ağacın hiçbir bölümü değişmedi.
- **“A folder with this name already exists in the target folder.”** Önce ikisinden birini adlandırın. Ağaçlar ayrı kalır; içeriğin üzerine yazılmaz.
- **Bağlı istemcide eski yol duruyor.** Dizin listesini yenileyin. API web, senkronizasyon, WebDAV ve S3 yol önbelleklerini geçersiz kılar. İstemci kısa süre kendi önbelleğini gösterebilir.

## İlgili kılavuzlar

- [Dosyaları düzenleyin](/files/organize-files)
- [Dosyaları taşıyın ve yeniden adlandırın](/files/move-and-rename)
