---
{
  "articleId": "hc-vpn-install-iphone",
  "locale": "it",
  "revision": 1,
  "title": "Configura dosya VPN su iPhone o iPad",
  "summary": "Installa dosya VPN su un iPhone o iPad, accedi con il tuo account dosya, consenti la configurazione VPN ed effettua la prima connessione.",
  "category": "vpn",
  "articleSlug": "install-iphone-ipad",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/vpn-apple/project.yml, apps/vpn-apple/App/Shared/OnboardingView.swift, apps/vpn-apple/App/Shared/SignInView.swift, apps/vpn-apple/App/Shared/PermissionView.swift, apps/vpn-apple/App/Shared/HomeView.swift e apps/vpn-apple/App/Shared/NoPlanView.swift. Per questa guida non è stato eseguito alcun test su dispositivo fisico.",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-plans",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "VPN per iPhone",
    "VPN per iPad",
    "VPN iOS",
    "aggiungere configurazioni VPN",
    "installare la VPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "f154d3532fcb280b6f2a2eede379faf5e4424d95922a4a28a3d19c6a656ca66a"
}
---
L’app per iPhone e iPad richiede iOS o iPadOS 16 o versioni successive. La configurazione dura circa due minuti, più una breve attesa la prima volta che ti connetti a una città inattiva.

## Prima di iniziare

- Ti serve un account dosya. Puoi crearne uno nell’app.
- La VPN funziona con un piano dosya a pagamento o con un abbonamento VPN. Puoi abbonarti nell’app durante la configurazione.
- Se il tuo account usa l’autenticazione a due fattori, tieni a portata di mano l’app di autenticazione.

## Passaggi: installa e accedi

1. Apri l’App Store, cerca **dosya VPN** e installala. La [pagina di dosya VPN](https://dosya.dev/vpn/) rimanda alla scheda dello store.
2. Apri l’app. Scorri le tre pagine di introduzione o tocca **Skip**.
3. Tocca **I already have an account**, poi scegli **Continue with Google**, **Continue with Apple**, **Continue with GitHub** o **Sign in with email**. Usa il metodo che usi di solito per dosya.
4. Se richiesto, digita il codice a 6 cifre dell’app di autenticazione e tocca **Continue**.

Se dopo l’accesso l’app mostra **Get dosya VPN**, il tuo account non include ancora la VPN. Scegli una durata e tocca **Subscribe**, oppure passa a un piano dosya superiore sul web e tocca **Check again**.

## Passaggi: consenti la VPN e connettiti

1. Nella schermata intitolata **One permission, then you're set**, tocca **Continue**.
2. iOS chiede se “dosya VPN” può aggiungere configurazioni VPN. Tocca **Allow**, poi conferma con Face ID, Touch ID o il codice. Serve a ogni app VPN, e il testo dell’avviso è lo stesso per tutte.
3. Nella schermata principale, controlla il riquadro **Location**. Toccalo per scegliere un’altra città.
4. Tocca **Connect**.

Mentre il server si avvia, l’app mostra tre passaggi e un timer: il paese scelto, **Starting your server** e **Securing the connection**. Una città con l’etichetta **Ready** si connette in pochi secondi. Una con **about 1–2 min** richiede più o meno quel tempo.

## Risultato previsto

La schermata riporta **You're protected** con sopra **Connected** e un timer in funzione. Il riquadro sottostante mostra l’indirizzo che ora vedono i siti web e la città da cui esce il tuo traffico. Un indicatore **VPN** compare anche nella barra di stato di iOS o nel Centro di Controllo.

## Se hai toccato “Don't Allow”

Senza la configurazione VPN l’app non può connettersi e mostra **We couldn't turn on the VPN on this device. Please try again.** Tocca di nuovo **Connect** e scegli **Allow** quando iOS lo chiede.

Per rimuovere la configurazione in seguito, apri l’app **Settings** di iOS, vai in **General → VPN & Device Management → VPN** ed elimina **dosya VPN**. Uscire dall’account nell’app non la elimina.

## Guide correlate

- [Connettiti a dosya VPN e disconnettiti](/vpn/connect-and-disconnect)
- [Chi può usare dosya VPN e come ottenerla](/vpn/plans-and-subscriptions)
- [Recupera l’accesso quando il secondo fattore non è disponibile](/account/two-factor-recovery)
