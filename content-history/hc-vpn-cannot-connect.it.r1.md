---
{
  "articleId": "hc-vpn-cannot-connect",
  "locale": "it",
  "revision": 1,
  "title": "Cosa fare se dosya VPN non si connette",
  "summary": "Cosa controllare quando dosya VPN resta su Starting o mostra un errore: il piano, la città, i permessi di sistema e la rete.",
  "category": "vpn",
  "articleSlug": "cannot-connect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-apple/App/Shared/AppModel.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Copy.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Client/Display.cs, apps/vpn-linux/src/display.rs, apps/api/src/lib/vpn/entitlement.ts e apps/api/src/pages/api/vpn/devices/index.ts. Gli stati di errore sono stati letti dal codice sorgente e non riprodotti su un dispositivo.",
  "related": [
    "hc-vpn-server-start",
    "hc-vpn-no-internet",
    "hc-contact-support"
  ],
  "keywords": [
    "la VPN non si connette",
    "errore VPN",
    "bloccata su Starting",
    "messaggio couldn't turn on the VPN",
    "VPN non disponibile"
  ],
  "sourceRevision": 1,
  "sourceHash": "4309a384e35ca00921c12be39d914bae8979876b6aca966a05e1c248b3aaede8"
}
---
Parti dal messaggio mostrato dall’app. Ogni messaggio indica una causa diversa.

## L’app dice che la VPN non fa parte del tuo piano

| Messaggio | Cosa fare |
| --- | --- |
| **The VPN is included with dosya's paid plans.** | L’account ha il piano gratuito. Passa a un piano superiore oppure abbonati nell’app per iPhone, iPad, Mac o Android. Consulta [Chi può usare dosya VPN](/vpn/plans-and-subscriptions). |
| **Your last payment didn't go through.** | Aggiorna i dati di pagamento in **Fatturazione** nell’app web, poi scegli **I've upgraded, check again**. Su iPhone, iPad e Mac il pulsante si chiama **Check again**. |
| **You've used this month's fair-use allowance.** | La VPN torna disponibile il 1° del mese. Consulta [La tua quota dati mensile della VPN](/vpn/monthly-data-allowance). |
| **The VPN isn't available on your account yet.** | Controlla di aver effettuato l’accesso con l’account che ha il piano. Se è quello giusto, contatta l’assistenza. |
| **We can't check your plan right now.** | Un problema temporaneo da parte nostra. Riprova tra un minuto. |

Se hai appena pagato, aspetta qualche secondo e usa il pulsante per ricontrollare. Anche uscire e accedere di nuovo aggiorna il piano.

## Passaggi: se resta su Starting

Una città inattiva richiede circa 1–2 minuti. Aspetta tre minuti prima di pensare che qualcosa non vada.

1. Premi il pulsante per annullare, poi connettiti a una città con l’etichetta **Ready**. Se funziona, la prima città era solo lenta ad avviarsi.
2. Se vedi **We couldn't start** seguito da un paese, premi di nuovo **Connect**. L’app fa un nuovo tentativo.
3. Se compare **All of our VPN servers are busy right now**, aspetta qualche minuto o scegli una città **Ready**.

## Messaggio “We couldn't turn on the VPN on this device”

Il server funziona, ma il tuo dispositivo ha rifiutato di aprire il tunnel.

- **iPhone, iPad, Mac:** potresti aver rifiutato la configurazione VPN. Premi **Connect** e scegli **Allow**. Nella versione per Mac con download diretto, controlla anche che l’estensione dosya VPN sia consentita in **System Settings**, poi riavvia il Mac se il problema persiste. Consulta [Configura dosya VPN su Mac](/vpn/install-mac).
- **Android:** accetta la **Connection request**. Se un’altra app VPN ha **Always-on VPN** attivo, Android blocca la nostra finché non lo disattivi.
- **Windows:** se compare **The dosya VPN service isn't running**, riavvia il PC. Se il messaggio ritorna, reinstalla l’app.
- **Linux:** segui le indicazioni del messaggio. Lo snap richiede `sudo snap connect dosya-vpn:network-manager`, mentre gli altri pacchetti richiedono che NetworkManager sia in esecuzione.

## Messaggio “We couldn't reach dosya”

L’app non riesce in alcun modo a contattare il nostro servizio.

1. Controlla che internet funzioni senza la VPN aprendo un sito web.
2. Se usi un Wi-Fi con pagina di accesso, come in hotel o in aeroporto, completa prima l’accesso.
3. Disattiva altre app VPN, proxy o di filtraggio e riprova.

## La rete blocca le VPN

Alcune reti aziendali, scolastiche e pubbliche bloccano WireGuard, che usa la porta UDP 51820. L’app arriva a **Securing the connection** e poi non riesce a connettersi o si riconnette all’infinito. Per conferma, prova con la rete mobile o con un’altra rete. Non possiamo cambiare la porta, quindi su una rete di questo tipo la VPN non funziona.

## Il dispositivo è stato rimosso

**This device was removed from your dosya VPN devices** significa che la rimozione è avvenuta da un altro dispositivo o dall’app web. Premi **Connect** per aggiungerlo di nuovo. Se hai raggiunto il limite di 5 dispositivi, rimuovine prima un altro.

## Risultato previsto

La riga di stato passa a **Connected** e il titolo riporta **You're protected**.

## Se ancora non funziona

[Contatta l’assistenza](/troubleshooting/contact-support) e indica la tua piattaforma, la versione dell’app mostrata in fondo a **Settings**, la città che hai provato e il messaggio esatto. Non inviare file di profilo o chiavi.

## Guide correlate

- [Perché una città impiega un minuto o due ad avviarsi](/vpn/first-connection-wait)
- [Internet non funziona quando dosya VPN è connessa](/vpn/no-internet-while-connected)
- [Contattare l’assistenza con informazioni utili](/troubleshooting/contact-support)
