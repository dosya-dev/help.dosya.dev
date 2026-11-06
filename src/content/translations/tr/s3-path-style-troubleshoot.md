---
{
  "articleId": "hc-s3-path-style-troubleshoot",
  "locale": "tr",
  "revision": 1,
  "title": "S3 uç noktası ve yol tabanlı adresleme hataları",
  "summary": "Çalışma alanı kimliğini /s3 altında istek yolunda tutun. Sanal sunucu varsayılanlarını düzeltip izinli S3 erişim bilgisiyle güvenle yeniden deneyin.",
  "category": "integrations",
  "articleSlug": "s3-path-style-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“S3 uç noktası ve yol tabanlı adresleme hataları”, 2026-10-14 tarihinde yayımlanmış uygulamayla yerelde incelendi: `apps/web/src/lib/integrations.ts`, `apps/api/src/pages/s3/[...path].ts`, `packages/prod-smoke/src/rclone-config.ts`, `packages/prod-smoke/src/lanes/s3.ts`. Üretim arayüzü `apps/web/src/router.tsx` ve ilgili API işleyicileriyle yönlendirilir. Yayımlanmamış davranış anlatılmaz.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 yol tabanlı adresleme sorunları",
    "S3 uyumlu istemci işlemleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "0f5fc57a45d5cb7fdece13aacdc83a241fd2eb9fbcc8fba8587c5df5cf605164"
}
---
dosya.dev `https://api.dosya.dev/s3` yolundadır. İstemci çalışma alanı kovasını URL yolunda tutmalıdır. Sanal sunucu biçimi sunucu adını değiştirip ağ geçidinin beklediği kova bölümünü atlar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" alt="S3 uç noktası ve yol hatası akışı: İstek yolunda /s3 ve çalışma alanı kimliğini koruyun. AWS veya yalın API adresini https://api.dosya.dev/s3 ile değiştirin. Yol tabanlı adreslemeyi açıp kovayı yolda tutun. Sığ listeyi yeniden deneyip tam S3 durumunu ve hata kodunu kaydedin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>S3 uç noktası ve yol tabanlı adresleme akışı: İstek yolunda /s3 ve çalışma alanı kimliğini inceleyip iki bölümü de koruyun. AWS veya yalın API uç noktasını https://api.dosya.dev/s3.” ile değiştirin. İstemcide yol tabanlı adreslemeyi açıp kovayı istek yolunda tutun. Sığ listelemeyi yeniden deneyin. Tam S3 durumunu ve hata kodunu kaydedin. <a class="workflow-map-full" href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

S3 sırrını ekran görüntüsü ve günlük kayıtlarına koymayın. Ağ ayarını değiştirmeden bağlı API anahtarında S3 olduğunu ve süresinin dolmadığını doğrulayın.

rclone S3 arka ucu için yayımlanmış çalışan yapı `provider = Other`, `endpoint = https://api.dosya.dev/s3`, `force_path_style = true` ve `region = us-east-1` kullanır. Denenen büyük yükleme eşiği `64Mi` şeklindedir.

## Adımlar

1. Hatalı istek URL’sinin `api.dosya.dev` sunucusunda `/s3/{workspace-id}/{object-key}` olması gerektiğini doğrulayın.
2. AWS varsayılan uç noktasını veya yalın `https://api.dosya.dev` değerini `https://api.dosya.dev/s3` ile değiştirin.
3. Araca göre `forcePathStyle`, `s3ForcePathStyle` veya `force_path_style` adlı yol tabanlı seçeneği açın.
4. Bölgeyi `us-east-1`, kovayı tam dosya.dev çalışma alanı kimliği yapın.
5. Kovaya `HEAD` isteğini veya sığ listelemeyi yeniden deneyin. Yalnızca rclone **SignatureDoesNotMatch** döndürüyorsa üst katmandaki üstbilgi değişimi imzalanmasın diye `sign_accept_encoding = false` ayarlayın.
6. Başarılı isteğin doğru kovaya ulaştığını doğrulayın. Ardından izin kapsamı içinde tek nesne işlemi yapıp tam anahtarını inceleyin.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="S3 uç noktası ve yol tabanlı adresleme örneği: dosya.dev S3 uyumlu erişim genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>S3 uç noktası ve yol tabanlı adresleme örneği: dosya.dev S3 uyumlu erişim genel görünümü. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

İstemci ağ geçidinin gerçek yolunu gönderip imzalar. dosya.dev çalışma alanını kova olarak okur. İstek ilgisiz API yoluna veya sanal sunucuya değil S3 yönlendirmesine ulaşır.

Kimlik doğrulama hâlâ hatalıysa **InvalidAccessKeyId** ile **SignatureDoesNotMatch** ayrımını yapın. İlki güncel erişim kimliği gerektirir. İkincisinde sır, temel yol, imzalı üstbilgiler, saat ve istemcinin kanonikleştirme işlemini kontrol edin.

## İlgili kılavuzlar

- [S3 istemcisi bağlama](/integrations/s3-connect)
- [S3 izinlerini kısıtlama](/developers/s3-permissions)
