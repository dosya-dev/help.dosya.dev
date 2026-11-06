---
{
  "articleId": "hc-webhook-signature",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev web kancası imzalarını doğrulayın",
  "summary": "X-Dosya-Signature zamanını ve HMAC değerini dokunulmamış istek gövdesiyle doğrulayın. Tekrarlı istekleri reddedip açığa çıkan anahtarları güvenle yenileyin.",
  "category": "developers",
  "articleSlug": "webhook-signatures",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 kaynak incelemesi. Üstbilgi biçimi, HMAC girdisi, SHA-256 çıktısı, tek seferlik anahtar gösterimi, ham istek teslimatı ve yenileme apps/api/src/lib/webhooks/sign.ts; apps/api/src/lib/webhooks/sign.unit.test.ts; apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/deliver.unit.test.ts; apps/api/src/pages/api/webhooks/[id]/roll-secret.ts; apps/web/src/pages/integrations/webhooks.tsx; src/pages/developer/api.astro ile doğrulandı. Yalnızca yerel kaynak kanıtı; üretim isteği yapılmadı.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries",
    "hc-webhook-rotate-secret"
  ],
  "keywords": [
    "X-Dosya-Signature doğrulama",
    "web kancası imza doğrulama",
    "web kancası HMAC SHA-256",
    "web kancası imzalama anahtarı",
    "web kancası tekrar koruması"
  ],
  "sourceRevision": 6,
  "sourceHash": "73f675fbfa64921b430d255d21d6048cfc37a6923c05ceed3a66800914b93c46"
}
---
JSON ayrıştırmadan veya işe başlamadan her web kancasını doğrulayın. dosya.dev tam istek gövdesini uç noktanın `whsec_` anahtarıyla imzalayıp sonucu `X-Dosya-Signature` içinde gönderir. Geçerli imza o anahtara sahip olunduğunu kanıtlar. Sonraki işin gerektirebileceği yetkilendirme kontrolünün yerine geçmez.

## İmza sözleşmesi

Üstbilginin tam biçimi:

```text
t=UNIX_SECONDS,v1=64_LOWERCASE_HEX_CHARACTERS
```

`HMAC-SHA256(secret, timestamp + "." + raw_body)` hesaplayıp 32 baytlık özeti sabit zamanlı işlemle `v1` ile karşılaştırın. `raw_body`, dokunulmamış HTTP varlık baytlarıdır. JSON ayrıştırıp yeniden serileştirmek, boşluk değiştirmek, Unicode normalleştirmek veya satır sonu dönüştürmek farklı özet üretir.

Tekrar koruması için `t` kullanın. dosya.dev API başvurusu alıcı saatinden **300 saniyeden** fazla uzak imzayı reddetmeyi önerir. Alıcı saatlerini eşit tutun, olayı kuyruğa almadan zamanı değerlendirin. Beş dakikalık kontrolü alıcınız yapar; dosya.dev uygulamanızın uygulayıp uygulamadığını bilmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-signatures-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-signatures-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" alt="Gövdeyi koruma, zamanı kontrol etme, HMAC-SHA256 hesaplama ve ancak sonra olayı ayrıştırma üzerinden dosya.dev imza doğrulama sırası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce baytları alın, eski zaman damgalarını reddedin, sabit uzunluktaki özetleri karşılaştırın. Yalnızca özgünlük doğrulandıktan sonra JSON ayrıştırın. <a class="workflow-map-full" href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-signatures-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

Yolu asıl gövdeyi içeren `Buffer` sunacak şekilde ayarlayın. Çatıların JSON ara katmanı gövdeyi tüketir veya dönüştürür. Bu yüzden genel JSON ayrıştırıcıdan önce bu yola ham gövde işleme uygulayın.

```javascript
import { createHmac, timingSafeEqual } from 'node:crypto';

export function verifyDosya(rawBody, signatureHeader, secret, nowSeconds) {
  const match = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(signatureHeader ?? '');
  if (!match) return { ok: false, reason: 'malformed signature' };

  const timestamp = Number(match[1]);
  const now = nowSeconds ?? Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(timestamp) || Math.abs(now - timestamp) > 300) {
    return { ok: false, reason: 'stale timestamp' };
  }

  const expected = createHmac('sha256', secret)
    .update(match[1] + '.')
    .update(rawBody)
    .digest();
  const received = Buffer.from(match[2], 'hex');
  const valid = received.length === expected.length && timingSafeEqual(received, expected);
  return valid ? { ok: true, timestamp } : { ok: false, reason: 'signature mismatch' };
}
```

`Buffer` verin. `rawBody` olarak önceden ayrıştırılmış nesne kullanmayın. İşlev `ok: true` döndürünce JSON ayrıştırın. Beklenen üst düzey `id`, `type`, `created`, `workspace_id`, `data` alanları zorunlu olsun. Olay kimliğini benzersiz tekrar önleme deposuna yazın. Kalıcı kabulden sonra 2xx döndürün. dosya.dev 2xx dışını ve zaman aşımını yeniden dener; doğrulamayı doğru yapan alıcı da aynı olayı tekrar görebilir.

## Geçerli ve geçersiz yolları deneyin

1. Kontrollü uç noktada [Entegrasyonlar → Web kancaları](https://app.dosya.dev/integrations/webhooks) açıp **Deneme olayı gönder** seçeneğini seçin.
2. Alıcının imzalı isteği kabul edip `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id`, olay türü ve zamanı kaydettiğini doğrulayın. İmza/anahtarı kaydetmeyin.
3. Yerel testte üstbilgiyi koruyup alınan gövdenin tek baytını değiştirin. JSON işlemeden doğrulama reddetmelidir.
4. Farklı anahtarı, eksik üstbilgiyi, bozuk onaltılık değeri ve izin verilen zaman penceresinin 301 saniye dışındaki bir zaman damgasını deneyin. Bunların hiçbiri işi kuyruğa almamalıdır.
5. Geçerli olayı yeniden teslim edin. Benzersiz olay kimliği kısıtının ikinci iş etkisini önlediğini doğrulayın.

dosya.dev içindeki **Başarılı** rozeti uç noktanın 2xx döndüğünü belirtir. Alıcının imzayı kontrol ettiğini kanıtlamaz. Belirleyici kanıt olarak alıcı tarafında geçerli/geçersiz durum testini tutun.

## İmza uyuşmazlığının nedenini bulun

| Belirti | Düzeltme |
| --- | --- |
| Dağıtımdan sonra her teslimat hatalı | Yol JSON/form ara katmanından önce baytları almalı ve tam bu uç noktanın anahtarını kullanmalıdır. |
| Yalnızca ASCII dışı veya biçimli yükler hatalı | HMAC girdisinden metin çözme ve yeniden serileştirmeyi kaldırın; alınan baytların özetini hesaplayın. |
| Geçerli trafik eski sayılıyor | Alıcı saatini eşitleyin. Milisaniye yerine Unix saniyesi karşılaştırın. |
| Yakalanmış eski istekler hâlâ geçiyor | 300 saniyelik pencereyi ve kalıcı olay kimliği kaydını ekleyin. |
| **Gizli anahtarı yenile** sonrası hatalar başladı | Yeni gösterilen anahtarı kurun. Önceki anahtar yeni teslimatlarda hemen geçersiz olur. |

Anahtar **İmzalama anahtarı** içinde yalnızca oluşturma veya yenilemede görünür. Kaybedilirse **Gizli anahtarı yenile** gerekir. Eski değer birlikte kullanım süresi olmadan geçersiz olur. Yenileme uç noktası kişi başına saatte 10 çağrı kabul eder, yeni değeri bir kez döndürür. Anahtar kaynak kontrolü, günlük, görüntü veya sohbete girdiyse yalnızca açık kopyayı silmek yerine yenileyin.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Özel web kancası için gösterilen imzalama anahtarından ayrı dosya.dev Zapier kurulum sayfası." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Özel uç noktanın anahtarı **Entegrasyonlar → Web kancaları** üzerinden gösterilir. Zapier API anahtarı farklı erişim bilgisidir; HMAC doğrulamasında kullanılmamalıdır. <a href="/screenshots/zapier-setup-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Kayıtlı uç nokta anahtarıyla imzalı, güncel ve dokunulmamış istek kabul edilir. Eksik, bozuk, eski, değiştirilmiş veya yanlış imzalı istek durumu değiştirmeden reddedilir. Tekrarlanan geçerli olay iş etkisini yinelemeden onaylanır.

## İlgili rehberler

- [Uç noktayı oluşturup deneyin](/developers/webhook-create)
- [Teslimat durumu ve denemeleri inceleyin](/developers/webhook-deliveries)
- [İmzalama anahtarını yenileyin](/developers/webhook-rotate-secret)
