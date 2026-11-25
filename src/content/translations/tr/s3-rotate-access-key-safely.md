---
{
  "articleId": "hc-s3-rotate-access-key-safely",
  "locale": "tr",
  "revision": 3,
  "title": "S3 erişim anahtarını kesintisiz yenileyin",
  "summary": "Ayrı S3 destekli API anahtarı oluşturup etkinleştirin. Bir kez gösterilen gizli anahtarı saklayın, tüm istemcileri yeni anahtara geçirip test edin ve eskiyi geçersiz kılın.",
  "category": "integrations",
  "articleSlug": "s3-rotate-access-key-safely",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“S3 erişim anahtarını kesintisiz yenileme”, 2026-10-14 tarihinde yayımlanmış uygulamayla yerelde incelendi: `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/api/src/pages/api/me/api-keys/s3-credentials.ts`, `apps/api/src/pages/api/me/api-keys/[id].ts`, `apps/web/src/lib/api-keys.ts`. Üretim arayüzü `apps/web/src/router.tsx` ve ilgili API işleyicileriyle yönlendirilir. Yayımlanmamış davranış anlatılmaz. Dar kapsamlı geçersiz kılma önbelleği düzeltmesi, 2026-10-22 tarihinde apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts ve ilgili API anahtarı/önbellek testleriyle kaynak kodundan kontrol edildi. Tam makalenin lastReviewed tarihi değişmedi. Üretim erişim bilgisi kullanılmadı.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3 erişim anahtarını güvenle yenileme",
    "S3 uyumlu bağlantı güvenilirliği ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe1360d800e7368e8ad7ca17083468f78fc2e3e40d9535bb27ba1ee5d52e808b"
}
---
S3 erişim bilgisi tek dosya.dev API anahtarına aittir ve yerinde yeniden üretilemez. Güvenli yenilemede başka API anahtarı oluşturun, yeni S3 çiftini etkinleştirip doğrulayın. İstemcileri yeni anahtara geçirdikten sonra eski satırı geçersiz kılın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" alt="S3 anahtarını kesintisiz yenileme akışı: Eski API anahtarının kısıtlamalarını çoğaltıp çalışma alanı, klasör ve sınırları koruyun. Yeni anahtarda S3’ü açıp erişim kimliği ve yalnızca bir kez gösterilen gizli anahtarı saklayın. Tüm S3 istemcilerini yeni anahtara geçirip izinli isteği doğrulayın. Geçiş sonrası eskiyi geçersiz kılıp kimliğinin reddedildiğini doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>S3 erişim anahtarını kesintisiz yenileme akışı: Eski API anahtarının kısıtlamalarını çoğaltıp çalışma alanı, klasör kapsamı ve sınırları koruyun. Yeni anahtarda S3’ü etkinleştirip oluşturun. Erişim kimliğiyle bir kez gösterilen gizli anahtarı saklayın. Tüm S3 istemcilerini yeni anahtara geçirip kapsamla sınırlı isteğin başarısını doğrulayın. Geçişten sonra eski anahtarı geçersiz kılın ve erişim kimliğinin reddedildiğini doğrulayın. <a class="workflow-map-full" href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

Eski erişim anahtarı kimliğinin tüm kullanımlarını listeleyin. Bağlı API anahtarının izin kapsamını, S3 desteğini, çalışma alanı veya kök klasörünü, IP aralıklarını, etkin saatlerini, geçerlilik süresini ve kullanım sınırlarını kaydedin. **Ayarları çoğalt** görünen kısıtlamaları kopyalar. Kullanım sınırları boşalır, geçerlilik **Süresiz** olur.

40 karakterli yeni S3 gizli anahtarı yalnızca bir kez gösterilir. Komut satırına, ekran görüntüsüne veya destek talebine koymak yerine istemcinin gizli bilgi yöneticisinde saklayın.

## Adımlar

1. **Profil → API anahtarları** açın. Eski anahtarı genişletip **Ayarları çoğalt** seçin.
2. Yeni anahtara yenilemeyi belirten ad verin. Gereken kullanım sınırlarını ve geçerlilik süresini yeniden ayarlayın. **S3 ağ geçidi** etkin kalsın. **Anahtar oluştur** seçin.
3. Yeni satırı genişletip **Etkinleştir** seçin. **S3 kimlik bilgileri** içindeki yeni **Erişim anahtarı kimliği**, **Gizli erişim anahtarı**, uç nokta ve bölgeyi kaydedin.
4. Bir test istemcisini yeni çiftle ayarlayın. İzin kapsamının izin verdiği bir işlemi amaçlanan çalışma alanında veya önekte doğrulayın.
5. Tüm üretim istemcilerinde eski çifti değiştirin. Gerektikçe her istemciyi yeniden başlatın veya yükleyin. Başarılı isteklerin yeni anahtarı kullandığını doğrulayın.
6. Eski API anahtarı satırında **Geçersiz kıl** seçip geri alınamaz işlemi onaylayın. Aşağıdaki önbellek süresini hesaba katarak, zararsız isteklerle eski S3 kimliğinin **InvalidAccessKeyId** ile reddedildiğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="S3 erişim anahtarını kesintisiz yenileme örneği: dosya.dev S3 uyumlu erişim genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>S3 erişim anahtarını kesintisiz yenileme örneği: dosya.dev S3 uyumlu erişim genel görünümü. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Yeni istekler yeni çiftle kimlik doğrular. Eski API anahtarını silmek normal API anahtarı ve bağlı S3 önbelleklerini geçersiz kılmayı başlatır. Başka bir yalıtılmış çalışma örneği veya uç önbellek, arayüz onayından sonra kısa süre yetkilendirmeyi koruyabilir. API anahtarı önbelleğinin yaşam süresi beş dakikadır. Denenmiş yeni çifti kullanmayı sürdürün. Eski çift reddedilene kadar onunla zararsız istekler gönderin. İki anahtarı test bitene kadar etkin tutarsanız kesinti olmaz.

Yeni S3 çifti etkinleşmiyorsa yeni anahtarın S3 içerdiğini ve süresinin dolmadığını doğrulayın. Kullanıcının rolünün S3’e izin verdiği bir çalışma alanına bağlı olmalı. **S3 credentials already exist for this API key. Delete and recreate to regenerate.** mesajı, gizli anahtarı yerinde yenilemenin desteklenmediğini belirtir.

## İlgili kılavuzlar

- [S3 uyumlu araçlarla bağlanma](/integrations/s3-connect)
- [S3 erişim sorunlarını giderme](/troubleshooting/s3)
