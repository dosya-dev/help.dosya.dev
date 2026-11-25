---
{
  "articleId": "hc-remote-import-monitor",
  "locale": "it",
  "revision": 1,
  "title": "Monitora o annulla un’importazione dal cloud",
  "summary": "Segui l’avanzamento nella barra laterale e nella tabella Importazioni, controlla gli errori dei file e interrompi una copia remota dal cloud in coda o in corso.",
  "category": "integrations",
  "articleSlug": "remote-import-monitor",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente esaminato localmente il 2026-11-08 rispetto a apps/web/src/components/layout/rclone-import-indicator.tsx, apps/web/src/components/rclone-import/import-jobs-table.tsx, apps/web/src/components/rclone-import/form-model.ts, apps/api/src/pages/api/rclone/jobs/[id]/cancel.ts, apps/api/src/lib/rclone-import/jobs.ts e apps/rclone-worker/src/runner.ts. Controllati nel codice comandi, etichette e limitazioni applicabili. Non sono stati provati account cloud reali, importazioni effettive o dispositivi fisici.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-troubleshoot",
    "hc-rclone-copy"
  ],
  "keywords": [
    "avanzamento importazione dal cloud",
    "annulla importazione remota",
    "completata con errori"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e831b4398810ae2cccb58e00021a8347c3d8d3f8a46f3851c294d69204af185"
}
---
Un’importazione remota prosegue sui server di dosya anche dopo che hai chiuso la pagina. L’output del terminale descritto nelle [guide a rclone locale](/integrations/rclone) non mostra l’avanzamento di questa operazione.

## Passaggi: segui l’avanzamento

1. Quando un’importazione è attiva, cerca l’indicatore circolare accanto a **Integrazioni** nella barra laterale. Passaci sopra con il puntatore per vedere le importazioni attive. Finché il totale non è noto, può mostrare un indicatore di attesa invece della percentuale.
2. Apri **Integrazioni → Importa da un altro cloud** nello stesso spazio di lavoro e scorri fino a **Importazioni**. La tabella elenca le importazioni con origine, stato, avanzamento e ora di avvio.
3. Oltre allo stato, controlla il numero di file e la quantità di dati trasferiti. La sola percentuale non conferma che tutti i file siano arrivati.

| Stato | Cosa controllare |
| --- | --- |
| **In attesa** | La copia è in coda e il trasferimento non è ancora iniziato. |
| **In corso** | I file stanno arrivando. La barra di avanzamento può essere indeterminata finché il totale non è noto. |
| **Completata** | Apri la destinazione e controlla i file copiati. |
| **Completata con errori** | Si sono verificati errori per alcuni file. Controlla il numero di file con errori e apri **Dettagli** se è visibile. |
| **Non riuscita** | Leggi il motivo e **Dettagli** prima di avviare un’altra importazione. I file copiati prima dell’errore potrebbero essere ancora presenti. |
| **Annullata** | L’operazione si è fermata. Controlla nella destinazione i file arrivati prima dell’annullamento. |

Per **Completata** o **Completata con errori**, se sono stati copiati file compare **Apri cartella**. Selezionalo per controllare la destinazione. Per gli altri stati, apri la destinazione scelta da **File**.

## Annulla una copia

Scegli **Annulla** sulla riga in coda o in corso. Durante l’arresto, un’operazione in corso può mostrare **Annullamento…**. Attendi lo stato finale prima di considerare interrotta l’operazione.

L’annullamento non annulla le copie completate e non rimuove i file già arrivati. Non elimina neppure i file di origine. Controlla la destinazione prima di decidere se rimuovere qualcosa manualmente.

## Gestisci un risultato parziale

Conserva i file copiati correttamente mentre controlli l’errore. Verifica il percorso di origine, le credenziali e la quota disponibile, poi segui [Cosa fare se l’importazione dal cloud non riesce](/integrations/remote-import-troubleshoot). Non dare per scontato che **Completata con errori** significhi che l’intera origine è stata importata.

## Risultato previsto

La riga in **Importazioni** raggiunge uno stato finale e indica cosa è stato copiato. L’annullamento interrompe la copia dei file restanti, mentre i file già copiati restano nella destinazione.

## Guide correlate

- [Avviare un’importazione dal cloud](/integrations/remote-import-start)
- [Cosa fare se l’importazione dal cloud non riesce](/integrations/remote-import-troubleshoot)
- [Eseguire rclone sul computer](/integrations/rclone)
