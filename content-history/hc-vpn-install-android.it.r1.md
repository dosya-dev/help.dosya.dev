---
{
  "articleId": "hc-vpn-install-android",
  "locale": "it",
  "revision": 1,
  "title": "Configura dosya VPN su Android",
  "summary": "Installa dosya VPN da Google Play su Android 8.0 o versioni successive, accedi, accetta la richiesta di connessione e connettiti alla tua prima città.",
  "category": "vpn",
  "articleSlug": "install-android",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/vpn-android/app/build.gradle.kts, apps/vpn-android/app/src/main/AndroidManifest.xml, apps/vpn-android/app/src/main/res/values/strings.xml e ai file Auth.kt, Home.kt, MainActivity.kt e MonitorService.kt in apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn. Per questa guida non è stato eseguito alcun test su dispositivo fisico.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-plans"
  ],
  "keywords": [
    "VPN per Android",
    "VPN su Google Play",
    "richiesta di connessione",
    "notifica VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "a52584b2991b3213c4397cadc1b3af1544d37f073ee49ec169903ba6d275c43a"
}
---
L’app per Android funziona su telefoni e tablet con Android 8.0 o versioni successive. Installala da Google Play, accedi e approva una richiesta di sistema.

## Prima di iniziare

- Tieni pronto il tuo account dosya, oppure creane uno nell’app con Google o GitHub.
- La VPN richiede un piano dosya a pagamento o un abbonamento VPN, che puoi acquistare nell’app.
- Su Android può essere attiva una sola app VPN alla volta. Disattiva prima qualsiasi altra VPN.

## Passaggi: installa e accedi

1. Apri Google Play, cerca **dosya VPN** e tocca **Install**. Puoi anche seguire il link a Google Play nella [pagina di dosya VPN](https://dosya.dev/vpn/).
2. Apri l’app e scorri l’introduzione, oppure tocca **Skip**.
3. Tocca **I already have an account**. Scegli **Continue with Google** o **Continue with GitHub**, che aprono il browser, oppure tocca **Sign in with email** e inserisci email e password.
4. Inserisci il codice a 6 cifre dell’app di autenticazione se l’app lo richiede.

Se l’account non include la VPN, l’app mostra **Get dosya VPN**. Scegli una durata e tocca **Subscribe** per pagare con Google Play, oppure passa a un piano dosya superiore dal browser e tocca **I've upgraded, check again**.

## Passaggi: approva la richiesta di connessione

1. L’app spiega il permesso in una schermata intitolata **One permission, then you're set**. Tocca **Continue**.
2. Android mostra una **Connection request** in cui si dice che dosya VPN vuole configurare una connessione VPN. Tocca **OK**. Android mostra lo stesso avviso per ogni app VPN.
3. Su Android 13 o versioni successive, l’app potrebbe chiedere anche di inviare notifiche. Consentilo se vuoi vedere lo stato della connessione nell’area delle notifiche. La VPN si connette qualunque cosa tu scelga.
4. Tocca **Connect**.

## Risultato previsto

La schermata principale riporta **You're protected**. Nella barra di stato compare l’icona di una chiave e una notifica intitolata **dosya VPN** riporta **Connected through** seguito dal codice della città, per esempio DE. Tocca la notifica per tornare all’app.

## Mentre sei connesso

La notifica resta visibile finché la VPN è attiva. Permette ad Android di mantenere la connessione quando l’app è chiusa. Se il server a cui sei connesso si riavvia, l’app ti sposta su quello nuovo e la notifica mostra **Reconnecting**.

La VPN non si avvia da sola dopo il riavvio del telefono. Perché sia Android ad avviarla, attiva **Always-on VPN** come descritto in [Blocca il traffico se la VPN si interrompe](/vpn/block-traffic-if-vpn-drops).

## Se hai toccato “Cancel”

Tocca di nuovo **Connect** e scegli **OK** nella richiesta. Se nel frattempo un’altra app VPN ha preso il controllo, Android mostra di nuovo la richiesta la prossima volta che ti connetti con dosya VPN.

## Guide correlate

- [Connettiti a dosya VPN e disconnettiti](/vpn/connect-and-disconnect)
- [Blocca il traffico se la VPN si interrompe](/vpn/block-traffic-if-vpn-drops)
- [Chi può usare dosya VPN e come ottenerla](/vpn/plans-and-subscriptions)
