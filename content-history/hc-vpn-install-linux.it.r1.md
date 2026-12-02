---
{
  "articleId": "hc-vpn-install-linux",
  "locale": "it",
  "revision": 1,
  "title": "Configura dosya VPN su Linux",
  "summary": "Installa dosya VPN su Linux come pacchetto deb, rpm, AppImage o snap, concedi allo snap il permesso di rete, accedi e connettiti tramite NetworkManager.",
  "category": "vpn",
  "articleSlug": "install-linux",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/vpn-linux/Cargo.toml, apps/vpn-linux/build/package.sh, apps/vpn-linux/snap/snapcraft.yaml, apps/vpn-linux/src/tunnel/nm.rs, apps/vpn-linux/src/display.rs, apps/vpn-linux/src/tray.rs, apps/vpn-linux/src/store.rs e apps/vpn-linux/ui/auth.slint. Per questa guida i pacchetti non sono stati installati su un computer Linux.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-locations",
    "hc-vpn-wireguard-profiles"
  ],
  "keywords": [
    "VPN per Linux",
    "WireGuard con NetworkManager",
    "comando snap connect",
    "pacchetti deb rpm AppImage",
    "VPN per Ubuntu"
  ],
  "sourceRevision": 1,
  "sourceHash": "896338d13b86f03e58de47ed313f999be303a209f1c18cd72bc37ecf1316f4d7"
}
---
L’app per Linux è una piccola finestra nativa che chiede a NetworkManager di gestire il tunnel WireGuard. Per connetterti non ti serve la password di root.

## Requisiti

- Ubuntu 22.04, Debian 12, Fedora 38 o una versione successiva di una distribuzione simile.
- Un computer x64 o Arm64.
- **NetworkManager** con supporto per WireGuard. La maggior parte delle distribuzioni desktop lo usa già. I sistemi che gestiscono la rete in altro modo possono usare invece i [profili WireGuard](/vpn/wireguard-profiles).
- Un piano dosya a pagamento o un abbonamento VPN sul tuo account. L’app per Linux non ha una schermata di acquisto.

## Passaggi: installa un pacchetto

Scarica il file per il tuo sistema dalla [pagina di dosya VPN](https://dosya.dev/vpn/).

- **Debian, Ubuntu, Mint:** installa il file `.deb` con il tuo programma di installazione del software, oppure esegui `sudo apt install ./` seguito dal nome del file.
- **Fedora, openSUSE:** installa il file `.rpm` con il tuo programma di installazione del software, oppure esegui `sudo dnf install ./` seguito dal nome del file.
- **Qualsiasi distribuzione:** scarica l’AppImage, rendila eseguibile con `chmod +x` ed eseguila.

## Passaggi: installa lo snap

1. Esegui `sudo snap install dosya-vpn`.
2. Concedi allo snap il permesso di gestire le connessioni di rete:

   ```
   sudo snap connect dosya-vpn:network-manager
   ```

Il passaggio 2 serve una sola volta. Senza, la connessione non riesce e compare un messaggio che ripete questo comando.

## Passaggi: accedi e connettiti

1. Apri **dosya VPN** dal menu delle applicazioni.
2. Scegli **I already have an account**, poi **Continue with Google**, **Continue with GitHub** o **Sign in with email**.
3. Fai clic su **Connect**. Se prima vuoi scegliere un’altra città, usa **Change** nel riquadro **Location**.

## Risultato previsto

La finestra riporta **You're protected** e **Connected** con un timer. Nel menu di rete del tuo desktop risulta attiva una connessione chiamata **dosya VPN**.

## Buono a sapersi

- Il tunnel esiste solo mentre sei connesso. La tua chiave è conservata nella cartella di configurazione (`~/.config/dosya-vpn`), leggibile solo da te, e non viene mai scritta nelle impostazioni di rete del sistema.
- Se il tuo desktop ha un’area di notifica, chiudendo la finestra la VPN resta attiva. Il menu dell’icona offre **Open dosya VPN**, **Disconnect** e **Quit dosya VPN**. Senza area di notifica, chiudendo la finestra esci dall’app.
- L’app per Linux non ha un’impostazione per bloccare il traffico se la VPN si interrompe e non si connette da sola quando accedi al computer.

## Se la connessione non riesce

- **dosya VPN needs NetworkManager with WireGuard support:** NetworkManager manca, è fermo o è precedente alla versione 1.20. Installalo o avvialo.
- **Your system didn't let dosya VPN add a network connection:** probabilmente usi una connessione SSH o un’altra sessione remota. Connettiti dopo aver effettuato l’accesso direttamente al computer.

## Guide correlate

- [Connettiti a dosya VPN e disconnettiti](/vpn/connect-and-disconnect)
- [Scegli o cambia la città della VPN](/vpn/choose-location)
- [Usa dosya VPN con l’app WireGuard o con un router](/vpn/wireguard-profiles)
