---
{
  "articleId": "hc-api-key-expiry-rotation",
  "locale": "tr",
  "revision": 1,
  "title": "Süresi dolmak üzere olan API anahtarını yenileyin",
  "summary": "Eski anahtarın sunulan ayarlarını çoğaltın. Eksik sınırları ve geçerlilik süresini ekleyin. Yenisini doğrulayıp eski gizli anahtarı kesintisiz geçersiz kılın.",
  "category": "developers",
  "articleSlug": "api-key-expiry-rotation",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts, apps/api/src/lib/api-key-limits.ts ve apps/api/src/lib/api-key-limits.unit.test.ts üzerinden yerel inceleme yapıldı. Üretim durumu: değiştirme ve geçersiz kılma sırası canlı ortamda henüz yeniden denenmedi.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "API anahtarı süre yenileme",
    "geliştirici işlemleri",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "80059b088ef1cd2eb98391e645608c5b0d9887e9cf244a4b9cb94dd942a41135"
}
---
Yenilemede iki anahtar bir süre birlikte çalışmalıdır. Mevcut anahtar çalışırken yenisini oluşturup doğrulayın. İstemcileri yeni anahtara geçirdikten sonra eski erişim bilgisini geçersiz kılın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" alt="Dört panelde ayarlar çoğaltılır. Sınırlar ve geçerlilik süresi yeniden girilir. Yeni gizli anahtar kullanıma alınır. Eski anahtarın reddedildiğini doğrulamadan önce beş dakika beklenir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde ayarlar çoğaltılır. Sınırlar ve geçerlilik süresi yeniden girilir. Yeni gizli anahtar kullanıma alınır. Eski anahtarın reddedildiğini doğrulamadan önce beş dakika beklenir. <a class="workflow-map-full" href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Yenilemeden önce

`/profile/api` adresinde **Profil → API anahtarları** açıp süresi dolacak anahtarı genişletin. Arayüz gelecekteki tarihi **Son geçerlilik: _date_** olarak gösterir. 30 gün içinde süresi dolacak anahtarları vurgular. Süresi dolanlar da ücretsiz plandaki 3 ve genel 20 anahtar sınırına dahildir.

Anahtarlar düzenlenemez. **Ayarları çoğalt** yeni anahtar taslağı açar. Geçerlilik süresi **Süresiz** olarak başlar. Liste uç noktası kayıtlı kullanım sınırlarını döndürmediğinden bu alanlar boş başlar. S3 gizli erişim bilgileri kopyalanmaz.

## Adımlar

1. Eski anahtarı kullanan tüm istemcileri listeleyin. Protokolü, çalışma alanını, klasör sınırını, IP veya etkin saat koşulunu ve dosya.dev dışında kaydettiğiniz kullanım sınırlarını ekleyin.
2. **Ayarları çoğalt** seçin. Anahtarın yenilendiği anlaşılacak şekilde adını değiştirin. Her alanın kopyalandığını varsaymadan **Kısıtlamalar ve geçerlilik süresi** bölümünü inceleyin.
3. Dakikadaki istek, günlük indirme, en büyük dosya boyutu ve eşzamanlı aktarım sınırlarını yeniden girin. **30 gün sonra sona erer**, **90 gün sonra sona erer** veya **Süresiz** seçeneklerinden bilinçli bir seçim yapın.
4. **Anahtar oluştur** seçin. Bir kez görünen **hazır** penceresinden `dos_…` gizli anahtarını kopyalayın. İstemci S3 kullanıyorsa yeni S3 erişim bilgilerini ayrıca oluşturun.
5. Yeni anahtarı istemcilere tek tek uygulayın. Eski gizli anahtarı kaldırmadan önce gerçek bir izinli isteğin ve beklenen erişim sınırının çalıştığını kanıtlayın.
6. Eski satırı genişletip **Geçersiz kıl** seçin. Geri alınamazlık uyarısını okuyup onaylayın. Yeni anahtar çalışırken eskisinin reddedildiğini doğrulayın.

## Zamanlama ve sorun giderme

Anahtar yüklenirken geçerlilik süresi kontrol edilir. Kimlik doğrulama önbelleği 300 saniye geçerlidir. Gösterilen tarihi son kullanım anı kabul edip erken yenileyin. Önbelleğin erişimi uzatmasına güvenmeyin. Geçersiz kılma satırı geri alınamaz biçimde siler, REST ve S3 önbellek kayıtlarını silinmek üzere işaretler. Eski istemciyi durdurun. Önbellek için en fazla beş dakika bekleyip ret yanıtını doğrulayın. Ancak sonra eski anahtarı her yerde kullanılamaz kabul edin.

Ücretsiz hesapta 3 anahtar varsa kullanılmayan birini silmek veya planı yükseltmek yer açabilir. Her planda üst sınır 20 anahtardır. 20 anahtara ulaşıldığında kullanılmadığı doğrulanmış birini silmek gerekir. Plan yükseltmek bu sınırı artırmaz. Güvenli değiştirme yolu olmadan sırf yer açmak için etkin anahtarı geçersiz kılmayın.

## Beklenen sonuç

Entegrasyon, yeni gizli anahtar ve yeniden girilen kısıtlamalarla çalışır. Eski anahtar etkin kullanımda değildir. Geri alınamaz biçimde geçersiz kılındıktan sonra kimlik doğrulama hatası döndürür.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="API anahtarını yenileme başvurusu: Get API Key ve View SDKs bağlantılarını gösteren dosya.dev REST API genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Süresi dolmak üzere olan API anahtarını yenileyin” için başvuru: Get API Key ve View SDKs bağlantılarını gösteren dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
- [Web kancası teslimatlarını inceleme](/developers/webhook-deliveries)
