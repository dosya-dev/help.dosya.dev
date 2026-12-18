---
{
  "articleId": "hc-sdk-javascript-get-started",
  "locale": "tr",
  "revision": 1,
  "title": "JavaScript SDK ile başlayın",
  "summary": "dosyadev paketini npm’den yükleyin, bir API anahtarıyla bağlayın, ardından JavaScript veya TypeScript ile ilk dosyanızı yükleyin, listeleyin ve indirin.",
  "category": "developers",
  "articleSlug": "sdk-javascript-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde dosya-js deposu (package.json, README.md, src/client.ts, src/http.ts, src/errors.ts, src/types/{common,upload,files,download,shares,workspaces}.ts, src/resources/{upload,files,download,workspaces}.ts) ve npm’de yayımlanan dosyadev 0.2.0 sürümüyle yerelde karşılaştırılarak incelendi. Örnek kod, SDK tür tanımlarına karşı katı modda TypeScript ile tür denetiminden geçirildi. Canlı API’ye karşı çalıştırılmadı. Deno, Bun ve tarayıcı kullanımı sınanmadı.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-rest-api-connect",
    "hc-sdk-errors-retries",
    "hc-sdk-java-get-started"
  ],
  "keywords": [
    "javascript sdk",
    "typescript sdk",
    "dosyadev npm",
    "node.js ile dosya yükleme",
    "npm install dosyadev",
    "dosya.dev js istemcisi",
    "node’dan dosya yükleme"
  ],
  "sourceRevision": 1,
  "sourceHash": "b49fc3f4772e40410793880dae56e5b77e5d65b739e30ed1b4e1cfd26e264fe7"
}
---
JavaScript SDK’mız npm’de `dosyadev` adıyla yayımlanır. dosya.dev REST API’sini türlendirilmiş çağrılarla sarar, büyük yüklemeleri sizin için sürdürülebilir parçalara böler ve ağ koptuğunda güvenli istekleri yeniden dener. Bu rehber sizi boş bir projeden yüklenmiş, listelenmiş ve indirilmiş bir dosyaya götürür.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" alt="Dört panel: API anahtarı oluşturma, npm paketini yükleme, bir dosya yükleme ve dosyayı çalışma alanı listesinde kontrol etme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>SDK anahtarı ortamınızdan okur. Bu yüzden anahtarın kaynak kodunuzda durması hiçbir zaman gerekmez. <a class="workflow-map-full" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- **Node.js 18 veya sonrası.** Paketin çalışma zamanı bağımlılığı yoktur ve yerleşik `fetch` işlevini kullanır. Hem ES modülü hem CommonJS derlemesiyle, ayrıca TypeScript türleriyle gelir.
- **Bir API anahtarı.** [API anahtarı oluşturun ve yönetin](/developers/api-key) rehberinde anlatıldığı gibi **Profil**, ardından **API anahtarları** altında bir anahtar oluşturun. Örnek hem yükleme hem okuma yaptığı için bu rehberde **Yedekleme** veya **Tam erişim** seçin. **Yalnızca yükleme** anahtarı yükleme yapabilir ama listeleyemez veya indiremez. Protokolleri kısıtlıyorsanız **REST API** seçeneğini dahil edin.

İstemci `dos_` ile başlamayan bir anahtarı reddeder. Böylece yapıştırılan bir etiket veya kesilmiş bir değer ilk istekte değil, hemen başarısız olur.

## Yükleyin ve bağlanın

```bash
npm install dosyadev
export DOSYA_API_KEY="dos_..."
```

Bunu `report.pdf` adlı bir dosyanın yanına `first-upload.mjs` olarak kaydedin:

```javascript
import { readFile } from "node:fs/promises";
import { DosyaClient } from "dosyadev";

const client = new DosyaClient({ apiKey: process.env.DOSYA_API_KEY });

const { workspaces } = await client.workspaces.list();
const workspaceId = workspaces[0].id;

const { file } = await client.upload.file({
  workspaceId,
  fileName: "report.pdf",
  body: await readFile("report.pdf"),
  onProgress: (p) => console.log(`${p.percent}%`),
});
console.log("Uploaded", file.id);

const { files } = await client.files.list({ workspaceId, sort: "modified_desc" });
for (const f of files) console.log(f.name, f.sizeBytes);

const { url } = await client.download.getUrl(file.id, { ttl: 600 });
console.log(url);
```

`workspaces.list()` en eski çalışma alanını önce döndürür. Anahtarınız tek bir çalışma alanıyla sınırlıysa yalnızca onu görürsünüz.

## Adımlar

1. Yedekleme veya Tam erişim izniyle bir API anahtarı oluşturun ve dos_ ile başlayan değeri kopyalayın.
2. Anahtarı koda yapıştırmak yerine JavaScript kodunuzun okuduğu DOSYA_API_KEY ortam değişkeninde saklayın.
3. Node.js 18 veya sonrasını kullanan bir projede npm install dosyadev komutunu çalıştırın.
4. Yukarıdaki örneği first-upload.mjs olarak kaydedin ve yanına bir report.pdf dosyası koyun.
5. node first-upload.mjs komutunu çalıştırın ve yükleme yüzdesinin 100’e çıkmasını izleyin.
6. report.pdf dosyasının yazdırılan listede ilk sırada olduğunu ve indirme bağlantısının dosyayı açtığını kontrol edin.

## Daha büyük dosyalarda ne olur

50 MiB’a kadar olan dosyalar tek bir istekle yüklenir. Daha büyük her şey, SDK’nın birer birer okuduğu 10 MiB’lık parçalar hâlinde gönderilir. Böylece birkaç gigabaytlık bir dosya hiçbir zaman bellekte tutulmaz. Klasörde zaten bulunan bir adı yüklemek, ikinci bir kopya yerine o dosyaya yeni bir sürüm ekler. Dosyayı çalışma alanının kökü dışında bir yere koymak için `folderId` verin.

## Beklenen sonuç

Betik yükleme ilerlemesini, yeni dosya kimliğini, en üstte `report.pdf` bulunan bir listeyi ve bir indirme bağlantısını yazdırır. Bağlantının süresi, `ttl` olarak verdiğiniz saniye sayısından sonra dolar. Sunucu bu süreyi en fazla bir saatle sınırlar. Dosya web uygulamasında çalışma alanında da görünür.

## İlgili rehberler

- [API anahtarı oluşturun ve yönetin](/developers/api-key)
- [API anahtarı için okuma, yükleme, yedekleme veya tam erişim izni seçin](/developers/api-key-scopes)
- [dosya.dev SDK’larında hataları ve yeniden denemeleri yönetin](/developers/sdk-errors-retries)
- [Java SDK ile başlayın](/developers/sdk-java-get-started)
- [Bulut depolama REST API başlangıç kılavuzu](/developers/rest-api-quickstart)
