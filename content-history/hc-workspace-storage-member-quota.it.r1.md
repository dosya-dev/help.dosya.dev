---
{
  "articleId": "hc-workspace-storage-member-quota",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere il limite di spazio raggiunto da un membro",
  "summary": "Individua la causa del rifiuto per il limite di spazio di un membro, confrontala con la capacità dello spazio di lavoro e dell’account, poi libera spazio o aumenta il limite corretto.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-member-quota",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminato localmente il 2026-10-14 rispetto a apps/web/src/pages/settings.tsx, apps/api/src/lib/quota.ts, apps/api/src/lib/upload/measured-quota.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/repo/repo-d1/gates.ts, apps/api/src/lib/workspace-do/repo/gates.ts e apps/api/src/lib/files/purge.ts. Nessun caricamento in produzione è stato ritentato.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "quota spazio membro spazio di lavoro",
    "controlli spazio di lavoro",
    "guida dosya",
    "spazio di archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "3ba92472ac6c45b6fc2408a92be80048a9dc6b0edc0ed7a3ae07e2a579a317de"
}
---
**Spazio per membro** misura i byte attribuiti a chi carica e può rifiutare il suo caricamento anche se lo spazio di lavoro ha capacità libera. È indipendente dal limite totale dello spazio di lavoro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: regola dello spazio di lavoro, riduzione immediata dell’uso attivo con il cestino, conteggio generale dopo eliminazione definitiva e nuovo tentativo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il cestino riduce subito il totale attivo di chi ha caricato; lo spazio di lavoro e l’account restano occupati fino all’eliminazione definitiva, che è irreversibile. <a class="workflow-map-full" href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Annota la dimensione del file, lo spazio di lavoro attivo, l’account che carica e il messaggio di errore completo.
- Per modificare le impostazioni servono **Accedi alle Impostazioni** e **Modifica lo spazio di archiviazione per membro**.
- Spostare un file nel cestino lo rimuove dalla somma attiva per membro, ma occupa spazio nello spazio di lavoro e nell’account fino all’eliminazione definitiva, che è irreversibile.

## Passaggi

1. Verifica che il caricamento riporti **You’ve reached your _N_ GB per-member storage limit**, non un messaggio sullo spazio di lavoro o sull’account.
2. Apri **Impostazioni dello spazio di lavoro → Limiti massimi** e leggi **Spazio per membro** e **Limite totale di archiviazione dello spazio di lavoro**.
3. Confronta i byte attribuiti al membro più il file in arrivo con il limite per membro, usando 1 GB = 1.073.741.824 byte.
4. Sposta nel cestino file eliminabili attribuiti a quella persona per ridurne il totale, oppure salva un valore per membro superiore consentito.
5. Riprova dopo l’aggiornamento delle righe attive o del limite salvato. Svuota definitivamente il cestino solo se serve spazio anche per il limite dello spazio di lavoro o dell’account.
6. Riprova il singolo caricamento fallito e verifica che termini senza superare lo spazio residuo spettante al proprietario.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Riferimento per il limite di un membro: ripartizione dello spazio di dosya con capacità usata e disponibile nello spazio di lavoro." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Riferimento per il limite di un membro: ripartizione dello spazio di dosya con capacità usata e disponibile nello spazio di lavoro. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Interazione tra limiti

Il valore per membro non può superare il limite di spazio del piano del proprietario e aumentarlo non aggira il limite totale dello spazio di lavoro. Un caricamento deve rispettare i controlli su credenziale, ruolo, file, membro, spazio di lavoro e account.

La riserva finale dei byte misurati è atomica: due scritture simultanee non possono occupare entrambe la stessa capacità residua dello spazio di lavoro. Un nuovo tentativo riuscito aumenta l’utilizzo dello spazio di lavoro del numero di byte acquisiti.

## Risultato previsto

Il tentativo controllato del membro riesce quando l’utilizzo attivo attribuito più il nuovo file rientra nel limite per membro e in entrambi i limiti generali. Il cestino può risolvere il limite del membro mentre quelli generali restano invariati fino all’eliminazione definitiva.

## Risoluzione dei problemi

**Rimane lo stesso messaggio sul membro.** Verifica che i file nel cestino siano stati caricati da quel membro e non siano più attivi: i file di un’altra persona non riducono il suo totale attribuito.

**L’errore ora riguarda il limite dello spazio di lavoro o dell’account.** Il limite del membro è risolto, ma il cestino conta ancora nei totali generali. Elimina definitivamente i contenuti eliminabili o aumenta il limite vincolante.

**Solo un client non funziona.** Controlla il limite di dimensione file della credenziale e i limiti d’uso del ruolo su quel client.

## Guide correlate

- [Controllare l’allocazione dello spazio](/workspaces/storage-allocation)
- [Capire l’utilizzo dello spazio](/uploading/storage-usage)
