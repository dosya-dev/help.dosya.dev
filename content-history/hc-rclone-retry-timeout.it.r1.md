---
{
  "articleId": "hc-rclone-retry-timeout",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere i problemi di tentativi e tempi scaduti di rclone",
  "summary": "Classifica gli errori WebDAV di rclone relativi ad autenticazione, blocchi, frequenza e tempi scaduti, limita i tentativi e verifica prima di ripetere un’operazione forse parziale.",
  "category": "integrations",
  "articleSlug": "rclone-retry-timeout",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/auth.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/backup-lock.unit.test.ts e apps/help/src/content/articles/rclone-copy.md. Sono stati esaminati solo i contratti locali degli errori; nessun tentativo o trasferimento è stato eseguito in produzione.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone tentativi tempo scaduto",
    "flussi avanzati rclone",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ed14436df1533ad63b451387b46b1451e0defc74a8012c16b6a4a1ee3cd611b6"
}
---
Distingui prima i rifiuti WebDAV permanenti dagli errori temporanei. Autenticazione, ambito, permessi, percorso e blocchi richiedono una correzione; `429` e alcuni errori del servizio possono giustificare un nuovo tentativo ritardato e limitato.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: registra l’errore dettagliato, correggi i rifiuti permanenti, rispetta Retry-After e controlla la destinazione prima di ripetere." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: registra l’errore dettagliato, correggi i rifiuti permanenti, rispetta Retry-After e controlla la destinazione prima di ripetere. <a class="workflow-map-full" href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Esegui ancora una volta il comando che non funziona con `-vv --log-file /protected/path/rclone.log`, poi annota il primo stato HTTP e il messaggio senza esporre le credenziali.
2. Interrompi i tentativi per `401 Unauthorized`, `403`, `404 Resource not found` o `423 Locked`. Correggi prima chiave o email, permessi del protocollo o del ruolo, percorso o blocco dosya.
3. Per `429`, rispetta `Retry-After` e verifica che non sia in esecuzione un’altra istanza del pianificatore. Riduci `--transfers` e `--checkers` se le richieste parallele hanno causato il limite.
4. Per tempi scaduti del trasporto o errori temporanei del server, scegli controlli finiti come `--retries 3 --low-level-retries 3 --timeout 1m`; conserva il registro e lo stato di uscita finale.
5. Prima di ripetere una scrittura, elenca la destinazione. La sostituzione WebDAV potrebbe aver già creato una nuova versione del file anche se il client ha perso la risposta.
6. Riprova il gruppo più piccolo di elementi non riusciti, poi confronta nomi, dimensioni e byte rappresentativi. Non segnare l’operazione come completata solo perché un elemento successivo è riuscito.

dosya restituisce `503` con `Retry-After: 5` quando una modifica WebDAV esaurisce i tentativi per il repository occupato. Un `429` può indicare limiti su richieste, trasferimento o traffico in uscita. Aumentare il tempo limite del client non risolve una chiave scaduta, un elemento bloccato o una quota giornaliera esaurita.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Riferimento per risolvere tentativi e tempi scaduti di rclone: panoramica rclone di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per risolvere tentativi e tempi scaduti di rclone: panoramica rclone di dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

L’esecuzione corretta usa un numero finito di tentativi, rispetta i tempi del server, evita un ciclo parallelo troppo rapido e termina con contenuti di destinazione verificati. I rifiuti permanenti restano sospesi finché non cambia la condizione sottostante.

Un’esecuzione con stato diverso da zero può lasciare salvati file o versioni precedenti, perché un’operazione su più file non è transazionale. Conserva i registri e controlla la destinazione prima di riprovare, soprattutto dopo il tempo scaduto di un PUT.

## Guide correlate

- [Copiare con rclone](/integrations/rclone)
- [Scaricare con rclone](/integrations/rclone-download)
