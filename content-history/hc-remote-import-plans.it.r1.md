---
{
  "articleId": "hc-remote-import-plans",
  "locale": "it",
  "revision": 1,
  "title": "Verifica piani e quote per l’importazione dal cloud",
  "summary": "Scopri quale piano dello spazio di lavoro consente l’importazione remota, come funzionano le quote mensili e di prova e cosa controllare se una nuova copia è bloccata.",
  "category": "integrations",
  "articleSlug": "remote-import-plans",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente esaminato localmente il 2026-11-08 rispetto a apps/api/src/lib/rclone-import/entitlement.ts, apps/api/src/pages/api/rclone/jobs/index.ts e apps/web/src/components/rclone-import/remote-import-panel.tsx. Controllati nel codice comandi, etichette e limitazioni applicabili. Non sono stati provati account cloud reali, importazioni effettive o dispositivi fisici.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-troubleshoot",
    "hc-rclone-copy"
  ],
  "keywords": [
    "piano importazione remota",
    "quota mensile di importazione",
    "piano del proprietario dello spazio di lavoro"
  ],
  "sourceRevision": 1,
  "sourceHash": "5d4b874801a739609ef1b78dbcf95949dbd7374b2b67485f484944dde033b10b"
}
---
L’importazione remota è disponibile nei piani a pagamento. Conta il piano del proprietario dello spazio di lavoro di destinazione. Acquistare un piano per un altro membro dello spazio di lavoro non modifica la quota di importazione del proprietario.

Queste quote si applicano alle copie eseguite sui server di dosya. I [trasferimenti eseguiti con rclone sul tuo computer](/integrations/rclone) seguono una procedura distinta e sono soggetti ai relativi limiti di spazio di archiviazione e trasferimento.

## Passaggi: verifica la quota mensile

Apri **Importa da un altro cloud** nello spazio di lavoro di destinazione. La barra **Questo mese** mostra la quota di importazione usata e il numero di importazioni consentite contemporaneamente.

La quota di importazione ordinaria si rinnova all’inizio di ogni mese di calendario in UTC. È distinta dallo spazio di archiviazione necessario per conservare i file importati. L’utilizzo e le importazioni in corso sono conteggiati su tutti gli spazi di lavoro dello stesso proprietario: un’importazione in un altro spazio può quindi incidere sulla quota o sul posto disponibile qui.

Quando la quota è esaurita, attendi il periodo mensile successivo prima di avviare un’altra importazione. I file già copiati restano nella destinazione. Controllali prima di ripetere l’operazione.

## Periodi di prova

Il periodo di prova ha un limite ridotto per tutta la sua durata, indicato come **Quota di prova**. Durante la prova non viene assegnata una nuova quota mensile. Se il limite è esaurito, controlla lo stato della fatturazione del proprietario prima di riprovare a importare.

## Se non riesci ad avviare l’importazione

- **Cambia piano** indica che il proprietario dello spazio di lavoro deve avere un piano a pagamento idoneo.
- **Aggiorna pagamento** indica che occorre verificare il pagamento del proprietario prima di avviare nuove importazioni.
- Un messaggio su un’importazione già in corso indica che devi attendere che si liberi un posto. Puoi preparare e verificare la connessione successiva mentre la copia in corso termina.
- Se un messaggio segnala che è impossibile verificare il piano, riprova più tardi. Non significa necessariamente che l’account debba passare a un piano superiore.

Consulta la [risoluzione dei problemi](/integrations/remote-import-troubleshoot) per sapere cosa controllare se un’importazione è rifiutata. Quando l’accesso è disponibile, segui [Avviare un’importazione dal cloud](/integrations/remote-import-start).

## Risultato previsto

La pagina di importazione indica se il proprietario può avviare un’altra copia e mostra il periodo di utilizzo applicabile. Se non puoi avviare l’importazione, dovrai prima risolvere il problema relativo al piano, al pagamento, alla quota o all’operazione in corso.

## Guide correlate

- [Importare da un altro cloud](/integrations/remote-import)
- [Cosa fare se l’importazione dal cloud non riesce](/integrations/remote-import-troubleshoot)
- [Eseguire rclone sul computer](/integrations/rclone)
