---
{
  "articleId": "hc-notifications-narrow-event-groups",
  "locale": "it",
  "revision": 1,
  "title": "Limitare i gruppi facoltativi di eventi di notifica",
  "summary": "Limita i 14 gruppi di notifiche e due avvisi sui file da attivare separatamente, mantenendo i messaggi obbligatori e comprendendo i valori predefiniti per canale.",
  "category": "account",
  "articleSlug": "notifications-narrow-event-groups",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice esaminato localmente il 2026-10-14 con apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/prefs.ts, apps/mobile/app/notification-settings.tsx e i test delle preferenze di gruppo. Le preferenze in produzione sono rimaste invariate.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "limitare gruppi eventi notifiche",
    "diagnostica invio notifiche",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "94634b7e5f161ee4a9608607819a090fa57ef1d6ab8c18984c29b7a5cf2f90dc"
}
---
Il server dosya definisce **14** gruppi di eventi affinché mobile, web e desktop presentino le stesse scelte: sicurezza e accesso, account, team e permessi, fatturazione e spazio, attività sui file, link di condivisione, richieste di file, commenti, sincronizzazione e copie di sicurezza, importazioni e trasferimenti, integrazioni e API, assistenza e aspetti legali, aggiornamenti di prodotto e sistema.

<figure class="help-screenshot"><a href="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp" alt="Procedura dei gruppi di notifiche per 14 argomenti definiti dal server, eccezioni obbligatorie e due attivazioni annidate in File activity." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>I gruppi padre silenziano gli eventi facoltativi annidati, mentre le voci obbligatorie del catalogo restano segnalate. <a href="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Apri le impostazioni delle notifiche e scorri fino a **Di cosa vuoi essere informato**.
2. Disattiva il gruppo generale che produce messaggi facoltativi indesiderati. Un gruppo disattivato blocca tutte le opzioni facoltative annidate.
3. In **File activity**, configura le scelte più specifiche **Uploads to your workspace** e **Daily activity summary**, se mostrate. Entrambe sono disattivate per impostazione predefinita e vanno attivate separatamente.
4. Leggi ogni nota sulle notifiche sempre attive prima di presumere che il gruppo sia silenzioso. Le voci obbligatorie ignorano l’interruttore del gruppo.
5. Riapri le impostazioni per confermare il valore effettivo del server, poi prova un evento del gruppo modificato.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Area notifiche del profilo dosya con gruppi di eventi definiti dal server e avvisi sui file da attivare." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Leggi le descrizioni dei gruppi e le note obbligatorie prima di disattivare argomenti facoltativi. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

**Uploads to your workspace** raggruppa un riepilogo per cartella ogni ora quando altre persone aggiungono file. **Daily activity summary** conta ogni mattina le ridenominazioni e gli spostamenti di ieri. Disattivare File activity li sopprime anche se la relativa opzione è attiva; riattivare il gruppo non li attiva automaticamente.

Le scelte di gruppo salvate prevalgono sui valori predefiniti per canale dei tipi ordinari. Gli interruttori generali dei canali decidono comunque se un evento consentito usa invio nell’app, email o push. Le email obbligatorie restano l’eccezione indicata.

## Risultato previsto

Si fermano solo gli eventi facoltativi del gruppo disattivato. Gli altri gruppi mantengono i loro valori, le opzioni annidate sui file mantengono stati corretti e gli avvisi obbligatori restano identificati dalla nota fornita dal server.

## Risoluzione dei problemi

**Un interruttore secondario è disabilitato.** Il gruppo padre è disattivo. Attivalo prima di cambiare l’opzione più specifica.

**I caricamenti non generano ancora notifiche dopo aver attivato File activity.** Attiva **Uploads to your workspace**; l’attivazione del gruppo non supera la disattivazione predefinita di quel tipo.

**È comunque arrivato un avviso obbligatorio.** È previsto per una voce obbligatoria del catalogo. Consulta la nota del gruppo e la guida ai canali per capire quale modalità di invio si può disattivare.

## Guide correlate

- [Regolare i singoli argomenti delle notifiche](/account/notification-preferences)
- [Controllare l’invio di gruppi disattivati](/troubleshooting/notifications)
