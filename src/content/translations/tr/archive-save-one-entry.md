---
{
  "articleId": "hc-archive-save-one-entry",
  "locale": "tr",
  "revision": 1,
  "title": "Bir arşiv kaydını dosya.dev'e kaydedin",
  "summary": "Uygun tek arşiv kaydını bağımsız dosya.dev dosyası olarak kaydedin. Hedef, kota, 4 GiB, izin ve kısmi etki kontrollerini öğrenin.",
  "category": "files",
  "articleSlug": "archive-save-one-entry",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/save.ts, apps/api/src/lib/container/refusals.ts, apps/web/src/components/folder-picker-dialog.tsx ve apps/api/src/lib/ingest/register.ts üzerinden yerel doğrulama yapıldı. Canlı ortamda kaydetme yeniden test edilmedi.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "tek arşiv kaydı kaydetme",
    "Arşiv inceleme ve çıkarma ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "290bd67fc61144cc4853e4366ea831c1f5b1f3da98a55992c6b50c11aa42e129"
}
---
**dosya.dev'e kaydet**, bir arşiv kaydını yeni ve bağımsız bulut dosyasına kopyalar. Kaynak arşivi değiştirmez. Yeni dosya depolama kotanızdan yer kullanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" alt="Arşiv kaydetme: uygun tek kaydı ve hedefi seçin, Buraya kaydet ile onaylayın. Bağımsız dosyayı ve varsa ad çakışması ekini doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Arşiv kaydetme: uygun tek kaydı ve hedefi seçin. **Buraya kaydet** ile onaylayın. Bağımsız dosyayı ve varsa ad çakışması ekini doğrulayın. Ekran görüntüsü İngilizce arayüzü gösterir. <a class="workflow-map-full" href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

### Başlamadan önce

- Kaynak arşivi görüntüleme erişimi ve hedef klasöre yükleme izni gerekir.
- Kayıt klasör değil dosya olmalıdır. Şifrelenmiş ZIP kayıtları ve Store veya Deflate dışındaki sıkıştırma yöntemleri reddedilir.
- Kaydedilen tek kayıt 4 GiB'yi aşamaz. Çalışma alanında yeterli kota olmalı, dosya adı ve boyutu ilkelere uygun olmalıdır.

## Adımlar

1. **Dosyalar** sayfasında arşivi açın. **Arşiv içeriği** altında tam olarak istediğiniz uygun satırı seçin.
2. Temizlenmiş adını, tam klasör konumunu ve sıkıştırılmamış boyutunu inceleyin. Görüntüleyici varsa önce önizleyin.
3. **dosya.dev'e kaydet** seçeneğini seçin. **Klasöre kaydet** penceresinde istediğiniz erişilebilir hedefe gidin.
4. Klasörü seçip **Buraya kaydet** düğmesine basın. Yalnızca klasör seçmek kopyalamayı başlatmaz.
5. Oluşturma yanıtını bekleyin. Hedefi **Dosyalar** sayfasında açıp dönen dosya adını, bayt cinsinden boyutunu ve önizlemeyi kaynak kayıtla karşılaştırın. Çakışmada mevcut dosyanın yeni sürümü oluşturulmaz. Ad önce `name (2).ext`, sonra `name (3).ext` olur.


### Ret nedenleri ve kurtarma

**This entry is password-protected.**, 409 ret yanıtıdır. Desteklenmeyen sıkıştırma 415, bozuk arşiv 422 döndürebilir. 4 GiB'den büyük kayıt 413 döndürür. Hedef hataları yükleme izninden, kilitli veya gizli yoldan, dosya adı kurallarından, boyut sınırlarından veya yetersiz çalışma alanı kotasından da kaynaklanabilir.

İstek kayıt işleminden önce başarısız olursa yeni dosya görünmemelidir. Kayıt, seçili hedef klasörü korur. Kullanımdaki bir adla çakışırsa uzantıdan önce sayısal ek kullanılır. 50 çakışmadan sonra kısa dosya kimliği eklenir. Kesilen bağlantıdan sonra yanıt belirsizse yeniden denemeden önce hedefi yenileyip istediğiniz adı arayın. Tamamlanan isteği tekrarlamak başka bağımsız dosya oluşturabilir. Kaydedilen kopyayı daha sonra silmek ayrı bir çöp kutusu işlemidir.

**Tümünü dosya.dev'e kaydet** işleminden farklı olarak tek kayıt işlemi, bir sayısal indeksi işlediğinden klasörün 500 dosya sınırına tabi değildir. Kaydedilen kopyanın normal erişimi artık arşive bağlı değildir.

## Beklenen sonuç

Seçilen hedefte, içeriği ve boyutu kayıtla eşleşen tek bağımsız dosya bulunur. Adında çakışma eki olabilir. Özgün ZIP, ISO veya IMG yerinde kalır. Kısaltılmaz, yeniden adlandırılmaz veya çıkarılmış olarak işaretlenmez.

## İlgili rehberler

- [Arşivden dosya kaydetme](/files/archive-save-entry)
- [Dosya çıkarmadan önce arşivi inceleme](/files/archive-preview)
