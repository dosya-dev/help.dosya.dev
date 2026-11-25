---
{
  "articleId": "hc-remote-import-troubleshoot",
  "locale": "it",
  "revision": 1,
  "title": "Cosa fare se l’importazione dal cloud non riesce",
  "summary": "Risolvi i problemi relativi a piano, pagamento, quota, connessione e indirizzo, controlla le credenziali Koofr e verifica i file copiati prima dell’errore.",
  "category": "integrations",
  "articleSlug": "remote-import-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente esaminato localmente il 2026-11-08 rispetto a apps/api/src/pages/api/rclone/jobs/index.ts, apps/api/src/lib/rclone-import/entitlement.ts, apps/api/src/lib/rclone-import/options.ts, apps/api/src/lib/rclone-import/backends.generated.ts, apps/web/src/components/rclone-import/import-jobs-table.tsx e apps/rclone-worker/src/runner.ts. Controllati nel codice comandi, etichette e limitazioni applicabili. Non sono stati provati account cloud reali, importazioni effettive o dispositivi fisici.",
  "related": [
    "hc-remote-import-plans",
    "hc-remote-import-monitor",
    "hc-rclone-copy"
  ],
  "keywords": [
    "importazione dal cloud non riuscita",
    "password per app Koofr",
    "indirizzo importazione rifiutato"
  ],
  "sourceRevision": 1,
  "sourceHash": "9a4a3acd67b099e30a9b3d5fac0a316ee90337fbe7b52c1077897ea9ed698698"
}
---
Parti dal messaggio accanto alla verifica della connessione o da **Dettagli** dell’operazione in **Importazioni**. Questi controlli riguardano **Importa da un altro cloud**, dove i server di dosya copiano i file. Se hai eseguito un comando sul computer, usa la [guida a rclone locale](/integrations/rclone).

## Se l’importazione non si avvia

| Messaggio o stato | Cosa fare |
| --- | --- |
| Richiesto piano superiore | Chiedi al proprietario dello spazio di lavoro di destinazione di verificare il piano. L’importazione remota richiede un piano a pagamento, con accesso limitato durante la prova. |
| Pagamento da verificare | Usa **Aggiorna pagamento** o chiedi al proprietario di correggere il pagamento nella fatturazione. In caso di mancato pagamento, la sola indicazione di un piano a pagamento non consente nuove importazioni. |
| Quota esaurita | Controlla **Questo mese** o **Quota di prova**. Le quote ordinarie si rinnovano all’inizio del mese di calendario successivo, in UTC; il limite di prova copre l’intero periodo di prova. |
| Troppe importazioni in corso | Attendi che un’importazione termini oppure annullane una che non ti serve più. Anche le importazioni negli altri spazi di lavoro dello stesso proprietario possono occupare gli stessi posti. |
| Impossibile verificare il piano | Riprova più tardi. Non creare ripetutamente operazioni mentre la verifica del piano non è disponibile. |
| Non ancora disponibile per il tuo account | La funzione non è attualmente disponibile per questo account. Una password diversa non risolve il problema. |
| Nessun permesso per aggiungere file o usare S3 | Chiedi a un amministratore dello spazio di lavoro di controllare il tuo ruolo e la cartella di destinazione. |
| Cartella non trovata | Scegli di nuovo la destinazione nello spazio di lavoro corrente. Potrebbe essere stata spostata, eliminata o scelta in un altro spazio di lavoro. |

Consulta [piani e quote](/integrations/remote-import-plans) prima di modificare un abbonamento.

## Indirizzo rifiutato

L’importazione remota rifiuta host e indirizzi di dosya, localhost e indirizzi di rete privati. Controlla di aver inserito l’endpoint pubblico del servizio di origine, non un indirizzo WebDAV o S3 di dosya. Un indirizzo NAS privato non è raggiungibile con questa procedura. Non usare un indirizzo IP alternativo per aggirare il rifiuto.

## Controlla la connessione e l’origine

1. Verifica il servizio selezionato e l’account di origine. I gestori di password possono inserire i dati dell’account sbagliato.
2. Controlla **Cartella da importare**, incluso il nome del contenitore quando il servizio lo richiede. Se una cartella non viene trovata, prova il percorso della cartella superiore.
3. Per un servizio contrassegnato da **Token**, segui l’[autorizzazione con token](/integrations/remote-import-tokens) e incolla di nuovo il token completo.
4. Per **Koofr**, genera una password per app per rclone dalle [impostazioni delle password di Koofr](https://app.koofr.net/app/admin/preferences/password). Inserisci questa password in **Password**, invece della normale password dell’account Koofr.
5. Scegli di nuovo **Verifica connessione**. Se hai effettuato troppi tentativi di verifica, attendi prima di riprovare.

## Errori durante la copia dei file

Apri la destinazione e controlla quali file sono arrivati. Un’importazione non riuscita o annullata può lasciare nella destinazione i file già copiati. Anche **Completata con errori** indica un risultato incompleto. Leggi **Dettagli**, risolvi il problema segnalato e, quando sei pronto, avvia un’altra importazione della cartella di origine interessata.

Conserva i file di origine finché non hai controllato la destinazione. Se contatti l’assistenza, indica il servizio, lo stato e il testo dell’errore, rimuovendo token, password e nomi di file privati. Consulta [monitoraggio e annullamento](/integrations/remote-import-monitor) per i comandi della tabella.

## Risultato previsto

Dopo aver risolto la causa segnalata, **Verifica connessione** va a buon fine e puoi avviare un’importazione consentita. Controlla la destinazione e i dettagli dei file non riusciti prima di considerare completa una copia che era rimasta parziale.

## Guide correlate

- [Verificare piani e quote per l’importazione dal cloud](/integrations/remote-import-plans)
- [Monitorare o annullare un’importazione dal cloud](/integrations/remote-import-monitor)
- [Eseguire rclone sul computer](/integrations/rclone)
