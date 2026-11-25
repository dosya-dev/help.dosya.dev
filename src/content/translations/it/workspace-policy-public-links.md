---
{
  "articleId": "hc-workspace-policy-public-links",
  "locale": "it",
  "revision": 1,
  "title": "Limitare i link di condivisione pubblici nello spazio di lavoro",
  "summary": "Disattiva i nuovi link pubblici o richiedi password, imposta scadenza predefinita e massima e verifica URL esistenti e durate ridotte senza avviso.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-public-links",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/settings.tsx, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/update.ts, apps/api/src/pages/api/workspaces/[id]/settings.ts e apps/api/src/lib/share/create.unit.test.ts. Nessuna condivisione in produzione è stata modificata.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "regole spazio di lavoro link pubblici",
    "applicazione regole spazio di lavoro",
    "guida di dosya",
    "spazio di archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "932e6572effce99fe110f6d1df9eee3c5b6c1845a171001b1c860d030f51bee5"
}
---
Le impostazioni di sicurezza dello spazio di lavoro regolano i link di condivisione nuovi e modificati. Disattivarne la creazione non revoca gli URL esistenti: i link attivi richiedono un controllo e un'eventuale revoca separati.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: regola di sicurezza, conferma Settings updated, rifiuto esatto per password obbligatoria e controllo separato dei link precedenti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prova un link eliminabile dopo la propagazione delle modifiche e gestisci separatamente gli URL esistenti; l'obbligo di password restituisce l'errore documentato dello spazio di lavoro. <a class="workflow-map-full" href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- L'amministratore ha bisogno di **Accedi alle Impostazioni** e **Gestisci impostazioni**.
- Chi esegue la prova ha bisogno anche di **Crea link di condivisione** e dell'accesso al file o alla cartella scelti.
- Prepara un elemento eliminabile; la revoca del suo URL è irreversibile per quel token.

## Passaggi

1. Apri **Impostazioni dello spazio di lavoro → Sicurezza** nello spazio di lavoro desiderato.
2. Attiva **Disattiva i link di condivisione pubblici** o **Richiedi password sui link di condivisione**, oppure scegli **Scadenza massima dei link di condivisione** e **Scadenza predefinita dei link di condivisione**.
3. Scegli il comando di salvataggio della riga e attendi **Settings updated — Your security setting has been saved.**
4. Dopo la propagazione della cache, apri la finestra di condivisione dell'elemento di prova da una sessione di un membro normale.
5. Prova a creare un link, poi esamina l'URL restituito in una finestra privata per verificare password e scadenza effettiva.
6. Apri **Condiviso** per controllare separatamente i link precedenti e revoca quelli che non rispettano più la regola.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Riferimento per “Limitare i link di condivisione pubblici nello spazio di lavoro”: controlli dosya per condivisione, sicurezza e azioni dei membri." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Limitare i link di condivisione pubblici nello spazio di lavoro”: controlli dosya per condivisione, sicurezza e azioni dei membri. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Comportamento delle regole

Con la creazione disattivata, il server restituisce **Share links are disabled for this workspace**. L'obbligo di password restituisce **Questo spazio di lavoro richiede una password per ogni link di condivisione.** se non ne viene fornita una. Le password di condivisione richiedono almeno otto caratteri.

Il limite di scadenza nell'interfaccia offre No limit, 1, 7, 30, 90 o 365 giorni; il server accetta un numero intero fino a 3.650 giorni. Una durata richiesta più lunga viene ridotta senza avviso al limite dello spazio di lavoro. Il valore predefinito controlla quello iniziale e non deve superare il limite.

## Risultato previsto

Il comportamento dei nuovi link corrisponde alla regola salvata, l'URL di prova mostra password e durata effettive e ogni vecchio link da rimuovere viene revocato singolarmente.

## Risoluzione dei problemi

**You don’t have access to workspace settings.** Al ruolo manca **Accedi alle Impostazioni**.

**You don’t have permission: manage settings.** Un ruolo con accesso alla pagina ha comunque bisogno del permesso di salvare i campi di sicurezza.

**La scadenza del link è più breve di quella scelta.** Il massimo dello spazio di lavoro riduce le durate senza avviso; controlla il link creato anziché fidarti del modulo.

## Guide correlate

- [Impostare le regole dello spazio di lavoro](/workspaces/policies)
- [Scegliere i ruoli](/workspaces/roles)
