---
{
  "articleId": "hc-comments-delete-own-comment",
  "locale": "it",
  "revision": 1,
  "title": "Eliminare un tuo commento a un file",
  "summary": "Elimina un commento che hai scritto, verifica il comando riservato all'autore e l'effetto sulle risposte, poi controlla che il file e le altre discussioni siano intatti.",
  "category": "files",
  "articleSlug": "comments-delete-own-comment",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/components/comments/comments-panel.tsx, apps/web/src/pages/comments.tsx e apps/api/src/pages/api/comments/[id].ts il 2026-10-14. Non è stata eseguita alcuna eliminazione in produzione.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "eliminare il proprio commento",
    "commenti e risposte ai file",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "576d30a4423d122d36d6d78d96b4d71376e8f237379c1ab183c023655b1a6edd"
}
---
Puoi rimuovere un commento che hai scritto finché è accessibile nello spazio di lavoro. L'azione riguarda la discussione, non il file a cui si riferisce.

<figure class="help-screenshot"><a href="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: Comments, comandi dell'autore, Delete e verifica che il file rimanga dopo la rimozione del commento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La mappa mostra il controllo dell'autore e gli effetti distinti sul commento e sul file. <a href="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di eliminare.** Verifica di aver effettuato l'accesso con l'account che ha scritto il messaggio. L'interfaccia nasconde **Elimina** nei commenti altrui. L'accesso alla discussione dipende ancora dall'appartenenza allo spazio, da `access_files`, dal limite di confinamento e dallo sblocco di eventuali cartelle superiori completamente bloccate.

## Passaggi

1. Apri l'anteprima del file e scegli **Commenti**, oppure apri la pagina Comments dedicata tramite l'azione contestuale **Commenti** in File.
2. Trova il tuo messaggio in base all'autore, alla data e all'ora. Se ha risposte, leggile prima di continuare: eliminando un commento iniziale elimini anche tutte le sue risposte.
3. Apri il menu del messaggio e scegli **Elimina**. L'app web rilasciata non chiede conferma.
4. Verifica che il commento sia scomparso. Riapri l'anteprima e controlla che il file si apra ancora e che i messaggi non correlati siano presenti.
5. Aggiorna la pagina una volta. Se il testo eliminato riappare, la richiesta non è stata completata; non eliminare ripetutamente i messaggi vicini.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Pagina Comments di Launch review.pdf con discussione datata, proprietà del file, View file e Download." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L'immagine mostra la discussione collegata al file, dove l'autore che ha effettuato l'accesso può distinguere il proprio commento dai messaggi vicini. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Errori e recupero.** Il visualizzatore usa **Impossibile eliminare.** se la richiesta non riesce; la pagina dedicata mostra **Delete failed — Your comment could not be deleted.** La perdita dell'appartenenza allo spazio o della visibilità del file può impedire l'operazione anche se hai scritto tu il testo. Un'eliminazione riuscita non può essere annullata. Ripubblicare lo stesso testo crea un commento diverso con una nuova data e ora e non ripristina le risposte eliminate.

**Ambito amministrativo.** L'API di eliminazione consente a proprietari e amministratori di eliminare anche i commenti altrui, ma l'attuale interfaccia web non offre questa possibilità. Questa guida descrive il comando visibile all'autore.

## Risultato previsto

Dopo aver ricaricato la pagina, il commento scelto non è più presente. Se era il commento iniziale di una discussione, spariscono anche tutte le risposte; file, versioni, condivisioni e rami separati di commenti restano disponibili.

## Guide correlate

- [Scoprire quali commenti ai file puoi rimuovere](/files/comments-and-replies)
- [Verificare il file nell'anteprima](/files/preview-files)
