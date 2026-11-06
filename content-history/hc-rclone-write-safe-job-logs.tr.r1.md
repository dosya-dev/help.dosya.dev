---
{
  "articleId": "hc-rclone-write-safe-job-logs",
  "locale": "tr",
  "revision": 1,
  "title": "Güvenli rclone iş günlükleri yazın",
  "summary": "rclone süre, sayı, çıkış durumu ve hatalarını kaydedin. API anahtarlarını, gizli ayarları ve hassas dosya yollarını paylaşılan günlük kayıtlarına koymayın.",
  "category": "integrations",
  "articleSlug": "rclone-write-safe-job-logs",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“Güvenli rclone iş günlükleri yazın” için 2026-10-14 tarihinde yayımlanan uygulama yerel olarak incelendi: `apps/web/src/pages/integrations/rclone.tsx`, `apps/web/src/lib/integrations.ts`, `packages/prod-smoke/src/lanes/rclone.ts`, `packages/prod-smoke/src/rclone-config.ts`. Üretim yüzeyi hâlâ `apps/web/src/router.tsx` ve ilgili API işleyicileri üzerinden yönlenir. Yayımlanmamış davranış anlatılmaz.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone güvenli iş günlük kaydı",
    "rclone otomasyon ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "7319952e365df4898e0fc3aa27001a2aff9362f82a06f45891e06185ae073eab"
}
---
dosya.dev üzerinde yayımlanan rclone sayfası API anahtarı, alan kimliği ve `https://api.dosya.dev` ile yerleşik `dosya:` bağlantısı ayarlar. Yararlı iş günlüğü, erişim bilgisini veya tam ayar dosyasını destek taleplerine, sohbete veya CI çıktısına kopyalamadan olanı kaydeder.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" alt="Güvenli rclone iş günlüğü akışı: özel anahtarın sınırları, alan klasörü ve protokol kapsamını inceleyin. Sonlu zaman aşımıyla zararsız lsf kontrolü yapıp rclone sürümünü ve çıkışını kaydedin. Anahtar, imzalı URL ve hassas yolları gizleyin, süre ve hatayı koruyun. Son kayıtta erişim sırrı arayıp yararlı sayı ve durumu tutun." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita güvenli rclone iş günlüğü yazmayı izler: “Özel anahtarın sınırları, alan klasörü ve protokol kapsamını inceleyin.” Ardından “Sonlu zaman aşımıyla zararsız lsf kontrolü yapıp rclone sürümünü ve çıkışını kaydedin.” ve “Anahtar, imzalı URL ve hassas yolları gizleyin, süre ve hatayı koruyun.” Son adım “Son kayıtta erişim sırrı arayıp yararlı sayı ve durumu tutun.” <a class="workflow-map-full" href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-write-safe-job-logs-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

İzin, alan, klasör, protokol, IP aralığı, etkin saatler ve geçerlilik süresi bu tek otomasyona uygun özel API anahtarı kullanın. Web formu gizli bilgiyi bir kez gösterir. Yayımlanan rclone ayarı bunu `api_key` olarak saklar. Anahtarı ve ayar dosyasını gizli bilgi sayın.

Kaynak kodun üretim temel kontrol çalıştırıcısı test edilmiş hata sınırları sunar: bağlantı zaman aşımı `15s`, işlem zaman aşımı `60s`, bir üst düzey yeniden deneme, iki alt düzey yeniden deneme ve kesin `120s` işlem sınırı. Bu değerler gözetimsiz hatayı sonlu tutar, kaydedilecek çıkış durumu bırakır.

## Adımlar

1. **Profil → API anahtarları** açın. İş için kısıtlı anahtarı oluşturun veya bulun. rclone çalıştırmadan alan ve klasör erişimini doğrulayın.
2. Erişim bilgisini `rclone config file` ile dönen korunan rclone ayarında tutun. `dos_…`, S3 gizli anahtarı veya ayar içeriğini komut satırına ya da günlük başlığına koymayın.
3. İşin ayarı ve hızlı hata veren zaman aşımlarıyla zararsız `rclone lsf dosya:` kontrolü çalıştırın. UTC başlangıcını, rclone sürümünü, komut fiilini ve çıkış kodunu alın.
4. `-x.bin` gibi geçerli ad bayrak sayılmasın diye dosya işlenenlerinden önce `--` koyun. Tam hassas yollar yerine gizlenmiş kaynak ve hedef etiketlerini kaydedin.
5. Tanılama için gereken stdout veya stderr alın. Günlük erişimi kısıtlı depolamadan çıkmadan API anahtarları, taşıyıcı dizeleri, imzalı URL, parola, belirteç ve gizli adları değiştirin.
6. Kayıtta geçen süre, aktarılan veya kontrol edilen sayılar, son çıkış durumu ve ilk eyleme dönük hata olsun. `dos_`, `secret_access_key` ve `Authorization` aramasının sonuç vermediğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="“Güvenli rclone iş günlükleri yazın” referansı: dosya.dev rclone genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Güvenli rclone iş günlükleri yazın” referansı: dosya.dev rclone genel bakış sayfası. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Günlük, rclone işinin ne zaman çalıştığını, güvenli komut kipini, denediği işlemi, başarı veya hata nedenini gösterir. Sorunu yeniden üretmeye yetecek süre ve sayı kanıtı içerir. Kimlik doğrulama bilgileri ve korunan adlar belgeye girmez.

rclone hiç bitmiyorsa başka çalıştırmayı kaydetmeden sonlu yeniden deneme ve zaman aşımı değerlerini uygulayın. Günlük ayarın eksik olduğunu söylüyorsa `rclone config file` kullanıp izinleri doğrulayın. Sıkı yalıtılmış Snap derlemesi gizli veya geçici yolları okuyamayabilir.

## İlgili rehberler

- [dosya.dev ile rclone kullanın](/integrations/rclone)
- [rclone senkronizasyonunu önizleyin](/integrations/rclone-sync-dry-run)
