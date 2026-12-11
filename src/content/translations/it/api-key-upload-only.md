---
{
  "articleId": "hc-api-key-upload-only",
  "locale": "it",
  "revision": 2,
  "title": "Creare una chiave API dosya per il solo caricamento",
  "summary": "Crea una chiave REST Upload only, avvia e completa un trasferimento di file senza accesso agli elenchi e verifica il risultato dalla risposta o da un'altra vista fidata.",
  "category": "developers",
  "articleSlug": "api-key-upload-only",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Verificato localmente il 2026-12-11 rispetto a apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/create-only.ts e apps/api/src/pages/api/upload/init.create-only.unit.test.ts. Stato produzione: il rifiuto dei caricamenti con lo stesso nome è attivo; per questa revisione gli esempi non sono stati eseguiti sul servizio attivo.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-api-key-backup"
  ],
  "keywords": [
    "chiave API solo caricamento",
    "operazioni chiave API",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "7d549988f2ebec5acea0718b4959210b0ef977afc754564b5cd4fa74e6d12508"
}
---
Una credenziale REST **Solo caricamento** può creare cartelle e caricare file, anche verificando lo stato del caricamento. Non può invece elencare i file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano la creazione di una chiave REST Upload only, l'avvio di un trasferimento con nome univoco, la ricevuta di completamento salvata e la verifica del rifiuto di GET files." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro pannelli mostrano la creazione di una chiave REST Upload only, l'avvio di un trasferimento con nome univoco, il salvataggio della ricevuta di completamento e la verifica del rifiuto di GET files. <a class="workflow-map-full" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Configurazione compatibile

Il riquadro del permesso indica **Può caricare nuovi file. Non può leggere o eliminare quelli già presenti.** Scegli la superficie **API REST** e, se possibile, vincola la chiave a uno spazio di lavoro. Un ancoraggio alla cartella blocca REST: scegli invece la destinazione con `folder_id` nel corpo di ogni richiesta di inizializzazione del caricamento.

Per un normale caricamento REST, il ruolo nello spazio di lavoro deve includere sia `upload_files` sia `access_upload`. Solo SFTP non richiede `access_upload`, perché `access_sftp` controlla l’accesso al gateway SFTP. Per creare una cartella di destinazione serve anche `create_folders`.

## Passaggi

1. Apri **Profilo → Chiavi API**, premi **Crea una chiave API**, dai un nome all’attività di acquisizione e scegli **Solo caricamento**.
2. In **Restrizioni e scadenza**, attiva **API REST**, vincola la chiave allo spazio di lavoro di destinazione e non impostare l’ancoraggio alla cartella.
3. Genera il segreto, che viene mostrato una sola volta, poi avvia una piccola prova con un nome univoco usando `POST /api/upload/init` e il `folder_id` desiderato.
4. Invia i byte tramite gli URL single-PUT o multipart restituiti e conserva `file.id` e il `size_bytes` effettivo della risposta di completamento.
5. Esegui `GET /api/files?workspace_id=wks_…` con la credenziale di caricamento e verifica che la richiesta venga rifiutata per via dell’ambito, senza restituire un elenco.
6. Verifica il nuovo file tramite la ricevuta di completamento, l’interfaccia dosya o una credenziale di lettura fidata separata, poi revoca la chiave di prova se è sacrificabile.

## Operazioni consentite e negate

L’intero prefisso `/api/upload` è considerato un’operazione di scrittura, incluso il percorso GET per lo stato: la chiave che ha creato una sessione può quindi riprenderla. Anche `POST /api/folders` è un’operazione di scrittura. Letture, spostamenti, eliminazioni e modifiche gestionali non sono consentiti con Upload only.

La richiesta di elenco rifiutata restituisce `This credential's scope is 'upload' and cannot perform GET /api/files`. Le regole su superficie, vincolo, ruolo, dimensione, quota, estensione, blocco e operazioni simultanee possono rifiutare prima un caricamento, con messaggi specifici.

Una chiave Solo caricamento non modifica mai un file già presente. Se la cartella di destinazione contiene già un file attivo con lo stesso nome, o se la richiesta indica l’ID di un file esistente, il caricamento viene rifiutato prima di archiviare qualsiasi byte: `This API key can only upload new files; it cannot replace an existing file.` Un file omonimo nel cestino non blocca il caricamento: il nuovo file viene creato accanto a esso. Se il processo deve rinviare i file modificati come nuove versioni, usa invece una [chiave Copia di sicurezza](/developers/api-key-backup). Per rimuovere in seguito un file caricato segui la normale procedura del cestino.

## Risultato previsto

La ricevuta del caricamento identifica il file archiviato, la destinazione viene verificata da una vista indipendente e la stessa chiave riceve un 403 quando tenta di elencare i file dello spazio di lavoro.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per creare una chiave API dosya per il solo caricamento: pagina REST API dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per creare una chiave API dosya per il solo caricamento: pagina REST API dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Guide correlate

- [Creare una chiave API](/developers/api-key)
- [Scegliere gli ambiti della chiave](/developers/api-key-scopes)
- [Creare una chiave API per le copie di sicurezza](/developers/api-key-backup)
