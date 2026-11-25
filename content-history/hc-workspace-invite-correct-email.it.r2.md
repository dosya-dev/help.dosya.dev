---
{
  "articleId": "hc-workspace-invite-correct-email",
  "locale": "it",
  "revision": 2,
  "title": "Correggere un invito allo spazio di lavoro inviato all’email sbagliata",
  "summary": "Revoca l’invito in sospeso errato, verifica che il vecchio link non sia utilizzabile e crea un nuovo invito con l’indirizzo e il ruolo desiderati. Configura l’accesso alle cartelle separatamente dopo che il destinatario si è unito allo spazio di lavoro.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-correct-email",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Pagina web Team, controlli degli inviti in sospeso, API di revoca, creazione degli inviti e verifiche dei permessi esaminati rispetto al codice locale e ai test pertinenti il 2026-10-14. L’interfaccia attuale non modifica direttamente l’indirizzo di un destinatario in sospeso. Gli screenshot usano dati isolati dello spazio di lavoro.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "email errata invito spazio di lavoro",
    "correggere indirizzo invito team",
    "revocare invito dosya",
    "invito sicuro spazio di lavoro",
    "invitare membro corretto"
  ],
  "sourceRevision": 2,
  "sourceHash": "6dcb7161213389184bde8904e83a1f5b6bb2ddbc3a2b2018acd5d016ac849083"
}
---
Non puoi modificare direttamente l’indirizzo del destinatario di un invito dosya in sospeso. Se è stato inviato all’email sbagliata, revocalo prima di crearne uno sostitutivo per l’indirizzo verificato. Così eviti che entrambi gli indirizzi dispongano di link di accesso validi.

## Prima di iniziare

- Verifica lo spazio di lavoro attivo in cima alla barra laterale.
- Ottieni l’indirizzo desiderato tramite una conversazione affidabile con il destinatario.
- Annota il ruolo e l’eventuale limite di accesso alle cartelle da assegnare alla persona.
- Considera gli URL di invito copiati come credenziali di accesso fino alla scadenza, all’accettazione o alla revoca.

## Passaggi: revocare l’invito errato

1. Apri **Team** nello spazio di lavoro desiderato.
2. In **Inviti in attesa**, individua l’email errata. Confronta mittente, ruolo e scadenza per non revocare un invito con un nome simile.
3. Scegli **Revoca** su quella riga.
4. In **Revoca l’invito**, leggi l’indirizzo mostrato e conferma l’azione.
5. Attendi **Invito revocato** e verifica che la riga scompaia dagli inviti in sospeso.
6. Se il vecchio link è stato copiato o inviato altrove, aprilo in una finestra privata. Non deve più consentire l’accettazione dell’invito.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Pagina Team di dosya con inviti in sospeso, email dei destinatari, ruoli e comandi degli inviti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Confronta l’indirizzo errato e il ruolo in <strong>Pending invites</strong> prima della revoca. <a href="/screenshots/workspace-pending-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Creare l’invito corretto

1. Scegli **Invita nello spazio di lavoro**.
2. Inserisci esattamente l’indirizzo email verificato.
3. Scegli il ruolo desiderato. Configura l’eventuale limite di accesso alle cartelle separatamente, dopo che il destinatario si è unito allo spazio di lavoro.
4. Invia l’invito e verifica che appaia una nuova riga per l’indirizzo corretto.
5. Chiedi al destinatario di confermare il nome dello spazio di lavoro e il ruolo prima di accettare.

<figure class="help-screenshot"><a href="/screenshots/workspace-invite-2026-10-10.webp"><img src="/screenshots/workspace-invite-2026-10-10.webp" alt="Finestra di invito allo spazio di lavoro dosya con campi email e ruolo." width="454" height="508" loading="lazy" decoding="async" /></a><figcaption>Ricontrolla email e ruolo sostitutivi prima di inviare il nuovo invito. <a href="/screenshots/workspace-invite-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

L’invito errato è revocato e non può essere accettato tramite il vecchio URL. Tra gli inviti in sospeso compare un invito sostitutivo per l’indirizzo desiderato con il ruolo corretto.

## Limiti e dettagli importanti

- Revocare un invito non rimuove un account che lo ha già accettato. Controlla separatamente **Membri**.
- Un ruolo personalizzato può invitare o revocare solo se dispone del permesso `invite_members`.
- Se l’indirizzo errato appartiene a un utente dosya esistente, questi può ricevere una notifica di revoca nel prodotto.
- La scadenza non corregge l’indirizzo; revoca subito l’invito se la persona sbagliata può accedere alla casella di posta.

## Risoluzione dei problemi

**L’indirizzo errato è già membro.** Controlla la riga del membro, l’accesso alle cartelle e l’attività, poi segui la procedura di rimozione del membro se l’accesso non era previsto.

**La revoca non è disponibile o viene rifiutata.** Verifica lo spazio di lavoro e il tuo permesso di invito. Chiedi al proprietario o a un amministratore autorizzato di revocarlo.

**Anche l’invito corretto sembra errato.** Revocalo prima dell’accettazione e verifica l’indirizzo fuori da dosya.

## Guide correlate

- [Controllare gli inviti in sospeso](/workspaces/workspace-pending-invites)
- [Creare e gestire i link di invito](/workspaces/invite-links)
- [Impostare l’accesso alle cartelle per i membri](/workspaces/folder-access)
