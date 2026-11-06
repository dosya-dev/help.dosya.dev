---
{
  "articleId": "hc-api-key-read-only",
  "locale": "tr",
  "revision": 1,
  "title": "Salt okunur dosya.dev API anahtarı oluşturun",
  "summary": "Listeleme ve indirme için Salt okunur anahtar oluşturun. Uyumlu erişim sınırlarını uygulayın. Klasör oluşturma denemesinin izin kapsamında reddedildiğini doğrulayın.",
  "category": "developers",
  "articleSlug": "api-key-read-only",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.unit.test.ts, apps/api/src/middleware.ts, apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/kv-cache.ts ve apps/api/src/lib/kv-defer.ts üzerinden yerel inceleme yapıldı. Üretim durumu: Salt okunur kapsam kontrolleri bu metin için canlı ortamda henüz tekrarlanmadı.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "salt okunur API anahtarı",
    "API anahtarı işlemleri",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "328b8e18f42dcf48c5fc238c0f68263bf231a265789ae2b637de36483639e4ec"
}
---
**Salt okunur** erişim bilgisi listeleyip indirebilir. Yükleme işlemi başlatamaz, saklanan veriyi değiştiremez. Raporlama, yedek okuma veya envanter işleri için kullanın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" alt="Dört panelde Salt okunur seçilir. REST anahtarı tek çalışma alanıyla sınırlanır. GET files başarılı olur. POST folders için kapsam kaynaklı 403 alınır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde Salt okunur seçilir. REST anahtarı tek çalışma alanıyla sınırlanır. GET files başarılı olur. POST folders için kapsam kaynaklı 403 alınır. <a class="workflow-map-full" href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Uyumlu erişim sınırlarını ayarlayın

İzin kartında **Dosyaları listeler ve indirir. Yükleyemez, taşıyamaz veya silemez.** yazar. REST istemcisi için **REST API** seçin. İsterseniz tek çalışma alanıyla sınırlayın. REST için kök klasör seçmeyin. Klasöre bağlı erişim bilgileri yalnız WebDAV veya S3 ile çalışır.

Mevcut rol hâlâ `access_files` gerektirir. Gizli veya kilitli kaynaklara normal erişim denetimleri uygulanır.

## Adımlar

1. **Profil → API anahtarları** açıp **Yeni API anahtarı** seçin. Raporlama veya indirme istemcisine ayırt edici ad verin.
2. **Hangi işlemleri yapabilir?** altında **Salt okunur** seçip **Kısıtlamalar ve geçerlilik süresi** açın.
3. **REST API** izni verin. Mümkünse hedef çalışma alanıyla sınırlayın. İşe uygun kaynak, kullanım ve geçerlilik süresi kısıtlamalarını ayarlayın.
4. **Anahtar oluştur** seçin. Bir kez gösterilen gizli anahtarı kopyalayıp istemcinin erişim bilgisi sisteminde saklayın.
5. `GET /api/files?workspace_id=wks_…` ile izin verilen işlemi sınayın. Yanıtın beklenen listeyi içerdiğini doğrulayın.
6. Geçici deneme için `POST /api/folders` gönderin. Kapsam kaynaklı 403 alınmalı, klasör oluşturulmamış olmalıdır.

## İzin kapsamının sınırı

REST, GET, HEAD ve OPTIONS yöntemlerini okuma olarak değerlendirir. Belgelenmiş toplu indirme POST yolları da mevcut baytları döndürdüğünden okuma sayılır. Yükleme uç noktaları ve `POST /api/folders` yazma gerektirir. Yeniden adlandırma, taşıma, paylaşma ve silme genelde Tam erişim gerektirir.

Reddedilen klasör isteği `This credential's scope is 'read' and cannot perform POST /api/folders` döndürür. Başka bir 403 protokol, çalışma alanı bağı, rol veya kilit kuralından gelebilir. Ayrı değerlendirin.

Geçersiz kılma anahtar satırını geri alınamaz biçimde siler. REST/S3 önbelleğinin geçersiz kılınmasını sıraya alır. Önbellekteki kimlik doğrulama en fazla beş dakika geçerli kalabilir. İstemciyi durdurup erişimi kapalı saymadan önce eski gizli anahtarın reddedildiğini doğrulayın. Üretim okuma anahtarını yalnız hedef listeleme/indirme ve değişiklik reddi testleri birlikte geçtikten sonra kullanmaya devam edin.

## Beklenen sonuç

Anahtar izinli üstveriyi veya indirmeyi döndürür. Zararsız oluşturma testi veri değişmeden reddedilir. Çalışma alanı sınırı korunur.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Salt okunur API anahtarı oluşturma başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Salt okunur dosya.dev API anahtarı oluşturun” için başvuru: Get API Key ve View SDKs bağlantılarını gösteren dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [API anahtarı oluşturma](/developers/api-key)
- [Anahtar izin kapsamı seçme](/developers/api-key-scopes)
