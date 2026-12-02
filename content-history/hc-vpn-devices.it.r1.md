---
{
  "articleId": "hc-vpn-devices",
  "locale": "it",
  "revision": 1,
  "title": "Aggiungi, controlla e rimuovi i dispositivi VPN",
  "summary": "Scopri quali dispositivi usano la tua dosya VPN, resta entro il limite di 5 dispositivi, rimuovi un telefono o un computer che non usi più e aggiungilo di nuovo in seguito.",
  "category": "vpn",
  "articleSlug": "manage-devices",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/api/src/lib/vpn/devices.ts, apps/api/src/pages/api/vpn/devices/index.ts, apps/api/src/lib/vpn/peer-cache.ts, apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw, apps/vpn-windows/src/DosyaVpn.Service/Cleanup.cs, apps/web/src/pages/vpn.tsx e apps/web/src/i18n/messages/en.json. Per questa guida non è stato aggiunto né rimosso alcun dispositivo.",
  "related": [
    "hc-vpn-wireguard-profiles",
    "hc-sessions",
    "hc-vpn-fair-use"
  ],
  "keywords": [
    "dispositivi VPN",
    "limite di dispositivi",
    "rimuovere un dispositivo",
    "telefono smarrito VPN",
    "5 dispositivi"
  ],
  "sourceRevision": 1,
  "sourceHash": "347964e490f9d4f7072181009921f66955c14157aaf45c84be9892a4e902200e"
}
---
Ogni telefono, tablet o computer che connetti diventa un dispositivo VPN del tuo account. Puoi averne fino a 5. Un dispositivo viene aggiunto automaticamente la prima volta che ti connetti da un’app dosya VPN.

## Dove vedere i tuoi dispositivi

- **In un’app:** apri **Settings** e scorri fino a **Devices**. L’intestazione mostra quanti ne hai, per esempio **Devices · 2 of 5**.
- **Sul web:** accedi su [app.dosya.dev](https://app.dosya.dev), apri **VPN** nella barra laterale e trova **Your devices**.

Ogni riga mostra il nome del dispositivo e quando si è connesso l’ultima volta: **Active now**, un’indicazione come **3 hours ago** oppure **Not connected yet**. L’app indica quello che hai in mano come questo dispositivo.

## Passaggi: rimuovi il dispositivo che stai usando

1. Apri **Settings** nell’app dosya VPN.
2. Scegli **Remove this device**.
3. Nella richiesta **Are you sure?**, scegli **Remove**.

La VPN si disconnette e questo dispositivo non conta più ai fini del limite. Non esci dall’account, e premendo **Connect** in seguito lo aggiungi di nuovo con una nuova chiave.

## Passaggi: rimuovi un dispositivo che non hai più

Usa questa procedura per un telefono smarrito o un vecchio computer.

1. Accedi all’app web e apri **VPN**.
2. In **Your devices**, scegli **Remove** accanto al dispositivo.
3. Conferma nella richiesta **Are you sure?**.

Il dispositivo smette di connettersi entro 2 minuti, anche se in quel momento è connesso. Se era stato configurato con profili WireGuard, quei profili smettono di funzionare definitivamente.

Se il dispositivo è stato smarrito o rubato, termina anche il suo accesso. Segui la [guida alle sessioni](/account/sessions) per far uscire quel dispositivo dal tuo account dosya.

## Risultato previsto

Il dispositivo rimosso scompare dall’elenco e il numero nell’intestazione **Devices** diminuisce di uno.

## Quando raggiungi il limite

L’aggiunta di un sesto dispositivo non riesce e compare **You can have up to 5 devices. Remove one to add another.** Rimuovine uno che non usi più, poi connettiti di nuovo dal nuovo dispositivo.

Il limite conta i dispositivi dell’account, non le connessioni in uso. Puoi configurare cinque telefoni e computer, e tutti e cinque possono essere connessi contemporaneamente.

## Disinstallare, uscire dall’account ed eliminare l’app

- Disinstallando dosya VPN su Windows, quel PC viene rimosso dal tuo elenco.
- Uscire dall’account non rimuove il dispositivo. Resta nell’elenco finché non lo rimuovi.
- Nemmeno eliminare l’app da un telefono rimuove il dispositivo. Rimuovilo poi dal web.

## Se l’aggiunta di un dispositivo viene rifiutata

**You've added a lot of devices recently. Please try again later.** compare quando in un mese i dispositivi sono stati aggiunti e rimossi molte volte. Serve a evitare che gli account vengano condivisi tra molte persone. Aspetta qualche giorno, oppure [contatta l’assistenza](/troubleshooting/contact-support) se hai un’esigenza reale, come la sostituzione di più dispositivi insieme.

## Guide correlate

- [Usa dosya VPN con l’app WireGuard o con un router](/vpn/wireguard-profiles)
- [Controlla le sessioni attive](/account/sessions)
- [La tua quota dati mensile della VPN](/vpn/monthly-data-allowance)
