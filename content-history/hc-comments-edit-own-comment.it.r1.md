---
{
  "articleId": "hc-comments-edit-own-comment",
  "locale": "it",
  "revision": 1,
  "title": "Modificare un tuo commento su un file",
  "summary": "Modifica un tuo commento, conserva o cambia le menzioni e scopri i limiti di salvataggio, i controlli di accesso, gli errori e l'assenza della funzione Annulla.",
  "category": "files",
  "articleSlug": "comments-edit-own-comment",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente il 2026-10-14 rispetto a apps/web/src/components/comments/comments-panel.tsx, mention-composer.tsx, apps/web/src/pages/comments.tsx, apps/mobile/app/comments.tsx, apps/mobile/src/comments/thread.ts, apps/api/src/pages/api/comments/[id].ts, apps/api/src/lib/comments/gate.ts e test unitari delle rotte. Nessun commento modificato in produzione.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "modificare un proprio commento",
    "commenti e risposte ai file",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8f208fadc683beadb101606ab6361e9db4cc3808e09a1521c621734a7881b977"
}
---
La modifica sostituisce il testo salvato di un tuo commento. Non crea una cronologia visibile delle revisioni, non cambia il commento originale a cui rispondi né sposta il punto temporale o la pagina PDF a cui è ancorato. L'editor disponibile dipende da dove hai aperto la conversazione.

<figure class="help-screenshot"><a href="/screenshots/comments-edit-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-edit-own-comment-help-workflow-2026-10-14.webp" alt="Modifica di un commento: dal comando Edit al campo precompilato, al pulsante Save e al testo corretto dopo l'aggiornamento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Apri un tuo commento, correggi il testo precompilato e verifica la discussione aggiornata dopo il salvataggio riuscito con Save. <a href="/screenshots/comments-edit-own-comment-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Apri la conversazione del file corretto e trova un commento pubblicato dall'account con cui hai effettuato l'accesso.
- Solo l'autore vede **Modifica**. Proprietari e amministratori dello spazio di lavoro possono eliminare i commenti altrui, ma non modificarli; anche l'autore deve restare membro dello spazio.
- Se il testo originale è importante, copialo prima altrove. Il prodotto salva il testo sostitutivo e non permette di visualizzare le revisioni del commento.

## Passaggi

1. Scegli l'interfaccia di modifica in cui è già aperta la conversazione:
   - Nella pagina **Commenti** dedicata nel browser, passa sul tuo messaggio e scegli **Modifica**. Il campo di testo non formattato modifica solo il contenuto; usa **Salva** o **Annulla**.
   - Nel pannello commenti dell'anteprima del file nel browser, scegli **Modifica** sotto il tuo commento. Si apre un campo che supporta le menzioni e contiene il testo esistente e le persone attualmente menzionate.
   - Su mobile, scegli **Modifica** sotto il tuo messaggio. Il campo di modifica, **Annulla** e **Salva** restano nel messaggio.
2. Correggi il testo precompilato. Su ogni interfaccia, il testo salvato deve contenere da 1 a 5.000 caratteri, esclusi gli spazi iniziali e finali.
3. Solo nel pannello di anteprima del file, controlla le @menzioni. Il contatore appare oltre 4.500 caratteri, Esc annulla quando il selettore delle menzioni è chiuso e Save invia l'elenco attivo. Sono accettati al massimo 20 destinatari distinti e le persone appena menzionate devono poter vedere il file.
4. Nella pagina Commenti dedicata o su mobile, salva la modifica del solo testo. Poiché questi client omettono `mention_user_ids`, l'API conserva le menzioni salvate senza cancellarle o verificarle di nuovo.
5. Attendi il ricaricamento della discussione e verifica che il testo mostrato contenga la correzione. La pagina Commenti dedicata nel browser e mobile mostrano l'indicatore **Modificato**; il pannello di anteprima aggiorna il testo senza mostrarlo.

L'API restituisce “You can only edit your own comments” se non sei l'autore, “Comment not found” se l'ID non esiste, “Comment body is required” se il testo è vuoto e “Comment too long (max 5000 characters)” se supera il limite. Per modificare un commento devi esserne l'autore e far parte dello spazio di lavoro. Solo la richiesta con menzioni dal pannello di anteprima verifica anche l'accesso a File, le limitazioni di accesso, lo stato nascosto e i blocchi delle cartelle superiori.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Discussione del file dopo il ricaricamento, con il testo corretto, l'autore e le risposte vicine." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il ricaricamento mantiene il commento nella sua posizione nella discussione mostrando il nuovo testo salvato. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il commento mantiene ID e posizione e mostra il nuovo testo senza spazi iniziali e finali. Ora di creazione, legame con il commento originale e ancoraggio restano invariati; ora di aggiornamento e stato di modifica cambiano.

Non puoi annullare la modifica con un clic. Per recuperare una versione precedente, modifica il commento e incolla il testo salvato a parte.

## Risoluzione dei problemi

**Edit non è presente.** Verifica che l'autore del commento sia l'account con cui hai effettuato l'accesso. Nemmeno gli amministratori possono modificare i commenti altrui.

**Impossibile salvare dopo una modifica all'accesso.** Verifica di essere ancora membro dello spazio di lavoro. Se una modifica nell'anteprima file include menzioni, deve anche superare i controlli di visibilità; ripristina l'accesso legittimo o rimuovi la modifica alle menzioni prima di riprovare da una schermata che modifica solo il testo.

**La correzione rimane nel campo.** Impossibile completare la richiesta. In caso di errore, il browser mantiene la modalità di modifica e mobile conserva il testo modificato. Risolvi l'errore mostrato prima di riprovare.

## Guide correlate

- [Commentare un file](/files/comments-and-replies)
- [Anteprima dei file](/files/preview-files)
