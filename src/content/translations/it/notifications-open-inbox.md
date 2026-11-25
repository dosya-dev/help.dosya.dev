---
{
  "articleId": "hc-notifications-open-inbox",
  "locale": "it",
  "revision": 1,
  "title": "Aprire la posta in arrivo delle notifiche dosya",
  "summary": "Usa la campanella e la posta in arrivo completa, interpreta gli stati non letti e vuoti ed evita di rimuovere attività dell’account ancora necessarie.",
  "category": "account",
  "articleSlug": "notifications-open-inbox",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminato e convalidato il 2026-10-14 da apps/web/src/components/notifications/notification-bell.tsx, apps/web/src/components/notifications/notification-card.tsx, apps/web/src/stores/notifications.ts, apps/web/src/pages/notifications.tsx e apps/api/src/lib/notifications/query.ts. L’ispezione era di sola lettura e non ha aperto, letto o rimosso elementi da una posta in arrivo in produzione.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "notifiche aprire posta in arrivo",
    "posta in arrivo notifiche",
    "Guida di dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "be9cab11ecae0c927f61f951e2d68b6fe9c445d91470a5bedf2c34e53db4cdb4"
}
---
Il pannello della campanella mostra le attività recenti dell’account; **Vedi tutto** apre la posta in arrivo completa e suddivisa in pagine. Entrambe le viste uniscono le attività idonee dell’account autenticato, senza filtrare per lo spazio di lavoro selezionato.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp" alt="Percorso dalla campanella delle notifiche al pannello recente e alla posta in arrivo completa, dalla più recente." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Inizia dalla campanella per le attività recenti, poi usa il comando per vedere tutto quando ti serve la cronologia dell’account suddivisa in pagine. <a href="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Cosa mostra la campanella

Il comando ha l’etichetta **Notifiche**. L’indicatore mostra il totale non letto e limita il numero visibile a **99+**. Aprendolo, carica le voci recenti raggruppate in **Oggi** e **Prima** secondo il cambio di data locale del dispositivo.

Il pannello contiene **Segna tutte lette**, **Vedi tutto** e **Impostazioni**. **Segna tutte lette** azzera subito l’indicatore locale e segna come lette tutte le notifiche attuali dell’account, incluse le pagine più vecchie non caricate sullo schermo; non c’è un comando per ripristinare lo stato non letto. **Impostazioni** apre `/profile/notifications`.

Scegliere una scheda con una destinazione la segna come letta e apre il percorso salvato. Il pulsante **Chiudi** o un’azione di rimozione nella scheda elimina la voce dalla posta in arrivo senza possibilità di annullare. Controlla titolo, testo, autore e destinazione prima di rimuovere attività importanti di sicurezza, fatturazione o condivisione.

## Passaggi

1. Verifica l’account dal menu dell’avatar, poi scegli la campanella con etichetta accessibile **Notifiche**.
2. Attendi mentre il pannello indica **Caricamento…**. Se non ci sono voci idonee, mostra **Sei in pari.**
3. Controlla i punti dei non letti, i tempi relativi come **Proprio ora**, **5m**, **2h** o **3d** e il raggruppamento per giorno.
4. Scegli **Vedi tutto** per aprire `/notifications`.
5. Lascia caricare la pagina più recente. Se la pagina completa è vuota mostra **Ancora nessuna notifica.**
6. Scegli una notifica solo quando vuoi aprire la sua destinazione e segnarla come letta.
7. Usa **Carica altro** sotto una pagina non vuota quando restano voci idonee più vecchie.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Profilo di riferimento per associare la posta in arrivo all’utente dosya autenticato corretto." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La posta in arrivo riguarda l’utente, quindi uno stato vuoto inatteso può indicare che è attivo l’account sbagliato. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Se l’attività è assente

Controlla **Profilo → Notifiche** e verifica che **Nell’app** sia attivo. La richiesta della posta in arrivo nasconde i record rimossi, le voci personali scadute e le comunicazioni generali disattivate nelle preferenze del gruppo. Un errore temporaneo del riepilogo o dell’elenco conserva lo stato precedente del client: riconnettiti e riapri la campanella prima di cambiare impostazioni.

Aprire una delle due viste non segna da solo tutte le voci come lette. Solo la navigazione dalla scheda, **Segna tutte lette** o un’azione esplicita cambia lo stato.

## Risultato previsto

La campanella mostra il conteggio corrente dei non letti e le attività recenti idonee; **Vedi tutto** apre la cronologia dell’account dalla più recente, con etichette dei giorni e pagine. Lo stato di lettura o rimozione cambia solo usando il relativo comando.

## Guide correlate

- [Caricare le notifiche dosya meno recenti](/account/notifications-load-older)
- [Scegliere i gruppi di eventi da notificare](/account/notifications-event-groups)
- [Risolvere i problemi delle notifiche](/troubleshooting/notifications)
