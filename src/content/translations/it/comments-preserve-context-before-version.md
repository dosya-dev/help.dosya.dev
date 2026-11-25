---
{
  "articleId": "hc-comments-preserve-context-before-version",
  "locale": "it",
  "revision": 1,
  "title": "Conserva il contesto della revisione prima di sostituire un file",
  "summary": "Annota il contesto della revisione prima di caricare una nuova versione del file, conserva i riferimenti alla pagina o al punto di riproduzione e distingui i commenti precedenti.",
  "category": "files",
  "articleSlug": "comments-preserve-context-before-version",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato rispetto a apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/file-viewer.tsx e apps/api/src/lib/comments/anchor.ts il 2026-10-14. I caricamenti di versioni in produzione non sono stati testati.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "commenti conservare contesto prima nuova versione",
    "dettagli collaborazione commenti file",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "79d67a8af01c4ebdb65d3cfcd08a99655eb70e243c738af30f9dffd719ff3f91"
}
---
I commenti rimangono dopo il caricamento di una nuova versione, ma un commento ancorato continua a riferirsi alla versione attuale al momento della creazione dell'ancoraggio. Annota la decisione prima di sostituire il contenuto, così chi legge in seguito può distinguere il feedback precedente dal nuovo file.

<figure class="help-screenshot"><a href="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: riepiloga la revisione, annota il contesto della versione, carica il nuovo contenuto e distingui i commenti precedenti dal file attuale." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Lo schema mostra il passaggio da una discussione legata a una versione al caricamento della successiva. <a href="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Cosa conserva un ancoraggio.** Un commento di primo livello su un PDF può conservare un numero di pagina pari o superiore a 1. I commenti audio e video possono conservare una posizione espressa in millisecondi interi a partire da 0. dosya registra anche il numero della versione attuale insieme all'ancoraggio. Le risposte non hanno ancoraggi propri.

## Passaggi

1. Apri la versione attuale del file e scegli **Commenti**. Vai alla pagina o al punto di riproduzione pertinente prima di selezionare il campo per un nuovo commento; selezionando il campo nei contenuti multimediali, la riproduzione si interrompe e la posizione viene acquisita.
2. Riepiloga cosa è stato approvato, cosa resta aperto e cosa dovrebbe cambiare nella nuova versione. Menziona un revisore idoneo se il passaggio richiede attenzione.
3. Invia il commento e usa il relativo controllo di pagina o tempo per verificare la posizione. Mantieni il commento sotto 5.000 caratteri e limita le menzioni a 20.
4. Carica la nuova versione tramite la procedura delle versioni del file solo dopo che il contesto è visibile nella discussione.
5. Riapri **Commenti** sulla nuova versione. Quando un commento ancorato appartiene a una revisione precedente, dosya lo contrassegna `vN`; selezionandolo compare **Comment was left on vN**, per indicare che la vecchia posizione si riferisce alla versione precedente.
6. Aggiungi un commento sulla versione attuale se il nuovo documento o contenuto multimediale richiede un nuovo ancoraggio. Modificare il vecchio messaggio non può spostare l’ancoraggio della versione originale.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Discussione su Launch review.pdf accanto a FILE DETAILS, usata per conservare le decisioni della revisione prima di caricare una nuova versione." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra dove i revisori possono lasciare informazioni utili nel tempo mentre controllano identità e proprietà del file. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Cosa rimane e cosa cambia.** Caricare una versione non elimina la discussione esistente. Restano il testo, l'autore, l'ora e l'ancoraggio alla versione del vecchio commento. Nella nuova versione, i numeri di pagina e le posizioni multimediali potrebbero non riferirsi più allo stesso contenuto, quindi segui l'indicatore `vN` invece di presumere che siano equivalenti.

**Se manca il contesto.** Prima del caricamento, verifica di aver pubblicato nel file con l'ID corretto. Se il commento della vecchia versione è stato eliminato, non può essere ripristinato dalla cronologia dei commenti; scrivi un nuovo messaggio che identifichi esplicitamente la versione precedente e la fonte delle informazioni recuperate.

## Risultato previsto

La nuova versione diventa quella attuale del file, mentre la revisione precedente resta leggibile e visibilmente associata al contesto originale `vN`. I nuovi commenti possono usare un nuovo ancoraggio alla versione attuale.

## Guide correlate

- [Capire gli ancoraggi nelle discussioni sui file](/files/comments-and-replies)
- [Riaprire la stessa discussione dopo una nuova versione](/files/comments-open-file-thread)
