---
{
  "articleId": "hc-webdav-clear-stale-credentials",
  "locale": "it",
  "revision": 1,
  "title": "Rimuovi credenziali WebDAV non aggiornate",
  "summary": "Rimuovi un accesso WebDAV dosya non aggiornato dal client o dall'archivio credenziali del sistema operativo, poi riconnettiti in sicurezza con email e chiave API corrette.",
  "category": "integrations",
  "articleSlug": "webdav-clear-stale-credentials",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts e apps/web/src/components/api-keys/api-keys-section.tsx. Finestre credenziali del sistema operativo e autenticazione di produzione non provate. Controllo mirato della sorgente il 2026-10-23: verificati interpretPath di apps/api/src/lib/webdav/views.ts e apps/api/src/lib/webdav/methods/propfind.ts: un montaggio vincolato espone direttamente la cartella consentita, senza la raccolta virtuale All. Precisato il controllo dell'elemento noto per ogni tipo di radice. Mantenuta la data originale della revisione completa; nessun montaggio di produzione.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "WebDAV rimuovi credenziali non aggiornate",
    "dettagli affidabilità connessione WebDAV",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "4849289e95a3ebd7fc85318d8983833daceb5ad343c77d87cfd2aa59df826841"
}
---
Un client WebDAV può continuare a inviare una vecchia password dopo l'aggiornamento del montaggio visibile. dosya usa l'autenticazione HTTP Basic: il nome utente deve corrispondere all'email del proprietario della chiave API senza distinzione tra maiuscole e minuscole e la password deve essere una chiave `dos_…` completa e valida. Una password dell'account, un prefisso mascherato o una chiave revocata o di un'altra email producono **401 Unauthorized**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: disconnetti il montaggio WebDAV, rimuovi solo l'accesso dosya non aggiornato, controlla la chiave sostitutiva e riconnettiti con l'indirizzo con etichetta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: disconnetti il montaggio WebDAV, rimuovi solo l'accesso dosya non aggiornato, controlla la chiave sostitutiva e riconnettiti con l'indirizzo con etichetta. <a class="workflow-map-full" href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Prima di eliminare le credenziali, copia l'indirizzo corrente da **Integrazioni → WebDAV** e annota l'ID dello spazio di lavoro previsto. Rimuovere una credenziale valida per l'intero host può influire su altri montaggi che usano intenzionalmente lo stesso accesso `api.dosya.dev`; elimina solo la voce corrispondente più specifica e preparati a riconnetterli.

## Passaggi

1. Completa i trasferimenti attivi, chiudi i file aperti dal montaggio e disconnetti o smonta il volume dosya interessato. Un client può mantenere attiva una connessione autenticata fino alla chiusura del montaggio.
2. Apri l'archivio credenziali usato dal client. Su macOS può essere Accesso Portachiavi; su Windows Gestione credenziali; alcune app WebDAV conservano le password nel proprio profilo di connessione.
3. Cerca `api.dosya.dev`, l'indirizzo WebDAV o l'email dell'account salvata. Elimina solo la credenziale Internet o di rete non aggiornata oppure cancella la password nel profilo specifico del client; non rimuovere altri accessi al browser o al sistema.
4. In dosya **Profilo → Chiavi API**, verifica che la chiave sostitutiva sia attiva, includa **WebDAV**, raggiunga lo spazio di lavoro dell'indirizzo e appartenga all'email che inserirai. Genera una nuova chiave dedicata se il vecchio segreto completo non è più disponibile.
5. Riconnettiti con l'URL con etichetta copiato dalla pagina dell'integrazione, inserisci l'email del proprietario della chiave come nome utente e la chiave API completa come password. Rifiuta qualsiasi richiesta della normale password dell'account dosya.
6. Per un montaggio senza vincolo a cartella apri **All**; con un vincolo usa la cartella consentita che si apre come radice. Elenca il contenuto di una cartella nota nell'albero disponibile. Scarica un file innocuo, poi prova a scrivere un file che puoi eliminare solo se l'ambito della chiave e il ruolo lo consentono; questo distingue l'autenticazione riuscita da un successivo rifiuto dei permessi.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Panoramica WebDAV dosya con le fasi Get API Key, URL di montaggio con etichetta e Browse usate dopo la rimozione di un accesso salvato." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Panoramica WebDAV dosya con le fasi Get API Key, URL di montaggio con etichetta e Browse usate dopo la rimozione di un accesso salvato. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Un 401 dopo la rimozione dall'archivio indica ancora un problema nei dati Basic: intestazione malformata, password `dos_` mancante, chiave non valida o revocata, email del proprietario errata o chiave di un sito WordPress. Un 403 indica che l'autenticazione è riuscita ma protocollo, condizioni di orario attivo o IP, vincolo allo spazio di lavoro, appartenenza o ruolo hanno rifiutato la richiesta. Un errore nella ricerca di autenticazione sul server restituisce 500, non una nuova richiesta di password.

Revocare la chiave API non aggiornata in dosya ne impedisce l'uso successivo ma non rimuove le copie salvate sui dispositivi; eliminare una credenziale locale non revoca la chiave altrove. Usa entrambe le azioni quando l'accesso deve cessare del tutto.

## Risultato previsto

Il client richiede e salva la coppia email e chiave API prevista, apre il montaggio dello spazio di lavoro corretto e riesce a leggere un elemento noto. Un eventuale rifiuto residuo indica ora un problema di ambito WebDAV, spazio di lavoro, ruolo, condizione o regola sul contenuto anziché una vecchia password nascosta.

## Guide correlate

- [Connettiti con WebDAV](/integrations/webdav)
- [Risolvi gli errori di blocco e permesso WebDAV](/integrations/webdav-lock-permission-errors)
