---
{
  "articleId": "hc-tv-app",
  "locale": "it",
  "revision": 1,
  "title": "Guardare foto e video sulla TV",
  "summary": "Installa dosya su una TV supportata, approva l’accesso da un altro dispositivo, sfoglia le foto, avvia una presentazione e risolvi problemi video.",
  "category": "integrations",
  "articleSlug": "tv-app",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Sorgenti esaminati localmente il 2026-11-08 rispetto a src/pages/tv-app.astro, src/pages/tv.astro, src/lib/store-links.ts, apps/tv/app.config.ts, apps/web/src/pages/tv.tsx, apps/web/src/pages/profile/sessions.tsx, apps/web/src/i18n/messages/en.json, apps/tv/src/i18n/messages/en.json, apps/tv/src/core/deviceAuth.ts, apps/tv/src/core/media.ts, apps/tv/src/core/resume.ts, apps/tv/src/ui/screens/SignInScreen.tsx, apps/tv/src/ui/screens/FolderScreen.tsx, apps/tv/src/ui/screens/PhotoScreen.tsx, apps/tv/src/ui/screens/SlideshowOptionsScreen.tsx, apps/tv/src/ui/screens/VideoGateScreen.tsx, apps/tv/src/ui/screens/PlayerScreen.tsx, apps/tv/src/ui/screens/WorkspacesScreen.tsx, apps/tv/src/ui/screens/SearchScreen.tsx, apps/tv/src/ui/screens/SettingsScreen.tsx, apps/api/src/lib/access/tv-scope.ts e apps/api/src/lib/access/tv-content.ts. Non sono stati eseguiti test di installazione, accesso o riproduzione, né un test completo. Disponibilità nello store per una TV specifica non verificata.",
  "related": [
    "hc-sessions",
    "hc-upload-files"
  ],
  "keywords": [
    "app TV dosya",
    "app Apple TV",
    "app Google TV",
    "app Android TV",
    "accesso TV",
    "presentazione foto",
    "riproduzione video"
  ],
  "sourceRevision": 1,
  "sourceHash": "ec2db1b384db9c9f0965bf9496ee318e6c11a13cc7d3197ba7a102ccd00db6a5"
}
---
L’app dosya per TV mostra foto e video già archiviati nel tuo account. Caricali prima dal telefono o dal computer. La TV ha accesso in sola visualizzazione e non può caricare, modificare o eliminare i file.

## Installa su una TV supportata

L’app supporta Apple TV HD e Apple TV 4K con tvOS 17 o successivo e dispositivi Google TV o Android TV. Questi includono TV e dispositivi di streaming compatibili come Chromecast con Google TV, Google TV Streamer e Nvidia Shield. Conta il sistema operativo: la sola marca non garantisce il supporto. Fire TV è indicata come prossimamente disponibile.

1. Su Apple TV apri App Store e cerca dosya. L’app TV usa la [stessa scheda App Store dell’app iPhone](https://apps.apple.com/app/id6796702157).
2. Su Google TV o Android TV apri Google Play e cerca dosya. Usa la [scheda dosya su Google Play](https://play.google.com/store/apps/details?id=dev.dosya).
3. Se lo store offre l’installazione per la tua TV, installa e apri l’app. Prepara telefono o computer per approvare l’accesso.

Se lo store non offre l’app per il dispositivo, verifica sistema operativo e compatibilità dello store. La scheda dell’app per telefono da sola non conferma la disponibilità sulla TV.

## Passaggi: approva l’accesso da un altro dispositivo

1. Apri dosya sulla TV. **Accedi a dosya** mostra un codice QR e un codice di otto caratteri.
2. Scansiona il codice QR con il telefono oppure apri [dosya.dev/tv](https://dosya.dev/tv) su telefono o computer. Se inserisci l’indirizzo manualmente, digita il codice in **Codice TV** e scegli **Continua**.
3. Accedi all’account dosya se richiesto. La pagina di approvazione mostra nuovamente il codice.
4. Confrontalo con quello sulla TV. Controlla i dettagli del dispositivo e, se utile, inserisci un nome riconoscibile in **Dai un nome a questa TV**.
5. Scegli **Consenti**. L’altro dispositivo mostra **Hai effettuato l’accesso sulla TV** e la TV completa automaticamente l’accesso. Puoi uscire dalla pagina di approvazione.

Se i codici non corrispondono, scegli **Annulla**. Se un codice è scaduto, già usato o annullato, scegli **Richiedi nuovo codice** sulla TV e ripeti con il nuovo codice. Per **Connessione persa. Nuovo tentativo…**, controlla la connessione Internet della TV.

## Sfoglia le foto e avvia una presentazione

Apri il menu laterale e scegli **Foto**, **Video**, **Cartelle** o **Preferiti**. Scegli il comando degli spazi in cima al menu per cambiare spazio di lavoro. I preferiti sono gli elementi contrassegnati sul telefono o computer.

1. Apri una foto e usa i comandi sinistro e destro del telecomando per scorrere la raccolta.
2. Premi giù per mostrare i dettagli e su per nasconderli.
3. Premi Riproduci/Pausa per aprire **Presentazione**. Scegli **Durata per foto** tra 3, 5, 10 o 20 secondi. Attiva **Ordine casuale** se vuoi. **Includi i video** appare quando la raccolta contiene video.
4. Scegli **Avvia presentazione**. Premi ancora Riproduci/Pausa per mettere in pausa o riprendere.

**Cerca** trova foto e video in base al contenuto quando Smart Search è disponibile e attiva per il tuo account. Se la TV indica che è disattivata, attivala in dosya dal telefono o computer.

Documenti e altri tipi di file non sono mostrati. File e cartelle bloccati con password, inclusi i loro contenuti, non sono disponibili sulla TV. Nemmeno i contenuti Vault sono disponibili. Sbloccare una cartella su un altro dispositivo non la sblocca sulla TV.

## Riproduci o riprendi un video

Scegli un video per riprodurlo. Se ha una posizione salvata non completata, scegli **Riprendi da** o **Ricomincia**. **Continua a guardare** nella schermata iniziale elenca anche i video non terminati. Un video visto per meno di 10 secondi o quasi fino alla fine può avviarsi senza richiesta di ripresa.

Usa **Riproduci**, **Pausa**, **Indietro di 10 secondi** e **Avanti di 10 secondi** nel lettore. L’app riproduce il file originale dai server dosya. La riproduzione dipende dal formato del file e dai codec supportati dalla TV.

| Piattaforma TV | Contenitori video che l’app tenta di riprodurre |
| --- | --- |
| Apple TV | MP4, M4V, MOV, 3GP |
| Google TV e Android TV | MP4, M4V, MOV, MKV, WebM, 3GP, TS, MTS, M2TS |

Un contenitore supportato non garantisce la riproduzione dei codec audio e video. Se appare **Questa TV non supporta il formato di questo video**, aprilo sul telefono o computer. Se non è più disponibile, controlla se è stato eliminato o se il tuo accesso è cambiato. Per errori di connessione controlla la rete e usa **Riprova** quando disponibile.

## Esci

Sulla TV apri **Impostazioni**, scegli **Esci** e conferma **Esci**. Questo cancella foto e dettagli dell’account salvati dalla TV; i tuoi file restano in dosya.

Nell’app web, **Profilo → Sessioni → Revoca tutte le altre sessioni** termina gli altri accessi, inclusa la TV. Disconnette anche altri dispositivi: usa **Esci** sulla TV se vuoi terminare solo quella sessione.

## Risultato previsto

Dopo l’approvazione, la TV apre il tuo account e mostra foto e video accessibili. Un video compatibile viene riprodotto con i comandi del telecomando; uscendo, l’account viene rimosso dalla TV.

## Guide correlate

- [Caricare file](/uploading/files-and-folders)
- [Controllare le sessioni attive](/account/sessions)
