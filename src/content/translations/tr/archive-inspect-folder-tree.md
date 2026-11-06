---
{
  "articleId": "hc-archive-inspect-folder-tree",
  "locale": "tr",
  "revision": 1,
  "title": "Arşivin klasör ağacını inceleyin",
  "summary": "Arşiv ağacını güvenle genişletin. Türetilmiş klasörleri, temizlenmiş yolları ve listeleme sınırlarını öğrenin. Aradığınız kaydı açmadan önce filtreleyin.",
  "category": "files",
  "articleSlug": "archive-inspect-folder-tree",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/lib/zip/central-directory.ts ve apps/api/src/lib/container/iso/directory.ts üzerinden yerel doğrulama yapıldı. Canlı ortamdaki arşiv indeksleme davranışı yeniden test edilmedi.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "arşiv klasör ağacı inceleme",
    "Arşiv inceleme ve çıkarma ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "7d2b858ec73690b910b980935561e2a3676d837e54aea0277dfc11d9e271bb69"
}
---
Arşiv görüntüleyicisi dizin kayıtlarından güvenli bir ağaç oluşturur. Klasörler başlangıçta kapalıdır. Açıkça kaydedilmiş klasörlerin yanı sıra iç içe kayıt yollarından türetilen üst klasörleri de gösterebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" alt="Arşiv ağacını inceleme: arşivi açın, klasörleri birer düzey genişletip kayıtları filtreleyin. Kayıt açmadan önce temizlenmiş tam yolu doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Arşiv ağacını inceleme: arşivi açın, klasörleri birer düzey genişletip dönen kayıtları filtreleyin. Bir kaydı açmadan önce temizlenmiş tam yolu doğrulayın. Ekran görüntüsü İngilizce arayüzü gösterir. <a class="workflow-map-full" href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

### Başlamadan önce

- Tarayıcı görüntüleyicisi ZIP ve `.iso` veya `.img` uzantısıyla saklanan ISO 9660 içeriğini tanır. EPUB ve CBZ için ayrı okuyucular kullanılır.
- Listeleme sırasında kayıtların içeriği çıkarılmaz. Arşiv dizininin ilgili aralıkları okunur. İnceleme salt okunur bir işlemdir.
- Seçili dosya sürümünü doğrulayın. İndeks yanıtları 3.600 saniye özel önbellekte saklanabilir. Sürüm numarası isteğe dahildir.

## Adımlar

1. **Dosyalar** sayfasından arşivi açın. Kayıt sayısı, arşiv boyutu ve kapsayıcı türünün **Arşiv içeriği** üzerinde görünmesini bekleyin.
2. İlk klasörü genişletin. Birer düzey ilerleyin. Klavye odağı klasör satırındayken Enter veya Boşluk tuşunu kullanabilirsiniz.
3. En uçtaki kaydı seçmeden önce üst yol parçalarının tümünü karşılaştırın. Ağaçta klasörler dosyalardan önce sıralanır. Adlar büyük/küçük harf ayrımı olmadan doğal sırayla karşılaştırılır. Böylece `2` ve `10` gibi sayılar doğru sırada görünür.
4. Uzun ağaçlarda **Kayıtları filtrele** alanını kullanın. Filtre, eşleşmeleri göstermek için gereken üst klasörleri açar. Ancak yalnızca sunucudan dönen kayıtlarda arama yapar.
5. İstediğiniz dosya kaydını seçin. Önizleme, indirme veya kaydetmeden önce tam konumunu, boyutunu ve kullanılabilirlik işaretini doğrulayın.


### Yollar nasıl gösterilir?

Ters eğik çizgiler `/` biçimine dönüştürülür. Boş, `.` ve `..` yol parçaları atılır. Görünen adlardan denetim ve çift yönlü biçimlendirme karakterleri çıkarılır. Bu nedenle arşivde ayrı dizin kaydı olmasa bile türetilmiş bir klasör görünebilir. Kayıt işlemleri sunucunun verdiği sayısal indeksi kullanır. Gösterilen yol açıklama içindir, yerel çıkarma hedefi değildir.

ZIP ve ISO dizinlerinin işlenmesi 20.000 kayıt ve 16 MiB dizin verisi sınırında durur. Çözümlenen adlar toplam 2 MiB ile sınırlıdır. ISO taramasında en fazla 400 dizin okunabilir. **Showing the first X of Y entries**, dönen ağacın eksik olduğunu belirtir. **Bu arşiv listelenemeyecek kadar büyük.**, özgün dosyayı indirip güvenilir bir yerel arşiv aracı kullanmanız gerektiğini gösterir.

## Beklenen sonuç

Genişlettiğiniz satırlarda istediğiniz kaydı temizlenmiş tam yolundan belirleyebilirsiniz. Düğümleri genişletmek, filtrelemek ve seçmek tek başına dosya çıkarmaz veya kaynak nesneyi değiştirmez.

## İlgili rehberler

- [Dosya çıkarmadan önce arşivi inceleme](/files/archive-preview)
- [İç içe arşiv yollarını inceleme](/files/archive-review-nested-paths)
