---
{
  "articleId": "hc-personas-not-reading",
  "locale": "it",
  "revision": 2,
  "title": "Risolvere i problemi di lettura delle foto in Personas",
  "summary": "Fai ripartire la lettura di Personas quando il conteggio si blocca, il browser non riesce a leggere, il Vault è bloccato o mancano persone o foto che ti aspetti.",
  "category": "files",
  "articleSlug": "personas-not-reading",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente il 2026-11-27 sul codice sorgente, nei file apps/web/src/pages/personas/index.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/lib/personas-device/engine-host.ts, apps/web/src/lib/personas-device/reader.ts, apps/web/src/lib/personas-device/ports.ts, apps/mobile/src/personas/ProgressCard.tsx, apps/mobile/src/personas/progress.ts, apps/mobile/src/personas/PersonasSettings.tsx, apps/mobile/src/personas/device/gate.ts, apps/desktop/src/renderer/lib/personas-device/engine-host.ts, packages/personas-engine/src/engine.ts, packages/personas-engine/src/group.ts e nei cataloghi en.json del web e dell’app mobile. Non sono stati riprodotti dispositivi bloccati, Vault bloccati, cartelle escluse né la sincronizzazione tra dispositivi.",
  "related": [
    "hc-personas",
    "hc-personas-read-on-phone",
    "hc-personas-read-on-computer",
    "hc-vault-overview"
  ],
  "keywords": [
    "Personas non funziona",
    "Personas bloccato",
    "Questo browser non può leggere le foto",
    "Personas in pausa",
    "foto mancanti in Personas",
    "Personas nuovo dispositivo"
  ],
  "sourceRevision": 2,
  "sourceHash": "b808e4b3dd5dd6cab8adf5c2f5f589c0b1b439a067814f0f2257dde16fb39f2e"
}
---
Personas legge le foto sui tuoi dispositivi, quindi quando sembra non succedere nulla la causa è quasi sempre sul dispositivo che stai usando. Parti dalla scheda di avanzamento in cima alla pagina di Personas. Mostra il conteggio di questo dispositivo e, su un telefono, cosa sta aspettando la lettura.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" alt="Quattro riquadri mostrano come riprendere una scheda in pausa, portare in primo piano la scheda del browser, leggere perché il telefono è in attesa e controllare il Vault e le cartelle escluse." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Di solito la lettura si blocca per una scheda in pausa, una scheda del browser nascosta o un telefono in attesa di un caricabatterie o del Wi-Fi. <a class="workflow-map-full" href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## La scheda dice che questo browser o dispositivo non può leggere le foto

Il messaggio è **Questo browser non può leggere le foto. I tuoi altri dispositivi sì.** in un browser, oppure **Questo dispositivo non può leggere le foto. I tuoi altri dispositivi sì.** nelle app.

1. Se sei in un browser, aggiornalo all’ultima versione o provane un altro. I browser meno recenti, e quelli con alcune funzioni disattivate, non supportano il riconoscimento dei volti.
2. In alternativa, leggi su un altro dispositivo. L’app desktop è la scelta più veloce. Consulta [Leggere le foto per Personas su un computer](/files/personas-read-on-computer).

Qui puoi comunque vedere le persone trovate dagli altri dispositivi e dare loro un nome.

## Passaggi: fai ripartire un conteggio bloccato

Controlla questi punti nell’ordine:

1. **In pausa.** Se la scheda mostra **Riprendi**, sceglilo. Apri anche **Impostazioni di Personas** e controlla che **Leggi su questo dispositivo** sia attivo.
2. **Scheda del browser nascosta.** Un browser legge solo mentre la scheda di dosya è visibile. Porta la scheda in primo piano e lasciala lì, oppure passa all’app desktop, che continua a leggere finché è aperta.
3. **Telefono in attesa.** Su un telefono, la scheda indica il motivo sotto la barra di avanzamento. Usa la tabella qui sotto.
4. **Conteggio in corso.** **Ricerca delle foto** indica che il dispositivo sta elencando le foto dello spazio di lavoro. Con le librerie grandi serve un po’ di tempo prima che compaia il conteggio.

| Messaggio sul telefono | Cosa fare |
| --- | --- |
| **In attesa del Wi-Fi** | Connettiti a una rete Wi-Fi, oppure attiva **Usa dati mobili** in **Impostazioni di Personas**. |
| **In attesa di un caricabatterie** | Collega il telefono alla corrente, oppure scegli **Sempre** in **Quando Personas legge**. Vale anche con **Solo con dosya aperta**. |
| **In attesa: batteria sotto il 20%** | Ricarica il telefono. **Sempre** non legge a batteria sotto il 20%. |
| **In attesa: Risparmio Energia attivo** | Disattiva il risparmio energetico, oppure collega il telefono alla corrente e passa a **Durante la ricarica**. |
| **In attesa che il telefono si raffreddi** | Lascia raffreddare il telefono. La lettura riprende da sola. |

Se il telefono legge con l’app aperta ma mai in background, segui le sezioni per iPhone e Android in [Leggere le foto per Personas sul telefono](/files/personas-read-on-phone).

## Personas chiede la password del Vault

Personas protegge le tue persone con la chiave del Vault. Se vedi **Sblocca con la password del Vault per aprire le tue persone su questo dispositivo.** (o **in questo browser.**), sblocca il Vault con la password o il codice di recupero. Finché non lo fai, su quel dispositivo non viene letto né mostrato nulla. [Conoscere dosya Vault](/files/vault-overview) spiega la password e il codice di recupero.

Se vedi **Personas usa la password del Vault per proteggere le tue persone. Configura il Vault per continuare.**, il tuo account non ha ancora un Vault. Configuralo da quella schermata.

## Un nuovo dispositivo non mostra ancora nessuno

1. Apri **Personas** sul nuovo dispositivo e sblocca il Vault quando richiesto.
2. Attendi un momento. Nomi, gruppi e correzioni arrivano dal tuo indice cifrato delle persone, quindi le persone trovate sugli altri dispositivi compaiono senza che le foto vengano rilette.
3. Se hai appena attivato Personas e nessun dispositivo ha ancora letto nulla, avvia la lettura su questo dispositivo o su un altro.

## Mancano persone o foto che ti aspetti

- **Meno di 3 foto.** Una persona compare solo dopo che il suo volto è stato trovato in almeno 3 foto. Fino ad allora, la pagina può mostrare **Ancora nessuna persona**.
- **Non ancora lette.** Le foto più recenti vengono lette per prime, quindi quelle più vecchie arrivano dopo. Controlla la scheda di avanzamento.
- **Escluse di proposito.** Video, file del Vault, foto e cartelle nascoste o bloccate e il cestino non vengono mai letti.
- **Cartella esclusa.** Apri **Impostazioni di Personas** e guarda in **Cartelle escluse**. Rimuovi una cartella dall’elenco perché le sue foto vengano lette.
- **Spostate o nascoste in seguito.** Una foto che finisce nel cestino, in una cartella esclusa o in una cartella nascosta o bloccata viene tolta da tutte le persone in cui compariva.
- **Gruppo sbagliato.** Usa **Non è questa persona** o **Unisci**, come descritto in [Trovare le persone e assegnare loro un nome con Personas](/files/personas).

## Risultato atteso

La scheda di avanzamento riprende a contare su almeno un dispositivo, oppure indica esattamente cosa sta aspettando. Le persone che ti aspetti compaiono quando sono state lette abbastanza delle loro foto.

## Guide correlate

- [Trovare le persone e assegnare loro un nome con Personas](/files/personas)
- [Leggere le foto per Personas sul telefono](/files/personas-read-on-phone)
- [Leggere le foto per Personas su un computer](/files/personas-read-on-computer)
- [Conoscere dosya Vault](/files/vault-overview)
