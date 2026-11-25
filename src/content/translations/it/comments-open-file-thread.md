---
{
  "articleId": "hc-comments-open-file-thread",
  "locale": "it",
  "revision": 1,
  "title": "Aprire la discussione dei commenti di un file",
  "summary": "Apri la discussione del file desiderato da Anteprima o File, verifica spazio di lavoro e nome e risolvi gli errori di caricamento o accesso.",
  "category": "files",
  "articleSlug": "comments-open-file-thread",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/web/src/pages/comments.tsx e apps/api/src/pages/api/comments/index.ts il 2026-10-14. L'instradamento in produzione non è stato richiamato.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "aprire discussione commenti file",
    "commenti e risposte ai file",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "90e6956a0506d1d6b56760b2b35f8695fd8d2706811595b410949d7f7479d153"
}
---
dosya mostra la stessa discussione del file nei dettagli dell'anteprima e in una pagina Commenti separata. Controlla il nome del file e lo spazio di lavoro per non rispondere nella discussione di un altro elemento con un nome simile.

<figure class="help-screenshot"><a href="/screenshots/comments-open-file-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-open-file-thread-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: apri l'anteprima del file, scegli Comments, conferma il file selezionato e ricontrolla la discussione dopo l'aggiornamento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La mappa mostra come raggiungere la discussione e verificare che appartenga al file desiderato. <a href="/screenshots/comments-open-file-thread-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Regole di accesso.** Devi essere membro dello spazio di lavoro e disporre di `access_files`. Si applicano i limiti di accesso alla cartella e le regole di visibilità degli elementi nascosti; un blocco completo attivo su una cartella superiore impedisce l'accesso. Un blocco sul file non nasconde da solo i suoi commenti.

## Passaggi

1. In **File**, identifica l'elemento tramite nome e cartella superiore. Apri l'anteprima, poi scegli la scheda **Commenti** nei dettagli; la scheda mostra anche il numero attuale di messaggi.
2. In alternativa, apri il menu contestuale del file e scegli **Commenti**. dosya apre `/comments` con ID file, ID dello spazio di lavoro e nome visualizzato nella query.
3. Nella pagina separata, controlla il titolo e i valori in **Dettagli file** a destra prima di leggere o rispondere. I messaggi sono in ordine cronologico e raggruppati sotto **Oggi**, **Ieri** o una data di calendario.
4. Se hai ricevuto un URL diretto a un commento, passa allo spazio di lavoro indicato nel link prima di presumere che la discussione sia vuota.
5. Aggiorna la pagina e verifica che ricompaia la stessa discussione per lo stesso ID file. Il solo nome non è un identificativo univoco: cartelle diverse possono contenere file con lo stesso nome.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Pagina Comments separata per Launch review.pdf con messaggi datati e pannello FILE DETAILS a destra." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra nome del file, discussione cronologica, View file, Download e proprietà che identificano il file a cui appartiene la discussione. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Se la discussione non si carica.** Torna in **File** e verifica che l'elemento sia visibile. Limitazioni relative all'appartenenza, a `access_files`, all'ambito o ai file nascosti, oppure un blocco completo della cartella superiore, possono rendere la destinazione indisponibile. Se sei autorizzato, sblocca la cartella superiore protetta con la normale procedura. Se il file è stato spostato, aprilo dalla nuova cartella: vedrai la stessa discussione perché i commenti seguono l'ID file.

**Differenze nel campo di composizione.** Il visualizzatore mostra **Scrivi un commento… Usa @ per menzionare** e la pagina separata **Scrivi un messaggio…**. Entrambi associano il testo al file scelto. Una discussione vuota non conferma che il file con un nome simile sia quello giusto; controlla prima i dettagli.

## Risultato previsto

La pagina o i dettagli mostrano i messaggi associati al file desiderato, dal più vecchio al più recente, con spazio di lavoro e metadati corretti. L'aggiornamento mantiene questa associazione.

## Guide correlate

- [Usare i controlli di una discussione sul file](/files/comments-and-replies)
- [Esaminare il file scelto prima di commentare](/files/preview-files)
