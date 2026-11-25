---
{
  "articleId": "hc-mobile-backup-retry-large-video",
  "locale": "it",
  "revision": 1,
  "title": "Riprovare a copiare un video grande nella copia di sicurezza mobile",
  "summary": "Scopri perché un video di grandi dimensioni è stato saltato, modifica il limite della copia mobile e verifica l’attuale limitazione dei nuovi tentativi prima di farvi affidamento.",
  "category": "files",
  "articleSlug": "mobile-backup-retry-large-video",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/app/backup-failed.tsx, apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/orchestrator.ts, apps/mobile/src/backup/ledger.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "mobile riprovare video grande copia di sicurezza",
    "dettagli recupero copia di sicurezza mobile",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "25d7c37545a93236697cefb989221e5a2c021ca14d28ceb960e1d7449ed9920f"
}
---
Un video che supera il limite configurato viene registrato come `skipped_large`, non come errore di caricamento. L’app mobile mostra la riga saltata e l’impostazione del limite, ma la logica attuale del registro non rimette in coda una riga già saltata dopo la modifica.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" alt="Copia di video grandi: file esclusi per dimensione, modifica del limite e avvio di una nuova copia; un file già saltato non viene attualmente riprovato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Copia di video grandi: controlla **Skipped by your size limit**, scegli un valore appropriato per **Skip large files**, avvia di nuovo la copia e tieni presente che il client attuale non ripristina una riga già saltata. <a class="workflow-map-full" href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Le opzioni disponibili per **Ignora i file grandi** sono **Senza limiti**, **Oltre 200 MB**, **Oltre 1 GB** e **Oltre 5 GB**. Un limite più alto può consentire la copia dei video rilevati successivamente, ma **Riprova con tutti** agisce solo sulle righe con stato `error`.

## Passaggi

1. Apri **Copia di sicurezza**, tocca il conteggio **Operazione non riuscita.** e trova il video in **Esclusi per il limite di dimensione**.
2. Controlla il nome del file, dimensione in byte e messaggio salvato prima di cambiare una regola della copia di sicurezza.
3. Torna a **Impostazioni della copia**, apri **Ignora i file grandi** e scegli un limite superiore alla dimensione del video oppure **Senza limiti**.
4. Mantieni selezionati Video e la cartella del dispositivo che lo contiene; verifica lo spazio di lavoro di destinazione prima di avviare un’altra copia.
5. Avvia di nuovo la copia di sicurezza e controlla **In attesa**, l’anello e il feed delle attività per i video che ora rientrano nel limite.
6. Se il video resta tra quelli saltati, usa **Segnala questi errori** o contatta l’assistenza; il client rilasciato non ha un comando che reimposti una riga `skipped_large` del registro.

### Perché il nuovo tentativo non compare

La schermata degli errori offre **Modifica il limite** per le righe saltate anziché **Riprova con tutti**. La funzione di gruppo reimposta solo le righe `error`. Nelle scansioni successive, l’orchestratore ignora anche un elemento già contrassegnato come `skipped_large`: cambiare solo il limite non rimette in coda quella riga.

Non eliminare l’originale dal dispositivo durante la prova. Un video saltato non è stato copiato in dosya: non ci sono né una notifica di completamento né una riga completata a confermarne la copia.

### Altre condizioni che possono sospendere trasferimenti di grandi dimensioni

Il limite è separato dalle regole di rete e alimentazione. Con **Solo Wi-Fi** attivo, un’esecuzione può mostrare **In pausa: in attesa del Wi-Fi**; con **Solo durante la ricarica** può attendere il caricabatterie. Un’esecuzione manuale può iniziare nonostante la regola di avvio, ma un cambio di rete o di alimentazione durante l’esecuzione può sospendere i caricamenti finché la condizione non è di nuovo soddisfatta.

## Risultato previsto

I nuovi video sotto il limite aggiornato possono entrare nella coda della copia di sicurezza. Il video già saltato può restare elencato come troppo grande perché il client attuale non ripristina quella riga; consideralo non copiato finché non compare in **File** nel cloud e si apre correttamente.

## Guide correlate

- [Riprovare gli elementi non riusciti della copia](/files/mobile-backup-retry-failed)
- [Risolvere i problemi della copia in background](/troubleshooting/mobile-background-backup)
