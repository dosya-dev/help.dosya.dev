---
{
  "articleId": "hc-desktop-sync-local-permission",
  "locale": "it",
  "revision": 1,
  "title": "Correggere un errore di permesso locale nella sincronizzazione desktop",
  "summary": "Distingui un’autorizzazione macOS alla cartella non più valida da un file illeggibile, ripristina l’accesso e verifica che il percorso desktop possa sincronizzarsi di nuovo.",
  "category": "desktop",
  "articleSlug": "desktop-sync-local-permission",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-15 rispetto a apps/desktop/src/main/sync/bookmarks.ts, apps/desktop/src/main/sync/index.ts e apps/desktop/src/renderer/pages/SyncPage.tsx; il recupero dei permessi macOS non è stato riprovato in produzione.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "permesso locale sincronizzazione desktop",
    "dettagli errori sincronizzazione desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "e2f5c538ac8bd670a9bf1017e560d3b55c4ec4304c25602e116cc3260c6e2bc8"
}
---
Un problema di autorizzazione macOS alla cartella si risolve in modo diverso rispetto a un file bloccato o illeggibile. Leggi lo stato della coppia e il messaggio dell’elemento non riuscito prima di cambiare i permessi del sistema operativo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: distinguere il permesso della coppia dai file non riusciti, riselezionare un’autorizzazione persa, usare Retry per la coppia dopo la correzione e verificare." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Segui lo stato esatto, correggi ogni causa elencata, poi usa Riprova per la coppia e verifica il file di destinazione. <a class="workflow-map-full" href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Un’installazione macOS in sandbox può mostrare **Permesso richiesto** con **macOS richiede di nuovo il permesso per questa cartella.** L’azione è **Riseleziona cartella**. Gli errori di accesso ordinari appaiono in **N file non sincronizzati**, dove la riga include percorso locale, errore e stato dei tentativi.

Chiudi editor, applicazioni multimediali, strumenti di backup o scanner di sicurezza che potrebbero tenere occupato l’elemento. Non concedere un accesso esteso al disco prima di aver identificato il percorso specifico e il rifiuto del sistema operativo.

## Procedura

1. Apri **Sincronizzazione** e verifica se la coppia indica **Permesso richiesto** o se un singolo file appare nell’elenco dei file non riusciti.
2. Per **Permesso richiesto**, scegli **Riseleziona cartella** e autorizza la cartella originale o la sua nuova posizione se è stata spostata o rinominata.
3. Per un elemento di sincronizzazione illeggibile, chiudi il processo che lo occupa e ripristina l’accesso desktop in lettura o scrittura per l’utente del sistema operativo che ha effettuato l’accesso.
4. Riapri la coppia e verifica che la radice locale mostrata sia il percorso desiderato prima di consentire la ripresa dei trasferimenti.
5. Leggi lo stato **si riprova** o **non si riprova** di ogni riga, correggi ogni causa elencata e scegli l’unico controllo **Riprova** della coppia per azzerare e riprovare tutti gli errori elencati.
6. Controlla che la coppia esca dallo stato **Permesso richiesto** o che la riga non riuscita scompaia, poi verifica il file sul lato di destinazione.

Fuori dalla procedura dei segnalibri macOS, una radice non accessibile può apparire come **Cartella di sincronizzazione non trovata: <path>**. Verifica che l’unità sia montata e che la cartella esista prima di ricreare una coppia.

## Risultato previsto

Il processo desktop può di nuovo leggere o scrivere nel percorso scelto. La coppia riprende con l’associazione originale e l’elemento precedentemente bloccato raggiunge la destinazione prevista.

I percorsi di trasferimento non classificano tutti gli errori di accesso allo stesso modo: i rami per file grandi e monitoraggio in tempo reale possono segnare come permanenti i messaggi contenenti `permission` o `EPERM`, mentre altri usano un classificatore più ristretto degli errori di caricamento. Fa fede l’etichetta **si riprova** o **non si riprova** della riga; dopo la correzione, **Riprova** della coppia azzera anche le righe permanenti elencate.

## Guide correlate

- [Diagnosticare problemi di sincronizzazione](/desktop/sync-issues)
- [Risolvere i conflitti](/desktop/sync-conflicts)
