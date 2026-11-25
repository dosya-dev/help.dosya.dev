---
{
  "articleId": "hc-workspace-member-removal",
  "locale": "it",
  "revision": 1,
  "title": "Rimuovere un membro, uscire o eliminare uno spazio",
  "summary": "Scegli l’azione corretta: rimuovi un membro, esci, trasferisci la proprietà o completa la procedura protetta di eliminazione dello spazio di lavoro.",
  "category": "workspaces",
  "articleSlug": "member-removal",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminate le attuali finestre di rimozione in Team, l’area operazioni irreversibili nelle impostazioni e il componente di eliminazione protetta rispetto all’app web e all’API locali il 2026-10-12. Gli screenshot usano dati isolati; nessuna azione distruttiva inviata in produzione.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "rimuovere membro",
    "uscire spazio di lavoro",
    "eliminare spazio di lavoro",
    "trasferire proprietà",
    "eliminazione spazio di lavoro"
  ],
  "sourceRevision": 1,
  "sourceHash": "bc47a65ca7c82ee87c1b625557873d381b24ffbb949342392358dc8246f35220"
}
---
Scegli l’azione in base a chi deve uscire e se lo spazio di lavoro deve continuare a esistere. Rimuovere un membro mantiene lo spazio. Uscire toglie il tuo accesso. Eliminare lo spazio rimuove definitivamente file e dati correlati dopo una procedura di conferma protetta.

Se sei proprietario e vuoi solo uscire, trasferisci prima la proprietà a un altro membro.

## Prima di iniziare

- Scegli lo spazio di lavoro corretto e confermane il nome.
- Controlla caricamenti attivi, integrazioni, link condivisi e richieste di file appartenenti alla persona che esce o da lei gestiti.
- Decidi se un altro membro ha bisogno di un ruolo diverso, della proprietà o dell’accesso a una cartella prima dell’uscita.
- Esporta o sposta ciò che deve rimanere disponibile prima di eliminare lo spazio.
- Usa il registro attività per annotare il contesto se la modifica fa parte di una verifica degli accessi.

## Passaggi: rimuovi un altro membro

1. Apri **Team** e trova la persona in **Membri**.
2. Conferma indirizzo email, ruolo e ambito della cartella.
3. Scegli il comando di rimozione a destra della riga.
4. In **Rimuovi membro**, controlla il nome e l’avviso sulla perdita immediata dell’accesso.
5. Scegli **Rimuovi**.
6. Verifica che la persona non compaia più in **Membri**.
7. Controlla integrazioni, chiavi API, richieste di file in sospeso e responsabilità di proprietà che possono richiedere una pulizia separata.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-remove-member-dialog-2026-10-12.webp">
    <img src="/screenshots/workspace-remove-member-dialog-2026-10-12.webp" alt="Finestra di conferma Remove member di dosya per Maya Chen, con avviso della perdita immediata dell’accesso allo spazio di lavoro." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Controlla il nome del membro prima di scegliere Remove. La persona perde subito l’accesso allo spazio di lavoro. <a href="/screenshots/workspace-remove-member-dialog-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

Serve **Gestisci ruoli** per rimuovere un membro diverso dal proprietario. Il proprietario non può essere rimosso da Team.

## Passaggi: esci da uno spazio di lavoro

1. Apri **Impostazioni** per lo spazio di lavoro.
2. Nella navigazione delle impostazioni scegli **Azioni critiche**.
3. Trova **Esci dallo spazio di lavoro** e scegli **Esci**.
4. Leggi la conferma che perderai subito l’accesso a tutti i file dello spazio.
5. Scegli di nuovo **Esci** per confermare.

Un proprietario deve trasferire la proprietà prima di uscire. Se invece lo spazio deve essere dismesso, segui la procedura di eliminazione solo dopo averne esaminato gli effetti permanenti.

## Passaggi: trasferisci la proprietà

1. Apri **Impostazioni → Azioni critiche** come proprietario attuale.
2. Scegli **Trasferisci** accanto a **Trasferisci la proprietà**.
3. Scegli un membro esistente che non sia il proprietario.
4. Conferma il trasferimento.
5. Ricarica le impostazioni e verifica che la persona scelta sia proprietaria e il tuo account sia ora un membro ordinario.
6. Esci dallo spazio di lavoro solo dopo la conferma del trasferimento.

## Passaggi: elimina uno spazio di lavoro

1. Apri **Impostazioni → Azioni critiche** come proprietario.
2. Scegli **Elimina** accanto a **Elimina spazio di lavoro**.
3. Esamina l’anteprima: riporta il nome dello spazio di lavoro e i conteggi di file, spazio, cartelle e membri interessati.
4. Risolvi ogni impedimento. Se ci sono altri membri, devono essere rimossi o la proprietà gestita; un account deve conservare almeno uno spazio di lavoro.
5. Continua per richiedere il codice email a sei cifre.
6. Inserisci il codice inviato all’email del proprietario. Scade dopo 15 minuti.
7. Digita nuovamente il nome esatto dello spazio di lavoro.
8. Invia l’azione finale e attendi il completamento o la conferma della pulizia in attesa.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-danger-zone-2026-10-12.webp">
    <img src="/screenshots/workspace-danger-zone-2026-10-12.webp" alt="Danger zone nelle impostazioni dello spazio di lavoro dosya con azioni Transfer ownership, Leave workspace e Delete workspace." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Scegli Transfer, Leave o Delete secondo il risultato desiderato. L’eliminazione richiede verifica separata, conferma email e nome esatto. <a href="/screenshots/workspace-danger-zone-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Risultato previsto

Dopo la rimozione o l’uscita, l’account non può più aprire lo spazio di lavoro. Lo spazio e i membri rimanenti continuano a esistere.

Dopo il trasferimento, il membro scelto diventa proprietario e il precedente proprietario rimane membro ordinario finché non esce o viene rimosso.

Dopo l’accettazione dell’eliminazione, lo spazio di lavoro diventa indisponibile e la pulizia fisica può continuare in secondo piano. File, cartelle, membri, link di condivisione, richieste di file, commenti e cronologia delle versioni vengono rimossi definitivamente.

## Limiti ed effetti irreversibili

- Rimuovere un membro non elimina lo spazio di lavoro.
- Il proprietario non può essere rimosso né declassato dai controlli membri di Team.
- Un proprietario deve trasferire la proprietà prima di uscire.
- L’eliminazione è permanente e l’assistenza non può ripristinare i file eliminati.
- Gli altri membri bloccano l’eliminazione finché non vengono rimossi o la proprietà trasferita, secondo il caso.
- Un account non può eliminare il suo unico spazio di lavoro: creane prima un altro.
- Il codice viene inviato al proprietario e scade dopo 15 minuti.
- La conferma finale distingue maiuscole e minuscole nel nome esatto dello spazio di lavoro.
- Revocare un invito è diverso dal rimuovere un membro che ha accettato.

## Risoluzione dei problemi

**Manca il comando di rimozione.** Il tuo ruolo non ha **Gestisci ruoli**, la riga è la tua oppure la persona è il proprietario.

**Sono proprietario e non posso uscire.** Trasferisci prima la proprietà a un altro membro attuale. Se non c’è una persona adatta e i dati devono essere distrutti, controlla i requisiti di eliminazione.

**L’eliminazione è bloccata perché restano membri.** Torna in Team e rimuovi gli altri membri, oppure trasferisci la proprietà se un’altra persona deve conservare lo spazio di lavoro.

**L’eliminazione è bloccata perché è il mio unico spazio di lavoro.** Creane prima un altro. Un account deve sempre avere almeno uno spazio.

**L’email di eliminazione non è arrivata.** Controlla l’email dell’account del proprietario e la posta filtrata, poi richiedi un nuovo codice dopo il tentativo corrente. Non chiedere mai a un’altra persona di condividere il codice in un canale pubblico.

**Il nome finale non corrisponde.** Copia il nome dall’anteprima e inseriscilo esattamente, rispettando maiuscole e spazi.

## Domande frequenti

### Rimuovere un membro elimina i file che ha caricato?

La rimozione riguarda l’accesso, non elimina lo spazio di lavoro. Prima di rimuovere il membro, controlla le esigenze di proprietà e conservazione dei suoi file e delle sue integrazioni.

### Posso annullare l’uscita da uno spazio di lavoro?

Non puoi annullarla autonomamente. Un membro con permesso di invito deve invitarti di nuovo, nel rispetto delle regole e dei limiti dello spazio.

### L’assistenza può ripristinare uno spazio di lavoro eliminato?

No. La procedura indica che né l’utente né l’assistenza dosya possono recuperare i file.

## Guide correlate

- [Leggere attività e dettagli di controllo](/workspaces/activity)
- [Scegliere ruoli predefiniti e personalizzati](/workspaces/roles)
- [Invitare persone in uno spazio di lavoro](/workspaces/invite-team)
