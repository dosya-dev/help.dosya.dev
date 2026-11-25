---
{
  "articleId": "hc-file-move-restricted-destination",
  "locale": "it",
  "revision": 1,
  "title": "Verificare l’accesso prima di spostare un file in una cartella riservata",
  "summary": "Risolvi uno spostamento bloccato verificando permesso di caricamento, confinamento, visibilità della destinazione, blocchi, protezione delle copie di sicurezza e conflitti di nome.",
  "category": "files",
  "articleSlug": "file-move-restricted-destination",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/lib/repo/file-move.ts e apps/web/src/pages/files.tsx il 2026-10-14. I permessi in produzione non sono stati modificati.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "spostamento file destinazione riservata",
    "verifiche per spostare e copiare file",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "56034ee2efadb9c7022f6e1dd04940a1a72279f369b6927edb2deb7743e7fbcc"
}
---
Una destinazione può apparire nel selettore delle cartelle ma non superare i controlli finali di autorizzazione del server. Individua la regola esatta prima di chiedere un accesso più ampio allo spazio di lavoro.

<figure class="help-screenshot"><a href="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: aprire il selettore di spostamento, controllare ruolo e accesso, provare una destinazione consentita e aggiornare l’elenco." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Lo schema mostra la verifica dei permessi che precede lo spostamento verso una destinazione riservata. <a href="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Permesso richiesto.** Per spostare file serve `upload_files`. La pagina web normalmente nasconde **Sposta in…** se manca questo permesso, mentre una richiesta diretta può restituire `You don't have permission to move files`.

## Passaggi

1. Verifica che l’origine sia visibile e sbloccata. Un blocco diretto del file restituisce `This file is locked and cannot be moved`; una cartella superiore bloccata restituisce `This file is inside a locked folder. Unlock the folder to move it.`
2. Apri **Sposta in…** e scegli una destinazione nello stesso spazio di lavoro. La sua presenza nel selettore non costituisce un’autorizzazione definitiva.
3. Per un membro confinato a una cartella, verifica che origine e destinazione siano entrambe all’interno dell’ancoraggio di confinamento. L’API può restituire `This file is outside the folder you're confined to` o `You cannot move a file outside the folder you're confined to`.
4. Verifica che la destinazione esista ancora, sia visibile e sbloccata. Le risposte esatte dell’API includono `Target folder not found` e `Target folder is locked`.
5. Controlla se esiste un file con lo stesso nome. Un conflitto restituisce `A file with this name already exists in the target folder`; dosya non lo sovrascrive.
6. Riprova con una destinazione consentita, poi verifica che lo stesso ID file compaia lì e scompaia dalla cartella di origine.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Selettore Move to folder con Root, Projects, Brand assets e Client contracts, e le azioni Cancel e Move." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra l’albero delle possibili destinazioni; dopo la selezione l’API applica comunque le regole di confinamento, visibilità e blocco. <a href="/screenshots/move-file-picker-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Cartelle delle copie di sicurezza protette.** Una copia di sicurezza WordPress attiva non può essere origine né destinazione di uno spostamento finché è protetta. Scegli una normale cartella dello spazio di lavoro o segui il ciclo di vita supportato della copia, senza tentare di aggirare la protezione.

**Effetti del rifiuto.** Uno spostamento rifiutato lascia invariati il riferimento alla cartella, i byte, le versioni e lo spazio occupato. Il messaggio web attuale è **Impossibile spostare. — Impossibile spostare il file.** Controlla quindi ruolo, confinamento, blocco, destinazione e conflitti anche se il messaggio dettagliato dell’API non compare.

**Richiesta di assistenza.** Fornisci l’ID del file, della cartella di origine e della destinazione, lo spazio di lavoro attivo e la risposta esatta dell’API, se disponibile. Non condividere credenziali di blocco o segreti di recupero.

## Risultato previsto

Il file conserva il suo ID nella destinazione autorizzata e non compare più nella vecchia cartella. Una richiesta rifiutata non crea copie parziali e lascia il file nel percorso originale.

## Guide correlate

- [Verificare i permessi di spostamento e come cambia la posizione dei file](/files/move-and-rename)
- [Usare Copia solo se serve un secondo oggetto](/files/copy-file)
