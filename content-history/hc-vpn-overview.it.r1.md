---
{
  "articleId": "hc-vpn-overview",
  "locale": "it",
  "revision": 1,
  "title": "Come funziona dosya VPN",
  "summary": "Scopri cosa fa dosya VPN, su quali dispositivi funziona, come le città si avviano su richiesta e cosa la VPN può e non può proteggere.",
  "category": "vpn",
  "articleSlug": "how-it-works",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/lifecycle.ts, apps/api/src/lib/vpn/locations.ts, apps/api/migrations/0518_vpn.sql, apps/api/src/pages/api/vpn/index.ts, apps/vpn-android/app/src/main/res/values/strings.xml e apps/vpn-apple/App/Shared/OnboardingView.swift. Per questa guida non è stato eseguito alcun test su dispositivo.",
  "related": [
    "hc-vpn-plans",
    "hc-vpn-server-start",
    "hc-vpn-privacy"
  ],
  "keywords": [
    "VPN di dosya",
    "protocollo WireGuard",
    "città VPN",
    "cosa fa una VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "ec8fb970bdf01758bb519d2cfed6ad508ffdeac670b0f88cd7bf92886e518506"
}
---
dosya VPN fa passare tutto ciò che il tuo dispositivo fa online attraverso un tunnel cifrato fino a un server dosya nella città che scegli. I siti web vedono quindi l’indirizzo di quel server invece del tuo indirizzo di casa o della rete mobile, e il tuo fornitore di accesso a internet vede solo traffico cifrato diretto a dosya.

## Cosa include

- **App per sei piattaforme.** iPhone, iPad, Mac, Android, Windows e Linux. Puoi anche usare l’app ufficiale WireGuard o un router con i profili dell’app web.
- **20 città in 19 paesi.** Europa, Americhe, Asia-Pacifico, Medio Oriente e Africa. Gli Stati Uniti ne hanno due: New Jersey e Los Angeles.
- **Fino a 5 dispositivi** su un account.
- **500 GB di traffico al mese** nel rispetto dell’uso corretto.
- **WireGuard**, un protocollo VPN moderno e aperto. Tutto il traffico del dispositivo passa attraverso il tunnel, in IPv4 e IPv6.

La VPN fa parte di ogni piano dosya a pagamento, e puoi anche acquistarla da sola nelle app per telefono e Mac. Consulta [Chi può usare dosya VPN](/vpn/plans-and-subscriptions).

## I server si avviano quando ti servono

La maggior parte dei servizi VPN tiene ogni server acceso tutto il giorno. Noi avviamo un server in una città quando la prima persona lo richiede e lo spegniamo di nuovo dopo che è rimasto inutilizzato per un po’. Per questo ogni città nell’app mostra una di queste due etichette:

- **Ready** significa che lì un server è già attivo. La connessione richiede pochi secondi.
- **about 1–2 min** significa che la città è inattiva. L’app avvia un server per te e si connette appena è pronto.

Tutte le persone connesse alla stessa città condividono quel server. [Perché una città impiega un minuto o due ad avviarsi](/vpn/first-connection-wait) spiega l’attesa in modo più dettagliato.

## Cos’è la tua chiave e dove si trova

Ogni dispositivo crea la propria chiave WireGuard la prima volta che ti connetti. La metà privata resta su quel dispositivo. Noi riceviamo solo la metà pubblica, che permette al server di riconoscere il dispositivo. Nessuno in dosya può ricostruire la tua chiave o connettersi al posto tuo.

## Cosa non fa una VPN

- Non ti rende anonimo. I siti web possono comunque riconoscerti tramite gli account a cui accedi, i cookie e le impronte digitali del browser.
- Non cifra i tuoi file dosya in modo diverso. I trasferimenti di file sono già cifrati in transito, con o senza la VPN.
- Non blocca pubblicità, tracker o malware.
- Non è pensata per l’invio massivo di email. Sui nostri server la posta in uscita sulla porta 25 è bloccata.

## Passaggi: per iniziare

1. Controlla che il tuo account includa la VPN. [Chi può usare dosya VPN](/vpn/plans-and-subscriptions) elenca le opzioni.
2. Apri la guida all’installazione per il tuo dispositivo: [iPhone e iPad](/vpn/install-iphone-ipad), [Mac](/vpn/install-mac), [Android](/vpn/install-android), [Windows](/vpn/install-windows) o [Linux](/vpn/install-linux).
3. Accedi, scegli una città e premi **Connect**.

## Risultato previsto

Quando l’app mostra **You're protected**, ogni app del dispositivo accede a internet attraverso la città che hai scelto. Per sapere cosa registriamo mentre sei connesso, leggi [Cosa registra dosya VPN su di te](/vpn/what-we-record).

## Guide correlate

- [Chi può usare dosya VPN e come ottenerla](/vpn/plans-and-subscriptions)
- [Perché una città impiega un minuto o due ad avviarsi](/vpn/first-connection-wait)
- [Cosa registra dosya VPN su di te](/vpn/what-we-record)
