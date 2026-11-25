---
{
  "articleId": "hc-remote-import",
  "locale": "it",
  "revision": 1,
  "title": "Importa da un altro cloud",
  "summary": "Copia file da un altro cloud in uno spazio di lavoro dosya, scopri chi può usare l’importazione remota e scegli tra la copia sul server e rclone sul computer.",
  "category": "integrations",
  "articleSlug": "remote-import",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente esaminato localmente il 2026-11-08 rispetto a apps/web/src/pages/integrations/remote-rclone.tsx, apps/web/src/components/rclone-import/remote-import-panel.tsx, apps/web/src/components/rclone-import/remote-import-wizard.tsx, apps/api/src/pages/api/rclone/jobs/index.ts, apps/api/src/lib/rclone-import/entitlement.ts e apps/rclone-worker/src/args.ts. Controllati nel codice comandi, etichette e limitazioni applicabili. Non sono stati provati account cloud reali, importazioni effettive o dispositivi fisici.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-services",
    "hc-remote-import-plans",
    "hc-rclone-copy"
  ],
  "keywords": [
    "importazione remota dal cloud",
    "copia sul server",
    "importare da un altro cloud"
  ],
  "sourceRevision": 1,
  "sourceHash": "dc01dbb6eff4ed29edb0b4cf3fb72f0919b5d6d3890e45127cba67fc64b60c95"
}
---
**Importa da un altro cloud** copia i file da un servizio supportato in una cartella del tuo spazio di lavoro dosya. La copia avviene sui server di dosya. Dopo l’avvio, la copia prosegue anche se chiudi la pagina e spegni il computer. I file appaiono man mano che arrivano.

## Scegli come importare i file

Usa [Importa da un altro cloud](https://app.dosya.dev/integrations/remote-rclone) quando i file si trovano già su un altro servizio cloud o su un file server raggiungibile. Non devi installare un’app di trasferimento per eseguire la copia. Alcuni servizi richiedono prima un’[autorizzazione con token da eseguire una sola volta](/integrations/remote-import-tokens) con rclone sul computer.

Usa [rclone sul computer](/integrations/rclone) quando vuoi eseguire una copia, un download o un’operazione pianificata. Per seguire queste guide, il computer deve eseguire rclone e restare disponibile per il trasferimento. Si tratta di una procedura distinta dall’importazione sul server.

L’importazione remota copia i file. Non è una copia di sicurezza pianificata né una sincronizzazione continua bidirezionale e non rimuove i file di origine.

## Chi può usarla

L’importazione remota è inclusa nei piani a pagamento, con una piccola quota di prova. Conta il piano del proprietario dello spazio di lavoro di destinazione, anche se a importare è un altro membro. Il tuo ruolo deve consentire l’aggiunta di file e l’accesso S3. Se uno dei due permessi è negato, rivolgiti a un amministratore dello spazio di lavoro.

Se la pagina indica che l’importazione non è ancora disponibile per il tuo account, non puoi avviarla. Se ti chiede di passare a un piano superiore o aggiornare il pagamento, completa prima questo passaggio. Consulta [piani e quote](/integrations/remote-import-plans).

## Scegli e avvia un’importazione

1. Controlla i [servizi supportati](/integrations/remote-import-services) e prepara le credenziali dell’origine.
2. Segui [Avviare un’importazione dal cloud](/integrations/remote-import-start) per verificare la connessione e scegliere le cartelle di origine e destinazione.
3. Usa [Monitorare o annullare un’importazione](/integrations/remote-import-monitor) per controllare il risultato. Se alcuni file non vengono importati, consulta [Cosa fare se l’importazione dal cloud non riesce](/integrations/remote-import-troubleshoot).

## Risultato previsto

Un’importazione avviata compare in Importazioni e continua sui server di dosya. Controlla lo stato finale e la destinazione per verificare che i file di origine siano stati copiati.

## Guide correlate

- [Avviare un’importazione dal cloud](/integrations/remote-import-start)
- [Scegliere un servizio supportato per l’importazione dal cloud](/integrations/remote-import-services)
- [Verificare piani e quote per l’importazione dal cloud](/integrations/remote-import-plans)
