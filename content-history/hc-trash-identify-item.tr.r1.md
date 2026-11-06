---
{
  "articleId": "hc-trash-identify-item",
  "locale": "tr",
  "revision": 1,
  "title": "Doğru silinmiş öğeyi belirleyin",
  "summary": "Geri yüklemeden veya kalıcı silmeden silinen satırı tür, boyut, silinme zamanı, yükleyen, kaynak ve klasör bağlamıyla belirleyin.",
  "category": "files",
  "articleSlug": "trash-identify-item",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts ve apps/api/src/lib/files/purge.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "çöp kutusunda öğe belirleme",
    "Silinen öğeleri saklama ve temizleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "413ea96e5029635e00a06fb790efa1a55156682621dfda28dba46debe1cd69ea"
}
---
Silinen öğelerde aynı dosya adı tekrarlanabilir. İşlemden önce satırın mevcut üstverisini ve çöp kutusu kökü bağlamını kullanın. Mevcut web listesinde her silinen dosya için özel “ilk yol” alanı yoktur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" alt="Silindi’yi açma, ada göre filtreleme, görünen üstveriyi karşılaştırma ve doğrulanmış satırı seçmenin temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Belirleme akışı, mevcut Silindi tablosunun gerçekten gösterdiği alanları kullanır. <a class="workflow-map-full" href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Dosyalar altında **Silindi** seçin. Çöp kutusu sonuçları etkin sıralamayla listelenir. Zorunlu **Silindi** sütunu normal değiştirilme yerine `deleted_at` zamanını gösterir.
2. Ada göre arayıp liste görünümüne geçin. Gerektikçe Boyut, Tür, Uzantı, Yükleyen, Bölge, Kaynak, Sürüm, Paylaşımlar veya Yorumlar için **Sütunlar** menüsünü kullanın.
3. Önce **Silindi** zamanını ve boyutu karşılaştırın. Klasörde dosya sayısına bakın; alt öğeler silinmiş kök üzerinden temsil edilir.
4. Yükleyen ve Kaynak yalnızca destekleyici kanıttır. Kaynak, içeriği alan istemciyi anlatır; eski klasörü veya tam teslim zincirini değil.
5. Satır Live Photo fotoğrafıysa eşlikçi videonun da bulunduğunu kontrol edin. Tek satırı geri yüklemek/kalıcı silmek ile çifte birlikte işlem yapmak farklı eşleşme sonuçları doğurabilir.
6. Üstveri beklenen öğeyle eşleştikten sonra seçin. **Geri yükle** veya **Kalıcı olarak sil** öncesinde **N öğe seçildi** rozetini yeniden okuyun.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Klasör, ZIP ve PNG için Ad, Boyut, Oluşturulma tarihi, Silindi ve Kaynak sütunları bulunan Silindi tablosu." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görünen Silindi zamanı, tür simgesi, boyut ve kaynak benzer çöp kutusu kayıtlarını ayırmaya yardım eder. <a href="/screenshots/deleted-items-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Üstveri yetmiyorsa.** Güvenliyse belirsiz dosyayı geri yükleyip normal klasöründe inceleyin. Gerekirse yeniden silin. Yalnızca tekrarlanan ada bakıp kalıcı silmeyin; geri alınamaz.

## Beklenen sonuç

Türü, boyutu, silinme zamanı ve destekleyici üstverisi gereken öğeyle eşleşen tek doğrulanmış satırınız vardır. Silindi tablosunun ilk yolu gösterdiği yönünde desteksiz varsayım yapmazsınız.

## İlgili kılavuzlar

- [Silindi bölümünü inceleyin](/files/review-deleted-items)
- [Doğrulanmış içeriği güvenle geri yükleyin](/files/restore-deleted)
