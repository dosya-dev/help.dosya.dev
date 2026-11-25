---
{
  "articleId": "hc-mobile-casting",
  "locale": "it",
  "revision": 1,
  "title": "Inviare file dal telefono con Chromecast o AirPlay",
  "summary": "Invia foto, video o audio supportati alla TV dall’app mobile, usa i comandi Chromecast e risolvi i problemi se mancano la TV o l’opzione AirPlay.",
  "category": "files",
  "articleSlug": "mobile-casting",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice esaminato localmente il 2026-11-08 rispetto a apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/cast/CastSheet.tsx, apps/mobile/src/cast/castSupport.ts, apps/mobile/src/cast/castController.ts, apps/mobile/modules/dosya-media-extras/index.ts, apps/mobile/src/i18n/messages/en.json. Non è stato eseguito alcun test su dispositivi fisici. Restano da verificare su dispositivi fisici il rilevamento Chromecast, la riproduzione e i comandi TV e AirPlay.",
  "related": [
    "hc-mobile-offline-files",
    "hc-mobile-save-device"
  ],
  "keywords": [
    "invio Chromecast",
    "riproduzione AirPlay",
    "Invia alla TV",
    "Comandi TV",
    "Nessuna TV trovata"
  ],
  "sourceRevision": 1,
  "sourceHash": "0b69600f02f80652a65eca5e838b7c5016b20979c1dbf0c0accd7ad3f7b2f985"
}
---
Apri un file supportato nell’app mobile per inviarlo a un dispositivo Chromecast. Su iPhone, lo stesso menu offre **AirPlay** per video e audio supportati. Mantieni il telefono online e collegalo alla stessa rete Wi-Fi del dispositivo ricevente.

## Passaggi: inviare a Chromecast

1. Accendi la TV o il dispositivo Chromecast.
2. In dosya apri la foto, il video o il file audio.
3. Apri il menu **Altro** del visualizzatore del file e scegli **Invia alla TV**.
4. In **Invia a**, scegli il nome del dispositivo. Se il telefono lo richiede, consenti l’accesso alla rete locale.
5. Attendi la connessione e controlla che il file scelto appaia o venga riprodotto sulla TV.

Chromecast recupera direttamente il file dal cloud. Salvare una copia sul telefono non permette a Chromecast di riprodurla senza una connessione Internet.

Le estensioni supportate includono video MP4, M4V, MOV, WebM e MKV; audio MP3, M4A, AAC, WAV, FLAC, OGG, OGA e Opus; immagini JPG, JPEG, PNG, GIF, WebP e BMP. Un’estensione elencata non garantisce che ogni TV possa decodificare il contenuto multimediale al suo interno.

## Controllare o interrompere la riproduzione Chromecast

Riapri **Altro** e scegli **Invio a** seguito dal nome del dispositivo. Scegli **Comandi TV** per aprire i comandi di riproduzione, scorrimento e volume. Scegli **Interrompi invio** per interrompere la riproduzione sulla TV, poi riproduci il file sul telefono se necessario.

Quando sei connesso, aprire un altro file supportato nel visualizzatore lo invia alla TV. Controlla cosa apri se altre persone guardano lo schermo.

## Usare AirPlay su iPhone

1. Apri il file video o audio supportato. Per l’audio, avvia prima la riproduzione sul telefono.
2. Scegli **Altro → Invia alla TV → AirPlay**.
3. Scegli il dispositivo ricevente nel selettore AirPlay di sistema.
4. Usa i comandi AirPlay di sistema per cambiare l’uscita o riportare la riproduzione sul telefono.

AirPlay è disponibile per audio e video riproducibili dal lettore standard dell’iPhone. Qui le foto non hanno un’azione AirPlay. Se dosya non riesce ad aprire il selettore, un messaggio ti invita ad aprire AirPlay dal **Centro di Controllo**.

## Se manca la TV o l’azione

**Nessuna TV trovata.** Verifica che la TV sia accesa e che entrambi i dispositivi usino la stessa rete Wi-Fi. Su iPhone, verifica nelle impostazioni il permesso di dosya per la rete locale. Chiudi e riapri **Invia alla TV** per cercare di nuovo.

**Invia alla TV non è disponibile.** Controlla che il telefono sia online e che il tipo di file sia supportato. I file in sola visualizzazione non possono essere inviati alla TV. Sblocca un file protetto da password prima di riprovare. Chromecast richiede anche una versione supportata dell’app e, su Android, Google Play services. AirPlay è disponibile solo su iPhone per audio o video supportati.

**Impossibile connettersi alla TV.** Verifica che sia accesa e riprova a sceglierla. **Impossibile inviare il file alla TV** indica che non è stato possibile caricarlo; riprova e controlla se il ricevitore supporta il formato multimediale.

## Risultato previsto

Il file scelto appare sul dispositivo ricevente selezionato. La riproduzione Chromecast risponde ai comandi TV e Interrompi invio la termina.

## Guide correlate

- [Conservare file e cartelle offline sul telefono](/files/mobile-offline-files)
- [Salvare un file sul dispositivo](/files/mobile-save-device)
