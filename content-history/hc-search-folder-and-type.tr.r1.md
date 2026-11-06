---
{
  "articleId": "hc-search-folder-and-type",
  "locale": "tr",
  "revision": 1,
  "title": "Klasör kapsamını dosya türü filtresiyle birleştirin",
  "summary": "Güncel klasör yolunu Dosyalar kenar çubuğundaki tür görünümü ve yerel aramayla birleştirin. Görseller, Videolar ve Belgeler’in ne zaman tüm klasörleri kapsadığını ayırt edin.",
  "category": "files",
  "articleSlug": "search-folder-and-type",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/files-params.ts ve apps/web/src/lib/files-request.ts kaynakları yerelde incelendi. Canlı işleyiş denenmedi; bu sürüm yayımlanmayı bekliyor. Arama alanı etiketiyle ilgili dar kapsamlı düzeltme, 2026-10-22 tarihinde apps/web/src/pages/files.tsx ve apps/web/src/components/library/library-view.tsx üzerinden kontrol edildi: kitaplık görünümlerinde türe özgü arama yer tutucusu, olağan klasör görünümünde Dosya arayın kullanılır. 4. adım artık tüm görünümlerde aynı yer tutucunun olduğunu iddia etmeden güncel görünümün arama alanını belirtir. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı arama yapılmadı.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "klasör ve türe göre arama",
    "gelişmiş dosya arama ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "802316ca2bedc13689deaad0244d740d048e51e554049f0860c6b7a619a81759"
}
---
Klasör ve türle daraltma, genel Arama sonuçları sayfasında değil, web **Dosyalar** sayfasında yapılır. Dosyalar URL’si klasörü, filtreyi, sorguyu ve sayfayı açık görünüm durumu olarak taşır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" alt="Klasör ve tür akışı: hedef gezinti yolunu açın, çalışma alanı genelindeki medya kitaplıklarını hesaba katın, görünen yolu veya tüm klasörler etiketini inceleyip yalnızca doğru kapsamdaki sonucu açın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Klasör ve tür akışı: hedef gezinti yolunu açın, çalışma alanı genelindeki medya kitaplıklarını hesaba katın, görünen yolu veya tüm klasörler etiketini inceleyip yalnızca doğru kapsamdaki sonucu açın. <a class="workflow-map-full" href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Olağan sunucu filtresi, klasörler arasında gezinirken korunur. **Görseller**, **Videolar** ve **Belgeler**, bilerek tüm klasörleri kapsayan kitaplık görünümleridir. Başlıklarında **tüm klasörler** yazar. Eski klasör parametresi yalnızca kitaplıktan çıkınca o klasöre dönmek için korunur.

## Adımlar

1. **Dosyalar** bölümünü açıp gezinti yoluyla aramak istediğiniz klasöre gidin.
2. Kenar çubuğundan tür satırını seçin. Klasörün hâlâ sınır oluşturduğunu varsaymadan önce ana başlığı okuyun.
3. **Görseller**, **Videolar** veya **Belgeler** için açıkça belirtilen **tüm klasörler** kapsamını kabul edin ya da gerçek klasör listesi için **Tümü** seçeneğine dönün.
4. Güncel görünümün arama alanına dosya adının kökünü yazıp 300 ms süren URL güncellemesini bekleyin.
5. Gezinti yolunu veya kitaplığın **tüm klasörler** etiketini etkin kenar çubuğu satırıyla birlikte inceleyin.
6. Sonucu yalnızca görünen kapsamı ve dosya türü amaçladığınız işe uyduğunda açın.

**Silindi** görünümüne girmek veya oradan çıkmak güncel klasörü temizler; çöp kutusundaki klasörlerin anlamı farklıdır. Grup açmak hem klasörü hem filtreyi temizler; gruplar düz koleksiyonlardır. Sorgu veya gezinme durumu değiştiğinde sayfa numaraları sıfırlanır.

## Beklenen sonuç

Sonuç listesi, Dosyalar sayfasının görünür biçimde belirttiği kapsamı yansıtır. Olağan klasör listesi gezinti yolunda kalır; kitaplık türü ise tüm klasörlerde aradığını doğru biçimde bildirir.

## İlgili kılavuzlar

- [Dosyaları arayın](/files/search-files)
- [Aramayı dosya türüne göre filtreleyin](/files/search-file-type)
