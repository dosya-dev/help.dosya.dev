---
{
  "articleId": "hc-trash-verify-storage-release",
  "locale": "tr",
  "revision": 1,
  "title": "Kalıcı silmeden sonra depolamayı doğrulayın",
  "summary": "Çöp kutusunun kotadan sayıldığını doğrulayın. Bilinen öğeyi kalıcı silin; 60 saniyelik kota önbelleğinin geçersizleşmesine izin verip boşalan baytları kontrol edin.",
  "category": "files",
  "articleSlug": "trash-verify-storage-release",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts ve apps/api/src/lib/files/purge.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "çöp kutusunda boşalan depolamayı doğrulama",
    "Silinen öğeleri saklama ve temizleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "9902e4d11586814e0eae042456f9c9bc58e83534eec3de3c25b428293cdbcbc1"
}
---
İçeriği **Silindi** bölümüne taşımak `storage_used_bytes` değerini azaltmaz. Yalnızca tamamlanan kalıcı temizlik, saklanan dosya baytlarını kaldırıp çalışma alanı sayacından düşer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" alt="Depolamayı kaydetme, bilinen öğeyi kalıcı silme, tamamlanmasını bekleme ve boşalan kotayı kontrol etmenin temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Depolama kontrolü geri alınamaz işlemden önce başlar; önbellekteki kota raporlamasını dikkate alır. <a class="workflow-map-full" href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Çalışma alanının depolama miktarını ve gözden çıkarılabilir silinmiş dosyanın tam bayt boyutunu kaydedin. Klasör boyutu birçok alt öğeyi toplayabilir. En açık kontrol tek dosyayla olur.
2. Öğenin zaten **Silindi** bölümünde olduğunu doğrulayın. Uyarı şöyledir: `Items in the trash still count against your storage. Delete them permanently to free up space.`
3. **Kalıcı olarak sil** seçin. Geri alınamaz uyarısını okuyup onaylayın. Gereken içeriğin tek kopyasıyla bu testi yapmayın.
4. Başarı veya kısmi sonuç bildirimini bekleyin. Büyük klasör kabul edilmiş ama bitmemiş ilerleme döndürebilir. Tüm baytları gitmeden bütün geçişler tamamlanmalıdır.
5. Kalıcı temizleme bitince depolama görünümünü yenileyin. Sunucu önbellekteki çalışma alanı kotasını geçersiz kılar. Önbellekteki kota değerlerinin normal ömrü 60 saniyedir.
6. Yeni miktarı test sırasındaki diğer yükleme, geri yükleme, sürüm değişimi veya eşzamanlı temizliklerle karşılaştırın. Yuvarlanmış arayüz sayısı gözle görülür biçimde değişmiyorsa öğenin tam baytlarını kullanın.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Çöp kutusunun depolamadan sayıldığını ve alan açmak için kalıcı silinmesi gerektiğini açıklayan Silindi sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Ürün uyarısı, bu doğrulamanın sınadığı kota kuralını belirtir. <a href="/screenshots/deleted-items-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Sürüm depolaması önemlidir.** Kalıcı dosya temizliği, satırı ve dosyanın tüm kayıtlı sürüm nesnelerini kaldırır. Boşalan miktar listedeki güncel sürüm boyutunu aşabilir. Başarısız veya iptal edilen klasör temizliği bazı baytları serbest bırakıp kalanı çöp kutusunda tutmuş olabilir.

## Beklenen sonuç

Kalıcı silme bitip raporlama yenilenince kullanılan depolamaya silinen dosya ve sürümleri dâhil değildir. Yalnızca geri alınabilir silme miktarı azaltmaz. Kısmi klasör sonuçları yalnızca gerçekten kaldırılanı serbest bırakır.

## İlgili kılavuzlar

- [Silindi bölümünde kalanı inceleyin](/files/review-deleted-items)
- [Alanı boşaltmak yerine içeriği geri yükleyin](/files/restore-deleted)
