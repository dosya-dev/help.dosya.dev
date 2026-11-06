---
{
  "articleId": "hc-download-retry-prepared-archive",
  "locale": "tr",
  "revision": 1,
  "title": "Başarısız arşiv indirmesini yeniden deneyin",
  "summary": "İndirme hata verirse Dosyalar’da ilk seçimi yeniden yapıp yeni ZIP akışı başlatın. Yeniden açılacak, süreli hazır arşiv işi tutulmaz.",
  "category": "uploading",
  "articleSlug": "download-retry-prepared-archive",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde yerel kaynaklar incelendi; bu revizyon için üretim davranışı test edilmedi. Doğrulanan kaynaklar: apps/web/src/lib/archive-download.ts; apps/web/src/pages/files.tsx; apps/web/src/pages/files.download.test.tsx; apps/api/src/pages/api/files/download-archive.ts.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "arşiv indirmeyi yeniden deneme",
    "indirmeye hazırlık ve doğrulama",
    "dosya.dev yardım",
    "dosya yükleme"
  ],
  "sourceRevision": 5,
  "sourceHash": "81b69200ece67f48f7fa7378ef7706ddb483fb6fc28828304fb1674e0b63977c"
}
---
dosya.dev ZIP’i doğrudan tarayıcıya akışla iletir. Kayıtlı hazırlık işi, yeniden kullanılabilir tamamlanma sayfası veya arşiv süresi sayacı yoktur. Sekme hata verirse veya aktarım başarısız olursa canlı Dosyalar görünümüne dönüp güncel seçim gönderin.

300 kimliği aşan seçimler en fazla 300 kimliklik parçalara bölünür. Tek işlem en fazla 20 ZIP indirmesi başlatır. Klasör ve dosya kimlikleri ayrı gruplandığından parça sayısı, toplam kimlik sayısını 300’e bölerek bulduğunuzdan fazla çıkabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" alt="Arşiv indirmeyi yeniden deneme haritası: kaydedilen hata, daha küçük güncel seçim, 11,6 saniyeye kadar süren otomatik parça başlatma ve yalnız sayılarla hata incelemesi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Daha küçük seçimden yeni akış başlatın, otomatik dizinin sonuçlanmasını bekleyin ve ZIP içeriklerini karşılaştırın. Hata kaydı parçaları değil sayıları belirtir. <a class="workflow-map-full" href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Yeniden denemeden tam yanıtı not edin. Hata sekmesini kapatın veya başarısız tarayıcı aktarımını iptal edin.
2. **Dosyalar** bölümünde ilk klasörü açın. Seçim, hâlâ var olan ve rolünüzün şimdi görebildiği öğeleri içersin.
3. Kaynak satırları yeniden seçin. Önceki yanıt 10.000 kayıt veya 5 GiB sınırını belirttiyse daha küçük klasör/gruplara bölün.
4. **ZIP olarak indir** seçeneğini bir kez seçin. dosya.dev 20’den fazla tarayıcı indirmesini reddederse daha az kimlik seçin; küçük grup bitince tekrarlayın.
5. Bölünmüş seçimde tarayıcının otomatik dizisini bekleyin. Parçalar 400 milisaniye arayla başlar; son gizli çerçeve başladıktan dört saniye sonra sonuçlanır. Bu süre `(N - 1) × 400 ms + 4 s`, yani 20 parçada yaklaşık 11,6 saniyedir.
6. Tarayıcı listesini kontrol edip tamamlanan her ZIP’in içeriğini seçimle karşılaştırın. Bir parça hata verirse dosya.dev yalnız sayıları bildirir. Eksiği belirlemek için bilerek daha küçük, kapsamı belli bir alt kümeyi yeniden deneyin.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Dosyalar seçim çubuğunda iki öğe seçili; yeni arşiv akışı başlatan ZIP olarak indir düğmesi görünür." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Dosyalar’da seçimi yeniden yapıp <strong>ZIP olarak indir</strong> kullanın. Önceki tarayıcı aktarımı kayıtlı bir dosya.dev arşiv işi değildir. <a href="/screenshots/download-multi-select-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Kabul edilen her parça yeni tarayıcı indirmesi olur. Tek parçada **ZIP dosyanız tarayıcı tarafından hazırlanıyor.**, birkaç parçada **Tek dosya için çok fazla öğe var. N ZIP dosyası olarak indiriliyor.** bildirimi görünür.

**Bu seçim N ayrı indirme gerektiriyor. Tek işlemde en fazla 20 indirme başlatılır.** istemci reddidir; seçili satırları azaltın. **N indirmeden X tanesi başlatıldı** iletisi en az bir arşiv parçasının indirme yerine hata gösterdiğini belirtir. Sonuç kaydı başarısız parçayı veya kaynak kimlikleri belirtmez. Tamamlanan ZIP içeriklerini ilk seçimle karşılaştırın veya bilerek daha küçük, kapsamı belli gruplar deneyin. Yeniden başlatmak başka tam ZIP oluşturabilir; yerel yinelenenleri ancak açıp karşılaştırdıktan sonra kaldırın.

## İlgili kılavuzlar

- [Dosyalar’dan yeni indirme başlatın](/uploading/download-files)
- [İndirilen dosya.dev ZIP arşivini doğrulayın](/uploading/verify-downloaded-archive)
