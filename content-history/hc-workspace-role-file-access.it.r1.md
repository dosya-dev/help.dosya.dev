---
{
  "articleId": "hc-workspace-role-file-access",
  "locale": "it",
  "revision": 1,
  "title": "Concedi l’accesso ai file con un ruolo personalizzato",
  "summary": "Configura i permessi per file, cartelle e pagine in un ruolo personalizzato, poi prova navigazione, caricamento, download, rinomina ed eliminazione senza concedere accessi eccessivi.",
  "category": "workspaces",
  "articleSlug": "workspace-role-file-access",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/role-create.tsx, apps/api/src/lib/permissions.ts, apps/web/src/hooks/use-files-listing.ts, packages/test-harness/tests/files.int.test.ts e packages/test-harness/tests/folders-crud.int.test.ts. Nessun ruolo modificato in produzione.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "ruolo spazio di lavoro accesso file",
    "ruoli personalizzati spazio di lavoro",
    "assistenza dosya",
    "archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "7fd63c9b6e5d00a380a55d8add2f2a1e8c9677271d6acc0f377c8616763a727b"
}
---
L’accesso ai file richiede sia l’accesso alla pagina sia i permessi per le singole azioni. **Accedi a File** apre il browser dei file, ma non consente automaticamente di caricare, scaricare, rinominare, creare cartelle o eliminare.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: accesso alla pagina, operazioni separate su file e cartelle, eliminazione dei propri elementi o di tutti gli elementi e prova di un’azione negata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Concedi esplicitamente l’accesso alla pagina e a ogni operazione necessaria, poi prova i limiti delle azioni distruttive su contenuti temporanei. <a class="workflow-map-full" href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Per modificare il ruolo serve **Gestisci ruoli** e puoi attivare solo i permessi che già possiedi.
- Usa un membro di prova e una struttura di file temporanea. Gli ancoraggi delle cartelle, gli elementi nascosti, i blocchi e le condizioni del ruolo continuano ad applicarsi.
- Distingui tra **Elimina i tuoi file** e **Elimina qualsiasi file**.

## Passaggi

1. Apri il ruolo personalizzato in **Modifica il ruolo personalizzato** e scorri fino a **File**, **Cartelle** e **Accesso alle pagine**.
2. Attiva **Accedi a File** se il membro deve navigare nella pagina dei file.
3. Scegli tra **Carica file**, **Scarica file**, **Rinomina file**, **Crea cartelle** e **Rinomina cartelle** in base alle attività da svolgere.
4. Attiva **Elimina i tuoi file** solo per i contenuti creati dalla persona oppure **Elimina qualsiasi file** solo per affidare la pulizia a persone fidate.
5. Scegli **Salva modifiche**, attendi **Ruolo aggiornato**, poi ricarica la sessione del membro di prova dopo l’aggiornamento della cache.
6. Prova la navigazione e ogni operazione prevista, poi tenta un’azione negata su contenuti temporanei per verificare che venga rifiutata.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Riferimento per concedere l’accesso ai file con un ruolo personalizzato: editor dei ruoli di dosya con i permessi dello spazio di lavoro prima dell’assegnazione." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Riferimento per concedere l’accesso ai file con un ruolo personalizzato: editor dei ruoli di dosya con i permessi dello spazio di lavoro prima dell’assegnazione. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Controlli indipendenti

**Accedi a Caricamenti** controlla separatamente l’accesso alla pagina di caricamento. **Blocca file e cartelle** e **Nascondi file e cartelle** sono permessi amministrativi che non derivano dall’accesso ai file. Per usare i protocolli serve anche **Usa WebDAV**, **Usa il gateway S3** o **Accesso SFTP**.

Modificare un ruolo condiviso cambia l’accesso di i membri a cui è assegnato. Rimuovere un permesso non annulla le operazioni sui file già caricati, rinominati, condivisi o spostati nel cestino.

## Risultato previsto

Il membro può accedere solo alle pagine previste ed eseguire solo le operazioni scelte su file e cartelle; i controlli per le azioni distruttive o amministrative restano assenti oppure le azioni vengono rifiutate.

## Risoluzione dei problemi

**File non è disponibile.** Attiva **Accedi a File** oltre ai permessi necessari per le singole azioni.

**Caricamento rifiutato nonostante Carica file.** Verifica **Accedi a Caricamenti** per il web, la quota dello spazio, le regole sui file, i limiti del ruolo e l’ambito della cartella.

**Elimina funziona solo su alcuni elementi.** **Elimina i tuoi file** dipende da chi ha caricato i file; usa **Elimina qualsiasi file** solo quando serve eliminare altri elementi.

## Guide correlate

- [Capire i ruoli](/workspaces/roles)
- [Cambiare il ruolo di un membro](/workspaces/workspace-change-role)
