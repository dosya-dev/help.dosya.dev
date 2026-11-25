---
{
  "articleId": "hc-webdav-rename-move",
  "locale": "it",
  "revision": 1,
  "title": "Rinomina e sposta file tramite WebDAV",
  "summary": "Rinomina o sposta un file dosya tramite WebDAV con una chiave ad accesso completo, verifica i permessi del ruolo ed evita sovrascritture accidentali nella destinazione.",
  "category": "integrations",
  "articleSlug": "webdav-rename-move",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/api/src/lib/webdav/methods/move.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/webdav/listing-cache.ts, apps/api/src/lib/backup-lock.ts e apps/api/src/pages/webdav/[...path].ts. Nessuna risorsa di produzione rinominata o spostata. Controllo mirato il 2026-10-23: verificati apps/api/src/lib/webdav/methods/move.ts e il relativo move.repo.unit.test.ts, apps/api/src/lib/repo/repo-d1/files.ts, apps/api/src/lib/workspace-do/repo/files.ts e il percorso di ripristino apps/api/src/pages/api/files/[id]/index.ts: la sovrascrittura MOVE elimina in modo recuperabile il file sostituito e ne revoca le condivisioni; la riga può essere ripristinata prima della cancellazione definitiva dopo i normali controlli di accesso e la risoluzione di conflitti con nomi attivi. Il ripristino non riattiva i link di condivisione revocati. Sostituita l'affermazione generale di irreversibilità della posizione con questa distinzione. Mantenuta la data della revisione completa originale; nessuna scrittura in produzione.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "rinominare e spostare con WebDAV",
    "operazioni su unità WebDAV montata",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "04d39591c09db3a644a5f082c7cc69d24c3e0456f7a26bed50a77090dfe2169b"
}
---
WebDAV usa una richiesta MOVE per rinominare o spostare un file, o fare entrambe le cose. dosya richiede una chiave API **Accesso completo**. Il ruolo nello spazio di lavoro deve consentire la rinomina se cambia il nome, il caricamento se cambia la cartella padre e l'eliminazione se una destinazione esistente sarà sovrascritta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: verifica i permessi di accesso completo, scegli una destinazione non usata, esegui un MOVE WebDAV e verifica le cartelle di origine e destinazione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: verifica i permessi di accesso completo, scegli una destinazione non usata, esegui un MOVE WebDAV e verifica le cartelle di origine e destinazione. <a class="workflow-map-full" href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Esegui l'operazione in **All** o nell'albero reale di un montaggio vincolato. Le viste **Documents**, **Videos**, **Images**, **Shared** e **Deleted** senza vincolo a cartella sono proiezioni di sola lettura e non possono essere origine o destinazione di MOVE.

## Passaggi

1. Verifica che la chiave abbia **Accesso completo**, includa WebDAV e raggiunga lo spazio di lavoro corrente. Verifica il permesso di rinomina del ruolo per cambiare nome e quello di caricamento per spostare in un'altra cartella.
2. Esamina l'origine in File di dosya e scegli una destinazione il cui nome finale non sia usato. Annota cartella di origine, cartella di destinazione, nome, dimensione e versione corrente prima dell'operazione.
3. Controlla la destinazione ed entrambi gli alberi per verificare i blocchi su file, cartelle superiori, Vault o copie di sicurezza WordPress. Una sorgente protetta o una destinazione sigillata restituisce 423 e deve essere sbloccata tramite dosya.
4. Rinomina o trascina l'elemento una sola volta nel client WebDAV, poi attendi il risultato MOVE. La destinazione deve restare sulla stessa origine WebDAV dosya e nello spazio di lavoro o nella cartella vincolata montati.
5. Aggiorna le cartelle di origine e destinazione. Verifica che il percorso sorgente non si risolva più e che nella destinazione compaia un solo elemento con nome e dimensione previsti.
6. Apri File di dosya nella destinazione e verifica l'elemento. Se il client segnala 409 o 412, aggiorna e riconcilia lo stato concorrente prima di tentare un altro spostamento.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Pagina WebDAV di dosya con la connessione dell'unità montata e la fase Browse da cui iniziano le azioni sui file." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Pagina WebDAV di dosya con la connessione dell'unità montata e la fase Browse da cui iniziano le azioni sui file. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

MOVE consente la sovrascrittura salvo che il client invii `Overwrite: F`. Se un file esiste già e la sovrascrittura procede, dosya elimina in modo recuperabile la destinazione, ne revoca i link di condivisione e restituisce 204 dopo la sostituzione; il ruolo richiede il permesso di eliminare i propri file o quelli altrui secondo il proprietario della destinazione. Una nuova destinazione restituisce 201. Il file sostituito resta recuperabile dal cestino fino alla cancellazione definitiva, soggetto ai normali permessi di ripristino; risolvi prima eventuali conflitti con nomi attivi nella posizione originale. Ripristinarlo non ricrea i link revocati. Scegli un nome inutilizzato per evitare di sostituire un altro file e revocarne le condivisioni.

Tipi di risorsa diversi non possono sovrascriversi. Destinazioni mancanti o non valide restituiscono 400/409, una sorgente nascosta appare come 404 e un conflitto concorrente restituisce **Conflict: resource was modified concurrently, retry the move**.

## Risultato previsto

Dopo un MOVE, il file si trova nella cartella prevista con il nome previsto, il vecchio percorso scompare e WebDAV e File di dosya concordano. Nessuna destinazione preesistente è stata sovrascritta a meno che l'azione e i suoi effetti sul cestino e sui link di condivisione non fossero esplicitamente previsti.

## Guide correlate

- [Connettiti con WebDAV](/integrations/webdav)
- [Collega dosya a Cyberduck](/integrations/webdav-cyberduck)
