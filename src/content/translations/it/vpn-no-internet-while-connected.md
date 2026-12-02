---
{
  "articleId": "hc-vpn-no-internet",
  "locale": "it",
  "revision": 1,
  "title": "Internet non funziona quando dosya VPN è connessa",
  "summary": "Scopri perché i siti web non si caricano o sono lenti mentre dosya VPN è connessa e risolvi il problema cambiando città, rete o impostazione di blocco.",
  "category": "vpn",
  "articleSlug": "no-internet-while-connected",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/vpn-apple/Tunnel/PacketTunnelProvider.swift, apps/vpn-apple/Packages/VPNCore/Sources/VPNCore/TunnelSpec.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt, apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/Tunnel.kt, apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/api/src/pages/api/vpn/index.ts e apps/vpn-node/README.md. Per questa guida i sintomi non sono stati riprodotti su un dispositivo.",
  "related": [
    "hc-vpn-cannot-connect",
    "hc-vpn-kill-switch",
    "hc-slow-transfer"
  ],
  "keywords": [
    "VPN senza internet",
    "VPN lenta",
    "i siti non si caricano con la VPN",
    "stato Reconnecting",
    "email non inviate con la VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "bf4883459eddf8af9b624ce2180e3442c9d8aa1a6005ad0c1179f1ccc2b14805"
}
---
L’app indica **Connected** ma le pagine non si caricano, oppure tutto è lento. Esegui questi controlli nell’ordine.

## Passaggi: trova la causa

### 1. Disconnettiti e prova senza la VPN

Premi **Disconnect** e apri un sito web. Se continua a non funzionare, il problema è il Wi-Fi o la connessione mobile, non la VPN.

Se non riesci ad andare online nemmeno dopo la disconnessione, è possibile che l’impostazione di blocco stia trattenendo il traffico. Su Android, disattiva **Block connections without VPN** nelle impostazioni VPN di sistema. Su iPhone, iPad e Mac, disattiva **Block traffic if the VPN drops** in **Settings** nell’app.

### 2. Aspetta la fine di una riconnessione

Se la riga di stato riporta **Reconnecting**, il server della tua città è stato sostituito e l’app ti sta spostando su quello nuovo. Di norma serve meno di un minuto. Con l’impostazione di blocco attiva, in quel lasso di tempo le app restano volutamente senza rete.

L’app controlla la connessione circa ogni 20 secondi. Se per qualche minuto non riceve risposta dal server, avvia da sola un ripristino e riprova per diversi minuti prima di rinunciare e disattivare la VPN.

### 3. Riconnettiti o cambia città

1. Disconnettiti, aspetta cinque secondi e connettiti di nuovo.
2. Se non basta, scegli un’altra città, preferibilmente una con l’etichetta **Ready**.

Se una città continua a non funzionare mentre le altre sì, comunica all’assistenza quale.

### 4. Dopo un cambio di rete

Passare tra Wi-Fi e rete mobile, o riattivare un portatile dallo stato di sospensione, può lasciare il tunnel bloccato per poco tempo. Di solito si ripristina da solo entro un minuto. Disconnettersi e riconnettersi è più rapido.

### 5. Un sito o un’app non funziona, il resto sì

- **I siti di streaming, bancari e di shopping** a volte rifiutano le connessioni dai server VPN. Prova un’altra città o disconnettiti per quel sito.
- **L’invio di email da un’app di posta non riesce.** I nostri server bloccano la posta in uscita sulla porta 25 per prevenire lo spam. Imposta l’app di posta sulla porta 587 o 465, supportate dalla maggior parte dei fornitori, oppure usa la webmail.
- **Stampanti, schermi per la trasmissione e altri dispositivi locali** potrebbero non essere raggiungibili mentre ogni connessione passa attraverso il tunnel. Disconnettiti per usarli.
- **Un sistema aziendale o scolastico** potrebbe accettare solo connessioni da indirizzi che conosce.

### 6. Tutto funziona ma è lento

Una VPN allunga il percorso, quindi un po’ di lentezza è normale. Per ridurla:

- Scegli la città più vicina a te. La distanza conta più di ogni altra cosa.
- Misura prima la velocità senza la VPN. La VPN non può essere più veloce della connessione su cui si appoggia.
- Riprova in un altro momento. Ogni città è un unico server condiviso e può essere affollato.
- Con il Wi-Fi, avvicinati al router o prova con un cavo.

### 7. Controlla se c’è una seconda VPN o un filtro

Un’altra VPN, un agente di sicurezza aziendale o un’app di filtraggio DNS possono entrare in conflitto con il tunnel. Disattivali e connettiti di nuovo.

## Risultato previsto

I siti web tornano a caricarsi mentre l’app mostra **Connected**, e un sito per controllare l’IP indica ancora l’indirizzo del server dosya.

## Il problema persiste

[Contatta l’assistenza](/troubleshooting/contact-support) indicando la tua piattaforma, la versione dell’app, la città, il tipo di rete che stai usando e cosa succede quando ti disconnetti. Ci basta per esaminare il server in questione.

## Guide correlate

- [Cosa fare se dosya VPN non si connette](/vpn/cannot-connect)
- [Blocca il traffico se la VPN si interrompe](/vpn/block-traffic-if-vpn-drops)
- [Risolvere un caricamento o download lento](/troubleshooting/slow-transfer)
