---
{
  "articleId": "hc-comments-reply-to-thread",
  "locale": "it",
  "revision": 1,
  "title": "Rispondere a un commento su un file",
  "summary": "Rispondi sotto un commento principale sul file, usa le menzioni entro i limiti previsti e risolvi i problemi dovuti a modifiche dell'accesso o a errori di pubblicazione.",
  "category": "files",
  "articleSlug": "comments-reply-to-thread",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/web/src/components/comments/comments-panel.tsx, mention-composer.tsx, api.ts, apps/mobile/app/comments.tsx, apps/mobile/src/comments/api.ts, apps/api/src/pages/api/comments/index.ts, apps/api/src/lib/comments/gate.ts e i test delle rotte commenti. Nessun commento pubblicato in produzione. Ricontrollo circoscritto della conferma di eliminazione il 2026-10-22: apps/mobile/app/comments.tsx mostra ConfirmDialog con l'avviso di eliminazione delle risposte, mentre apps/web/src/components/comments/comments-panel.tsx e apps/web/src/pages/comments.tsx eliminano direttamente senza conferma. La data lastReviewed dell'articolo completo è invariata.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "rispondere a una discussione nei commenti",
    "commenti e risposte sui file",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "ab721659967687e79abd9257358f2f94fc0aabca33885553bfd167c006a910a5"
}
---
Una risposta fa parte della discussione sul file del commento a cui risponde. Nel browser le risposte sono annidate sotto un commento principale; su mobile appaiono in una chat piatta con una citazione del commento originale.

Devi appartenere allo spazio di lavoro, avere accesso a File e vedere il file. Le limitazioni della cartella, le regole per gli elementi nascosti o un blocco completo non sbloccato in una cartella superiore possono impedire la discussione.

<figure class="help-screenshot"><a href="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp" alt="Risposta a un commento sul file: dal comando Reply alla barra Replying to, fino alla risposta annidata nel browser." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Associa la bozza al commento desiderato, inviala una volta e verifica il contesto annidato o citato. <a href="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Apri l'anteprima del file e scegli **Commenti**, oppure apri **Commenti** dal menu delle azioni del file su mobile.
- Controlla nome del file e autore del commento originale prima di scrivere.
- Il testo di un commento è limitato a 5.000 caratteri. Il contatore appare dopo 4.500 caratteri; il comando di invio è disattivato per testo vuoto o oltre il limite.

## Passaggi

1. Nel browser, scegli **Rispondi** sotto il commento principale. Le risposte non hanno un altro pulsante Reply.
2. Su mobile, premi l'azione di risposta sul messaggio desiderato; puoi scegliere qualsiasi commento visibile come originale.
3. Controlla che il campo di composizione indichi **Replying to NAME**. Usa **Annulla** nel browser o **Annulla risposta** su mobile se indica la persona sbagliata.
4. Inserisci la risposta. Nel browser, digita @ per cercare le persone idonee dopo un'attesa di 150 ms; puoi menzionare al massimo 20 altri utenti distinti.
5. Nel browser scegli **Invia** o premi Invio; Maiusc+Invio inserisce un'interruzione di riga. Su mobile tocca **Invia commento**.
6. Attendi la conferma prima di uscire dal file. Il browser aggiunge il commento restituito alla discussione attuale; su mobile il campo si svuota e la discussione si ricarica solo dopo l'accettazione del server.

Le risposte non possono avere un ancoraggio temporale o a una pagina PDF. Il server rimuove gli spazi iniziali e finali, controlla che il commento originale esista ancora sullo stesso file e restituisce “Parent comment not found” con 404 se è stato eliminato o si trova altrove. I destinatari menzionati che non possono vedere il file vengono esclusi senza notifica per non rivelare appartenenze riservate.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Pannello Comments del file con una risposta rientrata sotto il commento principale selezionato." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il rientro nel browser identifica il commento originale; mobile inserisce invece un estratto citato nel fumetto della risposta. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La risposta accettata appare una volta sola, con il tuo nome e il collegamento al commento originale. Nel browser appare sotto il commento principale; su mobile la riga cita l'autore e un estratto del commento originale.

Puoi eliminare la tua risposta dopo averla pubblicata. Fai attenzione quando elimini un commento principale: su mobile la conferma avvisa che anche le risposte vengono eliminate, mentre sul web non viene richiesta alcuna conferma. Il server rimuove tutte le risposte collegate.

## Risoluzione dei problemi

**La conversazione non si carica.** Il browser mostra “Couldn't load comments”; mobile mostra “Could not load this conversation.” Riprova dopo aver verificato spazio di lavoro, accesso a File, visibilità del file e sblocco della cartella.

**Invia resta disattivato.** Scrivi un testo diverso dai soli spazi o riducilo a 5.000 caratteri, esclusi gli spazi iniziali e finali.

**Impossibile pubblicare la risposta.** Entrambi i client conservano il testo e la destinazione della risposta rimane selezionata. Leggi la notifica di errore, correggi eventuali problemi di accesso o connessione e invia una sola volta per evitare duplicati.

## Guide correlate

- [Commentare un file](/files/comments-and-replies)
- [Anteprima dei file](/files/preview-files)
