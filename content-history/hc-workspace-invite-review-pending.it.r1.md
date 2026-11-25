---
{
  "articleId": "hc-workspace-invite-review-pending",
  "locale": "it",
  "revision": 1,
  "title": "Controllare tutti gli inviti in sospeso",
  "summary": "Esamina ogni invito in sospeso allo spazio di lavoro, individua accessi imprevisti e revoca o sostituisci i link legati all’email prima che vengano accettati.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-review-pending",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente il 2026-10-14 rispetto all’interfaccia dell’elenco Team, alle route di elenco e accettazione degli inviti, alle notifiche di revoca, ai controlli dei permessi e ai test del ciclo di vita degli inviti. Nessun link di invito in produzione aperto.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "controllo inviti in sospeso spazio di lavoro",
    "sicurezza inviti spazio di lavoro",
    "verifica inviti in sospeso",
    "spazio di archiviazione cloud team"
  ],
  "sourceRevision": 5,
  "sourceHash": "47c6104b1ee3d12045ee7a0682ccf6d90b776bc08dd380a3697b819371a317b1"
}
---
Una verifica periodica degli inviti individua accessi che non sono ancora diventati appartenenze. Considera ogni link attivo una credenziale in attesa: può aggiungere la persona destinataria con il ruolo preselezionato fino alla scadenza di sette giorni o alla revoca da parte di un amministratore.

<figure class="help-screenshot"><a href="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp" alt="Procedura di controllo sicurezza: confrontare ogni invito in sospeso con persona, ruolo, mittente e scadenza approvati." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confronta l’intero elenco degli inviti attivi, poi ritira ogni riga che non corrisponde più a una richiesta di accesso approvata. <a href="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prepara la verifica

Usa un account con **Accedi al Team** e **Visualizza i membri del team** per aprire **Team**. Per annullare o riemettere personalmente l’accesso, lo stesso account deve avere **Invita membri**. Verifica l’indicatore dello spazio di lavoro prima di registrare i risultati, soprattutto se appartieni a più spazi.

Raccogli destinatario approvato, ruolo previsto, responsabile della richiesta e periodo di accesso necessario dai documenti relativi a personale o fornitori. Il prodotto mostra mittente e durata residua, ma non può decidere se la richiesta sia ancora valida.

Un invito via email è legato all’identità. Durante l’accettazione, dosya confronta l’email dell’account attivo con quella invitata. Se non corrispondono, restituisce **This invite was sent to _invited address_. You're logged in as _current address_. Please log in with the correct account.**

## Passaggi

1. Annota il numero **Inviti in sospeso · N** per rilevare aggiunte o rimozioni durante la verifica.
2. Confronta ogni email in **Inviti in sospeso** con una persona attualmente approvata.
3. Confronta **Invitato da** con il richiedente previsto. Verifica **Sconosciuto** o un mittente sconosciuto prima di lasciare il link attivo.
4. Esamina il ruolo a livello di permessi. Per un ruolo personalizzato, apri la vista dei permessi in sola lettura e controlla accessi a pagine, file, condivisione, team e protocolli.
5. Leggi **Scade tra**. Lascia attivo un invito prossimo alla scadenza solo se la persona deve ancora entrare.
6. Revoca gli inviti con indirizzi errati o ruoli eccessivi, quelli per collaboratori esterni non più presenti e le richieste duplicate o non spiegate.
7. Aggiorna **Team** e confronta il nuovo numero di inviti in sospeso con l’elenco approvato.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Elenco degli inviti in sospeso dello spazio di lavoro con indirizzi, ruoli, scadenze e controlli per la verifica degli accessi." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La verifica termina quando ogni invito visibile corrisponde a una richiesta di accesso attuale e approvata con il ruolo corretto. <a href="/screenshots/workspace-pending-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Correggi un problema

Scegli **Revoca** e conferma la finestra se un campo non modificabile è errato. La revoca è immediata e irreversibile; il vecchio URL non può essere riattivato. Quando il record indesiderato lascia l’elenco attivo, crea un nuovo invito email con indirizzo o ruolo corretto.

Usa **Invia di nuovo** solo per una richiesta valida il cui destinatario non ha visto il messaggio. L’operazione non può prorogare la scadenza ed è limitata a una volta ogni cinque minuti per invito. **Copia il link** è utile per un invio manuale controllato, ma espone lo stesso URL attivo utilizzabile da chi lo possiede: invialo solo al destinatario approvato.

Non si può creare un duplicato attivo per la stessa email nello stesso spazio di lavoro. dosya segnala **An invite is already pending for this email**. Se la persona è già entrata, l’endpoint di creazione risponde **This person is already a member**; controlla il suo ruolo invece di inviare un altro invito.

Dopo la revoca, un indirizzo invitato associato a un account esistente riceve una notifica di annullamento nell’app. Chi non è utente non riceve un messaggio separato. Registra approvazione e prove della tua organizzazione fuori da dosya se la tua regola di controllo degli accessi lo richiede; la pagina Team mostra lo stato attuale del prodotto, non un’attestazione di conformità.

## Risultato previsto

Il numero aggiornato di inviti in sospeso coincide con l’elenco approvato, ogni riga attiva ha un destinatario autorizzato e un ruolo con i permessi minimi necessari e gli URL revocati smettono subito di funzionare.

## Guide correlate

- [Controllare gli inviti in sospeso](/workspaces/workspace-pending-invites)
- [Usare i link di invito](/workspaces/invite-links)
