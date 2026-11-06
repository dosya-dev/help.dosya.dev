---
{
  "articleId": "hc-webhook-create",
  "locale": "tr",
  "revision": 1,
  "title": "Web kancası uç noktası oluşturun",
  "summary": "Uygulama veya REST ile çalışma alanı web kancası kaydedin. İmzayı/teslimatı doğrulayın; yeniden deneme, uç nokta sınırı, anahtar yenileme ve silmeyi yönetin.",
  "category": "developers",
  "articleSlug": "webhook-create",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 kaynak incelemesi. Kanıt: apps/web/src/pages/integrations/webhooks.tsx; apps/web/src/router.tsx; apps/api/src/pages/api/webhooks/index.ts; apps/api/src/pages/api/webhooks/index.cap.unit.test.ts; apps/api/src/pages/api/webhooks/[id]/index.ts; apps/api/src/pages/api/webhooks/[id]/test.ts; apps/api/src/pages/api/webhooks/[id]/roll-secret.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts; apps/api/src/lib/webhooks/events.ts; apps/api/src/lib/webhooks/events.unit.test.ts; apps/api/src/lib/webhooks/guard.ts; apps/api/src/lib/webhooks/guard.unit.test.ts; apps/api/src/lib/webhooks/emit.ts; apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/deliver.unit.test.ts; apps/api/src/lib/webhooks/retry.ts; apps/api/src/lib/webhooks/retry.unit.test.ts; apps/api/src/lib/webhooks/sign.ts; apps/api/src/lib/webhooks/sign.unit.test.ts; apps/api/src/lib/ssrf-guard.ts; apps/api/src/lib/upload/finalize-session.ts; src/pages/developer/api.astro; apps/api/src/lib/access/rest-scope.ts; apps/api/src/lib/webhooks/emit.unit.test.ts; apps/api/src/lib/webhooks/authz.ts; apps/api/src/lib/webhooks/authz.unit.test.ts. Kaynak sözleşmeleri ve testler yerelde doğrulandı; üretim isteği veya erişim bilgisi kullanılmadı.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key"
  ],
  "keywords": [
    "web kancası oluşturma",
    "web kancası uç noktası",
    "web kancası gizli anahtarı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d2863ef47edf10e8f68d198dfe07f5908d659eca9b637cdc13b7943d319fb84"
}
---
İmzalı JSON bildirimlerini kendi herkese açık HTTPS alıcınızda almak için bulut depolama web kancası kurun. dosya.dev `file.uploaded`, `file.deleted` ve `share.accessed` destekler. Oluşturma uç noktayı hemen etkinleştirir. Üretim olaylarına güvenmeden alıcıyı ve özel anahtar depolamasını hazırlayın.

## Erişim ve alıcı gereksinimleri

Etkinliği sunucunuza ulaşacak alanı seçin. Web kancası yönetimi alan üyeliği ve **manage_settings** ister. Yerleşik sahip/yönetici rolleri ile bu izni verilmiş özel rol uygundur. REST erişim bilgisi ayrıca **Tam erişim**, REST API protokolü ve uç noktayla uyumlu çalışma alanı bağı ister. Salt okuma veya yalnızca yükleme anahtarı web kancası yönetemez.

Alıcı URL’si HTTPS kullanmalı ve herkese açık erişilebilir adreslere çözülmelidir. Oluşturmadan sonra DNS değişse bile localhost, özel ağ ve yasak adresler reddedilir. Hedef doğrulamadan geçerse herkese açık HTTPS geliştirme tüneli kullanılabilir. `http://localhost` kaydedilemez.

Çalışma alanı başına etkin olmayanlar dâhil **16 uç nokta** sınırı vardır. Ücretsiz planda oluşturan kişi, tüm alanlarında toplam **3 uç nokta** oluşturabilir. Önce alan sınırı kontrol edilir. Kullanılmayan uç noktayı silmeden teslimat geçmişine ihtiyacınızı değerlendirin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-create-workflow-map-2026-10-14.webp" alt="Web kancası uç noktası oluşturma: URL’yi ve belgelenen olayları girin. Hassas olmayan bir olay tetikleyip teslimatını inceleyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Web kancası uç noktası oluşturma: URL’yi ve belgelenen olayları girin. Hassas olmayan bir olay tetikleyip teslimatını inceleyin. <a class="workflow-map-full" href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: uygulamadan oluşturun

1. Doğru alan etkinken [Entegrasyonlar → Web kancaları](https://app.dosya.dev/integrations/webhooks) açın.
2. **Yeni uç nokta** seçeneğini seçin. **Yeni web kancası uç noktası** içinde **Uç nokta URL'si** alanına alıcı adresini girin.
3. **Olaylar** altında **Dosya yüklendi**, **Dosya silindi** veya **Paylaşıma erişildi** seçeneklerinden en az birini seçin. Alıcıyı sonradan tanımaya yarayacaksa **Açıklama** ekleyin.
4. **Uç nokta oluştur** seçeneğini seçin. HTTPS olmayan adres `URL must be a valid https:// address.`, boş olay seçimi `Select at least one event type.` ile reddedilir.
5. **İmzalama anahtarı** bölümünde **Kopyala** seçeneğini seçin. Pencereyi kapatmadan `whsec_` değerini alıcının gizli ayarlarına kaydedin. Bir daha gösterilmez.
6. Kart **Etkin** ve abone olunan olayların adlarını göstermelidir. **Deneme olayı gönder** seçeneğini seçip **Teslimatlar** ve alıcı günlüklerini inceleyin.

Test düğmesi `file.uploaded` yapay olayını `data.test: true`, `file_id: "test_file"`, `name: "test.txt"` ve `size: 12` ile gönderir. Gerçek dosya oluşturmaz. Yalnızca başka olaya abone olsa bile test gönderilir; alıcı bunu bilinçli işlemelidir. **Deneme olayı gönderildi** bildirimi tetiklemeyi doğrular. Başarılı teslimat ve alıcının doğrulanmış kaydı alınmayı doğrular.

## REST ile kaydedip deneyin

`DOSYA_API_KEY` değerini gizli biçimde yetkili tam erişim anahtarıyla ayarlayın. Çalışma alanı ve alıcı örneklerini kendi değerlerinizle değiştirin:

```bash
set -e
umask 077
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/webhooks' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary '{
    "workspace_id": "REPLACE_WITH_WORKSPACE_ID",
    "url": "https://receiver.example.com/dosya",
    "events": ["file.uploaded"],
    "description": "File processing receiver"
  }' -o webhook-created.json
```

`receiver.example.com` çalışmayan yer tutucudur. **201** yanıtı `ok: true` ve `webhook` içerir: `id`, `workspace_id`, `url`, `events`, `description`, `active: 1`, `source`, `secret`, `created_at`. `webhook.secret` değerini özel alıcı ayarlarına kopyalayın; API anahtarı alanına değil. Web kancası imzalama anahtarı giden olayı doğrular, REST kimlik doğrulama belirteci değildir.

`webhook.id` değerini okuyup anahtarı kaydettikten sonra testi gönderin:

```bash
DOSYA_WEBHOOK_ID=$(python3 -c 'import json; print(json.load(open("webhook-created.json"))["webhook"]["id"])')
curl --fail-with-body --silent --show-error --request POST \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/test" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries?page=1&per_page=10" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

Test yanıtı `delivery_id` döndürür. Yanıt geldiğinde teslimat hâlâ sürebilir. Liste durum, deneme, yanıt kodu ve kayıtlı hatayı gösterir. Tek seferlik anahtarı kaydettikten sonra `webhook-created.json` dosyasını kaldırın. `GET /api/webhooks?workspace_id=…`, anahtarları açmadan uç noktaları listeler.

## Alınan her isteği doğrulayın

Alıcı `Content-Type: application/json`, `User-Agent: dosya-webhooks/1` ve şu üstbilgilerle HTTP **POST** alır:

- `X-Dosya-Signature: t=TIMESTAMP,v1=LOWERCASE_HEX_HMAC`
- `X-Dosya-Event-Id`: sabit olay kimliği
- `X-Dosya-Event-Type`: olay adı
- `X-Dosya-Delivery-Id`: teslimat kaydı kimliği

JSON zarfı `id`, `type`, Unix saniyesiyle `created`, `workspace_id` ve `data` içerir. Dosya yükleme olayı `file_id`, `name`, bayt olarak `size`, `folder_id`, `version`, `is_new_version` sağlar. Alıcıyı bilgilendirir; dosya baytlarını içermez veya indirme hakkı vermez.

İmzalama anahtarıyla `timestamp + "." + raw_body` üzerinden HMAC-SHA256 doğrulayın. JSON ayrıştırmadan asıl baytları koruyun; yeniden serileştirme imzayı değiştirebilir. Sabit zamanda karşılaştırın; saatinizden **300 saniyeden** fazla uzak damgaları reddedin. Bu Node.js doğrulaması yalnızca yerleşik crypto kullanır:

```javascript
import { createHmac, timingSafeEqual } from 'node:crypto';

// rawBody must be a Buffer of the untouched HTTP request body.
export function verified(rawBody, signature, secret, now = Math.floor(Date.now() / 1000)) {
  const match = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(signature ?? '');
  if (!match || Math.abs(now - Number(match[1])) > 300) return false;
  const expected = createHmac('sha256', secret)
    .update(match[1] + '.').update(rawBody).digest();
  const received = Buffer.from(match[2], 'hex');
  return received.length === expected.length && timingSafeEqual(expected, received);
}
```

Yalnızca doğrulama başarılıysa olayı ayrıştırıp kuyruğa alın. İş etkilerinden önce zarfın `id` değeriyle anahtarlanmış tekrar engelleme kaydını kalıcı tutun. Otomatik denemeler olay/teslimat kimliğini korur. Elle yeniden teslimat aynı olay/yük için yeni teslimat kimliği kullanır. Kalıcı kabulden önce 2xx dönmek kaybedilecek işi onaylama riski taşır.

## Teslimat zamanlaması ve kurtarma

Her **2xx** teslimatı başarılı yapar. Alıcının **10 saniyelik** zaman aşımı vardır. Hızla kabul edip uzun işi kalıcı kuyruğa taşıyın. 2xx dışı yanıt, zaman aşımı ve URL doğrulama hatası başarısız denemedir. İzinli tek yönlendirme izlenebilir; ikincisi hatadır. Sorunları doğrudan kararlı alıcı URL’sinde teşhis etmek, yönlendirme zincirinde teşhis etmekten kolaydır.

İlkten sonra altı yeniden deneme değil, **toplam 6 deneme** vardır. İlki hemen çalışır. Ardışık hatalarda önceki başarısız denemeden itibaren **30 saniye, 2 dakika, 10 dakika, 1 saat ve 6 saat** beklenir. Planlama ve ağ ek gecikme yaratabilir. Bunlar teslimat süresi garantisi değildir.

Uç nokta **olaylar genelinde art arda 15 başarısız denemeden** sonra kendiliğinden kapatılır. Başarılı deneme seriyi sıfırlar. Alıcıyı düzeltin, **Teslimatlar** bölümünü inceleyip kapalı kartta **Yeniden etkinleştir** seçeneğini kullanın. Bu, hata sayacını temizler. Değişmemiş bozuk alıcıyı yeniden açmayın.

Tutulan teslimatta genişletilmiş günlükte **Yeniden teslim et** veya `POST /api/webhooks/{id}/deliveries/{delivery_id}/redeliver` kullanın. Asıl olay kimliği/yükünü koruyup başka teslimat kaydı oluşturur. Bildirimi yinelemek iş, fatura veya dış işlemi tekrarlamasın diye tekrar engelini koruyun. Test ve yeniden teslimat uç noktaları ayrı ayrı **kişi başına 300 saniyede 20 çağrı** kabul eder. **429** yanıtının `Retry-After` değerine uyun.

## Kurulum hataları ve geri alınamayan değişiklikler

| Hata | Çözüm |
| --- | --- |
| **400**, `Endpoint URL not allowed: …` | HTTPS, DNS veya belirtilen adres sorununu düzeltin. URL kayıt ve teslimatta kontrol edilir. |
| **400**, `events must be a non-empty array` | Desteklenen en az bir olay dizesi gönderin. |
| **400**, `unknown event type: …` | Tam olarak `file.uploaded`, `file.deleted` veya `share.accessed` kullanın. |
| **403**, `API key scope 'full' required` | Yetkili tam erişim bilgisi kullanın. Tek başına rol değişikliği sınırlı anahtarı genişletmez. |
| **403**, `You don't have permission to manage webhooks` | Alan yöneticisinden **manage_settings** isteyin. |
| **400**, `Webhook endpoint limit reached (16 per workspace). Delete an unused endpoint first.` | Kapalılar dâhil alan uç noktalarını inceleyin. |
| **403**, `The free plan allows 3 webhook endpoints in total. Delete one or upgrade for more.` | Tüm alanlarda oluşturduğunuz uç noktaları inceleyin. |
| **404**, `Webhook not found` veya `Delivery not found` | Yeniden denemeden kimlikleri ve uç nokta ilişkisini doğrulayın. |

**Gizli anahtarı yenile**, yeni imzalama anahtarı üretir. Eski anahtar, geçiş süresi olmadan hemen geçersiz olur. Alıcıyı yeniyi hızla kabul etmeye hazırlayın, gösterilen değeri kaydedip eskiyi kaldırın. REST karşılığı `POST /api/webhooks/{id}/roll-secret`, `secret` değerini bir kez döndürür ve **kişi başına saatte 10 yenileme** kabul eder. Görünümü kaçırırsanız yeniden yenilemek gerekir.

**Düzenle**, URL, olay, açıklama ve etkinliği değiştirebilir. **Sil** onay ister; uç noktayı **ve teslimat geçmişini** kalıcı olarak kaldırır. Geri alınamaz. Silme sonraki teslimatı durdurur ama başka sunucunun aldığı olay veya veriyi geri alamaz.

Alıcı yanıtından günlükte **500 karaktere** kadar tutulabilir. Erişim bilgisi/gizli veri içermeyen kısa ve tarafsız onay döndürün. Anahtar, imza veya hassas yükün tümü yerine olay/teslimat kimliklerini ve arındırılmış hataları kaydedin. Yapay testten sonra gerçek, hassas olmayan ve abone olunan bir olay gönderin. Sonraki üretim işlerini açmadan bir kez kabul edildiğini doğrulayın.

## Beklenen sonuç

Uç nokta seçili alanda Etkin görünür. Alıcı imzayı doğrulayıp tek olay kaydını kalıcı saklar. Teslimatlar yapay test ve hassas olmayan ve abone olunan olay için başarı gösterir. Kayıtlı anahtar alıcıda gizli tutulur; uç nokta listeleri açığa çıkarmaz.

## İlgili rehberler

- [REST kimlik doğrulamasını ayarlayın](/developers/rest-api-quickstart)
- [Entegrasyon API anahtarı oluşturun veya iptal edin](/developers/api-key)
