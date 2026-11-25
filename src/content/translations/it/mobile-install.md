---
{
  "articleId": "hc-mobile-install",
  "locale": "it",
  "revision": 1,
  "title": "Installare l’app mobile di dosya",
  "summary": "Installa dosya su iOS 15.1+ o Android 7.0+ dallo store ufficiale o dall’APK Android supportato, poi verifica la versione prima di accedere sul dispositivo.",
  "category": "account",
  "articleSlug": "mobile-install",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Fonti verificate il 2026-10-14 usando src/pages/mobile.astro, src/lib/store-links.ts, apps/mobile/app.config.ts, apps/mobile/eas.json, apps/mobile/src/lib/appVersion.ts e i test dei link agli store. L’installazione non è stata ripetuta su un telefono fisico e non è stata effettuata alcuna richiesta agli store o ai download in produzione.",
  "related": [
    "hc-choose-app",
    "hc-mobile-signin",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "installare app mobile dosya",
    "app archiviazione cloud iPhone",
    "app copia di sicurezza file Android",
    "download APK dosya",
    "archiviazione cloud Google Play"
  ],
  "sourceRevision": 6,
  "sourceHash": "ab579627befd8b36fdbebcde601d29384a0df1cca390db7aef952ebd89008d65"
}
---
dosya mobile supporta **iOS 15.1 o versioni successive** e **Android 7.0 o versioni successive**. L’app per iPhone è distribuita tramite App Store. Su Android puoi installarla da Google Play, Huawei AppGallery o dall’APK diretto attuale collegato da dosya.

Usa i pulsanti su `https://dosya.dev/mobile/` invece di cercare per nome. Le destinazioni aggiornate identificano la scheda iPhone con l’ID App Store `6796702157`, il pacchetto dello store Android con `dev.dosya` e la versione diretta con il file più recente fornito dall’API di dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-install-workflow-map-2026-10-14.webp" alt="Schema di installazione: scelta della fonte mobile ufficiale, verifica della compatibilità e apertura di dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Parti dalla pagina mobile aggiornata, scegli il canale della piattaforma e verifica la versione installata nelle impostazioni. <a class="workflow-map-full" href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

### iPhone o iPad

1. Apri `https://dosya.dev/mobile/` e trova la scheda **iPhone**.
2. Verifica che il dispositivo usi iOS 15.1 o versioni successive, poi tocca **Scarica su App Store**.
3. Controlla che la destinazione usi l’ID App Store `6796702157` e mostri **Dosya: Cloud Backup & Storage**.
4. Installa l’app seguendo la normale procedura di conferma di Apple.
5. Apri dosya. La prima schermata dovrebbe offrire la schermata di benvenuto senza accesso o la procedura di autenticazione; la sola installazione non richiede l’accesso alla libreria foto.

### Android da uno store

1. Nella stessa pagina mobile usa **Scarica da Google Play** per il pacchetto `dev.dosya`. Sui telefoni Huawei senza Play puoi usare il pulsante AppGallery per la scheda `C119259287`.
2. Verifica che il dispositivo usi Android 7.0 o versioni successive, poi lascia che lo store scelto installi l’app.
3. Mantieni l’installazione Google Play o AppGallery nello stesso canale, così lo store fornirà i futuri aggiornamenti di dosya.

### Android dall’APK diretto

1. Scegli **Download .apk** nella pagina mobile di dosya. Se viene mostrato un valore SHA-256, confrontalo prima dell’installazione usando `shasum -a 256 <file>` su macOS o Linux, oppure `certutil -hashfile <file> SHA256` su Windows.
2. Apri l’APK dalla notifica del browser o da **File → Download**.
3. Quando Android chiede quale app può installare applicazioni sconosciute, consenti la fonte che ha aperto il file, per esempio Chrome o File, poi torna indietro.
4. Tocca **Installa** e, se proposto, consenti a Play Protect di controllare il pacchetto.
5. Apri dosya e controlla poi il valore **Versione** in **Impostazioni**. L’app lo legge dal file binario installato.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Pagina di download mobile di dosya con schede separate per iPhone e Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>La pagina mobile distingue il percorso App Store dalle opzioni per gli store Android e il download diretto. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L’app installata si apre come **dosya.dev**, mostra il numero della versione in **Impostazioni** e presenta la schermata di accesso mobile. Nessun file nel cloud, appartenenza all’account o contenuto dello spazio di lavoro cambia finché non accedi ed esegui un’azione.

## Regole dei canali Android

- Google Play firma la propria versione con una chiave diversa da quella dell’APK diretto. Android non permette di installare una versione sopra l’altra e può mostrare **App not installed** o `INSTALL_FAILED_UPDATE_INCOMPATIBLE`.
- Per passare dal canale Play a quello diretto o viceversa devi prima disinstallare la copia esistente. La rimozione elimina dal telefono token locali, file nella cache, operazioni in coda e configurazione della copia di sicurezza; i file già presenti nell’account dosya rimangono nel cloud.
- Un APK diretto non viene aggiornato da Google Play. L’app controlla ogni poche ore se esiste una versione diretta più recente e mostra una voce in **Impostazioni** quando disponibile.
- Revocare dopo la configurazione il permesso di installazione alla fonte dell’APK diretto non disinstalla dosya. Android lo richiederà di nuovo solo quando quella fonte dovrà installare un altro APK.
- Il progetto non supporta pacchetti diretti per iOS. Sui dispositivi Apple usa la scheda App Store.

## Risoluzione dei problemi

**Lo store indica che il dispositivo non è supportato.** Controlla la versione del sistema operativo: i requisiti pubblicati sono iOS 15.1+ e Android 7.0+.

**Android segnala “App not installed”.** Se stai mescolando una versione Play e una diretta, completa i caricamenti nel cloud, disinstalla l’app attuale e installa dal canale scelto. Dovrai accedere e configurare di nuovo la copia di sicurezza.

**L’APK scaricato non corrisponde al checksum.** Eliminalo e scarica una nuova copia dalla pagina mobile ufficiale. Non installare un file con un risultato SHA-256 diverso.

**Nelle impostazioni non compare la versione.** Riapri la versione di rilascio installata. L’app legge la versione del pacchetto in esecuzione, senza dedurla dalla configurazione.

## Guide correlate

- [Scegliere l’app dosya adatta](/account/choose-app)
- [Accedere a dosya da telefono](/account/mobile-sign-in)
- [Gestire i permessi del telefono](/account/mobile-permissions)
