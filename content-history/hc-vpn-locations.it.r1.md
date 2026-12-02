---
{
  "articleId": "hc-vpn-locations",
  "locale": "it",
  "revision": 1,
  "title": "Scegli o cambia la città della VPN",
  "summary": "Scegli una città di dosya VPN, cerca nell’elenco di 20 città, interpreta le etichette Ready e about 1–2 min e cambia città mentre sei connesso.",
  "category": "vpn",
  "articleSlug": "choose-location",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/api/migrations/0518_vpn.sql, apps/api/src/lib/vpn/locations.ts, apps/vpn-apple/App/Shared/LocationPickerView.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/ConnectionMachine.kt, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw e apps/vpn-linux/ui/pages.slint. Per questa guida non è stato eseguito alcun test su dispositivo.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-server-start",
    "hc-vpn-overview"
  ],
  "keywords": [
    "città VPN",
    "cambiare paese",
    "elenco città VPN",
    "elenco dei server",
    "etichetta Ready"
  ],
  "sourceRevision": 1,
  "sourceHash": "f2f41af833e094e14118f89b78515171e9199831e1eea281c1aeec281f2b348b"
}
---
dosya VPN ha 20 città in 19 paesi. L’app si connette all’ultima che hai usato. La prima volta è Francoforte, in Germania.

## Passaggi: scegli una città

1. Nella schermata principale, tocca o fai clic sul riquadro **Location**. Su Mac e Linux il riquadro ha un pulsante **Change**.
2. Scorri l’elenco oppure scrivi nella casella di ricerca. Puoi cercare per paese, città o codice paese di due lettere.
3. Scegli una riga.

L’elenco si chiude e l’app si connette subito a quella città. Se eri già connesso altrove, l’app si disconnette prima dalla vecchia città e poi si connette a quella nuova. Nel frattempo, per qualche secondo, il traffico passa dalla tua connessione normale, a meno che tu non abbia attivato [Blocca il traffico se la VPN si interrompe](/vpn/block-traffic-if-vpn-drops).

## Leggi le etichette

Ogni riga mostra una bandiera, il paese, la città e un’etichetta:

- **Ready** con un punto verde: un server è attivo. Ti connetti in pochi secondi.
- **about 1–2 min**: la città è inattiva. Scegliendola avvii un server, e serve più o meno quel tempo.

La tua ultima città compare in alto sotto **Recent**. Le altre sono raggruppate per regione.

## Città disponibili

| Regione | Città |
| --- | --- |
| Europa | Londra, Parigi, Francoforte, Amsterdam, Madrid, Stoccolma, Varsavia |
| Americhe | New Jersey, Los Angeles, Toronto, Città del Messico, San Paolo, Santiago |
| Asia-Pacifico | Mumbai, Tokyo, Seul, Singapore, Sydney |
| Medio Oriente e Africa | Tel Aviv, Johannesburg |

## Quale città scegliere?

- **Per la velocità,** scegli la città più vicina a te. L’app non sceglie automaticamente la città più veloce.
- **Per un servizio di un paese specifico,** scegli una città di quel paese. Non possiamo garantire che ogni servizio di streaming o bancario accetti connessioni VPN.
- **Per l’attesa più breve,** scegli una riga con l’etichetta **Ready**.

## Limiti all’avvio delle città

L’avvio di una città inattiva usa un nuovo server. Per equità verso tutti, un account può avviare solo una manciata di nuovi server all’ora. Se passi rapidamente da una città inattiva all’altra, l’app mostra **You've started a lot of locations recently. Please try again in a while.** Le città con l’etichetta **Ready** non rientrano in questo limite, quindi puoi comunque connetterti a quelle.

## Risultato previsto

Dopo aver scelto una città, la schermata principale mostra **Connected** e **Traffic leaves from** indica la nuova città. Su un sito che mostra il tuo indirizzo IP, il paese corrisponde alla tua scelta.

## Guide correlate

- [Connettiti a dosya VPN e disconnettiti](/vpn/connect-and-disconnect)
- [Perché una città impiega un minuto o due ad avviarsi](/vpn/first-connection-wait)
- [Come funziona dosya VPN](/vpn/how-it-works)
