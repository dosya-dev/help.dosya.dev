---
{
  "articleId": "hc-sdk-javascript-get-started",
  "locale": "it",
  "revision": 1,
  "title": "Iniziare con l’SDK JavaScript",
  "summary": "Installa il pacchetto dosyadev da npm, collegalo con una chiave API, poi carica, elenca e scarica il tuo primo file da JavaScript o TypeScript.",
  "category": "developers",
  "articleSlug": "sdk-javascript-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nel repository dosya-js (package.json, README.md, src/client.ts, src/http.ts, src/errors.ts, src/types/{common,upload,files,download,shares,workspaces}.ts, src/resources/{upload,files,download,workspaces}.ts) e sulla versione npm pubblicata dosyadev 0.2.0. Il codice di esempio è stato controllato nei tipi con TypeScript in modalità strict sulle definizioni dell’SDK. Non è stato eseguito sull’API di produzione e l’uso con Deno, Bun e nel browser non è stato provato.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-rest-api-connect",
    "hc-sdk-errors-retries",
    "hc-sdk-java-get-started"
  ],
  "keywords": [
    "sdk javascript",
    "sdk typescript",
    "dosyadev npm",
    "caricare file con node.js",
    "npm install dosyadev",
    "client js dosya",
    "upload file da node"
  ],
  "sourceRevision": 1,
  "sourceHash": "b49fc3f4772e40410793880dae56e5b77e5d65b739e30ed1b4e1cfd26e264fe7"
}
---
Il nostro SDK JavaScript è pubblicato su npm come `dosyadev`. Racchiude l’API REST di dosya in chiamate tipizzate, divide al posto tuo i caricamenti grandi in parti riprendibili e ripete le richieste sicure quando la rete cade. Questa guida ti porta da un progetto vuoto a un file caricato, elencato e scaricato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano la creazione di una chiave API, l’installazione del pacchetto npm, il caricamento di un file e il suo controllo nell’elenco dello spazio di lavoro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’SDK legge la chiave dall’ambiente, quindi non deve mai comparire nel codice sorgente. <a class="workflow-map-full" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- **Node.js 18 o successivo.** Il pacchetto non ha dipendenze a runtime e usa il `fetch` integrato. Include sia la build come modulo ES sia quella CommonJS, oltre ai tipi TypeScript.
- **Una chiave API.** Creala in **Profilo**, poi **Chiavi API**, come descritto in [Crea e gestisci una chiave API](/developers/api-key). Per questa guida scegli **Copia di sicurezza** o **Accesso completo**, perché l’esempio sia carica sia legge. Una chiave **Solo caricamento** può caricare ma non elencare né scaricare. Se limiti i protocolli, includi **API REST**.

Il client rifiuta una chiave che non inizia con `dos_`, così un’etichetta incollata per errore o un valore troncato danno subito errore invece che alla prima richiesta.

## Installa e collega

```bash
npm install dosyadev
export DOSYA_API_KEY="dos_..."
```

Salva questo codice come `first-upload.mjs` accanto a un file chiamato `report.pdf`:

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

`workspaces.list()` restituisce per primo lo spazio di lavoro più vecchio. Se la chiave è limitata a un solo spazio di lavoro, vedi soltanto quello.

## Passaggi

1. Crea una chiave API con il permesso Copia di sicurezza o Accesso completo e copia il valore che inizia con dos_.
2. Salva la chiave nella variabile d’ambiente DOSYA_API_KEY letta dal tuo JavaScript, invece di incollarla nel codice.
3. Esegui npm install dosyadev in un progetto che usa Node.js 18 o successivo.
4. Salva l’esempio qui sopra come first-upload.mjs e metti accanto un file report.pdf.
5. Esegui node first-upload.mjs e osserva la percentuale di caricamento salire fino a 100.
6. Verifica che report.pdf sia il primo nell’elenco stampato e che il link di download apra il file.

## Cosa succede con i file più grandi

I file fino a 50 MiB vengono inviati con una sola richiesta. Quelli più grandi viaggiano in parti da 10 MiB che l’SDK legge una alla volta, quindi un file di diversi gigabyte non viene mai tenuto tutto in memoria. Se carichi un nome già presente nella cartella, aggiungi una nuova versione di quel file invece di una seconda copia. Per mettere il file in un punto diverso dalla radice dello spazio di lavoro, passa `folderId`.

## Risultato previsto

Lo script stampa l’avanzamento del caricamento, l’ID del nuovo file, un elenco con `report.pdf` in cima e un link di download. Il link scade dopo i secondi passati come `ttl`, che il server limita a un’ora. Il file compare anche nello spazio di lavoro nell’app web.

## Guide correlate

- [Crea e gestisci una chiave API](/developers/api-key)
- [Scegli il permesso di lettura, caricamento, copia di sicurezza o accesso completo per la chiave API](/developers/api-key-scopes)
- [Gestire errori e nuovi tentativi negli SDK dosya](/developers/sdk-errors-retries)
- [Iniziare con l’SDK Java](/developers/sdk-java-get-started)
- [Guida rapida all’API REST di archiviazione cloud](/developers/rest-api-quickstart)
