---
{
  "articleId": "hc-workspace-member-add-folder-access",
  "locale": "it",
  "revision": 1,
  "title": "Aggiungere accesso a una cartella per un membro dello spazio di lavoro",
  "summary": "Limita un altro membro dello spazio di lavoro a una cartella attiva, comprendi l'ambito sulle diverse piattaforme e verifica il limite dopo l'aggiornamento delle cache distribuite.",
  "category": "workspaces",
  "articleSlug": "workspace-member-add-folder-access",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, packages/test-harness/tests/member-anchor.int.test.ts e packages/test-harness/tests/roles-enforcement.int.test.ts. Nessuna appartenenza in produzione è stata modificata.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "membro spazio di lavoro aggiungere accesso cartella",
    "ciclo membro spazio di lavoro",
    "guida di dosya",
    "spazio di archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "38c32e354d7487aa3e77735a0b5b8e891043ba8e48b188a8fc50f172130754bf"
}
---
**Limita a una cartella** limita un membro alla cartella e ai suoi discendenti su app web, sincronizzazione desktop, WebDAV e S3. I permessi del ruolo continuano a determinare le azioni consentite nel sottoalbero.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: membro idoneo, ancoraggio a una cartella attiva, conferma Folder access updated e prove dentro e fuori dal sottoalbero." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ancora il membro non proprietario a una cartella attiva, attendi la propagazione della cache e prova entrambi i lati su ogni piattaforma client utilizzata. <a class="workflow-map-full" href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- L'amministratore ha bisogno di **Accedi al Team**, **Visualizza i membri del team** e **Gestisci ruoli**.
- Il destinatario non può essere il proprietario dello spazio di lavoro né l'account che esegue l'azione.
- Scegli una cartella esistente, non nel cestino e nello stesso spazio di lavoro; spostarla o eliminarla in seguito può cambiare gli accessi del membro.

## Passaggi

1. Apri **Team**, trova il membro tramite email e verifica ruolo attuale e stato **Intero spazio di lavoro**.
2. Scegli il pulsante della cartella con suggerimento **Imposta l’accesso alle cartelle** sulla riga del membro.
3. In **Accesso alle cartelle**, scegli **Scegli cartella…**, naviga nello spazio di lavoro corrente e scegli la cartella attiva desiderata.
4. Leggi **Cosa cambia per questa persona**, poi scegli **Salva** e attendi **Accesso alle cartelle aggiornato**.
5. Chiedi al membro di ricaricare; le cache distribuite delle appartenenze possono impiegare circa 60 secondi per smettere di servire il vecchio ancoraggio.
6. Dalla sessione del membro, apri un elemento interno al sottoalbero e prova ad accedere a uno noto esterno su ogni piattaforma utilizzata.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Riferimento per “Aggiungere accesso a una cartella per un membro”: vista del team dello spazio di lavoro dosya con membri, ruoli e stati degli inviti." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Aggiungere accesso a una cartella per un membro”: vista del team dello spazio di lavoro dosya con membri, ruoli e stati degli inviti. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Ambito e ripristino

Il server rifiuta una cartella mancante o di un altro spazio con **Folder not found in this workspace**. Rifiuta anche **The workspace owner cannot be confined to a folder** e **You cannot limit your own folder access**.

Un membro limitato vede risultati circoscritti in panoramica, ricerca, condivisione, file, WebDAV, S3 e sincronizzazione desktop. Impostazioni dello spazio di lavoro, Team e registro completo delle attività non sono disponibili. Scegliendo **Pulisci** e salvando si ripristina l'accesso all'intero spazio di lavoro; il membro non può rimuovere da sé la limitazione dall'interno.

## Risultato previsto

La riga del team indica la cartella scelta, il contenuto interno segue i permessi del ruolo del membro e le risorse note fuori dal sottoalbero sono assenti o rifiutate su ogni piattaforma usata.

## Risoluzione dei problemi

**Update failed.** Ricarica il team e verifica che la cartella esista ancora e non sia nel cestino.

**Il membro vede ancora un elemento esterno.** Attendi circa un minuto, ricarica o riconnetti il client e ripeti il controllo esatto.

**Il membro ha perso più accessi del previsto.** Verifica ancoraggio della cartella e ruolo; la limitazione non concede mai permessi mancanti per file, pagine o protocolli.

## Guide correlate

- [Invitare un membro del team](/workspaces/invite-team)
- [Rimuovere un membro](/workspaces/member-removal)
