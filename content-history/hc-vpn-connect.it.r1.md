---
{
  "articleId": "hc-vpn-connect",
  "locale": "it",
  "revision": 1,
  "title": "Connettiti a dosya VPN e disconnettiti",
  "summary": "Attiva e disattiva dosya VPN, interpreta gli stati Connected, Starting e Reconnecting e controlla che il tuo traffico passi dalla VPN.",
  "category": "vpn",
  "articleSlug": "connect-and-disconnect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/vpn-apple/App/Shared/HomeView.swift, apps/vpn-apple/App/Shared/Components.swift, apps/vpn-apple/Tunnel/PacketTunnelProvider.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Home.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw e apps/vpn-linux/src/display.rs. Per questa guida non è stato eseguito alcun test su dispositivo.",
  "related": [
    "hc-vpn-locations",
    "hc-vpn-server-start",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "connettere VPN",
    "disconnettere VPN",
    "stato You're protected",
    "stato Reconnecting",
    "verificare che la VPN funzioni"
  ],
  "sourceRevision": 1,
  "sourceHash": "0233890b0f5f6d706e713be16e3b8af1fd543c8d8b82002cc5925b2c36f6e287"
}
---
La schermata principale è organizzata allo stesso modo su ogni piattaforma: un pulsante grande e, sopra, una riga di stato. Questa guida spiega cosa significa ogni stato.

## Passaggi: connettiti

1. Apri dosya VPN.
2. Guarda il riquadro **Location**. Mostra il paese e la città a cui ti connetterai. Toccalo o fai clic per sceglierne un’altra.
3. Premi **Connect**.

Se la città è già attiva, la connessione avviene in pochi secondi. Se è inattiva, l’app avvia prima un server e mostra l’avanzamento.

## Cosa significa ogni stato

| Riga di stato | Titolo | Cosa succede |
| --- | --- | --- |
| **Not connected** | **Your connection is open** (la tua connessione è aperta) | Il traffico esce attraverso il tuo fornitore di accesso a internet, come sempre. |
| **Starting** | **Starting your server** (avvio del tuo server) | Nella tua città viene avviato un server. Il pulsante mostra un timer. Premilo di nuovo per annullare. |
| **Connected** | **You're protected** (sei protetto) | Tutto il traffico del dispositivo passa attraverso il tunnel. Il timer indica da quanto tempo sei connesso. |
| **Reconnecting** | **Moving you to a new server** (passaggio a un nuovo server) | Il server della tua città è stato riavviato. L’app ti sposta su quello nuovo, di solito in meno di un minuto, senza che tu debba fare nulla. |

## Passaggi: disconnettiti

Premi di nuovo il pulsante grande. Mentre sei connesso riporta **Disconnect**. Su Windows e Linux puoi anche fare clic con il tasto destro sull’icona nell’area di notifica e scegliere **Disconnect**.

Se vuoi, chiudi pure l’app mentre sei connesso. Il tunnel resta attivo finché non ti disconnetti, non esci dall’account o non disattivi la VPN nelle impostazioni di sistema.

## Risultato previsto

Dopo la connessione, la riga di stato riporta **Connected** con un timer e il titolo dice **You're protected**. Dopo la disconnessione torna a **Not connected**.

## Cosa mostra il riquadro della connessione

- **Websites see:** (i siti vedono) l’indirizzo pubblico del server dosya. È quello che i siti registrano al posto del tuo indirizzo.
- **Traffic leaves from:** (il traffico esce da) la città e il paese di quel server.
- **This month:** (questo mese) i dati che hai usato rispetto alla tua quota mensile. Consulta [La tua quota dati mensile della VPN](/vpn/monthly-data-allowance).

## Controlla che funzioni

1. Prima di connetterti, cerca sul web “qual è il mio IP” e annota l’indirizzo.
2. Connettiti, ricarica la pagina e confronta.

Il nuovo indirizzo dovrebbe corrispondere a **Websites see** nell’app. Alcuni siti mostrano invece un indirizzo IPv6, diverso dall’indirizzo IPv4 indicato nell’app ma comunque appartenente al server dosya.

## Quando la VPN si disattiva da sola

- Il tuo dispositivo è stato rimosso dall’account da un altro dispositivo o dall’app web.
- Il tuo piano o il tuo abbonamento VPN è terminato.
- È stata attivata un’altra app VPN, oppure la VPN è stata disattivata nelle impostazioni di sistema. L’app rispetta questa scelta e non si riconnette da sola.
- L’app non è riuscita a raggiungere un server funzionante dopo circa una dozzina di tentativi nell’arco di diversi minuti.

In ogni caso la schermata principale torna a **Not connected**, di solito con un breve messaggio che spiega il motivo.

## Guide correlate

- [Scegli o cambia la città della VPN](/vpn/choose-location)
- [Perché una città impiega un minuto o due ad avviarsi](/vpn/first-connection-wait)
- [Cosa fare se dosya VPN non si connette](/vpn/cannot-connect)
