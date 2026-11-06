---
{
  "articleId": "hc-archive-save-entry",
  "locale": "tr",
  "revision": 1,
  "title": "Arşiv kaydını dosya.dev'e kaydedin",
  "summary": "Uygun tek arşiv kaydını yeni dosya.dev dosyası olarak kaydedin. İzin verilen hedefi seçin. Boyut, izin, kota ve hata durumlarını öğrenin.",
  "category": "files",
  "articleSlug": "archive-save-entry",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-save.ts, apps/api/src/pages/api/files/[id]/archive/save.ts, apps/api/src/lib/files/download-gate.ts ve apps/api/src/lib/ingest/register.ts üzerinden yerel doğrulama yapıldı. Canlı ortam davranışı yeniden test edilmedi.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "arşiv kaydı kaydetme",
    "arşiv araçları",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5675d72e65a714ba8a87a4f0ccde5d32ef8f7228c0fba3c6297706594d26c93"
}
---
**dosya.dev'e kaydet**, uygun tek arşiv kaydını aynı çalışma alanına normal bulut dosyası olarak çıkarır. Kaydı kaynak arşivden kaldırmaz. Aynı adlı dosya varsa yeni öğenin adına çakışmayı önleyen bir ek getirilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" alt="Seçili kayıt, hedef seçici ve kaydedilen dosya.dev dosyasıyla arşivden buluta çıkarma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Doğruladığınız tek kaydı seçin. İzin verilen bulut klasörünü belirleyip kaydetme işleminin döndürdüğü adı kontrol edin. Ekran görüntüsü İngilizce arayüzü gösterir. <a class="workflow-map-full" href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Gereksinimler

Kaynak arşiv görüntülenebilir olmalı ve kayıt indirmede kullanılan veri kopyalama denetiminden geçmelidir. Arşivin salt görüntüleme kilidi veya engellenen üst klasör, çıkarmayı engeller. Bu yol, rolün `download_files` iznini ayrıca gerektirmez. Kaydetmek için çalışma alanında **Dosya yükle** erişimi gerekir. Klasörle sınırlı üyeler yalnızca kendilerine atanan başlangıç klasörü içindeki hedefi seçebilir, çalışma alanı kökünü seçemez. Hedef mevcut, görünür ve içerik kabul eder durumda olmalıdır. Tam kilitler ve kilitli WordPress yedek klasörleri yazmayı reddeder.

Seçilen kayıt STORE veya DEFLATE kullanmalı, parolalı olmamalı ve 4 GiB'yi aşmamalıdır. Planınız, erişim bilgisinin dosya boyutu ilkesi, kalan depolama kotası, veri çıkışı kotası ve eşzamanlı aktarım sınırı daha düşük bir sınır getirebilir.

## Adımlar

1. Arşivi açıp istediğiniz satırı bulun. Görünen adı ve sıkıştırılmamış boyutu beklediğiniz içerikle karşılaştırın.
2. Dosyayı seçip işlem çubuğunda **dosya.dev'e kaydet** seçeneğini seçin.
3. **Klasöre kaydet** penceresinde izin verilen hedefe gidip **Buraya kaydet** seçeneğini seçin. Kök seçimi yalnızca üyeliğiniz klasörle sınırlı değilse geçerlidir.
4. **dosya.dev'e kaydedildi** bildirimini bekleyin. Ayrıntı metninde, varsa çakışma ekiyle birlikte hedefte kaydedilen gerçek ad gösterilir.
5. Hedef klasörü açıp yeni öğeyi önizleyin. Dosyaya güvenmeden önce dönen boyutu ve içeriği arşiv kaydıyla karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Çıkarılan dosya.dev dosyasını seçili arşiv kaydının önizlemesiyle karşılaştırmak için kaydedilmiş örnek görsel." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Çıkardıktan sonra yeni saklanan öğeyi önizleyin. Böylece başarılı kayıt işlemini içerik düzeyinde de doğrulayın. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Hata ve kurtarma

**You don't have upload permission in this workspace**, rol değişikliği gerektirir. **Destination folder not found**, seçilen klasörün kaldırılmış, gizlenmiş veya erişilemez olduğunu belirtir. Seçiciyi yeniden açıp mevcut hedefi seçin. Kilitli hedef `folder_locked` ret yanıtı döndürür. **This entry is larger than 4 GiB. Download the archive to extract it.**, başka bulut klasörü seçerek giderilemez.

Sunucu, akış sırasında bildirilen kayıt uzunluğunu doğrular. **This entry's data does not match its declared size; the archive is malformed.**, düzeltilmiş kaynak arşiv gerektirir. **Could not write the extracted file to storage**, kayıt işleminin tamamlanmadığını gösterir. Hizmet kısmi nesneyi kaldırmayı dener. Bu nedenle yeniden denemeden önce hedefi doğrulayın.

Arayüz açısından tek kayıt kaydetme bölünmez bir işlemdir. Başarılı yanıt yeni dosyayı oluşturur ve arşivden çıkarma üstverisiyle `file_uploaded` etkinliği kaydeder. Kaynak arşiv bozulmadan kalır. Kaydedilen kopyayı daha sonra kaldırırsanız normal çöp kutusu ve saklama davranışı bu ayrı dosyaya uygulanır.

Klasör veya **Tümünü dosya.dev'e kaydet** için rolünüzde **Klasör oluştur** izni de gerekir. İstemci en fazla 500 uygun dosyayı işler. Kapsayıcı klasör ve alt klasörleri oluşturup kayıtları sırayla kaydeder. İptal, sonraki dosyadan önce durdurur. Oluşturulmuş klasörler ve dosyalar kalır. Parolalı veya desteklenmeyen kayıtlar atlanır. Sonraki kayıtta hata olduğunda önceki başarılar geri alınmaz.

## Beklenen sonuç

Seçilen kayıt, izin verilen hedef klasörde bağımsız dosya.dev dosyası olarak görünür. Güvenli ada ve bildirilen bayt sayısına sahiptir. Arşiv ve sürümleri değişmez.

## İlgili rehberler

- [Arşivleri inceleme](/files/archive-preview)
- [Dosyaları önizleme](/files/preview-files)
