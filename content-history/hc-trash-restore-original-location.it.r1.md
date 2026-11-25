---
{
  "articleId": "hc-trash-restore-original-location",
  "locale": "it",
  "revision": 1,
  "title": "Ripristinare un elemento nella posizione originale",
  "summary": "Ripristina file e cartelle nella cartella padre registrata, comprendi il ripiego nella radice dello spazio di lavoro e risolvi il caso in cui la cartella di un file sia ancora nel cestino.",
  "category": "files",
  "articleSlug": "trash-restore-original-location",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts e apps/api/src/lib/files/purge.ts il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "cestino ripristino posizione originale",
    "conservazione e pulizia elementi eliminati",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "27b3742cf1c36e9064f781c08d81febe734fe2491e450e7d53f36b9285d58f59"
}
---
Il ripristino riattiva normalmente un elemento nella cartella padre registrata. Le cartelle possono ripiegare sulla radice dello spazio di lavoro quando il vecchio padre non è più attivo; i singoli file non usano questo ripiego.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" alt="Schema adattato al tema in quattro passaggi: scegliere un elemento eliminato, ripristinarlo, leggere il messaggio di ripiego nella radice e verificarne la destinazione attiva." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La procedura di ripristino mostra le diverse regole di destinazione per file e cartelle. <a class="workflow-map-full" href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Apri **Eliminato** e identifica la radice corretta nel cestino. Un elemento incluso in una cartella eliminata viene ripristinato tramite il padre, non come radice separata.
2. Scegli **Ripristina** su una riga oppure seleziona più radici e usa il comando collettivo **Ripristina**.
3. Per un file, attendi **Ripristinato — “[nome]” ripristinato.** Se la cartella padre è ancora eliminata, ripristinala prima; l’endpoint del file restituisce 409 invece di creare una riga attiva invisibile.
4. Per una cartella, leggi attentamente il risultato. Se il padre originale non è attivo, dosya ripristina la cartella in **Cartella principale** e indica esplicitamente che anche la cartella originale è nel cestino.
5. Vai alla destinazione indicata. Un conflitto di nomi delle cartelle può produrre un nome numerato disponibile, quindi usa quello mostrato nell’avviso.
6. Aggiorna una volta se l’elenco nella cache non si è aggiornato, poi verifica che l’elemento si apra e non appaia più al livello principale degli elementi eliminati.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista Deleted con righe di file e cartelle recuperabili sotto l’avviso sulla conservazione dello spazio." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Il ripristino parte dalla riga eliminata, ma il risultato può indicare la radice dello spazio di lavoro o un nome di cartella modificato per risolvere un conflitto. <a href="/screenshots/deleted-items-2026-10-12.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

**Spazio e tempi.** Il ripristino non aggiunge byte conteggiati perché l’eliminazione reversibile non li ha mai liberati. L’interfaccia disattiva il ripristino della riga durante la richiesta, evitando tentativi sovrapposti che potrebbero compromettere il conteggio.

## Risultato previsto

L’elemento torna attivo nella cartella padre registrata quando possibile. Una cartella il cui padre non è disponibile appare nella radice dello spazio di lavoro con un avviso esplicito; un file attende il ripristino del padre eliminato.

## Guide correlate

- [Esaminare gli elementi eliminati recuperabili](/files/review-deleted-items)
- [Usare la procedura standard di ripristino](/files/restore-deleted)
