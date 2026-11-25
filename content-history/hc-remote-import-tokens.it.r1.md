---
{
  "articleId": "hc-remote-import-tokens",
  "locale": "it",
  "revision": 1,
  "title": "Autorizza un servizio cloud per l’importazione remota",
  "summary": "Genera il token richiesto da pCloud, Box e altre origini basate su token, incollalo nel modulo di importazione e verifica la connessione prima di copiare i file.",
  "category": "integrations",
  "articleSlug": "remote-import-tokens",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente esaminato localmente il 2026-11-08 rispetto a apps/api/src/lib/rclone-import/allowlist.ts, apps/api/src/lib/rclone-import/backends.generated.ts, apps/web/src/components/rclone-import/rclone-form.tsx e apps/web/src/components/rclone-import/form-model.ts. Controllati nel codice comandi, etichette e limitazioni applicabili. Non sono stati provati account cloud reali, importazioni effettive o dispositivi fisici.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-services",
    "hc-rclone-copy"
  ],
  "keywords": [
    "token rclone authorize",
    "autorizzazione pCloud Box",
    "token importazione cloud"
  ],
  "sourceRevision": 1,
  "sourceHash": "da3e520a4989d4b53831999914af4eb3436b5ba2156dc764a79efa5a90f71847"
}
---
Per alcune origini devi eseguire **rclone authorize** una volta sul tuo computer per accedere e ottenere un token. La copia successiva avviene comunque sui server di dosya. Non devi lasciare rclone in esecuzione durante l’importazione.

Questa procedura di autorizzazione è diversa dai [trasferimenti eseguiti con rclone sul tuo computer](/integrations/rclone), nei quali è il computer a effettuare la copia.

## Servizi che richiedono un token

Il modulo di importazione mostra il comando esatto per il servizio selezionato.

| Servizio | Comando |
| --- | --- |
| pCloud | `rclone authorize "pcloud"` |
| Box | `rclone authorize "box"` |
| Citrix ShareFile | `rclone authorize "sharefile"` |
| Yandex Disk | `rclone authorize "yandex"` |
| Zoho WorkDrive | `rclone authorize "zoho"` |
| put.io | `rclone authorize "putio"` |
| premiumize.me | `rclone authorize "premiumizeme"` |
| HiDrive | `rclone authorize "hidrive"` |
| Huawei Drive | `rclone authorize "huaweidrive"` |

## Ottieni e usa il token

1. Apri **Importa da un altro cloud** e seleziona il servizio contrassegnato da **Token**.
2. Se non è già installato, installa rclone sul computer usando il link nella [guida alla configurazione di rclone](/integrations/rclone).
3. Usa **Copia** accanto al comando di autorizzazione. Esegui il comando in un terminale sul computer.
4. Segui le richieste di accesso e autorizzazione del servizio di origine. Assicurati di accedere all’account che contiene i file da importare.
5. Copia il token JSON completo prodotto da rclone e incollalo nel campo **Token** del modulo. Non incollare le istruzioni visualizzate nel terminale insieme al token e non incollare solo il valore del token di accesso.
6. Compila gli altri campi di connessione richiesti e seleziona **Verifica connessione**. Verifica che l’elenco dei file appartenga all’account previsto.
7. Prosegui con [Avviare un’importazione dal cloud](/integrations/remote-import-start).

Mantieni privato il token. Non includerlo negli screenshot o nei messaggi all’assistenza. Se il servizio rifiuta il token, ripeti l’autorizzazione e sostituiscilo nel campo prima di verificare la connessione. Il token non sostituisce gli altri campi richiesti dal servizio, come il nome host o la regione.

## Risultato previsto

La verifica della connessione elenca i file dell’account autorizzato. Puoi quindi scegliere una destinazione e avviare la copia sul server senza lasciare rclone in esecuzione sul computer.

## Guide correlate

- [Avviare un’importazione dal cloud](/integrations/remote-import-start)
- [Scegliere un servizio supportato per l’importazione dal cloud](/integrations/remote-import-services)
- [Eseguire rclone sul computer](/integrations/rclone)
