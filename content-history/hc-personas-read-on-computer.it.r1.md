---
{
  "articleId": "hc-personas-read-on-computer",
  "locale": "it",
  "revision": 1,
  "title": "Leggere le foto per Personas su un computer",
  "summary": "Scegli tra app desktop e browser per la lettura di Personas, tienila attiva, metti in pausa un dispositivo e scopri come i tuoi dispositivi condividono le foto già lette.",
  "category": "files",
  "articleSlug": "personas-read-on-computer",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente il 2026-11-27 sul codice sorgente, nei file apps/web/src/pages/personas/index.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/lib/personas-device/engine-host.ts, apps/web/src/lib/personas-device/reader.ts, apps/web/src/lib/personas-device/reader-pool.ts, apps/desktop/src/renderer/pages/PersonasPage.tsx, apps/desktop/src/renderer/components/settings/PersonasSection.tsx, apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/renderer/lib/personas-device/engine-host.ts, packages/personas-engine/src/engine.ts, apps/web/src/i18n/messages/en.json e apps/mobile/src/i18n/messages/en.json. Non sono stati provati la velocità di lettura, il comportamento con la finestra dell’app desktop ridotta a icona o nascosta nell’area di notifica e la condivisione delle foto lette tra dispositivi reali.",
  "related": [
    "hc-personas",
    "hc-personas-read-on-phone",
    "hc-personas-not-reading",
    "hc-desktop-install"
  ],
  "keywords": [
    "Personas app desktop",
    "Personas nel browser",
    "Personas velocità di lettura",
    "mettere in pausa Personas",
    "Personas più dispositivi",
    "leggere le foto sul computer"
  ],
  "sourceRevision": 1,
  "sourceHash": "ee2bf81e97f95b2495ede9ded31aad540cbbe79e08c579553a076a115e61a696"
}
---
Personas può leggere le tue foto nell’app desktop di dosya o in un browser su app.dosya.dev. In entrambi i casi la lettura avviene sul computer che stai usando. Cambiano la velocità e il momento in cui la lettura si ferma.

## Scegli dove leggere

**App desktop.** È il modo più rapido per leggere. Se il processore ha core liberi, l’app elabora più foto in parallelo. La lettura continua finché l’app è aperta, anche con la finestra nascosta. Lo ricorda anche la prima schermata dell’app per telefono: **La lettura è più veloce nell’app desktop.**

**Browser.** La lettura procede solo mentre la scheda di dosya è visibile. Se passi a un’altra scheda o riduci a icona la finestra, si ferma e riprende quando torni. Nel browser di un telefono o di un tablet legge una foto alla volta per risparmiare memoria.

**App per telefono.** Anche il telefono può leggere le foto, persino in background. Consulta [Leggere le foto per Personas sul telefono](/files/personas-read-on-phone).

Non devi sceglierne uno solo. Le foto lette da uno dei tuoi dispositivi vengono registrate nel tuo indice cifrato delle persone, e gli altri dispositivi le saltano.

## Passaggi: leggi nell’app desktop

1. Installa l’app e accedi. Consulta [Installare l’app desktop e accedere](/desktop/install-and-sign-in).
2. Scegli lo spazio di lavoro, poi apri **Personas** nella barra laterale sotto File. Se non c’è, aggiorna l’app.
3. Scegli **Avvia la lettura su questo dispositivo**, poi configura o sblocca il Vault se richiesto.
4. Lascia l’app aperta. La scheda di avanzamento conta le foto lette su questo dispositivo.

## Passaggi: leggi in un browser

1. Apri app.dosya.dev in un browser recente e scegli lo spazio di lavoro.
2. Apri **Personas** nella barra laterale di File e scegli **Avvia la lettura su questo dispositivo**.
3. Tieni la scheda di dosya in primo piano durante la lettura. Al primo utilizzo il browser scarica circa 35 MB di file necessari per leggere i volti.

Se la scheda mostra **Questo browser non può leggere le foto. I tuoi altri dispositivi sì.**, a questo browser manca una funzione che serve al lettore dei volti. Aggiornalo o prova un altro browser, oppure leggi nell’app desktop.

## Metti in pausa un dispositivo

- Scegli **Pausa** nella scheda di avanzamento, poi **Riprendi** quando vuoi che continui.
- In alternativa, apri **Impostazioni di Personas** e disattiva o attiva **Leggi su questo dispositivo**.

La pausa vale solo per quel computer. Il telefono e gli altri computer continuano con le proprie impostazioni.

## Risultato atteso

Il conteggio nella scheda di avanzamento sale finché l’app desktop è aperta o la scheda del browser è visibile. Le foto più recenti vengono lette per prime. Una persona compare su ogni dispositivo a cui accedi quando il suo volto è stato trovato in almeno 3 foto.

## Guide correlate

- [Trovare le persone e assegnare loro un nome con Personas](/files/personas)
- [Leggere le foto per Personas sul telefono](/files/personas-read-on-phone)
- [Risolvere i problemi di lettura delle foto in Personas](/files/personas-not-reading)
- [Installare l’app desktop e accedere](/desktop/install-and-sign-in)
