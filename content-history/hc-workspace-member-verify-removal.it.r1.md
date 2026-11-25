---
{
  "articleId": "hc-workspace-member-verify-removal",
  "locale": "it",
  "revision": 1,
  "title": "Verificare la rimozione di un membro",
  "summary": "Verifica che un ex membro non abbia più accesso allo spazio di lavoro, controlla i link ancora attivi e comprendi gli effetti irreversibili della rimozione.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-removal",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminato localmente il 2026-10-14 rispetto a apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, apps/api/src/lib/upload-request/departure.ts e packages/test-harness/tests/team.int.test.ts. Non è stato rimosso alcun membro in produzione.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "verificare rimozione membro spazio di lavoro",
    "ciclo di vita membro spazio di lavoro",
    "guida dosya",
    "archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "64fef70408fb546522ac776dbe382fc7ee55df60a40fc2c8007432bc29658920"
}
---
La rimozione elimina l’appartenenza del membro e ne invalida la cache, ma i link di condivisione che ha creato restano attivi. Preferiti, gruppi e richieste di file aperte vengono trattati con operazioni di pulizia separate, senza garanzia di riuscita.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" alt="Schema della rimozione in quattro passaggi: membro non proprietario, controllo di link e richieste, conferma Member removed, verifica di sessione negata e pulizia." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La rimozione termina subito l’appartenenza. Verifica la pulizia delle richieste di file, non garantita, e revoca separatamente gli URL di condivisione o richiesta ancora attivi. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Per rimuovere un’altra persona serve **Gestisci ruoli**. Un membro può rimuovere sé stesso.
- Non puoi rimuovere l’attuale proprietario prima di aver trasferito la proprietà.
- Annota prima i link di condivisione e le richieste di file importanti: l’eliminazione dell’appartenenza non è reversibile.

## Passaggi

1. Apri **Team**, individua la persona per nome e indirizzo email e verifica che non sia il proprietario dello spazio di lavoro.
2. Controlla i suoi link di condivisione attivi e le richieste di file aperte prima di scegliere il comando di rimozione.
3. Scegli il pulsante di rimozione e rileggi il nome nella finestra **Rimuovi membro**.
4. Conferma **Rimuovi** e attendi **Membro rimosso — Non ha più accesso a questo spazio di lavoro.**
5. Ricarica Team e verifica che la persona non compaia più in **Membri** e che gli amministratori interessati ricevano l’attività o l’avviso di rimozione.
6. Dalla sessione dell’ex membro, verifica che lo spazio di lavoro non sia disponibile. Poi verifica che le richieste di file create da quella persona siano revocate e chiudi manualmente gli URL di richiesta o condivisione ancora attivi.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Riferimento per la verifica della rimozione: pagina Team dello spazio di lavoro dosya con membri, ruoli e stati degli inviti." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Riferimento per la verifica della rimozione: pagina Team dello spazio di lavoro dosya con membri, ruoli e stati degli inviti. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Effetti permanenti e risorse ancora attive

La riga di appartenenza viene eliminata subito e non può essere ripristinata. Per tornare serve un nuovo invito o l’accettazione di un link. Dopo l’eliminazione si tenta di rimuovere preferiti, gruppi di cartelle e richieste di file create dal membro. Gli errori di pulizia vengono ignorati perché la rimozione dell’accesso è già definitiva: un amministratore deve quindi verificare che non restino richieste aperte.

I file esistenti restano nello spazio di lavoro. I link di condivisione creati dalla persona restano attivi e il loro numero compare nell’avviso per gli amministratori. La sola rimozione non revoca quindi i link.

## Risultato previsto

L’ex membro non compare più in Team e non può riaprire lo spazio di lavoro. Ogni richiesta di file rimasta viene verificata e revocata, mentre i link di condivisione mantenuti intenzionalmente vengono documentati.

## Risoluzione dei problemi

**Impossibile rimuovere il proprietario dello spazio di lavoro. Trasferisci prima la proprietà.** Completa il trasferimento prima di riprovare.

**Non hai il permesso di rimuovere membri.** Chiedi a chi dispone di **Gestisci ruoli**.

**Un URL pubblico si apre ancora.** La rimozione del membro lascia attivi i link di condivisione. Se non vuoi mantenere l’accesso, revoca il link specifico da Condivisi.

**Una richiesta di file dell’ex membro accetta ancora caricamenti.** La pulizia dopo la rimozione non è garantita. Apri **Richieste di file**, individua le richieste create da quell’account e revoca ogni URL rimasto attivo.

## Guide correlate

- [Invitare un membro del team](/workspaces/invite-team)
- [Rimuovere un membro](/workspaces/member-removal)
