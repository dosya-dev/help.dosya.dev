---
{
  "articleId": "hc-clear-file-selection",
  "locale": "tr",
  "revision": 1,
  "title": "Çoklu dosya seçimini temizleyin",
  "summary": "Dosyalar toplu işlem çubuğundan tüm dosya ve klasör seçimlerini temizleyin. Otomatik seçim sıfırlamalarını öğrenin ve eski öğeleri işleme taşımayın.",
  "category": "files",
  "articleSlug": "clear-file-selection",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/hooks/use-files-listing.ts, apps/web/src/lib/files-request.ts ve apps/web/src/lib/library-request.ts üzerinden kaynak kod yerelde incelendi. Seçim akışı üretimdeki Dosyalar sayfasında denenmedi.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "dosya seçimini temizleme",
    "toplu dosya işlemleri",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "2096885fd11a1cba87f47c0703f116210778ac6ad14a475b1497f28ac8c4f9cc"
}
---
Tarayıcıdaki Dosyalar sayfası seçili dosya ve klasör kimliklerini istemci belleğinde tutar. **Temizle** API çağırmadan iki kümeyi de boşaltır. Saklanan nesne veya sunucu işi değişmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" alt="Seçili öğe rozetiyle tüm dosya ve klasör vurgularını kaldıran Temizle düğmesini gösteren Dosyalar toplu işlem çubuğu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Toplu işlem çubuğundaki Temizle kontrolünü kullanın. Rozetin ve tüm seçim vurgularının kaybolduğunu doğrulayın. <a class="workflow-map-full" href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Tarayıcıdaki Dosyalar sayfasını kullanın. Anlatılan toplu işlem çubuğu web kontrolüdür.
- Tam sıfırlamayı doğrulayabilmek için temizlemeden önce **3 öğe seçildi** gibi rozeti denetleyin.
- Silme veya başka işlem için onay penceresi zaten açıksa önce onu iptal edin. Seçimi temizlemek başlamış isteği geri almaz.

## Adımlar

1. Vurgulanan satırları veya kartları bulun. Klasör ve dosyalar aynı seçim sayısına eklenir.
2. Toplu işlem çubuğunda **Tümünü seç** yanında **Temizle** seçin.
3. Çubuğun 140 ms kapanma animasyonunu veya hareket azaltma açıkken anında kapanmasını bekleyin.
4. Seçim rozetinin kaybolduğunu doğrulayın. Her onay kutusu, halka veya vurgulu satır normal durumuna dönmelidir.
5. Sonraki seçime sıfırdan başlayın.

Çalışma alanı, klasör, filtre, grup, arama metni, sıralama, normal liste sayfası, kitaplık türü veya kitaplık sırası değişince seçim otomatik temizlenir. Arka plandaki veri yenilemesi, yalnız satırlar değişti diye devam eden seçimi silmez.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Seçim temizlendikten sonra kart, klasör veya dosya satırı işaretli kalmadığını doğrulamak için kullanılan Dosyalar genel görünümü." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Boş seçim Dosyalar görünümünü değiştirmez. Toplu işlem çubuğunu etkileşimden çıkarır. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Mevcut seçim sayısı sıfır olur. Toplu işlem çubuğu kapanır ve kullanılamaz. Toplu işlem uç noktasına istek gitmez. Dosyalar, klasörler, favoriler, gruplar, sürümler ve depolama toplamları değişmez.

Temizleme yalnız yerel arayüz sıfırlaması olduğundan geri alma kaydı yoktur. Yanlışlıkla temizlediyseniz gereken öğeleri yeniden seçin.

## Sorun giderme

**Temizle görünmüyor.** Toplu işlem çubuğu en az bir onay kutusu veya değiştirici tuşla tıklama seçimi yapıldıktan sonra görünür. Vurgulanan öğe yoksa temizlenecek bir şey kalmamıştır.

**Çubuk kapanırken eski sayı kısa süre görünüyor.** Etiketin bir anlığına sıfır göstermemesi için bileşen 140 ms kapanma süresince son sayısını bilerek korur. Seçim boşaldığında tıklanamaz.

**Toplu işlem devam etti.** Temizle, zaten gönderilmiş taşıma, silme, geri yükleme veya arşiv işini iptal etmez. İşlemin sonuç bildirimini okuyup etkilenen klasörü yenileyin.

## İlgili kılavuzlar

- [Dosyaları düzenleyin](/files/organize-files)
- [Dosyaları taşıyın ve yeniden adlandırın](/files/move-and-rename)