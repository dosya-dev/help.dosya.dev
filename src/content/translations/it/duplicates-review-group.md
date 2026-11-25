---
{
  "articleId": "hc-duplicates-review-group",
  "locale": "it",
  "revision": 1,
  "title": "Esaminare un gruppo di duplicati prima della pulizia",
  "summary": "Controlla nome, cartella, dimensione, età e autore del caricamento di un gruppo di duplicati esatti prima di scegliere una copia da conservare o spostarne altre nel cestino.",
  "category": "files",
  "articleSlug": "duplicates-review-group",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato rispetto a apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts e apps/api/src/lib/duplicates/group.ts il 2026-10-14. Nessun file in produzione è stato spostato nel cestino.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "esaminare gruppo duplicati",
    "pulizia file duplicati",
    "aiuto dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b217efaed738a192fe20a57238e3b79677cfcf602701a50305e581062bfa82c7"
}
---
Un gruppo di duplicati dosya contiene file con lo stesso hash del contenuto e la stessa dimensione in byte. Controlla posizioni e uso nel lavoro prima di scegliere una copia da conservare; l’indicatore `newest` descrive l’ordine di creazione, non qualità o importanza.

<figure class="help-screenshot"><a href="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: aprire Duplicates, confrontare nome e cartella di ogni copia, scegliere quella da conservare e ricontrollare il gruppo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Lo schema mostra gli elementi da controllare prima di un’azione distruttiva sui duplicati. <a href="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Cosa conta la pagina.** Ogni gruppo contiene almeno due corrispondenze esatte. dosya ordina le copie dalla più recente in base a `created_at`, usando l’ID file in caso di parità. La dimensione recuperabile è quella di un file moltiplicata per tutte le copie tranne una. La pagina ordina i gruppi per spazio recuperabile decrescente e ne mostra al massimo 100 alla volta; i totali includono comunque tutti i gruppi.

## Procedura

1. Apri **Duplicati** nello spazio di lavoro corretto. Sono richiesti l’appartenenza e `access_files`; un membro limitato a una cartella vede solo il sottoalbero consentito e i file nascosti sono esclusi prima del raggruppamento.
2. Leggi l’intestazione del gruppo, ad esempio **3 copie identiche**, e la quantità recuperabile. Considerala una stima dello spazio, non un consiglio di eliminazione.
3. Confronta nome, percorso della cartella, dimensione, età, suggerimento sull’autore del caricamento e indicatore `newest` di ogni riga. Usa **Apri la cartella che lo contiene** per esaminare come ogni copia è usata nel lavoro attuale.
4. Decidi quale ID file deve rimanere fuori dal cestino. Un file rinominato o più vecchio può essere ancora la copia attiva del team.
5. Scegli solo gli elementi che hai verificato che possano lasciare le loro cartelle. Se scegli ogni copia di un gruppo, dosya avvisa che nessuna resterà fuori dal cestino.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Pagina Duplicates con due gruppi identici, 53 MB recuperabili, caselle, nomi, percorsi, dimensioni e date dei singoli file." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra i totali del gruppo e i dettagli di ogni riga necessari a confrontare le copie candidate. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Cosa non fa la verifica.** Aprire cartelle e spuntare caselle non sposta file. **Sposta nel cestino: N** apre una conferma separata, **Vuoi spostare N file nel cestino?**, che spiega che i file possono essere ripristinati. Cancellare la selezione con **Pulisci** è sicuro.

**Molti risultati.** Se esistono più di 100 gruppi, dosya indica **Sono mostrati i {shown} gruppi più grandi su {total}. Dopo averli ripuliti, compariranno gli altri.** Torna alla pagina dopo la pulizia senza presumere che i gruppi omessi siano scomparsi.

## Risultato previsto

Scegli consapevolmente una copia da conservare e verifica l’effetto sulle cartelle di ogni copia selezionata prima di richiederne lo spostamento nel cestino. Nessun contenuto cambia finché non confermi **Sposta nel cestino: N**.

## Guide correlate

- [Usare la pagina completa per i duplicati esatti](/files/review-duplicates)
- [Recuperare un duplicato spostato nel cestino per errore](/files/restore-deleted)
