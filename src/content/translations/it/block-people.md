---
{
  "articleId": "hc-block-people",
  "locale": "it",
  "revision": 1,
  "title": "Bloccare o sbloccare una persona",
  "summary": "Smetti di vedere i commenti, i link condivisi e gli inviti agli spazi di lavoro di una persona in dosya, e annulla il blocco in seguito da Persone bloccate.",
  "category": "account",
  "articleSlug": "block-people",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/api/migrations/0542_user_blocks.sql, apps/api/src/lib/blocks.ts, apps/api/src/pages/api/me/blocks.ts, apps/api/src/pages/api/me/blocks/[id].ts, apps/api/src/lib/notifications/notify-event.ts, apps/api/src/pages/api/team/invite.ts, apps/api/src/pages/api/shares/with-me.ts, apps/api/src/pages/api/comments/index.ts, apps/mobile/src/moderation/useBlockPerson.tsx, apps/mobile/app/{blocked-people,comments,notifications}.tsx, apps/mobile/app/shares/index.tsx, apps/mobile/app/(tabs)/settings.tsx, apps/desktop/src/renderer/components/safety/BlockConfirmDialog.tsx, apps/desktop/src/renderer/components/settings/BlockedPeopleSection.tsx, apps/desktop/src/renderer/pages/{ProfilePage,SharedLinksPage,NotificationsPage}.tsx e i cataloghi en.json dell’app mobile e dell’app desktop. L’app web non ha l’azione Blocca né la pagina Persone bloccate. Non provato in produzione.",
  "related": [
    "hc-report-content",
    "hc-invite-team",
    "hc-notification-troubleshoot",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "bloccare una persona",
    "bloccare un utente",
    "sbloccare",
    "persone bloccate",
    "bloccare il mittente",
    "non ricevere più inviti",
    "nascondere i commenti di qualcuno",
    "bloccare un invito allo spazio di lavoro"
  ],
  "sourceRevision": 1,
  "sourceHash": "6b5a3bddce45a52ee5a9c8a9b5a381ab249d4da97f93eeed20d973fba5c2dc92"
}
---
Il blocco impedisce a una persona di raggiungerti in dosya. Non vedi più i suoi commenti, i link che condivide con te e i suoi inviti agli spazi di lavoro, e non ricevi notifiche né email causate dalle sue azioni. La persona non riceve alcun avviso. Puoi bloccare e sbloccare nell’app dosya per telefono e nell’app desktop.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/block-people-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/block-people-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano l’opzione Blocca su un commento, la finestra Confermi?, l’elenco Persone bloccate e il pulsante Sblocca." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il blocco vale in una sola direzione e non viene notificato. Lo annulli dall’elenco Persone bloccate. <a class="workflow-map-full" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Dove trovare Blocca

- **Su un commento:** nell’app per telefono tocca **Altre azioni** accanto al commento di un’altra persona e scegli **Blocca** seguito dal suo nome. Nell’app desktop usa l’icona di blocco accanto al suo commento nel pannello dei dettagli del file.
- **Su un link condiviso:** scegli **Blocca mittente** dal menu del link in **Condivisi con me** (telefono) oppure con l’icona nella scheda **Con me** della pagina **Condivisi** (desktop).
- **Su un invito a uno spazio di lavoro:** seleziona **Blocca questa persona** sull’invito tra le tue notifiche.

## Cosa cambia con il blocco

- I suoi commenti spariscono per te dalle discussioni dei file, insieme alle risposte sotto di essi.
- I link che ha condiviso con te escono dal tuo elenco dei file condivisi con te.
- I suoi inviti agli spazi di lavoro non ti arrivano più. Per lei l’invito risulta comunque inviato.
- Non ricevi notifiche ed email generate dalle sue azioni, come caricamenti o condivisioni.

Il blocco non rimuove nessuno da uno spazio di lavoro di cui fate parte entrambi, e i suoi file restano visibili in File. Per farla rimuovere, chiedi al proprietario dello spazio di lavoro o a un amministratore. Per segnalare qualcosa di dannoso, inoltre, [segnalalo](/account/report-content).

## Passaggi

1. Apri il commento, il link condiviso o l’invito della persona che vuoi bloccare.
2. Scegli **Blocca** seguito dal suo nome, **Blocca mittente** o **Blocca questa persona**.
3. Leggi la finestra **Confermi?**, che spiega che non vedrai più i suoi commenti, le sue condivisioni o i suoi inviti, poi seleziona **Blocca**.
4. Per annullare il blocco sul telefono, apri **Impostazioni** e seleziona **Persone bloccate** in **Preferenze**. Nell’app desktop, seleziona il tuo nome in fondo alla barra laterale e apri la scheda **Persone bloccate**.
5. Seleziona **Sblocca** accanto alla persona, poi conferma con **Sblocca** nella finestra.
6. Controlla che compaia il messaggio **Sbloccato** e che la persona non sia più nell’elenco.

## Risultato previsto

Dopo il blocco, l’app mostra **Bloccato** e i commenti o i link della persona spariscono dalla schermata in cui ti trovavi. Dopo lo sblocco, i suoi commenti, le sue condivisioni e i suoi inviti tornano visibili. Se non hai bloccato nessuno, l’elenco riporta **Nessuna persona bloccata** sul telefono o **Non hai bloccato nessuno.** nell’app desktop.

## Guide correlate

- [Segnalare un file, un commento o un link condiviso](/account/report-content)
- [Invitare persone in uno spazio di lavoro](/workspaces/invite-team)
- [Aprire la discussione dei commenti di un file](/files/comments-open-file-thread)
