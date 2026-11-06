---
{
  "articleId": "hc-download-selection-archive",
  "locale": "tr",
  "revision": 1,
  "title": "Seçili dosyaları ZIP arşivleri olarak indirin",
  "summary": "Karma dosya seçiminde ZIP olarak indir kullanın. Birden fazla arşivin ne zaman oluştuğunu öğrenin; boyut, sayı ve izin hatalarını giderin.",
  "category": "uploading",
  "articleSlug": "download-selection-archive",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Seçim kontrolleri, parçalama, iletiler ve arşiv akışı apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts ve apps/api/src/pages/api/files/download-archive.ts kaynaklarında doğrulandı. Yalnız yerel kaynak kodu kanıtı kullanıldı; üretime istek yapılmadı. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts ve apps/api/src/lib/workspace-do/repo/gates.ts doğrulandı. ZIP kişisel üst klasör erişimini kabul eder; kendi view_only/full_lock modu olan dosyayı her zaman dışlar. Önizleme kilidini açmak kayıtlı modu değiştirmez. İlk tam inceleme tarihi korundu; üretimden indirme yapılmadı.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "seçili dosyaları indirme",
    "ZIP indirme",
    "birden fazla ZIP indirmesi",
    "bulut dosyası indirme"
  ],
  "sourceRevision": 7,
  "sourceHash": "c2c552bd418a37fdb38a8d07639e679570ff45859331eb335528f218053470f5"
}
---
Seçili dosya veya klasörleri yerel indirme halinde almak için **ZIP olarak indir** kullanın. dosya.dev tüm ZIP’i sayfa belleğinde oluşturmak yerine her arşivi tarayıcıya akışla iletir.

Kontrol yalnız çalışma alanı rolünüzde **download_files** izni varsa görünür. Arşivde kilitli ve gizli içerik açığa çıkarılmaz: indiremediğiniz dosya veya alt ağaç adı açıklanmadan çıkarılır. Uygun içeriklerini seçmeden erişmeye izniniz olan parolalı üst klasörleri açın. Kendi **Parola** veya **Salt görüntüleme** modu olan dosya, kişisel önizleme izni olsa da dışlanır. ZIP’e dâhil edilmesi amaçlanıyorsa izinli kişinin o kilidi bilerek kaldırması gerekir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" alt="Seçili dosya.dev dosyalarından ZIP olarak indir işlemine, tarayıcı hazırlığına ve beklenen her kaydın kontrolüne giden akış." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İstenen satırları seçip ZIP olarak indir işlemini başlatın. Bulut kopyalarını paylaşmadan veya silmeden sonuç arşivini inceleyin. <a class="workflow-map-full" href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** bölümünde öğelerin çalışma alanı ve klasörüne gidin.
2. Dosya veya klasörleri seçin. Toplu işlem çubuğu seçili öğe sayısını gösterir.
3. Vurgulanan adları inceleyip **ZIP olarak indir** seçeneğini seçin.
4. Onayı okuyun. Tek arşivde **İndirme başlatıldı** ve “ZIP dosyanız tarayıcı tarafından hazırlanıyor.” görünür. Büyük seçimde “Tek dosya için çok fazla öğe var. *N* ZIP dosyası olarak indiriliyor.” yazabilir.
5. Tarayıcı listesinden planlanan her ZIP’in tamamlandığını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Dosyalar görünümünde birkaç satır seçili; toplu işlem çubuğunda ZIP olarak indir kullanılabilir." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Toplu işlem çubuğu, seçili dosya ve klasör kimliklerini arşiv indirmesine gönderir. <a href="/screenshots/download-multi-select-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Seçim ne zaman birkaç ZIP olur?

Tek tarayıcı indirme isteğine en fazla **300 seçili kimlik** sığar. Uzun seçim, klasörler ve dosyalar ayrı tutulup en fazla 300 kimliklik parçalara ayrılır. Tek işlem en fazla **20 indirme** başlatır.

20’den fazla parça gerekirse hiçbir indirme başlamaz. **İndirme sorunu**, gereken parça sayısını ve en fazla 20 olabileceğini bildirir. Seçimin bir kısmını temizleyin, kalanı indirin; sonra çıkardığınız öğeler için tekrarlayın.

Her ZIP yine sunucu sınırlarına tabidir: arşiv başına en fazla **10.000 dosya** ve **5 GiB** kaynak bayt. Tek klasör, ağacındaki tüm indirilebilir dosyalarla sayılır. Tek seçim satırı kaplasa da iki sınırdan birini aşabilir.

## ZIP içeriği

Doğrudan seçilen dosyalar arşiv kökünde görünür. Seçili klasörün adı, dâhil edilen dosya yollarında korunur. Boş alt klasörlere ZIP kaydı açılmaz. Yol çakışırsa sonraki ad, ilk kopyanın üzerine yazılmak yerine `report (2).pdf` gibi numara alır. dosya.dev ekin adını `dosya-download.zip` olarak verir.

## Reddedilen veya eksik seçimi düzeltin

- **“Too many files to archive at once (max 10000)”**: daha az klasör seçin veya büyük alt ağacı ayrı indirin.
- **“Archive too large (max 5 GiB)”**: toplam kaynak boyutu 5 GiB altında olan gruplara bölün.
- **“You don't have download permission”**: çalışma alanı yöneticisinden dosya indirme izni içeren rol isteyin. Yeniden denemek rolü aşmaz.
- **“No items found”**: Dosyalar’ı yenileyin. Kimlikler artık bulunamıyor veya istenen tüm içerik mevcut görünümden gizli/kilitli olabilir.
- **“This folder/file is outside the folder you're confined to”**: üyeliğinize atanmış klasöre dönüp sınırın içinden seçim yapın.
- **“Nothing to download - the selection contains no files”**: indirilebilir dosya içeren satırlar seçin.
- **Çok parçalı indirmelerin yalnız bir kısmı başladı**: **İndirme sorunu** bildirimi başarısız kimlikleri değil sayıları verir. Kaynak listenizden kapsamı belli küçük grupları tekrar edin; yolları doğrulayıp yerel yinelenen kopyalardan kaçının.

## Beklenen sonuç

Planlanan her ZIP tarayıcıda tamamlanır. Güvenilir arşiv aracıyla her birini açın; yolları seçimden beklenen indirilebilir dosyalarla karşılaştırın. Dâhil edilen her alt klasörden en az bir dosya açın. Akışta nesne depolamadan kaybolursa ZIP dosyanın yerine `MISSING - <original filename>.txt` içerir. Aslı tek başına indirin; o da çalışmazsa desteğe başvurun.

## İlgili kılavuzlar

- [Tek tek dosya indirin](/uploading/download-files)
- [Paylaşmadan arşivi kontrol edin](/uploading/verify-downloaded-archive)
