---
{
  "articleId": "hc-s3-list-prefixes",
  "locale": "tr",
  "revision": 3,
  "title": "S3 üzerinden klasör ve önekleri listeleyin",
  "summary": "Çalışma alanını önek ve eğik çizgi ayıracıyla listeleyin. Her 1.000 anahtarlık sayfayı izleyin. Dosya nesnelerini klasörleri temsil eden ortak öneklerden ayırın.",
  "category": "integrations",
  "articleSlug": "s3-list-prefixes",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“S3 üzerinden klasör ve önek listeleme”, 2026-10-14 tarihinde yayımlanmış uygulamayla yerelde incelendi: `apps/api/src/lib/s3/operations/list-buckets.ts`, `apps/api/src/lib/s3/operations/list-objects.ts`, `apps/api/src/pages/s3/[...path].ts`. Üretim arayüzü `apps/web/src/router.tsx` ve ilgili API işleyicileriyle yönlendirilir. Yayımlanmamış davranış anlatılmaz.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 önek listeleme",
    "S3 uyumlu istemci işlemleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "15d9bc46f354a22e3e8cea0fa790f6b8600c7f3b6884266d307bdefec36a46b4"
}
---
dosya.dev her çalışma alanını kimliğiyle adlandırılmış S3 kovasına eşler. Dosya ve klasör adları anahtar olur. Eğik çizgi ayıracı, doğrudan alt dosyaları nesne, klasörleri `CommonPrefixes` olarak döndürür.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" alt="S3 klasör/önek listeleme akışı: Kova için görünen ad değil tam çalışma alanı kimliğini kullanın. Eğik çizgi ayıracıyla en fazla 1.000 anahtar isteyin. Alt önekin harf büyüklüğünü ve son eğik çizgisini koruyun. IsTruncated false olana kadar devam belirteçleriyle sayfaları izleyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>S3 klasör ve önek listeleme akışı: Kova için görünen ad değil tam çalışma alanı kimliğini kullanın. Eğik çizgi ayıracı ve sayfa sınırıyla en fazla 1.000 anahtar isteyin. Alt öneki tam harf büyüklüğü ve son eğik çizgisiyle kullanın. Devam belirteçlerini sayfa sayfa izleyin. IsTruncated false olduğunda durun. <a class="workflow-map-full" href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

S3’e izin veren, okuma veya tam erişim iznine sahip API anahtarı kullanın. Yalnızca yükleme anahtarı istemci bağlantısı için kovaları listeleyebilir. Nesne listeleme ise **AccessDenied: API key scope 'upload' cannot list files** döndürür. Üye rolü hem S3 hem dosya erişimine izin vermeli.

Kök klasöre bağlı anahtar o klasörden mantıksal kök olarak başlar. Önekler köke görelidir. Gizli üst yolu başlarına eklemeyin.

## Adımlar

1. Kovaları listeleyip çalışma alanının tam `wks_…` değerini seçin. Görünen adını kullanmayın.
2. Kökü `delimiter=/` ile isteyin. `max-keys` en fazla `1000` olsun.
3. Dönen `Contents` kayıtlarını `CommonPrefixes` değerlerinden ayırın. Ortak önek `/` ile biter ve dosya.dev klasörüdür.
4. `photos/` gibi alt önek seçin. Sonraki listelemede harf büyüklüğünü ve sondaki eğik çizgiyi aynen koruyun.
5. `IsTruncated` true ise sonraki V2 isteğine `NextContinuationToken` verin. V1 istemcileri `NextMarker` ile sürdürmelidir.
6. Yalnızca son sayfa kesilmediğini bildirdiğinde durun. Tam kümeyi dosya.dev’deki izinli klasörle karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="S3 klasör ve önek listeleme örneği: dosya.dev S3 uyumlu erişim genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>S3 klasör ve önek listeleme örneği: dosya.dev S3 uyumlu erişim genel görünümü. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

İstemci ilk 1.000 sonuçtan sonrasını atlamadan erişilebilir dosya.dev ağacında ilerler. Tam dosya öneki yalnızca o dosyayı döndürür. Kısmi ad öneki aynı düzeydekileri süzer. Olmayan önek, kova köküne genişlemek yerine boş sonuç verir.

Kova görünüp içeriği görünmüyorsa API anahtarının izin kapsamını, üyenin dosya iznini, gizli dosya kurallarını ve kök klasörünü kontrol edin. Çalışma alanına bağlı anahtar yalnızca o alanı listeler.

## İlgili kılavuzlar

- [S3 istemcisi bağlama](/integrations/s3-connect)
- [S3 izinlerini kısıtlama](/developers/s3-permissions)
