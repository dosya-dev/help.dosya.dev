---
{
  "articleId": "hc-s3-endpoint-region",
  "locale": "tr",
  "revision": 3,
  "title": "S3 istemcisinde uç nokta ve bölgeyi ayarlayın",
  "summary": "S3 istemcisini dosya.dev’in tam uç noktası, us-east-1 imzalama bölgesi, yol tabanlı adresleme, çalışma alanı kovası ve yalnızca bir kez gösterilen erişim bilgileriyle ayarlayın.",
  "category": "integrations",
  "articleSlug": "s3-endpoint-region",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“S3 istemcisinde uç nokta ve bölge ayarlama”, 2026-10-14 tarihinde yayımlanmış uygulamayla yerelde incelendi: `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/api/src/pages/api/me/api-keys/s3-credentials.ts`, `apps/web/src/lib/integrations.ts`, `packages/prod-smoke/src/lanes/s3.ts`. Üretim arayüzü `apps/web/src/router.tsx` ve ilgili API işleyicileriyle yönlendirilir. Yayımlanmamış davranış anlatılmaz.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "S3 uç noktası ve bölge",
    "protokol istemcisi akışları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "f1f555a6fd12f833865536ea57845157e74b37346d92811015404c374c095045"
}
---
Mevcut dosya.dev API anahtarından S3 erişim bilgileri oluşturun. Açılan iletişim kutusunun döndürdüğü tam ağ geçidi değerlerini ayarlayın. Kutu kapandıktan sonra S3 gizli anahtarı alınamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" alt="S3 uç noktası ve bölge akışı: API anahtarı ayarlarında S3 ağ geçidini açın. Erişim kimliğini ve bir kez gösterilen gizli anahtarı kutuyu kapatmadan kopyalayıp saklayın. /s3 uç noktası, us-east-1 ve yol tabanlı adreslemeyi ayarlayın. Hem API kapsamı hem üye rolünün izin verdiği anahtar önekini listeleyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>S3 istemcisinde uç nokta ve bölge ayarlama akışı: API anahtarı ayarlarında S3 ağ geçidini açın. Erişim kimliğiyle yalnızca bir kez gösterilen gizli anahtarı kutuyu kapatmadan kopyalayıp saklayın. /s3 uç noktası, us-east-1 ve yol tabanlı adreslemeyi ayarlayın. Hem API kapsamı hem üyelik rolünün izin verdiği anahtar önekini listeleyin. <a class="workflow-map-full" href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

**Profil → API anahtarları** bölümünde protokolleri sınırsız olan veya açıkça **S3 ağ geçidi** içeren anahtar kullanın. Çalışma alanına bağlı anahtar, güncel üyelik ve S3’e izin veren rol de gerektirir. Süresi dolan anahtar etkinleştirilemez.

İşe göre **Salt okunur**, **Yalnızca yükleme** veya **Tam erişim** seçin. Mümkünse erişimi belirli bir çalışma alanı veya klasörle sınırlayın. Bağlı kök klasör, o erişim bilgisine görünen S3 kökü olur.

## Adımlar

1. İlgili API anahtarı satırını genişletip S3 bölümünde **Etkinleştir** seçin. Anahtar yoksa oluşturup protokol kısıtlarına **S3 ağ geçidi** ekleyin.
2. **S3 kimlik bilgileri** kutusundaki **Erişim anahtarı kimliği** ve **Gizli erişim anahtarı** değerlerini kutuyu kapatmadan güvenli istemci profiline kopyalayın.
3. Göründüğü gibi **Uç nokta** değerini `https://api.dosya.dev/s3`, **Bölge** değerini `us-east-1` yapın.
4. Yol tabanlı adreslemeyi açın. Kova adı olarak tam çalışma alanı kimliğini kullanın.
5. Anahtar kapsamı ve rolün izin verdiği, veri değiştirmeyen kova veya önek listelemesi yapın. Yalnızca yükleme anahtarı mevcut dosyaları listeleyemez.
6. Beklenen çalışma alanının göründüğünü ve bilinen izinli bir anahtarın döndüğünü doğrulayın. Sonra erişim bilgilerini komut geçmişinden veya geçici dosyalardan kaldırın.

## Beklenen sonuç

İstemci AWS Signature V4 ile `/s3/{workspace-id}/…` üzerinden dosya.dev’e ulaşır. Erişim anahtarı satırda görünür kalır. **S3 kimlik bilgileri** yeniden açılınca gizli anahtar alınamaz ve yenilemek için yeni API anahtarı gerektiği gösterilir.

**Etkinleştir** yoksa protokol kısıtını ve geçerlilik süresini inceleyin. Sunucu S3’ü dışlayan, süresi dolmuş, çalışma alanı üyeliğini kaybetmiş veya rolü S3’e erişemeyen anahtarlara S3 erişim bilgisi oluşturmaz.

## İlgili kılavuzlar

- [WebDAV ile bağlanma](/integrations/webdav)
- [Protokol erişimini kısıtlama](/developers/api-key-protocols)
