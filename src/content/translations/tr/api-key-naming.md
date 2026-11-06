---
{
  "articleId": "hc-api-key-naming",
  "locale": "tr",
  "revision": 1,
  "title": "API anahtarını sorumlusuna ve amacına göre adlandırın",
  "summary": "İstemciyi ve amacı belirten, aranabilir ve en fazla 64 karakterlik bir ad verin. Ad değişmeliyse erişim bilgisini güvenle yenisiyle değiştirin.",
  "category": "developers",
  "articleSlug": "api-key-naming",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts ve apps/api/src/lib/api-key-limits.ts üzerinden yerel inceleme yapıldı. Üretim durumu: yenilenen adlandırma ve değiştirme akışı canlı ortamda henüz kontrol edilmedi.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API anahtarı adlandırma",
    "API anahtarı işlemleri",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "b50f196712df3a7b903dab95e4fdf50bc4bd2be57b734fb95c94ea2fefd09774"
}
---
API anahtarı adı, erişim bilgisinin yanında saklanan aranabilir bir etikettir. dosya.dev adı sorumlu, ortam veya amaç alanlarına ayırmaz. Aynı ad birden fazla anahtarda kullanılabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" alt="Dört panelde istemci ve amaç için adlandırma düzeni seçilir. 64 karakteri aşmayan ad girilir. Maskeli satır aramayla bulunur. Ad güncelliğini yitirince anahtar değiştirilir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde istemci ve amaç için adlandırma düzeni seçilir. 64 karakteri aşmayan ad girilir. Maskeli satır aramayla bulunur. Ad güncelliğini yitirince anahtar değiştirilir. <a class="workflow-map-full" href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Yararlı bir adlandırma düzeni seçin

**Profil → API anahtarları** bölümündeki **Yeni API anahtarı** penceresi **Ne için kullanılacak?** diye sorar ve `e.g. rclone backup` örneğini sunar. `client-environment-owner` veya `client-purpose` düzeni kullanılabilir. Örnek: `rclone-prod-ops`. Bu, sunucunun zorunlu tuttuğu biçim değil sizin düzenleme tercihinizdir.

## Adımlar

1. Erişim bilgisini kullanacak tek uygulamayı, ortamı ve sorumlu ekip veya kişiyi belirleyin.
2. Ayırt edici bilgileri içeren kısa bir ad oluşturun. Gizli anahtar, müşteri verisi veya geçici talep numarası eklemeyin.
3. **Ne için kullanılacak?** alanına girip 64 karakter sınırını aşmayın.
4. İzin ve kısıtlama seçimlerini tamamlayıp **Anahtar oluştur** seçin. Bir kez gösterilen `dos_…` değerini adından ayrı saklayın.
5. API anahtarı tablosuna dönüp **Ad veya ön ek ara** ile yeni satırın karışıklık olmadan bulunabildiğini doğrulayın.
6. Ad sonradan güncelliğini yitirirse ayarları doğru adlı yeni anahtara çoğaltın. İstemciyi yeni anahtara geçirip eski anahtarı geçersiz kılın.

## Doğrulama ve kimlik

API hataları tam olarak `Name is required` ve `Name must be 64 characters or less` biçimindedir. Web arayüzündeki yardım metninde **Daha sonra tanıyabilmeniz için verilen bir addır.** yazar. Ad, kimlik doğrulama değeri değildir. Benzersiz olması gerekmez.

Listede maskelenmiş parmak izi gösterilir. Ada veya saklanan ön eke göre arama yapılabilir. Mevcut adlar yerinde düzenlenemez. Yeni anahtar farklı gizli değer oluşturur. Bu yüzden eski anahtarı geçersiz kılmadan önce istemciyi güncelleyin.

Hesapta en fazla 20 API anahtarı olabilir. Ücretsiz plan 3 anahtara izin verir. Süresi dolmuş satırlar silinene kadar sayılır.

## Beklenen sonuç

Erişim bilgisi açığa çıkmadan satır, adı ve maskelenmiş parmak iziyle tanınır. Yenileme veya geçersiz kılmadan önce hangi istemciye ait olduğu bulunabilir.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="API anahtarı adlandırma başvurusu: Get API Key ve View SDKs bağlantılarını gösteren dosya.dev REST API genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“API anahtarını sorumlusuna ve amacına göre adlandırın” için başvuru: Get API Key ve View SDKs bağlantılarını gösteren dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [API anahtarı oluşturma](/developers/api-key)
- [Anahtar izin kapsamı seçme](/developers/api-key-scopes)
