---
{
  "articleId": "hc-trash-retention",
  "locale": "tr",
  "revision": 1,
  "title": "Otomatik çöp kutusu saklamasını anlayın",
  "summary": "Ücretsiz/ücretli planda çöp kutusunun ne zaman günlük kalıcı temizliğe uygun olduğunu, plan değişimlerinin süre ve depolama etkisini, kurtarmanın ne zaman bittiğini öğrenin.",
  "category": "files",
  "articleSlug": "trash-retention",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.unit.test.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/files/purge.ts, apps/cron/src/index.ts, apps/cron/wrangler.jsonc, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts ve apps/api/src/pages/api/folders/[id]/index.ts ile kaynak incelemesi yapıldı. Sahibin geçerli planına göre 7/30 gün, günlük sınırlı tarama, geri yüklemeyle yarış kontrolü, önce boş yaprak klasörleri kaldırma, kota davranışı, elle geri alınamaz silme ve geri yükleme sınırları doğrulandı. Yalnızca yerel kaynak/testler; üretimde cron çalışması gözlenmedi.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "çöp kutusu saklama",
    "çöp kutusu ve geri yükleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "16a481ec0ee6894eda964c30d30bc98b50d622af3e8cdc8bac3526d10b8c726e"
}
---
dosya.dev eski çöp kutusunu çalışma alanı sahibinin geçerli planına göre otomatik temizler: Ücretsiz planda yedi, ücretlide 30 gün. Yaş, öğenin `deleted_at` zamanında başlar. Temizlemek kurtarmayı kalıcı olarak bitirir; arşiv katmanı değildir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-retention-workflow-map-2026-10-14.webp" alt="Ücretsiz planda yedi, ücretlide 30 gün sonra uygunluğu, günlük temizliği ve geri yüklemenin sonunu gösteren çöp kutusu saklama çizelgesi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Uygunluğu sahibin geçerli planı ve kayıtlı silinme zamanıyla tahmin edin. Günlük tarama öğeyi kalıcı olarak silemeden geçerli süre içinde geri yükleyin. <a class="workflow-map-full" href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Doğru çalışma alanında **Dosyalar → Silindi** bölümünü açın. Kenar çubuğu kaydı **Kendi dosyalarını sil** veya **Herhangi bir dosyayı sil** gerektirir.
2. Liste görünümünde **Silindi** tarihini bulun. Göreli değer yeterince kesin değilse **Sütunlar** altında **Tam tarihler** seçeneğini açın.
3. Abonelik durumu ve ek süre dâhil sahibin geçerli planını belirleyin. Geçerli ücretli özellik hakkı 30 gün, Ücretsiz sayılan sahip yedi gün kullanır.
4. Kayıtlı silinme zamanından sayın. Sunucu geçerli eşikten eski satırları seçer. Uygunluk takvim gününün başında değil, tam yedi veya 30 günlük süre sonunda başlar.
5. Gereken öğeleri temizliğe uygun hâle gelmeden geri yükleyin. Dosyada veya çöp kutusu klasör kökünde **Geri yükle** seçin. Çöp kutusunun baytları sayılmaya devam ettiğinden geri yükleme depolama kullanımını korur.
6. Hemen alan gerekiyor ve veri gözden çıkarılabiliyorsa **Kalıcı olarak sil** seçin. Onayı okuyup yalnızca bağımsız kopyayla devam edin. Elle temizlik, otomatik süreden önce kurtarmayı bitirebilir.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Plana göre temizlenmeden önce öğenin silinme zamanını incelemek için dosya.dev Silindi görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Saklama süresi silinme damgasıyla başlar. Dosya değiştirilme, yükleme ve son görüntülenme zamanları silme son tarihini belirlemez. <a href="/screenshots/deleted-items-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Üretim zamanlayıcısı temizliği günlük çağırır. Uygunluk tam dakikasında silineceği sözü değildir. İş sınırlı toplu grupları işler, başarısızları sonraki çalışmalarda dener; birikmiş iş bırakabilir. Plan süresini en geç güvenli geri yükleme aralığı sayın. Sonrasında garantili ek süre beklemeyin.

Plan, tarama sırasında değerlendirilir. İptal tanınmış ek süre içindeyse ücretli sayılır. Sahip Ücretsiz olduğunda, ücretli dönemde silinmiş olsa bile yedi günden eski çöp kutusu sonraki çalışmaya uygun olabilir. Yükseltmek henüz temizlenmeyen satırlara 30 gün uygulayabilir; kaldırılmış nesneleri kurtaramaz.

Dosyalar temizlenmeden hemen önce yeniden kontrol edilir. Geri yükleme yarışı kazanıp satır artık çöp kutusunda değilse temizlik atlar. Kalıcı temizlik ortak yolla dosya verisini, saklanan sürümleri ve ilgili üstveriyi kaldırır; çalışma alanının depolama kullanımını azaltır. İlk silmenin geçersiz kıldığı paylaşım bağlantılarını yeniden oluşturamaz.

Klasör ancak içeriği gittikten sonra kaldırılır. Otomatik iş önce uygun boş yaprakları siler. Derin ağaç ardışık günlük çalışmalarda kaybolabilir. Üyeye kök atanmış klasör, kapsamı sessizce değiştirmek yerine bilerek korunur. Klasöre sınırlandırılmış API anahtarları, uygun klasör sonunda kalıcı silinince kaldırılır.

Mevcut **Silindi** sayfasının uyarısı, çöp kutusunun depolamayı kullanmaya devam ettiğini söyler. Çalışma alanı doluysa temizlik gerçekten başarılı olana kadar beklemek kotayı dolu tutar. Alanı daha erken boşaltmak için kullanıcının kontrolündeki yol kalıcı silmedir.

## Beklenen sonuç

Ücretsiz sahipte yedi, ücretli sahipte 30 gün sonra çöp kutusu temizliğe uygun olur. Günlük sınırlı iş, süresi gelen içeriği kalıcı kaldırır. Öncesinde izinli üyeler ikinci kota kullanımı eklemeden geri yükleyebilir.

## İlgili kılavuzlar

- [Silinen öğeleri geri yükleyin](/files/restore-deleted)
- [Dosyaları kalıcı olarak silin](/files/permanently-delete-files)
