---
{
  "articleId": "hc-api-upload-file",
  "locale": "tr",
  "revision": 3,
  "title": "REST API ile dosya yükleyin",
  "summary": "REST yüklemesi başlatın. Tek istekle veya kaldığı yerden devam edilebilen çok parçalı yüklemeyle dosya aktarın. Sonucu doğrulayın. Sınır, çakışma ve kayıp yanıt sorunlarını güvenle çözün.",
  "category": "developers",
  "articleSlug": "api-upload-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde kaynak incelemesi yapıldı. Kanıtlar: src/pages/developer/api.astro; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/pages/api/upload/init.ts; apps/api/src/pages/api/upload/init.force-multipart.unit.test.ts; apps/api/src/lib/upload/open.ts; apps/api/src/lib/upload/init-gates.ts; apps/api/src/lib/upload/extension-policy.ts; apps/api/src/lib/upload/body-pipeline.ts; apps/api/src/lib/upload/finalize-session.ts; apps/api/src/lib/upload/content-hash.ts; apps/api/src/lib/upload/stale-multiparts.ts; apps/api/src/lib/upload/stale-multiparts.unit.test.ts; apps/api/src/lib/usage/durable-object.ts; apps/api/src/lib/access/rest-scope.ts; apps/api/src/pages/api/upload/[sessionId].ts; apps/api/src/pages/api/upload/[sessionId].abort.unit.test.ts; apps/api/src/pages/api/upload/[sessionId].content-hash.unit.test.ts; apps/api/src/pages/api/upload/[sessionId]/status.ts; apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts; apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].capped-body.unit.test.ts; apps/api/src/pages/api/upload/[sessionId]/complete.ts; apps/api/src/pages/api/upload/[sessionId]/complete.response-integrity.unit.test.ts; apps/api/src/lib/validation-policy.generated.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/lib/versioned-write.unit.test.ts; apps/api/src/pages/api/files/index.ts; apps/api/src/lib/listing/folder-listing-core.ts; apps/api/src/lib/versioned-write.allowance.unit.test.ts; apps/api/src/lib/access/rest-scope.unit.test.ts; apps/api/src/middleware.ts; apps/api/src/lib/upload/begin.ts. Kaynak kuralları ve testler yerel olarak doğrulandı. Üretim ortamına istek gönderilmedi, canlı erişim bilgileri kullanılmadı.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "REST API yükleme",
    "dosya yükleme",
    "bulut depolama",
    "çok parçalı yükleme",
    "API kimlik doğrulama"
  ],
  "sourceRevision": 6,
  "sourceHash": "a86e962ffe2d04610cc22e3e78d6f39b3d4d9c75aa9f5e9de100de7a310a2b5b"
}
---
REST API ile dosya yüklemek için yükleme oturumu oluşturun, baytları gönderin ve son dosya yanıtını okuyun. Başlatma yanıtı aktarım için yer ayırır. Saklanan dosyanın hazır olduğu anlamına **gelmez**. Küçük dosya tek PUT ile biter. Çok parçalı yükleme ayrı tamamlama çağrısı gerektirir.

## Erişim bilgisi ve hedef

[Profil → API anahtarları](https://app.dosya.dev/profile/api) açın. **Yeni API anahtarı**, ardından **Yalnızca yükleme** seçin. **Kısıtlamalar ve geçerlilik süresi → Protokoller** açın. **Yalnızca seçtiklerim** seçip **REST API** işaretleyin. **Anahtar oluştur** ile bir kez gösterilen belirteci özel olarak kaydedin. Çalışma alanı bağı desteklenir. Normal anahtarda kök klasör REST üzerinden desteklenmez.

Hedef `workspace_id` ve alt klasör için `folder_id` gerekir. Yalnızca yükleme anahtarı yükleme oturumu açıp durumunu sorgulayabilir. Normal dosya veya çalışma alanı listeleyemez. Kimlikleri ayrıca izinli okuma anahtarıyla veya açık uygulama oturumunun isteklerinden alın. Sırf hedefi bulmak için üretimde kullanılan yükleme anahtarının kapsamını geçici olarak genişletmeyin.

Kimlikleri bulmak için izinli okuma anahtarını `DOSYA_READ_API_KEY` olarak gizlice sağlayın. Çalışma alanı listesini isteyin:

```bash
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/workspaces' \
  -H "Authorization: Bearer $DOSYA_READ_API_KEY"
```

`workspaces` içinden hedef çalışma alanının `id` değerini kopyalayın. Aynı okuma izniyle `GET /api/files?workspace_id=THAT_ID` isteyip kökü inceleyin. Dönen klasörlerden hedef klasör kimliğini kopyalayın. İç içe klasörde `folder_id` de verin. Bu kimlikleri yükleme anahtarıyla kullanın. Okunabilir adlar API kimliği değildir.

Çalışma alanı üyeliğiniz **upload_files** ve yükleme sayfasına erişim izni vermelidir. Hedef üye klasör sınırları içinde, o üyeye görünür ve yeni içerik kabul edebilmelidir. Klasör/dosya kilidi, uzantı kuralı, sahibin depolama kotası, üye depolama sınırı veya çalışma alanı eşzamanlılık ayarı aktarımı durdurabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-upload-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" alt="“REST API ile dosya yükleyin” akışı: yüklemeyi oluşturun, baytları aktarıp tamamlayın. Dönen dosyanın hedef klasörde göründüğünü doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>“REST API ile dosya yükleyin” akışı: yüklemeyi oluşturun, baytları aktarıp tamamlayın. Dönen dosyanın hedef klasörde göründüğünü doğrulayın. <a class="workflow-map-full" href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-upload-file-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar: curl ile küçük deneme dosyası yükleme

`DOSYA_API_KEY` gizli olarak sağlansın. Çalışma alanı yer tutucusunu erişim izniniz olan gerçek kimlikle değiştirin. Örnek curl ve Python 3 gerektirir. **12 baytlık** dosya oluşturup çalışma alanı köküne yükler:

```bash
set -e
printf 'Hello dosya\n' > dosya-api-test.txt
DOSYA_WORKSPACE_ID='REPLACE_WITH_WORKSPACE_ID'
python3 - "$DOSYA_WORKSPACE_ID" <<'PYTHON' > upload-request.json
import json, sys
print(json.dumps({"workspace_id": sys.argv[1],
                  "file_name": "dosya-api-test.txt", "file_size": 12,
                  "mime_type": "text/plain"}))
PYTHON
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/upload/init' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary @upload-request.json -o upload-init.json
DOSYA_UPLOAD_PATH=$(python3 -c 'import json; print(json.load(open("upload-init.json"))["upload_url"])')
curl --fail-with-body --silent --show-error --request PUT \
  "https://api.dosya.dev$DOSYA_UPLOAD_PATH" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: text/plain' \
  --data-binary @dosya-api-test.txt -o upload-result.json
python3 -m json.tool upload-result.json
```

Başlatma çalışmazsa durun. Önceki denemenin eski yoluyla PUT çalıştırmayın. Bilinen hedef klasör için başlatma JSON gövdesine `"folder_id": "REPLACE_WITH_FOLDER_ID"` ekleyin. Adlar yol ayırıcıları, üst dizine geçiş ve denetim karakterlerinden temizlenir. Sonra **255 karakterlik** sınıra göre doğrulanır. `file_size` içinde MB veya biçimlenmiş metin değil gerçek tam sayı bayt gönderin.

Başlatma **201** ile `session_id`, `upload_url`, `workspace_id`, `file_name`, `file_size`, `mime_type`, `extension`, `region` ve `resumable` döndürür. En fazla **52.428.800 bayt (50 MiB)** dosyada `force_multipart: true` istenmediyse `resumable` null olur. Bölge çalışma alanından gelir. İstemcinin verdiği bölge dosyayı taşımaz.

PUT **201** yanıtı `ok: true` ve `file` içerir. `id`, `name`, `size_bytes`, `version`, `region`, `content_hash`, `hash_verified` ve `etag` dahildir. `size_bytes` değerini yerel dosyayla karşılaştırıp kimliği saklayın. Yalnızca yükleme anahtarı oturum durumuyla tamamlamayı doğrulayabilir. Sonucu ayrı incelemek için açık oturumdaki dosya listesi veya okuma anahtarı kullanın. Yükleme tek başına açık bağlantı oluşturmaz, alıcıya e-posta göndermez.

## Çok parçalı aktarım ve sürdürme

50 MiB üzerinde dönen `resumable` değerlerini kullanın. Daha kısa son parça dışında parçalar **10.485.760 bayt (10 MiB)** boyutundadır. `total_parts`, bildirilen boyutun parça boyutuna bölümünün yukarı yuvarlanmış halidir. Boyutu sıfırdan büyük dosyalar için de `force_multipart: true` kullanabilirsiniz. Sıfır baytta zorunlu çok parçalı yükleme reddedilir.

Büyük yerel dosyada 12 baytlık deneme değerlerini tutmak yerine gerçek boyuttan yeni başlatma gövdesi hazırlayın. Python komutu seçili çalışma alanıyla `upload-request.json` dosyasını değiştirir. `path` değişkenini değiştirin. Gerekirse bilinen `folder_id` ekleyin:

```bash
python3 - "$DOSYA_WORKSPACE_ID" <<'PYTHON' > upload-request.json
import json, sys
from pathlib import Path
path = Path("REPLACE_WITH_LOCAL_FILE_PATH")
print(json.dumps({"workspace_id": sys.argv[1], "file_name": path.name,
                  "file_size": path.stat().st_size,
                  "mime_type": "application/octet-stream"}))
PYTHON
```

Önceki `POST /api/upload/init` çağrısını bu gövdeyle çalıştırın. Yanıtı `upload-init.json` içine kaydedin. Aşağıdaki sürdürme programında aynı değişmemiş yerel dosyayı kullanın. Kesilince aynı oturum sürdürülsün diye başarılı başlatma JSON yanıtını saklayın. Python 3 programı eksik parçaları sırayla gönderip tamamlar. `resume-upload.py` olarak kaydedin. Gizli `DOSYA_API_KEY` ortam değişkenini ayarlayıp `python3 resume-upload.py PATH_TO_UNCHANGED_FILE upload-init.json` çalıştırın. `resumable` değeri null olmayan bir başlatma yanıtı gerektirir:

```python
import json, os, sys
from pathlib import Path
from urllib.request import Request, urlopen

base = "https://api.dosya.dev"
init = json.loads(Path(sys.argv[2]).read_text())
r = init["resumable"]
if r is None:
    raise SystemExit("Use the single PUT flow for this session")
file = Path(sys.argv[1])
if file.stat().st_size != init["file_size"]:
    raise SystemExit("Local size changed; open a new upload session")
headers = {"Authorization": "Bearer " + os.environ["DOSYA_API_KEY"]}

def call(path, method="GET", body=None):
    req = Request(base + path, data=body, method=method,
                  headers={**headers, "Content-Type": "application/octet-stream"})
    with urlopen(req) as response:
        return json.load(response)

state = call(r["status_url"])
if state["status"] == "complete":
    print("Already complete; file:", state["file_id"])
    raise SystemExit(0)
if state["status"] == "failed":
    raise SystemExit("Session failed; open a fresh session and resend the file")
done = set(state["uploaded_parts"])
with file.open("rb") as stream:
    for number in range(1, r["total_parts"] + 1):
        chunk = stream.read(r["part_size"])
        if number not in done:
            call(r["part_upload_url"] + "/" + str(number), "PUT", chunk)
result = call(r["complete_url"], "POST", b"")
print("Stored file:", result["file"]["id"], "bytes:", result["file"]["size_bytes"])
```

Yerel dosya değişmesin. Eşit boyut eşit içeriği garanti etmez. Parça numarası birden başlar, `total_parts` değerini aşamaz. Kayıtlı parçayı tekrar denemek `already_uploaded: true` ile saklanan ETag döndürür. Parçanın baytlarını değiştirmez. HTTP **413** ve `Part exceeds the 10 MB part size`, parçanın fazla büyük olduğunu belirtir. Boş parça `Empty part data` ile reddedilir.

Tamamlama isteği `complete_url` adresine `POST` gönderir. Parçaları sunucu zaten izler. İstemci ETag dizisi gerekmez. Eksik parça yanıtı `Only N of M parts uploaded. Upload remaining parts before completing.` der. Durumu sorgulayıp eksik numaraları gönderin, tekrar tamamlayın. Başlatmayı, tekrarlandığında aynı sonucu veren bir işlem olarak değerlendirmeyin. Başka oturum açar. Bu uç noktayı `Idempotency-Key` üstbilgisi korumaz.

## Zaman aşımı, çakışma ve güvenli kurtarma

`GET /api/upload/{session_id}/status`; `status`, `bytes_uploaded`, `uploaded_parts`, `part_size`, `total_parts`, `has_multipart` ve `file_id` döndürür. Tamamlanana kadar `file_id` null olur. Son yanıt kaybolursa önce bunu kontrol edin. Durumu `complete` olan oturum ve dosya kimliği yeni sürüm yüklemeden sonucu almanızı sağlar.

Hiç başlamamış bekleyen oturum, etkinlik olmadan **10 dakika** sonra kaldırılabilir. Başlamış çok parçalı oturum, **24 saat** boyunca yazma ulaşmazsa temizliğe uygun olur. Bu kesin sona erme süresi değildir. Kaldırılmış oturumu yeni başlatmayla açıp tüm parçaları yeniden gönderin. Terk edilmiş anahtar eşzamanlı aktarım hakkı yenilenmeden **15 dakika** sonra sona erer. Parça istekleri etkin yüklemenin hakkını yeniler.

| Hata | Çözüm |
| --- | --- |
| **403**, `You don't have upload permission in this workspace` | Çalışma alanı yöneticisinden işlem izni isteyin veya izinli hedef seçin. |
| **403**, `You don't have access to the upload page` | REST yüklemesinde rol, yükleme izni yanında sayfa erişimi de gerektirir. |
| **404**, `Destination folder not found` | Kimliğin bu çalışma alanında ve görünür olduğunu doğrulayın. Klasör adıyla değiştirmeyin. |
| **403**, `folder_locked` | Yeniden denemeden önce yetkili yöneticiyle hedef kilidini çözün. |
| **400**, `File exceeds the … GB size limit for this workspace` | Küçük dosya kullanın veya yönetici çalışma alanı kuralını değiştirsin. |
| Anahtar dosya boyutu sınırı için **413** | Yalnız daha büyük sınır onaylıysa anahtarı değiştirin. Gerçekte alınan baytlar da denetlenir. |
| `error_code: concurrent_upload_limit` içeren **400** | Diğer aktarımları bitirin veya iptal edin. Yanıttaki `max_concurrent_uploads` inceleyin. |
| **409**, `Upload session is already complete` | Durumu sorgulayıp saklanan dosya kimliğini alın. |
| **429** veya yeniden denenebilir **503** | `Retry-After` değerine uyun. Çok parçalı durumu saklayıp eksik parçaları deneyin. Paralel yeni oturumlar açmayın. |

Depolama, boyut/uzantı, üye başına sınır ve eşzamanlı yükleme denetimleri hedef/sürüm doğrulamasından önce yapılır. Tamamlama geçerli sınırları alınan baytlarla yeniden kontrol eder. Başlatmanın başarılı olması tamamlamanın da başarılı olacağını garanti etmez.

Erişiminiz uygunsa aynı adlı yükleme mevcut dosyanın yeni sürümü olarak kaydedilebilir. Yükleme her zaman yalnızca yeni dosya oluşturmaz. Bilinçli değiştirmede başlatmaya `file_id` ve son görülen `expected_version` ekleyin. Eski sürüm **409** `version_conflict` üretir. Yenileyip daha yeni veriyi değiştirip değiştirmemeye karar verin. Yanlışlıkla sürüm değiştirmemek için benzersiz deneme adı kullanın. Çalışma alanının max_versions saklama kuralı, başarılı değiştirmeden sonra eski sürüm nesnelerini kalıcı olarak silebilir. Ayar yoksa varsayılan **10 sürüm kaydı** tutulur. Sınırsız geçmiş varsaymak yerine değiştirmeden önce gereken eski sürümleri kaydedin.

Bitmemiş oturumu bırakmak için aynı yetkilendirmeyle `DELETE /api/upload/{session_id}` gönderin. Kısmi depolamayı iptal edip oturumu kaldırır. Olmayan veya başarısız oturum `ok: true` ve `already_gone: true` döndürür. Tamamlananlar **409** döndürür. Bu iptal uç noktası onları silmez. İptal kaydedilmemiş aktarım ilerlemesini atar. Tamamlanmış dosya veya sürümü geri almaz.

Tek PUT yolunda isterseniz beklenen SHA-256 için tam 64 onaltılık karakter içeren `X-Dosya-Sha256` gönderin. Eşleşme `hash_verified: true` ayarlar. Uyuşmazlık **400** `hash_mismatch` ile beklenen ve alınan özetleri verir. Üstbilgi yoksa false, doğrulama hatası değil istemci özeti verilmemesi demektir. Çok parçalı tamamlama aynı tek istek özeti garantisini vermez. Bütünlük şartsa indirilen baytları ayrıca doğrulayın.

Belirteçleri hata ayıklama izlerinden uzak tutun. Oturum üstverisini gizli tutun. Kayıp belirteç maskeli liste satırından geri alınamaz. Açığa çıkan erişim bilgilerini geçersiz kılın. Yükleme yetkilendirme üstbilgilerini desteğe göndermeyin.

## Beklenen sonuç

Tamamlanmış oturum seçilen çalışma alanı ve klasörde kalıcı olarak saklanan dosyayı belirtir. Dönen bayt sayısı alınan gövdeyi yansıtır. Aynı adlı mevcut hedefe bunun yerine yeni sürüm eklenebilir. Başarılı saymadan kimlik, boyut ve sürümü doğrulayın.

## İlgili rehberler

- [İzin kapsamı belirlenmiş API erişim bilgisi oluşturma](/developers/api-key)
- [Dosya baytlarını indirerek doğrulama](/developers/api-download-file)
