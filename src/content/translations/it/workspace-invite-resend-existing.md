---
{
  "articleId": "hc-workspace-invite-resend-existing",
  "locale": "it",
  "revision": 1,
  "title": "Inviare di nuovo un invito in sospeso allo spazio di lavoro",
  "summary": "Invia di nuovo un invito attivo valido sette giorni senza cambiarne token, ruolo o scadenza, rispetta l'attesa di cinque minuti e verifica la riga in sospeso.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-resend-existing",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invites/[id]/resend.ts, apps/api/src/pages/api/team.ts e packages/test-harness/tests/team.int.test.ts. Nessuna email inviata in produzione.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-correct-email",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "reinviare invito spazio di lavoro",
    "email invito team in sospeso",
    "invito dosya non ricevuto",
    "evitare invito duplicato",
    "invito membro spazio di lavoro",
    "spazio di archiviazione cloud per team",
    "guida di dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "a9fa268d7503a47a25d27171a96c7dd4d78edd7c9c591b8a8e4ae7f1bed6876c"
}
---
Il reinvio usa lo stesso invito legato all'email e la scadenza residua. Invia un altro messaggio senza creare una seconda riga in sospeso, estendere la validità di sette giorni o cambiare il ruolo assegnato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: email esatta in sospeso, invito attivo, conferma Invite resent e accettazione dal messaggio più recente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Reinvia una volta la riga attiva esistente, conservando ruolo e scadenza, e chiedi al destinatario di usare l'email più recente con l'account corrispondente. <a class="workflow-map-full" href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Il tuo ruolo deve includere **Invita membri** e l'invio di email deve essere configurato.
- Controlla destinatario esatto, mittente dell'invito, ruolo e scadenza residua in **Inviti in attesa**.
- Chiedi al destinatario di controllare spam, quarantena e filtri prima di un altro invio.

## Passaggi

1. Apri **Team** e trova l'indirizzo email esatto in **Inviti in attesa**.
2. Leggi il ruolo e il valore **Scade tra**; un invito accettato, revocato o scaduto non può essere reinviato.
3. Scegli **Invia di nuovo** una volta su quella riga invece di creare un altro invito.
4. Attendi **Invite resent — The invitation email was sent to _address_ again.**
5. Verifica che la pagina contenga ancora una riga in sospeso con ruolo e scadenza originali.
6. Chiedi al destinatario di usare il messaggio più recente e accedere con lo stesso indirizzo email prima di accettare.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Elenco Pending invites nella pagina Team di dosya con destinatario, ruolo e comandi Copy link, Resend e Revoke." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Usa <strong>Resend</strong> sulla riga esistente verificata. Creare un altro invito non serve e può rendere più difficile il controllo degli accessi. <a href="/screenshots/workspace-pending-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Invio e tempi

Un'attesa di cinque minuti inizia con l'invio originale e ogni reinvio riuscito. Un tentativo prematuro restituisce **This invite was just re-sent. Try again in … minute(s).** Il server aggiorna `last_sent_at` solo dopo che l'email è stata inviata correttamente.

Il reinvio mantiene lo stesso URL e la stessa scadenza. **Copia il link** espone quell'URL utilizzabile da chi lo possiede e va usato solo tramite un canale diretto affidabile.

## Risultato previsto

dosya mostra **Invito reinviato**, rimane un solo record in sospeso e il destinatario può aprire l'invito invariato e legato all'email prima della scadenza originale.

## Risoluzione dei problemi

**This invite has expired. Send a new one.** Crea un nuovo invito dopo aver ricontrollato indirizzo e ruolo.

**The email could not be sent. Try again later.** L'invio è fallito e l'ora usata per l'attesa non è stata aggiornata; attendi prima di un nuovo tentativo controllato.

**Il destinatario vede un errore di email non corrispondente.** Deve accedere con l'indirizzo esatto invitato; il reinvio non cambia il destinatario.

## Guide correlate

- [Controllare gli inviti in sospeso](/workspaces/workspace-pending-invites)
- [Correggere un invito inviato all'email sbagliata](/workspaces/workspace-invite-correct-email)
- [Creare e controllare link di invito](/workspaces/invite-links)
