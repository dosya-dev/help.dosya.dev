---
{
  "articleId": "hc-vpn-install-windows",
  "locale": "it",
  "revision": 1,
  "title": "Configura dosya VPN su Windows",
  "summary": "Installa dosya VPN su Windows 10 o 11 con il programma di installazione MSI, accedi tramite il browser, connettiti e controlla la VPN dall’icona nell’area di notifica.",
  "category": "vpn",
  "articleSlug": "install-windows",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/installer/Package.wxs, apps/vpn-windows/src/DosyaVpn.App/DosyaVpn.App.csproj, apps/vpn-windows/src/DosyaVpn.App/Tray.cs e apps/vpn-windows/src/DosyaVpn.Service/Cleanup.cs. Per questa guida il programma di installazione non è stato eseguito su un PC Windows.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "VPN per Windows",
    "VPN Windows 11",
    "programma di installazione MSI",
    "icona nell’area di notifica",
    "PC Arm64"
  ],
  "sourceRevision": 1,
  "sourceHash": "f1bed708b3826aed1f9be8256a239c065506c00c39b6453736cba3bf2cba69ab"
}
---
dosya VPN per Windows funziona su Windows 10 versione 1809 o successiva e su Windows 11. Sono disponibili programmi di installazione per PC x64 e Arm64.

## Prima di iniziare

- Ti servono i diritti di amministratore sul PC. Il programma di installazione aggiunge un servizio in background che gestisce il tunnel.
- L’app per Windows consente l’accesso con **Google** o **GitHub**. Non ha un modulo per email e password. Se accedi a dosya con email e password, usa invece l’app WireGuard, come descritto in [Usa dosya VPN con l’app WireGuard o con un router](/vpn/wireguard-profiles).
- L’app per Windows non ha una schermata di acquisto. Il tuo account deve avere un piano dosya a pagamento o un abbonamento VPN acquistato su un telefono o un Mac.

## Passaggi: installa

1. Apri la [pagina di dosya VPN](https://dosya.dev/vpn/) e scarica il file `.msi` per Windows adatto al tuo PC. Scegli **x64** per la maggior parte dei PC e **Arm64** per i dispositivi Snapdragon.
2. Esegui il file e approva la richiesta di amministratore di Windows. Se Windows mostra un avviso sull’autore, controlla che il file provenga da dosya.dev prima di continuare.
3. Apri **dosya VPN** dal menu Start.

Il programma di installazione mette l’app in Program Files per tutti gli utenti del PC e fa in modo che si avvii con Windows nell’area di notifica.

## Passaggi: accedi e connettiti

1. Salta o leggi l’introduzione, poi scegli **I already have an account**.
2. Scegli **Continue with Google** o **Continue with GitHub**. Si apre il browser. Completa lì l’accesso e la finestra dell’app si aggiorna da sola.
3. Digita il codice a 6 cifre dell’app di autenticazione se l’app lo richiede.
4. Controlla il riquadro **Location**, poi fai clic su **Connect**. Mentre il server si avvia, il pulsante mostra un timer e **Click to cancel**.

## Risultato previsto

La finestra riporta **You're protected** con **Connected** e un timer. Mostra anche l’indirizzo che vedono i siti web, da dove esce il tuo traffico e l’utilizzo di questo mese. Il punto dell’icona nell’area di notifica diventa verde.

## Usa l’icona nell’area di notifica

Chiudendo la finestra non ti disconnetti. L’app resta in esecuzione nell’area di notifica, accanto all’orologio. Fai clic con il tasto destro sull’icona per scegliere **Open dosya VPN**, **Connect** o **Disconnect** e **Quit dosya VPN**.

## PC condivisi

Il tunnel può essere usato da una persona alla volta. Se un’altra persona che ha effettuato l’accesso allo stesso PC è connessa, vedi **Someone else signed in to this computer is using dosya VPN right now**. Puoi connetterti quando si disconnette.

## Disinstalla

Apri **Settings → Apps → Installed apps**, trova **dosya VPN** e scegli **Uninstall**. In questo modo il servizio viene arrestato e rimosso, i dati dell’app vengono eliminati dal PC e questo PC viene rimosso dal tuo elenco di dispositivi VPN.

## Guide correlate

- [Connettiti a dosya VPN e disconnettiti](/vpn/connect-and-disconnect)
- [Blocca il traffico se la VPN si interrompe](/vpn/block-traffic-if-vpn-drops)
- [Cosa fare se dosya VPN non si connette](/vpn/cannot-connect)
