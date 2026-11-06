---
{
  "articleId": "hc-trash-folder",
  "locale": "tr",
  "revision": 1,
  "title": "Klasörü Silindi bölümüne taşıyın",
  "summary": "Klasör alt ağacını Silindi bölümüne taşıyın. İzinleri, kilitleri, geçersiz bağlantıları, korunan depolamayı ve kalıcı silme sınırlarını anlayın.",
  "category": "files",
  "articleSlug": "trash-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/files.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/folder-trash.ts ve klasör silme testleriyle yerelde incelendi. Bu belge güncellemesinde üretim test edilmedi. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/pages/api/internal/files/purge-trash.ts ve birim testleriyle plana bağlı dosya ve yapraktan başlayan klasör temizliği doğrulandı. Eski otomatik süre sonu yok iddiası düzeltildi. İlk tam inceleme tarihi korundu; üretimde işlem yapılmadı.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "klasörü çöp kutusuna taşıma",
    "çöp kutusu ve geri yükleme",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 7,
  "sourceHash": "e6c324e9f5148344a870af213f64c5dec2af2b352ae74fddce967043dc348bb1"
}
---
Mevcut klasörü silmek normalde izinli alt ağacını **Silindi** bölümüne taşır. Elle veya otomatik kalıcı temizlemeye kadar kurtarılabilir. Günlük tarama, sahibin geçerli planını kullanır. İçerik Ücretsiz planda yedi, ücretlide 30 gün sonra temizlemeye uygun olur. Klasör temizliği önce içeriği, sonra uygun boş yaprakları kaldırır. Ağaç birkaç çalışmada kaybolabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-folder-workflow-map-2026-10-14.webp" alt="Alt ağaç incelemesinden kurtarılabilir Silindi köküne ve sonraki kalıcı silme sınırına dosya.dev klasör silme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İlk silme, izinli alt ağacın tamamına tek çöp kutusu kökü kaydeder; baytları kurtarılabilir tutar. <a class="workflow-map-full" href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Oluşturduğunuz klasör için `delete_own_files`, başka üyeninki için `delete_any_file` kullanılır. Mevcut her alt öğe de sahiplik ve kilit kurallarını geçmelidir.
- Doğrudan `view_only` veya `full_lock`, kilidi açılmamış üst klasör, kilitli alt dosya ya da kilitli WordPress yedeği silmeyi engelleyebilir.
- Klasöre sınırlandırılmış üyeler yalnızca atanmış alt ağaçlarında silebilir.
- Silmek; kökün, alt klasörlerin ve alt dosyaların etkin paylaşım bağlantılarını geçersiz kılar. Ağacı geri yüklemek bağlantıları yeniden etkinleştirmez.

## Adımlar

1. Klasör menüsünden **Sil** seçin.
2. **Klasör silinsin mi?** onayını okuyup kök adını doğrulayın. Toplu seçimde **Seçili öğeler silinsin mi?** ve seçili klasörlerin tüm içeriğinin dâhil olduğu uyarısını okuyun.
3. **Sil** düğmesine bir kez basın. API’yi arayüz dışında tekrarlamayın. Çöpe taşınmış köke ikinci düz DELETE, kalıcı temizliği başlatır.
4. **Silindi** bildirimini bekleyip **Dosyalar** gezinmesinden **Silindi** bölümünü açın.
5. İlk görünen adıyla klasör kökünü bulun. Alt öğeler bu köke bağlıdır; düz Silindi görünümünde bağımsız kayıt olarak görünmeyebilir.
6. Alt ağaç gerekliyse geçerli saklama süresi bitmeden **Geri yükle** seçin. Aksi hâlde plana bağlı otomatik temizliğe bırakın veya artık gerekmediğini doğrulayıp ayrı etiketli **Kalıcı olarak sil** kullanın.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Geri yükle ve Kalıcı olarak sil işlemleriyle çöpe taşınan klasör kökünü gösteren dosya.dev Silindi görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Silindi kaydı, taşınan ağacın tamamını temsil eder. Kalıcı silme alt dosyalara ve klasör satırlarına uygulanır. <a href="/screenshots/deleted-items-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Kök ve izinli alt öğeleri normal gezinme ve senkronizasyon anlık görüntülerinden kaybolur. Üst ilişkileri, baytları ve depolama kullanımı geri yüklemek için kayıtlı kalır. Mevcut paylaşım bağlantıları silinmiş içeriği sunmaya devam etmek yerine geçersiz kılınmış döner.

## Sorun giderme

- **“This folder is locked and cannot be deleted.”** Yeniden denemeden klasörün doğrudan kilidini kaldırın veya değiştirin.
- **“This folder is inside a locked folder. Unlock the folder to delete it.”** Aynı hesapla üst klasör zincirinin kilidini açın.
- **“This folder contains a locked file and cannot be deleted.”** Alt dosyayı bulup kilidini çözün. dosya.dev onu sessizce geride bırakmaz.
- **“This folder contains items you don’t have permission to delete.”** Alt öğe başka üyeye aittir; rolünüzde `delete_any_file` yoktur. Yetkili üyeden ağacı silmesini isteyin.
- **Kök Silindi bölümünde yok.** Mevcut çalışma alanını yenileyip ilk isteğin başarılı olduğunu doğrulayın. Gizli veya yetkisiz kök toplu işlemde atlanabilir.
- **Depolama azalmadı.** Kurtarılabilir çöp kutusunda beklenir. Yalnızca tamamlanan kalıcı temizleme kayıtlı baytları serbest bırakır.

## İlgili kılavuzlar

- [Silinen öğeleri geri yükleyin](/files/restore-deleted)
- [Dosyaları kalıcı olarak silin](/files/permanently-delete-files)
