---
{
  "articleId": "hc-search-partial-file-name",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyayı adının bir bölümüyle bulun",
  "summary": "Dosya adının kalıcı bir bölümüyle arayın. Büyük/küçük harf ayrımı yapmayan eşleşmeyi ve üst çubuktaki iki karakter koşulunu öğrenip adayları üstveriyle doğrulayın.",
  "category": "files",
  "articleSlug": "search-partial-file-name",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/search.tsx, apps/api/src/lib/listing/file-search-core.ts, apps/web/src/lib/search/match.ts üzerinden yerel kaynak kod incelendi. Üretim davranışı denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "dosya adının bir bölümüyle arama",
    "gelişmiş dosya arama ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "879ba0b01efd49067ef18fe606d8c24b294eb591f87c46ba847fab083dc9411e"
}
---
Dosya adının değişme olasılığı en düşük bölümünü kullanın: proje kodu, az kullanılan sözcük veya tarih bölümü. dosya.dev, joker karakter gerektirmeden metni adın herhangi bir yerinde eşleştirir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" alt="Kısmi adla arama akışı: ayırt edici ad bölümünü seçip en az iki karakter girin, Dosyalar ile daraltın, aday üstverilerini karşılaştırıp bulunduğu klasörü doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kısmi adla arama akışı: ayırt edici ad bölümünü seçip en az iki karakter girin, Dosyalar ile daraltın, aday üstverilerini karşılaştırıp bulunduğu klasörü doğrulayın. <a class="workflow-map-full" href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Üst çubuk dosya araması, baştaki ve sondaki boşluklar çıkarıldığında en az iki karakter kalmasını bekler; sonra sonuç istemeden önce 250 ms daha bekler. SQL araması, büyük/küçük harf ayırmadan adın içindeki metni eşleştirir. Yüzde veya alt çizgi, joker yerine metin sayılacak biçimde kaçışlanır.

## Adımlar

1. Kısmi adla aramadan önce etkin çalışma alanını doğrulayın; en az iki karakterli, ayırt edici bölüm seçin.
2. Emin olmadığınız geçici çakışma eklerini kullanmadan dosya adının bölümünü girin.
3. **Dosyalar** sonuç grubunu seçin. Kısa menü yetmiyorsa tam sonuç sayfasını açın.
4. Yalnızca uzantı biliniyorsa başa veya sona `ext:_type_` belirteci ekleyin.
5. Kısmi adla arama adaylarının adını, boyutunu, yükleyenini ve oluşturulma zamanını karşılaştırın.
6. Seçilen dosyayı değiştirmeden veya paylaşmadan önce bulunduğu klasörü ve görüntüleyici ayrıntılarını açın.

Üst çubukta tek karakterli sorgu dosya uç noktasına istek göndermez; sabit gezinme önerileri yine görünebilir. Kısa menü dosya satırlarını beşle, klasör satırlarını üçle sınırlar. Bu sınırlar olası adayları gizliyorsa tam sonuç sayfasını kullanın.

## Beklenen sonuç

Kısmi sorgu küçük, ilgili aday kümesi getirir. İstenen dosya, yalnızca ad bölümüyle değil, klasörü ve üstverisiyle doğrulanır.

## İlgili kılavuzlar

- [Dosya arayın](/files/search-files)
- [Aramayı dosya türüne göre filtreleyin](/files/search-file-type)
