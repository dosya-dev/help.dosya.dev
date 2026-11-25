---
{
  "articleId": "hc-cloud-import-reconnect-expired",
  "locale": "it",
  "revision": 1,
  "title": "Ricollegare un account cloud scaduto per l’importazione",
  "summary": "Ripristina una connessione del fornitore rifiutata dal servizio remoto, completa una nuova autorizzazione OAuth e verifica che la stessa identità possa di nuovo esplorare i contenuti.",
  "category": "integrations",
  "articleSlug": "cloud-import-reconnect-expired",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/browse.ts, apps/api/src/lib/cloud-import/tokens.ts, apps/api/src/pages/api/cloud/callback/[provider].ts. Il comportamento in produzione di “Ricollegare un account cloud scaduto per l’importazione” non è stato provato; questa revisione attende la pubblicazione. Nuova verifica circoscritta delle diciture dei comandi di importazione il 2026-10-22 rispetto a apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx e apps/web/src/pages/integrations/dropbox.tsx: le pagine dei fornitori usano diciture di importazione specifiche. La data lastReviewed dell’intero articolo è invariata.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "ricollegare account scaduto importazione dal cloud",
    "operazioni di importazione dal cloud",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "fd35f3d0f0d9c53b7f27e612cfa9e2f6ae891c4defe892f47873d7f62ae3b3d0"
}
---
dosya mostra lo stato di riconnessione solo se l’esplorazione riceve un 401 con `RECONNECT_REQUIRED`. Se il fornitore limita temporaneamente le richieste, appare invece un nuovo tentativo automatico a tempo; un errore temporaneo dell’elenco offre **Riprova**. Nessuno dei due casi dovrebbe avviare OAuth.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: verifica il messaggio This account needs to be reconnected before you can import. Scegli Reconnect e avvia una nuova autorizzazione presso il fornitore. Verifica che la stessa email compaia una sola volta in Connected accounts. Esplora un elemento noto per verificare il funzionamento completo del token aggiornato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa inizia con la verifica del messaggio che chiede di ricollegare l’account prima di importare e termina con l’esplorazione di un elemento noto per verificare il funzionamento completo del token aggiornato. <a class="workflow-map-full" href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Apri il selettore di importazione con il pulsante specifico per quel fornitore nella sua pagina e verifica il messaggio esatto **Ricollega questo account per poter importare.**
2. Scegli **Ricollega** per avviare lo stesso flusso OAuth firmato usato per un nuovo collegamento.
3. Presso il fornitore cloud, scegli l’email della riga dosya non più valida e autorizza l’accesso in lettura.
4. Torna alla pagina del fornitore e verifica che **Account collegati** mostri quell’email una sola volta. Non dare per riuscita l’operazione solo perché sei tornato alla pagina.
5. Scegli **Importa** per quella riga e attendi che l’elenco **Home** si carichi senza l’avviso di riconnessione.
6. Esplora un elemento remoto noto, poi annulla il selettore o esegui una piccola importazione per verificare il funzionamento completo del token aggiornato.

Il salvataggio dell’account inserisce o aggiorna la voce in base all’identità stabile del fornitore, includendo i token di accesso e di aggiornamento rinnovati. Ricollegare lo stesso account aggiorna quindi la sua riga senza crearne intenzionalmente una duplicata. Un’identità diversa crea una riga separata tra gli account collegati.

## Risultato previsto

Il selettore mostra la radice dell’account nuovamente autorizzato e non mostra più **Ricollega**. L’email dell’account collegato rimane quella dell’identità desiderata e l’esplorazione o l’importazione di prova riesce.

## Guide correlate

- [Collegare un account cloud](/integrations/connect-cloud-account)
- [Monitorare un’importazione](/integrations/import-progress)
