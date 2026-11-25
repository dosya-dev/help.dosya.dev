---
{
  "articleId": "hc-restore-folder-tree",
  "locale": "tr",
  "revision": 3,
  "title": "Silinen klasör ağacını geri yükleyin",
  "summary": "Silinen klasör ağacını asıl üst klasörüne veya çalışma alanının köküne geri yükleyin. Çakışmada otomatik adlandırmayı öğrenip kurtarılan alt öğeleri doğrulayın.",
  "category": "files",
  "articleSlug": "restore-folder-tree",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/files.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/lib/folder-trash.unit.test.ts ve klasör geri yükleme testleri üzerinden yerelde incelendi. Bu belge güncellemesinde üretim ortamındaki davranış denenmedi.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "klasör ağacını geri yükleme",
    "çöp kutusu ve geri yükleme",
    "dosya.dev yardımı",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "24f0bcdb938c26e57c9a319f8756ca3a1b0089756635d12839200b08e2b1b5f8"
}
---
Çöp kutusundaki klasör kökünü geri yüklemek, o silme işleminin kapsadığı klasör kayıtlarını ve dosyaları geri getirir. dosya.dev iç içe ilişkileri korur, ardından kökün güncel üst klasörünü ve adını belirler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" alt="dosya.dev klasör kurtarma akışı: silme işleminin kökünü seçme, üst klasörü ve adı belirleme, iç içe ağacı geri getirme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Geri yükleme asıl alt ağacı birlikte getirir. Gerektiğinde çalışma alanının köküne döner veya kök adına numara ekler. <a class="workflow-map-full" href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Klasörün kaldırıldığı çalışma alanında **Silindi** açın. Çöp kutusu çalışma alanına özeldir.
- Geri yüklemede silme izinleri kullanılır. Oluşturan kişi için `delete_own_files`, başkasının klasörünü geri yüklemek için `delete_any_file` gerekir.
- Birlikte silinen alt klasörü değil, silme işleminin kökünü seçin. Alt klasör isteği **This folder was deleted as part of another folder - restore that one instead** döndürür.
- Kalıcı olarak silinen öğeler kurtarılamaz. Temizlik tamamlandıktan sonra kök Silindi’de yoksa bu akış onu geri yükleyemez.

## Adımlar

1. **Silindi** bölümünde klasör kökünü bulun. Menüsünde veya seçim çubuğunda **Geri yükle** seçin.
2. **Geri yüklendi** mesajını bekleyin. Web mesajı belirlenen klasör adını içerir ve çalışma alanının köküne geri yüklendiyse belirtir.
3. Asıl üst klasörü açın. Hâlâ mevcutsa geri yüklenen kökü orada bulun.
4. Asıl üst klasör silinmiş veya eksikse çalışma alanının köküne dönüp klasörü bulun.
5. Aynı düzeyde mevcut bir klasör asıl adı kullanıyorsa `name (2)`, `name (3)` ve sonraki kullanılabilir eklere bakın.
6. Kurtarılan kökü açın. Örnek iç içe klasörlere girip bazı dosyaları açın. Sayıları silinen ağaçtan beklediklerinizle karşılaştırın.
7. Hâlâ gereken paylaşımları yeniden oluşturun. Silmede geçersiz kılınan bağlantılar geri yüklemeden sonra geçersiz kalır.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Klasör kökünde Geri yükle işleminin kullanıldığı dosya.dev Silindi görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Silme işlemini temsil eden kök kaydı seçin. Bu ağacın alt kayıtları bağımsız geri yüklenemez. <a href="/screenshots/deleted-items-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Klasör ve bu çöp kutusu köküyle işaretlenmiş tüm kayıtlar tek işlemde normal gezinmeye döner. Çöpteki baytlar sayılmaya devam ettiği için kullanım artmaz. Gizlilik ayarları ve iç içe üst klasör ilişkileri korunur. Yalnızca kök başka bir üst klasöre taşınabilir veya çakışmayan bir ad alabilir.

## Sorun giderme

- **“You don’t have permission to restore this folder.”** Rolünde kendi öğelerini veya başkalarının öğelerini silmek için gereken izin bulunan bir hesap kullanın.
- **Klasör köke geri yüklendi.** Asıl üst klasörü artık mevcut değil. Web bildirimi çalışma alanının köküne taşındığını belirtir. Üst klasörü geri yükledikten veya yeniden oluşturduktan sonra taşıyın.
- **Geri yüklenen ad değişti.** Aynı düzeydeki bir klasör asıl adı kullanıyordu. dosya.dev `(99)` sınırına kadar ilk boş numaralı eki, gerekirse zaman damgalı eki seçer.
- **WordPress yedek kilidi hedefi reddediyor.** Asıl üst klasör koruma altında. Yeniden denemeden önce yedekleme durumunu çözün.
- **Beklenen içeriğin bir kısmı döndü.** Yalnızca bu kökle birlikte silinen dosya ve klasörler geri gelir. Önceden ayrı silinen öğelerin kendi Silindi kayıtları vardır. Onları ayrı geri yükleyin.
- **İkinci geri yükleme klasörün çöp kutusunda olmadığını söylüyor.** İlk istek önce tamamlanıp kökü geri getirmiştir. Tekrar göndermek yerine Dosyalar’ı yenileyin.

## İlgili kılavuzlar

- [Silinen öğeleri geri yükleme](/files/restore-deleted)
- [Dosyaları kalıcı olarak silme](/files/permanently-delete-files)
