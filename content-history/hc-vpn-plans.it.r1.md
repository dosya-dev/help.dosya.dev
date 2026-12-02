---
{
  "articleId": "hc-vpn-plans",
  "locale": "it",
  "revision": 1,
  "title": "Chi può usare dosya VPN e come ottenerla",
  "summary": "Scopri quali piani dosya includono la VPN, in cosa differisce l’abbonamento VPN acquistato nell’app e cosa succede all’accesso alla VPN se un piano termina o un pagamento non va a buon fine.",
  "category": "vpn",
  "articleSlug": "plans-and-subscriptions",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/api/src/lib/vpn/entitlement.ts, apps/api/src/lib/vpn/store-products.ts, apps/api/migrations/0519_vpn_store_subscription.sql, apps/vpn-apple/App/Shared/NoPlanView.swift, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt e apps/vpn-android/app/src/main/res/values/strings.xml. Per questa guida non è stato effettuato alcun acquisto.",
  "related": [
    "hc-vpn-manage-subscription",
    "hc-plan-upgrade-storage",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "piano VPN",
    "abbonamento VPN",
    "VPN con piano a pagamento",
    "VPN con piano gratuito",
    "acquisto in-app"
  ],
  "sourceRevision": 1,
  "sourceHash": "4d35a66b9e27fa8667227ec020bf75cc8b7a754210538fceeb87aada039b6cc8"
}
---
Puoi usare dosya VPN in due modi: con qualsiasi piano dosya a pagamento oppure con un abbonamento VPN acquistato nell’app. Il piano gratuito non include la VPN.

## Passaggi: usa un piano dosya a pagamento

Ogni piano dosya a pagamento include la VPN senza costi aggiuntivi. Non c’è nulla da attivare. Accedi a un’app VPN con lo stesso account e la riga **Plan** in **Settings** mostra **VPN included**.

Se hai il piano gratuito, passa a un piano superiore nell’app web in **Fatturazione**. La [guida al passaggio a un piano superiore](/account/upgrade-storage) illustra il pagamento. Dopo il passaggio, torna all’app VPN e scegli **I've upgraded, check again**. Su iPhone, iPad e Mac il pulsante si chiama **Check again**.

## Passaggi: abbonati nell’app

Se vuoi solo la VPN, puoi abbonarti nell’app su iPhone e iPad, nella versione del Mac App Store e su Android. La schermata si intitola **Get dosya VPN** e offre quattro durate: **1 month**, **3 months**, **6 months** e **12 months**. Ogni durata include la stessa VPN. Le durate più lunghe costano meno al mese, e l’app mostra il prezzo nella tua valuta prima della conferma.

Cose da sapere su questo abbonamento:

- L’addebito viene effettuato da Apple o Google, e l’abbonamento si rinnova automaticamente per la stessa durata finché non lo disdici.
- Appartiene all’account dosya con cui avevi effettuato l’accesso al momento dell’acquisto, quindi la VPN funziona anche sugli altri tuoi dispositivi con quell’account, compresi Windows e Linux.
- Aggiunge solo la VPN. Il tuo spazio di archiviazione per i file resta com’era.

L’app per Windows, l’app per Linux e l’app per Mac scaricata da dosya.dev non hanno una schermata di acquisto. Su queste, usa un piano dosya a pagamento oppure abbonati una volta da un telefono.

## Risultato previsto

Qualunque strada tu scelga, **Settings** nell’app mostra **VPN included** nella riga **Plan** e **Connect** funziona nella schermata principale.

## Non pagare due volte

Un piano dosya a pagamento copre già la VPN. Se passi a un piano superiore mentre è ancora attivo un abbonamento VPN dell’App Store o di Google Play, l’abbonamento dello store continua a rinnovarsi finché non lo disdici tu. [Gestisci o disdici un abbonamento VPN](/vpn/manage-subscription) spiega dove farlo.

## Quando l’accesso termina

- **Piano disdetto o passato a quello gratuito:** la VPN si ferma al termine del periodo pagato. Un dispositivo connesso in quel momento viene disconnesso entro circa due minuti.
- **Pagamento non riuscito per un piano dosya:** la VPN viene sospesa subito e l’app riporta **Your last payment didn't go through**. Aggiorna i dati di pagamento in **Fatturazione** nell’app web, poi scegli **I've upgraded, check again**. Su iPhone, iPad e Mac il pulsante si chiama **Check again**.
- **Abbonamento dello store disdetto:** la VPN continua a funzionare fino alla data indicata accanto a **Ends** in **Settings**.

I tuoi dispositivi e le loro chiavi restano nell’account mentre l’accesso è sospeso, quindi al tuo ritorno non devi riconfigurare nulla.

## Guide correlate

- [Gestisci o disdici un abbonamento VPN](/vpn/manage-subscription)
- [Passare a un piano superiore o aggiungere spazio](/account/upgrade-storage)
- [Risolvere un pagamento non riuscito o un addebito inatteso](/troubleshooting/billing)
