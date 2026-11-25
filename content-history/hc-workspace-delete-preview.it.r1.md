---
{
  "articleId": "hc-workspace-delete-preview",
  "locale": "it",
  "revision": 1,
  "title": "Esaminare gli effetti dell’eliminazione di uno spazio",
  "summary": "Controlla conteggi e impedimenti prima di richiedere il codice email valido 15 minuti, evitando di eliminare irreversibilmente uno spazio per errore.",
  "category": "workspaces",
  "articleSlug": "workspace-delete-preview",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/web/src/components/delete-workspace-dialog.tsx, apps/api/src/pages/api/workspaces/[id]/delete-preview.ts, delete-request.ts, index.ts, workspace-operations/service.ts e ai test di eliminazione. Nulla è stato eliminato in produzione.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "anteprima eliminazione spazio di lavoro",
    "panoramica e membri spazio di lavoro",
    "eliminare spazio di lavoro cloud",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "f69cf57662db5f5e6987f22d611a3e4b1d0b6675a553d05e36e5305c8d339226"
}
---
L’anteprima è il primo passaggio non distruttivo della procedura di eliminazione in tre fasi di dosya. Conta i dati a rischio e indica gli impedimenti prima dell’invio di qualsiasi codice di conferma.

Solo il proprietario può aprire questa procedura. Un amministratore o un ruolo personalizzato non può eliminare lo spazio di lavoro, nemmeno con i permessi delle impostazioni. L’anteprima annullata non modifica nulla.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" alt="Sequenza di anteprima dell’eliminazione: conteggi, impedimenti, passaggio del codice email e conferma del nome esatto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fermati alla verifica per confrontare file, spazio, cartelle e persone. **Cancel** chiude la finestra senza inviare codici né eliminare contenuti. <a class="workflow-map-full" href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa conta l’anteprima

- **File eliminati definitivamente** include i file attivi e quelli ancora nel cestino.
- **Spazio liberato** è il totale in byte di quei file, mostrato in un’unità leggibile.
- **Cartelle rimosse** include la gerarchia di cartelle rimossa dall’eliminazione a cascata.
- **Membri del team che perderanno l’accesso** conta gli altri membri, escluso il proprietario che ha aperto la finestra.
- Vengono rimossi anche link di condivisione, richieste di file, commenti e cronologia delle versioni legati allo spazio di lavoro.

L’eliminazione è bloccata se rimane un altro membro o se questo è l’ultimo spazio di lavoro del proprietario. L’anteprima segnala **has_members** chiedendo di rimuovere i membri o trasferire la proprietà, e **last_workspace** chiedendo di creare prima un altro spazio di lavoro.

## Passaggi

1. Passa allo spazio di lavoro esatto da esaminare e apri **Impostazioni → Azioni critiche**.
2. Scegli **Elimina** accanto a **Elimina spazio di lavoro**. Non usare **Esci dallo spazio di lavoro** o **Trasferisci la proprietà** come alternative: hanno effetti diversi.
3. Attendi che termini **Counting what would be deleted…**. Se l’anteprima non riesce, usa l’errore mostrato e ricaricala invece di procedere a memoria.
4. Confronta nome dello spazio di lavoro, numero di file, totale in byte, numero di cartelle e di altri membri con il tuo inventario. I totali includono il cestino.
5. Leggi ogni impedimento in rosso. **Continua** resta disattivato finché l’anteprima non è caricata e l’elenco degli impedimenti non è vuoto.
6. Scegli **Annulla** se vuoi solo esaminare gli effetti. Non viene creato alcun codice email e lo spazio di lavoro resta disponibile.
7. Se vuoi eliminare lo spazio, prima esporta o copia tutto ciò che deve rimanere e verifica i byte a destinazione. Rimuovi gli altri membri e, se è l’ultimo spazio di tua proprietà, creane un altro.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Pagina Team dello spazio di lavoro per individuare gli altri membri che impediscono al proprietario di eliminarlo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Usa Team per risolvere l’impedimento **other members** prima di tornare a Danger zone. Se trasferisci la proprietà, il precedente proprietario non può più eliminare questo spazio di lavoro. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Se prosegui dopo l’anteprima

1. **Continua** richiede un codice a sei cifre all’email dell’account del proprietario. Il messaggio indica lo spazio di lavoro e ripete i numeri di file, dimensione e membri.
2. **Durata del codice e limiti di invio:** il codice scade dopo 15 minuti. Una nuova richiesta richiede 60 secondi di attesa; sono consentite al massimo cinque richieste di codici di eliminazione all’ora e ogni nuova richiesta invalida i codici precedenti non usati.
3. Inserire le sei cifre porta alla verifica del nome. Il server convalida il codice solo quando viene inviato **Elimina definitivamente**.
4. Digita il nome esatto dello spazio di lavoro. Un nome diverso viene rifiutato con **The workspace name you typed does not match.** senza consumare un tentativo del codice.
5. **Limite di tentativi:** ogni invio di sei cifre consuma un tentativo prima del confronto. Il quinto invalida il token e viene rifiutato anche se corretto; dopo, richiedi un nuovo codice.
6. **Elimina definitivamente** avvia la rimozione logica. Lo spazio di lavoro diventa subito indisponibile. La pulizia degli oggetti può proseguire in secondo piano; in tal caso l’interfaccia mostra **Eliminazione dello spazio di lavoro avviata**.

L’azione è irreversibile. File, cartelle, cestino, versioni, condivisioni, richieste di file, commenti e appartenenze non possono essere ripristinati dal proprietario né dall’assistenza dosya.dev. Le prove di controllo sono conservate separatamente per integrità forense.

## Risolvere impedimenti ed errori

**This workspace still has other members.** Rimuovi ogni membro diverso dal proprietario, oppure trasferisci la proprietà e lascia decidere al nuovo proprietario. Il server ricontrolla la condizione subito prima dell’eliminazione.

**This is your only workspace. Create another one first.** Crea un altro spazio di tua proprietà: essere membro dello spazio di un’altra persona non soddisfa il requisito.

**A code was just sent. Check your inbox, or wait a minute to request another.** Usa il messaggio più recente o attendi 60 secondi. Richieste ripetute invalidano i codici precedenti.

**Your confirmation code has expired. Request a new one.** Torna alla verifica e richiedi un altro codice dopo l’attesa.

**Workspace ownership or membership changed. Review the workspace and try again.** Il controllo atomico ha rilevato una modifica concorrente. Chiudi la finestra, ricarica l’anteprima e riconcilia i conteggi.

**Failed to delete workspace. Please try again.** L’operazione di eliminazione non è stata completata. Ricarica l’account: un nuovo tentativo restituisce la conferma esistente, in attesa o completata, senza avviare una seconda eliminazione.

## Risultato previsto

Se esamini solo l’anteprima, l’annullamento della finestra lascia intatti lo spazio di lavoro e tutte le risorse conteggiate. Se il proprietario completa tutti i controlli, lo spazio diventa inaccessibile, i dati non sono recuperabili e la pulizia in secondo piano può terminare dopo l’accettazione della richiesta.

## Guide correlate

- [Ruoli dello spazio di lavoro](/workspaces/roles)
- [Invitare membri del team](/workspaces/invite-team)
