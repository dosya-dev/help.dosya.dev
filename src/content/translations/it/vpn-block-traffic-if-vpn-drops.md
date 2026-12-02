---
{
  "articleId": "hc-vpn-kill-switch",
  "locale": "it",
  "revision": 1,
  "title": "Blocca il traffico se la VPN si interrompe",
  "summary": "Impedisci alle app di usare la rete non protetta mentre dosya VPN si riconnette, con il kill switch su iPhone, iPad, Mac e Windows o con Always-on VPN (VPN sempre attiva) su Android.",
  "category": "vpn",
  "articleSlug": "block-traffic-if-vpn-drops",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-apple/App/Shared/TunnelController.swift, apps/vpn-apple/App/Shared/AppModel.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Service/DpapiVault.cs e apps/vpn-linux/ui/pages.slint. Per questa guida l’impostazione non è stata provata su un dispositivo.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-no-internet",
    "hc-vpn-install-android"
  ],
  "keywords": [
    "kill switch VPN",
    "VPN sempre attiva su Android",
    "bloccare le connessioni senza VPN",
    "la VPN si interrompe",
    "protezione dalle fughe di dati"
  ],
  "sourceRevision": 1,
  "sourceHash": "597cf83f762235c60f32dcd42498226457cb1ae3575427c9d26f38fa55c19a4c"
}
---
Se la connessione VPN si interrompe per un momento, per esempio mentre un server si riavvia, di norma le app tornano a usare la tua connessione normale. L’impostazione **Block traffic if the VPN drops** lo impedisce: nulla esce dal dispositivo finché la VPN non torna attiva. Questa funzione viene spesso chiamata kill switch. Per impostazione predefinita è disattivata.

## Passaggi: iPhone, iPad e Mac

1. Apri dosya VPN e vai in **Settings**.
2. In **Connection**, attiva **Block traffic if the VPN drops**.
3. Disconnettiti e connettiti di nuovo. L’impostazione vale dalla connessione successiva.

Mentre la VPN si riconnette, le app non possono accedere a internet. Tornano a funzionare quando la connessione viene ripristinata.

## Passaggi: Windows

1. Apri dosya VPN e vai in **Settings**.
2. In **Connection**, attiva **Block traffic if the VPN drops**.

Mentre la VPN è attiva, nulla esce dal PC se non attraverso dosya VPN, anche mentre un server si riavvia. Disattivando la VPN il blocco viene rimosso, quindi dopo la disconnessione non resti mai senza rete.

## Passaggi: Android

Android offre già questa protezione, quindi la riga nell’app apre le impostazioni di sistema invece di funzionare da interruttore.

1. In dosya VPN, apri **Settings** e tocca **Block traffic if the VPN drops**. Si aprono le impostazioni VPN di Android.
2. Tocca l’icona a forma di ingranaggio accanto a **dosya VPN**.
3. Attiva **Always-on VPN**, poi **Block connections without VPN**.

Con entrambe attive, Android avvia la VPN dopo un riavvio e blocca tutto il traffico ogni volta che la VPN non è connessa. I nomi esatti di questi interruttori variano leggermente da un produttore all’altro.

Tieni presente che così il traffico viene bloccato anche quando ti disconnetti di proposito. Per usare internet senza la VPN, disattiva di nuovo **Block connections without VPN**.

## Su Linux

L’app per Linux non ha questa impostazione. Se ti serve su Linux, la soluzione abituale è una regola del firewall che consenta il traffico solo attraverso l’interfaccia della VPN, ma è qualcosa che l’app non gestisce.

## Risultato previsto

Con l’impostazione attiva, una pagina in caricamento quando la VPN si interrompe resta semplicemente in pausa. Riprende quando la riga di stato torna a **Connected** e, nel frattempo, non viene mai caricata tramite la tua connessione normale.

## Cosa non copre l’impostazione

- **Cambio di città.** L’app si disconnette dalla vecchia città prima di connettersi a quella nuova. Su iPhone, iPad e Mac il blocco vale solo mentre una connessione è attiva o in fase di riconnessione, quindi può esserci un breve intervallo senza protezione.
- **Prima della prima connessione.** Tranne che con Always-on VPN (VPN sempre attiva) di Android, il traffico non è bloccato finché non premi **Connect**.
- **Dispositivi locali.** Con il blocco attivo, alcuni dispositivi della tua rete, come stampanti o dispositivi di trasmissione, potrebbero non essere raggiungibili mentre sei connesso.

## Se internet smette di funzionare

Con questa impostazione attiva, una VPN che non riesce a riconnettersi ti lascia volutamente senza rete. Su iPhone, iPad, Mac e Windows apri l’app e premi **Disconnect** oppure disattiva l’impostazione. Su Android la disconnessione non rimuove il blocco: disattiva **Block connections without VPN** nelle impostazioni VPN di sistema. [Internet non funziona quando dosya VPN è connessa](/vpn/no-internet-while-connected) propone altri controlli.

## Guide correlate

- [Connettiti a dosya VPN e disconnettiti](/vpn/connect-and-disconnect)
- [Internet non funziona quando dosya VPN è connessa](/vpn/no-internet-while-connected)
- [Configura dosya VPN su Android](/vpn/install-android)
