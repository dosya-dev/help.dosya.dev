---
{
  "articleId": "hc-mobile-offline-files",
  "locale": "it",
  "revision": 2,
  "title": "Tenere file e cartelle offline sul telefono",
  "summary": "Salva file e cartelle per l’uso offline nell’app mobile, controlla lo stato del download, gestisci lo spazio del telefono e rimuovi le copie in sicurezza.",
  "category": "files",
  "articleSlug": "mobile-offline-files",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice esaminato localmente il 2026-11-08 rispetto a apps/mobile/app/offline.tsx, apps/mobile/src/offline/ui/offlineActions.tsx, apps/mobile/src/offline/ui/OfflineSettingsSection.tsx, apps/mobile/src/offline/ui/pinStatus.ts, apps/mobile/src/offline/pins.ts, apps/mobile/src/auth/purge.ts, apps/mobile/src/i18n/messages/en.json. Non è stato eseguito alcun test su dispositivi fisici. Restano da verificare su dispositivi fisici download e apertura offline, limiti di spazio e rimozione.",
  "related": [
    "hc-mobile-save-device",
    "hc-storage-usage"
  ],
  "keywords": [
    "file offline mobile",
    "rendi disponibile offline",
    "limite di spazio offline",
    "rimuovere copie offline"
  ],
  "sourceRevision": 1,
  "sourceHash": "9da17c49e116b4961322abe2db94a742afa3517b7ce14df5c922155f96a6e1cb"
}
---
Usa **Rendi disponibile offline** per conservare un file o una cartella in dosya su questo telefono. Collegati a Internet e lascia terminare il download prima di averne bisogno offline. Le copie salvate su un telefono non rendono i file disponibili offline su un altro dispositivo.

## Passaggi: salvare e aprire una copia

1. Apri **File**, scegli lo spazio di lavoro e trova il file o la cartella.
2. Apri il relativo menu e scegli **Rendi disponibile offline**. Per una cartella che richiede oltre 1 GB di download aggiuntivi, controlla numero di file e dimensione e conferma **Scarica**.
3. Apri **Impostazioni**. In **File offline**, tocca **Spazio usato dai file offline** per aprire **Offline**.
4. Controlla lo stato dell’elemento. **In attesa di download** o **Scaricamento** indica che non è ancora pronto. L’indicatore **Disponibile offline** identifica una copia salvata.
5. Apri il file da **Offline**. Per una cartella salvata, apri la cartella e poi il file. Questa schermata apre la copia conservata sul telefono.

Usa **Sincronizza** mentre sei connesso per cercare aggiornamenti. Una copia salvata può essere meno recente del file nel cloud se l’aggiornamento è in attesa del Wi-Fi, non c’è spazio libero o è stato raggiunto il limite di spazio. Alcuni tipi di file possono mostrare **Anteprima non disponibile offline** anche se il file originale è salvato.

L’azione di salvataggio non è disponibile per elementi Vault e file o cartelle con restrizioni di blocco. I file soggetti a restrizioni dentro una cartella salvata non vengono scaricati per l’uso offline.

## Gestire spazio e download sul telefono

In **Impostazioni → File offline**:

- **Spazio usato dai file offline** mostra lo spazio occupato da queste copie sul telefono.
- **Scarica i file offline con i dati mobili** consente download senza Wi-Fi. È disattivato per impostazione predefinita. La ricerca delle modifiche può comunque avvenire su qualsiasi connessione.
- **Limite di spazio** offre **Disattivato**, **5 GB**, **10 GB**, **25 GB** o **50 GB**. **Disattivato** indica che non c’è un limite facoltativo. I download si fermano se supererebbero il limite scelto.

Se vedi **In attesa del Wi-Fi**, collegati al Wi-Fi o attiva i download su rete mobile. Anche una VPN può far considerare la connessione non disponibile per i download solo Wi-Fi. **Spazio insufficiente sul telefono** richiede di liberare spazio sul dispositivo. **Oltre il limite di spazio offline** richiede di rimuovere elementi salvati o aumentare il limite. Poi prova **Sincronizza**.

## Rimuovere le copie offline

Apri **Offline** e tocca **Rimuovi** accanto a un elemento oppure scegli **Rimuovi dal telefono** nel relativo menu. Questo rimuove la selezione offline senza eliminare il file cloud. Una copia può restare se serve ancora a un’altra cartella o file salvato.

Per cancellare tutte le copie offline, apri **Impostazioni → File offline → Rimuovi tutti i file offline**, tocca **Rimuovi** e conferma **Rimuovi**. La conferma spiega che i file restano su dosya. Queste azioni funzionano senza connessione Internet.

**Svuota cache** non rimuove i file offline. Uscendo dall’account si cancellano le copie e le impostazioni offline dell’account da questo telefono. Se viene rimosso l’accesso a un file cloud, dosya può rimuoverne la copia salvata solo dopo che il telefono si riconnette e verifica l’accesso.

## Risultato previsto

L’elemento mostra **Disponibile offline** e si apre da **Offline** senza rete quando la sua anteprima supporta l’uso offline. Rimuoverne la selezione offline lascia intatto il file cloud.

## Guide correlate

- [Salvare un file sul dispositivo](/files/mobile-save-device)
- [Comprendere i limiti di spazio](/uploading/storage-usage)
