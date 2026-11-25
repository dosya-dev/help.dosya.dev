---
{
  "articleId": "hc-workspace-storage-read-allocation",
  "locale": "it",
  "revision": 1,
  "title": "Leggere l’allocazione dello spazio di lavoro",
  "summary": "Interpreta spazio usato, totale e libero; distingui il limite massimo dalla capacità residua dell’account senza considerare l’allocazione come spazio riservato.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-read-allocation",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/api/src/lib/quota.ts, pages/api/workspaces/index.ts, workspaces/[id]/index.ts, workspaces/[id]/upload-limits.ts, apps/web/src/components/layout/dashboard-sidebar.tsx e ai test storage-view. Nessuna richiesta effettuata in produzione.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "leggere allocazione spazio di lavoro",
    "controlli spazio di lavoro",
    "quota spazio di lavoro",
    "spazio di archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "593d49f7dd8ac1a51439946a1c73bc1ab4625410306303f11a1741630f20cce5"
}
---
Il selettore degli spazi di lavoro riassume lo spazio effettivamente utilizzabile in ogni spazio. Leggi insieme **usato**, **Totale** e **libero**: il limite dello spazio e la capacità dell’account del proprietario si applicano contemporaneamente.

Un limite non riserva byte. **Libero** è il minore tra il margine del limite dello spazio di lavoro e la capacità residua dell’intero account del proprietario. Gli altri spazi possono quindi ridurlo anche se questo spazio di lavoro non cambia.

<figure class="help-screenshot"><a href="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp" alt="Sequenza di lettura dello spazio di lavoro: byte usati, totale mostrato, spazio libero effettivo e capacità residua condivisa dell’account del proprietario." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa la riga **free of total** del selettore per valutare lo spazio caricabile, poi controlla Hard limits per sapere se il totale deriva da un limite dello spazio di lavoro. <a href="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Come si calcolano i valori

| Campo | Calcolo |
| --- | --- |
| **usato** | Byte non negativi attribuiti a questo spazio di lavoro. I contenuti nel cestino contano fino all’eliminazione definitiva. |
| **Totale** | Limite esplicito in byte dello spazio di lavoro, se impostato; altrimenti capacità effettiva dell’account del proprietario. |
| **libero** | `max(0, min(total − workspace used, account limit − usage across all owned workspaces))`. |
| **limite** | **Limite totale di archiviazione dello spazio di lavoro** × 1.073.741.824 byte, oppure assente se lo spazio non ha un limite. |
| **uso dell’account** | Somma dei contatori dello spazio usato in tutti gli spazi di lavoro dello stesso proprietario. |

L’interfaccia usa unità binarie: 1 MB equivale a 1.048.576 byte, 1 GB a 1.073.741.824 byte e 1 TB a 1.099.511.627.776 byte. I valori da 1 GB in su vengono arrotondati: usa i byte esatti per provare una soglia stretta.

## Passaggi

1. Apri il selettore e trova lo spazio di lavoro previsto per nome e icona.
2. Annota la riga **… liberi su …**. Il primo valore è lo spazio libero effettivo; il secondo è il totale dello spazio di lavoro descritto sopra.
3. Passa a quello spazio e apri **Impostazioni → Limiti massimi** se il tuo ruolo dispone di **Accedi alle Impostazioni**.
4. Leggi **Limite totale di archiviazione dello spazio di lavoro**. Un campo vuoto significa che il totale segue la capacità del proprietario, non che sia zero byte.
5. Confronta il **margine del limite dello spazio di lavoro** con la capacità residua dell’intero account del proprietario. Il valore minore spiega lo spazio libero effettivo nel selettore.
6. Controlla **Spazio per membro** se un caricamento è bloccato pur restando spazio libero. Questa regola separata misura i byte esistenti del membro più il file in arrivo.
7. Per automazioni o client personalizzati, leggi la risposta upload-limits dello spazio di lavoro. Considera `storage_remaining_bytes` indicativo: la cache della quota può avere fino a 60 secondi. Il server decide sui byte misurati al completamento.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Ripartizione dello spazio dosya che distingue l’uso dello spazio di lavoro dalla capacità residua dell’account del proprietario." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La capacità residua dell’account è condivisa tra tutti gli spazi di sua proprietà; il limite di uno spazio riguarda solo le sue scritture. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Esempi

Un account ha 100 GB totali e 80 GB usati nei suoi spazi. Lo spazio A ha un limite di 50 GB e ne usa 20. Il limite lascia 30 GB, ma l’account ne lascia 20: lo spazio A mostra quindi 20 GB liberi.

Un account ha 500 GB totali e 100 GB usati. Lo spazio B ha un limite di 25 GB e ne usa 24. L’account ha 400 GB disponibili, ma lo spazio solo 1 GB: il valore libero mostrato è 1 GB.

Spostare un file di 5 GB nel cestino non cambia subito il contatore usato. Eliminarlo definitivamente libera spazio; spostarlo in un altro spazio dello stesso proprietario può cambiare i due contatori, ma non riduce l’uso complessivo dell’account.

## Risolvere valori inattesi

**Lo spazio di lavoro sembra vuoto ma ha poco spazio libero.** Un altro spazio dello stesso account consuma la capacità condivisa. Apri la panoramica degli spazi dell’account per trovare l’uso complessivo.

**Il totale è un numero tondo inferiore al piano.** È attivo un **Limite totale di archiviazione dello spazio di lavoro** esplicito. Solo chi dispone di **Accedi alle Impostazioni** e **Modifica il limite totale di archiviazione** può modificarlo.

**Il caricamento raggiunge un limite pur essendoci spazio libero.** Controlla **Spazio per membro**, **Dimensione massima dei file da caricare**, regole sulle estensioni e limiti della credenziale: il valore mostrato riguarda solo la capacità totale di account e spazio di lavoro.

**Il valore non riflette ancora un trasferimento recente.** Aggiorna dopo il completamento. I byte residui del controllo preliminare possono essere vecchi fino ai 60 secondi della cache; il controllo finale misura i byte reali prima della conferma.

## Risultato previsto

Il valore libero annotato corrisponde al minore dei margini applicabili e non è mai negativo. Prima di cambiare impostazioni puoi capire se un caricamento è limitato dallo spazio di lavoro, dalla capacità condivisa del proprietario o da una regola separata per membro o file.

## Guide correlate

- [Controllare l’allocazione dello spazio](/workspaces/storage-allocation)
- [Capire l’utilizzo dello spazio](/uploading/storage-usage)
