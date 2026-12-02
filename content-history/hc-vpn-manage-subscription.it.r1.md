---
{
  "articleId": "hc-vpn-manage-subscription",
  "locale": "it",
  "revision": 1,
  "title": "Gestisci o disdici un abbonamento VPN",
  "summary": "Trova il tuo abbonamento a dosya VPN, cambiane la durata, disdicilo nell’App Store o su Google Play e ripristina un acquisto su un nuovo dispositivo.",
  "category": "vpn",
  "articleSlug": "manage-subscription",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificato localmente sul codice sorgente il 2026-11-27 rispetto a apps/vpn-apple/App/Shared/SettingsView.swift, apps/vpn-apple/App/Shared/NoPlanView.swift, apps/vpn-apple/App/Shared/Messages.swift, apps/vpn-apple/App/Shared/PurchaseStore.swift, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Paywall.kt, apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Billing.kt, apps/vpn-android/app/src/main/res/values/strings.xml, apps/api/src/lib/vpn/entitlement.ts e apps/api/migrations/0519_vpn_store_subscription.sql. Per questa guida non sono stati effettuati acquisti, disdette o rimborsi reali.",
  "related": [
    "hc-vpn-plans",
    "hc-plan-cancel-downgrade",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "disdire abbonamento VPN",
    "ripristinare gli acquisti",
    "abbonamento dell’App Store",
    "abbonamento di Google Play",
    "rimborso"
  ],
  "sourceRevision": 1,
  "sourceHash": "09f1c33da2f78b9f35ff35015b2cd7772bb855c5156f94b26f5e643e8fe523c5"
}
---
Questa guida riguarda un abbonamento VPN acquistato nell’app dosya VPN. Se invece la tua VPN deriva da un piano dosya a pagamento, gestisci quel piano in **Fatturazione** nell’app web. Ne parla la [guida per disdire o passare a un piano inferiore](/account/cancel-or-downgrade).

## Controlla cosa hai

Apri **Settings** nell’app dosya VPN. Quando l’account ha un abbonamento dello store compare una sezione **VPN subscription**. Mostra la durata, per esempio **12 months**, e **Renews** con la prossima data di fatturazione oppure **Ends** con l’ultimo giorno di accesso.

Se la sezione manca e la riga **Plan** riporta **VPN included**, la tua VPN deriva da un piano dosya.

## Passaggi: disdici su iPhone, iPad o Mac

1. Apri **Settings** in dosya VPN e scegli **Manage subscription**. Si apre la schermata degli abbonamenti di Apple.
2. Scegli **Cancel Subscription** e conferma.

Puoi arrivare alla stessa schermata dall’App Store: tocca la tua immagine del profilo, poi **Subscriptions**.

## Passaggi: disdici su Android

1. Apri **Settings** in dosya VPN e tocca **Manage subscription**. Si apre la pagina degli abbonamenti di Google Play.
2. Tocca **dosya VPN**, poi **Cancel subscription**, e segui le istruzioni.

## Risultato previsto

La VPN continua a funzionare fino alla fine del periodo che hai pagato. **Settings** passa da **Renews** a **Ends** con quella data. Disdici almeno 24 ore prima della data di rinnovo per evitare l’addebito successivo.

Eliminare l’app non disdice l’abbonamento.

## Abbonamento sottoscritto in un altro store

Un abbonamento può essere gestito solo nello store in cui è stato acquistato. L’app ti dice quale:

- Su Android: **Manage it from the Apple device you subscribed on.**
- Su iPhone, iPad o Mac: **Bought on Google Play. Manage it in the Play Store on your Android device.**

La VPN funziona comunque su ogni dispositivo che ha effettuato l’accesso allo stesso account dosya.

## Cambia la durata

Apri la schermata degli abbonamenti dello store come sopra e scegli un’altra durata. Sono Apple e Google a decidere quando la modifica ha effetto e come viene addebitata l’eventuale differenza.

## Ripristina un acquisto

Usa questa procedura dopo aver reinstallato l’app o essere passato a un nuovo telefono, se l’app mostra **Get dosya VPN** nonostante tu abbia un abbonamento.

1. Accedi a dosya VPN con lo stesso account dosya di prima.
2. Assicurati che il dispositivo usi l’Apple Account o l’account Google con cui è stato acquistato l’abbonamento.
3. In **Get dosya VPN**, scegli **Restore purchases**.

Se non viene trovato nulla, l’app lo segnala. Controlla che entrambi gli account siano quelli giusti, poi riprova.

## Ho pagato ma la VPN non è attiva

L’attivazione di solito richiede pochi secondi. Se la schermata non cambia, scegli **Check again** su iPhone, iPad o Mac, oppure **I've upgraded, check again** su Android. Un acquisto che richiede un’approvazione, per esempio con Ask to Buy in Family Sharing, attiva la VPN appena viene approvato.

## Rimborsi

Apple e Google gestiscono i rimborsi per gli acquisti effettuati nei loro store. Richiedine uno ad Apple su reportaproblem.apple.com oppure dalla cronologia degli ordini di Google Play.

## Guide correlate

- [Chi può usare dosya VPN e come ottenerla](/vpn/plans-and-subscriptions)
- [Disdire o passare a un piano inferiore senza perdere traccia dei file](/account/cancel-or-downgrade)
- [Risolvere un pagamento non riuscito o un addebito inatteso](/troubleshooting/billing)
