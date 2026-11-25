---
{
  "articleId": "hc-version-vs-copy",
  "locale": "it",
  "revision": 1,
  "title": "Distinguere una versione da una copia di un file",
  "summary": "Distingui una nuova versione da una copia confrontando ID file, cartella, cronologie, autore del caricamento, origine e modifiche successive.",
  "category": "files",
  "articleSlug": "version-vs-copy",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato il 2026-10-14 rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts, apps/api/src/pages/api/files/[id]/versions/restore.ts e apps/api/src/pages/api/files/[id]/copy.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "versione o copia",
    "cronologia delle versioni",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b3f582020f461e83d34c8138e231ecd02a7bdfb0261c761f0d78afa18bf1f10f"
}
---
Una versione appartiene a un solo ID file e a un'unica cronologia delle versioni. **Copia** crea un altro record con un proprio ID e una cronologia indipendente, anche quando inizialmente i due record hanno byte e nomi identici.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: trova due record con lo stesso nome, confronta dettagli e cronologie delle versioni e identifica la copia." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa usa l'identità duratura del record invece del solo nome file. <a class="workflow-map-full" href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Trova entrambi i record da confrontare. Annota la cartella o il gruppo di ognuno e aprili separatamente, così i nomi uguali non creano confusione.
2. Confronta gli ID file tramite l'URL o la schermata informativa. ID diversi indicano record separati; le righe delle versioni non cambiano mai l'ID del file principale.
3. Apri **Versioni** per ogni record. Il caricamento di una sostituzione aggiunge una versione alla cronologia, mentre una copia ha una cronologia indipendente.
4. Confronta **Creato**, **Modificato**, **Caricato da** e **Origine** come ulteriori indizi. La copia conserva internamente le date, le ore e l'hash del contenuto originali, ma registra il client e l'autore della copia per il nuovo record.
5. Solo se necessario, esegui una prova innocua: carica una piccola sostituzione sulla copia che sai essere sacrificabile, poi verifica che cambi solo il conteggio delle versioni di quella copia.
6. Dopo aver identificato i record, rimuovi quello usato per la prova o ripristinane i byte precedenti. Non eliminare definitivamente nessuno dei due record finché ID e cronologia non sono inequivocabili.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Pannello Versions di un ID file con un'unica cronologia di tre righe da v1 a v3 Latest." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Ogni riga in questi dettagli appartiene a un solo record file; una copia ha dettagli e ID file diversi. <a href="/screenshots/file-versions-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Anche lo spostamento è diverso.** Spostare un file cambia solo la cartella a cui fa riferimento lo stesso record, quindi ID e cronologia delle versioni restano invariati. Copiare crea un altro record; Upload new version aggiunge byte a quello esistente.

## Risultato previsto

Puoi identificare il record che conserva la cronologia originale e la copia indipendente usando ID e cronologie delle versioni, senza basarti su nomi o byte uguali.

## Guide correlate

- [Esaminare la cronologia completa delle versioni di un file](/files/version-history)
- [Leggere i dettagli di identità e posizione](/files/file-details)
