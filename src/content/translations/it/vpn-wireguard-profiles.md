---
{
  "articleId": "hc-vpn-wireguard-profiles",
  "locale": "it",
  "revision": 1,
  "title": "Usa dosya VPN con l’app WireGuard o con un router",
  "summary": "Crea i profili WireGuard per dosya VPN nell’app web, scansiona il codice QR o scarica i file, avvia una città e attiva il tunnel.",
  "category": "vpn",
  "articleSlug": "wireguard-profiles",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/web/src/pages/vpn.tsx, apps/web/src/components/vpn/vpn-profiles.tsx, apps/web/src/components/vpn/vpn-dialogs.tsx, apps/web/src/lib/vpn-config.ts, apps/web/src/lib/vpn-guide.ts, apps/web/src/i18n/messages/en.json e apps/api/src/pages/api/vpn/index.ts. Per questa guida nessun profilo è stato importato in un client WireGuard o in un router.",
  "related": [
    "hc-vpn-devices",
    "hc-vpn-server-start",
    "hc-vpn-install-linux"
  ],
  "keywords": [
    "profilo WireGuard",
    "file conf",
    "codice QR",
    "VPN sul router",
    "app WireGuard"
  ],
  "sourceRevision": 1,
  "sourceHash": "3d9518b5e1d6c70f0af84a8c99d8b56d2bddccdd343e1839978d86302774c6c6"
}
---
Non sei obbligato a usare le nostre app. Qualsiasi client WireGuard può connettersi a dosya VPN con un profilo dell’app web. È la soluzione adatta ai router, ai dispositivi per cui non abbiamo un’app e a chi usa già WireGuard.

La differenza rispetto alle nostre app: un client WireGuard non può avviare un server da solo. Prima avvii la città sul web, poi attivi il tunnel.

## Passaggi: crea un dispositivo e i suoi profili

1. Accedi su [app.dosya.dev](https://app.dosya.dev) e apri **VPN** nella barra laterale.
2. Scegli **Add a device**.
3. Digita in **Device name** un nome che riconoscerai, indica di che tipo di dispositivo si tratta e scegli **Create**.
4. Porta i profili sul dispositivo:
   - **Telefono o tablet:** apri l’app WireGuard, tocca **+**, scegli **Scan from QR code** e scansiona il codice sullo schermo. Usa **Profile for** per passare al codice di un’altra città.
   - **Computer o router:** scegli **Download all 20 locations**. Ottieni `dosya-vpn-profiles.zip`, che contiene un file `.conf` per città con un nome come `dosya-de.conf`.
5. Scegli **I've scanned it** quando hai finito.

Conserva il file zip scaricato in un posto sicuro. La chiave di questo dispositivo viene creata nel tuo browser e non ci viene mai inviata, quindi non possiamo mostrarti di nuovo questi profili.

## Passaggi: connettiti

1. Nella pagina **VPN**, trova la città nell’elenco **Locations** e scegli **Start**. L’etichetta passa a **Starting** con un timer, poi a **Ready**. Una città già **Ready** mostra **Connect** e non richiede attesa.
2. Quando la pagina riporta **Ready: turn the tunnel on in the WireGuard app**, attiva il profilo di quella stessa città nel tuo client WireGuard.
3. Tieni d’occhio la pagina: passa a **Connected** con il nome del tuo dispositivo quando il server lo vede.

Se la pagina mostra **Not connecting?**, disattiva il tunnel, aspetta qualche secondo e riattivalo.

## Risultato previsto

La pagina **VPN** mostra **Connected** con il nome del tuo dispositivo. Il client WireGuard mostra un handshake recente e dati che viaggiano in entrambe le direzioni.

## Aggiungi altre città a un dispositivo esistente

1. In **Your devices**, scegli **Get profiles** accanto al dispositivo.
2. Scegli uno dei file `.conf` esistenti di quel dispositivo. Il file viene letto nel tuo browser e non viene caricato.
3. Scarica o scansiona i profili per le altre città.

Un file di un altro dispositivo viene rifiutato con **This file belongs to a different device.**

## Router e configurazioni sempre attive

Importa il file `.conf` di una città nelle impostazioni del client WireGuard del router. Due cose da tenere presenti:

- Un server resta acceso finché un dispositivo vi è connesso, quindi un router che mantiene attivo il tunnel mantiene in funzione la sua città.
- Se il router perde il tunnel abbastanza a lungo da far spegnere la città, avvia di nuovo la città nella pagina **VPN** prima che il router possa riconnettersi.

Tutti i dispositivi dietro il router condividono uno dei tuoi 5 posti per dispositivi e la stessa quota dati mensile.

## Dettagli dei profili

I profili instradano tutto il traffico IPv4 e IPv6 attraverso il tunnel, usano la porta UDP 51820 e impostano i server DNS su 9.9.9.9 e 149.112.112.112. Se modifichi **AllowedIPs** per instradare solo una parte del traffico, il resto usa la tua connessione normale.

## Guide correlate

- [Aggiungi, controlla e rimuovi i dispositivi VPN](/vpn/manage-devices)
- [Perché una città impiega un minuto o due ad avviarsi](/vpn/first-connection-wait)
- [Configura dosya VPN su Linux](/vpn/install-linux)
