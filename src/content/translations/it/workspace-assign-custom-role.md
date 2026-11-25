---
{
  "articleId": "hc-workspace-assign-custom-role",
  "locale": "it",
  "revision": 1,
  "title": "Assegnare un ruolo personalizzato a un membro dello spazio di lavoro",
  "summary": "Assegna un ruolo personalizzato esistente a un altro membro dello spazio di lavoro, non superare i permessi che puoi concedere e verifica l'accesso dopo l'aggiornamento delle cache.",
  "category": "workspaces",
  "articleSlug": "workspace-assign-custom-role",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/teams.tsx, apps/web/src/lib/role-grant.ts, apps/api/src/pages/api/team/members/[id].ts e packages/test-harness/tests/roles-enforcement.int.test.ts. Nessun membro è stato modificato in produzione.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "assegnare ruolo personalizzato spazio di lavoro",
    "ruoli personalizzati spazio di lavoro",
    "assistenza dosya",
    "archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "d76ebfc99d27bf174ae1a9bc334750068a738d4526dd2180ec3e811ac0ca42ab"
}
---
Assegnare un ruolo personalizzato sostituisce la mappa dei permessi del membro, ma conserva un eventuale limite di cartella. Chi esegue l'azione deve avere **Gestisci ruoli** e tutti i permessi concessi dal ruolo scelto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: scelta del membro idoneo, verifica dei permessi e delle condizioni, conferma Role updated e prova delle azioni consentite e negate nella sessione del membro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Assegna solo un ruolo con permessi che puoi concedere, poi prova un'operazione consentita e una negata nella sessione del membro. <a class="workflow-map-full" href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Apri **Team** nello spazio di lavoro desiderato e identifica il membro per nome ed email.
- Esamina prima il ruolo personalizzato in **Existing roles**; il nome da solo non ne descrive i permessi.
- Assicurati che un'altra persona fidata conservi **Gestisci ruoli** se questa assegnazione rimuove l'accesso amministrativo.

## Passaggi

1. Trova la persona in **Membri** e verifica che la riga non sia quella del proprietario attuale né quella contrassegnata con **tu**.
2. Esamina i permessi attivi, le condizioni di accesso e i limiti di utilizzo del ruolo in **Visualizza i permessi del ruolo**.
3. Apri **Role for _member name_** e scegli il ruolo personalizzato; le opzioni che concedono più permessi di quanti ne possiedi non sono disponibili.
4. Attendi **Ruolo aggiornato**, che conferma l'assegnazione del ruolo scelto al membro.
5. Chiedi al membro di ricaricare dosya; le cache distribuite di appartenenza e permessi possono richiedere circa 60 secondi per aggiornarsi.
6. Nella sua sessione, esegui un'operazione consentita e tentane una volutamente negata senza usare dati reali dei clienti.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Schermata di riferimento per l'assegnazione di un ruolo personalizzato a un membro: editor dei ruoli di dosya con i permessi dello spazio di lavoro prima dell'assegnazione." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Schermata di riferimento per l'assegnazione di un ruolo personalizzato a un membro: editor dei ruoli di dosya con i permessi dello spazio di lavoro prima dell'assegnazione. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Effetti dell'assegnazione

La modifica del ruolo non permette di assegnare **Proprietario**, modificare la tua riga o declassare il proprietario attuale. Per trasferire la proprietà usa il comando dedicato. Un aggiornamento del solo ruolo lascia invariato **Limita a una cartella**, quindi valgono sia i permessi del ruolo sia la sottostruttura di cartelle.

Il membro interessato riceve una notifica del cambio di ruolo con il ruolo precedente, quello nuovo e i permessi persi. Un altro responsabile che rispetti lo stesso limite di concessione può annullare la modifica.

## Risultato previsto

La riga Team mostra il ruolo personalizzato, il membro rimane entro eventuali limiti di cartella precedenti, i comandi consentiti funzionano e l'operazione volutamente negata è assente o rifiutata.

## Risoluzione dei problemi

**You don’t have permission to manage this member.** Al tuo ruolo manca **Gestisci ruoli**.

**You don’t have permission to assign this role.** Il ruolo include almeno un permesso che non possiedi; usa un ruolo più limitato o chiedi al proprietario.

**L'accesso precedente funziona ancora.** Attendi circa un minuto, ricarica la sessione del membro e ripeti la verifica controllata.

## Guide correlate

- [Capire i ruoli](/workspaces/roles)
- [Cambiare il ruolo di un membro](/workspaces/workspace-change-role)
