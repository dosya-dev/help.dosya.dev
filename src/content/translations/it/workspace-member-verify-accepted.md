---
{
  "articleId": "hc-workspace-member-verify-accepted",
  "locale": "it",
  "revision": 1,
  "title": "Verificare un membro appena entrato nello spazio di lavoro",
  "summary": "Conferma che un invito sia diventato un'appartenenza attiva allo spazio di lavoro, verifica ruolo assegnato e ambito delle cartelle e prova l'accesso dalla sessione del destinatario.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-accepted",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/teams.tsx, apps/api/src/pages/api/invite/[token].ts, apps/api/src/pages/api/team.ts, apps/api/src/lib/notifications/catalog.ts e packages/test-harness/tests/team.int.test.ts. Nessun account di produzione è entrato in uno spazio di lavoro.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "verificare accettazione membro spazio di lavoro",
    "ciclo membro spazio di lavoro",
    "guida di dosya",
    "spazio di archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "bb6b2c246fd0b3f4aa13369abdedbf0d8e2e959f5c064c5df324a5f799545747"
}
---
L'accettazione riesce solo per l'account attivo la cui email corrisponde all'invito. Il server crea l'appartenenza e segna insieme l'invito come accettato, poi reindirizza alla panoramica.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: conteggi prima dell'accettazione, rimozione della riga in sospeso, riga completa del membro e prove di accesso consentito ed escluso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conferma l'accettazione sia nel team sia nella sessione del destinatario; la sola scomparsa della riga in sospeso non dimostra i permessi effettivi. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Chiedi al destinatario l'email dell'account usato, senza chiedere credenziali.
- Annota lo spazio di lavoro, il ruolo e l'eventuale limite alle cartelle previsti.
- Chi consulta il team ha bisogno di **Accedi al Team** e **Visualizza i membri del team**.

## Passaggi

1. Apri **Team** nello spazio di lavoro dell'invito e annota i conteggi attuali di **Membri** e **Inviti in attesa**.
2. Chiedi al destinatario di aprire l'invito dopo aver effettuato l'accesso con l'email esatta invitata e di scegliere il comando di accettazione.
3. Ricarica il team e verifica che l'email sia scomparsa da **Inviti in attesa**.
4. Trova la persona in **Membri** e conferma nome, email, ruolo e **Intero spazio di lavoro** o etichetta della cartella.
5. Apri il profilo del membro e controlla **Dal** e **Ultima attività**; **Nessuna attività** è valido prima della sua prima azione registrata.
6. Nella sessione del destinatario, prova un'azione consentita e una esclusa dopo aver ricaricato il client.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Riferimento per “Verificare un membro appena entrato nello spazio di lavoro”: vista del team dosya con membri, ruoli e stati degli inviti." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Verificare un membro appena entrato nello spazio di lavoro”: vista del team dosya con membri, ruoli e stati degli inviti. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa cambia con l'accettazione

Un'accettazione valida inserisce un'appartenenza, segna l'invito come accettato, registra `member_joined` e reindirizza a `/dashboard`. Proprietari e amministratori ricevono una notifica con persona, spazio di lavoro, ruolo e riepilogo dei permessi.

Una regola sul dominio o il limite di membri dello spazio di lavoro può rifiutare l'ingresso senza consumare l'invito. Se la persona era già membro, dosya segna l'invito come accettato e reindirizza senza creare un'appartenenza duplicata.

## Risultato previsto

Il team mostra un membro attivo con ruolo e ambito previsti, la riga in sospeso è scomparsa e le prove consentite e negate del destinatario corrispondono alla configurazione effettiva.

## Risoluzione dei problemi

**This invite was sent to … You’re logged in as ….** Esci e usa l'account destinatario; l'invito non può essere riassegnato.

**This invite has expired, been revoked, or already been accepted.** Chiedi a chi invita di controllare il team prima di creare un nuovo invito.

**La riga appare ma l'accesso non è aggiornato.** Attendi circa 60 secondi, ricarica e riprova prima di cambiare ruolo.

## Guide correlate

- [Invitare un membro del team](/workspaces/invite-team)
- [Rimuovere un membro](/workspaces/member-removal)
