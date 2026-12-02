---
{
  "articleId": "hc-vpn-install-mac",
  "locale": "it",
  "revision": 1,
  "title": "Configura dosya VPN su Mac",
  "summary": "Installa dosya VPN su macOS dal Mac App Store o con il download diretto, approva le richieste di sistema e connettiti dalla finestra o dalla barra dei menu.",
  "category": "vpn",
  "articleSlug": "install-mac",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/vpn-apple/project.yml, apps/vpn-apple/App/MacDirect/SystemExtensionInstaller.swift, apps/vpn-apple/App/macOS/DosyaVPNMacApp.swift, apps/vpn-apple/scripts/direct-dmg.sh, apps/vpn-apple/App/Shared/PermissionView.swift, apps/vpn-apple/App/Shared/SignInView.swift e apps/vpn-apple/App/Shared/AppModel.swift. Per questa guida il flusso di approvazione dell’estensione di sistema non è stato eseguito su un Mac.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "VPN per Mac",
    "VPN macOS",
    "estensione di sistema",
    "estensioni di rete",
    "VPN nella barra dei menu"
  ],
  "sourceRevision": 1,
  "sourceHash": "3671c7020788f3db086acbf13655fdaab1a1ee295980ba4113db6cf73f77ba3a"
}
---
dosya VPN funziona su macOS 13 o versioni successive, sui Mac con chip Apple e con processore Intel. Esistono due versioni: si connettono allo stesso modo, ma cambia come le installi e come paghi.

| | Mac App Store | Download diretto |
| --- | --- | --- |
| Dove trovarla | Mac App Store | [dosya.dev/vpn](https://dosya.dev/vpn/), come file `.dmg` |
| Accesso | Google, Apple, GitHub o email | Google, GitHub o email |
| Abbonamento nell’app | Sì | No, usa un piano dosya a pagamento |
| Approvazione in più | Nessuna | Consenti una volta un’estensione di sistema |

## Passaggi: versione del Mac App Store

1. Installa **dosya VPN** dal Mac App Store e aprila.
2. Accedi con il tuo account dosya.
3. In **One permission, then you're set**, fai clic su **Continue**.
4. Quando macOS chiede di aggiungere configurazioni VPN, fai clic su **Allow** e inserisci la password del Mac.
5. Fai clic su **Connect**.

## Passaggi: versione con download diretto

1. Scarica il file `.dmg` dalla pagina di dosya VPN, aprilo e trascina **dosya VPN** in **Applications**. Il download è autenticato da Apple.
2. Apri l’app da **Applications**. Se la apri da un’altra posizione, propone **Move to Applications**. macOS attiva una VPN solo per le app in quella cartella.
3. Accedi, poi fai clic su **Continue** nella schermata del permesso e su **Connect**.
4. macOS apre **System Settings** per farti consentire l’estensione dosya VPN:
   - **macOS 15 o versioni successive:** vai in **General → Login Items & Extensions → Network Extensions** e attiva **dosya VPN**.
   - **macOS 13 o 14:** vai in **Privacy & Security** e fai clic su **Allow** accanto a dosya VPN.
5. Torna all’app. Quando compare la richiesta della VPN, fai clic su **Allow**. Se l’app non prosegue da sola, fai di nuovo clic su **Connect**.

Approvi l’estensione una volta sola. Le connessioni successive saltano il passaggio.

## Usa la barra dei menu

Mentre l’app è in esecuzione, nella barra dei menu c’è un’icona di accensione, che appare piena quando sei connesso. Fai clic sull’icona per aprire un piccolo pannello con un pulsante di connessione, lo stato attuale, l’indirizzo che vedono i siti web e l’utilizzo di questo mese. **Open dosya VPN** riporta in primo piano la finestra principale e **Quit** chiude l’app.

## Risultato previsto

La finestra mostra **You're protected** e **Connected** con un timer, e il pannello della barra dei menu riporta **Connected** seguito dal paese.

## Buono a sapersi

- Uscendo dall’account nella versione con download diretto viene eliminata anche la sua configurazione VPN, quindi la volta successiva macOS ti chiede di consentirla di nuovo.
- Se dopo aver approvato l’estensione non succede nulla, riavvia il Mac e connettiti di nuovo.
- Per disinstallare, esci dall’app e spostala da **Applications** al Cestino.

## Guide correlate

- [Connettiti a dosya VPN e disconnettiti](/vpn/connect-and-disconnect)
- [Blocca il traffico se la VPN si interrompe](/vpn/block-traffic-if-vpn-drops)
- [Cosa fare se dosya VPN non si connette](/vpn/cannot-connect)
