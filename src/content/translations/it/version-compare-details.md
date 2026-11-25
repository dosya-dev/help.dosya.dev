---
{
  "articleId": "hc-version-compare-details",
  "locale": "it",
  "revision": 2,
  "title": "Confrontare le voci della cronologia versioni di un file",
  "summary": "Confronta il numero di versione, lo stato Ultima, la data e l’ora esatte, la dimensione, l’autore del caricamento e il contenuto in anteprima prima del ripristino; scopri quali campi non mostra la cronologia.",
  "category": "files",
  "articleSlug": "version-compare-details",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Revisione basata su apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts e apps/api/src/pages/api/files/[id]/versions/restore.ts il 2026-10-14. Il comportamento in produzione non è stato verificato; la revisione è in attesa di pubblicazione. Controllo mirato del sorgente il 2026-10-23: verificati il controllo dei blocchi delle cartelle superiori e l'assenza di un controllo separato sui metadati per il blocco del file stesso in apps/api/src/pages/api/files/[id]/versions.ts e versions.folder-lock.unit.test.ts; distinti i metadati della cronologia dall'accesso ai byte. Conservata la data originale della revisione completa; nessuna azione in produzione.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "confrontare dettagli delle versioni",
    "operazioni nella cronologia versioni",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "9c94e90000fbdae2d96afa2999e6823a3cb4ce2f8cf0df75191c72a656b270d7"
}
---
La scheda **Versioni** del visualizzatore elenca le versioni dalla più recente. Ogni riga mostra numero di versione, dimensione in byte, data e ora locali e autore del caricamento, se disponibile; solo la prima riga riporta **Ultima**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: apertura di Versions, confronto delle righe numerate, anteprima di una revisione precedente e ritorno a Latest senza ripristino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il confronto usa metadati e controlli di anteprima presenti nei dettagli attuali. <a class="workflow-map-full" href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri l'anteprima del file e assicurati che i dettagli siano visibili. Su uno schermo delle dimensioni di un telefono, apri il pannello dei dettagli dal basso.
2. Scegli **Versioni**. Il conteggio include la prima versione implicita anche quando un file mai modificato non ha una riga storica nel database.
3. Confronta `vN`, dimensione, data, ora e autore del caricamento. Il pannello non mostra un riepilogo delle modifiche, checksum, nome del file per revisione o confronto affiancato.
4. Scegli una riga precedente per visualizzarne i byte. Usa ↑ e ↓ quando ci sono più versioni; la riga scelta viene evidenziata.
5. Confronta il contenuto in anteprima con **Ultima**. I commenti possono essere associati a una versione, ma la riga della versione non li riepiloga.
6. Torna alla riga **Ultima** in cima se volevi solo confrontare le versioni. Scegli **Ripristina** solo se intendi creare una nuova versione attuale dai byte precedenti.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Dettagli Versions di meeting-notes.txt con v3 Latest, righe v2 e v1, dimensioni, date e ore, autore del caricamento e pulsanti Restore." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot dei dettagli mostra ogni campo disponibile per scegliere tra tre revisioni. <a href="/screenshots/file-versions-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Regole di accesso.** La cronologia richiede appartenenza allo spazio di lavoro, accesso alla pagina File e il rispetto dell'ambito della cartella e della visibilità. Il blocco completo di una cartella superiore impedisce l'accesso alla cronologia finché non viene sbloccata per te. L'elenco versioni non controlla separatamente i metadati per il blocco completo del file stesso; anteprima e download dei byte seguono comunque le relative regole di accesso.

## Risultato previsto

Puoi identificare la revisione scelta tramite numero di versione, data e ora, dimensione, autore del caricamento e contenuto visualizzato. La versione più recente resta invariata finché non esegui un ripristino.

## Guide correlate

- [Usare la procedura completa della cronologia versioni](/files/version-history)
- [Esaminare i metadati attuali del file](/files/file-details)
