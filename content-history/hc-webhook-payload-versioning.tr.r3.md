---
{
  "articleId": "hc-webhook-payload-versioning",
  "locale": "tr",
  "revision": 3,
  "title": "Web kancası veri yapısının sürümlerini işleyin",
  "summary": "Mevcut sürümsüz web kancası zarfını olay türüne göre doğrulayın. Dosya sürümünü şema sürümünden ayırın ve eklenen alanları güvenle kabul edin.",
  "category": "developers",
  "articleSlug": "webhook-payload-versioning",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/webhooks/emit.ts, apps/api/src/lib/webhooks/events.ts, apps/api/src/lib/webhooks/is-new-version-contract.unit.test.ts, apps/api/src/lib/webhooks/share-accessed-timestamp-contract.unit.test.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/lib/s3/operations/delete-object.ts kaynaklarıyla yerel olarak incelendi. “Web kancası yük sürümlerini işleyin” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "web kancası veri yapısı sürümleme",
    "Geliştirici işlemleri",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "952a7e2ac1afc1f6f1293c5d611309f2723f742d293f4292a0dfe4720f9bf62f"
}
---
Mevcut dosya.dev web kancası zarfında şema sürümü alanı yoktur. Sabit dış yapı `id`, `type`, `created`, `workspace_id`, `data` şeklindedir. Yüklemedeki `data.version`, gönderilen verinin şeması değil dosya sürümüdür.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" alt="Dört panel: sürümsüz zarfı doğrulama, olay türüne göre ayırma, dosya sürümünü şema sürümünden ayırma ve ek alanları kabul etme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: sürümsüz zarfı doğrulayın, olay türüne göre ayırın, dosya/şema sürümünü ayırt edip ek alanları kabul edin. <a class="workflow-map-full" href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Ham gövdede imzayı doğrulayıp JSON ayrıştırın. Üst düzeyde dize türündeki `id`, desteklenen `type`, sayısal `created`, dize türündeki `workspace_id` ve nesne türündeki `data` zorunlu olsun.
2. Yalnızca güncel `file.uploaded`, `file.deleted`, `share.accessed` türlerini kabul edin. Bozuk veya desteklenmeyen girdide şema tahmin etmek yerine kalıcı depolamadaki karantina alanına yönlendirin. Olay kimliğini yalnızca üst düzey `id` doğrulandıysa ekleyin; yoksa alıcının ürettiği izleme kimliğini kaydedin.
3. `file.uploaded` için `file_id`, `name`, bayt cinsinden `size`, boş olabilen `folder_id`, tam sayı `version`, mantıksal `is_new_version` alanlarını doğrulayın. Sürümü yalnızca o dosyanın revizyon sırası için kullanın.
4. `file.deleted` için `file_id`, `name`, mantıksal `permanent` alanlarını doğrulayın. Çöp kutusuna taşımada `false`, dosya/klasörü kalıcı olarak silmede her silinen dosya için `true` gönderilir.
5. `share.accessed` için `share_id`, hassas `token`, `accessed_at` ve `access_type` zorunlu olsun. Bu değer `view`, `download` veya `download_all` olmalıdır. Dosya grubu `view` kaydında `file_id` ve `folder_id` birlikte `null` olabilir. Her yerde tek kimlik istemek yerine erişim türünün izinli kimliklerini doğrulayın. Belirteci tanılama bilgilerine yazmayın.
6. Alıcının gerek duymadığı ek alanları yok sayın. Eklenmiş bir özellik ve eksik bir zorunlu özellikle deneyin. Ek alanlı örnek işlenmeli; bozuk girdi kısmi etki olmadan görünür biçimde karantinaya alınmalıdır.

Bugün yönlendirilecek şema sürümü olmadığından `payload.version` isteyen kod tüm geçerli dosya.dev olaylarını reddeder. `type` değerine göre ayırın. Gelecekteki sözleşmenin kontrollü biçimde eklenebilmesi için türe özel doğrulamayı ayrı tutun.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Veri yapısının sürümleri için Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Web kancası veri yapısının sürümlerini işleyin” başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Mevcut veri gövdeleri türe özel doğrulamadan geçer. Ek özellikler işlemeyi bozmaz; `data.version` dosya revizyon numarası olarak kalır. Bozuk olaylar paylaşım belirtecini sızdırmadan veya kısmi iş uygulamadan görünür biçimde reddedilir.

**Her yük bilinmeyen sürüm bildiriyor.** Üst düzey şema sürümü zorunluluğunu kaldırın. Mevcut uygulama böyle bir alan göndermez.

**Yeni alan reddedilmeye yol açıyor.** Katı nesne eşitliğini zorunlu alan doğrulamasıyla değiştirin. Alıcınızın kullandığı alanların tür kontrollerini koruyun.

## İlgili rehberler

- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
- [Web kancası teslimatlarını inceleyin](/developers/webhook-deliveries)
