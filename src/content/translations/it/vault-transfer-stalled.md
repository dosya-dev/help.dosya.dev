---
{
  "articleId": "hc-vault-transfer-stalled",
  "locale": "it",
  "revision": 1,
  "title": "Diagnosticare un trasferimento Vault bloccato",
  "summary": "Diagnostica caricamenti e download Vault apparentemente bloccati, considera l’elaborazione in memoria e i file sequenziali e riprova senza duplicare operazioni riuscite.",
  "category": "files",
  "articleSlug": "vault-transfer-stalled",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx e packages/e2ee-client/src/file.ts il 2026-10-14. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione. Controllo mirato del codice il 2026-10-23: verificato che fileDeps di apps/web/src/stores/e2ee.ts acquisisce i riferimenti di sessione e spazio per ogni caricamento o download asincrono, mentre il blocco cancella i riferimenti attivi del motore e dell’archivio senza segnale di annullamento; distinto il blocco dalla cancellazione garantita del trasferimento. Conservata la data originale della revisione completa; nessuna azione Vault in produzione.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "vault trasferimento bloccato",
    "recupero e diagnostica Vault",
    "Guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "65bc8c4cb4f22292e193f4d1909feef619d22c339191b344424e2da56121ce77"
}
---
L’interfaccia Vault attuale mostra un solo stato occupato condiviso, senza avanzamento per file. Legge ogni file scelto nella memoria del browser, cifra e carica i file in sequenza, aggiorna la cartella e mostra una notifica di successo o errore.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: attendi lo stato occupato del Vault, controlla connessione e spazio, leggi l’errore esatto e riprova un file." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema riflette il trasferimento con un unico stato occupato, senza una coda inesistente. <a class="workflow-map-full" href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Lascia aperta la scheda Vault finché è visibile la schermata di caricamento. Ricaricare o cancellare i dati del sito può interrompere l’operazione e non offre una coda da riprendere. Bloccare cancella la sessione attiva nell’interfaccia ma non garantisce l’annullamento: un’operazione che ha già lo stato di cifratura o una richiesta già in corso può ancora completarsi. Sblocca e aggiorna la destinazione prima di riprovare.
2. Per un caricamento di più file, attendi che i precedenti finiscano prima di presumere che l’ultimo sia fermo. `uploadFiles` elabora l’elenco scelto un file alla volta e segnala il successo solo dopo l’aggiornamento della cartella.
3. Controlla connessione del browser, spazio disponibile nello spazio di lavoro attivo, regole di caricamento e associazione dello spazio Vault a uno spazio di lavoro attivo. Se viene rifiutato per mancanza dell’ambito richiesto, l’archivio web associa lo spazio Vault a quello di lavoro attivo e riprova una volta.
4. Leggi l’errore Vault rosso e la notifica. Gli errori di caricamento usano **Impossibile caricare** con l’azione **Segnalazione**; quelli di download usano **Impossibile scaricare**. I messaggi di ripiego sono `Could not upload file.` e `Could not download file.`
5. Aggiorna la cartella prima di riprovare. Un’operazione precedente potrebbe essere stata completata anche se l’aggiornamento finale o la notifica è fallita; verifica quindi se il nome del file esiste già.
6. Riprova un piccolo file o un download alla volta. Vault divide i dati in chiaro in blocchi di massimo 4 MiB, ma l’archivio web mantiene comunque in memoria il file scelto o il download ricostruito.

**Recupero in caso di concorrenza.** Il client cifrato può cifrare nuovamente e ritentare la registrazione di un file fino a cinque volte quando la chiave dello spazio di lavoro ruota. Uno spazio molto attivo che continua a cambiare può infine restituire un errore invece di attendere all’infinito.

**Nessuna garanzia in background.** Il flusso Vault nel browser non promette che il trasferimento continui dopo la chiusura della scheda o la sospensione del dispositivo. Per file grandi mantieni attivo il browser ed evita la pressione sulla memoria causata da molte schede simultanee.

## Risultato previsto

L’elemento riprovato appare una sola volta nella cartella cifrata aggiornata oppure produce un errore visibile specifico da segnalare. Non ti affidi a percentuali di avanzamento o a una coda riprendibile che l’interfaccia Vault attuale non offre.

## Guide correlate

- [Recuperare e riaprire un’identità Vault](/files/vault-recovery)
- [Risolvere problemi di sblocco con password del Vault e chiave di recupero](/troubleshooting/vault-unlock)
