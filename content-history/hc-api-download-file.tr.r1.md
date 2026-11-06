---
{
  "articleId": "hc-api-download-file",
  "locale": "tr",
  "revision": 1,
  "title": "REST API ile dosya indirin",
  "summary": "İmzalı REST indirme URL adresi alın. Süresini veya dosya sürümünü seçin. Baytları alıp doğrulayın. Kilit, izin ve kullanım sorunlarını çözün.",
  "category": "developers",
  "articleSlug": "api-download-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde kaynak incelemesi yapıldı. Kanıtlar: apps/api/src/pages/api/files/[id]/download-url.ts; apps/api/src/lib/download-ttl.ts; apps/api/src/lib/download-ttl.unit.test.ts; apps/api/src/lib/files/download-grant-core.ts; apps/api/src/pages/api/files/[id]/download-url.access.unit.test.ts; apps/api/src/lib/files/version-one.ts; apps/api/src/pages/api/files/[id]/unlock.ts; apps/api/src/lib/access/rest-scope.ts; apps/api/src/pages/api/files/index.ts; apps/api/src/middleware.ts; apps/api/src/lib/r2-presign.ts; apps/api/src/lib/usage/enforce.ts; apps/api/src/lib/usage/plan-limits.ts; apps/web/src/components/api-keys/create-key-dialog.tsx. Depodaki kurallar ve testler yerel olarak doğrulandı. Üretim ortamına istek gönderilmedi, canlı erişim bilgileri kullanılmadı.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "REST API erişimi",
    "dosya indirme",
    "bulut depolama",
    "imzalı indirme URL adresi",
    "API kimlik doğrulama"
  ],
  "sourceRevision": 6,
  "sourceHash": "97c9d3f3a1550e770be7e327834f9d58c3e91ebc1a2aa4b7ec893964a80994f5"
}
---
Saklanan dosyayı REST API ile iki istekte indirin. Önce `GET /api/files/{file_id}/download-url` üzerinden izinli geçici URL alın. Sonra o URL ile depolamadan indirin. İzin yanıtı JSON biçimindedir. Dosya baytları veya yönlendirme değildir. Adresi gizli tutun. Elinde bulunduran herkes süresi dolana kadar izinli nesneyi alabilir.

## İndirme izniniz olan dosyayı seçin

**REST API** etkin **Salt okunur** veya **Tam erişim** API anahtarı kullanın. Gerekiyorsa **Profil → API anahtarları → Yeni API anahtarı** altında oluşturun. Bir kez gösterilen pencereyi kapatmadan tam belirteci kaydedin. Çalışma alanı bağı anahtarı sınırlayabilir. Normal klasöre bağlı anahtar bu protokolde reddedilir.

Dosya kimliğini bulmak için `GET /api/files?workspace_id=WORKSPACE_ID` kullanın. Belirli klasöre bakıyorsanız `folder_id` ekleyin. Dosya üyesi olduğunuz çalışma alanında, üye klasör sınırları içinde, size görünür ve indirilebilir olmalıdır. Rolünüz dosya sayfasına erişim iznini ve **download_files** iznini içermelidir. Önizleyebilmek yeterli değildir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-download-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-download-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-download-file-workflow-map-2026-10-14.webp" alt="“REST API ile dosya indirin” akışı: izinli indirme URL adresini isteyip hemen kullanın. İnen baytların kaynak dosyayla eşleştiğini doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>“REST API ile dosya indirin” akışı: izinli indirme URL adresini isteyip hemen kullanın. İnen baytların kaynak dosyayla eşleştiğini doğrulayın. <a class="workflow-map-full" href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-download-file-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar: indirme iznini isteyip kullanma

`DOSYA_API_KEY` değerini özel olarak ayarlayın. Aşağıdaki dosya yer tutucusunu değiştirin. Bash örneği curl ve Python 3 kullanır. İzin yanıtını özel dosya izinleriyle saklar. İmzalı URL adresini yazdırmaz:

```bash
set -e
umask 077
DOSYA_FILE_ID='REPLACE_WITH_FILE_ID'
DOSYA_GRANT_FILE=$(mktemp)
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/files/$DOSYA_FILE_ID/download-url" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -o "$DOSYA_GRANT_FILE"
python3 - "$DOSYA_GRANT_FILE" <<'PYTHON'
import json, sys
from urllib.request import urlopen
grant = json.load(open(sys.argv[1]))
with urlopen(grant["url"]) as response, open("dosya-download.bin", "wb") as output:
    while chunk := response.read(1024 * 1024):
        output.write(chunk)
from pathlib import Path
actual = Path("dosya-download.bin").stat().st_size
if actual != grant["size"]:
    raise SystemExit(f"Size mismatch: received {actual}, expected {grant['size']}")
print("Downloaded", grant["name"], "bytes:", actual, "region:", grant["region"])
PYTHON
rm -f "$DOSYA_GRANT_FILE"
```

İzin isteği başarısızsa eski JSON dosyasını okumak yerine durun. Örnek Python **3.8 veya sonrası** gerektirir. `dosya-download.bin` dosyasına yazar. Önceki indirmeyi koruyacaksanız yeniden çalıştırmadan başka yerel çıktı adı seçin.

Başarılı **200** izin yanıtı yalnız gereken alanları içerir: `url`, bayt cinsinden `size`, `name` ve `region`. Bu yolda `ok: true` yoktur. `url` adresini tüm imza parametreleriyle döndüğü gibi kullanın. Depolama isteğine dosya.dev API anahtarını eklemeyin. İzin adımı erişiminizi denetler. Depolama isteği URL imzasını kullanır.

İnen boyutu `size` ile karşılaştırın. Daha güçlü bütünlük kontrolü için yerel SHA-256 ile güvenilir kaynak özetini karşılaştırın. Yalnız aynı ad veya uzunluk içerik eşitliğini kanıtlamaz. Seçilen dosya/sürüm kimliğini doğrulama sonucuyla saklayın.

## URL süresi, sürümler ve kullanım sayımı

| Sorgu parametresi | Desteklenen davranış |
| --- | --- |
| `ttl` | Tam sayı saniye. Varsayılan **300 saniye (5 dakika)**. Pozitif değer en fazla **3.600 saniye (1 saat)** olur. Eksik, geçersiz veya pozitif olmayan değerde 300 kullanılır. |
| `version` | Pozitif sürüm numarası o kayıtlı sürümü seçer. Mevcut dosya için göndermeyin. Var olmayan geçerli sürüm **404** `Version not found` döndürür. |
| `region` | İsteğe bağlı beklenen bölge. Eşleşmezse **404** `File not found` döner. Dosyayı yeni konuma yönlendirmez. |
| `ut` | Gerekiyorsa bu kişinin tam kilitli dosyası için geçerli kilit açma belirteci. Rol veya görünürlük denetimini atlatmaz. |

Örneğin `/api/files/FILE_ID/download-url?version=1&ttl=3600`, ilk sürümü bir saatlik URL ile ister. Daha önce hiç düzenlenmemiş dosyanın ilk sürümü, eski sürüm kaydı olmasa da desteklenir. Açık pozitif tam sayı kullanın. Bozuk `version` girdisi güvenilir sürüm seçme yolu değildir.

Geçerlilik süresi ilk GET kadar sonraki Range istekleri için de önemlidir. Uzun süren indirme veya medya oynatmada bir saatlik üst sınıra kadar yeterli TTL isteyin. Depolama süresi dolmuş URL adresini reddederse hâlâ izinli erişim bilgisiyle yeni izin alın. Eski URL süre parametrelerini düzenlemek imzayı geçersiz kılar.

Geçerli anahtar/plan indirme baytı hakkından seçilen sürümün tam boyutu **izin verildiği anda** düşülür. Hiç almasanız veya yalnız aralık okusanız da sayılır. Tekrarlı izinler hakkı birkaç kez tüketebilir. Her parça için yeni URL istemek yerine süresi dolmamış özel izni iş içinde önbelleğe alın. İndirme denetim olayı iznin verildiğini kaydeder. Alıcının tüm baytları aldığını kanıtlamaz.

## Erişilemeyen indirmeyi araştırın

| Durum ve hata | Anlamı ve çözüm |
| --- | --- |
| **401**, `Invalid or expired API key` | Yeni izin istemeden eksik, geçersiz kılınmış veya süresi dolmuş belirteci değiştirin. |
| **403**, `Access denied` | Dosyanın çalışma alanına üye değilsiniz. |
| **403**, `This file is outside the folder you're confined to` | Üyeliğin klasör sınırı bu dosyayı dışlar. |
| **403**, `You don't have download permission` | Yöneticiden indirme izni isteyin. Önizleme izni yerine geçemez. |
| **403**, `This file is view-only and cannot be downloaded` | Yalnız görüntüleme kilidine uyun. Uç nokta indirilebilir bayt vermez. |
| **403**, `This file is locked. Enter the lock password to access it.` | Yetkili kilit açma akışından geçerli belirteç alıp `ut` gönderin. |
| **403**, `Invalid or expired unlock token. Please re-enter the password.` | Yetkili kilit açmayı tekrarlayın. Eski belirteç artık geçersizdir. |
| **404**, `File not found` | Kimlik ve varsa bölgeyi kontrol edin. Gizli içerik ve kilitli üst klasörler bilerek eksik içerikle aynı yanıtı verir. |
| `Retry-After` içeren **429** | Belirtilen saniye kadar bekleyin. Anahtarın istek veya indirme baytı sınırı URL oluşmadan izni reddedebilir. |
| **500**, `Download failed: …` | URL imzalanamadı. Hassas bilgileri çıkarılmış hatayı saklayıp sonra deneyin. Depolama ayrıntıları veya erişim bilgilerini günlüklerde yayımlamayın. |

Tam kilitli dosyayı `POST /api/files/{file_id}/unlock` ve JSON `{"password":"REPLACE_WITH_LOCK_PASSWORD"}` ile açabilirsiniz. Dönen `unlock_token` **bir saat** geçerlidir, çağırana aittir ve kilidi kaldırmaz. Bu POST tam kapsam gerektirir. Salt okunur REST anahtarı çağıramaz. Parola adımında ayrıca izinli tam erişimli anahtar veya oturum açılmış uygulama kullanın. Belirteci gizli tutun. Tekrarlı parola tahmini yapmayın. Kilit açma istek sıklığı sınırlıdır.

URL imzalanmadan çalışma alanı üyeliği, dosya sayfası erişimi, klasör sınırı, indirme izni, gizli/üst klasör kilitleri, dosya kilidi, sürüm ve bayt hakkı denetlenir. İznin süresinin dolması dosyayı silmez. İndirme paylaşım bağlantısı oluşturmaz veya seçili alıcıya bildirim göndermez.

## İnen kopyayı ve URL adresini koruyun

API anahtarını geçersiz kılmak yeni kimlik doğrulamalı izinleri engeller. Önceden verilmiş depolama URL adresini iptal etmez. Kısa TTL süresinin dolmasını bekleyin. İmzalı adresleri ekran görüntüsü, sorun raporu, sorgu günlüğü veya analizlere koymayın. Gizli bilgiler varken kabuk komutlarını izleme açıkken çalıştırmayın.

Yerel dosya artık kontrolünüzde ayrı kopyadır. Buluttaki dosyayı silmek veya değiştirmek bu kopyayı kaldırmaz. Kullanımdan sonra geçici izin dosyasını kaldırın. İndirilen veriyi içeriğin gerektirdiği izinlerle saklayın.

## Beklenen sonuç

Yerel çıktıda seçilen dosya sürümü ve izin yanıtının bildirdiği boyut vardır. Saklanan dosya çalışma alanında kalır. Geçici URL yalnız süresi boyunca erişim verir. İndirilen kopya o süreden bağımsız kullanılabilir kalır.

## İlgili rehberler

- [REST API kimlik doğrulama ve çalışma alanı listeleme](/developers/rest-api-quickstart)
- [İndirme izninde kullanılan erişim bilgisini yönetme](/developers/api-key)
