---
{
  "articleId": "hc-api-key-backup",
  "locale": "it",
  "revision": 1,
  "title": "Creare una chiave API per le copie di sicurezza",
  "summary": "Crea una chiave Copia di sicurezza per i backup automatici: legge, carica e aggiunge nuove versioni, ma viene rifiutata quando tenta di eliminare, rinominare, spostare o condividere.",
  "category": "developers",
  "articleSlug": "api-key-backup",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Verificato localmente il 2026-12-11 rispetto a apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.backup.unit.test.ts, apps/api/src/pages/webdav/methods/backup-scope.unit.test.ts, apps/api/src/lib/s3/operations/backup-scope.unit.test.ts e apps/api/migrations/0553_api_key_backup_scope.sql. Stato produzione: il permesso Copia di sicurezza è attivo; per questa revisione gli esempi non sono stati eseguiti sul servizio attivo.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "chiave API per copie di sicurezza",
    "permesso copia di sicurezza chiave API",
    "chiave senza eliminazione",
    "backup automatico",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 1,
  "sourceHash": "da9b6b7aae729cd49689af492af405bf4247387823aefb90b786c7f3462908fe"
}
---
Una chiave **Copia di sicurezza** è pensata per un processo che gira senza nessuno a controllarlo: un `dosya sync` notturno, un'attività sul NAS o un tuo script. Può leggere, caricare e aggiungere nuove versioni dei file, così il processo invia i file modificati e poi controlla da solo il proprio lavoro. Non può eliminare, spostare nel cestino, rinominare, spostare, copiare o condividere nulla: se la credenziale del processo si guasta o viene rubata, non può cancellare né diffondere quello che è già archiviato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" alt="Quattro riquadri mostrano la scelta di Copia di sicurezza nel modulo della chiave, il vincolo della chiave allo spazio di lavoro delle copie, un caricamento e un elenco di prova e la conferma che un'eliminazione viene rifiutata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma illustra la scelta di Copia di sicurezza, la limitazione della chiave, la prova che il processo può caricare e leggere e la prova che non può eliminare. <a class="workflow-map-full" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Quando scegliere Copia di sicurezza

Nel modulo della chiave il riquadro riporta **Può leggere, caricare e aggiungere nuove versioni. Non può eliminare, rinominare, spostare o condividere.** Confrontalo con le opzioni vicine:

- **Solo caricamento** aggiunge nuovi file ma non può elencare nulla e rifiuta un caricamento che sostituirebbe un file attivo. Un processo che la usa non può saltare i file già presenti né controllare il risultato.
- **Copia di sicurezza** può elencare e scaricare, caricare nuovi file, ricaricare un file modificato come nuova versione e creare cartelle. I percorsi di `dosya sync` e `dosya upload --skip-existing` funzionano con questa chiave.
- **Accesso completo** può anche eliminare, rinominare, spostare e condividere. Riservalo alle persone e agli strumenti che gestiscono i file, non a un processo di copia pianificato.

## Passaggi

1. Apri **Profilo → Chiavi API**, seleziona **Crea una chiave API** e dai alla chiave il nome del processo e della macchina su cui gira, per esempio `nas-nightly-backup`.
2. In **Cosa può fare?**, scegli **Copia di sicurezza**. Il modulo parte da **Accesso completo**, quindi controlla che il riquadro selezionato sia Copia di sicurezza.
3. Apri **Restrizioni e scadenza**. Vincola la chiave allo spazio di lavoro in cui scrive la copia, consenti solo i protocolli usati dal processo e aggiungi un elenco di IP consentiti se la macchina ha un indirizzo fisso.
4. Seleziona **Genera la chiave**, copia il segreto finché è visibile e salvalo dove il processo lo legge, per esempio con `dosya auth login` su quella macchina o nell'archivio dei segreti del processo.
5. Esegui un caricamento reale con la chiave, poi elenca la cartella di destinazione con la stessa chiave e verifica che il nuovo file compaia con la dimensione attesa.
6. Prova una rimozione innocua, come `DELETE /api/files/<test-file-id>` su un file di prova, e pretendi il rifiuto `This credential's scope is 'backup' and cannot perform DELETE …`. Poi elimina il file di prova con il tuo account.

## Cosa può fare la chiave e cosa no

Su REST, una chiave Copia di sicurezza può chiamare ogni percorso di lettura, ogni percorso `/api/upload/*`, `POST /api/folders` e i percorsi di sincronizzazione `/api/sync/manifest`, `/api/sync/commit`, `/api/folders/batch` e `/api/sync/chunks/*`. Su WebDAV e S3 può leggere e scrivere oggetti; una scrittura su un percorso esistente diventa una nuova versione. SFTP segue le regole di REST.

Viene rifiutata per eliminazione e spostamento nel cestino, svuotamento del cestino, ripristino di una vecchia versione al posto di quella attuale, ridenominazione, spostamento e copia (inclusi MOVE e COPY di WebDAV e CopyObject di S3), blocco o occultamento dei file, link di condivisione, membri, ruoli, inviti, impostazioni dello spazio di lavoro, fatturazione e gestione delle chiavi API. Un percorso che dosya aggiunge in futuro viene trattato come Accesso completo finché non è classificato, quindi una nuova funzionalità non amplia mai di nascosto una chiave Copia di sicurezza.

## Cronologia delle versioni

Ogni nuovo caricamento di un file modificato conserva i byte precedenti nella cronologia delle versioni del file. Ogni spazio di lavoro mantiene un numero limitato di versioni per file, perciò un processo che ricarica molte volte lo stesso file finisce per far uscire dalla cronologia la versione più vecchia. Una chiave Copia di sicurezza non può ripristinare una versione: ripristinala con il tuo account dalla cronologia del file.

## Risultato previsto

Il processo carica ed elenca con la nuova chiave, l'eliminazione di prova viene rifiutata con il messaggio sull'ambito e nessun contenuto dello spazio di lavoro può essere rimosso o condiviso tramite questa credenziale.

## Risoluzione dei problemi

**`This credential's scope is 'backup' and cannot perform …`.** Il processo ha tentato un'operazione che non serve a una copia di sicurezza, per esempio rimuovere file eliminati in locale. Usa una modalità di sincronizzazione che non elimina mai su dosya, come `push-safe`, oppure lascia quel passaggio a una persona con una chiave Accesso completo.

**Un caricamento con lo stesso nome ha creato una nuova versione invece di un nuovo file.** È il comportamento previsto di Copia di sicurezza. Usa una chiave Solo caricamento se ogni caricamento deve creare un file separato.

## Guide correlate

- [Creare e gestire una chiave API](/developers/api-key)
- [Scegliere gli ambiti della chiave](/developers/api-key-scopes)
- [Eseguire la copia di sicurezza di una cartella con la CLI dosya](/developers/cli-backup-folder)
