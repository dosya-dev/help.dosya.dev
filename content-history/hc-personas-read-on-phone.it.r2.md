---
{
  "articleId": "hc-personas-read-on-phone",
  "locale": "it",
  "revision": 2,
  "title": "Leggere le foto per Personas sul telefono",
  "summary": "Scegli quando l’app dosya legge le foto per Personas, lasciala lavorare in background su iPhone o Android e scopri a che punto è la lettura e cosa sta aspettando.",
  "category": "files",
  "articleSlug": "personas-read-on-phone",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente il 2026-11-27 sul codice sorgente, nei file apps/mobile/app/personas/index.tsx, apps/mobile/src/personas/PersonasSettings.tsx, apps/mobile/src/personas/ProgressCard.tsx, apps/mobile/src/personas/FirstRun.tsx, apps/mobile/src/personas/device/gate.ts, apps/mobile/src/personas/device/settings.ts, apps/mobile/src/personas/device/background.ts, apps/mobile/src/personas/device/background-strings.ts, apps/mobile/src/personas/device/models.ts, apps/mobile/src/personas/device/engine-host.ts, apps/mobile/modules/dosya-personas-background/index.ts, apps/mobile/src/files/menu/MenuSections.tsx e apps/mobile/src/i18n/messages/en.json. Non sono stati provati la lettura in background su un iPhone o un telefono Android reale, la lettura prolungata su iOS 26, la notifica Android, il consumo di batteria e la versione sugli store con queste impostazioni.",
  "related": [
    "hc-personas",
    "hc-personas-not-reading",
    "hc-personas-read-on-computer",
    "hc-mobile-vault-unlock"
  ],
  "keywords": [
    "Personas telefono",
    "Personas lettura in background",
    "Quando Personas legge",
    "leggere le foto durante la ricarica",
    "Personas batteria",
    "Personas dati mobili"
  ],
  "sourceRevision": 2,
  "sourceHash": "89394a052a80ddfddc57d36db499cb0e5bed4b7a0c7c310af8c9ca226fadce59"
}
---
Sul telefono è l’app dosya stessa a leggere le tue foto per Personas. Decidi tu quando può farlo: solo mentre l’app è sullo schermo, mentre il telefono è in carica oppure sempre. Il telefono controlla anche Wi-Fi, batteria e temperatura, così la lettura non consuma il tuo piano dati e non ti lascia con la batteria scarica.

Queste impostazioni valgono solo per questo telefono. Il computer e gli altri telefoni mantengono le proprie scelte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-read-on-phone-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" alt="Quattro riquadri mostrano come aprire Personas sul telefono, aprirne le impostazioni, scegliere quando legge e decidere se usare i dati mobili." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>Durante la ricarica</strong> è l’impostazione predefinita. Attiva <strong>Usa dati mobili</strong> per leggere anche senza Wi-Fi. <a class="workflow-map-full" href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Accedi all’app dosya e scegli lo spazio di lavoro di cui vuoi raggruppare le foto.
- Attiva Personas per te in quello spazio di lavoro. I primi passaggi sono in [Trovare le persone e assegnare loro un nome con Personas](/files/personas).
- Tieni a portata di mano la password del Vault o il codice di recupero. Personas li usa per proteggere le tue persone. Consulta [Sbloccare Vault su mobile](/files/mobile-vault-unlock).
- Apri Personas una volta con l’app in primo piano e una connessione attiva. Al primo utilizzo l’app scarica circa 40 MB di file necessari per leggere i volti, e lo fa solo mentre è aperta.

## Passaggi: apri Personas e le sue impostazioni

1. Nella scheda **File**, apri il menu laterale e tocca **Personas**.
2. Se vedi **Trova le persone nelle tue foto**, tocca **Avvia la lettura su questo dispositivo**. Se l’app lo chiede, configura o sblocca il Vault.
3. Tocca l’ingranaggio nell’angolo in alto. Per i lettori di schermo si chiama **Impostazioni di Personas**.

## Passaggi: scegli quando il telefono legge

1. In **Impostazioni di Personas**, trova **Quando Personas legge**.
2. Scegli quando il telefono può leggere le foto:
   - **Solo con dosya aperta**: la lettura avviene solo mentre l’app è sullo schermo. Il telefono deve comunque essere in carica.
   - **Durante la ricarica**: l’opzione predefinita. La lettura avviene con l’app aperta o in background, purché il telefono sia in carica.
   - **Sempre**: la lettura avviene anche a batteria. Si mette in attesa quando la batteria è sotto il 20% e il telefono non è collegato alla corrente, o quando è attivo il risparmio energetico.
3. Scegli se attivare **Usa dati mobili**. All’inizio è disattivato, quindi le foto vengono lette solo in Wi-Fi. Attivalo per leggere anche con la connessione mobile.

Qualunque opzione tu scelga, la lettura si mette in attesa se il telefono si scalda. Quella in background aspetta anche mentre dosya riproduce musica o audio.

## iPhone: lettura in background

Con **Durante la ricarica** o **Sempre**, è l’iPhone a decidere quando dosya può lavorare in background. In pratica succede soprattutto di notte mentre il telefono è in carica, quindi l’avanzamento può procedere a scatti.

- Se sotto le opzioni compare **Background App Refresh is off for dosya**, tocca **Apri Impostazioni** e attiva Aggiornamento app in background per dosya.
- Su iOS 26 o versioni successive con **Sempre**, la scheda di avanzamento nella schermata di Personas propone **Continua a leggere in background**. Toccalo prima di uscire dall’app. L’iPhone mostra poi **Lettura foto per Personas** con un conteggio mentre la lettura prosegue.
- Non rimuovere dosya dal selettore delle app scorrendo verso l’alto: l’iPhone potrebbe non concederle più tempo in background.

## Android: lettura in background

- La prima volta che scegli **Durante la ricarica** o **Sempre**, dosya chiede una sola volta il permesso di inviare notifiche. Consentilo. Android richiede una notifica visibile perché l’app possa continuare a leggere dietro le quinte.
- Durante la lettura, una notifica mostra **Lettura foto per Personas** con un conteggio. Il suo pulsante **Pausa** mette in pausa Personas su questo telefono.
- Se vedi **Tocca per continuare a leggere le foto per Personas**, toccalo. L’app si apre e riprende.
- Se sotto le opzioni compare **Notifications are off for dosya** o l’avviso sulla batteria, tocca **Apri Impostazioni** e consenti a dosya di funzionare in background. Ogni produttore di telefoni chiama questi controlli in modo diverso.

Le stesse restrizioni della batteria possono fermare anche la copia di sicurezza: le trovi spiegate in [Controllare le restrizioni della batteria che sospendono la copia](/files/mobile-backup-battery-restrictions).

## Controlla l’avanzamento

- La scheda in cima alla schermata di Personas mostra **Read … of … photos on this device**, una barra di avanzamento e **Pausa** o **Riprendi**.
- Sotto la barra, **Continua a leggere in background durante la ricarica** o **Continua a leggere in background** conferma che la lettura in background è configurata.
- Se il conteggio si ferma, la scheda indica cosa sta aspettando, per esempio **In attesa del Wi-Fi** o **In attesa di un caricabatterie**.
- In **Impostazioni di Personas**, la riga **Last background read** indica quando il telefono ha letto in background l’ultima volta e quante foto ha elaborato.
- La scheda scompare quando tutte le foto sono state lette.

Le foto più recenti vengono lette per prime. Una persona compare quando il suo volto è stato trovato in almeno 3 foto.

## Risultato atteso

Il telefono legge le foto nelle condizioni che hai scelto, il conteggio nella scheda di Personas sale col tempo e nuove persone compaiono nella griglia. Le foto lette da questo telefono vengono aggiunte al tuo indice cifrato delle persone, così gli altri dispositivi vedono le stesse persone.

## Guide correlate

- [Trovare le persone e assegnare loro un nome con Personas](/files/personas)
- [Risolvere i problemi di lettura delle foto in Personas](/files/personas-not-reading)
- [Leggere le foto per Personas su un computer](/files/personas-read-on-computer)
- [Sbloccare Vault su mobile](/files/mobile-vault-unlock)
- [Controllare le restrizioni della batteria che sospendono la copia](/files/mobile-backup-battery-restrictions)
