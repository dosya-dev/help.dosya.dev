---
{
  "articleId": "hc-search-exact-file-name",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyayı tam adıyla arayın",
  "summary": "Dosyayı tam adı ve uzantısıyla bulun. Tırnaklı tam eşleşme yerine adın bir bölümünün arandığını öğrenin; açmadan üstveriyi ve klasörü doğrulayın.",
  "category": "files",
  "articleSlug": "search-exact-file-name",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/search.tsx, apps/api/src/lib/listing/file-search-core.ts, apps/web/src/components/file-viewer.tsx üzerinden yerel kaynak kod incelendi. Üretim davranışı denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "tam dosya adıyla arama",
    "gelişmiş dosya arama ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "85e1bc4669ebc920d6a98bfaa39d74605ea2f25afbf7f13f9e7a943433617c51"
}
---
dosya.dev araması, büyük/küçük harf ayrımı yapmadan adın içinde geçen metni eşleştirir. Tam adı ve uzantıyı yazmak eşleşmeleri daraltır; tırnak işaretleri hizmeti tam eşleşme moduna geçirmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" alt="Tam adla arama akışı: tam dosya adını ve uzantısını girin, Dosyalar sayısını ve eşleşen satırları inceleyin, dosyanın bulunduğu klasörü açıp ayrıntıları doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tam adla arama akışı: tam dosya adını ve uzantısını girin, Dosyalar sayısını ve eşleşen satırları inceleyin, dosyanın bulunduğu klasörü açıp ayrıntıları doğrulayın. <a class="workflow-map-full" href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Üst çubuk araması, baştaki ve sondaki boşluklar çıkarıldığında en az iki karakter kalınca 250 ms bekleyip dosya arama isteği gönderir. En fazla beş dosya ve üç klasör gösterir. Tam sonuç sayfası, sonuç türü başına en fazla 50 satır ister; türleri sekmeler ve sayılarla ayırır.

## Adımlar

1. Dosyanın bulunduğu çalışma alanında aramayı açın; uzantısı dahil tam adını yazın.
2. Üst çubuk aramasının 250 ms gecikmesini bekleyin veya kategori sayılarının tamamı için tam sonuç sayfasını açın.
3. **Dosyalar** seçin; dönen her adı karakter karakter karşılaştırın. Adın içinde eşleşen metnin bulunmasıyla gelen benzer sonuçları eleyin.
4. Tam olarak aynı adlı satırları ayırt etmek için boyutu, yükleyeni ve oluşturulma zamanını kullanın.
5. Adayın klasörünü, sonra **Ayrıntılar** sekmesini açarak klasör bağlamını ve güncel sürümü doğrulayın.
6. Hiçbiri eşleşmiyorsa yalnızca emin olmadığınız karakterleri kaldırın veya ayırt edici ad kökünü arayın. Tam eşleşme sözdizimi beklentisiyle tırnak eklemeyin.

Dosya uzantısını sınırlamak için sorgunun başına veya sonuna `ext:pdf` gibi belirteç ekleyebilirsiniz. Tek başına `ext:pdf` bu türü listeler. Erişim kuralları gizli, kilitli klasör altındaki veya kapsam dışı öğeleri yine çıkarır. Eksik sonuç, yazımdan değil izinlerden kaynaklanabilir.

## Beklenen sonuç

İstenen kayıt, tam adı karşılaştırılarak ve klasörüyle üstverisi kontrol edilerek belirlenir. Benzer sonuçlar ve erişilemeyen dosyalar tam adla bulunmuş sanılmaz.

## İlgili kılavuzlar

- [Dosya arayın](/files/search-files)
- [Aramayı dosya türüne göre filtreleyin](/files/search-file-type)
