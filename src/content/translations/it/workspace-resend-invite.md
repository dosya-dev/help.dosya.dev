---
{
  "articleId": "hc-workspace-resend-invite",
  "locale": "it",
  "revision": 1,
  "title": "Inviare di nuovo un invito allo spazio di lavoro",
  "summary": "Invia di nuovo un invito attivo, comprendi l’attesa di cinque minuti e verifica cosa riceve il destinatario senza prorogarne la scadenza.",
  "category": "workspaces",
  "articleSlug": "workspace-resend-invite",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente esaminato il 2026-10-14 rispetto a apps/web/src/pages/teams.tsx; alle API Team, di reinvio e accettazione; a apps/api/src/lib/workspace.ts; e ai test dell’attesa tra reinvii. Verificato localmente senza richiesta in produzione o email a un destinatario reale.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "inviare di nuovo invito spazio di lavoro",
    "reinviare invito team",
    "scadenza invito",
    "team spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "372a7c941bb7a210d489dfe30e86a6aa392283ae869be78ad5ae2ad5baaf0a0c"
}
---
Invia di nuovo un invito quando indirizzo e ruolo sono ancora corretti ma il destinatario non trova la prima email. dosya riusa lo stesso invito legato all’indirizzo e ne mantiene la scadenza originale: il reinvio è diverso dalla revoca e creazione di un nuovo invito.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" alt="Procedura di reinvio dalla pagina Team: destinatario, ruolo, link e scadenza restano invariati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’azione Resend invia di nuovo l’invito esistente lasciando invariati destinatario, ruolo assegnato, link di accettazione e scadenza. <a class="workflow-map-full" href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di inviare di nuovo

Apri lo spazio di lavoro previsto e scegli **Team**. Per caricare la pagina servono **Accedi al Team** e **Visualizza i membri del team**. Il reinvio richiede **Invita membri**; anche un ruolo personalizzato può eseguirlo se il permesso è abilitato.

La riga in **Inviti in attesa** mostra email del destinatario, mittente, conto alla rovescia della scadenza e ruolo assegnato. Non mostra l’ora dell’ultimo invio. Qui compaiono solo inviti attivi: un record accettato, revocato o scaduto viene rimosso dall’elenco.

Controlla email e ruolo prima di inviare. Il destinatario deve accedere con lo stesso indirizzo per accettare. Se indirizzo o ruolo è errato, scegli **Revoca** e crea un nuovo invito: **Invia di nuovo** non può modificarli.

## Passaggi

1. In **Team**, trova l’indirizzo sotto **Inviti in attesa**.
2. Leggi l’indicatore del ruolo e il conto alla rovescia **Scade tra** nella riga.
3. Scegli **Invia di nuovo** una volta. Durante la richiesta il pulsante è disattivato e mostra un indicatore di caricamento.
4. Cerca la notifica **Invito reinviato**, che indica che l’email di invito è stata inviata di nuovo all’indirizzo.
5. Chiedi al destinatario di aprire l’email dosya più recente e scegliere **Accetta l’invito** prima della scadenza mostrata.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Riga di invito in attesa nella pagina Team con indirizzo, mittente, scadenza, ruolo e controlli Copy link, Resend e Revoke." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Controlla la riga in attesa prima di scegliere Resend; Copy link è disponibile per inviare manualmente lo stesso URL di accettazione. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa riceve il destinatario

dosya invia un’altra email con nome dello spazio di lavoro, ruolo assegnato, link per accettare e rifiutare e scadenza esistente. Se l’indirizzo appartiene già a un account dosya, quell’account ha ricevuto anche l’invito originale come notifica nell’app con l’azione **Accetta l’invito** e una notifica push, se abilitata.

Il reinvio non azzera la durata di sette giorni stabilita con il primo invito. Mantiene anche token e ruolo. Tra invii consecutivi dello stesso invito devono trascorrere cinque minuti dall’invio originale o dall’ultimo reinvio riuscito.

Il reinvio non riserva un posto membro. Uno spazio di lavoro gratuito può ammettere al massimo cinque membri oltre al proprietario e dosya applica di nuovo il limite all’accettazione. Se lo spazio si riempie prima, l’accettazione restituisce **Free plan workspaces can have at most 5 members. Upgrade to add more.**

## Se il reinvio non riesce

- **This invite was just re-sent. Try again in N minutes.** Attendi la fine dei cinque minuti; fare clic più volte non abbrevia l’attesa.
- **This invite has expired. Send a new one.** Apri **Invita nello spazio di lavoro**, usa **Invito via email** e crea un nuovo invito. Il link scaduto non può essere riattivato.
- **This invite was already accepted** o **This invite was revoked** indica che l’invito salvato non può più essere inviato di nuovo. Aggiorna **Team** per caricare membri e righe in attesa attuali.
- **You don't have permission to resend invites** indica che al tuo ruolo manca **Invita membri**. Chi gestisce i ruoli deve aggiungere il permesso o effettuare il reinvio.
- **Email is not configured on this server** o **The email could not be sent. Try again later.** Non è stato registrato un reinvio riuscito. Riprova più tardi oppure usa **Copia il link** per inviare l’URL attivo tramite un altro canale.

La revoca è immediata e irreversibile. Il link revocato non accetta più utenti e un invitato con account dosya esistente riceve una notifica di ritiro nell’app. Dopo la revoca serve un nuovo invito.

## Risultato previsto

Il mittente vede **Invito reinviato**, il destinatario riceve una nuova email per lo stesso invito in attesa e la riga mantiene ruolo originale e conto alla rovescia della scadenza. Il reinvio viene registrato anche nell’attività degli inviti.

## Guide correlate

- [Ruoli dello spazio di lavoro](/workspaces/roles)
- [Invitare membri del team](/workspaces/invite-team)
