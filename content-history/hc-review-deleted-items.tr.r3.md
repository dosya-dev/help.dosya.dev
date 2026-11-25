---
{
  "articleId": "hc-review-deleted-items",
  "locale": "tr",
  "revision": 3,
  "title": "Temizlikten önce silinen öğeleri inceleyin",
  "summary": "Geri yükleme veya kalıcı temizlik öncesinde Silindi bölümündeki adları, silme zamanlarını, klasörleri, izinleri ve depolama alanı etkisini inceleyin.",
  "category": "files",
  "articleSlug": "review-deleted-items",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/web/src/lib/file-columns.tsx, apps/api/src/pages/api/files/index.ts, apps/api/src/lib/listing/folder-listing-core.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts ve apps/web/src/lib/folder-purge.ts kaynakları incelendi. Silindi görünürlüğü, yalnızca dosyalarda varsayılan 100/en fazla 500 öğeli sayfalama, ayrı alınan silinmiş klasörler, Silindi tarih sütunu, silme kökünde gezinme, bağlam kontrolleri, geri yükleme/kalıcı silme izin ve sonuçları, kota uyarısı, tam onaylar ve sınırlı klasör temizliği doğrulandı. Yalnızca yerel kaynak kodu ve arayüz incelendi. Üretim çöp kutusu değiştirilmedi.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "silinen öğeleri inceleme",
    "çöp kutusu ve geri yükleme",
    "dosya.dev yardımı",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "ed5ceff04228481100f1fa2499247073d4d2feb05e24b416563bfe9869bcbe04"
}
---
Geri yükleme veya kalıcı kaldırma kararı vermeden önce **Silindi** ekranını kullanın. Çöpteki baytlar çalışma alanının depolama alanından sayılır. Dosya veya klasör kalıcı olarak silinince kurtarma seçeneği ortadan kalkar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-light-href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" alt="Çalışma alanı seçimini, silme zamanı kontrolünü, silinmiş klasörlerde gezinmeyi ve geri yükleme/kalıcı silme seçimini gösteren akış." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Doğru çalışma alanını ve silme kökünü inceleyin. Gerektiğinde tam silme zamanlarını gösterin. Kurtarılabilir geri yüklemeyle geri alınamaz kalıcı silmeyi ayırt edin. <a class="workflow-map-full" href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-light-href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Çalışma alanını seçip **Dosyalar** açın. Kenar çubuğunda **Silindi** seçin. Bu satır yalnızca **Kendi dosyalarını sil** veya **Herhangi bir dosyayı sil** izni olan rolde görünür. Geri yükleme ve kalıcı silmede de aynı izinler kullanılır.
2. Zaman önemliyse liste görünümüne geçin. Silindi’de normal **Değiştirilme tarihi** sütunu zorunlu **Silindi** sütununa dönüşür ve `deleted_at` gösterir. Göreli etiket yerine tam yerel tarih ve saati görmek için **Sütunlar** açıp **Tam tarihler** etkinleştirin.
3. Mevcut çöp listesini daraltmak için **Dosyalarda ara…** ile **En yeni** veya **En eski** sıralamasını kullanın. Varsayılan 100, en fazla 500 kayıt sınırı yalnızca dosyalara uygulanır. Silinen klasörler ayrı alınır ve bu sayfa sınırıyla bölünmez. Bir dosyanın olmadığını düşünmeden sonraki sayfalara da bakın.
4. Alt öğeleri incelemek için silinen klasörü açın. Her klasör satırında **Aç** ve **Bilgileri göster** bulunur. **Geri yükle** ve **Kalıcı olarak sil** yalnızca rolünüzün işlem yapabildiği en üst silme kökünde bulunur. Onunla silinen alt klasöre kök üzerinden işlem yapılır.
5. Silinen dosyaya sağ tıklayıp izne bağlı menüyü inceleyin. Geri yükleyip kalıcı olarak silebildiğiniz dosyada yalnızca **Geri yükle** ve **Kalıcı olarak sil**, işlem yapamadığınız dosyada yalnızca **Bilgileri göster** görünür. Silinen dosya satırları normal görüntüleyiciyi veya ayrıntı panelini açmaz. Yeniden adlandırma, taşıma, paylaşma, indirme, kilitleme veya gizleme sunmaz.
6. Kurtarmak için **Geri yükle** seçin. Üst klasörü hâlâ çöpte olan dosya `This file's folder is in the trash - restore the folder first` döndürür. Geri yüklenen klasör, mevcutsa eski üst klasörüne döner. O da yoksa web mesajı çalışma alanının köküne döndüğünü belirtir.
7. Temizlik için yalnızca doğruladığınız satırları seçip **Kalıcı olarak sil** kullanın. **Bu işlem geri alınamaz.** uyarısını okuyun. Seçilen klasör, altındaki tüm dosya ve klasörleri kapsar.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Tarih kontrolü, geri yükleme veya kalıcı silme için silinen dosya ve klasörlerin bulunduğu dosya.dev Silindi görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Silindi görünümü dosya kontrollerini izinlere göre inceleme, geri yükleme veya kalıcı kaldırmayla sınırlar. Klasörlerin içinde gezinilebilir. <a href="/screenshots/deleted-items-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

**Kendi dosyalarını sil** izni olan role sahip üye yalnızca yüklediği dosyalara ve oluşturduğu klasörlere işlem yapabilir. **Herhangi bir dosyayı sil**, diğer üyelerin öğelerini de kapsar. Gizli öğeler görünürlük kurallarına tabidir. Klasörle sınırlandırılan üye Silindi’yi hiç açamaz, `Trash is not available to a folder-confined member` alır. `You don't have permission to restore this file` veya eşdeğer klasör mesajı rol ya da sahiplik uyuşmazlığına işaret eder.

Dosyayı kalıcı olarak silmek kayıtlı nesneleri ve üstveriyi kaldırıp kullanılan alanı boşaltır. Büyük klasör, sınırlı büyüklükte yinelenen isteklerle boşaltılır. İletişim kutusu silinen dosya sayısını gösterir. İptal, sürmekte olan işler sonuçlanınca yeni istekleri durdurur. Kısmen boşaltılan klasör çöpte kalır ve yeniden işlem gerektirebilir. Tek ilerleme adımının tamamlanması bütün ağacın silindiğini kanıtlamaz.

Uyarıda **Çöp kutusundaki öğeler de depolama alanınızı kullanır. Alan açmak için kalıcı olarak silin.** yazar. Baytlar çöpteyken de sayıldığından geri yükleme ek kota istemez. Dosyaların gizlilik ve kilit durumu korunur. Asıl silmede geçersiz kılınan paylaşım bağlantıları yeniden oluşturulmaz.

Hiç öğe yoksa tam boş durum mesajı **Çöp kutusu boş** şeklindedir. Beklenen satır yoksa çalışma alanını, sahiplikle ilgili izinleri, klasör sınırını, gizli öğe görünürlüğünü, aramayı, sayfa numarasını ve zamanlanmış saklama işleminin öğeyi kalıcı olarak silip silmediğini kontrol edin.

## Beklenen sonuç

Temizlik öncesinde her adayın adını, silme zamanını, çöp klasörünü ve izin verilen işlemini belirlemiş olursunuz. Geri yüklenen kayıtlar mevcut bir konuma döner. Kalıcı olarak silinen kayıtlar ve baytları kurtarma yolu olmadan kaldırılır.

## İlgili kılavuzlar

- [Silinen öğeleri geri yükleme](/files/restore-deleted)
- [Dosyaları kalıcı olarak silme](/files/permanently-delete-files)
