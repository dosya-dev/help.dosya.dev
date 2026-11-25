---
{
  "articleId": "hc-workspace-member-verify-role-change",
  "locale": "it",
  "revision": 1,
  "title": "Verificare l'accesso dopo il cambio di ruolo di un membro",
  "summary": "Verifica l'accesso effettivo dopo il cambio di ruolo di un membro, considera il tempo di aggiornamento della cache dei permessi e controlla le capacità mantenute e rimosse.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-role-change",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, apps/api/src/lib/team/role-copy.ts e packages/test-harness/tests/roles-enforcement.int.test.ts. I ruoli in produzione non sono stati modificati.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "verificare cambio di ruolo membro spazio di lavoro",
    "ciclo di vita di un membro dello spazio di lavoro",
    "assistenza dosya",
    "archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "6c4936f8c3a9388a47c81990b87efd638d34130319980662f353dd0a5dfb7fae"
}
---
Quando il cambio di ruolo va a buon fine, l'appartenenza viene aggiornata subito, l'ancoraggio alla cartella viene mantenuto e la persona interessata riceve un avviso con il ruolo precedente, quello nuovo e i permessi persi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: indicatore del ruolo salvato, limite di cartella mantenuto, aggiornamento della cache entro un minuto e un'azione appena negata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verifica che la modifica del solo ruolo mantenga l'ambito, attendi l'aggiornamento e annota il rifiuto esatto per il permesso rimosso. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Procurati il ruolo precedente, il nuovo ruolo e l'elenco previsto dei permessi acquisiti o persi.
- Usa una sessione controllata del membro; non dedurre l'accesso solo dalla visibilità della navigazione.
- Attendi circa 60 secondi per le cache distribuite dei permessi e dell'appartenenza.

## Passaggi

1. Apri **Team** e verifica che la riga del membro mostri il nuovo ruolo desiderato.
2. Controlla che sotto il ruolo compaia **Intero spazio di lavoro** o il nome della cartella esistente; una modifica del solo ruolo non deve cancellarlo.
3. Chiedi al membro di aprire la notifica del cambio di ruolo e confrontare il ruolo precedente, quello nuovo e il riepilogo degli accessi persi con la modifica prevista.
4. Attendi fino a un minuto, poi ricarica tutte le schede dosya aperte o riconnetti il client del protocollo in prova.
5. Esegui un'azione appena consentita o volutamente mantenuta, usando un file o un link temporaneo se l'operazione ha effetti collaterali.
6. Prova a eseguire un'azione relativa a un permesso ora negato e annota il comando assente o il rifiuto esatto, senza ripetere tentativi distruttivi.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Riferimento per la verifica dopo il cambio di ruolo: vista team dello spazio di lavoro dosya con membri, ruoli e stati degli inviti." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Riferimento per la verifica dopo il cambio di ruolo: vista team dello spazio di lavoro dosya con membri, ruoli e stati degli inviti. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Interpretare il risultato

Il nome di un ruolo non dimostra che un'azione sia consentita. L'API legge la mappa effettiva dei permessi, mentre intervalli IP, orari attivi, limiti di utilizzo e restrizioni alle cartelle possono imporre ulteriori vincoli. I permessi delle pagine controllano inoltre l'accesso separatamente da quelli delle azioni.

Un altro responsabile autorizzato può ripristinare il ruolo in seguito, ma le azioni completate mentre era attivo un ruolo con più permessi non vengono annullate automaticamente.

## Risultato previsto

La riga in **Team**, la notifica e le verifiche nella sessione del membro concordano: le attività previste riescono, quelle rimosse non sono disponibili e il precedente limite di cartella resta attivo.

## Risoluzione dei problemi

**Un'azione consentita resta negata.** Controlla il permesso della pagina, l'ancoraggio alla cartella, le condizioni del ruolo e i limiti di utilizzo prima di modificare i permessi.

**Un'azione rimossa riesce ancora.** Attendi l'allineamento della cache, ricarica o riconnetti e verifica che la richiesta usi lo spazio di lavoro desiderato.

**Il membro non può ripristinare l'accesso.** Non può cambiare il proprio ruolo; un altro responsabile deve assegnargli un ruolo diverso tra quelli assegnabili.

## Guide correlate

- [Invitare un membro del team](/workspaces/invite-team)
- [Rimuovere un membro](/workspaces/member-removal)
