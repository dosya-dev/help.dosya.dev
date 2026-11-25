---
{
  "articleId": "hc-request-change-destination",
  "locale": "it",
  "revision": 1,
  "title": "Cambia la cartella di destinazione di una richiesta di file",
  "summary": "Indirizza i futuri caricamenti della richiesta verso un’altra cartella dello spazio di lavoro senza spostare i file esistenti. Controlla ambito, blocchi, permessi e visibilità.",
  "category": "sharing",
  "articleSlug": "request-change-destination",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/components/file-request-edit-dialog.tsx; apps/api/src/pages/api/file-requests/[id].ts; apps/api/src/lib/access/manage-own.ts; apps/api/src/pages/api/upload-request/[token]/upload.ts; e apps/api/src/pages/api/upload-request/[token]/multipart/init.ts. Il comportamento in produzione non è stato verificato.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "cambiare destinazione richiesta di file",
    "gestione richieste di file del proprietario",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 5,
  "sourceHash": "96f287920da01bc4a058d8041deaae71e1124cba57b80d4f2ff712535d10c470"
}
---
Cambiare **Destinazione dei caricamenti** indirizza alla nuova cartella i file accettati dopo il salvataggio. dosya non sposta gli invii già archiviati: una richiesta può quindi avere file precedenti nella vecchia cartella e file più recenti in quella nuova.

<figure class="help-screenshot"><a href="/screenshots/request-change-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/request-change-destination-help-workflow-2026-10-14.webp" alt="Mappa del cambio di destinazione con modulo di modifica, selezione della cartella, salvataggio e verifica di un caricamento futuro." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Cambia la destinazione dei futuri invii e verificala con un caricamento innocuo, lasciando i file precedenti nella posizione originale. <a href="/screenshots/request-change-destination-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Disponibilità e permessi

Il selettore di destinazione è disponibile nell’app web. Su desktop e mobile puoi modificare titolo e messaggio, ma le schermate della richiesta non offrono il comando per cambiare destinazione.

Chi modifica deve poter gestire la richiesta e avere il permesso **Carica i file**. **View all shares** consente di gestire tutte le richieste; **View own shares** solo quelle create dal membro connesso. Proprietari e amministratori hanno normalmente accesso a tutte le condivisioni, i membri gestiscono normalmente le proprie richieste e i lettori non le gestiscono. Nell’endpoint di aggiornamento della destinazione non compare un controllo separato sul piano a pagamento.

Un membro vincolato a una cartella può scegliere solo una cartella attiva e visibile nel sottoalbero consentito. Se sceglie la radice dello spazio di lavoro, viene usata la cartella a cui è vincolato, senza uscire dal limite assegnato.

## Passaggi

1. Nell’app web apri **Richieste di file** e individua la richiesta corretta per titolo, stato e data di creazione.
2. Scegli **Modifica**, poi apri **Destinazione dei caricamenti**.
3. Scegli la nuova cartella. Usa **Radice dello spazio di lavoro** solo se i futuri invii devono arrivare alla radice; per un membro vincolato viene usata la cartella assegnata.
4. Verifica che la cartella sia attiva, visibile al tuo ruolo e non completamente bloccata. Non eliminarla o bloccarla mentre la richiesta resta aperta.
5. Scegli **Salva modifiche**. Se il salvataggio riesce, vedrai **Richiesta aggiornata** seguito da **Le modifiche sono state salvate.**
6. Invia un piccolo file di prova non sensibile tramite il link esistente. Verifica che sia nella nuova cartella prima di chiedere ai destinatari di continuare.
7. Controlla separatamente la vecchia cartella per gli invii precedenti. Spostali manualmente solo se le tue regole di conservazione e accesso lo consentono.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Panoramica delle richieste per individuare quella attiva prima di cambiare la destinazione dei caricamenti accettati successivamente." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Individua con attenzione la riga della richiesta prima di modificarla: lo stesso link pubblico continua a funzionare dopo il cambio di cartella di ricezione. <a href="/screenshots/file-request-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Comportamento della cartella dopo il salvataggio

URL pubblico della richiesta, URL dei destinatari, titolo, messaggio, password, scadenza, regola sulle estensioni, limite di dimensione e numero massimo di file non cambiano. dosya non invia email ai destinatari per la modifica della destinazione. Chi carica vede normalmente lo spazio di lavoro e le istruzioni della richiesta, non il percorso interno della cartella del proprietario.

Se **Crea una cartella separata per ogni persona che carica file** era attivo per la richiesta, le nuove cartelle per chi carica vengono create nella nuova destinazione. La modifica non le unisce a quelle già create nella posizione precedente.

I caricamenti già completati restano collegati ai file esistenti nello spazio di lavoro. La vista del proprietario può quindi elencare file in posizioni diverse. Per riportare i file futuri nella vecchia cartella, selezionala di nuovo come destinazione. Questo non annulla i caricamenti già completati.

## Risultato previsto

La richiesta mantiene l’indirizzo pubblico esistente e accetta il prossimo file valido nella nuova cartella. Gli invii precedenti restano al loro posto e i destinatari non ricevono notifiche automatiche sul cambio di destinazione.

## Risoluzione dei problemi

**Il selettore non compare.** Apri dosya in un browser web. Nelle app desktop e mobile è disponibile **Modifica titolo e messaggio**, ma non la selezione della cartella.

**Il salvataggio restituisce “You don't have upload permission in this workspace.”** Chiedi a un amministratore dello spazio di concedere **Carica i file** o a un responsabile idoneo di apportare la modifica. Il solo permesso di gestione delle condivisioni non basta per cambiare destinazione.

**dosya segnala “Folder not found in workspace.”** La cartella scelta potrebbe essere stata rimossa, appartenere a un altro spazio di lavoro, essere nascosta al tuo ruolo o trovarsi fuori dal sottoalbero consentito. Scegli una cartella visibile nell’ambito consentito.

**L’API restituisce `folder_locked`.** Un blocco completo della cartella impedisce nuovi contenuti. Sblocca la cartella o indirizza la richiesta verso una destinazione sbloccata prima che un altro destinatario carichi.

**Un nuovo caricamento resta nella vecchia posizione.** Riapri **Modifica richiesta** per verificare la destinazione salvata, poi controlla che il caricamento sia terminato dopo la modifica. I file accettati prima del salvataggio restano nella vecchia cartella.

## Guide correlate

- [Crea una richiesta di file](/sharing/file-request)
- [Gestisci una richiesta di file](/sharing/manage-file-request)
