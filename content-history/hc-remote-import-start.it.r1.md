---
{
  "articleId": "hc-remote-import-start",
  "locale": "it",
  "revision": 1,
  "title": "Avvia un’importazione dal cloud",
  "summary": "Verifica la connessione all’origine, scegli la cartella da copiare e quella di destinazione nello spazio di lavoro, poi avvia l’importazione: continuerà anche dopo che esci.",
  "category": "integrations",
  "articleSlug": "remote-import-start",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente esaminato localmente il 2026-11-08 rispetto a apps/web/src/components/rclone-import/remote-import-wizard.tsx, apps/web/src/components/rclone-import/rclone-form.tsx, apps/web/src/i18n/messages/en.json, apps/api/src/pages/api/rclone/jobs/index.ts e apps/rclone-worker/src/args.ts. Controllati nel codice comandi, etichette e limitazioni applicabili. Non sono stati provati account cloud reali, importazioni effettive o dispositivi fisici.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-monitor",
    "hc-rclone-copy"
  ],
  "keywords": [
    "avvia importazione remota",
    "cartella di destinazione cloud",
    "verifica connessione cloud"
  ],
  "sourceRevision": 1,
  "sourceHash": "52b5fab64fbdfed80b7ba3449832e3a046ef4b203e6eb03eda2584bc5c939ef4"
}
---
Questa procedura guidata copia i file sui server di dosya. Non esegue un trasferimento sul computer come nella [guida a rclone locale](/integrations/rclone). Per un servizio contrassegnato da **Token**, completa prima l’[autorizzazione con token](/integrations/remote-import-tokens).

## Connetti l’origine

1. Passa allo spazio di lavoro in cui vuoi ricevere i file.
2. Apri **Integrazioni → Importa da un altro cloud**. In **Nuova importazione**, cerca il servizio di origine o usa un filtro per categoria.
3. Scegli il servizio e compila i campi di connessione mostrati. Compila i campi contrassegnati da un asterisco. Per uno storage compatibile con S3, scegli prima **Provider** per visualizzare i campi corretti.
4. In **Cartella da importare**, inserisci, se necessario, un percorso di origine, per esempio un contenitore e una cartella. Lascia il campo vuoto per partire dalla radice dell’origine, se il servizio lo consente.
5. Scegli **Verifica connessione**. Attendi che compaiano l’elenco e il messaggio **La connessione funziona.** Se la verifica non riesce, correggi le credenziali o il percorso prima di continuare.
6. Apri una cartella nell’elenco per importarne il contenuto. Usa **Livello superiore** per tornare indietro. Controlla il percorso sopra l’elenco prima di proseguire.

## Scegli la destinazione e avvia

1. Accanto a **Importa in**, scegli il pulsante della cartella. Il valore predefinito è **radice dello spazio di lavoro**. Scegli la cartella desiderata in questo spazio di lavoro. Un membro con accesso limitato a una cartella deve restare nell’area consentita.
2. Controlla di nuovo il percorso di origine e la destinazione. Inizia con una cartella di destinazione separata se vuoi controllare il risultato prima di unirlo ai file esistenti.
3. Scegli **Avvia importazione**. Il pulsante diventa disponibile dopo che la connessione è stata verificata e se il piano consente un’altra importazione.
4. Attendi che compaiano **Importazione avviata** e la nuova riga in **Importazioni**. Ora la pagina può essere chiusa. Se esci prima di questa conferma, l’avvio della copia non è confermato.

La copia importa il contenuto della cartella di origine selezionata, comprese le sottocartelle. I file già copiati compaiono nella destinazione man mano che l’importazione procede. Aprire una cartella di origine per esaminarla cambia anche la cartella da importare: dopo aver navigato, controlla il percorso mostrato.

Segui [Monitorare o annullare un’importazione](/integrations/remote-import-monitor) per verificare se è completa o se sono arrivati solo alcuni file. Consulta [Cosa fare se l’importazione dal cloud non riesce](/integrations/remote-import-troubleshoot) se l’avvio viene rifiutato o alcuni file non vengono importati.

## Risultato previsto

Compare **Importazione avviata** e l’operazione è elencata in **Importazioni** con l’origine e la destinazione scelte. I file già copiati iniziano a comparire nella destinazione durante la copia.

## Guide correlate

- [Importare da un altro cloud](/integrations/remote-import)
- [Monitorare o annullare un’importazione dal cloud](/integrations/remote-import-monitor)
- [Eseguire rclone sul computer](/integrations/rclone)
