---
{
  "articleId": "hc-desktop-sync-workspace-quota",
  "locale": "it",
  "revision": 1,
  "title": "Ripristinare la sincronizzazione con spazio di lavoro pieno",
  "summary": "Identifica il limite esatto di account, spazio di lavoro o membro, libera o aumenta la capacità e verifica che il caricamento desktop bloccato riesca.",
  "category": "desktop",
  "articleSlug": "desktop-sync-workspace-quota",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-15 rispetto a apps/desktop/src/main/sync/remote-client.ts, apps/api/src/lib/quota.ts, apps/api/src/lib/upload/measured-quota.ts, apps/desktop/src/renderer/pages/DashboardPage.tsx, apps/desktop/src/renderer/pages/WorkspaceDashboardPage.tsx, apps/desktop/src/renderer/pages/SettingsPage.tsx e apps/desktop/src/renderer/pages/FileBrowserPage.tsx; i limiti di spazio in produzione non sono stati modificati.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "quota spazio di lavoro sincronizzazione desktop",
    "dettagli errori sincronizzazione desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "2fee4bad464ae7e9c258c92cafe72fd0ec2301178699a3ef96472b5271139da3"
}
---
Un caricamento desktop può essere bloccato dal piano del proprietario dell’account, da un limite dello spazio di lavoro o da un limite per membro. Il messaggio esatto del server identifica la capacità da cambiare.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: copiare il limite esatto, identificare dove lo spazio è esaurito, eliminare definitivamente gli elementi verificati nel cestino se necessario e verificare il file cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Risolvi il limite indicato per account, spazio di lavoro o membro prima di usare Riprova per la coppia, poi verifica percorso e dimensione del caricamento interessato. <a class="workflow-map-full" href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Apri l’elemento non riuscito in **Sincronizzazione** e conserva il messaggio completo. Tra i messaggi comuni:

- **You've used {used} of {limit} across all your workspaces. Empty the trash to free up space, or upgrade...** — quota account
- **This workspace has a {capGb} GB storage limit and this doesn't fit. Empty the trash here or raise the limit in workspace settings.** — limite spazio di lavoro
- **You've reached your {N} GB per-member storage limit** — limite per membro
- **Another upload just filled the remaining space - try again.** — spazio esaurito da un altro caricamento

Le viste di account e spazio di lavoro mostrano spazio usato, libero e limite. Gli elementi nel cestino occupano capacità finché non sono eliminati definitivamente.

## Procedura

1. Copia percorso del file non riuscito, dimensione in byte e messaggio completo sulla quota dalla riga del problema desktop.
2. Apri l’utilizzo dello spazio dell’account o dello spazio di lavoro indicato e verifica se è pieno il piano del proprietario, il limite dello spazio o la quota del membro.
3. Elimina definitivamente dal cestino solo gli elementi che hai verificato non servano più, sapendo che **Elimina definitivamente** non può essere annullato.
4. Se serve più capacità, chiedi a un proprietario o amministratore dello spazio di aumentare l’impostazione pertinente per lo spazio o il membro, oppure al proprietario dell’account di aggiornare il piano.
5. Torna a Sincronizzazione e usa l’unico controllo **Riprova** della coppia dopo aver preparato tutti gli errori elencati a un nuovo tentativo; usa **Sincronizza ora** solo se non rimane un elenco di file non riusciti.
6. Verifica che il caricamento compaia nel percorso cloud con la dimensione prevista e che l’errore di quota scompaia da Problemi.

Lo spazio può esaurirsi se un altro caricamento consuma gli ultimi byte disponibili tra la misurazione e la conferma. Controlla di nuovo l’utilizzo attuale prima di riprovare quel file.

## Risultato previsto

Quando c’è capacità sufficiente entro il limite applicabile, il caricamento in coda si completa e il problema desktop scompare. L’oggetto cloud fornisce la conferma finale di percorso e dimensione.

Se solo un proprietario o amministratore può cambiare l’impostazione, un membro dovrebbe comunicargli il messaggio esatto e la dimensione del file richiesto. Tentativi ripetuti con Riprova non aumentano lo spazio.

## Guide correlate

- [Diagnosticare problemi di sincronizzazione](/desktop/sync-issues)
- [Risolvere i conflitti](/desktop/sync-conflicts)
