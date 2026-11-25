---
{
  "articleId": "hc-workspace-storage-calculate-headroom",
  "locale": "it",
  "revision": 1,
  "title": "Confrontare lo spazio usato e disponibile",
  "summary": "Calcola lo spazio utilizzabile in base al limite facoltativo dello spazio di lavoro e alla capacità dell’account del proprietario, poi confronta il valore minore con il trasferimento previsto.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-calculate-headroom",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminato localmente il 2026-10-14 rispetto a apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/profile-menu.tsx, apps/api/src/lib/quota.ts, apps/api/src/lib/kv-cache.ts e apps/api/src/lib/upload/measured-quota.ts. Lo spazio di produzione non è stato modificato.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "calcolare spazio disponibile spazio di lavoro",
    "controlli spazio di archiviazione",
    "guida dosya",
    "spazio di archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c380671702a05da4d17c806171adede8dbc62e33d3c92862fefd7c27de9c7e1"
}
---
Lo spazio utilizzabile dipende sia dallo spazio di lavoro attivo sia dall’account del proprietario. Un limite esplicito dello spazio di lavoro è un massimo, non una capacità riservata: gli altri spazi di lavoro possono consumare la capacità condivisa dell’account.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: totali nel menu account, spazio usato e limite dello spazio di lavoro, sottrazione sul totale del proprietario e valore minore con margine." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo spazio nella panoramica riguarda lo spazio di lavoro; i totali dell’account sono nel menu account. Le quote temporanee possono far apparire disponibile più spazio di quanto il controllo di caricamento consenta. <a class="workflow-map-full" href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Verifica che lo spazio di lavoro appartenga all’account di cui stai leggendo la capacità: gli spazi condivisi consumano quella del proprietario.
- Annota i byte esatti del trasferimento previsto, inclusi tutti i file da aggiungere.
- I contenuti nel cestino continuano a contare finché l’eliminazione definitiva non è completata.

## Passaggi

1. Apri il menu account e annota lo spazio usato e totale dell’intero account del proprietario. I valori della panoramica riguardano solo lo spazio di lavoro attivo.
2. Passa allo spazio di lavoro di destinazione e apri **Impostazioni dello spazio di lavoro → Limiti massimi**.
3. Annota lo spazio attualmente usato e **Limite totale di archiviazione dello spazio di lavoro**. Un limite vuoto indica che non esiste un massimo specifico per lo spazio di lavoro.
4. Calcola lo spazio disponibile mostrato per l’account come `owner entitlement − usage across owned workspaces`.
5. Se esiste un limite dello spazio di lavoro, calcola il margine mostrato come `cap bytes − workspace used bytes`. Converti ogni GB usando 1.073.741.824 byte.
6. Usa il minore dei resti non negativi e confrontalo con il trasferimento previsto, lasciando margine per caricamenti simultanei.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Riferimento per il confronto dello spazio: ripartizione dello spazio di dosya con la capacità usata e disponibile nello spazio di lavoro." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Riferimento per il confronto dello spazio: ripartizione dello spazio di dosya con la capacità usata e disponibile nello spazio di lavoro. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Altri limiti da controllare

È consentito raggiungere esattamente un limite, ma un’operazione simultanea può consumare spazio prima che la tua sia completata. **Spazio per membro** può imporre un limite anche se resta spazio nello spazio di lavoro. Dimensione massima dei file, regole sulle estensioni e limiti di ruolo e credenziali sono separati.

I valori mostrati sono arrotondati e non includono le quote temporanee già riservate dalle scritture in corso. Il controllo di caricamento sottrae sia la quota dello spazio di lavoro sia la somma delle quote dell’intero account del proprietario: lo spazio mostrato può quindi superare la capacità al momento del completamento. Il server decide atomicamente sui byte misurati al completamento; questo calcolo aiuta a pianificare, ma non riserva spazio.

## Risultato previsto

Puoi individuare il probabile limite dell’account o dello spazio di lavoro e stimare se i byte previsti entrano, lasciando margine per quote non visibili, scritture simultanee e altre regole.

## Risoluzione dei problemi

**Lo spazio libero è inferiore a quello calcolato dal limite.** Un altro spazio dello stesso proprietario consuma la capacità condivisa dell’account.

**Caricamento rifiutato nonostante lo spazio disponibile.** Controlla **Spazio per membro**, i limiti di dimensione dei file e ruolo e l’errore di quota esatto.

**I valori sono cambiati durante il calcolo.** Aggiorna entrambe le viste e ricalcola: leggere la capacità non la riserva.

**Il controllo rifiuta un caricamento inferiore allo spazio indicato come libero.** Un’operazione in corso potrebbe riservare una quota dello spazio di lavoro o del proprietario non inclusa nei totali visibili. Attendi che termini e ripeti il calcolo.

## Guide correlate

- [Controllare l’allocazione dello spazio](/workspaces/storage-allocation)
- [Capire l’utilizzo dello spazio](/uploading/storage-usage)
