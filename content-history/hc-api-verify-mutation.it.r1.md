---
{
  "articleId": "hc-api-verify-mutation",
  "locale": "it",
  "revision": 1,
  "title": "Verifica una modifica API prima del passaggio successivo",
  "summary": "Verifica ogni scrittura API con la ricevuta della route e una lettura dello stato finale, usando i bookmark D1 solo per ordinare le parti della richiesta basate su D1.",
  "category": "developers",
  "articleSlug": "api-verify-mutation",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/api/src/lib/db.ts, apps/api/src/middleware.ts, apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/pages/api/files/[id]/rename.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/files/index.ts, apps/api/src/pages/api/upload/file.ts e apps/cli/src/client.ts. Non sono state eseguite modifiche in produzione.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "verifica modifica API",
    "precauzioni per modifiche API REST",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "25e730b0585cbfaec42f9625f1750a922a6812103ad09b22ffc364c7ec7dbaf3"
}
---
Una risposta 2xx dimostra che la route ha accettato il proprio contratto; una lettura specifica della route dimostra che il passo seguente può osservare lo stato previsto. `X-D1-Bookmark` di dosya ordina le letture della sessione D1, mentre il contenuto del file può risiedere in un oggetto dello spazio di lavoro esterno a tale ordine.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-verify-mutation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-verify-mutation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-verify-mutation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-verify-mutation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-verify-mutation-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano come definire una condizione finale, conservare la ricevuta della route, limitare i bookmark all'ordine D1 e confrontare una lettura di verifica specifica della route." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma mostra come definire una condizione finale, conservare la ricevuta della route, limitare `X-D1-Bookmark` all'ordine basato su D1 e confrontare una lettura di verifica specifica della route. <a class="workflow-map-full" href="/screenshots/api-verify-mutation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-verify-mutation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-verify-mutation-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Definisci la condizione finale prima di inviare la modifica: ID, cartella padre, nome, stato di eliminazione, versione o dimensione esatta in byte.
- Verifica come la route gestisce le ripetizioni. Il caricamento in un'unica richiesta ha una chiave di idempotenza; un DELETE diretto può eliminare definitivamente il file alla seconda chiamata.
- Conserva stato e corpo della risposta come ricevuta dell'operazione. Se presente, conserva `X-D1-Bookmark` per le successive letture D1.

## Passaggi

1. Leggi la risorsa e registra ID e stato attuali. Scarta un'ipotesi locale non aggiornata prima che diventi una richiesta di scrittura.
2. Invia una sola modifica con ambito limitato. Richiedi lo stato e i campi documentati, come `{ "ok": true, "name": "…" }` per spostamento o rinomina oppure una ricevuta del file caricato.
3. Acquisisci `X-D1-Bookmark` quando la risposta lo fornisce. Invialo nella richiesta successiva per ordinare la sessione D1 di quella richiesta; non crea un ordine tra archivi per un oggetto dello spazio di lavoro.
4. Esegui la lettura di verifica adatta alla modifica: recupera lo stesso ID dopo uno spostamento o una rinomina, consulta l'elenco degli eliminati dopo lo spostamento nel cestino oppure recupera il file tramite l'ID restituito dal caricamento.
5. Confronta la lettura con la condizione finale definita. Un vecchio elenco vuoto non prova che l'elemento esista nel nuovo stato previsto.
6. Salva la ricevuta della modifica e lo stato verificato prima della prossima azione dipendente. Se la verifica non è conclusiva, fermati ed esamina la situazione invece di ripetere una scrittura non sicura.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Panoramica per sviluppatori dosya con punti di accesso ad API e SDK per verificare una modifica API prima del passaggio successivo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica per sviluppatori fornisce i punti di accesso ad API e SDK citati in “Verifica una modifica API prima del passaggio successivo”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La ricevuta e la lettura specifica della route concordano sulla stessa risorsa e sullo stato confermato. L'automazione successiva parte solo quando la condizione finale specifica dell'operazione è visibile; un bookmark aiuta solo quando la lettura usa D1.

## Risoluzione dei problemi

**La modifica è riuscita ma la lettura sembra non aggiornata.** Verifica che la richiesta punti allo stesso ID e allo stesso spazio di lavoro. Trasmetti il bookmark della risposta per lo stato D1, ma valuta il contenuto dell'oggetto dello spazio di lavoro dalla risposta della route.

**La risposta è andata persa.** Prima leggi lo stato. Ripeti la richiesta solo se la route documenta l'idempotenza o la precondizione osservata dimostra che la richiesta originale non è stata applicata.

**La vecchia posizione è vuota.** Controlla la destinazione o l'elenco degli eliminati per ID; l'assenza non è una condizione finale completa.

## Guide correlate

- [Usa le operazioni sulle cartelle](/developers/api-folder-operations)
- [Guida rapida all'API REST](/developers/rest-api-quickstart)
