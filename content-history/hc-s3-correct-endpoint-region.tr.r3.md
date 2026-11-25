---
{
  "articleId": "hc-s3-correct-endpoint-region",
  "locale": "tr",
  "revision": 3,
  "title": "S3 uç noktası veya bölge uyuşmazlığını düzeltin",
  "summary": "S3 temel yolunu, yol tabanlı modu, çalışma alanı kovasını ve imzalama girdilerini düzeltin. Yayımlanmış, denenmiş istemci varsayılanı us-east-1 kullanın.",
  "category": "integrations",
  "articleSlug": "s3-correct-endpoint-region",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“S3 uç noktası veya bölge uyuşmazlığını düzeltme”, 2026-10-14 tarihinde yayımlanmış uygulamayla yerelde incelendi: `apps/web/src/lib/integrations.ts`, `apps/api/src/pages/s3/[...path].ts`, `apps/api/src/lib/s3/auth.ts`, `packages/prod-smoke/src/lanes/s3.ts`. Üretim arayüzü `apps/web/src/router.tsx` ve ilgili API işleyicileriyle yönlendirilir. Yayımlanmamış davranış anlatılmaz.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3 uç noktası bölgesini düzeltme",
    "S3 uyumlu bağlantı güvenilirliği ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "909e6bdd86b59a7acf99eb0ca92ae73b7fc47305d0ddbbecd73c307b9fc8ab5f"
}
---
dosya.dev S3 ağ geçidi API sunucusunda bir alt yoldadır. Yayımlanan kurulum `https://api.dosya.dev/s3` uç noktası, `us-east-1` bölgesi, yol tabanlı adresleme ve `wks_…` gibi çalışma alanı kimliğine eşit kova adı kullanır. Bölge, zorunlu istemci alanını doldurur. Ağ geçidi tek bir imzalama bölgesini zorunlu tutmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" alt="S3 uç noktası/bölge akışı: https://api.dosya.dev/s3 ve /s3 temel yolunu koruyun. Yayımlanan us-east-1 kullanın; tutarlı imzalanan başka bölge de kabul edilir. Yol tabanlı kova adreslemesiyle /s3/{workspace-id}/{key} gönderin. Kimliği doğrulayıp izinli öneki listeleyip dönen anahtarları doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>S3 uç noktası veya bölge düzeltme akışı: https://api.dosya.dev/s3 uç noktasını ayarlayıp /s3 temel yolunu koruyun. Yayımlanan us-east-1 değerini kullanın. Tutarlı imzalanan başka bölge de kabul edilir. Yol tabanlı kova adreslemesini açıp /s3/{workspace-id}/{key} gönderin. Düzeltmeden sonra izinli bir öneki listeleyip dönen nesne anahtarlarını doğrulayın. <a class="workflow-map-full" href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

Bağlı API anahtarında **S3 ağ geçidi** izni etkin olan S3 erişim bilgilerini kullanın. Kullanıcı hâlâ kovanın çalışma alanına üye olmalı, rolü de S3’e erişebilmeli. Nesne listelemek ayrıca dosya erişimi gerektirir.

İmzalayanın bölgesi, yüklenen baytların fiziksel depolama konumu değil protokol ayarıdır. dosya.dev yeni nesneleri çalışma alanının ayarlı bölgesinde saklar. İstemci yönergeleri ve uyumluluk yanıtı `us-east-1` yayımlar. İmza doğrulaması ise anahtarı her isteğin erişim bilgisi kapsamındaki bölge ve hizmetten türetir.

## Adımlar

1. Gizli anahtarı göstermeden istemci profilini açın. Uç noktayı `https://api.dosya.dev/s3` ile karakter karakter karşılaştırın.
2. Yayımlanmış ve üretimde denenmiş kurulum için `us-east-1` kullanın. İstemci başka bölgeyi erişim bilgisi kapsamı ve imzalama anahtarında tutarlı kullanıyorsa bu tek başına uyuşmazlık değildir.
3. Çalışma alanı alt alan adı yerine `/s3/{workspace-id}/{key}` biçimini kullanmak için yol tabanlı adreslemeyi açın.
4. Kova adını görünen ad, kısa ad veya klasör adı değil, dosya.dev’in döndürdüğü tam çalışma alanı kimliği yapın.
5. Dar kök listelemesi veya `HEAD` isteğiyle yeniden deneyin. **SignatureDoesNotMatch** için gizli anahtar, standartlaştırılmış yol, sorgu, imzalı üstbilgiler, gövde özeti, tarih, bölge ve hizmeti birlikte inceleyin. Yalnızca bölgeyi değiştirmek başka imza hatasını düzeltmez.
6. Başarılıysa normal iş yükünü açmadan izinli test önekini listeleyip dönen anahtar adlarını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="S3 uç noktası veya bölge düzeltme örneği: dosya.dev S3 uyumlu erişim genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>S3 uç noktası veya bölge düzeltme örneği: dosya.dev S3 uyumlu erişim genel görünümü. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

İstemci gerçek `/s3` istek yolunu imzalayıp amaçlanan çalışma alanı kovasına ulaşır. Geçerli liste yalnızca API anahtarı, üyelik rolü ve varsa kök klasörün izin verdiği çalışma alanı ve nesneleri döndürür.

**InvalidAccessKeyId** bilinmeyen veya geçersiz kılınmış S3 kimliğidir. **SignatureDoesNotMatch**, istemciyle ağ geçidinin farklı kanonik istekler veya imzalama anahtarları hesapladığını belirtir. `us-east-1` dışı bölgenin hataya neden olduğunu kanıtlamaz. **NoSuchBucket**, çalışma alanı kimliğinin yanlış veya kullanıcıya kapalı olduğunu belirtir.

## İlgili kılavuzlar

- [S3 uyumlu araçlarla bağlanma](/integrations/s3-connect)
- [S3 erişim sorunlarını giderme](/troubleshooting/s3)
