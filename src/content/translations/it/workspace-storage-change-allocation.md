---
{
  "articleId": "hc-workspace-storage-change-allocation",
  "locale": "it",
  "revision": 1,
  "title": "Modificare in sicurezza lo spazio assegnato a uno spazio di lavoro",
  "summary": "Modifica il limite di spazio dello spazio di lavoro in GB interi entro la quota del proprietario, comprendi cosa accade oltre il limite e verifica il valore salvato senza eliminare file.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-change-allocation",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/settings.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/api/src/lib/workspace.ts, apps/api/src/lib/storage-allowance/revoke.ts e packages/test-harness/tests/workspaces.int.test.ts. Nessun limite di produzione è stato modificato.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "spazio di lavoro modificare allocazione archiviazione",
    "controlli spazio di archiviazione dello spazio di lavoro",
    "guida di dosya",
    "spazio di archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "968d2c945914f1899ba8d84dc83f7105be36e51aebdd5920efb36242c4d9570e"
}
---
**Limite totale di archiviazione dello spazio di lavoro** imposta un limite rigido per le nuove operazioni che aggiungono byte. Ridurlo sotto l'utilizzo attuale blocca ulteriori caricamenti ma non elimina i contenuti esistenti.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" alt="Schema del limite dello spazio di lavoro in quattro passaggi: Hard limits, GB left to allocate, conferma Limit updated e un piccolo caricamento di prova al nuovo limite." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Salva un limite in GB interi o un valore vuoto entro la quota condivisa del proprietario, poi verifica l'impostazione salvata e il suo effetto sui caricamenti. <a class="workflow-map-full" href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Chi esegue l'azione ha bisogno di **Accedi alle Impostazioni** e **Modifica il limite totale di archiviazione dello spazio di lavoro**.
- Controlla utilizzo dello spazio di lavoro, quota del proprietario e i limiti espliciti dei suoi spazi.
- Svuotare il campo rimuove solo il limite di questo spazio di lavoro; restano i limiti dell'account e dei singoli membri.

## Passaggi

1. Apri **Impostazioni dello spazio di lavoro → Limiti massimi** e trova **Limite totale di archiviazione dello spazio di lavoro**.
2. Annota utilizzo attuale, limite salvato e contrassegno **GB left to allocate**.
3. Scegli un numero intero di almeno 1 GB oppure lascia vuoto il campo per rimuovere questo limite.
4. Scegli il comando di salvataggio della riga e attendi **Limit updated — Your hard limit has been saved.**
5. Ricarica le impostazioni e verifica il valore salvato e l'eventuale avviso che l'utilizzo lo supera già.
6. Usa un piccolo caricamento di prova eliminabile per verificare il nuovo limite senza cercare di riempire tutto lo spazio restante.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Riferimento per “Modificare in sicurezza lo spazio assegnato a uno spazio di lavoro”: ripartizione dosya della capacità usata e disponibile." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Modificare in sicurezza lo spazio assegnato a uno spazio di lavoro”: ripartizione dosya della capacità usata e disponibile. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Regole ed effetti dell'allocazione

La somma dei limiti espliciti negli spazi di lavoro del proprietario non può superare la quota effettiva dell'account. Modificare un limite restituisce la vecchia allocazione di quello spazio prima di verificare la nuova. I valori sono arrotondati a GB interi e non possono superare lo spazio previsto dal piano.

Un limite più restrittivo può revocare una quota temporanea di spazio ancora attiva che non rientra più nel limite. Un amministratore autorizzato può annullare la modifica, ma i caricamenti rifiutati mentre il limite è superato non riprendono automaticamente.

## Risultato previsto

Il valore salvato in GB interi riappare dopo il ricaricamento, i file esistenti restano intatti e le nuove operazioni che aggiungono byte sono consentite o rifiutate secondo il limite più restrittivo tra spazio di lavoro e account.

## Risoluzione dei problemi

**All … GB of your plan is already allocated to workspace limits.** Riduci un altro limite esplicito o aumenta la quota.

**You can allocate at most … GB more.** Inserisci al massimo la quantità residua mostrata.

**New uploads are blocked until usage drops below the limit.** Elimina definitivamente abbastanza contenuti dal cestino o aumenta il limite; spostare elementi nel cestino non basta.

## Guide correlate

- [Controllare l'allocazione dello spazio](/workspaces/storage-allocation)
- [Capire l'utilizzo dello spazio](/uploading/storage-usage)
