---
{
  "articleId": "hc-webdav-transfer-files",
  "locale": "it",
  "revision": 1,
  "title": "Carica e scarica file tramite WebDAV",
  "summary": "Carica e scarica file con WebDAV di dosya, verifica dimensioni e checksum e scopri come funzionano ambiti, caricamenti multipart, versioni ed errori di trasferimento.",
  "category": "integrations",
  "articleSlug": "webdav-transfer-files",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/usage/enforce.ts, apps/api/src/lib/versioned-write.ts e apps/api/src/pages/webdav/[...path].ts. Nessun trasferimento di file eseguito in produzione.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "trasferire file WebDAV",
    "operazioni su unità montata WebDAV",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "954afe84540094f40c711afd305aad60236c2654cdff7051747750e1fcc8f869"
}
---
WebDAV carica i file con PUT nell’albero reale sotto **All** o una radice vincolata, mentre GET scarica dai percorsi reali e dalle viste intelligenti piatte. Con **Read only** puoi scaricare ma non caricare; con **Solo caricamento** puoi caricare ma non scaricare. Un client che deve verificare i trasferimenti in entrambe le direzioni richiede **Accesso completo** e i permessi corrispondenti dello spazio di lavoro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: scegli una cartella in cui puoi scrivere nell’albero reale, completa una PUT, confronta nome, dimensione e checksum, poi scarica byte noti con un nuovo nome locale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: scegli una cartella in cui puoi scrivere nell’albero reale, completa una PUT, confronta nome, dimensione e checksum, poi scarica byte noti con un nuovo nome locale. <a class="workflow-map-full" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

dosya richiede `Content-Length` nei caricamenti, trasmette i file oltre 50 MiB in parti multipart da 10 MiB e verifica i byte ricevuti prima della registrazione. Le regole dello spazio di lavoro su estensione e dimensione, la quota, i limiti di dimensione della chiave o del ruolo e quelli di concorrenza possono impedire il trasferimento prima o durante l’invio dei byte.

## Passaggi

1. Monta l’indirizzo dello spazio di lavoro con etichetta usando l’email del proprietario della chiave e la chiave API, poi apri **All** o la radice vincolata. Scegli una destinazione in cui puoi scrivere e un file locale di prova con un nome univoco.
2. Verifica che la chiave e il ruolo consentano il caricamento e controlla lo spazio restante e l’eventuale dimensione massima dei file. Carica il file di prova e attendi che il client riceva la risposta finale alla PUT.
3. Aggiorna la destinazione e confronta nome e dimensione in Files di dosya. Se il client invia `OC-Checksum` con SHA-256/MD5 o `Content-MD5`, dosya rifiuta una discrepanza con **Checksum mismatch: the bytes received do not match the digest the client declared**.
4. Scegli un file remoto noto che il ruolo può scaricare, salvalo con un nuovo nome locale e attendi il completamento. dosya supporta un intervallo di byte alla volta e restituisce 206 per un download parziale valido.
5. Confronta la dimensione del file scaricato e calcola un checksum locale da confrontare con la sorgente attendibile o il file di prova caricato. Non presumere che la sola data di modifica mostrata provi che il contenuto sia identico.
6. Riconnettiti o aggiorna l’elenco una volta per verificare che il file sia ancora presente. Rimuovi i file temporanei solo dopo la verifica in entrambe le direzioni: un’eliminazione WebDAV consentita sposta il contenuto cloud nel cestino e ne revoca i link di condivisione.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Panoramica WebDAV di dosya: la scheda Browse riporta “Open, edit, save files” per i trasferimenti sull’unità montata." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Panoramica WebDAV di dosya: la scheda Browse riporta “Open, edit, save files” per i trasferimenti sull’unità montata. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Una PUT senza lunghezza restituisce 411; una lunghezza non valida 400; il rifiuto per regole o ambito 403; un file troppo grande 413; la quota esaurita 507; contenuti protetti 423; il rifiuto per utilizzo o concorrenza 429 con `Retry-After`. Se il corpo del caricamento è più corto o più lungo di quanto dichiarato, viene rifiutato invece di essere registrato con una dimensione errata.

Caricare un file con un nome già esistente crea la versione successiva e sostituisce i byte correnti dopo la verifica delle precondizioni ETag. `If-Match` e `If-None-Match` possono restituire 412 se un altro client ha modificato o creato la destinazione. Verifica lo stato prima di ripetere una scrittura dall’esito incerto.

## Risultato previsto

Il file caricato compare nella cartella dosya prevista con la dimensione dichiarata, la copia scaricata contiene i byte attesi e ogni confronto dei checksum ha esito positivo. Gli errori di ambito, regole, blocco, quota, precondizione e utilizzo sono distinguibili dal codice di stato e dal messaggio esatti.

## Guide correlate

- [Connettiti con WebDAV](/integrations/webdav)
- [Connetti dosya a Cyberduck](/integrations/webdav-cyberduck)
