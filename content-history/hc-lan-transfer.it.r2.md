---
{
  "articleId": "hc-lan-transfer",
  "locale": "it",
  "revision": 2,
  "title": "Inviare file tra dispositivi sulla stessa rete",
  "summary": "Associa due browser con un codice della stanza per inviare file sulla stessa rete, salvare quelli ricevuti e risolvere problemi di connessione o stanze non trovate.",
  "category": "sharing",
  "articleSlug": "lan-transfer",
  "status": "published",
  "lastReviewed": "2026-12-04",
  "verification": "Codice esaminato localmente il 2026-11-08 rispetto a src/pages/lan-transfer.astro, apps/api/src/lib/lan-transfer.ts, apps/api/src/pages/api/lan-transfer/create.ts, apps/api/src/pages/api/lan-transfer/join.ts. Non è stato eseguito alcun test di trasferimento su dispositivi fisici o tra browser su due dispositivi. Restano da verificare l’associazione alla stanza, il trasferimento sulla rete locale e il download da parte del destinatario.",
  "related": [
    "hc-share-file-bundle",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "trasferimento LAN",
    "trasferimento file sulla stessa rete",
    "codice della stanza",
    "inviare file a un dispositivo vicino"
  ],
  "sourceRevision": 1,
  "sourceHash": "135237ed447f822ce30a56de261df3bab64a9d7d0bdf1567eaf42e0ab004ba03"
}
---
Usa [LAN File Transfer](https://dosya.dev/lan-transfer/) in un browser su ciascun dispositivo per inviare file locali sulla stessa rete. Non serve un account dosya. Associa i browser con un codice della stanza; non c’è un elenco di dispositivi vicini da cui scegliere.

Il contenuto dei file viaggia direttamente tra i dispositivi. I server di dosya gestiscono la stanza e la configurazione della connessione: mantieni quindi attivo l’accesso a Internet durante la connessione. Il browser salva il file ricevuto senza aggiungerlo allo spazio di lavoro dosya.

## Passaggi: inviare e ricevere un file

1. Collega entrambi i dispositivi alla stessa rete e apri [LAN File Transfer](https://dosya.dev/lan-transfer/) in entrambi i browser.
2. Sul dispositivo che invia, seleziona **Send Files**.
3. Condividi il codice della stanza visualizzato con la persona che riceve i file. Se utile, usa **Copia codice**.
4. Sul dispositivo che riceve, seleziona **Receive Files**, inserisci il codice sotto **Enter Room Code** e seleziona **Collega**.
5. Attendi che appaia **Collegato** su entrambi i dispositivi.
6. Sul dispositivo che invia, seleziona **Drop files here or click to select** e scegli i file. Su computer puoi anche trascinarli in quell’area.
7. Lascia aperte entrambe le pagine durante il trasferimento. Quando un file ricevuto mostra **Fatto**, controlla la richiesta di download o salvataggio nel browser che riceve e apri il file scaricato.
8. Al termine seleziona **Scollega**.

Chi invia sceglie i file dal selettore del dispositivo. Se un file si trova solo nel tuo spazio di lavoro cloud, scaricalo sul dispositivo prima di iniziare.

## Se l’altro dispositivo non si connette

**Non appare alcun dispositivo vicino.** Questo strumento usa un codice della stanza condiviso invece del rilevamento automatico. Crea una stanza con **Send Files**, poi usa **Receive Files** sul secondo dispositivo.

**Room not found. Check the code and try again.** Copia di nuovo il codice completo. Una stanza non utilizzata scade dopo circa dieci minuti; se necessario, creane una nuova. Il codice può contenere lettere e numeri.

**Someone has already joined this room. Ask the sender for a new code.** Una stanza accetta un solo destinatario. Crea un’altra stanza per un destinatario diverso.

**La stanza resta in attesa o la connessione non riesce.** Controlla che entrambi i dispositivi siano sulla stessa rete, non uno su Wi-Fi e l’altro sulla rete dati mobile. Una rete ospiti o gestita può bloccare le connessioni dirette tra dispositivi. Prova una rete che le consenta oppure usa un link di condivisione. Questa pagina non offre un’impostazione per aggiungere un relay quando la rete blocca la connessione.

**Il trasferimento si è interrotto o il download non compare.** Lascia aperte entrambe le pagine, controlla i download del browser che riceve e riprova dopo esserti riconnesso. Per assemblare un file grande ricevuto, il browser deve avere memoria sufficiente. Se non riesce a completare l’operazione, prova un file più piccolo o usa un link di condivisione cloud.

## Risultato previsto

Il destinatario vede **Fatto** e può aprire il file salvato dal browser. Il trasferimento LAN non carica il file nello spazio di lavoro cloud.

## Guide correlate

- [Condividere un gruppo di file](/sharing/share-file-bundle)
- [Sincronizzare una cartella desktop](/desktop/sync-folder)
