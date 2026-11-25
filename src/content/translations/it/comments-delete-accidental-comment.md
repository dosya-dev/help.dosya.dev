---
{
  "articleId": "hc-comments-delete-accidental-comment",
  "locale": "it",
  "revision": 1,
  "title": "Eliminare un commento inviato per errore",
  "summary": "Rimuovi un commento inviato per errore dopo averne verificato file, autore e risposte. Scopri quali risposte vengono eliminate subito e perché il commento non si può recuperare.",
  "category": "files",
  "articleSlug": "comments-delete-accidental-comment",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/components/comments/comments-panel.tsx e apps/api/src/pages/api/comments/[id].ts il 2026-10-14. La procedura di eliminazione non è stata verificata di nuovo in produzione.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "eliminare commento inviato per errore",
    "dettagli sulla collaborazione nei commenti ai file",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9e5aa6f898107a95b3cc9ef63424c63763453a58b87412703b20a6a4276ea3cc"
}
---
Elimina un messaggio inviato per errore solo dopo aver verificato il file e il messaggio. Il comando sul web elimina subito il commento: non c'è una finestra di conferma né un cestino dei commenti.

**Prima di tutto, verifica gli effetti.** Eliminando un commento principale elimini anche tutte le risposte sottostanti. L'operazione è irreversibile tramite l'interfaccia e l'API di dosya. Il file, le sue versioni e i commenti non correlati rimangono.

## Passaggi

1. Apri il file indicato nel messaggio inviato per errore e scegli **Commenti**. Verifica il testo, che tu sia l'autore, la data e l'ora e l'eventuale riferimento a una pagina o a un punto della riproduzione.
2. Controlla se ci sono risposte sotto il messaggio. Prima di eliminarlo, copia in un nuovo commento il contesto ancora necessario al team: eliminando il commento iniziale elimini anche la catena di risposte.
3. Apri il menu del tuo commento e scegli **Elimina** una volta. Non viene richiesta un'ulteriore conferma.
4. Attendi che il commento scompaia dalla discussione. Aggiorna la pagina e verifica che il messaggio sia ancora assente e che la discussione e il file siano ancora presenti.
5. Se sembra che il clic non abbia funzionato, aggiorna la pagina prima di riprovare. Un'eliminazione ritardata seguita da un secondo clic può rendere più difficile capire quale messaggio hai scelto.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Discussione di Launch review.pdf con date e ore dei messaggi e dettagli del file, per verificare un commento inviato per errore prima di eliminarlo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La schermata di riferimento mostra il nome del file, la discussione cronologica e il contesto dell'autore necessari per distinguere il commento inviato per errore. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Permessi.** L'app web consente di eliminare i propri messaggi. L'API consente anche al proprietario o a un amministratore dello spazio di eliminare il commento di un altro autore, ma il menu attuale non offre questa azione amministrativa. Un autore che non è più membro non può eliminare il vecchio messaggio con questa procedura.

**Se la rimozione non riesce.** La pagina dedicata mostra **Delete failed — Your comment could not be deleted.** Il visualizzatore può mostrare **Impossibile eliminare.** Ricontrolla lo spazio di lavoro attivo, la visibilità del file e l'autore. Dopo un'eliminazione riuscita non c'è un pulsante di ripristino: per ricostruire il messaggio devi pubblicarlo di nuovo, con una nuova data e ora e un nuovo record di identità.

## Risultato previsto

Scompare solo il commento scelto, a meno che non fosse il commento iniziale di una discussione con risposte: in tal caso scompare l'intero ramo di risposte. Il contenuto del file, le versioni e gli altri rami della discussione non cambiano.

## Guide correlate

- [Controllare la struttura delle risposte prima di rimuovere un commento](/files/comments-and-replies)
- [Trovare la discussione legata al file da ripulire](/files/comments-open-file-thread)
