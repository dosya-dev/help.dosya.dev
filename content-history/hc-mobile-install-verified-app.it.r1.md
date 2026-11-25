---
{
  "articleId": "hc-mobile-install-verified-app",
  "locale": "it",
  "revision": 1,
  "title": "Installare un’app mobile dosya verificata",
  "summary": "Installa dosya dalle fonti ufficiali per iOS, Google Play, AppGallery o tramite APK diretto, verifica l’identità del pacchetto ed evita conflitti di firma.",
  "category": "account",
  "articleSlug": "mobile-install-verified-app",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 usando src/pages/mobile.astro, src/lib/store-links.ts, apps/mobile/app.config.ts, apps/mobile/eas.json, apps/mobile/src/update/sideloadUpdate.ts e i test dei link agli store e degli aggiornamenti. Non sono stati aperti store, APK o endpoint di produzione.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "installare app mobile verificata",
    "configurazione mobile e dettagli sui permessi",
    "assistenza dosya",
    "archiviazione cloud sicura"
  ],
  "sourceRevision": 5,
  "sourceHash": "8bb56e3fcd1b45e4dc171aa60880edcaa25609d680ea498b9941622516e4fa4d"
}
---
Usa la pagina mobile ufficiale di dosya per evitare applicazioni con nomi simili o riconfezionate. Gli identificativi ufficiali restano fissi anche se cambiano le immagini nello store o i numeri di versione.

<figure class="help-screenshot"><a href="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp" alt="Percorso di installazione mobile verificata con identificativi degli store ufficiali dosya o APK Android verificabile tramite checksum." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Verifica l’identificativo della piattaforma prima di installare e mantieni un solo canale di firma Android. <a href="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri `https://dosya.dev/mobile/` dal dispositivo su cui installerai l’app.
2. Per iPhone o iPad scegli il pulsante App Store e verifica l’ID della scheda **6796702157**, il bundle ID iOS `dev.dosya.app` e il nome mostrato **Dosya: Cloud Backup & Storage**. La versione minima supportata è **iOS 15.1**.
3. Per Android, su Google Play verifica il pacchetto `dev.dosya`; se usi un dispositivo Huawei, puoi seguire il link ufficiale ad AppGallery per la scheda `C119259287`. Android è supportato dalla versione **7.0**.
4. Per la build Android diretta scegli **Download .apk** nella pagina dosya. Confronta il valore SHA-256 mostrato con `shasum -a 256 <file>` su macOS/Linux o `certutil -hashfile <file> SHA256` su Windows.
5. Apri il file scaricato, consenti a Chrome o Files di installare da quella fonte quando Android lo richiede, torna indietro e scegli **Install**. Play Protect può controllare il file.
6. Avvia dosya e apri **Impostazioni** dopo l’accesso. Il valore **Versione** nel piè di pagina proviene dal file binario installato.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Pagina mobile dosya con le opzioni di installazione ufficiali per iPhone e Android." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La pagina ufficiale distingue le build degli store dall’APK Android firmato direttamente. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Le build di Google Play e l’APK diretto hanno certificati di firma diversi. Android rifiuta di installare l’una sopra l’altra e può mostrare **App not installed** o `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. Per cambiare canale devi prima disinstallare l’app: questa operazione rimuove token locali, cache, operazioni in coda e configurazione della copia di sicurezza. I file nel cloud restano nell’account.

Le build APK dirette cercano nell’API dosya un `versionCode` Android più recente, con un limite di **8 secondi** per la richiesta. Un risultato certo viene conservato in cache per **sei ore**. Se è disponibile una versione più recente, Impostazioni mostra **È disponibile la versione X** e apre la pagina di download; l’app non scarica l’APK e non lo installa in silenzio. Le build degli store non effettuano questo controllo del canale diretto.

## Risultato previsto

L’app installata si identifica come dosya.dev, mostra la procedura di benvenuto e autenticazione prima dell’accesso e indica la versione in uso nelle impostazioni. La sola installazione non effettua l’accesso, non richiede accesso alle foto né modifica lo spazio di archiviazione cloud.

## Risoluzione dei problemi

**Il checksum è diverso.** Elimina l’APK e scaricalo di nuovo dalla pagina ufficiale. Non installare un file il cui SHA-256 non corrisponde.

**Uno store indica che il dispositivo non è supportato.** Controlla la versione minima: iOS 15.1+ o Android 7.0+. In questo repository non è disponibile un pacchetto diretto supportato per iPhone.

**Android non sostituisce l’app corrente.** Mantieni un solo canale di distribuzione. Completa i caricamenti, disinstalla la copia con firma diversa, poi installa l’app da Play o dalla pagina ufficiale e riconfigura il dispositivo.

## Guide correlate

- [Seguire la guida completa all’installazione mobile](/account/mobile-install)
- [Impostare i permessi dopo l’installazione verificata](/account/mobile-permissions)
