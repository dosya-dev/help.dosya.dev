---
{
  "articleId": "hc-trash-restore-original-location",
  "locale": "tr",
  "revision": 1,
  "title": "Öğeyi ilk konumuna geri yükleyin",
  "summary": "Dosya ve klasörü kayıtlı üst klasörüne geri yükleyin. Çalışma alanı köküne dönüşü anlayın; dosyanın klasörü hâlâ silinmişse o engeli giderin.",
  "category": "files",
  "articleSlug": "trash-restore-original-location",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts ve apps/api/src/lib/files/purge.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "çöp kutusundan ilk konuma geri yükleme",
    "Silinen öğeleri saklama ve temizleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "27b3742cf1c36e9064f781c08d81febe734fe2491e450e7d53f36b9285d58f59"
}
---
Geri yükleme normalde öğeyi kayıtlı üst klasöründe yeniden etkinleştirir. Klasörün eski üst klasörü artık mevcut değilse çalışma alanı köküne dönebilir. Tekil dosyalarda bu alternatif yoktur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" alt="Silinen öğeyi seçme, geri yükleme, köke dönüş mesajını okuma ve normal hedefini doğrulamanın temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Geri yükleme akışı, dosyaların ve klasörlerin farklı hedef kurallarını gösterir. <a class="workflow-map-full" href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Silindi** bölümünü açıp doğru çöp kutusu kökünü belirleyin. Silinen klasöre dâhil olan alt öğe, ayrı kök olarak değil üst klasörü üzerinden geri yüklenir.
2. Tek satırda **Geri yükle** veya birden fazla kökte toplu **Geri yükle** seçin.
3. Dosyada **Geri yüklendi — “[name]” geri yüklendi.** bildirimini bekleyin. Üst klasör hâlâ silinmişse önce onu geri yükleyin. Dosya uç noktası görünmez mevcut satır oluşturmak yerine 409 döndürür.
4. Klasör sonucunu dikkatle okuyun. İlk üst klasörü mevcut değilse dosya.dev **Kök (en üst düzey)** altına geri yükler; ilk klasörün de çöp kutusunda olduğunu açıkça belirtir.
5. Bildirilen hedefe gidin. Ad çakışmasında uygun numaralı klasör adı oluşabilir. Bildirimdeki adı kullanın.
6. Önbellekteki liste güncellenmediyse bir kez yenileyin. Öğenin açıldığını ve en üst düzey Silindi kaydı olarak görünmediğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Depolama saklama uyarısı altında kurtarılabilir dosya ve klasör satırları listeleyen Silindi görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Geri yükleme Silindi satırından başlar. Sonuç çalışma alanı kökünü veya çakışması çözülmüş klasör adını belirtebilir. <a href="/screenshots/deleted-items-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Depolama ve zamanlama.** Geri alınabilir silme baytları serbest bırakmadığından geri yükleme depolamaya yeni bayt eklemez. Arayüz, istek sürerken satırın geri yüklemesini devre dışı bırakır. Kullanım hesabını bozabilecek eşzamanlı denemeler önlenir.

## Beklenen sonuç

Mümkünse öğe kayıtlı üst klasöründe yeniden kullanılabilir olur. Üst klasörü mevcut olmayan klasör açık uyarıyla çalışma alanı köküne gelir. Dosya, silinmiş üst klasörü geri yüklenene kadar bekler.

## İlgili kılavuzlar

- [Kurtarılabilir Silindi kayıtlarını inceleyin](/files/review-deleted-items)
- [Standart geri yükleme akışını kullanın](/files/restore-deleted)
