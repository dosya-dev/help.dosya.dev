---
{
  "articleId": "hc-webdav-correct-workspace-endpoint",
  "locale": "it",
  "revision": 1,
  "title": "Correggi l'indirizzo WebDAV dello spazio di lavoro",
  "summary": "Sostituisci un URL WebDAV errato con l'indirizzo dosya con etichetta, verifica l'ID dello spazio di lavoro ed evita montaggi ambigui basati sui nomi visualizzati.",
  "category": "integrations",
  "articleSlug": "webdav-correct-workspace-endpoint",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/mount-token.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/pages/webdav/[...path].ts e apps/web/src/lib/integrations.test.ts. Nessun montaggio di produzione modificato. Controllo mirato della sorgente il 2026-10-23: verificati interpretPath di apps/api/src/lib/webdav/views.ts e apps/api/src/lib/webdav/methods/propfind.ts: un montaggio vincolato espone direttamente la cartella consentita, senza la raccolta virtuale All. Precisato il controllo dell'elemento noto per ogni tipo di radice. Mantenuta la data originale della revisione completa; nessun montaggio di produzione.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "WebDAV correggi indirizzo spazio di lavoro",
    "dettagli affidabilità connessione WebDAV",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "9a7de4b63d9765a3b31752fd9ebabbe2a629d6d64449f226306570cd6627c6bc"
}
---
L'indirizzo WebDAV preferito di dosya è `https://api.dosya.dev/webdav/mount/{workspace_id}/{label}/`. L'ID `ws_…` identifica lo spazio di lavoro; l'etichetta finale è un testo decorativo usato da Finder ed Explorer per il nome del volume. Rinominare lo spazio di lavoro o modificare l'etichetta non reindirizza il montaggio a un altro spazio di lavoro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: copia l'URL WebDAV con etichetta, confronta l'ID dello spazio di lavoro, sostituisci l'indirizzo salvato e controlla la radice reale o vincolata corretta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: copia l'URL WebDAV con etichetta, confronta l'ID dello spazio di lavoro, sostituisci l'indirizzo salvato e controlla la radice reale o vincolata corretta. <a class="workflow-map-full" href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Gli URL precedenti possono usare come primo elemento un ID, il nome esatto o lo slug dello spazio di lavoro. I nomi esatti diventano ambigui se due spazi accessibili hanno lo stesso nome; dosya risponde con 409 ed elenca alternative con etichetta basate sull'ID. Copiare l'URL dallo spazio di lavoro attivo evita il conflitto.

## Passaggi

1. Nell'app web passa allo spazio di lavoro desiderato e apri **Integrazioni → WebDAV**. Copia l'URL **Indirizzo del servizio e credenziali** completo, inclusi `https://`, `/webdav/mount/`, l'ID `ws_…`, l'etichetta e la barra finale.
2. Confronta il segmento `ws_…` con lo spazio di lavoro previsto. L'etichetta può essere vecchia o personalizzata; non usarla come limite di sicurezza né sostituire l'ID con un nome visualizzato.
3. Completa le scritture in sospeso, disconnetti il vecchio montaggio e modifica o ricrea il profilo di connessione con l'URL copiato. Tieni separati dall'indirizzo l'email del proprietario della chiave e la chiave API.
4. Verifica che la chiave API includa WebDAV e non sia vincolata oppure sia vincolata allo stesso spazio di lavoro. Un vincolo diverso restituisce **This API key is pinned to a different workspace**.
5. Riconnettiti ed esamina la radice. Un montaggio senza vincolo a cartella mostra **All**, **Documents**, **Videos**, **Images**, **Shared** e **Deleted**; una chiave vincolata apre direttamente quella cartella e non ha lo spazio dei nomi delle viste intelligenti.
6. Senza vincolo a cartella apri **All**; con una chiave vincolata usa la radice che si apre direttamente nella cartella consentita. Trova un elemento noto e confrontalo con dosya **Files** nello stesso spazio di lavoro. Rimuovi il montaggio obsoleto dopo che il volume corretto ha superato il controllo.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Panoramica WebDAV dosya con il modello di connessione con etichetta `/webdav/mount/[workspace_id]/[name]/`." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Panoramica WebDAV dosya con il modello di connessione con etichetta `/webdav/mount/[workspace_id]/[name]/`. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il testo dell'errore distingue i problemi dell'indirizzo: **Workspace ID is required** indica che l'URL si è fermato prima di un elemento di montaggio valido; **A labelled mount needs a name segment** indica che manca l'etichetta; **Unknown workspace** indica che ID, nome o slug non sono stati risolti; **Multiple of your workspaces are named…** fornisce URL utilizzabili basati su ID. Un 403 dopo la risoluzione corretta indica un problema di appartenenza, vincolo della chiave, cartella vincolata, ruolo o condizione, non di sintassi dell'URL.

Cambiare l'indirizzo crea o modifica solo un montaggio del client. Non sposta file, non rinomina lo spazio di lavoro e non modifica i dati archiviati.

## Risultato previsto

La connessione salvata usa l'URL con etichetta per l'ID `ws_…` previsto, apre lo spazio di lavoro o la cartella vincolata corrispondente e mostra un elemento noto in quella posizione. L'eventuale vecchio montaggio con radice errata viene disconnesso senza modificare il contenuto cloud.

## Guide correlate

- [Connettiti con WebDAV](/integrations/webdav)
- [Risolvi gli errori di blocco e permesso WebDAV](/integrations/webdav-lock-permission-errors)
