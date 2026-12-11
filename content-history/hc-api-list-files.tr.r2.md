---
{
  "articleId": "hc-api-list-files",
  "locale": "tr",
  "revision": 2,
  "title": "REST API ile klasör ve dosyaları listeleyin",
  "summary": "Okuma izinli anahtarla GET /api/files çağırın. Tek çalışma alanı veya klasörde sayfaları izleyin. Erişim, kilit, gizli içerik ve izin kapsamı retlerini yorumlayın.",
  "category": "developers",
  "articleSlug": "api-list-files",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-10-14 tarihinde kaynak incelemesi yapıldı. apps/api/src/pages/api/files/index.ts; apps/api/src/lib/listing/folder-listing-core.ts; apps/api/src/lib/paging.ts; apps/api/src/lib/list-sort.ts; apps/api/src/lib/access/rest-scope.ts; apps/api/src/lib/access/rest-scope.unit.test.ts; apps/api/src/pages/api/files/index.homes.unit.test.ts; apps/api/src/pages/api/files/index.hidden-parent.unit.test.ts; ve apps/api/src/pages/api/files/index.folder-lock-ancestor.unit.test.ts üzerinden sorgu parametreleri, sayfalama sınırları, yanıt alanları, sıralama, çalışma alanı ve klasör denetimleri, gizli/kilitli klasör davranışı, rol izni ve REST kapsamı doğrulandı. Yalnız yerel kaynak kanıtları kullanıldı. Üretim ortamına istek gönderilmedi. 2026-10-22 tarihinde örnek düzeltildi: Python sayfalama örneği için DOSYA_WORKSPACE_ID dışa aktarıldı. API isteği göndermeden yalıtılmış yerel kabukta ortam değişkeninin aktarımı doğrulandı.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "GET /api/files isteği",
    "bulut depolama dosyaları listeleme API",
    "REST API dosya listeleme",
    "dosya sayfalama API",
    "folder_id parametresi"
  ],
  "sourceRevision": 8,
  "sourceHash": "6c92d9f8cae89f38d41e9acf10ac28d88ef3aebe92379e349fbb7ca389e0f161"
}
---
Tek çalışma alanı konumunda görünen klasör ve dosyaları listelemek için `GET https://api.dosya.dev/api/files` kullanın. İstek üstveri, gezinti yolu, izinler ve dosya sayfalaması döndürür. Dosya baytlarını döndürmez, paylaşım bağlantısı oluşturmaz.

## Erişim bilgisi ve izin gereksinimleri

**Protokoller** altında **REST API** izni olan **Salt okunur**, **Yedekleme** veya **Tam erişim** API anahtarı oluşturun. Entegrasyon başka çalışma alanlarını listelememeliyse hedef çalışma alanıyla sınırlayın. Normal klasöre bağlı API anahtarları REST üzerinde reddedilir. Bu uç noktada kök klasör seçmeden çalışma alanıyla sınırlayın.

Anahtar kendisini oluşturan hesabın erişimini daraltır. Hesap yine çalışma alanına üye olmalı, rolünde `access_files` bulunmalıdır. Liste dönmeden önce klasör sınırı, gizli klasör kuralları, tam kilitler ve çalışma alanı üyeliği denetlenir.

**Yalnızca yükleme** anahtar bu GET uç noktasını çağıramaz. Ret mesajı işlemi tam adıyla belirtir: `This credential's scope is 'upload' and cannot perform GET /api/files`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-files-workflow-map-2026-10-14.webp" alt="Çalışma alanı kimliği ve okuma anahtarından sayfalı üstveriye ve erişim sınırı kontrollerine uzanan REST listeleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bilinen bir çalışma alanı kökünü listeleyip sayfaları izleyin. Kısıtlı veya gizli içeriğin yanıtta görünmediğini doğrulayın. <a class="workflow-map-full" href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

Gizli anahtarı özel olarak ayarlayın. `GET /api/workspaces` yanıtından gelen çalışma alanı kimliğini kullanın:

```bash
read -r -s -p 'API key: ' DOSYA_API_KEY
printf '\n'
export DOSYA_API_KEY
export DOSYA_WORKSPACE_ID='ws_REPLACE_ME'

curl --fail-with-body --silent --show-error --get \
  'https://api.dosya.dev/api/files' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  --data-urlencode "workspace_id=$DOSYA_WORKSPACE_ID" \
  --data-urlencode 'page=1' \
  --data-urlencode 'per_page=100' \
  --data-urlencode 'sort=name' \
  --data-urlencode 'dir=asc' \
  -o files-page-1.json

python3 -m json.tool files-page-1.json
```

`workspace_id` zorunludur. Eksikse `workspace_id is required` döner. `folder_id` yoksa çalışma alanı kökü listelenir. Hesap bir klasörle sınırlıysa bunun yerine üyenin sınırlandırıldığı kök listelenir.

Başarılı JSON şunları içerir:

- `folders`: mevcut konumdaki alt klasörlerin üstverisi.
- `files`: dosya üstverisinin mevcut sayfası. Sonraki dosya yollarında kullanılan kimlikler dahildir.
- `breadcrumbs`: alt klasör listelenirken kökten mevcut klasöre gezinti yolu etiketleri.
- `workspace_id` ve çözümlenen `folder_id`.
- `can_lock`, `can_hide` ve `folder_view_only`: çağıranın mevcut rolü ve klasör durumuna göre.
- `pagination.page`, `per_page`, `total_files` ve `total_pages`.

Klasörler ve dosyalar ayrı dizilerdir. `total_files` ve `total_pages` alt klasör sayısını değil dosya sayfasını tanımlar.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-12-11.webp"><img src="/screenshots/api-key-permission-2026-12-11.webp" alt="REST ile klasör ve dosya üstverisi listelemeye uygun Salt okunur seçeneği bulunan dosya.dev API anahtarı izin seçicisi." width="580" height="737" loading="lazy" decoding="async" /></a><figcaption>**Salt okunur** anahtar listeleme için yeterlidir. Aynı erişim bilgisiyle yükleme, taşıma, paylaşma ve silmeyi engeller. <a href="/screenshots/api-key-permission-2026-12-11.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Alt klasörü listeleme veya ada göre süzme

Bir klasörün doğrudan alt öğelerini listelemek için bilinen klasör kimliğini gönderin:

```bash
DOSYA_FOLDER_ID='fld_REPLACE_ME'
curl --fail-with-body --silent --show-error --get \
  'https://api.dosya.dev/api/files' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  --data-urlencode "workspace_id=$DOSYA_WORKSPACE_ID" \
  --data-urlencode "folder_id=$DOSYA_FOLDER_ID" \
  --data-urlencode 'q=invoice' \
  --data-urlencode 'page=1' \
  --data-urlencode 'per_page=100'
```

`q` baştaki ve sondaki boşluklardan arındırılır. Adlarla büyük/küçük harfe duyarsız biçimde eşleştirilir. Özel joker karakterler ham SQL deseni değil arama metni sayılır. Klasörle sınırlı üye izinli alt ağaç dışında klasör belirtirse HTTP 403 ile `This folder is outside the folder you're confined to` alır.

Desteklenen sıralama anahtarları: `name`, `size`, `created`, `modified`, `taken`, `type`, `extension`, `version`, `uploader`, `region`, `origin`, `shares` ve `comments`. Yalın anahtarla `dir=asc` veya `dir=desc` kullanın. `newest`, `oldest`, `largest` ve `smallest` gibi eski değerler de kabul edilir. Tanınmayan değerde güvenli varsayılan kullanılır: en yeni öğe önce gelir.

## Tüm dosya sayfalarını alın

Varsayılan sayfa boyutu 100 olur. `per_page`, **10–500** aralığına çekilir. `page` 1 ile başlar. Dönen sayfa `pagination.total_pages` değerine ulaşana kadar devam edin:

```python
import json, os, urllib.parse, urllib.request

base = 'https://api.dosya.dev/api/files'
workspace = os.environ['DOSYA_WORKSPACE_ID']
key = os.environ['DOSYA_API_KEY']
page = 1

while True:
    query = urllib.parse.urlencode({
        'workspace_id': workspace,
        'page': page,
        'per_page': 500,
        'sort': 'name',
        'dir': 'asc',
    })
    req = urllib.request.Request(base + '?' + query,
        headers={'Authorization': 'Bearer ' + key})
    with urllib.request.urlopen(req) as response:
        body = json.load(response)
    for item in body['files']:
        print(item['id'], item['name'], item['size_bytes'])
    if page >= body['pagination']['total_pages']:
        break
    page += 1
```

Konum tabanlı sayfalar arasında dosyalar değişebilir. Tutarlı dışa aktarma için eşzamanlı ad değiştirme, yükleme ve silmeden kaçının. Yinelenen satırları dosya kimliğine göre kaldırın.

## Erişim ve kilit yanıtlarını yorumlayın

| Yanıt | Anlamı ve sonraki adım |
| --- | --- |
| **401**, `Not authenticated` veya geçersiz anahtar metni | Tam taşıyıcı belirteci yeniden sağlayın. Geçerlilik süresini veya geçersiz kılınmayı kontrol edin. |
| **403**, `This API key is not permitted to use the api surface` | REST API içeren protokol seçimiyle anahtar oluşturun. |
| **403**, `Not a member of this workspace` | Çalışma alanı kimliğini doğrulayıp üyeliği yeniden sağlayın. Anahtar üyelik veremez. |
| **403**, `You don't have access to the files page` | Mevcut rolde `access_files` yoktur. Çalışma alanı yöneticisinden ayarlamasını isteyin. |
| `error: "folder_locked"` ve `lock_mode: "full_lock"` içeren **403** | Yetkili akışla klasör kilidini açın. Entegrasyon kilitli klasör destekliyorsa mevcut `ut` belirtecini sağlayın. |
| **404**, `Folder not found` | Bu istek sahibi açısından klasör yoktur. Gizli klasör veya gizli üst klasördeki klasör de olabilir. Yanıttan gizli içerik sonucu çıkarmayın. |

Çağıranın gizli içerik yönetme izni yoksa gizli dosya ve klasörler normal sonuçlardan çıkarılır. `view_only` klasör listelenebilir. Yanıtta `folder_view_only: true` ayarlanır. Böylece istemci indirme işlemlerini gizleyebilir.

## Beklenen sonuç

Her istek HTTP 200 ile erişim bilgisi sahibinin istenen konumda görebildiği klasör ve dosyaları döndürür. `pagination.total_pages` izlenerek bayt indirmeden veya çalışma alanını değiştirmeden erişilebilir dosyalar alınır.

## İlgili rehberler

- [REST API ile başlama](/developers/rest-api-quickstart)
- [Okuma izinli API anahtarı seçme](/developers/api-key-scopes)
- [API hataları ve sayfalamayı yönetme](/developers/api-errors-pagination)
