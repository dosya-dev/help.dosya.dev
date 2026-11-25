---
{
  "articleId": "hc-webdav-lock-permission-errors",
  "locale": "it",
  "revision": 1,
  "title": "Risolvi gli errori WebDAV di blocco e permesso",
  "summary": "Distingui gli errori WebDAV 403 di permesso, i conflitti 412 sulle precondizioni e i blocchi 423 dei contenuti. Riprova solo dopo aver corretto la causa indicata.",
  "category": "integrations",
  "articleSlug": "webdav-lock-permission-errors",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/methods/lock.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/move.ts, apps/api/src/lib/webdav/methods/delete.ts, apps/api/src/lib/webdav/views.ts e apps/api/src/lib/backup-lock.ts. Gli errori di produzione non sono stati riprodotti.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "errori WebDAV blocco permesso",
    "operazioni su unità montata WebDAV",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "cc1446f51263da4e44e70b09e7d258148574cd48a5e7964e5aa68f8ef95dcff7"
}
---
I client WebDAV spesso riassumono risposte diverse del server come “permesso negato” o “file bloccato”. Conserva lo stato HTTP e il corpo della risposta prima di cambiare le credenziali: dosya usa 403 per i rifiuti dovuti ad autorizzazioni o regole, 412 quando una precondizione sullo stato non è rispettata, 423 per contenuti protetti e 429 per un limite di frequenza o utilizzo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: acquisisci lo stato WebDAV, correggi il permesso indicato dal 403, riconcilia la precondizione 412 e risolvi il blocco indicato dal 423." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: acquisisci lo stato WebDAV, correggi il permesso indicato dal 403, riconcilia la precondizione 412 e risolvi il blocco indicato dal 423. <a class="workflow-map-full" href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

dosya dichiara il supporto per il blocco WebDAV di classe 2 per compatibilità con i client. Una richiesta LOCK riceve un token opaco che scade dopo un’ora, ma il token non blocca in modo persistente i contenuti dosya. Le risposte 423 derivano dalla protezione di file o cartelle, dal blocco di un elemento superiore, da una destinazione Vault sigillata o da una copia di sicurezza WordPress bloccata.

## Passaggi

1. Interrompi i tentativi automatici e annota verbo, percorso di origine, percorso di destinazione, stato HTTP, testo della risposta, ora e versione del client. Rimuovi le intestazioni di autorizzazione e i segreti `dos_…` prima di salvare un registro.
2. Per 403, leggi il corpo della risposta: ambito della chiave, selezione del protocollo WebDAV, condizioni IP o orari attivi della chiave o del ruolo, vincolo allo spazio di lavoro, appartenenza, abilitazione WebDAV del ruolo, permesso per l’azione, destinazione nella vista intelligente, regole sulle estensioni e ancoraggio alla cartella richiedono rimedi diversi.
3. Per 412 **Precondition Failed**, aggiorna l’elemento interessato e confrontalo con quello locale. `If-Match` impedisce la sovrascrittura se l’ETag è cambiato; `If-None-Match: *` o `Overwrite: F` impedisce di sostituire un nome ora esistente.
4. Per 423 **Locked**, controlla l’elemento interessato e tutti gli elementi superiori della destinazione in dosya. Sblocca il file, la cartella, il Vault o la copia di sicurezza con il controllo pertinente; inviare ripetutamente UNLOCK via WebDAV non aggira un blocco del prodotto.
5. Per 429, sospendi le operazioni concorrenti e rispetta `Retry-After`. dosya applica un limite IP di 1.200 richieste/minuto, un limite utente di 600 richieste/minuto ed eventuali limiti espliciti di utilizzo della chiave o del ruolo.
6. Riprova un’operazione non distruttiva dopo che la causa è cambiata, poi aggiorna la cartella che contiene l’elemento. Se lo stesso stato persiste, conserva le prove raccolte e chiedi assistenza senza ampliare permessi non correlati.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Panoramica WebDAV di dosya con le fasi Get API Key, Connect e Browse per collegare un’unità." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Panoramica WebDAV di dosya con le fasi Get API Key, Connect e Browse per collegare un’unità. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Una chiave di sola lettura restituisce 403 prima di una scrittura. MOVE richiede ambito completo e il permesso di rinomina se cambia il nome, il permesso di caricamento se cambia la cartella superiore e il permesso di eliminazione se sovrascrive una destinazione esistente. Un’origine o una destinazione bloccata restituisce 423. Se la destinazione cambia nel frattempo, può essere restituito 409 con un messaggio che invita a riprovare invece di 412.

Non eliminare e ricreare il montaggio come primo tentativo: potresti perdere dettagli utili sullo stato senza cambiare il ruolo, il blocco, l’ambito della chiave o la precondizione del contenuto sul server.

## Risultato previsto

Il client riprova solo dopo aver corretto la causa specifica: per 403 dopo la correzione dei permessi o delle regole, per 412 dopo aver riconciliato lo stato cambiato, per 423 dopo uno sblocco autorizzato o per 429 dopo l’attesa. Nessun limite di accesso viene ampliato solo per eliminare il messaggio.

## Guide correlate

- [Connettiti con WebDAV](/integrations/webdav)
- [Connetti dosya a Cyberduck](/integrations/webdav-cyberduck)
