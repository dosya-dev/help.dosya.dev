---
{
  "articleId": "hc-comments-correct-own-comment",
  "locale": "it",
  "revision": 1,
  "title": "Correggere un proprio commento a un file",
  "summary": "Modifica un commento che hai scritto, conserva l'ancoraggio originale al file, aggiorna le menzioni in sicurezza e verifica il testo corretto senza duplicare la discussione.",
  "category": "files",
  "articleSlug": "comments-correct-own-comment",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/components/comments/comments-panel.tsx, apps/api/src/pages/api/comments/[id].ts e apps/api/src/lib/notifications/comments.ts il 2026-10-14. Il comportamento in produzione non è stato verificato.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "correggere un proprio commento",
    "dettagli sulla collaborazione nei commenti ai file",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "cda1066da731cf6d4039d3a640236ab2e57c060c79e0d94668e9dd98b853c2fc"
}
---
Modifica un messaggio esistente quando il suo significato richiede una piccola correzione. Il commento rimane al suo posto e conserva l'ancoraggio alla pagina, al punto di riproduzione e alla versione del file registrati alla pubblicazione.

<figure class="help-screenshot"><a href="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp" alt="Schema di correzione in quattro passaggi: apri la discussione del file, correggi un piccolo errore, salva e rileggi il commento dopo l'aggiornamento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La mappa indica i comandi e le verifiche per correggere un commento senza creare un messaggio sostitutivo. <a href="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Chi può modificare.** L'interfaccia web attuale mostra **Modifica** solo sui commenti che hai scritto. Devi essere ancora membro dello spazio e avere accesso al file interessato; l'API rifiuta il messaggio di un altro autore con `You can only edit your own comments`.

## Passaggi

1. Apri il file interessato, scegli **Commenti** e trova il tuo messaggio dal testo, dall'autore e dall'ora. Nella pagina Comments dedicata, i messaggi modificati sono contrassegnati con `edited`.
2. Apri il menu del commento e scegli **Modifica**. Si apre il campo di modifica con i comandi **Salva** e **Annulla**.
3. Correggi solo la parte necessaria. Dopo la rimozione degli spazi iniziali e finali, il testo non deve essere vuoto né superare i 5.000 caratteri.
4. Controlla eventuali `@mentions`. Puoi mantenere fino a 20 menzioni di membri idonei. Per essere accettata come menzione, una persona deve poter ancora vedere il file.
5. Scegli **Salva**. Verifica che il messaggio sia cambiato e che non appaia un secondo commento principale.
6. Riapri l'ancoraggio alla pagina o al contenuto multimediale. La modifica non può spostare l'ancoraggio originale su un'altra pagina PDF, un altro istante o un'altra versione; pubblica un nuovo commento se il contesto della revisione è cambiato.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Discussione di Launch review.pdf con messaggi cronologici e pannello dei dettagli del file per identificare il commento da modificare." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra la discussione legata al file, in cui l'autore può individuare il messaggio giusto prima di usare il comando di modifica. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Notifiche.** Una correzione del solo testo non invia di nuovo le normali notifiche al proprietario e ai partecipanti alla discussione. Le nuove persone idonee menzionate ricevono una notifica, utile se la correzione assegna un nuovo revisore.

**Se il salvataggio non riesce.** `Comment body is required` indica una modifica vuota. Con `Comment too long (max 5000 characters)` devi accorciare il testo. `Too many mentions (max 20)` indica che devi ridurre l'elenco dei destinatari. Se l'accesso o l'appartenenza allo spazio sono cambiati, riapri lo spazio di lavoro corretto e verifica che il file sia visibile prima di riprovare. Scegli **Annulla** se non puoi confermare la modifica desiderata; il commento salvato rimane com'era.

## Risultato previsto

Il messaggio esistente mostra il testo corretto e mantiene la posizione originale nella discussione e l'ancoraggio al contesto. Le notifiche di menzione possono essere inviate solo per le nuove menzioni valide.

## Guide correlate

- [Capire chi scrive e risponde nei commenti ai file](/files/comments-and-replies)
- [Trovare la discussione giusta prima di modificare](/files/comments-open-file-thread)
