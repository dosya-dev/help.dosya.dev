---
{
  "articleId": "hc-vpn-server-start",
  "locale": "it",
  "revision": 1,
  "title": "Perché una città impiega un minuto o due ad avviarsi",
  "summary": "Scopri perché una città inattiva di dosya VPN impiega circa 1–2 minuti ad avviarsi, quando i server si spengono di nuovo e come evitare l’attesa.",
  "category": "vpn",
  "articleSlug": "first-connection-wait",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/lib/vpn/sweep.ts, apps/api/src/lib/vpn/usage.ts, apps/api/src/pages/api/vpn/locations/[code]/start.ts, apps/vpn-node/README.md, apps/web/src/pages/vpn.tsx e apps/vpn-android/app/src/main/res/values/strings.xml. I tempi di avvio provengono dalle nostre misurazioni del 2026-11-24 e del 2026-11-25; per questa guida non è stato eseguito alcun nuovo test sui tempi.",
  "related": [
    "hc-vpn-locations",
    "hc-vpn-connect",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "messaggio Starting your server",
    "VPN lenta a connettersi",
    "circa 1 o 2 minuti",
    "server su richiesta",
    "server occupati"
  ],
  "sourceRevision": 1,
  "sourceHash": "5e357ef0fb8ca57b5b8330668b0c3e85de7ce6fd484df4da3bd5c387342559e2"
}
---
Quando ti connetti a una città che nessuno sta usando, dosya VPN crea lì un nuovo server per te. Servono circa 1–2 minuti. Una volta attivo il server, tu e chiunque altro scelga quella città vi connettete in pochi secondi.

## Cosa vedi durante l’avvio

Il pulsante mostra un timer e l’app elenca tre passaggi:

1. Il paese che hai scelto.
2. **Starting your server in** seguito dalla città. È il passaggio lungo.
3. **Securing the connection**, che richiede un secondo o due.

Puoi lasciare l’app aperta o metterla in secondo piano. Per smettere di aspettare, premi di nuovo il pulsante per annullare. Annullare non costa nulla.

Nei nostri test, un nuovo server era pronto in un tempo compreso all’incirca tra 70 e 90 secondi. Se dopo 10 minuti un server non si è ancora avviato, rinunciamo e l’app mostra **We couldn't start** con il nome del paese. Premendo di nuovo **Connect** parte un nuovo tentativo.

## Quando i server si spengono

Un server resta acceso finché c’è almeno un dispositivo connesso. Dopo che l’ultimo dispositivo si disconnette, lo teniamo attivo per un po’ nel caso qualcuno torni, poi lo eliminiamo. In pratica questo avviene tra 30 e 90 minuti dopo che la città è diventata inattiva.

Quindi, se ti disconnetti per pranzo e poi ti riconnetti, di solito la città è ancora **Ready**. Se ti riconnetti la mattina dopo, metti in conto di nuovo la breve attesa, a meno che altre persone non stiano usando quella città.

## Passaggi: evita l’attesa

- Scegli nell’elenco una città con l’etichetta **Ready**.
- Resta connesso. Una connessione attiva mantiene il server in funzione.
- Apri l’app un minuto prima che ti serva e premi subito **Connect**.

## Risultato previsto

Una città inattiva arriva a **Connected** circa 1–2 minuti dopo che hai premuto **Connect**. Una città **Ready** ci arriva in pochi secondi.

## Perché l’abbiamo progettata così

Tenere un server acceso giorno e notte in 20 città costa lo stesso, che qualcuno sia connesso o no. Avviarli su richiesta ci permette di includere la VPN in ogni piano a pagamento invece di farla pagare di più. Significa anche che ogni server è nuovo: i suoi log esistono solo in memoria e spariscono quando il server viene eliminato.

## Messaggi che potresti vedere

- **All of our VPN servers are busy right now. Please try again in a few minutes.** Limitiamo il numero di server attivi contemporaneamente. Prova con una città con l’etichetta **Ready** oppure aspetta qualche minuto.
- **New VPN connections are paused for the rest of the month. Locations that are already running still work.** Abbiamo raggiunto il nostro limite mensile per l’avvio di nuovi server. Scegli una città **Ready**.
- **You've started a lot of locations recently. Please try again in a while.** Un account può avviare un numero limitato di nuovi server all’ora. Aspetta oppure usa una città **Ready**.

## Un server si è riavviato mentre ero connesso

Ogni tanto un server viene sostituito mentre ci sono persone connesse. L’app se ne accorge, mostra **Reconnecting** e ti sposta sul server sostitutivo, di solito in meno di un minuto. Non devi premere nulla.

## Guide correlate

- [Scegli o cambia la città della VPN](/vpn/choose-location)
- [Connettiti a dosya VPN e disconnettiti](/vpn/connect-and-disconnect)
- [Cosa fare se dosya VPN non si connette](/vpn/cannot-connect)
